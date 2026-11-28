// Writes dist/tokens.json, the file temet-work's GPUI (Rust) theme is generated from, at the end
// of `npm run build`. Format (described in full in build/tokens-schema.json):
//
//   version, commit         the package version and the commit the file was built from
//   settings                tokens a user may override, the same for every theme
//   units                   each key's type, the same keys as every theme: color, px, ms, curve,
//                           number, font-stack or shadow
//   themes {name: {...}}    every --bp-* and --tm-* key set on the page root, by its CSS name
//                           verbatim, with values resolved by Chrome: colours "#rrggbbaa", lengths
//                           px numbers, durations ms numbers, curves [x1,y1,x2,y2], font stacks
//                           arrays, shadows arrays of layers; every theme has the same keys
//   fonts                   each TTF in dist/fonts/ with its family, weight and licence file
//   status, stages          from src/temet/status.ts and stages.ts, icons by Blueprint icon name
//   components, parts       measured from the rendered stories (build/components.json, written by
//                           build/measure-components.ts against a running Storybook)
//   motion                  MOVEMENTS from src/motion/movements.ts with every token resolved
//
// Values are read in headless Chrome from a page that loads the built dist/theme.css with each
// theme's classes on <html>, so var(), color-mix() and Blueprint's oklch(from ...) are resolved
// by the engine that renders them. The build stops when two themes differ in keys, when a key
// in tokens-schema.json's required list is missing, when a key of the previous dist/tokens.json is
// gone, or when any value still holds var( or color-mix.
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";
import { Page } from "./chrome.ts";
import { MOVEMENTS, type Movement, type Step, type Value } from "../src/motion/movements.ts";
import { STATUS } from "../src/temet/status.ts";
import { STAGES } from "../src/temet/stages.ts";

const UI = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(UI, "dist");

/** Palette ramps the theme documents (Theme.mdx, "Ramp names"). Blueprint's other hues are left out. */
const DOCUMENTED_RAMPS = /^--bp-palette-(blue|green|orange|red|gray|dark-gray|light-gray)-\d$|^--bp-palette-(black|white)$/;
/** Tokens a person may override in temet-work's settings. */
export const SETTINGS = ["--tm-attention", "--tm-accent-1", "--tm-accent-2", "--tm-accent-3", "--tm-accent-4", "--tm-accent-5", "--tm-accent-6"];
/** Width of the probe page: between --tm-screen-medium and --tm-screen-wide, so the column widths
 *  read their medium values. */
const PROBE_WIDTH = 1440;

type Json = null | boolean | number | string | Json[] | { [k: string]: Json };
type Shadow = { inset: boolean; x: number; y: number; blur: number; spread: number; color: string };

/** The toolbar's themes, by name, with the classes each puts on <html> (from .storybook/preview.tsx). */
export function readThemes(): Record<string, string> {
  const src = readFileSync(join(UI, ".storybook/preview.tsx"), "utf8");
  const body = /const themes: Record<string, string> = \{([^}]*)\}/.exec(src)?.[1];
  if (!body) throw new Error("export-tokens: no `const themes` object in .storybook/preview.tsx");
  const themes: Record<string, string> = {};
  for (const [, name, classes] of body.matchAll(/["']?([\w-]+)["']?\s*:\s*"([^"]*)"/g)) themes[name] = classes;
  if (Object.keys(themes).length < 2) throw new Error(`export-tokens: read ${Object.keys(themes).length} themes from preview.tsx`);
  return themes;
}

/** The custom property names a theme file declares, outside its @media blocks. */
function declaredKeys(file: string): string[] {
  const css = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const top = css.replace(/@media[^{]*\{(?:[^{}]*\{[^}]*\})*[^}]*\}/g, "");
  return [...new Set([...top.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]))].sort();
}

/** Fails when the theme files do not declare the same keys. */
function checkThemeFiles(): void {
  const dir = join(UI, "src/theme/themes");
  const files = readdirSync(dir).filter((f) => f.endsWith(".css"));
  const sets = files.map((f) => ({ f, keys: declaredKeys(join(dir, f)) }));
  const [first, ...rest] = sets;
  for (const s of rest) {
    const missing = first.keys.filter((k) => !s.keys.includes(k));
    const extra = s.keys.filter((k) => !first.keys.includes(k));
    if (missing.length || extra.length)
      throw new Error(`export-tokens: ${s.f} and ${first.f} declare different keys. Missing from ${s.f}: ${missing.join(", ") || "none"}; only in ${s.f}: ${extra.join(", ") || "none"}`);
  }
}

// In the page: every --bp-*/--bp6-*/--tm-* name declared on a root selector, each resolved on <html>.
// Colours are resolved by assigning them to a real property, since a custom property's computed
// value keeps color-mix() as written.
const READ_IN_PAGE = `(() => {
  const ROOT = /(^|,)\\s*(:root|html|\\.bp6-dark|\\.tm-theme-[\\w-]+|\\[data-bp-color-scheme[^\\]]*\\])\\s*(,|$)/;
  const names = new Set();
  const walk = (rules) => { for (const r of rules) {
    if (r.selectorText !== undefined) { if (ROOT.test(r.selectorText)) for (const n of r.style) if (/^--(bp6?|tm)-/.test(n)) names.add(n); }
    else if (r.cssRules) walk(r.cssRules);
  } };
  for (const s of document.styleSheets) walk(s.cssRules);
  const cs = getComputedStyle(document.documentElement);
  const probe = document.createElement("div");
  document.body.append(probe);
  const out = {};
  for (const n of [...names].sort()) {
    const raw = cs.getPropertyValue(n).trim();
    let color = null, shadow = null;
    const flat = /^linear-gradient\\((.*) 0 0\\)$/.exec(raw);
    const asColor = flat ? flat[1] : raw;
    if (asColor && CSS.supports("color", asColor)) { probe.style.color = ""; probe.style.color = asColor; color = getComputedStyle(probe).color; }
    else if (/\\dpx/.test(raw) && CSS.supports("box-shadow", raw)) { probe.style.boxShadow = raw; shadow = getComputedStyle(probe).boxShadow; }
    out[n] = { raw, color, shadow };
  }
  return out;
})()`;

type Read = Record<string, { raw: string; color: string | null; shadow: string | null }>;

const hex2 = (n: number) => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, "0");

/** OKLab to sRGB channels 0..255 (Björn Ottosson's matrices, as in CSS Color 4). */
function oklabToRgb(L: number, a: number, b: number): number[] {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const lin = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  return lin.map((c) => 255 * (Math.abs(c) <= 0.0031308 ? 12.92 * c : Math.sign(c) * (1.055 * Math.abs(c) ** (1 / 2.4) - 0.055)));
}

/** rgb(), rgba(), color(srgb ...), oklab() or oklch() as Chrome serialises it, to #rrggbbaa. */
export function toHex(css: string): string {
  const ok = /^(oklab|oklch)\(\s*([-\d.e]+%?)\s+([-\d.e]+%?)\s+([-\d.e]+|none)(?:\s*\/\s*([\d.e]+%?))?\s*\)$/.exec(css);
  if (ok) {
    const pct = (v: string, scale: number) => (v.endsWith("%") ? (parseFloat(v) / 100) * scale : parseFloat(v));
    const L = pct(ok[2], 1);
    let a: number, b: number;
    if (ok[1] === "oklab") [a, b] = [pct(ok[3], 0.4), pct(ok[4], 0.4)];
    else {
      const C = pct(ok[3], 0.4), h = ok[4] === "none" ? 0 : (parseFloat(ok[4]) * Math.PI) / 180;
      [a, b] = [C * Math.cos(h), C * Math.sin(h)];
    }
    const alpha = ok[5] === undefined ? 1 : pct(ok[5], 1);
    const [r, g, bl] = oklabToRgb(L, a, b);
    return `#${hex2(r)}${hex2(g)}${hex2(bl)}${hex2(alpha * 255)}`;
  }
  let m = /^rgba?\(\s*([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\s*\)$/.exec(css);
  if (m) return `#${hex2(+m[1])}${hex2(+m[2])}${hex2(+m[3])}${hex2((m[4] === undefined ? 1 : +m[4]) * 255)}`;
  m = /^color\(srgb\s+([-\d.e]+)\s+([-\d.e]+)\s+([-\d.e]+)(?:\s*\/\s*([\d.e]+))?\s*\)$/.exec(css);
  if (m) return `#${hex2(+m[1] * 255)}${hex2(+m[2] * 255)}${hex2(+m[3] * 255)}${hex2((m[4] === undefined ? 1 : +m[4]) * 255)}`;
  throw new Error(`export-tokens: cannot read the colour "${css}"`);
}

/** A computed box-shadow ("rgba(...) 0px 1px 2px 0px inset, ...") to its layers. */
export function toShadow(css: string): Shadow[] {
  if (css === "none") return [];
  const layers = css.split(/,(?![^(]*\))/).map((s) => s.trim());
  return layers.map((layer) => {
    const color = /((?:rgba?|color|oklab|oklch)\([^)]*\))/.exec(layer)?.[1];
    if (!color) throw new Error(`export-tokens: no colour in the shadow "${layer}"`);
    const rest = layer.replace(color, "").trim();
    const nums = [...rest.matchAll(/(-?[\d.]+)px/g)].map((x) => +x[1]);
    const [x = 0, y = 0, blur = 0, spread = 0] = nums;
    return { inset: /\binset\b/.test(rest), x, y, blur, spread, color: toHex(color) };
  });
}

const CURVES: Record<string, number[]> = {
  linear: [0, 0, 1, 1],
  ease: [0.25, 0.1, 0.25, 1],
  "ease-in": [0.42, 0, 1, 1],
  "ease-out": [0, 0, 0.58, 1],
  "ease-in-out": [0.42, 0, 0.58, 1],
};

/** A token's type, the `units` entry temet-work picks its Rust type from. */
export type Unit = "color" | "px" | "ms" | "curve" | "number" | "font-stack" | "shadow";

/** One resolved value, typed from what it is. */
function resolveValue(name: string, v: { raw: string; color: string | null; shadow: string | null }): [Unit, Json] {
  const raw = v.raw;
  if (raw === "") throw new Error(`export-tokens: ${name} has no value on the page root`);
  if (/family|^--tm-font-/.test(name)) return ["font-stack", raw.split(",").map((s) => s.trim().replace(/^["']|["']$/g, ""))];
  if (v.color) return ["color", toHex(v.color)];
  if (v.shadow) return ["shadow", toShadow(v.shadow)];
  let m = /^cubic-bezier\(([^)]*)\)$/.exec(raw);
  if (m) return ["curve", m[1].split(",").map((s) => +s.trim())];
  if (raw in CURVES) return ["curve", CURVES[raw]];
  m = /^(-?[\d.]+)(ms|s)$/.exec(raw);
  if (m) return ["ms", +(+m[1] * (m[2] === "s" ? 1000 : 1)).toFixed(3)];
  m = /^(-?[\d.]+)px$/.exec(raw);
  if (m) return ["px", +m[1]];
  if (/^-?[\d.]+$/.test(raw)) return ["number", +raw];
  throw new Error(`export-tokens: ${name} = "${raw}" is not a colour, length, duration, curve, number, font stack or shadow`);
}

/** Each key's unit, which must be the same in every theme. */
function unitsOf(themes: Record<string, { units: Record<string, Unit> }>): Record<string, Unit> {
  const names = Object.keys(themes);
  const units = themes[names[0]].units;
  const clash = names.slice(1).flatMap((t) => Object.entries(themes[t].units).filter(([k, u]) => units[k] !== undefined && units[k] !== u).map(([k, u]) => `${k} is ${units[k]} in ${names[0]} and ${u} in ${t}`));
  if (clash.length) throw new Error(`export-tokens: a token has a different type in two themes: ${clash.join(", ")}`);
  return units;
}

/** Every theme's keys and resolved values, read in Chrome from the built theme.css. */
export async function readThemeValues(themes: Record<string, string>): Promise<Record<string, { values: Record<string, Json>; units: Record<string, Unit> }>> {
  const css = join(DIST, "theme.css");
  if (!existsSync(css)) throw new Error("export-tokens: dist/theme.css is missing; the library build writes it");
  const sheet = readFileSync(css, "utf8").replace(/<\/style/gi, "<\\/style");
  const page = await Page.open(PROBE_WIDTH, 900);
  try {
    const out: Record<string, { values: Record<string, Json>; units: Record<string, Unit> }> = {};
    for (const [name, classes] of Object.entries(themes)) {
      // The stylesheet is inlined: a linked file:// sheet is cross-origin to a data: page, and its
      // rules could not be read.
      const html = `<!doctype html><html class="${classes}"><head><meta charset="utf-8"><style>${sheet}</style></head><body></body></html>`;
      await page.goto(`data:text/html;base64,${Buffer.from(html).toString("base64")}`);
      const read = await page.eval<Read>(READ_IN_PAGE);
      const values: Record<string, Json> = {};
      const units: Record<string, Unit> = {};
      for (const key of Object.keys(read).sort()) {
        if (key.startsWith("--bp-palette-") && !DOCUMENTED_RAMPS.test(key)) continue;
        [units[key], values[key]] = resolveValue(key, read[key]);
      }
      out[name] = { values, units };
    }
    return out;
  } finally {
    await page.close();
  }
}

/** Blueprint's icon name from an icon component: TickCircle's displayName ends ".TickCircleIcon". */
function iconName(icon: unknown): string {
  const display = (icon as { displayName?: string }).displayName ?? "";
  const pascal = /\.(\w+)Icon$/.exec(display)?.[1];
  if (!pascal) throw new Error(`export-tokens: cannot read an icon name from "${display}"`);
  return pascal.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([A-Z])([A-Z][a-z])/g, "$1-$2").toLowerCase();
}

/** MOVEMENTS with every token resolved: durations and delays to ms, curves to arrays, lengths to px. */
function resolveMotion(tokens: Record<string, Json>): Json {
  const num = (t: string): number => {
    const v = tokens[t];
    if (typeof v !== "number") throw new Error(`export-tokens: motion names ${t}, which is not a number token`);
    return v;
  };
  const curve = (t: string): Json => {
    const v = tokens[t];
    if (!Array.isArray(v)) throw new Error(`export-tokens: motion names ${t}, which is not a curve token`);
    return v;
  };
  const delay = (d: { token: string; times: number }[]) => +d.reduce((sum, p) => sum + num(p.token) * p.times, 0).toFixed(3);
  const value = (v: number | string): Json => {
    if (typeof v === "number") return v;
    let m = /^(--[\w-]+)$/.exec(v);
    if (m) return num(m[1]);
    m = /^-\((--[\w-]+)\)$/.exec(v);
    if (m) return -num(m[1]);
    return v;
  };
  const values = (r: Record<string, Value>) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, value(v)]));
  const step = (s: Step): Json => {
    const o: Record<string, Json> = { what: s.what, from: values(s.from), to: values(s.to), duration: num(s.duration), curve: curve(s.curve) };
    if (s.delay) o.delay = delay(s.delay);
    if (s.stagger) o.stagger = num(s.stagger);
    return o;
  };
  const out: Record<string, Json> = {};
  for (const [name, m] of Object.entries(MOVEMENTS as Record<string, Movement>)) {
    const o: Record<string, Json> = { for: m.for, open: m.open.map(step) };
    if (m.close) o.close = m.close.map(step);
    const r: Record<string, Json> = { kind: m.reduced.kind };
    if (m.reduced.duration) r.duration = num(m.reduced.duration);
    if (m.reduced.curve) r.curve = curve(m.reduced.curve);
    o.reduced = r;
    if (m.blueprint) {
      const b = m.blueprint;
      o.blueprint = { component: b.component, wait: delay(b.wait), ...(b.fixedWait !== undefined ? { fixedWait: b.fixedWait } : {}) };
    }
    out[name] = o;
  }
  return out;
}

function gitCommit(): string {
  try {
    return execFileSync("git", ["rev-parse", "HEAD"], { cwd: UI, encoding: "utf8" }).trim();
  } catch {
    return "unknown";
  }
}

/** The font files in build/fonts/, copied to dist/fonts/: TTF from each face's upstream repository
 *  (build/fonts/<face>/SOURCE.txt says which commit), since GPUI's Linux text stack cannot read
 *  woff2. The variable file is listed with weight null and the axes it has. */
const FONTS: { family: string; weight: number | null; axes?: string[]; file: string; licence: string }[] = [
  { family: "Archivo", weight: 400, file: "fonts/archivo/Archivo-Regular.ttf", licence: "fonts/archivo/OFL.txt" },
  { family: "Archivo", weight: 500, file: "fonts/archivo/Archivo-Medium.ttf", licence: "fonts/archivo/OFL.txt" },
  { family: "Archivo", weight: 600, file: "fonts/archivo/Archivo-SemiBold.ttf", licence: "fonts/archivo/OFL.txt" },
  { family: "Archivo", weight: 700, file: "fonts/archivo/Archivo-Bold.ttf", licence: "fonts/archivo/OFL.txt" },
  { family: "Archivo", weight: null, axes: ["wdth", "wght"], file: "fonts/archivo/Archivo[wdth,wght].ttf", licence: "fonts/archivo/OFL.txt" },
  { family: "Big Shoulders Display", weight: 600, file: "fonts/big-shoulders-display/BigShouldersDisplay-SemiBold.ttf", licence: "fonts/big-shoulders-display/OFL.txt" },
  { family: "Big Shoulders Display", weight: 700, file: "fonts/big-shoulders-display/BigShouldersDisplay-Bold.ttf", licence: "fonts/big-shoulders-display/OFL.txt" },
  { family: "IBM Plex Mono", weight: 400, file: "fonts/ibm-plex-mono/IBMPlexMono-Regular.ttf", licence: "fonts/ibm-plex-mono/LICENSE.txt" },
  { family: "IBM Plex Mono", weight: 500, file: "fonts/ibm-plex-mono/IBMPlexMono-Medium.ttf", licence: "fonts/ibm-plex-mono/LICENSE.txt" },
  { family: "IBM Plex Mono", weight: 600, file: "fonts/ibm-plex-mono/IBMPlexMono-SemiBold.ttf", licence: "fonts/ibm-plex-mono/LICENSE.txt" },
];

/** Copies build/fonts/<face>/ to dist/fonts/<face>/, after checking every listed file is there. */
function copyFonts(): string[] {
  const src = join(UI, "build");
  const missing = FONTS.flatMap((f) => [f.file, f.licence]).filter((p) => !existsSync(join(src, p)));
  if (missing.length) throw new Error(`export-tokens: font files missing from build/: ${[...new Set(missing)].join(", ")}`);
  const copied: string[] = [];
  for (const face of readdirSync(join(src, "fonts"), { withFileTypes: true }).filter((d) => d.isDirectory())) {
    const to = join(DIST, "fonts", face.name);
    mkdirSync(to, { recursive: true });
    for (const f of readdirSync(join(src, "fonts", face.name))) {
      copyFileSync(join(src, "fonts", face.name, f), join(to, f));
      copied.push(`fonts/${face.name}/${f}`);
    }
  }
  return copied;
}

// temet-work's GPUI parts look themselves up by the component look keys ("Component / variant /
// state"), so the keys are an interface. LOOK_KEYS is the committed baseline; LOOK_KEY_RENAMES maps
// an old key to its new name for a deliberate rename. The measurer adds new keys to the baseline
// and refuses to write a measure that drops one; the build refuses a components.json whose keys
// differ from the baseline after renames.
export const LOOK_KEYS = "build/look-keys.json";
export const LOOK_KEY_RENAMES = "build/look-key-renames.json";

type Measures = Record<string, Record<string, Record<string, Record<string, unknown>>>>;

/** Every "Component / variant / state" key of one theme's measures. */
export function lookKeys(theme: Record<string, Record<string, Record<string, unknown>>>): string[] {
  return Object.entries(theme)
    .flatMap(([c, variants]) => Object.entries(variants).flatMap(([v, states]) => Object.keys(states).map((s) => `${c} / ${v} / ${s}`)))
    .sort();
}

export function readLookKeys(): string[] {
  const file = join(UI, LOOK_KEYS);
  if (!existsSync(file)) throw new Error(`export-tokens: ${LOOK_KEYS} is missing; it is the committed list of component look keys temet-work reads`);
  return (JSON.parse(readFileSync(file, "utf8")) as { keys: string[] }).keys;
}

export function readLookKeyRenames(): Record<string, string> {
  const file = join(UI, LOOK_KEY_RENAMES);
  return existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as { renames: Record<string, string> }).renames : {};
}

/** The baseline with every rename applied, each new name paired with the baseline key it came from. */
export function expectedLookKeys(): Map<string, string> {
  const renames = readLookKeyRenames();
  return new Map(readLookKeys().map((k) => [renames[k] ?? k, k]));
}

/** Baseline keys (after renames) that `keys` lacks, named as "key" or "old -> new". */
export function missingLookKeys(keys: string[]): string[] {
  const have = new Set(keys);
  return [...expectedLookKeys()].filter(([now]) => !have.has(now)).map(([now, old]) => (now === old ? now : `${old} -> ${now}`));
}

/** Throws unless every theme's measured keys equal the baseline after renames, naming each key. */
export function checkLookKeys(components: Measures): void {
  const expected = expectedLookKeys();
  const problems = Object.entries(components).flatMap(([t, measures]) => {
    const keys = lookKeys(measures);
    const lost = missingLookKeys(keys).map((k) => `${t}: missing ${k}`);
    const extra = keys.filter((k) => !expected.has(k)).map((k) => `${t}: not in the baseline ${k}`);
    return [...lost, ...extra];
  });
  if (problems.length)
    throw new Error(
      `export-tokens: build/components.json does not match ${LOOK_KEYS}, the component look keys temet-work reads. ` +
        `A missing key needs its part's naming restored, or an "old": "new" entry in ${LOOK_KEY_RENAMES}; ` +
        `a key not in the baseline is added by re-running node build/measure-components.ts.\n  ${problems.join("\n  ")}`,
    );
}

/** The newest commit that touched what the measures are read from. */
const MEASURED_FROM = ["src/theme", "src/temet", "src/stories/blueprint"];

/** Throws when the measures predate the last commit to the theme, the parts or the Blueprint stories. */
export function checkMeasureFresh(measuredAt: string): void {
  const git = (...args: string[]) => execFileSync("git", args, { cwd: UI, encoding: "utf8" }).trim();
  const last = git("log", "-1", "--format=%H", "--", ...MEASURED_FROM);
  if (!last) return;
  try {
    git("merge-base", "--is-ancestor", last, measuredAt);
  } catch {
    throw new Error(
      `export-tokens: build/components.json was measured at ${measuredAt.slice(0, 7)}, before ${last.slice(0, 7)} changed ${MEASURED_FROM.join(", ")}; ` +
        `re-measure with Storybook on 6106: node build/measure-components.ts`,
    );
  }
}

/** Checks the file before it is written. Throws with every problem found. */
export function checkTokens(tokens: Record<string, Json>, previous: Record<string, Json> | null): void {
  const problems: string[] = [];
  const schema = JSON.parse(readFileSync(join(UI, "build/tokens-schema.json"), "utf8")) as { $defs: { requiredKeys: string[] } };
  const themes = tokens.themes as Record<string, Record<string, Json>>;
  const names = Object.keys(themes);
  const keysOf = (t: string) => Object.keys(themes[t]).sort();
  const unitKeys = Object.keys((tokens.units ?? {}) as Record<string, Json>).sort();
  for (const t of names) {
    const a = keysOf(t);
    const diff = [...a.filter((k) => !unitKeys.includes(k)).map((k) => `${k} has no unit`), ...unitKeys.filter((k) => !a.includes(k)).map((k) => `${k} has a unit but is not in ${t}`)];
    if (diff.length) problems.push(`units and ${t} differ in keys: ${diff.join(", ")}`);
  }
  for (const t of names.slice(1)) {
    const a = keysOf(names[0]), b = keysOf(t);
    const diff = [...a.filter((k) => !b.includes(k)).map((k) => `${k} only in ${names[0]}`), ...b.filter((k) => !a.includes(k)).map((k) => `${k} only in ${t}`)];
    if (diff.length) problems.push(`themes differ in keys: ${diff.join(", ")}`);
  }
  for (const t of names) {
    const missing = schema.$defs.requiredKeys.filter((k) => !(k in themes[t]));
    if (missing.length) problems.push(`${t} lacks required keys: ${missing.join(", ")}`);
    for (const s of tokens.settings as string[]) if (!(s in themes[t])) problems.push(`setting ${s} is not a key of ${t}`);
  }
  if (previous && typeof previous.themes === "object" && previous.themes) {
    for (const [t, vals] of Object.entries(previous.themes as Record<string, Record<string, Json>>)) {
      if (!themes[t]) { problems.push(`theme ${t} was in the previous build and is gone`); continue; }
      const gone = Object.keys(vals).filter((k) => !(k in themes[t]));
      if (gone.length) problems.push(`${t} lost keys since the previous build: ${gone.join(", ")}`);
    }
  }
  const text = JSON.stringify(tokens);
  for (const bad of ["var(", "color-mix", "turquoise", "cerulean", "sepia"]) if (text.includes(bad)) problems.push(`the file contains "${bad}"`);
  if (problems.length) throw new Error(`export-tokens: dist/tokens.json fails its checks:\n  ${problems.join("\n  ")}`);
}

/** Builds the whole file. */
export async function buildTokens(): Promise<Record<string, Json>> {
  checkThemeFiles();
  const pkg = JSON.parse(readFileSync(join(UI, "package.json"), "utf8")) as { version: string };
  const read = await readThemeValues(readThemes());
  const themes = Object.fromEntries(Object.entries(read).map(([t, r]) => [t, r.values]));
  const units = unitsOf(read);
  const measuredFile = join(UI, "build/components.json");
  if (!existsSync(measuredFile)) throw new Error("export-tokens: build/components.json is missing; run node build/measure-components.ts with Storybook on 6106");
  const measured = JSON.parse(readFileSync(measuredFile, "utf8")) as { commit: string; parts: Json; components: Json };
  checkMeasureFresh(measured.commit);
  checkLookKeys(measured.components as Measures);
  const first = themes[Object.keys(themes)[0]];
  const tokens: Record<string, Json> = {
    version: pkg.version,
    commit: gitCommit(),
    settings: SETTINGS,
    units,
    themes,
    fonts: FONTS,
    status: Object.entries(STATUS).map(([name, s]) => ({ name, word: s.word, icon: iconName(s.icon), intent: s.intent })),
    stages: Object.entries(STAGES).map(([name, icon]) => ({ name, icon: iconName(icon) })),
    parts: measured.parts,
    components: measured.components,
    componentsCommit: measured.commit,
    motion: resolveMotion(first),
  };
  return tokens;
}

/** The Vite plugin: reads the previous file before Vite empties dist/, writes the new one after. */
export function exportTokens(): Plugin {
  let previous: Record<string, Json> | null = null;
  return {
    name: "temet-export-tokens",
    apply: "build",
    buildStart() {
      const file = join(DIST, "tokens.json");
      previous = existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as Record<string, Json>) : null;
    },
    async closeBundle() {
      const tokens = await buildTokens();
      checkTokens(tokens, previous);
      const fonts = copyFonts();
      writeFileSync(join(DIST, "tokens.json"), JSON.stringify(tokens, null, 2) + "\n");
      const themes = tokens.themes as Record<string, Record<string, Json>>;
      const counts = Object.entries(themes).map(([t, v]) => `${t} ${Object.keys(v).length}`).join(", ");
      console.log(`export-tokens: dist/tokens.json written (keys per theme: ${counts}; components measured at ${String(tokens.componentsCommit).slice(0, 7)}; ${fonts.length} font files copied)`);
    },
  };
}
