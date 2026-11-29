import type { HTMLAttributes, ReactNode, Ref } from "react";

export interface ListRowProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** The row's element, for a part that moves it. */
  ref?: Ref<HTMLDivElement>;
  /** The row's main text: an agent's role, a check's done-when, a decision taken. */
  title: ReactNode;
  /** Sets the title in the heading weight, for a row whose title names the thing, such as a role or a check. */
  strong?: boolean;
  /** Muted small text. In a compact row it sits beside the title and is cut with an ellipsis; otherwise it is a line of its own under the title. */
  meta?: ReactNode;
  /** Puts the meta line above the title, for who and when before what, as on a decision. */
  metaFirst?: boolean;
  /** What sits at the right end: a StatusTag, a count or one action. It never shrinks. */
  end?: ReactNode;
  /** One line at the side column's row height, for agents and other lists in a side column. */
  compact?: boolean;
  /** Pads the sides to line up with a padded panel's content. */
  inset?: boolean;
  /** More content under the title and meta, such as a decision's reasons. */
  children?: ReactNode;
}

/**
 * One row of a list, with a quiet rule above it: an agent under its group, a check in a plan, a
 * decision, a review point, a decision that needs the person. The title says what the row is,
 * `meta` adds muted detail, `end` holds its status or its one action. Rows are separated by the
 * rule alone, never by a fill or a coloured edge.
 */
export function ListRow({ title, strong, meta, metaFirst, end, compact, inset, className, children, ref, ...rest }: ListRowProps) {
  const cls = ["tm-row", compact && "tm-row-compact", inset && "tm-row-inset", className].filter(Boolean).join(" ");
  const metaEl = meta != null && <div className="tm-row-meta">{meta}</div>;
  return (
    <div {...rest} ref={ref} className={cls}>
      <div className="tm-row-main">
        {metaFirst && metaEl}
        <div className={strong ? "tm-row-title tm-row-strong" : "tm-row-title"}>{title}</div>
        {!metaFirst && metaEl}
        {children != null && <div className="tm-row-body">{children}</div>}
      </div>
      {end != null && <div className="tm-row-end">{end}</div>}
    </div>
  );
}
