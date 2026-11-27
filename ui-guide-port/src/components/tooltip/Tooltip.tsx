"use client";
// Tooltip (Tooltip page): a short name or hint beside its trigger. It shows after --d-tooltip-delay on hover and at
// once on keyboard focus, stays --d-tooltip-hide after the pointer leaves, and goes at once on Escape or blur. Only
// one shows at a time. It fades in and out through motion.ts and never moves.
import { cloneElement, isValidElement, useEffect, useId, useRef, useState, type CSSProperties, type ReactElement, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cx } from "../../foundations/cx";
import { d, hide as fadeOut, show as fadeIn } from "../../foundations/motion";
import "./style.css";

// The one tooltip that shows: a new one replaces it at once.
type Active = { id: string; shown: () => boolean; hideNow: () => void };
let active: Active | null = null;

type Handlers = { onMouseEnter?: (e: never) => void; onMouseLeave?: (e: never) => void; onFocus?: (e: never) => void; onBlur?: (e: never) => void; "aria-describedby"?: string };

export type TooltipProps = {
  /** The words: the same as the trigger's accessible name for an icon button. */
  content: ReactNode;
  /** One element that takes hover and focus: a Button, a link or a span. */
  children: ReactElement<Handlers>;
  /** Show only while the trigger's text is cut off, starting at its start edge: the whole of a long value. */
  onlyTruncated?: boolean;
  className?: string;
};

export function Tooltip({ content, children, onlyTruncated, className }: TooltipProps) {
  const id = useId(), el = useRef<HTMLDivElement>(null), trigger = useRef<HTMLElement | null>(null);
  const timer = useRef(0), hideTimer = useRef(0), shown = useRef(false);
  const [mounted, setMounted] = useState(false), [described, setDescribed] = useState(false);
  useEffect(() => setMounted(true), []);

  const clear = () => { clearTimeout(timer.current); clearTimeout(hideTimer.current); };
  const hideNow = () => {
    clear();
    el.current?.getAnimations().forEach((a) => a.cancel());
    if (el.current) el.current.hidden = true;
    shown.current = false; setDescribed(false);
    if (active?.id === id) active = null;
  };
  const place = () => {
    const t = trigger.current, tip = el.current; if (!t || !tip) return;
    const r = t.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, gap = 4, edge = 8;
    const x = Math.max(edge, Math.min(innerWidth - w - edge, onlyTruncated ? r.left : r.left + r.width / 2 - w / 2));
    const below = r.bottom + gap;
    tip.style.left = x + "px";
    tip.style.top = (below + h > innerHeight - edge ? r.top - gap - h : below) + "px";
  };
  const showNow = (animate: boolean) => {
    const t = trigger.current, tip = el.current; if (!t || !tip) return;
    if (onlyTruncated && t.scrollWidth <= t.clientWidth) return;
    if (!t.getBoundingClientRect().width) return;
    tip.getAnimations().forEach((a) => a.cancel());
    tip.hidden = false;
    if (animate) fadeIn(tip);
    place();
    shown.current = true; setDescribed(true);
    active = { id, shown: () => shown.current, hideNow };
  };
  const arm = (animateSwap = false) => {
    clear();
    // Moving from one trigger to the next while a tooltip shows swaps it at once.
    if (active && active.id !== id && active.shown()) { active.hideNow(); showNow(animateSwap); return; }
    if (shown.current) return;
    timer.current = window.setTimeout(() => showNow(true), d("--d-tooltip-delay"));
  };
  const hideLater = () => {
    clear();
    hideTimer.current = window.setTimeout(() => {
      if (!shown.current || !el.current) return hideNow();
      fadeOut(el.current).finished.then(hideNow, () => {});
    }, d("--d-tooltip-hide"));
  };
  // Focus shows it after the delay too; Escape anywhere hides it at once and leaves focus where it was.
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape" && (shown.current || timer.current)) hideNow(); };
    const scroll = () => { if (shown.current) place(); };
    document.addEventListener("keydown", key);
    addEventListener("scroll", scroll, { passive: true, capture: true });
    return () => { document.removeEventListener("keydown", key); removeEventListener("scroll", scroll, true); clear(); if (active?.id === id) active = null; };
  });

  const own = children.props;
  const ref = (n: HTMLElement | null) => { trigger.current = n; };
  const trig = cloneElement(children, {
    ref, "aria-describedby": described ? id : own["aria-describedby"],
    onMouseEnter: (e: never) => { own.onMouseEnter?.(e); if (shown.current) clear(); else arm(); },
    onMouseLeave: (e: never) => { own.onMouseLeave?.(e); if (shown.current) hideLater(); else clear(); },
    onFocus: (e: never) => { own.onFocus?.(e); arm(); },
    onBlur: (e: never) => { own.onBlur?.(e); hideNow(); },
  } as Handlers & { ref: typeof ref });
  const style: CSSProperties = { position: "fixed", top: 0, left: 0, zIndex: 60, pointerEvents: "none", overflowWrap: "anywhere" };
  return (
    <>
      {isValidElement(trig) ? trig : children}
      {mounted && createPortal(<div ref={el} id={id} role="tooltip" className={cx("c-tip", className)} style={style} hidden>{content}</div>, document.body)}
    </>
  );
}
