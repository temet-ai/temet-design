// Measures every cut corner in the guide against the text and icons inside its frame, in headless Chrome at 1440.
// A frame is any element with a cut (a corner radius drawn as a bevel). Two faults are reported:
//   - in the cut: a line of text or an icon reaches over the bevel's diagonal at a cut corner;
//   - outside: text runs past the frame's own edge, with nothing between them clipping it.
// The "don't" and "caution" sides of do and don't pairs are skipped: some draw a fault on purpose.
// Run after build.py: node checks/cuts.mjs [page ids]   (exit status 1 on any fault)
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const guide = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "guide.html")).href;
const only = process.argv.slice(2);
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "cuts-chrome-"));
const env = { ...process.env };
delete env.DBUS_SESSION_BUS_ADDRESS;
const proc = spawn("google-chrome-stable", ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", "--disable-background-networking", "about:blank"], { stdio: ["ignore", "ignore", "pipe"], env });
const wsUrl = await new Promise((resolve, reject) => {
  let buf = "";
  proc.stderr.on("data", (d) => { buf += d; const m = buf.match(/DevTools listening on (ws:\/\/\S+)/); if (m) resolve(m[1]); });
  setTimeout(() => reject(new Error("Chrome did not start")), 15000);
});
const ws = new WebSocket(wsUrl);
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let id = 0, sessionId;
const pending = new Map();
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  const p = d.id && pending.get(d.id);
  if (!p) return;
  pending.delete(d.id);
  d.error ? p.reject(new Error(d.error.message)) : p.resolve(d.result);
};
const send = (method, params = {}) => new Promise((resolve, reject) => { pending.set(++id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const { targetId } = await send("Target.createTarget", { url: "about:blank" });
sessionId = (await send("Target.attachToTarget", { targetId, flatten: true })).sessionId;
await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

const js = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
};
async function open(hash) {
  await send("Page.navigate", { url: "about:blank" });
  await send("Page.navigate", { url: guide + hash });
  for (let i = 0; i < 100; i++) { await sleep(100); if (await js(`location.href.startsWith("file:") && document.readyState === "complete"`)) break; }
  await js("document.fonts.ready.then(() => true)");
  await sleep(200);
}

// Runs in the page: every fault on the visible page.
const MEASURE = `(() => {
  const TOL = 0.5, faults = [];
  const page = [...document.querySelectorAll("article.pg")].find((a) => !a.hidden);
  if (!page) return faults;
  const cuts = new Map();
  const cutOf = (el) => {
    if (cuts.has(el)) return cuts.get(el);
    const s = getComputedStyle(el);
    const c = { tl: parseFloat(s.borderTopLeftRadius) || 0, tr: parseFloat(s.borderTopRightRadius) || 0,
                bl: parseFloat(s.borderBottomLeftRadius) || 0, br: parseFloat(s.borderBottomRightRadius) || 0 };
    const v = c.tl || c.tr || c.bl || c.br ? c : null;
    cuts.set(el, v);
    return v;
  };
  const clips = (el) => { const s = getComputedStyle(el); return s.overflowX !== "visible" || s.overflowY !== "visible"; };
  const name = (el) => el.tagName.toLowerCase() + [...el.classList].map((c) => "." + c).join("");
  const where = (el) => { const sec = el.closest("section[id]"); return sec ? sec.id : "hero"; };
  // Text lines and icons, each with the element it sits in.
  const marks = [];
  const walker = document.createTreeWalker(page, NodeFilter.SHOW_TEXT, { acceptNode: (n) => n.data.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  for (let n; (n = walker.nextNode());) {
    const r = document.createRange(); r.selectNodeContents(n);
    for (const rect of r.getClientRects()) if (rect.width > 0 && rect.height > 0) marks.push({ el: n.parentElement, rect, text: n.data.trim().slice(0, 40) });
  }
  for (const svg of page.querySelectorAll("svg.ic")) {
    const rect = svg.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) marks.push({ el: svg, rect, text: "icon " + (svg.querySelector("use")?.getAttribute("href") || "") });
  }
  for (const m of marks) {
    if (m.el.closest(".dd-item.dont, .dd-item.caution, [data-cuts-skip]")) continue;
    const vis = getComputedStyle(m.el);
    if (vis.visibility === "hidden" || +vis.opacity === 0) continue;
    let clipped = false;
    for (let f = m.el instanceof SVGElement ? m.el.parentElement : m.el; f && f !== page; f = f.parentElement) {
      const c = cutOf(f);
      if (c) {
        const b = f.getBoundingClientRect(), r = m.rect;
        // A rect corner is in the cut when it lies on the frame's side of the bevel's diagonal.
        const into = {
          tl: c.tl - ((Math.max(r.left, b.left) - b.left) + (Math.max(r.top, b.top) - b.top)),
          tr: c.tr - ((b.right - Math.min(r.right, b.right)) + (Math.max(r.top, b.top) - b.top)),
          bl: c.bl - ((Math.max(r.left, b.left) - b.left) + (b.bottom - Math.min(r.bottom, b.bottom))),
          br: c.br - ((b.right - Math.min(r.right, b.right)) + (b.bottom - Math.min(r.bottom, b.bottom))),
        };
        for (const k of ["tl", "tr", "bl", "br"]) if (c[k] && into[k] > TOL)
          faults.push({ kind: "in the cut", sec: where(f), frame: name(f), corner: k, by: Math.round(into[k] * 10) / 10, text: m.text });
        if (!clipped) {
          const out = Math.max(b.left - r.left, r.right - b.right, b.top - r.top, r.bottom - b.bottom);
          if (out > TOL) faults.push({ kind: "outside", sec: where(f), frame: name(f), corner: "", by: Math.round(out * 10) / 10, text: m.text });
        }
      }
      if (clips(f)) clipped = true;
    }
  }
  // One line per fault: the same text in the same frame is reported once.
  const seen = new Set();
  return faults.filter((x) => { const k = [x.kind, x.sec, x.frame, x.corner, x.text].join("|"); if (seen.has(k)) return false; seen.add(k); return true; });
})()`;

let total = 0;
try {
  await open("");
  const pages = (await js(`[...document.querySelectorAll("article.pg")].map((a) => a.dataset.page)`)).filter((p) => !only.length || only.includes(p));
  for (const p of pages) {
    await open("#" + p);
    // Open every closed section stack, so the text inside it is measured too.
    await js(`(() => { for (const s of document.querySelectorAll("article.pg:not([hidden]) .c-sec")) if (window.SETOPEN) window.SETOPEN(s, true); return true; })()`);
    await sleep(300);
    const faults = await js(MEASURE);
    total += faults.length;
    for (const f of faults) console.log(`FAIL ${p}#${f.sec} ${f.frame} ${f.kind}${f.corner ? " " + f.corner : ""} by ${f.by} px: ${f.text}`);
    if (!faults.length) console.log(`ok   ${p}`);
  }
} catch (e) {
  total++;
  console.log("FAIL run: " + e.message);
}
proc.kill();
try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
console.log(total ? `${total} fault(s)` : "no text or icon in a cut or outside its frame");
process.exit(total ? 1 : 0);
