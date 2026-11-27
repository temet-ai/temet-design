// Every movement temet's parts make, written once. Each function takes its durations, curves,
// delays and staggers from MOVEMENTS in movements.ts, which names the --tm-d-* and --tm-ease-*
// tokens in theme.css; ui/src/theme/motion.css moves Blueprint's overlays from the same data, and
// wait() gives Blueprint's JavaScript the time to wait before it unmounts their content.
//
// k scales every duration: 1 everywhere, more for slow motion in Storybook's demos.
// Under reduced motion nothing moves: what appears or leaves fades over --tm-d-state, and a change
// of size or value happens at once.
import { MOVEMENTS, type Delay, type DurationToken, type MovementName, type Step } from "./movements";

export { MOVEMENTS } from "./movements";
export type { CurveToken, Delay, DurationToken, Movement, MovementName, Reduced, Step, Value } from "./movements";

/** Options every movement takes. */
export type Speed = {
  /** Multiplies every duration; 1 is real speed. */
  k?: number;
};

const M = MOVEMENTS;

const tok = (name: string, el: Element = document.documentElement) => getComputedStyle(el).getPropertyValue(name).trim();

/** True when the person has asked for reduced motion. */
export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const MOVES: DurationToken[] = ["--tm-d-small", "--tm-d-panel", "--tm-d-stage", "--tm-d-stagger"];

/** A CSS time in ms: "250ms", or "0.25s" / ".25s" as a minifier writes it. */
const ms = (v: string) => (parseFloat(v) || 0) * (/[^m]s$/.test(v) ? 1000 : 1);

/** A duration in ms from its token. A movement is 0 under reduced motion. */
export const d = (name: DurationToken, k = 1) => (still() && MOVES.includes(name) ? 0 : ms(tok(name)) * k);

/** The duration of a change of colour or opacity alone: --tm-d-state under reduced motion. */
export const fade = (name: DurationToken, k = 1) => (still() ? ms(tok("--tm-d-state")) * k : d(name, k));

/** A delay written in tokens, in ms. */
const after = (delay: Delay | undefined, k: number) => (delay ?? []).reduce((sum, p) => sum + d(p.token, k) * p.times, 0);
const ease = (step: Step) => tok(step.curve);
const play = (el: Element, frames: Keyframe[], duration: number, easing: string, more: KeyframeAnimationOptions = {}) =>
  el.animate(frames, { duration, easing, ...more });
const lift = (up = false) => (still() ? "none" : `translateY(${up ? "-" : ""}${tok("--tm-rise")})`);

/** How long Blueprint's JavaScript must wait before it unmounts a component's content, in ms: pass it
 *  as `transitionDuration` to Dialog, Drawer, Overlay2, Popover, Tooltip or Collapse. It covers the
 *  longest step in ui/src/theme/motion.css, plus a margin of --tm-d-stagger. Under reduced motion it
 *  is the length of a fade, --tm-d-state, plus the same margin; never 0, because Blueprint's
 *  Collapse does not finish closing when it waits 0 ms. */
export function wait(name: "popover" | "tooltip" | "dialog" | "drawer" | "collapseBlueprint" | "toast" | "panelStack") {
  if (still()) return fade("--tm-d-state") + ms(tok("--tm-d-stagger"));
  return after(M[name].blueprint.wait, 1);
}

/** Rows arrive one after another from the top: the last step of every build-up.
 *  Returns the time in ms until the last row has arrived. */
export function arrive(
  rows: Element[],
  { k = 1, start = 0, from = "below", step = M.arrive.open[0] }: Speed & { start?: number; from?: "below" | "above"; step?: Step } = {},
) {
  const each = fade(step.duration, k);
  const gap = d(step.stagger ?? "--tm-d-stagger", k);
  // Under reduced motion the rows only fade in.
  const frames: Keyframe[] = still()
    ? [{ opacity: 0 }, { opacity: 1 }]
    : [{ opacity: 0, transform: lift(from === "above") }, { opacity: 1, transform: "none" }];
  rows.forEach((row, i) => play(row, frames, each, ease(step), { delay: start + i * gap, fill: "backwards" }));
  return start + Math.max(0, rows.length - 1) * gap + each;
}

/** A body grows to its height or closes, from the height it has now, so a second click reverses it.
 *  Opening takes --tm-d-panel easing out while its rows arrive; closing takes --tm-d-small easing in.
 *  `rest` is the height in px it keeps when closed: 0, or the first few items of a menu that opens to
 *  show all of them. */
export function grow(body: HTMLElement, open: boolean, { k = 1, rows = [], rest = 0 }: Speed & { rows?: Element[]; rest?: number } = {}) {
  const step = open ? M.grow.open[0] : M.grow.close[0];
  const from = body.getBoundingClientRect().height;
  body.getAnimations().forEach((a) => a.cancel());
  body.hidden = false;
  body.style.height = open ? "auto" : `${rest}px`;
  const to = body.getBoundingClientRect().height;
  const t = d(step.duration, k);
  body.style.overflow = "hidden";
  const a = play(body, [{ height: `${from}px` }, { height: `${to}px` }], t, ease(step));
  a.finished.then(
    () => {
      if (open) {
        body.style.overflow = "";
        body.style.height = "";
      } else if (!rest) body.style.overflow = "";
    },
    () => undefined,
  );
  if (open && rows.length) return Math.max(t, arrive(rows, { k, from: "above", step: M.grow.open[1] }));
  return t;
}

/** A popout (menu, select list, popover) unfolds from its control: the surface opens downward from
 *  the control's edge, then its items arrive one after another. Under reduced motion it only fades in. */
export function unfold(el: HTMLElement, items: Element[] = [], { k = 1 }: Speed = {}) {
  const [surface, item] = M.unfold.open;
  const t = d(surface.duration, k);
  if (still()) {
    play(el, [{ opacity: 0 }, { opacity: 1 }], fade(surface.duration, k), ease(surface));
    return fade(surface.duration, k);
  }
  const m = `-${tok("--tm-slide")}`; // room for the shadow outside the clip while the surface opens
  play(el, [{ clipPath: `inset(${m} ${m} 100% ${m})` }, { clipPath: `inset(${m})` }], t, ease(surface));
  const gap = d(item.stagger ?? "--tm-d-stagger", k);
  items.forEach((it, i) =>
    play(it, [{ opacity: 0, transform: lift(true) }, { opacity: 1, transform: "none" }], d(item.duration, k), ease(item), {
      delay: gap * i,
      fill: "backwards",
    }),
  );
  return Math.max(t, d(item.duration, k) + gap * Math.max(0, items.length - 1));
}

/** A popout closes faster than it opened: it fades out over --tm-d-state. */
export const fold = (el: Element, { k = 1 }: Speed = {}) => play(el, [{ opacity: 1 }, { opacity: 0 }], fade(M.fold.open[0].duration, k), ease(M.fold.open[0]));

/** Something small appears in place, such as a tooltip: it fades, it does not move. */
export const show = (el: Element, { k = 1 }: Speed = {}) => play(el, [{ opacity: 0 }, { opacity: 1 }], fade(M.show.open[0].duration, k), ease(M.show.open[0]));

/** Something small leaves in place. */
export const hide = (el: Element, { k = 1 }: Speed = {}) => play(el, [{ opacity: 1 }, { opacity: 0 }], fade(M.hide.open[0].duration, k), ease(M.hide.open[0]));

/** A side pane slides in from its edge over --tm-d-panel, easing out, and its contents arrive once it
 *  is in place; it leaves the same way over --tm-d-small, easing in. Under reduced motion it fades.
 *  Returns the time it takes. */
export function pane(el: Element, open: boolean, { k = 1, parts = [] }: Speed & { parts?: Element[] } = {}) {
  el.getAnimations().forEach((a) => a.cancel());
  const step = open ? M.pane.open[0] : M.pane.close[0];
  const t = fade(step.duration, k);
  const on: Keyframe = still() ? { opacity: 1 } : { transform: "none" };
  const off: Keyframe = still() ? { opacity: 0 } : { transform: "translateX(100%)" };
  if (open) {
    play(el, [off, on], t, ease(step));
    return Math.max(t, arrive(parts, { k, start: after(M.pane.open[1].delay, k), step: M.pane.open[1] }));
  }
  play(el, [on, off], t, ease(step), { fill: "forwards" });
  return t;
}

/** Something arrives over an edge from a short way off, such as a notice, and leaves the way it came. */
export function edge(el: Element, open: boolean, { k = 1 }: Speed = {}) {
  const step = open ? M.edge.open[0] : M.edge.close[0];
  const off: Keyframe = still() ? { opacity: 0 } : { transform: `translateX(${tok("--tm-slide")})`, opacity: 0 };
  const on: Keyframe = still() ? { opacity: 1 } : { transform: "none", opacity: 1 };
  return play(el, open ? [off, on] : [on, off], fade(step.duration, k), ease(step), { fill: "both" });
}

/** An item leaves for good and closes up its space, so what is below moves up; it can come back the same way. */
export function collapse(el: HTMLElement, open: boolean, { k = 1 }: Speed = {}) {
  const step = open ? M.collapse.open[0] : M.collapse.close[0];
  const gap = parseFloat(getComputedStyle(el.parentElement!).rowGap) || 0;
  const h = el.offsetHeight;
  const shut: Keyframe[] = [
    { height: `${h}px`, opacity: 1, marginBottom: "0px" },
    { height: "0px", paddingTop: "0px", paddingBottom: "0px", borderBottomWidth: "0px", opacity: 0, marginBottom: `${-gap}px` },
  ];
  el.style.overflow = "hidden";
  const a = play(el, open ? shut.slice().reverse() : shut, d(step.duration, k), ease(step), {
    fill: open ? "none" : "forwards",
  });
  a.finished.then(
    () => (el.style.overflow = ""),
    () => (el.style.overflow = ""),
  );
  return a;
}

/** A cut-corner panel (CutPanel) builds up: its area opens from the top, then its border draws along
 *  the cut, then its rows arrive one after another. Rows are the section header, table rows and
 *  [data-row] elements inside the panel, or the body's children when it has none of those.
 *  Under reduced motion the panel fades in. Returns the time in ms until it has finished. */
export function buildUp(panel: HTMLElement, { k = 1, lead = 0, rows }: Speed & { lead?: number; rows?: Element[] } = {}) {
  const [areaStep, lineStep, rowStep] = M.buildUp.open;
  const body = panel.querySelector<HTMLElement>(":scope > .tm-cut-body") ?? panel;
  const found = body.querySelectorAll(".bp6-section-header, tbody tr, [data-row]");
  const items = rows ?? (found.length ? [...found] : [...body.children]);
  panel.querySelector(":scope > svg.tm-draw")?.remove();
  panel.getAnimations().forEach((a) => a.cancel());
  if (still()) {
    const t = fade(areaStep.duration, k);
    play(panel, [{ opacity: 0 }, { opacity: 1 }], t, tok("--tm-ease-state"), { delay: lead, fill: "backwards" });
    return lead + t;
  }

  const area = d(areaStep.duration, k);
  const line = d(lineStep.duration, k);

  const w = panel.offsetWidth;
  const h = panel.offsetHeight;
  const c = parseFloat(tok("--tm-cut", panel)) || 0;
  const o = 0.5;
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const path = document.createElementNS(ns, "path");
  svg.setAttribute("class", "tm-draw");
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.setAttribute("aria-hidden", "true");
  path.setAttribute("d", `M${c + o},${o} H${w - o} V${h - c - o} L${w - c - o},${h - o} H${o} V${c + o} Z`);
  path.setAttribute("pathLength", "1");
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", getComputedStyle(panel).backgroundColor);
  path.setAttribute("stroke-width", "1");
  path.style.strokeDasharray = "1";
  path.style.strokeDashoffset = "1";
  svg.appendChild(path);
  panel.appendChild(svg);
  panel.style.background = "transparent";

  play(body, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], area, ease(areaStep), { delay: lead, fill: "backwards" });
  const drawAt = lead + after(lineStep.delay, k);
  const done = () => {
    svg.remove();
    panel.style.background = "";
  };
  play(path, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], line, ease(lineStep), { delay: drawAt, fill: "both" }).finished.then(done, done);
  return Math.max(arrive(items, { k, start: lead + after(rowStep.delay, k), step: rowStep }), drawAt + line, lead + area);
}

/** The content of a region changes in place, such as a new issue in the side pane: the old content
 *  fades out over --tm-d-small easing in, swapIn() puts the new content in, and its rows arrive
 *  from the top. The frame around it stays still. Returns the time in ms it takes. */
export function change(region: Element, swapIn: () => void, rows: () => Element[], { k = 1 }: Speed = {}) {
  const [old, row] = M.change.open;
  const out = fade(old.duration, k);
  play(region, [{ opacity: 1 }, { opacity: 0 }], out, ease(old), { fill: "forwards" });
  window.setTimeout(() => {
    swapIn();
    region.getAnimations().forEach((a) => a.cancel());
    requestAnimationFrame(() => arrive(rows(), { k, step: row }));
  }, out);
  return out + d(row.stagger ?? "--tm-d-stagger", k) * 5 + fade(row.duration, k);
}

/** An icon changes inside the same square, such as a spinner that becomes a tick: the old fades out
 *  while the new fades in, so the words beside it never move. */
export function swap(from: Element, to: Element, { k = 1 }: Speed = {}) {
  const [a, b] = M.swap.open;
  play(from, [{ opacity: 1 }, { opacity: 0 }], fade(a.duration, k), ease(a), { fill: "forwards" });
  play(to, [{ opacity: 0 }, { opacity: 1 }], fade(b.duration, k), ease(b), { fill: "backwards" });
  return Math.max(fade(a.duration, k), fade(b.duration, k));
}

/** A number changes in place, such as 99 becoming 100: the old value rises out of its box and the new
 *  rises in. The box must be as wide as the longest value it will hold, in tabular figures, so the
 *  text beside it never moves: the part sizes it, or `chars` sets it. Under reduced motion the value changes at once. Returns the time. */
export function tick(box: HTMLElement, next: string, { k = 1, chars }: Speed & { chars?: number } = {}) {
  const [outStep, inStep] = M.tick.open;
  const current = box.textContent ?? "";
  box.style.display = "inline-block";
  box.style.fontVariantNumeric = "tabular-nums";
  // Without `chars` the part sizes the box itself, as wide as its longest value.
  if (chars) box.style.minWidth = `${chars}ch`;
  box.style.verticalAlign = "bottom";
  if (still() || current === next) {
    box.textContent = next;
    return 0;
  }
  box.style.position = "relative";
  box.style.overflow = "hidden";
  const old = document.createElement("span");
  const now = document.createElement("span");
  old.textContent = current;
  now.textContent = next;
  old.style.position = "absolute";
  old.style.inset = "0";
  old.style.textAlign = "inherit";
  now.style.display = "block";
  box.replaceChildren(now, old);
  const to = d(outStep.duration, k);
  const ti = d(inStep.duration, k);
  play(old, [{ transform: "none", opacity: 1 }, { transform: "translateY(-100%)", opacity: 0 }], to, ease(outStep), { fill: "forwards" });
  play(now, [{ transform: "translateY(100%)", opacity: 0 }, { transform: "none", opacity: 1 }], ti, ease(inStep)).finished.then(
    () => (box.textContent = next),
    () => undefined,
  );
  return Math.max(to, ti);
}

/** A bar fills from the value it shows to `next` (0 to 1) along its own track, such as a meter or
 *  Blueprint's ProgressBar meter; the label beside it does not move. Under reduced motion it takes the
 *  new value at once. Returns the time. */
export function fill(bar: HTMLElement, next: number, { k = 1 }: Speed = {}) {
  const step = M.fill.open[0];
  const track = bar.parentElement?.getBoundingClientRect().width || 1;
  const from = bar.getBoundingClientRect().width / track;
  bar.getAnimations().forEach((a) => a.cancel());
  bar.style.transition = "none";
  bar.style.width = `${next * 100}%`;
  const t = d(step.duration, k);
  if (t) play(bar, [{ width: `${from * 100}%` }, { width: `${next * 100}%` }], t, ease(step));
  return t;
}

/** Text arrives word by word in reading order, each word opening from its left edge, into space it
 *  already holds, so nothing below moves. `words` are the word elements, already laid out. Under
 *  reduced motion the text is there at once. Returns the time until the last word is in. */
export function stream(words: Element[], { k = 1, start = 0 }: Speed & { start?: number } = {}) {
  const step = M.stream.open[0];
  const gap = d(step.stagger ?? "--tm-d-stagger", k);
  if (still()) return 0;
  const each = d(step.duration, k);
  words.forEach((w, i) =>
    play(w, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], each, ease(step), { delay: start + i * gap, fill: "backwards" }),
  );
  return start + Math.max(0, words.length - 1) * gap + each;
}

/** The names of every movement, for the docs. */
export const names = Object.keys(M) as MovementName[];
