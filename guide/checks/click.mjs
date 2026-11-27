// Clicks the guide's frame in headless Chrome at 1440 with real mouse and key events.
// Run after build.py: node design/guide/checks/click.mjs   (exit status 1 if a step fails)
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const guide = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "guide.html")).href;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "click-chrome-"));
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
const pending = new Map(), thrown = [];
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.method === "Runtime.exceptionThrown") thrown.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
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
const size = (height) => send("Emulation.setDeviceMetricsOverride", { width: 1440, height, deviceScaleFactor: 1, mobile: false });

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
// A real click in the middle of the element, which must be what is hit there.
async function click(selector) {
  const at = await js(`(() => { const el = ${selector}; if (!el) return null;
    el.scrollIntoView({ block: "nearest" }); const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    return { x, y, hit: el.contains(document.elementFromPoint(x, y)) }; })()`);
  if (!at) throw new Error("no element " + selector);
  if (!at.hit) throw new Error("covered: " + selector);
  for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x: at.x, y: at.y, button: "left", clickCount: 1 });
  await sleep(150);
}
async function key(name, code) {
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: name, code: name, windowsVirtualKeyCode: code, text: name === "Enter" ? "\r" : undefined });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: name, code: name, windowsVirtualKeyCode: code });
  await sleep(150);
}
const state = () => js(`({ hash: location.hash, page: [...document.querySelectorAll("article.pg")].filter((a) => !a.hidden).map((a) => a.dataset.page).join(","),
  current: [...document.querySelectorAll(".s-navsec:not([hidden]) a[aria-current]")].map((a) => a.dataset.to).join(","),
  section: document.querySelector(".s-sections a[aria-current]")?.dataset.sec || "" })`);

let failed = 0;
function step(name, ok, detail) {
  if (!ok) failed++;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${detail}`);
}
const shows = (s, page) => s.hash === "#" + page && s.page === page;

try {
  await size(900);
  await open("");
  const width = await js("innerWidth");
  step("viewport width", width === 1440, `${width} px`);
  for (const sec of await js(`[...document.querySelectorAll(".s-sections a")].map((a) => a.dataset.sec)`)) {
    await click(`document.querySelector('.s-sections a[data-sec="${sec}"]')`);
    const s = await state();
    const page = sec === "start" ? "start" : sec;
    const ok = sec === "start" ? s.section === "start" : shows(s, page) && s.section === sec;
    step(`section link ${sec}`, ok, `${s.hash || "(no hash)"}, shows ${s.page}`);
  }

  await open("#button");
  for (const to of ["link", "tooltip", "text-field"]) {
    await click(`document.querySelector('.s-navsec:not([hidden]) a[data-to="${to}"]')`);
    const s = await state();
    step(`left nav ${to}`, shows(s, to) && s.current === to, `${s.hash}, shows ${s.page}, current ${s.current}`);
  }

  await open("#button");
  const toc = await js(`[...document.querySelectorAll("#toc a")].map((a) => a.getAttribute("href"))`);
  step("On this page lists the sections", toc.length === await js(`document.querySelectorAll('article.pg:not([hidden]) section[data-toc]').length`) && toc.length > 0, `${toc.length} links`);
  const bar = await js(`Math.round(document.querySelector(".s-top").getBoundingClientRect().height)`);
  for (const href of toc) {
    await click(`document.querySelector('#toc a[href="${href}"]')`);
    const r = await js(`({ hash: location.hash, top: Math.round(document.getElementById("${href.slice(1)}").getBoundingClientRect().top), end: Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight,
      marked: [...document.querySelectorAll("#toc a[aria-current]")].map((a) => a.getAttribute("href")) })`);
    step(`On this page ${href}`, r.hash === href && (Math.abs(r.top - bar) <= 2 || (r.end && r.top > 0)) && r.marked.join() === href,
      `${r.hash}, section top ${r.top} px (top bar ${bar})${r.end ? ", page end" : ""}, marked ${r.marked.join(" ") || "none"}`);
  }

  await open("#button");
  await click(`document.getElementById("q")`);
  await send("Input.insertText", { text: "tabs" });
  await sleep(150);
  const hits = await js(`[...document.querySelectorAll('.s-navsec[data-section="search"]:not([hidden]) a')].map((a) => a.dataset.to)`);
  step("search lists matches", hits.includes("tabs"), hits.join(", ") || "none");
  await key("Enter", 13);
  let s = await state();
  step("search Enter opens the first match", shows(s, hits[0]), `${s.hash}, shows ${s.page}`);
  await key("Escape", 27);
  const after = await js(`({ q: document.getElementById("q").value, results: !document.querySelector('.s-navsec[data-section="search"]').hidden, nav: [...document.querySelectorAll(".s-navsec:not([hidden])")].map((n) => n.dataset.section).join(",") })`);
  s = await state();
  step("search Escape clears", after.q === "" && !after.results && after.nav === s.section, `field "${after.q}", results ${after.results ? "shown" : "hidden"}, nav ${after.nav}`);
  await send("Input.insertText", { text: "zzzz" });
  await sleep(150);
  step("search with no match says so", await js(`!!document.querySelector('.s-navsec[data-section="search"]:not([hidden]) .s-empty')`), "No page matches.");

  await open("#button");
  await click(`document.querySelector('article.pg:not([hidden]) .pg-next a.next')`);
  s = await state();
  step("next from button", shows(s, "link"), `${s.hash}, shows ${s.page}`);
  await click(`document.querySelector('article.pg:not([hidden]) .pg-next a:not(.next)')`);
  s = await state();
  step("previous from link", shows(s, "button"), `${s.hash}, shows ${s.page}`);

  for (const sec of ["foundations", "blocks", "components", "patterns", "templates"]) {
    await open("#" + sec);
    const r = await js(`(() => { const pg = document.querySelector("article.pg:not([hidden])"), short = [];
      pg.querySelectorAll(".ov").forEach((g) => { const right = g.getBoundingClientRect().right, rows = new Map();
        for (const c of g.children) { const b = c.getBoundingClientRect(); rows.set(Math.round(b.top), Math.max(rows.get(Math.round(b.top)) || 0, b.right)); }
        rows.forEach((x) => { if (right - x > 1) short.push(Math.round(right - x)); }); });
      const toc = document.querySelector(".s-toc");
      return { short, entries: document.querySelectorAll("#toc a").length, shown: getComputedStyle(toc).visibility === "visible" }; })()`);
    step(`overview ${sec}`, !r.short.length && r.shown === r.entries > 1, `rows short by [${r.short.join(", ")}] px, On this page ${r.entries} entries ${r.shown ? "shown" : "hidden"}`);
  }

  // A short window makes the side nav scroll.
  await size(480);
  for (const page of ["colour", "switch", "tooltip"]) {
    await open("#" + page);
    const r = await js(`(() => { const n = document.querySelector(".s-nav"), a = n.querySelector(".s-navsec:not([hidden]) a[aria-current]"), nr = n.getBoundingClientRect(), ar = a.getBoundingClientRect();
      return { off: Math.round(ar.top + ar.height / 2 - nr.top - n.clientHeight / 2), top: n.scrollTop, max: n.scrollHeight - n.clientHeight, y: scrollY }; })()`);
    const atEnd = (r.off < 0 && r.top <= 1) || (r.off > 0 && r.top >= r.max - 1);
    step(`side nav centres ${page}`, (Math.abs(r.off) <= 2 || atEnd) && r.y === 0, `${r.off} px from centre, nav scrolled ${Math.round(r.top)} of ${r.max}, page scrolled ${r.y}`);
  }
  step("no script errors", !thrown.length, thrown.join("; ") || "none");
} catch (e) {
  step("run", false, e.message);
}
proc.kill();
try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
console.log(failed ? `${failed} step(s) failed` : "all steps passed");
process.exit(failed ? 1 : 0);
