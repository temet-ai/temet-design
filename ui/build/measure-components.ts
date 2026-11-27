// Measures the components temet-work draws from the rendered stories, in every theme, and writes
// build/components.json, which the token exporter puts in dist/tokens.json as `components` and
// `parts`. Run it with Storybook on port 6106 whenever a part, a story or a theme changes:
//
//   node build/measure-components.ts            (from ui/)
//
// For each component it opens the listed stories, takes every element the selector matches,
// names its variant from its classes and attributes, forces each state with DevTools'
// CSS.forcePseudoState (a disabled element is measured once, as "disabled"), and records the
// computed background, text colour, border, corner radius, height, padding, font size and weight,
// and box shadow. Transitions are switched off first, so a state is read at its end value.
// `parts` is every component and docs entry in Storybook's manifests, the ids docs-list returns.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Page } from "./chrome.ts";
import { readThemes, toHex, toShadow } from "./export-tokens.ts";

const UI = join(dirname(fileURLToPath(import.meta.url)), "..");
const STORYBOOK = process.env.STORYBOOK_URL ?? "http://127.0.0.1:6106";

type State = "rest" | "hover" | "active" | "focus";
interface Spec {
  /** The component's name in temet-work. */
  component: string;
  /** Story ids it is measured from. */
  stories: string[];
  /** The elements to measure, anywhere in the document (overlays render in portals). */
  selector: string;
  /** Forced states; a disabled element is measured once, as "disabled". */
  states: State[];
  /** Classes and attributes that name a variant; the rest are ignored. */
  variant?: RegExp;
}

const BP_VARIANT = /^(intent-\w+|minimal|outlined|small|large|fill|active|selected|interactive|elevation-\d|compact|condensed|striped|large|vertical)$/;
const STATES_INTERACTIVE: State[] = ["rest", "hover", "active", "focus"];

/** The components temet-work draws, and where each is measured. */
const SPECS: Spec[] = [
  { component: "Button", stories: ["blueprint-button--intents", "blueprint-button--sizes", "blueprint-button--states"], selector: ".bp6-button", states: STATES_INTERACTIVE },
  { component: "AttentionButton", stories: ["temet-attentionbutton--default"], selector: ".bp6-button", states: STATES_INTERACTIVE },
  { component: "SegmentedControl", stories: ["blueprint-segmentedcontrol--default", "blueprint-segmentedcontrol--small"], selector: ".bp6-segmented-control .bp6-button", states: ["rest", "hover"] },
  { component: "Tag", stories: ["temet-tag--intents", "temet-tag--default"], selector: ".bp6-tag", states: ["rest"] },
  { component: "StatusTag", stories: ["temet-statustag--all-statuses"], selector: ".bp6-tag", states: ["rest"] },
  { component: "StageTag", stories: ["temet-stagetag--all-stages"], selector: ".bp6-tag", states: ["rest"] },
  { component: "InputGroup", stories: ["temet-inputgroup--labelled", "temet-inputgroup--small", "temet-inputgroup--danger", "temet-inputgroup--disabled"], selector: ".bp6-input", states: ["rest", "hover", "focus"] },
  { component: "TextArea", stories: ["blueprint-textarea--default"], selector: "textarea", states: ["rest", "focus"] },
  { component: "HTMLSelect", stories: ["blueprint-htmlselect--default", "blueprint-htmlselect--minimal"], selector: ".bp6-html-select select", states: ["rest", "hover", "focus"] },
  { component: "Checkbox", stories: ["blueprint-checkbox--states"], selector: ".bp6-checkbox .bp6-control-indicator", states: ["rest", "hover"] },
  { component: "Switch", stories: ["blueprint-switch--states"], selector: ".bp6-switch .bp6-control-indicator", states: ["rest", "hover"] },
  { component: "MenuItem", stories: ["blueprint-menuitem--default", "blueprint-menuitem--active", "blueprint-menuitem--selected", "blueprint-menuitem--danger", "blueprint-menuitem--disabled"], selector: ".bp6-menu-item", states: ["rest", "hover"] },
  { component: "Tab", stories: ["blueprint-tabs--default", "blueprint-tabs--with-disabled-tab"], selector: ".bp6-tab", states: ["rest", "hover", "focus"] },
  { component: "Card", stories: ["blueprint-card--default", "blueprint-card--interactive"], selector: ".bp6-card", states: ["rest", "hover"] },
  { component: "Callout", stories: ["blueprint-callout--intents"], selector: ".bp6-callout", states: ["rest"] },
  { component: "HTMLTable", stories: ["blueprint-htmltable--default", "blueprint-htmltable--selected-row"], selector: ".bp6-html-table th, .bp6-html-table td", states: ["rest"] },
  // TableRow draws its selected state on the row's cells.
  { component: "TableRow", stories: ["temet-tablerow--in-a-table"], selector: "#storybook-root tbody td:first-child", states: ["rest", "hover"] },
  { component: "Navbar", stories: ["blueprint-navbar--default"], selector: ".bp6-navbar", states: ["rest"] },
  { component: "ProgressBar", stories: ["blueprint-progressbar--default"], selector: ".bp6-progress-bar, .bp6-progress-meter", states: ["rest"] },
  { component: "Tooltip", stories: ["blueprint-tooltip--opened"], selector: ".bp6-tooltip .bp6-popover-content", states: ["rest"] },
  { component: "Popover", stories: ["blueprint-popover--opened"], selector: ".bp6-popover .bp6-popover-content", states: ["rest"] },
  { component: "Toast", stories: ["blueprint-toast--default", "blueprint-toast--intents"], selector: ".bp6-toast", states: ["rest"] },
  { component: "Dialog", stories: ["blueprint-dialog--default"], selector: ".bp6-dialog, .bp6-dialog-header, .bp6-dialog-footer", states: ["rest"] },
  // temet's own parts: every element with a tm-* class, its variant named by those classes.
  ...(
    [
      ["Heading", ["temet-heading--scale", "temet-heading--with-note"]],
      ["ListRow", ["temet-listrow--agent", "temet-listrow--check", "temet-listrow--decision", "temet-listrow--needs-you", "temet-listrow--review-point"]],
      ["PropertyList", ["temet-propertylist--issue"]],
      ["Meter", ["temet-meter--machine", "temet-meter--full", "temet-meter--empty"]],
      ["CutPanel", ["temet-cutpanel--padded", "temet-cutpanel--attention", "temet-cutpanel--with-section"]],
      ["AppShell", ["temet-appshell--three-columns"]],
      ["TopBar", ["temet-topbar--search-only"]],
      ["SideNav", ["temet-sidenav--projects"]],
      ["PageHeader", ["temet-pageheader--facts"]],
      ["GroupList", ["temet-grouplist--default"]],
      ["MeterList", ["temet-meterlist--machines"]],
      ["NeedsYou", ["temet-needsyou--default"]],
      ["DecisionRow", ["temet-decisionrow--medium-cost", "temet-decisionrow--overturned"]],
      ["MilestonePanel", ["temet-milestonepanel--default"]],
      ["IssueTable", ["temet-issuetable--default", "temet-issuetable--selecting"]],
      ["IssuePane", ["temet-issuepane--plan"]],
      ["CheckList", ["temet-checklist--failed-and-timed"]],
      ["ReviewRounds", ["temet-reviewrounds--default"]],
      ["Disclosure", ["temet-disclosure--closed", "temet-disclosure--open"]],
    ] as [string, string[]][]
  ).map(([component, stories]): Spec => ({ component, stories, selector: "#storybook-root [class*='tm-']", states: ["rest", "hover"], variant: /^tm-[\w-]+$/ })),
];

// In the page: mark the matched elements and name their variants. Returns [variant, disabled][].
const MARK = (selector: string, variant: string) => `(() => {
  const VAR = new RegExp(${JSON.stringify(variant)});
  const els = [...document.querySelectorAll(${JSON.stringify(selector)})];
  return els.map((el, i) => {
    el.setAttribute("data-tm-measure", String(i));
    const names = [...el.classList].map((c) => c.replace(/^bp6-/, "")).filter((c) => VAR.test(c));
    if (el.closest("[aria-selected=true]") || el.getAttribute("aria-current")) names.push("selected");
    if (el.matches("input[type=checkbox]:checked ~ *, :checked + .bp6-control-indicator")) names.push("checked");
    const disabled = el.matches(":disabled, .bp6-disabled, [aria-disabled=true]") || !!el.closest(".bp6-disabled, :disabled");
    return [[...new Set(names)].sort().join(" ") || "default", disabled];
  });
})()`;

const READ = `(() => [...document.querySelectorAll("[data-tm-measure]")].map((el) => {
  const s = getComputedStyle(el);
  const sides = ["top", "right", "bottom", "left"];
  const width = sides.map((d) => parseFloat(s.getPropertyValue("border-" + d + "-width")) || 0);
  const lit = sides.findIndex((d, i) => width[i] > 0 && s.getPropertyValue("border-" + d + "-style") !== "none");
  return {
    background: s.backgroundColor,
    text: s.color,
    borderWidth: width,
    borderColor: lit < 0 ? null : s.getPropertyValue("border-" + sides[lit] + "-color"),
    radius: parseFloat(s.borderTopLeftRadius) || 0,
    height: +el.getBoundingClientRect().height.toFixed(2),
    padding: sides.map((d) => parseFloat(s.getPropertyValue("padding-" + d)) || 0),
    fontSize: parseFloat(s.fontSize),
    fontWeight: +s.fontWeight,
    shadow: s.boxShadow,
  };
}))()`;

type Raw = { background: string; text: string; borderWidth: number[]; borderColor: string | null; radius: number; height: number; padding: number[]; fontSize: number; fontWeight: number; shadow: string };
type Measured = { background: string; text: string; border: { width: number[]; color: string | null }; radius: number; height: number; padding: number[]; fontSize: number; fontWeight: number; shadow: ReturnType<typeof toShadow> };

const resolve = (r: Raw): Measured => ({
  background: toHex(r.background),
  text: toHex(r.text),
  border: { width: r.borderWidth, color: r.borderColor ? toHex(r.borderColor) : null },
  radius: r.radius,
  height: r.height,
  padding: r.padding,
  fontSize: r.fontSize,
  fontWeight: r.fontWeight,
  shadow: toShadow(r.shadow),
});

const PSEUDO: Record<State, string[]> = { rest: [], hover: ["hover"], active: ["hover", "active"], focus: ["focus", "focus-visible"] };

async function openStory(page: Page, id: string, theme: string): Promise<void> {
  await page.goto(`${STORYBOOK}/iframe.html?id=${id}&viewMode=story&globals=theme:${encodeURIComponent(theme)}`);
  await page.eval(`new Promise((done) => {
    const t0 = Date.now();
    const tick = () => {
      const root = document.querySelector("#storybook-root");
      if ((root && root.children.length) || Date.now() - t0 > 8000) document.fonts.ready.then(() => setTimeout(done, 600));
      else setTimeout(tick, 50);
    };
    tick();
  })`);
  await page.eval(`(() => { const s = document.createElement("style"); s.textContent = "*, *::before, *::after { transition: none !important; animation: none !important; }"; document.head.append(s); })()`);
}

async function measureSpec(page: Page, spec: Spec, theme: string): Promise<Record<string, Record<string, Measured>>> {
  const out: Record<string, Record<string, Measured>> = {};
  for (const story of spec.stories) {
    await openStory(page, story, theme);
    const marks = await page.eval<[string, boolean][]>(MARK(spec.selector, (spec.variant ?? BP_VARIANT).source));
    if (!marks.length) throw new Error(`measure-components: ${spec.component}: no "${spec.selector}" in ${story} (${theme})`);
    const { root } = (await page.send("DOM.getDocument", { depth: -1, pierce: false })) as { root: { nodeId: number } };
    const { nodeIds } = (await page.send("DOM.querySelectorAll", { nodeId: root.nodeId, selector: "[data-tm-measure]" })) as { nodeIds: number[] };
    for (const state of spec.states) {
      for (const nodeId of nodeIds) await page.send("CSS.forcePseudoState", { nodeId, forcedPseudoClasses: PSEUDO[state] });
      const read = await page.eval<Raw[]>(READ);
      read.forEach((r, i) => {
        const [variant, disabled] = marks[i];
        const name = disabled ? "disabled" : state;
        if (disabled && state !== spec.states[0]) return;
        // The first element of a variant in a state is the one recorded.
        out[variant] ??= {};
        out[variant][name] ??= resolve(r);
      });
    }
    for (const nodeId of nodeIds) await page.send("CSS.forcePseudoState", { nodeId, forcedPseudoClasses: [] });
  }
  return out;
}

async function json<T>(path: string): Promise<T> {
  const r = await fetch(`${STORYBOOK}${path}`);
  if (!r.ok) throw new Error(`measure-components: ${STORYBOOK}${path} answered ${r.status}; is Storybook running on 6106?`);
  return (await r.json()) as T;
}

async function main(): Promise<void> {
  const components = await json<{ components: Record<string, { id: string; name: string; error?: unknown }> }>("/manifests/components.json");
  const docs = await json<{ docs: Record<string, { id: string; title: string }> }>("/manifests/docs.json");
  const parts = [
    ...Object.values(components.components).map((c) => ({ id: c.id, name: c.name })),
    ...Object.values(docs.docs).map((d) => ({ id: d.id, name: d.title })),
  ];
  const themes = Object.keys(readThemes());
  const page = await Page.open(1440, 900);
  await page.send("DOM.enable");
  await page.send("CSS.enable");
  const measured: Record<string, Record<string, Record<string, Record<string, Measured>>>> = {};
  try {
    for (const theme of themes) {
      measured[theme] = {};
      for (const spec of SPECS) {
        measured[theme][spec.component] = await measureSpec(page, spec, theme);
        // CSS.enable is per document; enable it again after each navigation.
        await page.send("DOM.enable");
        await page.send("CSS.enable");
        process.stdout.write(`${theme} ${spec.component}: ${Object.keys(measured[theme][spec.component]).length} variants\n`);
      }
    }
  } finally {
    await page.close();
  }
  // Every theme must have the same components, variants and states.
  const shape = (t: string) => JSON.stringify(Object.fromEntries(Object.entries(measured[t]).map(([c, v]) => [c, Object.fromEntries(Object.entries(v).map(([n, s]) => [n, Object.keys(s).sort()]))])));
  for (const t of themes.slice(1)) if (shape(t) !== shape(themes[0])) throw new Error(`measure-components: ${t} and ${themes[0]} measured different variants or states`);
  const commit = execFileSync("git", ["rev-parse", "HEAD"], { cwd: UI, encoding: "utf8" }).trim();
  const file = join(UI, "build/components.json");
  writeFileSync(file, JSON.stringify({ commit, storybook: STORYBOOK, parts, components: measured }, null, 2) + "\n");
  console.log(`measure-components: wrote build/components.json (${parts.length} parts, ${SPECS.length} components, ${themes.length} themes)`);
}

await main();
