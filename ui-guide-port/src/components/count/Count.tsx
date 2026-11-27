// Count (Count badge): a small number beside a label, such as the number of items being dragged.
import type { HTMLAttributes } from "react";
import { cx } from "../../foundations/cx";
import "./style.css";

export type CountProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & { n: number | string };

export function Count({ n, className, ...rest }: CountProps) {
  return <span className={cx("c-count", className)} {...rest}>{n}</span>;
}
