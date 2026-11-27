import type { HTMLAttributes, ReactNode } from "react";
import { ProgressBar } from "@blueprintjs/core";

export interface MeterProps extends HTMLAttributes<HTMLDivElement> {
  /** What is measured, such as a machine's name or an account's limit window. */
  label: ReactNode;
  /** How full it is, from 0 to 1. */
  value: number;
  /** The figure at the right, such as "3 / 4 slots" or "62%". */
  reading: ReactNode;
  /** Muted text after the reading, such as "resets 14:00". */
  note?: ReactNode;
  /** The bar's accessible name. Defaults to the label when the label is text. */
  barLabel?: string;
}

/**
 * A labelled figure over a bar, for how much of something is in use: a machine's build slots, an
 * account's limit. The figure always states the amount in words or numbers, so the bar never
 * carries meaning by colour or length alone. Figures use even-width digits, so a reading that goes
 * from 99 to 100 does not move the text beside it.
 */
export function Meter({ label, value, reading, note, barLabel, className, ...rest }: MeterProps) {
  const name = barLabel ?? (typeof label === "string" ? label : undefined);
  return (
    <div {...rest} className={["tm-meter", className].filter(Boolean).join(" ")}>
      <div className="tm-meter-head">
        <span className="tm-meter-label">{label}</span>
        <span className="tm-meter-reading">
          {reading}
          {note != null && <span className="tm-meter-note"> · {note}</span>}
        </span>
      </div>
      <ProgressBar intent="primary" value={Math.min(1, Math.max(0, value))} stripes={false} animate={false} aria-label={name} />
    </div>
  );
}
