// React helpers for temet's parts, so a part can move the way motion.ts says without fighting React:
// React owns the text it renders and removes an element the moment it leaves the tree. Internal to
// the package: src/index.ts does not export this file.
//
//   Tick        a number or short value that ticks when it changes
//   useTravel   keyed items move from where they were drawn to their new places (travel)
//   useStay     keyed rows stay mounted while they leave, and arrive when they are added
//   useStayOne  the same for one child, such as AppShell's side pane
//   stay        the movements useStay and useStayOne take: collapse, join, leave, pane
//
// None of them moves anything on the first render: a screen that opens builds up with buildUp and
// arrive instead.
import { useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { flushSync } from "react-dom";
import { arrive, collapse, gridColumns, join, leave, pane, places, tick, travel, type Places, type Speed } from "./motion";

// ===== Tick =====

export interface TickProps {
  /** The value shown. A change ticks: the old value rises out and the new rises in. */
  value: string | number;
  /** The box's width in ch, for a number: as many digits as its longest value. */
  chars?: number;
  /** Every value it can show, such as ["Running", "Held"]: the box is as wide as the widest. */
  values?: readonly (string | number)[];
  /** Multiplies the movement's duration, as in motion.ts. */
  k?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * A number or a short value, such as a count or a status word, in a box as wide as its longest
 * value, so the text beside it never moves when it changes; a change ticks (motion.ts tick). It
 * renders its own text node, which tick() replaces while it moves, so React never touches it.
 * A count passes `chars`, a word passes `values`; with neither the box fits the current value and
 * the text beside it moves when the value's width changes.
 *
 * ```tsx
 * <span><Tick value={waiting} chars={2} /> waiting</span>
 * <Tick value={held ? "Held" : "Running"} values={["Running", "Held"]} />
 * ```
 */
export function Tick({ value, chars, values, k = 1, className, style }: TickProps) {
  const live = useRef<HTMLSpanElement>(null);
  const shown = useRef<string | null>(null);
  const text = String(value);
  useLayoutEffect(() => {
    const el = live.current!;
    if (shown.current === null) el.textContent = text;
    else if (shown.current !== text) tick(el, text, { k });
    shown.current = text;
  }, [text, k]);
  const box: CSSProperties = {
    display: "inline-grid",
    fontVariantNumeric: "tabular-nums",
    ...(chars ? { minWidth: `${chars}ch`, textAlign: "right" } : {}),
    ...style,
  };
  return (
    <span className={className} style={box}>
      {values?.map((v) => (
        <span key={String(v)} aria-hidden style={{ gridArea: "1 / 1", visibility: "hidden" }}>
          {v}
        </span>
      ))}
      <span ref={live} style={{ gridArea: "1 / 1" }} />
    </span>
  );
}

// ===== useTravel =====

export interface TravelOptions extends Speed {
  /** The items that move: the elements inside the frame that match. One inside another, such as a
   *  card inside a lane, moves with it and by its own change of place. Defaults to "[data-key]". */
  select?: string;
  /** An item's key. Defaults to its data-key attribute. */
  key?: (el: Element) => string;
  /** The keys of the items the person moved: they go over the others, on the longer duration. */
  lead?: readonly string[];
  /** A starting place for an item, in viewport coordinates, such as where a dropped card was let go.
   *  It replaces the place the item was drawn before the change. */
  from?: (key: string) => DOMRect | undefined;
  /** Limits the movement to one direction. */
  axis?: "both" | "x" | "y";
  /** The grid whose columns may change width with the layout, such as a board whose stage gets its
   *  first card: true for the frame itself, or a selector for the grid inside it. Its columns ease
   *  from their old widths to the new (motion.ts columns), and only items that changed cell travel. */
  columns?: boolean | string;
}

/**
 * Moves the keyed items inside `frame` from where they were drawn to their new places whenever
 * `change` changes (motion.ts travel). It measures the items while the part renders with the new
 * value, before React commits it, and runs travel in a layout effect after the commit, so items
 * never show in their new places unmoved. Items new to the frame arrive once the others have made
 * room. `change` is a string or number that changes when the layout does, such as the keys in
 * order joined: a new array each render would measure on every render. Nothing moves on the first
 * render. Items that leave go first with useStay and stay.leave(); their drop is a change too.
 *
 * ```tsx
 * const board = useRef<HTMLDivElement>(null);
 * useTravel(board, issues.map((i) => `${i.key}:${i.stage}`).join(), { columns: true, lead: moved ? [moved] : [], from: (key) => (key === dropped?.key ? dropped.rect : undefined) });
 * return <div ref={board}>{issues.map((i) => <IssueCard key={i.key} data-key={i.key} … />)}</div>;
 * ```
 */
export function useTravel(frame: RefObject<HTMLElement | null>, change: unknown, options: TravelOptions = {}) {
  const committed = useRef(change);
  const before = useRef<{ places: Places; cols?: string } | null>(null);
  const opts = useRef(options);
  opts.current = options;
  const select = options.select ?? "[data-key]";
  const items = (root: HTMLElement) => [...root.querySelectorAll(select)];
  const grid = (root: HTMLElement) =>
    options.columns === true ? root : typeof options.columns === "string" ? root.querySelector<HTMLElement>(options.columns) : null;
  // Measured during render: the DOM still shows the layout React is about to replace.
  if (Object.is(change, committed.current)) before.current = null;
  else if (!before.current && frame.current) {
    const g = grid(frame.current);
    before.current = { places: places(frame.current, items(frame.current), options.key), cols: g ? gridColumns(g) : undefined };
  }
  useLayoutEffect(() => {
    if (Object.is(change, committed.current)) return;
    committed.current = change;
    const root = frame.current;
    const snap = before.current;
    before.current = null;
    if (!root || !snap) return;
    const was = snap.places;
    const g = snap.cols != null ? grid(root) : null;
    const { from, lead, key, axis, k } = opts.current;
    const now = items(root);
    if (from) {
      const f = root.getBoundingClientRect();
      const keyOf = key ?? ((el: Element) => (el as HTMLElement).dataset.key ?? "");
      for (const el of now) {
        const r = from(keyOf(el));
        if (r) was.set(keyOf(el), new DOMRect(r.left - f.left, r.top - f.top, r.width, r.height));
      }
    }
    travel(root, now, was, { lead, key, axis, k, columns: g ? { grid: g, before: snap.cols! } : undefined });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [change]);
}

// ===== useStay and useStayOne =====

/** What useStay does when a row arrives or leaves. `leave` must call `drop` once the row has left. */
export interface StayMotion {
  arrive?: (el: HTMLElement) => void;
  leave: (el: HTMLElement, drop: () => void) => void;
}

/** A row as useStay gives it back. */
export interface Staying<T> {
  key: string;
  /** The item; for a row that is leaving, the last one it had. */
  item: T;
  /** True while it leaves: it is no longer in the items, and is dropped once its movement ends. */
  leaving: boolean;
  /** Put it on the row's outer element. */
  ref: (el: HTMLElement | null) => void;
}

type Entry<T> = { key: string; item: T; leaving: boolean };

/** `next` in its order, with each row of `prev` that is not in it kept where it was, leaving. */
function merge<T>(prev: Entry<T>[], next: readonly T[], key: (item: T) => string): Entry<T>[] {
  const out: Entry<T>[] = next.map((item) => ({ key: key(item), item, leaving: false }));
  const kept = new Set(out.map((e) => e.key));
  let at = 0;
  for (const e of prev) {
    if (kept.has(e.key)) at = out.findIndex((o) => o.key === e.key) + 1;
    else out.splice(at++, 0, { ...e, leaving: true });
  }
  return out;
}

/**
 * Keeps keyed rows mounted while they leave, then drops them, and moves rows that are added: `how`
 * says how (stay.collapse(), stay.join(), stay.leave()). Render the rows it returns, in its order,
 * with `ref` on each row's outer element; a leaving row keeps its last item and can come back while
 * it leaves, going on from where it is drawn. Nothing moves on the first render. Pair it with
 * useTravel for the rows around them, giving useTravel the returned keys joined as its `change`.
 *
 * ```tsx
 * const rows = useStay(decisions, (d) => d.id, stay.collapse());
 * return <tbody>{rows.map(({ key, item, ref }) => <tr key={key} ref={ref}>…{item.title}</tr>)}</tbody>;
 * ```
 */
export function useStay<T>(items: readonly T[], key: (item: T) => string, how: StayMotion): Staying<T>[] {
  const sig = items.map(key).join("\u0000");
  const [state, setState] = useState(() => ({ sig, list: items.map((item): Entry<T> => ({ key: key(item), item, leaving: false })) }));
  let list = state.list;
  if (state.sig !== sig) {
    // The items changed: React renders again at once with the merged rows, before it commits.
    list = merge(state.list, items, key);
    setState({ sig, list });
  }
  const latest = new Map(items.map((item) => [key(item), item]));

  const els = useRef(new Map<string, HTMLElement>());
  const refs = useRef(new Map<string, (el: HTMLElement | null) => void>());
  const bind = (k: string) => {
    let r = refs.current.get(k);
    if (!r) {
      r = (el) => (el ? els.current.set(k, el) : els.current.delete(k));
      refs.current.set(k, r);
    }
    return r;
  };

  // Rows whose leave has ended, dropped together once the movements that end in this frame have.
  const gone = useRef(new Set<string>());
  const drop = (k: string) => {
    gone.current.add(k);
    if (gone.current.size > 1) return;
    queueMicrotask(() => {
      const out = new Set(gone.current);
      gone.current.clear();
      out.forEach((k) => refs.current.delete(k));
      flushSync(() => setState((s) => ({ ...s, list: s.list.filter((e) => !(e.leaving && out.has(e.key))) })));
    });
  };

  const was = useRef<Map<string, boolean> | null>(null);
  const how_ = useRef(how);
  how_.current = how;
  useLayoutEffect(() => {
    const prev = was.current;
    const now = new Map(list.map((e) => [e.key, e.leaving]));
    was.current = now;
    if (!prev) return;
    for (const [k, leaving] of now) {
      const el = els.current.get(k);
      const before = prev.get(k);
      if (!el || before === leaving) continue;
      if (leaving) how_.current.leave(el, () => drop(k));
      else how_.current.arrive?.(el);
    }
  });

  return list.map((e) => ({ key: e.key, item: e.leaving ? e.item : (latest.get(e.key) as T), leaving: e.leaving, ref: bind(e.key) }));
}

const ONE = () => "one";

/**
 * useStay for one child that comes and goes, such as AppShell's side pane: it gives back the value
 * to render, or null once it has left. A new value while one is shown is the same child with new
 * insides (change it with motion.ts change), not a leave and an arrival.
 *
 * ```tsx
 * const pane = useStayOne(side, stay.pane({ column: !sideOver }));
 * {pane && <aside ref={pane.ref} className="tm-shell-col tm-shell-pane">{pane.item}</aside>}
 * ```
 */
export function useStayOne<T>(value: T | null | undefined, how: StayMotion): Staying<T> | null {
  return useStay(value == null ? [] : [value], ONE, how)[0] ?? null;
}

/** The movements useStay and useStayOne take. */
export const stay = {
  /** A row leaves a list and its space closes; one added opens its space and arrives (collapse).
   *  For table rows, `box` gives the element around the table. */
  collapse: ({ k, box }: Speed & { box?: () => HTMLElement | undefined } = {}): StayMotion => ({
    arrive: (el) => void collapse(el, true, { k, box: box?.() }),
    leave: (el, drop) => void collapse(el, false, { k, box: box?.(), then: drop }),
  }),
  /** A small item draws in from its left edge and leaves back to it (join). */
  join: ({ k }: Speed = {}): StayMotion => ({
    arrive: (el) => void join(el, true, { k }),
    leave: (el, drop) => void join(el, false, { k, then: drop }),
  }),
  /** An item closes upward before the layout changes (leave), and one added or coming back while
   *  it leaves arrives (arrive). Pair it with useTravel, called after useStay, which moves what is
   *  left once a row is dropped and staggers new rows in once the others have made room. */
  leave: ({ k }: Speed = {}): StayMotion => ({
    arrive: (el) => void arrive([el], { k }),
    leave: (el, drop) => void leave([el], { k, then: drop }),
  }),
  /** A side pane slides in and out (pane). With `column` its grid column, the parent's last, opens
   *  and shuts with it; `parts` gives what arrives once it is in place (its children by default). */
  pane: ({ k, column, parts }: Speed & { column?: boolean; parts?: (el: HTMLElement) => Element[] } = {}): StayMotion => ({
    arrive: (el) => void pane(el, true, { k, frame: column ? (el.parentElement ?? undefined) : undefined, parts: parts ? parts(el) : [...el.children] }),
    leave: (el, drop) => void pane(el, false, { k, frame: column ? (el.parentElement ?? undefined) : undefined, then: drop }),
  }),
};
