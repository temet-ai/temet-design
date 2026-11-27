// Every movement in the system, written once, carried over from the guide's port (ui-guide-port/
// src/foundations/motion.ts) with its durations and curves moved to the --tm-* tokens in theme.css.
// Blueprint animates its own overlays and Collapse; these are for what temet's parts move.
//
// k scales every duration: 1 everywhere, more for slow motion in Storybook's demos.
// Under reduced motion a movement is instant, and a change of colour or opacity alone takes --tm-d-state.

/** Options every movement takes. */
export type Speed = {
  /** Multiplies every duration; 1 is real speed. */
  k?: number;
};

type Duration = "--tm-d-state" | "--tm-d-small" | "--tm-d-panel" | "--tm-d-stage" | "--tm-d-stagger" | "--tm-d-loop";

const tok = (name: string, el: Element = document.documentElement) => getComputedStyle(el).getPropertyValue(name).trim();

/** True when the person has asked for reduced motion. */
export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const MOVES: Duration[] = ["--tm-d-small", "--tm-d-panel", "--tm-d-stage", "--tm-d-stagger"];

/** A duration in ms from its token. A movement is 0 under reduced motion. */
export const d = (name: Duration, k = 1) => (still() && MOVES.includes(name) ? 0 : (parseFloat(tok(name)) || 0) * k);

/** The duration of a change of colour or opacity alone: --tm-d-state under reduced motion. */
export const fade = (name: Duration, k = 1) => (still() ? (parseFloat(tok("--tm-d-state")) || 0) * k : d(name, k));

const OUT = () => tok("--tm-ease-out");
const IN = () => tok("--tm-ease-in");
const play = (el: Element, frames: Keyframe[], duration: number, easing: string, more: KeyframeAnimationOptions = {}) =>
  el.animate(frames, { duration, easing, ...more });
const lift = (up = false) => (still() ? "none" : `translateY(${up ? "-" : ""}${tok("--tm-rise")})`);

/** Rows arrive one after another from the top: the last step of every build-up.
 *  Returns the time in ms until the last row has arrived. */
export function arrive(rows: Element[], { k = 1, start = 0, from = "below" }: Speed & { start?: number; from?: "below" | "above" } = {}) {
  const each = fade("--tm-d-small", k);
  const gap = d("--tm-d-stagger", k);
  const y = lift(from === "above");
  rows.forEach((row, i) =>
    play(row, [{ opacity: 0, transform: y }, { opacity: 1, transform: "none" }], each, OUT(), { delay: start + i * gap, fill: "backwards" }),
  );
  return start + Math.max(0, rows.length - 1) * gap + each;
}

/** A body grows to its height or closes, from the height it has now, so a second click reverses it.
 *  Opening takes --tm-d-panel easing out while its rows arrive; closing takes --tm-d-small easing in. */
export function grow(body: HTMLElement, open: boolean, { k = 1, rows = [] }: Speed & { rows?: Element[] } = {}) {
  const from = body.getBoundingClientRect().height;
  body.getAnimations().forEach((a) => a.cancel());
  body.hidden = false;
  body.style.height = open ? "auto" : "0px";
  const to = body.getBoundingClientRect().height;
  const t = open ? d("--tm-d-panel", k) : d("--tm-d-small", k);
  body.style.overflow = "hidden";
  const a = play(body, [{ height: `${from}px` }, { height: `${to}px` }], t, open ? OUT() : IN());
  a.finished.then(
    () => {
      body.style.overflow = "";
      if (open) body.style.height = "";
    },
    () => undefined,
  );
  if (open && rows.length) return Math.max(t, arrive(rows, { k, from: "above" }));
  return t;
}

/** A popout (menu, select list, popover) unfolds from its control: the surface opens downward from
 *  the control's edge, then its items arrive one after another. Under reduced motion it only fades in. */
export function unfold(el: HTMLElement, items: Element[] = [], { k = 1 }: Speed = {}) {
  const t = d("--tm-d-small", k);
  if (still()) {
    play(el, [{ opacity: 0 }, { opacity: 1 }], fade("--tm-d-small", k), OUT());
    return fade("--tm-d-small", k);
  }
  const m = `-${tok("--tm-slide")}`; // room for the shadow outside the clip while the surface opens
  play(el, [{ clipPath: `inset(${m} ${m} 100% ${m})` }, { clipPath: `inset(${m})` }], t, OUT());
  items.forEach((item, i) =>
    play(item, [{ opacity: 0, transform: lift(true) }, { opacity: 1, transform: "none" }], t, OUT(), {
      delay: d("--tm-d-stagger", k) * i,
      fill: "backwards",
    }),
  );
  return t + d("--tm-d-stagger", k) * Math.max(0, items.length - 1);
}

/** A popout closes faster than it opened: it fades out over --tm-d-state. */
export const fold = (el: Element, { k = 1 }: Speed = {}) => play(el, [{ opacity: 1 }, { opacity: 0 }], fade("--tm-d-state", k), IN());

/** Something small appears in place, such as a tooltip: it fades, it does not move. */
export const show = (el: Element, { k = 1 }: Speed = {}) => play(el, [{ opacity: 0 }, { opacity: 1 }], fade("--tm-d-small", k), OUT());

/** Something small leaves in place. */
export const hide = (el: Element, { k = 1 }: Speed = {}) => play(el, [{ opacity: 1 }, { opacity: 0 }], fade("--tm-d-state", k), IN());

/** A side pane slides in from its edge over --tm-d-panel, easing out, and its contents arrive once it
 *  is in place; it leaves the same way over --tm-d-small, easing in. Returns the time it takes. */
export function pane(el: Element, open: boolean, { k = 1, parts = [] }: Speed & { parts?: Element[] } = {}) {
  el.getAnimations().forEach((a) => a.cancel());
  if (open) {
    const t = d("--tm-d-panel", k);
    play(el, [{ transform: "translateX(100%)" }, { transform: "none" }], t, OUT());
    return Math.max(t, arrive(parts, { k, start: t }));
  }
  const t = d("--tm-d-small", k);
  play(el, [{ transform: "none" }, { transform: "translateX(100%)" }], t, IN(), { fill: "forwards" });
  return t;
}

/** Something arrives over an edge from a short way off, such as a toast, and leaves the way it came. */
export function edge(el: Element, open: boolean, { k = 1 }: Speed = {}) {
  const off: Keyframe = still() ? { opacity: 0 } : { transform: `translateX(${tok("--tm-slide")})`, opacity: 0 };
  const on: Keyframe = still() ? { opacity: 1 } : { transform: "none", opacity: 1 };
  const t = still() ? fade("--tm-d-small", k) : d("--tm-d-small", k);
  return play(el, open ? [off, on] : [on, off], t, open ? OUT() : IN(), { fill: "both" });
}

/** An item leaves for good and closes up its space, so what is below moves up; it can come back the same way. */
export function collapse(el: HTMLElement, open: boolean, { k = 1 }: Speed = {}) {
  const gap = parseFloat(getComputedStyle(el.parentElement!).rowGap) || 0;
  const h = el.offsetHeight;
  const shut: Keyframe[] = [
    { height: `${h}px`, opacity: 1, marginBottom: "0px" },
    { height: "0px", paddingTop: "0px", paddingBottom: "0px", borderBottomWidth: "0px", opacity: 0, marginBottom: `${-gap}px` },
  ];
  el.style.overflow = "hidden";
  const a = play(el, open ? shut.slice().reverse() : shut, open ? d("--tm-d-panel", k) : d("--tm-d-small", k), open ? OUT() : IN(), {
    fill: open ? "none" : "forwards",
  });
  a.finished.then(
    () => (el.style.overflow = ""),
    () => (el.style.overflow = ""),
  );
  return a;
}

/** A cut-corner panel (CutPanel) builds up: its body opens from the top, its border draws along the
 *  cut, then its rows arrive one after another. Rows are the section header, table rows and
 *  [data-row] elements inside the panel, or the body's children when it has none of those.
 *  Returns the time in ms until it has finished. */
export function buildUp(panel: HTMLElement, { k = 1, lead = 0, rows }: Speed & { lead?: number; rows?: Element[] } = {}) {
  const body = panel.querySelector<HTMLElement>(":scope > .tm-cut-body") ?? panel;
  const found = body.querySelectorAll(".bp6-section-header, tbody tr, [data-row]");
  const items = rows ?? (found.length ? [...found] : [...body.children]);
  if (still()) return 0;

  const area = d("--tm-d-panel", k);
  const line = d("--tm-d-stage", k);
  panel.querySelector(":scope > svg.tm-draw")?.remove();
  panel.getAnimations().forEach((a) => a.cancel());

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

  play(body, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], area, OUT(), { delay: lead, fill: "backwards" });
  const drawAt = lead + area / 2;
  const done = () => {
    svg.remove();
    panel.style.background = "";
  };
  play(path, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], line, OUT(), { delay: drawAt, fill: "both" }).finished.then(done, done);
  return Math.max(arrive(items, { k, start: lead + area }), drawAt + line);
}

/** The content of a region changes in place, such as a new issue in the side pane: the old content
 *  fades out over --tm-d-small easing in, swapIn() puts the new content in, and its rows arrive
 *  from the top. The frame around it stays still. Returns the time in ms it takes. */
export function change(region: Element, swapIn: () => void, rows: () => Element[], { k = 1 }: Speed = {}) {
  const out = fade("--tm-d-small", k);
  play(region, [{ opacity: 1 }, { opacity: 0 }], out, IN(), { fill: "forwards" });
  window.setTimeout(() => {
    swapIn();
    region.getAnimations().forEach((a) => a.cancel());
    requestAnimationFrame(() => arrive(rows(), { k }));
  }, out);
  return out + d("--tm-d-stagger", k) * 5 + fade("--tm-d-small", k);
}

/** An icon changes inside the same square, such as a spinner that becomes a tick: the old fades out
 *  while the new fades in, so the words beside it never move. */
export function swap(from: Element, to: Element, { k = 1 }: Speed = {}) {
  play(from, [{ opacity: 1 }, { opacity: 0 }], fade("--tm-d-small", k), IN(), { fill: "forwards" });
  play(to, [{ opacity: 0 }, { opacity: 1 }], fade("--tm-d-small", k), OUT(), { fill: "backwards" });
  return fade("--tm-d-small", k);
}
