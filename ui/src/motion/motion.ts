// Every movement temet's parts make, written once. Each function takes its durations, curves,
// delays and staggers from MOVEMENTS in movements.ts, which names the --tm-d-* and --tm-ease-*
// tokens in theme.css; ui/src/theme/motion.css moves Blueprint's overlays from the same data, and
// wait() gives Blueprint's JavaScript the time to wait before it unmounts their content.
//
// k scales every duration: 1 everywhere, more for slow motion in Storybook's demos.
// Under reduced motion nothing moves: what appears or leaves fades over --tm-d-state, and a change
// of size or place happens at once.
//
// A movement started while another is under way on the same element takes over from it: it starts
// from the values the element is drawn with, so a second click never makes anything jump. Styles a
// movement puts on an element while it runs (overflow, z-index, a pinned width) are taken off once
// no movement runs on it; an element held closed (a closed collapse, a pane slid out) keeps them
// until it is removed or moved again. React parts use the helpers in ./react.tsx.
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
const noop = () => undefined;

// ===== Taking over from a movement under way, and the styles a movement lends =====

const kebab = (p: string) => p.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const NOT_PROPS = new Set(["offset", "computedOffset", "easing", "composite"]);
const OPEN_CLIP = "inset(0px)";
/** Cut away from the bottom up: a row opens downward from its top edge from here. */
const SHUT_CLIP = "inset(0px 0px 100% 0px)";

/** The movements motion.ts runs on this element itself: Web Animations, not CSS transitions or CSS
 *  animations such as a spinner's turn. A finished movement that holds its end (fill forwards) is
 *  still one. */
const ours = (el: Element) => el.getAnimations().filter((a) => !(a instanceof CSSAnimation) && !(a instanceof CSSTransition));
const busy = (el: Element) => ours(el).length > 0;
/** True while a movement on the element is still playing, not only holding its end. */
const moving = (el: Element) => ours(el).some((a) => a.playState !== "finished");
const stop = (...els: (Element | null | undefined)[]) => els.forEach((el) => el && ours(el).forEach((a) => a.cancel()));
const movedBy = (a: Animation) =>
  a.effect instanceof KeyframeEffect ? a.effect.getKeyframes().flatMap((f) => Object.keys(f).filter((p) => !NOT_PROPS.has(p))) : [];

/** The values `props` are drawn with now. An unclipped element reads as an open inset, so a clip can
 *  move from it. */
function read(el: Element, props: string[]): Keyframe {
  const cs = getComputedStyle(el);
  return Object.fromEntries(
    props.map((p) => {
      const v = cs.getPropertyValue(kebab(p));
      return [p, p === "clipPath" && (!v || v === "none") ? OPEN_CLIP : v];
    }),
  );
}

/** Stops the movements running on `el` and returns the two keyframes a new movement goes between.
 *  With nothing running they are `fresh` and `to`. With a movement under way the first is the values
 *  the element is drawn with now, for every property either movement moves, and the second is `to`
 *  plus the resting value of each property only the old movement moved, so the new movement goes on
 *  from where the element is and leaves nothing of the old one behind. */
function resume(el: Element, fresh: Keyframe, to: Keyframe): [Keyframe, Keyframe] {
  const running = ours(el);
  if (!running.length) return [fresh, to];
  const props = [...new Set([...Object.keys(fresh), ...Object.keys(to), ...running.flatMap(movedBy)])];
  const now = read(el, props);
  running.forEach((a) => a.cancel());
  return [now, { ...read(el, props.filter((p) => !(p in to))), ...to }];
}

/** Like resume() for an element whose movement is built from measurements: stops what runs on it and
 *  returns the values `props` were drawn with, or null when nothing was running. */
function take(el: Element, props: string[]): Keyframe | null {
  if (!busy(el)) return null;
  const now = read(el, props);
  stop(el);
  return now;
}
const pick = (f: Keyframe, props: string[]): Keyframe => Object.fromEntries(props.map((p) => [p, f[p]]));

/** Inline styles a movement has put on an element, with the values they replaced. */
const lent = new WeakMap<HTMLElement, Map<string, string>>();

/** Puts styles on `el` for as long as movements run on it; settle() puts the old values back. */
function lend(el: HTMLElement, styles: Record<string, string>) {
  let saved = lent.get(el);
  if (!saved) lent.set(el, (saved = new Map()));
  for (const [p, v] of Object.entries(styles)) {
    const name = kebab(p);
    if (!saved.has(name)) saved.set(name, el.style.getPropertyValue(name));
    el.style.setProperty(name, v);
  }
}

/** Takes off the styles lent to each element that no movement runs on or holds any more. */
function settle(...els: (Element | null | undefined)[]) {
  for (const el of els) {
    const saved = el && lent.get(el as HTMLElement);
    if (!saved || busy(el)) continue;
    const s = (el as HTMLElement).style;
    saved.forEach((v, p) => (v ? s.setProperty(p, v) : s.removeProperty(p)));
    lent.delete(el as HTMLElement);
  }
}

/** Plays one movement on `el`. When it ends or is stopped, the styles lent to `el` and to `also` are
 *  taken off unless another movement has taken over. */
function play(el: Element, frames: Keyframe[], duration: number, easing: string, more: KeyframeAnimationOptions = {}, also: Element[] = []) {
  const a = el.animate(frames, { duration, easing, ...more });
  const done = () => settle(el, ...also);
  a.finished.then(done, done);
  return a;
}

/** A height in px for an element's `height` property, from a border-box height. */
function boxHeight(el: Element, borderBox: number) {
  const cs = getComputedStyle(el);
  const extra =
    cs.boxSizing === "border-box" ? 0 : (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0) + (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0);
  return `${Math.max(0, borderBox - extra)}px`;
}

/** How long Blueprint's JavaScript must wait before it unmounts a component's content, in ms: pass it
 *  as `transitionDuration` to Dialog, Drawer, Overlay2, Popover, Tooltip or Collapse. It covers the
 *  longest step in ui/src/theme/motion.css, plus a margin of --tm-d-stagger. Under reduced motion it
 *  is the length of a fade, --tm-d-state, plus the same margin; never 0, because Blueprint's
 *  Collapse does not finish closing when it waits 0 ms. */
export function wait(name: "popover" | "tooltip" | "dialog" | "drawer" | "collapseBlueprint" | "toast" | "panelStack") {
  if (still()) return fade("--tm-d-state") + ms(tok("--tm-d-stagger"));
  return after(M[name].blueprint.wait, 1);
}

const group = (g: Element | readonly Element[]): readonly Element[] => (g instanceof Element ? [g] : g);

/** Rows arrive one after another from the top, each opening downward from its top edge: the last
 *  step of every build-up. An entry that is a list is a group that arrives together, such as a
 *  board's lane, a stagger after the group before. A row that is still leaving or arriving comes in
 *  from where it is drawn. Table rows (tr) clip like any other row. Under reduced motion the rows
 *  fade in over --tm-d-state. Returns the time in ms until the last row has arrived. */
export function arrive(
  rows: readonly (Element | readonly Element[])[],
  { k = 1, start = 0, step = M.arrive.open[0] }: Speed & { start?: number; step?: Step } = {},
) {
  const each = fade(step.duration, k);
  const gap = d(step.stagger ?? "--tm-d-stagger", k);
  const fresh: Keyframe = still() ? { opacity: 0 } : { clipPath: SHUT_CLIP };
  const to: Keyframe = still() ? { opacity: 1 } : { clipPath: OPEN_CLIP };
  rows.forEach((g, i) =>
    group(g).forEach((row) => play(row, resume(row, fresh, to), each, ease(step), { delay: start + i * gap, fill: "backwards" })),
  );
  return start + Math.max(0, rows.length - 1) * gap + each;
}

/** Bodies grow() holds at their rest height. */
const resting = new WeakSet<HTMLElement>();

/** A body grows to its height or closes, from the height it is drawn with now, so a second click
 *  reverses it. Opening takes --tm-d-panel easing out while its rows arrive; closing takes
 *  --tm-d-small easing in. `rest` is the height in px it keeps when closed: 0, or the first few items
 *  of a menu that opens to show all of them. `from` is the height to start from when the body's
 *  content has already changed, such as a part that has re-rendered with more in it: measure it
 *  before the change. `then` runs when the movement ends; on a close, remove the body or what the
 *  close hid in it at once (wrap a React state change in flushSync). A close to 0 without `then`
 *  ends with the body hidden; one to a rest height keeps that height, clipped. Under reduced motion
 *  the height changes at once. Returns the time in ms. */
export function grow(
  body: HTMLElement,
  open: boolean,
  { k = 1, rows = [], rest = 0, from: start, then }: Speed & { rows?: Element[]; rest?: number; from?: number; then?: () => void } = {},
) {
  const step = open ? M.grow.open[0] : M.grow.close[0];
  const from = start ?? (body.hidden ? 0 : body.getBoundingClientRect().height);
  stop(body);
  if (resting.has(body)) {
    resting.delete(body);
    body.style.height = "";
    body.style.overflow = "";
    body.style.flexShrink = "";
  }
  body.hidden = false;
  body.style.height = open ? "auto" : `${rest}px`;
  const to = body.getBoundingClientRect().height;
  if (open) body.style.height = "";
  // A clipped flex item could shrink below its content in a column that overflows; it must not.
  lend(body, { overflow: "hidden", flexShrink: "0" });
  const t = d(step.duration, k);
  const a = play(body, [{ height: boxHeight(body, from) }, { height: boxHeight(body, to) }], t, ease(step));
  a.finished.then(() => {
    if (open) return then?.();
    if (then) {
      then();
      body.style.height = "";
    } else if (!rest) {
      body.hidden = true;
      body.style.height = "";
    } else {
      // Held at its rest height: the clip stays with it until it opens again.
      body.style.overflow = "hidden";
      body.style.flexShrink = "0";
      resting.add(body);
    }
  }, noop);
  if (open && rows.length) return Math.max(t, arrive(rows, { k, step: M.grow.open[1] }));
  return t;
}

/** A popout (menu, select list, popover) unfolds from its control: the surface opens downward from
 *  the control's edge, then its items arrive one after another, each opening from its top edge. Under reduced motion it only fades in. */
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
    play(it, [{ clipPath: SHUT_CLIP }, { clipPath: OPEN_CLIP }], d(item.duration, k), ease(item), {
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

/** A side pane slides in from its edge over --tm-d-panel, easing out, and its parts arrive once it is
 *  in place; it leaves the same way over --tm-d-small, easing in. A second call during one goes on
 *  from where the pane is drawn. Under reduced motion it fades and its column changes at once.
 *  `frame` is the grid whose last column the pane takes, such as AppShell's when the pane is not laid
 *  over the main column: that column opens with the pane, so the main column's edge follows the
 *  pane's instead of jumping. It is ignored when the pane is not in the frame's last column, so it is
 *  safe to pass for a pane that lies over. Call it in a layout effect after the pane (and its column)
 *  is in the DOM. `then` runs once a close has ended: remove the pane in it at once (flushSync).
 *  Returns the time it takes. */
export function pane(el: HTMLElement, open: boolean, { k = 1, parts = [], frame, then }: Speed & { parts?: Element[]; frame?: HTMLElement; then?: () => void } = {}) {
  const step = open ? M.pane.open[0] : M.pane.close[0];
  const col = open ? M.pane.open[2] : M.pane.close[1];
  const t = fade(step.duration, k);
  const tc = d(col.duration, k);
  const on: Keyframe = still() ? { opacity: 1 } : { transform: "none" };
  const off: Keyframe = still() ? { opacity: 0 } : { transform: "translateX(100%)" };
  const [a0, a1] = resume(el, open ? off : on, open ? on : off);
  // While it slides it is partly past the frame's right edge; clipping there keeps the page from
  // scrolling sideways for a moment.
  const host = (frame ?? el.parentElement) as HTMLElement | null;
  if (host && !still()) lend(host, { overflowX: "clip" });

  // The frame's columns with the pane's column open, and with it shut and its width given to the
  // column before it.
  let cols: [string, string] | null = null;
  if (frame && tc) {
    const drawn = busy(frame) ? getComputedStyle(frame).gridTemplateColumns : null;
    stop(frame);
    const list = getComputedStyle(frame).gridTemplateColumns.split(" ");
    const w = parseFloat(list[list.length - 1]);
    const mine = Math.abs(el.getBoundingClientRect().width - w) < 2;
    if (list.length > 1 && w > 0 && mine && list.every((v) => /^[\d.]+px$/.test(v))) {
      const full = list.join(" ");
      const shut = [...list.slice(0, -2), `${parseFloat(list[list.length - 2]) + w}px`, "0px"].join(" ");
      cols = [drawn ?? (open ? shut : full), open ? full : shut];
      // The pane keeps its own width at the end of its column while the column opens or shuts, so
      // its contents do not reflow; it slides by the same amount the column changes.
      lend(el, { width: `${w}px`, justifySelf: "end" });
    }
  }
  const hold: FillMode = open ? "none" : "forwards";
  const a = play(el, [a0, a1], t, ease(step), { fill: hold }, [host!].filter(Boolean));
  const c = cols && play(frame!, [{ gridTemplateColumns: cols[0] }, { gridTemplateColumns: cols[1] }], tc, ease(col), { fill: hold }, [el]);
  const last = c && tc > t ? c : a;
  if (open) return Math.max(t, cols ? tc : 0, arrive(parts, { k, start: after(M.pane.open[1].delay, k), step: M.pane.open[1] }));
  last.finished.then(() => {
    if (!then) return;
    then();
    stop(el, frame);
    settle(el, frame, host);
  }, noop);
  return Math.max(t, cols ? tc : 0);
}

/** Something arrives over an edge from a short way off, such as a notice, and leaves the way it came. */
export function edge(el: Element, open: boolean, { k = 1 }: Speed = {}) {
  const step = open ? M.edge.open[0] : M.edge.close[0];
  const off: Keyframe = still() ? { opacity: 0 } : { transform: `translateX(${tok("--tm-slide")})`, opacity: 0 };
  const on: Keyframe = still() ? { opacity: 1 } : { transform: "none", opacity: 1 };
  return play(el, open ? [off, on] : [on, off], fade(step.duration, k), ease(step), { fill: "both" });
}

/** Everything after `el` inside `box`, in document order: its later siblings, then each ancestor's. */
function following(el: Element, box: Element) {
  const out: HTMLElement[] = [];
  for (let n: Element | null = el; n && n !== box; n = n.parentElement) {
    for (let s = n.nextElementSibling; s; s = s.nextElementSibling) out.push(s as HTMLElement);
  }
  return out;
}

const SPACE = ["height", "paddingTop", "paddingBottom", "borderTopWidth", "borderBottomWidth", "marginTop", "marginBottom"];

/** An item leaves a list for good: it closes upward to its top edge, then its space closes and what
 *  follows moves up into it. With `open` it comes back the other way: its space opens, pushing what
 *  follows down, then it opens downward from its top edge. A second call during one goes on from where things are drawn.
 *  The item is a block, such as a row in a column of rows, or a table row: for a table row, `box` is
 *  the element around the table whose height changes with it (its parent by default), so a table
 *  needs a wrapper of its own when it shares its parent with more content. For an item that arrives,
 *  call it in a layout effect once the item is in the DOM. `then` runs once the movement has ended:
 *  after a close, remove the item in it at once (flushSync); without it a closed item stays closed
 *  until it is opened again. Under reduced motion the item fades out or in and its space closes or
 *  opens at once. Returns the animation that ends last. */
export function collapse(el: HTMLElement, open: boolean, { k = 1, box, then }: Speed & { box?: HTMLElement; then?: () => void } = {}): Animation {
  const row = el.tagName === "TR";
  const frame = row ? (box ?? (el.closest("table")!.parentElement as HTMLElement)) : null;
  const after_ = frame ? following(el, frame) : [];
  const calm = still();
  const [space, arrives] = M.collapse.open;
  const [shut, close] = M.collapse.close;
  const fadeT = fade("--tm-d-state", k);
  const tItem = calm ? fadeT : d(open ? arrives.duration : shut.duration, k);
  const tSpace = d(open ? space.duration : close.duration, k);
  const goingOn = moving(el) || after_.some(moving) || (!!frame && moving(frame));

  // The item: it closes upward to its top edge, or opens downward from it; under reduced motion it fades.
  const ITEM = calm ? ["opacity"] : ["opacity", "transform", "clipPath"];
  const shown: Keyframe = { opacity: 1, transform: "none", clipPath: OPEN_CLIP };
  const hidden: Keyframe = { opacity: 1, transform: "none", clipPath: SHUT_CLIP };
  const itemFrom: Keyframe = calm ? { opacity: open ? 0 : 1 } : open ? hidden : shown;
  const itemTo: Keyframe = calm ? { opacity: open ? 1 : 0 } : open ? shown : hidden;
  // The space closes once the item has, and opens at once; a call that takes over starts both at once.
  // What follows a table row moves over the row rather than taking its height, so there the space
  // waits for the row's clip to end, or the rows would be drawn over each other.
  const spaceDelay = open || goingOn ? 0 : calm ? fadeT : row ? tItem : after(close.delay, k);
  const itemDelay = !open || goingOn || calm ? 0 : after(arrives.delay, k);
  const hold: FillMode = open ? "backwards" : "forwards";
  const go = (n: Element, from: Keyframe, to: Keyframe, t: number, step: Step, delay: number, fill: FillMode, also: Element[] = []) =>
    play(n, [from, to], t, calm && n === el ? tok("--tm-ease-state") : ease(step), { delay, fill }, also);

  let spaceAnim: Animation;
  let itemAnim: Animation;
  if (frame) {
    // A table row cannot be shorter than its content, so what follows it moves by transform while
    // the box around the table changes height.
    const nowItem = take(el, ITEM);
    const nowBox = take(frame, ["height"]);
    const nowAfter = after_.map((n) => take(n, ["transform"]));
    const h = el.getBoundingClientRect().height;
    const H = frame.getBoundingClientRect().height;
    const full = boxHeight(frame, H);
    const less = boxHeight(frame, H - h);
    lend(frame, { overflow: "hidden", flexShrink: "0" });
    const up = `translateY(${-h}px)`;
    after_.forEach((n, i) =>
      go(n, nowAfter[i] ?? { transform: open ? up : "none" }, { transform: open ? "none" : up }, tSpace, open ? space : close, spaceDelay, hold),
    );
    spaceAnim = go(frame, nowBox ?? { height: open ? less : full }, { height: open ? full : less }, tSpace, open ? space : close, spaceDelay, hold);
    itemAnim = go(el, nowItem ? { ...itemFrom, ...nowItem } : itemFrom, itemTo, tItem, open ? arrives : shut, itemDelay, hold);
  } else {
    // A block closes its own height, padding, border and the gap after it.
    const now = take(el, [...SPACE, ...ITEM]);
    const cs = getComputedStyle(el);
    const full = Object.fromEntries(SPACE.map((p) => [p, cs.getPropertyValue(kebab(p))]));
    const gap = parseFloat(getComputedStyle(el.parentElement!).rowGap) || 0;
    const none: Keyframe = { height: "0px", paddingTop: "0px", paddingBottom: "0px", borderTopWidth: "0px", borderBottomWidth: "0px", marginTop: "0px", marginBottom: `${-gap}px` };
    lend(el, { overflow: "hidden", flexShrink: "0" });
    spaceAnim = go(el, now ? pick(now, SPACE) : open ? none : full, open ? full : none, tSpace, open ? space : close, spaceDelay, hold);
    itemAnim = go(el, now ? { ...itemFrom, ...pick(now, ITEM) } : itemFrom, itemTo, tItem, open ? arrives : shut, itemDelay, hold);
  }
  const last = spaceDelay + tSpace > itemDelay + tItem ? spaceAnim : itemAnim;
  last.finished.then(() => {
    then?.();
    if (open || !then) return;
    stop(el, frame, ...after_);
    settle(el, frame, ...after_);
  }, noop);
  return last;
}

/** A cut-corner panel (CutPanel) builds up: its area opens from the top, then its border draws along
 *  the cut, then its rows arrive one after another. Rows are the section header, table rows and
 *  [data-row] elements inside the panel, or the body's children when it has none of those.
 *  Under reduced motion the panel fades in. Returns the time in ms until it has finished. */
const building = new WeakMap<HTMLElement, object>();
export function buildUp(panel: HTMLElement, { k = 1, lead = 0, rows }: Speed & { lead?: number; rows?: Element[] } = {}) {
  // The latest build-up of this panel: an earlier one that is stopped must not clean up after it.
  const run = {};
  building.set(panel, run);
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
    if (building.get(panel) !== run) return;
    building.delete(panel);
    panel.style.background = "";
  };
  play(path, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], line, ease(lineStep), { delay: drawAt, fill: "both" }).finished.then(done, done);
  return Math.max(arrive(items, { k, start: lead + after(rowStep.delay, k), step: rowStep }), drawAt + line, lead + area);
}

/** The content of a region changes in place, such as a new issue in the side pane: the old content
 *  closes upward to its top edge over --tm-d-small easing in, swapIn() puts the new content in, and
 *  its rows open downward from the top, one after another. The frame around it stays where it is. `frame` is an element whose height follows its
 *  content, such as a pane that ends where its content ends: its edge eases from the old height to
 *  the new instead of jumping. swapIn() must change the DOM at once (wrap a React state change in
 *  flushSync) for the rows and the new height to be measured. The swap happens when the fade-out
 *  ends; a second call before then takes the close over from where it is and drops the first swap,
 *  so the last content asked for is the one shown. Under reduced motion the old content fades out,
 *  the new fades in and the frame takes its new height at once. Returns the time in ms it takes. */
export function change(region: Element, swapIn: () => void, rows: () => Element[], { k = 1, frame }: Speed & { frame?: HTMLElement } = {}) {
  const [old, row, edge] = M.change.open;
  const out = fade(old.duration, k);
  const te = d(edge.duration, k);
  const shown: Keyframe = still() ? { opacity: 1 } : { clipPath: OPEN_CLIP };
  const gone: Keyframe = still() ? { opacity: 0 } : { clipPath: SHUT_CLIP };
  play(region, resume(region, shown, gone), out, ease(old), { fill: "forwards" }).finished.then(() => {
    const before = frame?.getBoundingClientRect().height;
    swapIn();
    stop(region);
    if (frame && before != null) {
      stop(frame);
      const now = frame.getBoundingClientRect().height;
      if (te && Math.abs(now - before) >= 1) {
        lend(frame, { overflow: "hidden", flexShrink: "0" });
        play(frame, [{ height: boxHeight(frame, before) }, { height: boxHeight(frame, now) }], te, ease(edge));
      }
    }
    arrive(rows(), { k, step: row });
  }, noop);
  return out + Math.max(te, d(row.stagger ?? "--tm-d-stagger", k) * 5 + fade(row.duration, k));
}

/** An icon changes inside the same square, such as a spinner that becomes a tick: the old fades out
 *  while the new fades in, so the words beside it never move. */
export function swap(from: Element, to: Element, { k = 1 }: Speed = {}) {
  const [a, b] = M.swap.open;
  play(from, [{ opacity: 1 }, { opacity: 0 }], fade(a.duration, k), ease(a), { fill: "forwards" });
  play(to, [{ opacity: 0 }, { opacity: 1 }], fade(b.duration, k), ease(b), { fill: "backwards" });
  return Math.max(fade(a.duration, k), fade(b.duration, k));
}

/** The tick under way in each box: the value it goes to and the spans it moves. */
const ticking = new WeakMap<HTMLElement, { value: string; now: HTMLElement; old: HTMLElement }>();

/** A number or a short value changes in place, such as 99 becoming 100 or Running becoming Held: the
 *  old value rises out of its box and the new rises in. The box must already be as wide as the
 *  longest value it will hold, in tabular figures for numbers, so the text beside it never moves;
 *  ./react.tsx's Tick sizes it. A second tick during one sends the value rising in out from where it
 *  is drawn. Under reduced motion the value changes at once. Returns the time. */
export function tick(box: HTMLElement, next: string, { k = 1 }: Speed = {}) {
  const [outStep, inStep] = M.tick.open;
  const run = ticking.get(box);
  const current = run ? run.value : (box.textContent ?? "");
  if (current === next) return 0;
  if (still()) {
    ticking.delete(box);
    box.textContent = next;
    settle(box);
    return 0;
  }
  const now = document.createElement("span");
  now.textContent = next;
  now.style.display = "block";
  let old: HTMLElement;
  let from: Keyframe = { transform: "none", opacity: 1 };
  if (run) {
    old = run.now;
    from = resume(old, from, from)[0];
    stop(run.old);
  } else {
    old = document.createElement("span");
    old.textContent = current;
  }
  Object.assign(old.style, { position: "absolute", inset: "0", display: "", textAlign: "inherit" });
  // The box clips the values while they move, without changing its baseline or size.
  lend(box, { position: "relative", clipPath: OPEN_CLIP, ...(getComputedStyle(box).display === "inline" ? { display: "inline-block" } : {}) });
  box.replaceChildren(now, old);
  ticking.set(box, { value: next, now, old });
  const to = d(outStep.duration, k);
  const ti = d(inStep.duration, k);
  play(old, [from, { transform: "translateY(-100%)", opacity: 0 }], to, ease(outStep), { fill: "forwards" });
  play(now, [{ transform: "translateY(100%)", opacity: 0 }, { transform: "none", opacity: 1 }], ti, ease(inStep)).finished.then(() => {
    if (ticking.get(box)?.now !== now) return;
    ticking.delete(box);
    box.textContent = next;
    settle(box);
  }, noop);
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

/** Where items are drawn now, relative to `frame`, by key: what travel() compares against once the
 *  layout has changed. Take it just before the change, such as in a click handler before the state
 *  changes, or while a part renders with new props, before React commits them (./react.tsx's
 *  useTravel does this). `key` gives an item's key; by default its data-key attribute. */
export type Places = Map<string, DOMRect>;
const dataKey = (el: Element) => (el as HTMLElement).dataset.key ?? "";
export function places(frame: Element, items: Iterable<Element>, key: (el: Element) => string = dataKey): Places {
  const f = frame.getBoundingClientRect();
  const out: Places = new Map();
  for (const el of items) {
    const r = el.getBoundingClientRect();
    out.set(key(el), new DOMRect(r.left - f.left, r.top - f.top, r.width, r.height));
  }
  return out;
}

/** A grid's columns as px, read before a change: what columns() eases from. During a change under
 *  way it reads the columns as they are drawn. */
export const gridColumns = (grid: Element) => getComputedStyle(grid).gridTemplateColumns;

/** A grid's columns change width, such as a board's stage that gets its first card or loses its
 *  last: they ease from `before` (gridColumns() taken before the change) to the widths the layout
 *  gives them now, on --tm-d-small easing out, and what is in them moves and resizes with them.
 *  Call it after the change, before the browser paints; travel() calls it first with its `columns`
 *  option, so items are measured under the old columns and only an item that changed cell travels.
 *  A second call during one goes on from the drawn columns, when `before` was read during it. It
 *  does nothing when the number of columns changed. Under reduced motion the columns change at
 *  once. Returns the time in ms. */
export function columns(grid: HTMLElement, before: string, { k = 1 }: Speed = {}) {
  const step = M.travel.open[3];
  ours(grid).forEach((a) => a.id === "columns" && a.cancel());
  const now = gridColumns(grid);
  const t = d(step.duration, k);
  const px = (v: string) => v.split(" ").every((c) => /^[\d.]+px$/.test(c));
  if (!t || now === before || before.split(" ").length !== now.split(" ").length || !px(before) || !px(now)) return 0;
  play(grid, [{ gridTemplateColumns: before }, { gridTemplateColumns: now }], t, ease(step), { id: "columns" });
  return t;
}

/** Items change place in a layout, such as a card moved to another stage of a board: each item that
 *  `before` (from places()) has somewhere else moves from there to where it is now. The items in
 *  `lead`, the ones the person moved, take --tm-d-panel and go over the others; the rest take
 *  --tm-d-small. An item `before` does not have is new to the layout and arrives once the others
 *  have made room. An item inside another item moves only by its own change of place, since it goes
 *  with the one around it. Call it after the change, before the browser paints (a layout effect).
 *  An item still moving goes on from where it was drawn when `before` was taken. Other movements on
 *  an item, such as a leave or an arrival, go on as they are: travel moves its place only. To have a dropped
 *  item settle from where it was let go, set its place in `before` to the drop point. `axis` limits
 *  the movement to one direction, such as "x" for sticky column heads. `columns` is a grid whose
 *  columns may have changed width, with gridColumns() read before the change: they ease first
 *  (columns()). Under reduced motion the items take their places at once and new ones fade in.
 *  Returns the time in ms. */
export function travel(
  frame: Element,
  items: Iterable<Element>,
  before: Places,
  {
    k = 1,
    lead = [],
    key = dataKey,
    axis = "both",
    columns: cols,
  }: Speed & { lead?: readonly string[]; key?: (el: Element) => string; axis?: "both" | "x" | "y"; columns?: { grid: HTMLElement; before: string } } = {},
) {
  const [led, other, arrives] = M.travel.open;
  // The columns start easing from their old widths first, so the items below are measured under them.
  const tc = cols ? columns(cols.grid, cols.before, { k }) : 0;
  const f = frame.getBoundingClientRect();
  const fresh: Element[] = [];
  const moves = new Map<Element, { dx: number; dy: number; id: string }>();
  for (const el of items) {
    const id = key(el);
    const was = before.get(id);
    if (!was) {
      fresh.push(el);
      continue;
    }
    // Its own travel under way is dropped, so it is measured where the layout puts it; `was` holds
    // where that travel had drawn it. Any other movement on it, such as a leave, is left alone.
    ours(el).forEach((a) => a.id === "travel" && a.cancel());
    const r = el.getBoundingClientRect();
    moves.set(el, { dx: axis === "y" ? 0 : was.left - (r.left - f.left), dy: axis === "x" ? 0 : was.top - (r.top - f.top), id });
  }
  let t = tc;
  for (const [el, m] of moves) {
    // An item inside another that moves goes with it: it moves only by the difference.
    for (let up = el.parentElement; up && up !== frame; up = up.parentElement) {
      const outer = moves.get(up);
      if (!outer) continue;
      m.dx -= outer.dx;
      m.dy -= outer.dy;
      break;
    }
    const first = lead.includes(m.id);
    const step = first ? led : other;
    const dur = d(step.duration, k);
    if (!dur || (Math.abs(m.dx) < 1 && Math.abs(m.dy) < 1)) continue;
    if (first) lend(el as HTMLElement, { zIndex: "3", ...(getComputedStyle(el).position === "static" ? { position: "relative" } : {}) });
    play(el, [{ transform: `translate(${m.dx}px, ${m.dy}px)` }, { transform: "none" }], dur, ease(step), { id: "travel" });
    t = Math.max(t, dur);
  }
  if (fresh.length) t = Math.max(t, arrive(fresh, { k, start: after(arrives.delay, k), step: arrives }));
  return t;
}

/** Items leave a layout before it changes, such as the cards of a board's lane that closes: each
 *  closes upward to its top edge, all at once. `then` runs once they have: remove them in it at once
 *  (flushSync), and travel() moves what is left; without it they stay closed. Under reduced motion
 *  they fade. Returns the time in ms. */
export function leave(items: readonly Element[], { k = 1, then }: Speed & { then?: () => void } = {}) {
  const step = M.leave.close[0];
  const t = fade(step.duration, k);
  const fresh: Keyframe = still() ? { opacity: 1 } : { clipPath: OPEN_CLIP };
  const to: Keyframe = still() ? { opacity: 0 } : { clipPath: SHUT_CLIP };
  const all = items.map((el) => play(el, resume(el, fresh, to), t, ease(step), { fill: "forwards" }));
  if (then) Promise.all(all.map((a) => a.finished)).then(then, noop);
  return t;
}

/** A small item joins a line of items, such as an agent's tag arriving on an issue card: it draws in
 *  from its left edge into the place it takes. With `open` false it
 *  leaves the same way, back to its left edge; `then` runs once it has, to remove it at once
 *  (flushSync), and without it the item stays hidden. A second call during one goes on from where it
 *  is drawn. Under reduced motion it fades. Returns the time in ms. */
export function join(el: Element, open: boolean, { k = 1, then }: Speed & { then?: () => void } = {}) {
  const step = open ? M.join.open[0] : M.join.close[0];
  const t = fade(step.duration, k);
  const on: Keyframe = still() ? { opacity: 1 } : { clipPath: OPEN_CLIP };
  const off: Keyframe = still() ? { opacity: 0 } : { clipPath: "inset(0px 100% 0px 0px)" };
  const a = play(el, resume(el, open ? off : on, open ? on : off), t, ease(step), { fill: open ? "none" : "forwards" });
  a.finished.then(() => {
    then?.();
    if (!open && then) stop(el);
  }, noop);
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
