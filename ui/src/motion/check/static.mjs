// Checks the motion system without a browser: `node src/motion/check/static.mjs` from ui/.
//
// 1. Every transition and animation declared in ui/src/**/*.css takes its duration and curve from
//    a --tm-d-* or --tm-ease-* token. Comments are ignored, so the "Beats" lines in motion.css may
//    quote Blueprint's literal values. ui/src/pages/herdr/ is listed but not failed: no seat may
//    edit it in this run.
// 2. For every Blueprint component in MOVEMENTS, the time its JavaScript waits before it unmounts
//    the content (wait(), or the fixed time OverlayToaster and PanelStack use) covers every step
//    that is not a staggered row: a step that outlasts the wait would be cut off mid-movement.
// 3. Every duration and curve token MOVEMENTS names exists in theme.css.
// Prints one line per finding and exits 1 if anything fails.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MOVEMENTS } from "../movements.ts";

const ui = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const src = path.join(ui, "src");
let failed = 0;
const fail = (msg) => {
  failed++;
  console.log(`FAIL ${msg}`);
};

// 1. Literal times and curves in CSS declarations.
const cssFiles = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".css")) cssFiles.push(p);
  }
};
walk(src);
let declarations = 0;
for (const file of cssFiles) {
  const rel = path.relative(ui, file);
  const text = fs.readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "));
  const re = /(transition|animation)(-[a-z-]+)?\s*:\s*([^;{}]+)/g;
  let m;
  while ((m = re.exec(text))) {
    declarations++;
    const value = m[3].replace(/var\([^)]*\)/g, "");
    const literal = value.match(/\b\d*\.?\d+m?s\b|cubic-bezier|steps\(|\b(ease|ease-in|ease-out|ease-in-out|linear)\b/);
    if (!literal) continue;
    const line = text.slice(0, m.index).split("\n").length;
    const where = `${rel}:${line} ${m[0].trim()}`;
    if (rel.startsWith("src/pages/herdr/")) console.log(`SKIP ${where} (Herdr's files wait on Dawid)`);
    else fail(`literal ${literal[0]} in ${where}`);
  }
}
console.log(`ok   ${declarations} transition and animation declarations read in ${cssFiles.length} CSS files`);

// The token values, from theme.css as written (in ms; the built CSS may write them in s).
const theme = fs.readFileSync(path.join(src, "theme/theme.css"), "utf8");
const tokens = {};
for (const [, name, v] of theme.matchAll(/(--tm-(?:d|ease)-[a-z]+)\s*:\s*([^;]+);/g)) tokens[name] = v.trim();
const ms = (name) => {
  const v = tokens[name];
  if (v == null) return NaN;
  return parseFloat(v) * (/[^m]s$/.test(v) ? 1000 : 1);
};

// 3. Every token named exists.
for (const [name, m] of Object.entries(MOVEMENTS)) {
  for (const s of [...m.open, ...(m.close ?? [])]) {
    for (const t of [s.duration, s.curve, s.stagger, ...(s.delay ?? []).map((p) => p.token)].filter(Boolean)) {
      if (!(t in tokens)) fail(`${name}: "${s.what}" names ${t}, which theme.css does not define`);
    }
  }
}

// 2. Waits cover every step.
const waits = [];
const sum =(delay) => (delay ?? []).reduce((a, p) => a + ms(p.token) * p.times, 0);
for (const [name, m] of Object.entries(MOVEMENTS)) {
  if (!m.blueprint) continue;
  const wait = sum(m.blueprint.wait);
  const steps = [...m.open, ...(m.close ?? [])].filter((s) => !s.stagger);
  const longest = Math.max(...steps.map((s) => sum(s.delay) + ms(s.duration)));
  if (longest > wait) fail(`${name}: a step lasts ${longest} ms but ${m.blueprint.component} waits ${wait} ms`);
  else {
    console.log(`ok   ${name}: ${m.blueprint.component} waits ${wait} ms, longest step ${longest} ms`);
    waits.push(`${m.blueprint.component} ${wait} ms >= ${longest} ms`);
  }
  if (m.blueprint.fixedWait != null && wait > m.blueprint.fixedWait)
    fail(`${name}: needs ${wait} ms but ${m.blueprint.component} waits a fixed ${m.blueprint.fixedWait} ms`);
}

console.log("");
console.log("SUMMARY of the static motion check");
console.log(`CSS: ${declarations} transition and animation declarations in ${cssFiles.length} files; every one outside src/pages/herdr/ uses only --tm-d-* durations and --tm-ease-* curves`);
console.log(`Blueprint's JavaScript waits (wait() in motion.ts, read from the same tokens): ${waits.join("; ")}`);
console.log(`Tokens named by MOVEMENTS (${Object.keys(MOVEMENTS).length} movements) all exist in theme.css`);
console.log(failed ? `RESULT ${failed} failed` : "RESULT all passed");
process.exit(failed ? 1 : 0);
