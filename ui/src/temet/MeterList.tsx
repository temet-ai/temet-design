import type { HTMLAttributes, ReactNode } from "react";
import { Heading, type HeadingProps } from "./Heading";
import { Meter } from "./Meter";

export interface MeterListItem {
  /** A stable id for the row. Needed when two rows can have the same position over time. */
  id?: string;
  /** What is measured, such as a machine's name or an account's limit window. */
  label: ReactNode;
  /** How full it is, from 0 to 1. */
  value: number;
  /** The figure at the right, such as "3 / 4 slots" or "62%". */
  reading: ReactNode;
  /** Muted text after the reading, such as "resets 14:20". */
  note?: ReactNode;
  /** The bar's accessible name. Defaults to the label when the label is text. */
  barLabel?: string;
}

export interface MeterListProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** The heading over the meters, such as Machines or Limits. */
  title: ReactNode;
  /** Muted text at the right end of the heading line, such as a count. */
  note?: ReactNode;
  /** The heading element's level, to fit the page's outline. */
  level?: HeadingProps["level"];
  /** The meters, in order. */
  meters: MeterListItem[];
}

/**
 * A titled group of meters, such as every machine's build slots or every account's limits, on a
 * page of its own; not in the left column, which holds SideNav alone. Use one list per kind of thing measured, so the heading says what the figures are.
 */
export function MeterList({ title, note, level, meters, ...rest }: MeterListProps) {
  return (
    <section {...rest}>
      <Heading className="tm-list-title" level={level} note={note}>
        {title}
      </Heading>
      {meters.map(({ id, ...meter }, i) => (
        <Meter key={id ?? i} {...meter} />
      ))}
    </section>
  );
}
