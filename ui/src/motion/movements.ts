// Every movement in the system as data: what moves, from where to where, on which duration and
// curve token, with what stagger and delay, and what happens under reduced motion. motion.ts reads
// its durations, curves and delays from here, and ui/src/theme/motion.css moves Blueprint's
// overlays with the same values, so changing a movement here changes both. The tokens.json
// exporter reads MOVEMENTS and resolves each token to ms or [x1,y1,x2,y2]. This file imports
// nothing and touches no DOM, so it runs in Node.
//
// Values in `from` and `to`:
//   opacity      0..1
//   translateX/Y a token name (a length such as --tm-rise), the same in "-(...)" for its negative,
//                a percentage of the element's own size such as "100%" or "-100%", or 0; "current"
//                is the offset from the element's new place back to where it was drawn before the
//                layout changed, so it moves from there to its new place (travel)
//   clip         the edge the element is hidden from: "bottom" means it is cut away from the
//                bottom up and opens downward from its top edge; "right" means it is cut away from
//                the right and opens rightward from its left edge; "none" means not clipped
//   height       "auto" for the content's height, 0 for closed, "current" for the height it is drawn
//                with now, "rest" for the height a body keeps when closed (grow: 0, or the first few
//                items of a menu that opens to show all of them)
//   width        a fraction of the track, 0..1, or "current" / "next" for a value change (fill);
//                for a grid column, 0 for shut, "current" for the width it is drawn with and "auto"
//                for the width the layout gives it (pane, travel)
//   draw         0..1 of a border's length drawn
//   text         "current" or "next": the old and the new value of a number or a word
//
// Every movement that starts while another is under way on the same element starts from the values
// the element is drawn with at that moment, not from its `from`, and runs its full duration to its
// `to`. A movement never waits for another to end.

/** A duration token in theme.css. */
export type DurationToken = "--tm-d-state" | "--tm-d-small" | "--tm-d-panel" | "--tm-d-stage" | "--tm-d-stagger" | "--tm-d-loop";
/** A curve token in theme.css. */
export type CurveToken = "--tm-ease-state" | "--tm-ease-out" | "--tm-ease-in" | "--tm-ease-spatial";

export type Value = number | string;

/** A delay written as a sum of tokens, each multiplied: [{ token: "--tm-d-panel", times: 0.5 }] is half a panel. */
export type Delay = { token: DurationToken; times: number }[];

/** One property of one element changing once. */
export interface Step {
  /** The element that moves, in words. */
  what: string;
  from: Record<string, Value>;
  to: Record<string, Value>;
  duration: DurationToken;
  curve: CurveToken;
  /** Time after the movement starts before this step starts. */
  delay?: Delay;
  /** When several elements take this step one after another: the gap between them. */
  stagger?: DurationToken;
}

/** What a movement does under reduced motion. "fade": anything that appears or leaves fades over
 *  the given duration without moving. "instant": it takes its end state at once (a change of size). */
export interface Reduced {
  kind: "fade" | "instant";
  duration?: DurationToken;
  curve?: CurveToken;
}

export interface Movement {
  /** What the movement is for. */
  for: string;
  /** Steps when it opens or arrives. */
  open: Step[];
  /** Steps when it closes or leaves, if it does. */
  close?: Step[];
  reduced: Reduced;
  /** For a Blueprint component: the component, and the time its JavaScript waits before it unmounts
   *  the content (Blueprint's transitionDuration), which must cover the longest step. */
  blueprint?: { component: string; wait: Delay; fixedWait?: number };
}

const FADE: Reduced = { kind: "fade", duration: "--tm-d-state", curve: "--tm-ease-state" };
const INSTANT: Reduced = { kind: "instant" };
const t = (token: DurationToken, times = 1) => ({ token, times });
/** One step, typed, so a list of steps that move different properties stays a Step[]. */
const step = (s: Step): Step => s;

/** Added to every Blueprint wait: on a busy page Blueprint's timer can fire before the last frame of
 *  a transition of the same length has been drawn, and the content would vanish a frame early. */
const MARGIN = t("--tm-d-stagger");

/** collapse's space: what closes and what moves up with it. */
const SPACE = "its space";

/** pane's grid column, when the pane takes one. */
const COLUMN = "the pane's column";

/** A row arrives by opening downward from its top edge: a reveal, with no fade and no rise. */
const rowArrives = (what: string, delay?: Delay): Step => ({
  what,
  from: { clip: "bottom" },
  to: { clip: "none" },
  duration: "--tm-d-small",
  curve: "--tm-ease-out",
  stagger: "--tm-d-stagger",
  ...(delay ? { delay } : {}),
});

const leaves = (what: string): Step => ({
  what,
  from: { opacity: 1 },
  to: { opacity: 0 },
  duration: "--tm-d-state",
  curve: "--tm-ease-in",
});

export const MOVEMENTS = {
  arrive: {
    for: "Rows arrive one after another from the top: the last step of every build-up. A group of rows, such as a board's lane, arrives together, one stagger after the group before.",
    open: [rowArrives("each row, or each group of rows together")],
    reduced: FADE,
  },
  grow: {
    for: "A body grows to its height or closes, from the height it has now, so a second click reverses it.",
    open: [
      { what: "body", from: { height: "current" }, to: { height: "auto" }, duration: "--tm-d-panel", curve: "--tm-ease-out" },
      rowArrives("each row in the body"),
    ],
    // "rest" is the height the body keeps when closed: 0, or the first few items of a menu that
    // opens to show all of them.
    close: [{ what: "body", from: { height: "current" }, to: { height: "rest" }, duration: "--tm-d-small", curve: "--tm-ease-in" }],
    reduced: INSTANT,
  },
  unfold: {
    for: "A popout (menu, select list, popover) opens downward from its control, then its items arrive one after another.",
    open: [
      { what: "surface", from: { clip: "bottom" }, to: { clip: "none" }, duration: "--tm-d-small", curve: "--tm-ease-out" },
      rowArrives("each item"),
    ],
    reduced: FADE,
  },
  fold: {
    for: "A popout closes faster than it opened.",
    open: [leaves("surface")],
    reduced: FADE,
  },
  show: {
    for: "Something small appears in place, such as a tooltip: it fades, it does not move.",
    open: [{ what: "tooltip", from: { opacity: 0 }, to: { opacity: 1 }, duration: "--tm-d-small", curve: "--tm-ease-out" }],
    reduced: FADE,
  },
  hide: {
    for: "Something small leaves in place.",
    open: [leaves("tooltip")],
    reduced: FADE,
  },
  pane: {
    for: "A side pane slides in from its edge, and its contents arrive once it is in place; it leaves the same way, faster. When the pane takes a column of its grid rather than lying over the main column, the column before it gives up or takes back the same width while the pane keeps its own width at the column's right end, so the main column's edge stays on the pane's edge.",
    open: [
      { what: "pane", from: { translateX: "100%" }, to: { translateX: 0 }, duration: "--tm-d-panel", curve: "--tm-ease-out" },
      rowArrives("each part of the pane", [t("--tm-d-panel")]),
      // The main column beside it narrows as the pane comes in, so its edge follows the pane's.
      step({ what: COLUMN, from: { width: 0 }, to: { width: "auto" }, duration: "--tm-d-panel", curve: "--tm-ease-out" }),
    ],
    close: [
      step({ what: "pane", from: { translateX: 0 }, to: { translateX: "100%" }, duration: "--tm-d-small", curve: "--tm-ease-in" }),
      step({ what: COLUMN, from: { width: "auto" }, to: { width: 0 }, duration: "--tm-d-small", curve: "--tm-ease-in" }),
    ],
    reduced: FADE,
  },
  edge: {
    for: "Something arrives over an edge from a short way off, such as a notice, and leaves the way it came.",
    open: [
      { what: "notice", from: { opacity: 0, translateX: "--tm-slide" }, to: { opacity: 1, translateX: 0 }, duration: "--tm-d-small", curve: "--tm-ease-out" },
    ],
    close: [
      { what: "notice", from: { opacity: 1, translateX: 0 }, to: { opacity: 0, translateX: "--tm-slide" }, duration: "--tm-d-small", curve: "--tm-ease-in" },
    ],
    reduced: FADE,
  },
  collapse: {
    for: "An item leaves a list for good: it closes upward to its top edge, then its space closes and what follows moves up. It comes back the other way: its space opens, then it arrives. Its space is a block's height, padding and the gap after it. For a table row it is the box around the table, while the rows and content after the row move up by the row's height; there the space starts closing only when the row has closed, since those rows move over it.",
    open: [
      { what: SPACE, from: { height: 0 }, to: { height: "auto" }, duration: "--tm-d-small", curve: "--tm-ease-out" },
      rowArrives("item", [t("--tm-d-small", 0.5)]),
    ],
    close: [
      step({ what: "item", from: { clip: "none" }, to: { clip: "bottom" }, duration: "--tm-d-small", curve: "--tm-ease-in" }),
      step({ what: SPACE, from: { height: "auto" }, to: { height: 0 }, duration: "--tm-d-small", curve: "--tm-ease-out", delay: [t("--tm-d-small", 0.5)] }),
    ],
    reduced: FADE,
  },
  buildUp: {
    for: "A cut-corner panel builds up: its area opens from the top, then its border draws along the cut, then its rows arrive.",
    open: [
      { what: "area", from: { clip: "bottom" }, to: { clip: "none" }, duration: "--tm-d-panel", curve: "--tm-ease-out" },
      { what: "border", from: { draw: 0 }, to: { draw: 1 }, duration: "--tm-d-stage", curve: "--tm-ease-out", delay: [t("--tm-d-panel", 0.5)] },
      rowArrives("each row", [t("--tm-d-panel", 0.5), t("--tm-d-stage", 0.5)]),
    ],
    reduced: FADE,
  },
  change: {
    for: "The content of a region changes in place: the old content closes upward to its top edge, then the new rows open downward one after another from the top. The frame stays where it is; when its height follows its content, its edge eases to the new height.",
    open: [
      step({ what: "old content", from: { clip: "none" }, to: { clip: "bottom" }, duration: "--tm-d-small", curve: "--tm-ease-in" }),
      rowArrives("each new row", [t("--tm-d-small")]),
      step({ what: "frame, when its height follows the content", from: { height: "current" }, to: { height: "auto" }, duration: "--tm-d-small", curve: "--tm-ease-out", delay: [t("--tm-d-small")] }),
    ],
    reduced: FADE,
  },
  swap: {
    for: "An icon changes inside the same square, such as a spinner that becomes a tick, so the words beside it never move.",
    open: [
      { what: "old icon", from: { opacity: 1 }, to: { opacity: 0 }, duration: "--tm-d-small", curve: "--tm-ease-in" },
      { what: "new icon", from: { opacity: 0 }, to: { opacity: 1 }, duration: "--tm-d-small", curve: "--tm-ease-out" },
    ],
    reduced: FADE,
  },
  tick: {
    for: "A number or a short value changes in place, such as a count going from 99 to 100 or a status word from Running to Held: the old value rises out of its box and the new rises in. The box is as wide as the longest value it holds, so the text beside it stays where it is.",
    open: [
      { what: "old value", from: { text: "current", translateY: 0, opacity: 1 }, to: { translateY: "-100%", opacity: 0 }, duration: "--tm-d-small", curve: "--tm-ease-in" },
      { what: "new value", from: { text: "next", translateY: "100%", opacity: 0 }, to: { translateY: 0, opacity: 1 }, duration: "--tm-d-small", curve: "--tm-ease-out" },
    ],
    reduced: INSTANT,
  },
  fill: {
    for: "A bar fills from its old value to its new one along its own track; its label does not move.",
    open: [{ what: "bar", from: { width: "current" }, to: { width: "next" }, duration: "--tm-d-panel", curve: "--tm-ease-out" }],
    reduced: INSTANT,
  },
  travel: {
    for: "Items change place in a layout, such as a card moved to another stage: each moves from where it was drawn to where it is now. The item the person moved goes over the others; an item new to the layout arrives once the others have made room. An item inside another that moves goes with it and moves only by its own change of place. Grid columns that change width, such as a board's stage that gets its first card or loses its last, ease from the width they are drawn with to the width the layout gives them, starting with the change; items move and resize with their columns, and only an item that changed cell travels.",
    open: [
      step({ what: "the item the person moved, from where it was drawn or let go", from: { translateX: "current", translateY: "current" }, to: { translateX: 0, translateY: 0 }, duration: "--tm-d-panel", curve: "--tm-ease-out" }),
      step({ what: "each other item that changed place", from: { translateX: "current", translateY: "current" }, to: { translateX: 0, translateY: 0 }, duration: "--tm-d-small", curve: "--tm-ease-out" }),
      rowArrives("each item new to the layout", [t("--tm-d-small")]),
      step({
        what: "grid columns that change width",
        from: { width: "current" },
        to: { width: "auto" },
        duration: "--tm-d-small",
        curve: "--tm-ease-out",
      }),
    ],
    reduced: FADE,
  },
  leave: {
    for: "Items leave a layout before it changes, such as a closing lane's cards or the cards Show fewer hides: each closes upward to its top edge, all at once, and is removed; then travel moves what is left into the room. Items that come back arrive (arrive).",
    open: [],
    close: [step({ what: "each item that leaves", from: { clip: "none" }, to: { clip: "bottom" }, duration: "--tm-d-small", curve: "--tm-ease-in" })],
    reduced: FADE,
  },
  join: {
    for: "A small item joins a line of items, such as an agent's tag arriving on an issue card: it draws in from its left edge into the place it takes. It leaves the same way, back to its left edge, and is removed.",
    open: [{ what: "item", from: { clip: "right" }, to: { clip: "none" }, duration: "--tm-d-small", curve: "--tm-ease-out" }],
    close: [{ what: "item", from: { clip: "none" }, to: { clip: "right" }, duration: "--tm-d-small", curve: "--tm-ease-in" }],
    reduced: FADE,
  },
  stream: {
    for: "Text arrives word by word, in reading order, into space it already holds, so nothing below moves.",
    open: [{ what: "each word", from: { clip: "right" }, to: { clip: "none" }, duration: "--tm-d-state", curve: "--tm-ease-out", stagger: "--tm-d-stagger" }],
    reduced: INSTANT,
  },

  // Blueprint's components, moved by ui/src/theme/motion.css.
  popover: {
    for: "Blueprint's Popover with a menu: unfold, then fold.",
    open: [
      { what: ".bp6-popover", from: { clip: "bottom" }, to: { clip: "none" }, duration: "--tm-d-small", curve: "--tm-ease-out" },
      rowArrives(".bp6-menu > li"),
    ],
    close: [leaves(".bp6-popover")],
    reduced: FADE,
    blueprint: { component: "Popover", wait: [t("--tm-d-small"), MARGIN] },
  },
  tooltip: {
    for: "Blueprint's Tooltip and minimal Popover: show, then hide.",
    open: [{ what: ".bp6-popover-transition-container", from: { opacity: 0 }, to: { opacity: 1 }, duration: "--tm-d-small", curve: "--tm-ease-out" }],
    close: [leaves(".bp6-popover-transition-container")],
    reduced: FADE,
    blueprint: { component: "Tooltip", wait: [t("--tm-d-small"), MARGIN] },
  },
  dialog: {
    for: "Blueprint's Dialog: the backdrop dims, the dialog opens from its top edge, then its header, body and footer arrive.",
    open: [
      { what: ".bp6-overlay-backdrop", from: { opacity: 0 }, to: { opacity: 1 }, duration: "--tm-d-small", curve: "--tm-ease-out" },
      { what: ".bp6-dialog", from: { clip: "bottom" }, to: { clip: "none" }, duration: "--tm-d-panel", curve: "--tm-ease-out" },
      rowArrives(".bp6-dialog > *", [t("--tm-d-panel", 0.5)]),
    ],
    close: [
      { ...leaves(".bp6-dialog"), duration: "--tm-d-small" },
      { ...leaves(".bp6-overlay-backdrop"), duration: "--tm-d-small" },
    ],
    reduced: FADE,
    blueprint: { component: "Dialog, Overlay2", wait: [t("--tm-d-panel"), MARGIN] },
  },
  drawer: {
    for: "Blueprint's Drawer: pane, from whichever edge it is placed on.",
    open: [
      { what: ".bp6-overlay-backdrop", from: { opacity: 0 }, to: { opacity: 1 }, duration: "--tm-d-small", curve: "--tm-ease-out" },
      { what: ".bp6-drawer", from: { translateX: "100%" }, to: { translateX: 0 }, duration: "--tm-d-panel", curve: "--tm-ease-out" },
      rowArrives(".bp6-drawer > *", [t("--tm-d-panel")]),
    ],
    close: [
      { what: ".bp6-drawer", from: { translateX: 0 }, to: { translateX: "100%" }, duration: "--tm-d-small", curve: "--tm-ease-in" },
      { ...leaves(".bp6-overlay-backdrop"), duration: "--tm-d-small" },
    ],
    reduced: FADE,
    blueprint: { component: "Drawer", wait: [t("--tm-d-panel"), MARGIN] },
  },
  toast: {
    for: "Blueprint's Toast: it comes in over the toaster's edge and leaves the way it came; the toasts beside it move to make room.",
    open: [
      { what: ".bp6-toast", from: { opacity: 0, translateY: "-(--tm-slide)" }, to: { opacity: 1, translateY: 0 }, duration: "--tm-d-small", curve: "--tm-ease-out" },
      { what: ".bp6-toast ~ .bp6-toast", from: { translateY: "-(--tm-slide)" }, to: { translateY: 0 }, duration: "--tm-d-small", curve: "--tm-ease-out" },
    ],
    close: [
      { what: ".bp6-toast", from: { opacity: 1, translateY: 0 }, to: { opacity: 0, translateY: "-(--tm-slide)" }, duration: "--tm-d-small", curve: "--tm-ease-in" },
      { what: ".bp6-toast ~ .bp6-toast", from: { translateY: 0 }, to: { translateY: "-(--tm-slide)" }, duration: "--tm-d-state", curve: "--tm-ease-out", delay: [t("--tm-d-stagger")] },
    ],
    reduced: FADE,
    // OverlayToaster passes 350 ms to its transitions and has no prop for it; every step above ends by then.
    blueprint: { component: "OverlayToaster", wait: [t("--tm-d-small"), MARGIN], fixedWait: 350 },
  },
  collapseBlueprint: {
    for: "Blueprint's Collapse: its height opens and closes on one duration, because Collapse waits the same time either way.",
    open: [{ what: ".bp6-collapse", from: { height: 0 }, to: { height: "auto" }, duration: "--tm-d-small", curve: "--tm-ease-state" }],
    close: [{ what: ".bp6-collapse", from: { height: "auto" }, to: { height: 0 }, duration: "--tm-d-small", curve: "--tm-ease-state" }],
    reduced: INSTANT,
    blueprint: { component: "Collapse", wait: [t("--tm-d-small"), MARGIN] },
  },
  panelStack: {
    for: "Blueprint's PanelStack: the next panel slides in from the right over the one before; back slides it out again.",
    open: [{ what: ".bp6-panel-stack2-enter", from: { translateX: "100%" }, to: { translateX: 0 }, duration: "--tm-d-panel", curve: "--tm-ease-out" }],
    close: [{ what: ".bp6-panel-stack2-exit", from: { translateX: 0 }, to: { translateX: "100%" }, duration: "--tm-d-small", curve: "--tm-ease-in" }],
    reduced: FADE,
    // PanelStack waits 400 ms and has no prop for it; both steps end before that.
    blueprint: { component: "PanelStack", wait: [t("--tm-d-panel"), MARGIN], fixedWait: 400 },
  },
  meter: {
    for: "Blueprint's ProgressBar: fill, through a CSS transition on the meter's width.",
    open: [{ what: ".bp6-progress-meter", from: { width: "current" }, to: { width: "next" }, duration: "--tm-d-panel", curve: "--tm-ease-out" }],
    reduced: INSTANT,
  },
} satisfies Record<string, Movement>;

export type MovementName = keyof typeof MOVEMENTS;
