// Every movement in the system, written once. The components call these functions, and so does the guide: its
// guide/motion.js is built from this file (npm run build:guide-motion), so a change here reaches every place that moves.
// Durations and curves come from the tokens. k scales every duration: 1 everywhere, more for the guide's slow motion.
// Under reduced motion a movement is instant, and a change of colour or opacity alone takes --d-state.
import "./css/motion.css";

export type Speed = { k?: number };
type Token = "--d-state" | "--d-small" | "--d-panel" | "--d-stage" | "--d-stagger" | "--d-tooltip-delay" | "--d-tooltip-hide" | "--d-toast" | "--d-loop";

const tok = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const MOVES = ["--d-small", "--d-panel", "--d-stage", "--d-stagger"];
/** A duration in ms. A movement is 0 under reduced motion; waits such as the tooltip delay keep their value. */
export const d = (n: Token, k = 1) => (still() && MOVES.includes(n) ? 0 : (parseFloat(tok(n)) || 0) * k);
/** The duration of a change of colour or opacity alone: --d-state under reduced motion. */
export const fade = (n: Token, k = 1) => (still() ? (parseFloat(tok("--d-state")) || 0) * k : d(n, k));
const OUT = () => tok("--ease-out"), IN = () => tok("--ease-in");
const play = (el: Element, frames: Keyframe[], duration: number, easing: string, more: KeyframeAnimationOptions = {}) =>
  el.animate(frames, { duration, easing, ...more });
const lift = () => (still() ? "none" : `translateY(${tok("--s1")})`);

/** Rows arrive one after another from the top: the last step of every build-up. Returns when the last has arrived. */
export function arrive(els: Element[], { k = 1, start = 0, from = "below" }: Speed & { start?: number; from?: "below" | "above" } = {}) {
  const each = fade("--d-small", k), gap = d("--d-stagger", k), y = from === "above" ? `translateY(-${tok("--s1")})` : lift();
  els.forEach((el, i) => play(el, [{ opacity: 0, transform: still() ? "none" : y }, { opacity: 1, transform: "none" }], each, OUT(),
    { delay: start + i * gap, fill: "backwards" }));
  return start + Math.max(0, els.length - 1) * gap + each;
}

/** A body grows to its height or closes, from the height it has now, so a second click reverses it.
 *  Opening takes --d-panel easing out while its rows arrive; closing takes --d-small easing in. */
export function grow(body: HTMLElement, open: boolean, { k = 1, rows = [] }: Speed & { rows?: Element[] } = {}) {
  const from = body.getBoundingClientRect().height;
  body.getAnimations().forEach((a) => a.cancel());
  body.hidden = false;
  body.style.height = open ? "auto" : "0px";
  const to = body.getBoundingClientRect().height;
  const t = open ? d("--d-panel", k) : d("--d-small", k);
  play(body, [{ height: from + "px" }, { height: to + "px" }], t, open ? OUT() : IN());
  if (open && rows.length) return Math.max(t, arrive(rows, { k, from: "above" }));
  return t;
}

/** A section of a section stack opens or closes. The header does not move. */
export function section(sec: HTMLElement, open: boolean, { k = 1, rows = true }: Speed & { rows?: boolean } = {}) {
  const head = sec.querySelector(".c-sec-head")!, body = sec.querySelector<HTMLElement>(".c-sec-body")!;
  head.setAttribute("aria-expanded", String(open));
  sec.toggleAttribute("data-open", open);
  return grow(body, open, { k, rows: open && rows ? [...body.querySelectorAll(".c-line, .ln")] : [] });
}

/** A popout (menu, select list, popover) unfolds from its control: the surface opens downward from the control's
 *  edge, then its items arrive one after another. Under reduced motion it only fades in. */
export function unfold(el: HTMLElement, parts: Element[] = [], { k = 1, dur }: Speed & { dur?: number } = {}) {
  const t = dur ?? d("--d-small", k);
  if (still()) { play(el, [{ opacity: 0 }, { opacity: 1 }], fade("--d-small", k), OUT()); return fade("--d-small", k); }
  const m = `-${tok("--s6")}`;   // the shadow stays outside the clip as the surface opens
  el.style.opacity = "";
  play(el, [{ clipPath: `inset(${m} ${m} 100% ${m})` }, { clipPath: `inset(${m})` }], t, OUT());
  parts.forEach((p, i) => play(p, [{ opacity: 0, transform: `translateY(-${tok("--s1")})` }, { opacity: 1, transform: "none" }], t, OUT(),
    { delay: d("--d-stagger", k) * i, fill: "backwards" }));
  return t + d("--d-stagger", k) * Math.max(0, parts.length - 1);
}
/** A popout closes faster than it opened: it fades out over --d-state. */
export const fold = (el: Element, { k = 1 }: Speed = {}) => play(el, [{ opacity: 1 }, { opacity: 0 }], fade("--d-state", k), IN());

/** Something small appears or goes in place, such as a tooltip: it fades, it does not move. */
export const show = (el: Element, { k = 1 }: Speed = {}) => play(el, [{ opacity: 0 }, { opacity: 1 }], fade("--d-small", k), OUT());
export const hide = (el: Element, { k = 1 }: Speed = {}) => play(el, [{ opacity: 1 }, { opacity: 0 }], fade("--d-state", k), IN());

/** A side pane slides in from its edge over --d-panel, easing out, and its contents arrive once it is in place;
 *  it leaves the same way over --d-small, easing in. Returns the time it takes. */
export function pane(el: Element, open: boolean, { k = 1, parts = [] }: Speed & { parts?: Element[] } = {}) {
  el.getAnimations().forEach((a) => a.cancel());
  if (open) {
    const t = d("--d-panel", k);
    play(el, [{ transform: "translateX(100%)" }, { transform: "none" }], t, OUT());
    return Math.max(t, arrive(parts, { k, start: t }));
  }
  const t = d("--d-small", k);
  play(el, [{ transform: "none" }, { transform: "translateX(100%)" }], t, IN(), { fill: "forwards" });
  return t;
}

/** Something that arrives over an edge from a short way off, such as a toast, and leaves the way it came. */
export function edge(el: Element, open: boolean, { k = 1 }: Speed = {}) {
  const off: Keyframe = still() ? { opacity: 0 } : { transform: `translateX(${tok("--s5")})`, opacity: 0 };
  const on: Keyframe = still() ? { opacity: 1 } : { transform: "none", opacity: 1 };
  const t = still() ? fade("--d-small", k) : d("--d-small", k);
  return play(el, open ? [off, on] : [on, off], t, open ? OUT() : IN());
}

/** An item leaves for good and closes up its space, so what is below moves up; it can come back the same way. */
export function collapse(el: HTMLElement, open: boolean, { k = 1 }: Speed = {}) {
  const gap = parseFloat(getComputedStyle(el.parentElement!).rowGap) || 0, h = el.offsetHeight;
  const shut: Keyframe[] = [{ height: h + "px", opacity: 1, marginBottom: "0px" },
    { height: "0px", paddingTop: "0px", paddingBottom: "0px", borderBottomWidth: "0px", opacity: 0, marginBottom: -gap + "px" }];
  el.style.overflow = "hidden";
  const a = play(el, open ? shut.slice().reverse() : shut, open ? d("--d-panel", k) : d("--d-small", k), open ? OUT() : IN());
  a.finished.then(() => (el.style.overflow = ""), () => (el.style.overflow = ""));
  return a;
}

/** An area builds up: it opens from the top, its border draws around it, then its rows arrive one after another.
 *  The border is drawn as one path that follows the cut corners, then handed back to the real border. */
export function buildUp(box: HTMLElement, { k = 1, lead = 0, rows }: Speed & { lead?: number; rows?: Element[] } = {}) {
  const items = rows || [...box.querySelectorAll(":scope > *")];
  if (still()) { play(box, [{ opacity: 0 }, { opacity: 0 }], lead, "linear"); return lead; }
  const area = d("--d-panel", k), line = d("--d-stage", k);
  box.querySelector(":scope > svg.m-draw")?.remove();
  if (getComputedStyle(box).position === "static") box.style.position = "relative";
  const w = box.offsetWidth, h = box.offsetHeight, c = parseFloat(tok("--cut-m")) || 0, o = 0.5;
  const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
  svg.setAttribute("class", "m-draw"); svg.setAttribute("viewBox", `0 0 ${w} ${h}`); svg.setAttribute("aria-hidden", "true");
  p.setAttribute("d", `M${c + o},${o} H${w - o} V${h - c - o} L${w - c - o},${h - o} H${o} V${c + o} Z`);
  p.setAttribute("pathLength", "1"); p.setAttribute("fill", "none"); p.setAttribute("stroke", tok("--rule-strong")); p.setAttribute("stroke-width", "1");
  p.style.strokeDasharray = "1"; p.style.strokeDashoffset = "1";
  svg.appendChild(p); box.appendChild(svg);
  box.style.borderColor = "transparent";
  play(box, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], area, OUT(), { delay: lead, fill: "backwards" });
  const drawAt = lead + area / 2;
  const done = () => { svg.remove(); box.style.borderColor = ""; };
  play(p, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], line, OUT(), { delay: drawAt, fill: "both" }).finished.then(done, done);
  return Math.max(arrive(items, { k, start: lead + area }), drawAt + line);
}

/** The content of a region changes in place, such as a new page in the main area: the old content fades out over
 *  --d-small easing in, swap() puts the new content in, and it builds up from the top. The frame around stays still.
 *  at() schedules the second half; the guide's Motion page passes its own so a paused demo stops it. */
export function change(region: Element, swap: () => void, rows: () => Element[],
  { k = 1, at = (ms: number, fn: () => void) => { setTimeout(fn, ms); } }: Speed & { at?: (ms: number, fn: () => void) => void } = {}) {
  const out = fade("--d-small", k);
  play(region, [{ opacity: 1 }, { opacity: 0 }], out, IN(), { fill: "forwards" });
  at(out, () => {
    swap();
    region.getAnimations().forEach((a) => a.cancel());
    arrive(rows(), { k });
  });
  return out + d("--d-stagger", k) * 5 + fade("--d-small", k);
}

/** An icon changes inside the same square, such as a spinner that becomes a tick: the old fades out while the new
 *  fades in, so the words beside it never move. */
export function swap(from: Element, to: Element, { k = 1 }: Speed = {}) {
  play(from, [{ opacity: 1 }, { opacity: 0 }], fade("--d-small", k), IN());
  play(to, [{ opacity: 0 }, { opacity: 1 }], fade("--d-small", k), OUT());
  return fade("--d-small", k);
}
