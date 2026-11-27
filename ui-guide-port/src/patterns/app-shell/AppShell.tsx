"use client";
// App shell (App shell page): the window's regions. The top bar runs across the top, the nav bar down the start side
// under it, the main area takes the rest and the side pane sits at the end beside it while an item is selected, with
// a Split's handle on the line between. The pane slides in over --d-panel (motion.pane) and its contents arrive; the
// main area narrows at once. It leaves over --d-small. F6 and Shift+F6 move focus between regions; Escape or the
// handle's Enter closes the pane and puts focus back where it was.
import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Split } from "../../foundations/Layout";
import { pane as movePane } from "../../foundations/motion";
import "./style.css";

type Shell = { paneOpen: boolean; setPaneOpen: (open: boolean) => void };
const ShellContext = createContext<Shell | null>(null);
/** The shell's side pane state, for the controls inside it: a row that selects, a Show details button, a close button. */
export function useAppShell(): Shell {
  const c = useContext(ShellContext);
  if (!c) throw new Error("useAppShell goes inside AppShell");
  return c;
}

export type AppShellProps = {
  /** The top bar, across the full width. */
  top: ReactNode;
  /** The nav bar or the rail, down the start side. Leave out for a window with no nav. */
  nav?: ReactNode;
  /** The main area: the page header and the page's areas. */
  children: ReactNode;
  /** The side pane's content. Without it the window has no pane. */
  pane?: ReactNode;
  /** The pane's name for screen readers ("Details of temet-work"). */
  paneLabel?: string;
  paneOpen?: boolean;
  defaultPaneOpen?: boolean;
  onPaneOpenChange?: (open: boolean) => void;
  /** Names the main area for screen readers. */
  mainLabel?: string;
  /** The shell fills its container, so give the container a height. */
  className?: string;
};

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex="0"]';

export function AppShell({ top, nav, children, pane, paneLabel = "Details", paneOpen: controlled, defaultPaneOpen = false, onPaneOpenChange, mainLabel, className }: AppShellProps) {
  const [own, setOwn] = useState(defaultPaneOpen && !!pane), wanted = (controlled ?? own) && !!pane;
  const [shown, setShown] = useState(wanted);
  const id = useId(), shell = useRef<HTMLDivElement>(null), main = useRef<HTMLElement>(null);
  const paneEl = useRef<HTMLElement>(null), opener = useRef<HTMLElement | null>(null), pending = useRef<"open" | null>(null);
  const split = { get current() { return main.current?.parentElement ?? null; } };
  const first = useRef(true), timer = useRef(0);

  const setPaneOpen = useCallback((next: boolean) => {
    if (next) opener.current = document.activeElement as HTMLElement | null;
    if (controlled === undefined) setOwn(next);
    onPaneOpenChange?.(next);
  }, [controlled, onPaneOpenChange]);

  const arrive = () => paneEl.current && movePane(paneEl.current, true, { parts: [...paneEl.current.querySelectorAll(".c-sec-head, .c-sec[data-open] .c-line, [data-arrive]")] });
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return; }
    clearTimeout(timer.current);
    if (wanted) {
      if (shown) arrive(); else { pending.current = "open"; setShown(true); }
      return;
    }
    const el = paneEl.current;
    if (!el) { setShown(false); return; }
    const inside = el.contains(document.activeElement) || document.activeElement === document.body;
    timer.current = window.setTimeout(() => setShown(false), movePane(el, false));
    if (inside) (opener.current && document.contains(opener.current) ? opener.current : main.current)?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wanted]);
  useLayoutEffect(() => {
    if (shown && pending.current === "open") { pending.current = null; arrive(); }
  }, [shown]);
  useEffect(() => () => clearTimeout(timer.current), []);

  // F6 moves between the regions in reading order; focus lands on the region's first control, or on the region.
  const regions = () => {
    const body = shell.current?.querySelector<HTMLElement>(".c-shell-body");
    const list = [shell.current?.querySelector<HTMLElement>(":scope > :not(.c-skip):not(.c-shell-body)"), nav ? body?.firstElementChild as HTMLElement : null, main.current, shown ? paneEl.current : null];
    return list.filter((r): r is HTMLElement => !!r);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "F6") {
      const rs = regions(), at = rs.findIndex((r) => r.contains(document.activeElement));
      const to = rs[(at + (e.shiftKey ? -1 : 1) + rs.length) % rs.length];
      if (!to) return;
      e.preventDefault();
      const target = to.matches(FOCUSABLE) ? to : to.querySelector<HTMLElement>(FOCUSABLE) ?? to;
      if (!target.matches(FOCUSABLE)) target.tabIndex = -1;
      target.focus();
    } else if (e.key === "Escape" && shown && !e.defaultPrevented && !(e.target as HTMLElement).matches("input, textarea, select")) {
      setPaneOpen(false);
    } else if (e.key === "Enter" && (e.target as HTMLElement).classList.contains("c-handle")) {
      e.preventDefault(); setPaneOpen(!wanted);
    } else if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && (e.target as HTMLElement).classList.contains("c-handle") && split.current) {
      e.preventDefault();
      const rtl = getComputedStyle(split.current).direction === "rtl", step = parseFloat(getComputedStyle(split.current).getPropertyValue("--s4")) || 16;
      const w = paneEl.current?.offsetWidth ?? 0;
      split.current.style.setProperty("--pane-w", `${w + (e.key === "ArrowLeft" !== rtl ? step : -step)}px`);
    }
  };

  // Dragging the line resizes the pane, snapping to --size-pane and to half the width; dragged to the end it closes.
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const handle = e.target as HTMLElement, box = split.current;
    if (!handle.classList.contains("c-handle") || !box) return;
    e.preventDefault();
    handle.setPointerCapture(e.pointerId);
    const cs = getComputedStyle(box), r = box.getBoundingClientRect(), rtl = cs.direction === "rtl";
    const snap = parseFloat(cs.getPropertyValue("--size-pane")) || 0, min = parseFloat(cs.getPropertyValue("--size-pane-min")) || 0, near = parseFloat(cs.getPropertyValue("--s3")) || 12;
    const move = (m: globalThis.PointerEvent) => {
      let w = rtl ? m.clientX - r.left : r.right - m.clientX;
      for (const s of [snap, r.width / 2]) if (Math.abs(w - s) < near) w = s;
      box.style.setProperty("--pane-w", `${Math.max(0, w)}px`);
      if (w < min / 2) { done(); setPaneOpen(false); }
    };
    const done = () => { handle.removeEventListener("pointermove", move); handle.removeEventListener("pointerup", done); handle.removeEventListener("pointercancel", done); };
    handle.addEventListener("pointermove", move); handle.addEventListener("pointerup", done); handle.addEventListener("pointercancel", done);
  };

  const mainEl = <main id={`${id}-main`} ref={main} className="c-shell-main" tabIndex={-1} aria-label={mainLabel}>{children}</main>;
  const side = shown ? <aside ref={paneEl} className="c-shell-pane" tabIndex={-1} aria-label={paneLabel}>{pane}</aside> : null;
  return (
    <ShellContext.Provider value={{ paneOpen: wanted, setPaneOpen }}>
      <div ref={shell} className={cx("c-shell", className)} onKeyDown={onKeyDown}>
        <a className="c-skip" href={`#${id}-main`} onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>Skip to main area</a>
        {top}
        <div className="c-shell-body">
          {nav}
          <Split className={cx("c-shell-split", !shown && "closed")} main={mainEl} side={side} handle={shown} onPointerDown={onPointerDown} />
        </div>
      </div>
    </ShellContext.Provider>
  );
}
