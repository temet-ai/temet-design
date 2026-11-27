// Line: one row of a list, a label and the value at its end. Sections, panels and lists are built from it.
import type { ReactNode } from "react";
import { cx } from "../../foundations/cx";
import "./style.css";

export function Line({ label, end, number, className }: { label: ReactNode; end?: ReactNode; number?: boolean; className?: string }) {
  return (
    <div className={cx("c-line", className)}>
      {label}
      {end !== undefined && (typeof end === "string" || typeof end === "number" ? <span className={number ? "n" : "end"}>{end}</span> : end)}
    </div>
  );
}
