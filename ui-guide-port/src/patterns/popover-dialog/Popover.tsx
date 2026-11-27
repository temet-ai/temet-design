"use client";
// Popover (Popover and dialog page, Opening and closing page): a few controls beside the control that opened it. It
// opens below its control, or above when there is no room, unfolding through motion.ts, and folds away on close.
// Escape, a click outside or the control again closes it; Escape and Apply send focus back to the control.
import { cloneElement, useEffect, useId, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactElement, type ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { fold, unfold } from "../../foundations/motion";
import "./style.css";

const FOCUSABLE = 'input:not([type="hidden"]):not(:disabled), select:not(:disabled), textarea:not(:disabled), button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])';

type Trigger = { "aria-expanded"?: boolean; "aria-controls"?: string; "aria-haspopup"?: "dialog"; onClick?: (e: never) => void; onKeyDown?: (e: never) => void };
type Body = ReactNode | ((close: () => void) => ReactNode);

export type PopoverProps = Omit<HTMLAttributes<HTMLDivElement>, "title" | "children"> & {
  /** The control that opens it: one Button. It gets aria-expanded, aria-controls and the click. */
  trigger: ReactElement<Trigger>;
  /** Names the popover for screen readers. */
  label: string;
  /** The heading in the popover: bold, above the controls. */
  title?: ReactNode;
  /** The controls. A function gets close, to close it from inside. */
  children: Body;
  /** The buttons at the end, such as Clear and Apply. A function gets close. */
  actions?: Body;
  defaultOpen?: boolean;
  /** Controlled: pass open and onOpenChange together. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Lines up with the control's end edge instead of its start edge. */
  alignEnd?: boolean;
};

export function Popover({ trigger, label, title, children, actions, defaultOpen = false, open: controlled, onOpenChange, alignEnd, className, ...rest }: PopoverProps) {
  const [own, setOwn] = useState(defaultOpen), open = controlled ?? own, id = useId();
  const root = useRef<HTMLSpanElement>(null), pop = useRef<HTMLDivElement>(null);
  const hiddenAtStart = useRef(!open), first = useRef(true), returnFocus = useRef(false);
  const [above, setAbove] = useState(false);
  const control = () => root.current?.firstElementChild as HTMLElement | null;
  const set = (next: boolean, back = false) => {
    returnFocus.current = back;
    if (controlled === undefined) setOwn(next);
    onOpenChange?.(next);
  };
  const close = () => set(false, true);

  useLayoutEffect(() => {
    const el = pop.current; if (!el) return;
    el.getAnimations().forEach((a) => a.cancel());
    if (open) {
      el.hidden = false;
      const r = el.getBoundingClientRect(), t = control()?.getBoundingClientRect();
      setAbove(!!t && r.bottom > innerHeight && t.top > r.height);
      if (!first.current) unfold(el, [...el.children]);
      (el.querySelector<HTMLElement>(FOCUSABLE) ?? el).focus();
    } else if (!first.current) {
      fold(el).finished.then(() => { if (!pop.current?.dataset.open) pop.current!.hidden = true; }, () => {});
      if (returnFocus.current) control()?.focus();
    }
    if (open) el.dataset.open = ""; else delete el.dataset.open;
    first.current = false;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    // A click outside closes it and leaves focus where the click put it.
    const away = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) set(false); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  });

  const own_ = trigger.props;
  const btn = cloneElement(trigger, {
    "aria-expanded": open, "aria-controls": id, "aria-haspopup": "dialog",
    onClick: (e: never) => { own_.onClick?.(e); set(!open); },
    onKeyDown: (e: never) => { own_.onKeyDown?.(e); if ((e as KeyboardEvent).key === "Escape" && open) { (e as KeyboardEvent).preventDefault(); set(false); } },
  } as Trigger);
  const call = (b: Body) => (typeof b === "function" ? b(close) : b);

  return (
    <span ref={root} className={cx("c-pop-anchor", alignEnd && "end")}>
      {btn}
      <div ref={pop} id={id} role="dialog" aria-label={label} className={cx("c-pop", above && "above", className)} hidden={hiddenAtStart.current}
        onKeyDown={(e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } }} {...rest}>
        {title && <span className="lbl">{title}</span>}
        {call(children)}
        {actions && <div className="acts">{call(actions)}</div>}
      </div>
    </span>
  );
}
