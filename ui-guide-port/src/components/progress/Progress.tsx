// Progress (Progress page): a bar for work under way, the running bar when the length is unknown, the small running
// line, and the block that adds a label, a count and an action. The fill jumps to each new value: no easing.
import { useId, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Row } from "../../foundations/Layout";
import "../../foundations/css/motion.css";
import "./style.css";

export type ProgressProps = Omit<HTMLAttributes<HTMLDivElement>, "role"> & {
  /** How far the work has got: 0 to 1, or a count out of `total`. Leave it out for work of unknown length: the running bar. */
  value?: number;
  /** The whole amount, when `value` is a count. 1 when left out. */
  total?: number;
  /** The small running line beside a control: no label, no stop mark. */
  sm?: boolean;
  /** progressbar for work, meter for a level within a range such as budget used. */
  role?: "progressbar" | "meter";
  /** Names the bar by its visible label; or give `label`. */
  labelledBy?: string;
  /** The name as text when no visible label exists. */
  label?: string;
  /** What the value means in words, such as "1,240 of 2,000 sessions". */
  valueText?: string;
};

export function Progress({ value, total = 1, sm, role = "progressbar", labelledBy, label, valueText, className, ...rest }: ProgressProps) {
  const indet = value === undefined;
  const pct = indet ? 0 : Math.min(100, Math.max(0, (value / total) * 100));
  return (
    <div className={cx("c-progress", sm && "sm", indet && "indet", className)} role={role}
      aria-labelledby={labelledBy} aria-label={labelledBy ? undefined : label}
      // A running bar has no value: without aria-valuenow screen readers announce it without an amount.
      aria-valuemin={indet ? undefined : 0} aria-valuemax={indet ? undefined : total} aria-valuenow={indet ? undefined : value}
      aria-valuetext={indet ? undefined : valueText} {...rest}>
      <span className="c-progress-fill" style={indet ? undefined : { width: `${pct}%` }} />
    </div>
  );
}

export type ProgressBlockProps = {
  /** What is running, in words. */
  label: ReactNode;
  /** The count, such as "1,240 of 2,000". */
  count?: ReactNode;
  /** The longest value the count can take, such as "2,000 of 2,000": the count keeps that width so nothing beside it moves. */
  longest?: string;
  /** An action at the end of the label row, such as Cancel. */
  action?: ReactNode;
  value?: number;
  total?: number;
  valueText?: string;
  role?: ProgressProps["role"];
  /** false leaves the bar out: a count of a few steps, with `children` (the current step) under it. */
  bar?: boolean;
  className?: string;
  children?: ReactNode;
  id?: string;
};

export function ProgressBlock({ label, count, longest, action, value, total, valueText, role, bar = true, className, children, id }: ProgressBlockProps) {
  const auto = useId(), labelId = id ?? auto;
  const val = count === undefined ? null : longest ? (
    <span className="val" style={{ display: "inline-grid", justifyItems: "end" }}>
      <span aria-hidden="true" style={{ gridArea: "1 / 1", visibility: "hidden" }}>{longest}</span>
      <span style={{ gridArea: "1 / 1" }}>{count}</span>
    </span>
  ) : <span className="val">{count}</span>;
  return (
    <div className={cx("c-prog", className)}>
      <div className="c-prog-head">
        <b id={labelId}>{label}</b>
        {action ? <Row gap="s2">{val}{action}</Row> : val}
      </div>
      {bar && <Progress value={value} total={total} role={role} labelledBy={labelId} valueText={valueText} aria-label={undefined} />}
      {children}
    </div>
  );
}

