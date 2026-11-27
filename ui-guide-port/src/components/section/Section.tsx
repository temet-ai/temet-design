"use client";
// Section: a header that opens and closes its body (Panel and section stack page). Built from lines, the interaction
// states and the section movement in motion.ts, so it opens the way every section in the system does.
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { section as move } from "../../foundations/motion";
import "../../blocks/interaction/style.css";
import "./style.css";

export type SectionProps = {
  title: ReactNode;
  /** The number after the title. */
  count?: ReactNode;
  /** A summary at the end of the header, shown whether it is open or closed. */
  end?: ReactNode;
  defaultOpen?: boolean;
  /** Controlled: pass open and onOpenChange together. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: ReactNode;
};

export function Section({ title, count, end, defaultOpen = false, open: controlled, onOpenChange, children }: SectionProps) {
  const [own, setOwn] = useState(defaultOpen);
  const open = controlled ?? own;
  const ref = useRef<HTMLDivElement>(null), first = useRef(true), id = useId();
  // The body's height is set once, for the first render; after that only the motion changes it. If React set it on
  // every render, the height would be gone before the motion read where to start from.
  const initial = useRef(open ? undefined : { height: "0px" });
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return; }
    if (ref.current) move(ref.current, open);
  }, [open]);
  const toggle = () => { const next = !open; if (controlled === undefined) setOwn(next); onOpenChange?.(next); };
  return (
    <div className="c-sec" data-open={open ? "" : undefined} ref={ref}>
      <button type="button" className="c-sec-head" aria-expanded={open} aria-controls={id} onClick={toggle}>
        {title}
        {count !== undefined && <span className="cnt">{count}</span>}
        {end !== undefined && <span className="end">{end}</span>}
      </button>
      <div className="c-sec-body" id={id} style={initial.current}>
        <div>{children}</div>
      </div>
    </div>
  );
}
