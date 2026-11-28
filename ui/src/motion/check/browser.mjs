// Checks the motion system in headless Chrome against a static Storybook build:
//   cd ui && npx storybook build -o <dir>/sb && node src/motion/check/browser.mjs <dir>/sb <dir>/out
// It serves the build itself, then:
// 1. For each theme (dark, light) and once under prefers-reduced-motion in dark, plays every demo on
//    the Motion page at slow motion and saves a frame strip, <out>/<mode>/demo-NN-<name>.png (and
//    its frames). A demo fails if fewer than three of its frames differ, that is if it does not move
//    through steps (under reduced motion, where most demos change at once, two are enough).
// 2. Opens Blueprint's own popover, dialog, drawer, toast and collapse stories, saves a strip of
//    them opening and closing (<out>/<mode>/story-<name>.png), and fails a story whose content
//    Blueprint removes before its last transition has ended, or that does not change as it opens.
// 3. Watches the Motion page's 99-to-100 demo and fails if the number's box or the text beside it
//    moves.
// Strips are joined with ImageMagick (`magick`) when it is installed. Exits 1 on any failure.
import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

const [sb, out] = process.argv.slice(2);
if (!sb || !out) {
  console.log("usage: node src/motion/check/browser.mjs <storybook-static dir> <out dir>");
  process.exit(2);
}
const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };
const server = http.createServer((req, res) => {
  const p = path.join(sb, decodeURIComponent(new URL(req.url, "http://x").pathname));
  fs.readFile(fs.existsSync(p) && fs.statSync(p).isDirectory() ? path.join(p, "index.html") : p, (err, data) => {
    if (err) return res.writeHead(404).end();
    res.writeHead(200, { "content-type": types[path.extname(p)] ?? "application/octet-stream" }).end(data);
  });
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;
const hasMagick = (() => {
  try {
    execFileSync("magick", ["-version"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
})();

// Everything printed also goes to <out>/check.log, so a failure is not lost to a cut-off output tail.
fs.mkdirSync(out, { recursive: true });
const log = path.join(out, "check.log");
fs.writeFileSync(log, "");
const print = console.log;
console.log = (...a) => {
  print(...a);
  fs.appendFileSync(log, a.join(" ") + "\n");
};

// What passed, for the summary printed last: a reader of the last lines alone sees every verdict.
const S = { moved: {}, reduced: [], tick: [], stories: {} };

let failed = 0;
const fail = (msg) => {
  failed++;
  console.log(`FAIL ${msg}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function page(reduced) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "motion-check-"));
  const proc = spawn(chrome, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const wsUrl = await new Promise((res, rej) => {
    let b = "";
    proc.stderr.on("data", (d) => {
      b += d;
      const m = b.match(/DevTools listening on (ws:\/\/\S+)/);
      if (m) res(m[1]);
    });
    setTimeout(() => rej(new Error("Chrome did not start")), 30000);
  });
  const ws = new WebSocket(wsUrl);
  await new Promise((r, j) => ((ws.onopen = r), (ws.onerror = j)));
  let id = 0;
  let sessionId;
  const pend = new Map();
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    const p = d.id && pend.get(d.id);
    if (p) {
      pend.delete(d.id);
      d.error ? p.rej(new Error(d.error.message)) : p.res(d.result);
    }
  };
  const send = (method, params = {}) => new Promise((res, rej) => (pend.set(++id, { res, rej }), ws.send(JSON.stringify({ id, method, params, sessionId }))));
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  sessionId = (await send("Target.attachToTarget", { targetId, flatten: true })).sessionId;
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  if (reduced) await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  const ev = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;
  const go = async (url, ready) => {
    await send("Page.navigate", { url });
    for (let i = 0; i < 100; i++) {
      await sleep(200);
      if (await ev(ready)) break;
    }
    await sleep(600);
  };
  const shot = async (clip) => Buffer.from((await send("Page.captureScreenshot", { format: "png", ...(clip ? { clip: { ...clip, scale: 1 } } : {}) })).data, "base64");
  const close = () => {
    proc.kill();
    try {
      fs.rmSync(profile, { recursive: true, force: true });
    } catch {
      // Chrome may still be writing its profile as it exits; the folder is in the system temp dir.
    }
  };
  return { ev, go, shot, close };
}

const save = (dir, frames, strip) => {
  fs.mkdirSync(dir, { recursive: true });
  const files = frames.map((f, i) => {
    const p = path.join(dir, `f${String(i).padStart(2, "0")}.png`);
    fs.writeFileSync(p, f);
    return p;
  });
  if (hasMagick) execFileSync("magick", [...files, "-append", strip]);
};
const distinct = (frames) => new Set(frames.map((f) => f.toString("base64"))).size;

const DEMOS = [
  "Build up", "Arrive", "Stream", "Grow", "Expand", "Unfold", "Pane:", "Pane taking", "Edge", "Collapse: an", "Collapse in a table", "Travel", "Leave", "Join",
  "Swap", "Tick and", "Tick a word", "Change", "Popover", "Dialog", "Drawer", "Toast", "Collapse: a review",
];
const STORIES = [
  ["popover", "blueprint-popover--default", ".bp6-popover"],
  ["dialog", "blueprint-dialog--opened-by-button", ".bp6-dialog"],
  ["drawer", "blueprint-drawer--opened-by-button", ".bp6-drawer"],
  ["toast", "blueprint-toast--opened-by-button", ".bp6-toast"],
  ["collapse", "blueprint-collapse--with-toggle", ".bp6-collapse-body > *"],
];
const slug = (s) => s.split(":")[0].trim().toLowerCase().replace(/\s+/g, "-") + (s.includes("review") ? "-blueprint" : "");

for (const [mode, theme, reduced] of [["dark", "dark", false], ["light", "light", false], ["reduced", "dark", true]]) {
  const p = await page(reduced);
  const docs = `${base}/iframe.html?id=theme-motion--docs&viewMode=docs&globals=theme:${theme}`;

  // 1. Every Motion page demo.
  for (const [i, title] of DEMOS.entries()) {
    await p.go(docs, `document.querySelectorAll('.tm-docs-demo').length > 10`);
    const box = await p.ev(`(async () => {
      const demo = [...document.querySelectorAll('.tm-docs-demo')].find((d) => d.querySelector('strong').textContent.startsWith(${JSON.stringify(title)}));
      if (!demo) return null;
      const buttons = [...demo.querySelectorAll('button')];
      ${reduced ? "buttons.find((b) => b.textContent === 'Play')?.click();" : "buttons.find((b) => b.textContent === 'Slow motion').click();"}
      await new Promise((r) => setTimeout(r, 100));
      demo.scrollIntoView({ block: 'center' });
      const r = demo.getBoundingClientRect();
      return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height };
    })()`);
    if (!box) {
      fail(`${mode}: no demo titled "${title}"`);
      continue;
    }
    // At least 16 frames (10 under reduced motion); past that, keep sampling up to 48 while fewer than
    // four differ, because a slow demo can rest in its finished state for longer than 16 frames.
    const frames = [];
    const least = reduced ? 10 : 16;
    while (frames.length < least || (!reduced && frames.length < 48 && distinct(frames) < 4)) {
      frames.push(await p.shot(box));
      await sleep(reduced ? 100 : 200);
    }
    const name = `demo-${String(i + 1).padStart(2, "0")}-${slug(title)}`;
    save(path.join(out, mode, name), frames, path.join(out, mode, `${name}.png`));
    const n = distinct(frames);
    if (!reduced) {
      if (n < 3) fail(`${mode}: ${title} shows ${n} different frames of ${frames.length}`);
      else {
        console.log(`ok   ${mode}: ${title}: ${n} different frames of ${frames.length}`);
        (S.moved[slug(title)] ??= {})[mode] = n;
      }
    } else {
      // Under reduced motion a demo may change at once or not at all while watched; what it must not
      // do is move. Every running animation and transition may change opacity only (a spinner's
      // endless turn is not a movement of the demo and is left out).
      const moved = new Set();
      for (let s = 0; s < 12; s++) {
        for (const prop of await p.ev(`document.getAnimations()
          .filter((a) => a.playState === 'running' && a.effect && a.effect.getComputedTiming().duration > 0 && a.effect.getComputedTiming().iterations !== Infinity)
          .flatMap((a) => a instanceof CSSTransition ? [a.transitionProperty] : a.effect.getKeyframes().flatMap((k) => Object.keys(k).filter((x) => !['offset', 'computedOffset', 'easing', 'composite'].includes(x))))`))
          if (prop !== "opacity") moved.add(prop);
        await sleep(80);
      }
      if (moved.size) fail(`${mode}: ${title} animates ${[...moved].join(", ")} under reduced motion`);
      else {
        console.log(`ok   ${mode}: ${title}: ${n} different frames of ${frames.length}, opacity only`);
        S.reduced.push(slug(title));
      }
    }
  }

  // 3. 99 to 100: the number's box and the text beside it stay where they are.
  if (!reduced) {
    await p.go(docs, `document.querySelectorAll('.tm-docs-demo').length > 10`);
    await p.ev(`[...document.querySelectorAll('.tm-docs-demo')].find((d) => d.textContent.startsWith('Tick and')).scrollIntoView({ block: 'center' })`);
    const seen = new Set();
    const values = new Set();
    for (let s = 0; s < 40; s++) {
      const r = await p.ev(`(() => {
        const demo = [...document.querySelectorAll('.tm-docs-demo')].find((d) => d.textContent.startsWith('Tick and'));
        const box = demo.querySelector('.tm-docs-count');
        const walk = document.createTreeWalker(box.parentElement, NodeFilter.SHOW_TEXT);
        let t, text;
        while ((t = walk.nextNode())) if (t.textContent.includes('of 100')) { const g = document.createRange(); g.selectNodeContents(t); text = g.getBoundingClientRect(); }
        const b = box.getBoundingClientRect();
        return { at: [b.left, b.width, text.left, text.top].map((v) => v.toFixed(1)).join(','), value: box.textContent };
      })()`);
      seen.add(r.at);
      values.add(r.value);
      await sleep(100);
    }
    if (!values.has("100")) fail(`${mode}: 99 to 100 did not reach 100 while watched (${[...values].join(", ")})`);
    else if (seen.size > 1) fail(`${mode}: 99 to 100 moved the number or the text beside it: ${[...seen].join(" | ")}`);
    else {
      console.log(`ok   ${mode}: 99 to 100 (values ${[...values].join(", ")}): number box and "of 100 passed" stay at ${[...seen][0]}`);
      S.tick.push(mode);
    }
  }

  // 2. Blueprint's own overlay stories.
  for (const [name, story, surface] of STORIES) {
    await p.go(`${base}/iframe.html?id=${story}&viewMode=story&globals=theme:${theme}`, `!!document.querySelector('#storybook-root button')`);
    const frames = [await p.shot()];
    await p.ev(`document.querySelector('#storybook-root button').click()`);
    for (let f = 0; f < 6; f++) frames.push(await p.shot());
    await sleep(900);
    const timing = p.ev(`new Promise((done) => {
      const el = document.querySelector(${JSON.stringify(surface)});
      if (!el) return done(null);
      const t0 = performance.now(); let ended = 0; let removed = 0;
      const end = (e) => { if (e.target === el || el.contains(e.target) || e.target.contains(el)) ended = performance.now() - t0; };
      document.addEventListener('transitionend', end, true);
      const mo = new MutationObserver(() => { if (!el.isConnected && !removed) removed = performance.now() - t0; });
      mo.observe(document.body, { childList: true, subtree: true });
      // Collapse's height transition is on .bp6-collapse, and Blueprint unmounts the content in the
      // same frame it ends, so its transitionend is not seen: take the length from its style once
      // closing has started (at rest Blueprint sets an inline transition: none).
      const box = el.closest('.bp6-collapse');
      let length = 0;
      if (box) setTimeout(() => (length = Math.max(...getComputedStyle(box).transitionDuration.split(',').map((v) => parseFloat(v) * (/[^m]s$/.test(v.trim()) ? 1000 : 1)))), 40);
      if (${JSON.stringify(name)} === 'collapse') document.querySelector('#storybook-root button').click();
      else document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      setTimeout(() => done({ ended: Math.round(Math.max(ended, length)), removed: Math.round(removed), still: el.isConnected }), 1500);
    })`);
    for (let f = 0; f < 6; f++) frames.push(await p.shot());
    const t = await timing;
    save(path.join(out, mode, `story-${name}`), frames, path.join(out, mode, `story-${name}.png`));
    const opened = distinct(frames.slice(0, 7));
    if (!t) fail(`${mode}: ${name}: no ${surface} after opening`);
    else if (t.still) fail(`${mode}: ${name}: still mounted 1.5 s after closing`);
    else if (t.removed < t.ended) fail(`${mode}: ${name}: removed at ${t.removed} ms, before its transition ended at ${t.ended} ms`);
    else if (opened < 2) fail(`${mode}: ${name}: nothing changed while it opened`);
    else {
      console.log(`ok   ${mode}: ${name} story: last transition ended ${t.ended} ms after close, removed at ${t.removed} ms; ${opened} different frames opening`);
      (S.stories[name] ??= []).push(`${mode} ${t.ended}<${t.removed}`);
    }
  }
  p.close();
}
server.close();
console.log("");
console.log("SUMMARY of the motion browser check (Motion page and Blueprint's own overlay stories, static build)");
console.log(
  `Demos that move through steps (frames that differ, dark/light), ${Object.keys(S.moved).length} of ${DEMOS.length}: ` +
    Object.entries(S.moved).map(([k, v]) => `${k} ${v.dark ?? "-"}/${v.light ?? "-"}`).join(", "),
);
console.log(`Reduced motion, only opacity animates, ${S.reduced.length} of ${DEMOS.length} demos: ${S.reduced.length === DEMOS.length ? "yes" : "no"}`);
console.log(`99 to 100, number box and text beside it never move: ${S.tick.length === 2 ? "yes, dark and light" : "no"}`);
console.log(
  "Blueprint stories, content removed after its last transition ends (ms ended<removed): " +
    Object.entries(S.stories).map(([k, v]) => `${k}: ${v.join(", ")}`).join("; "),
);
console.log(failed ? `RESULT ${failed} failed` : "RESULT all passed");
process.exit(failed ? 1 : 0);
