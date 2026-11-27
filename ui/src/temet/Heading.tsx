import type { HTMLAttributes, ReactNode } from "react";

export type HeadingSize = "page" | "pane" | "section";

export interface HeadingProps extends Omit<HTMLAttributes<HTMLHeadingElement>, "title"> {
  /** page: the one title of a screen, such as the project name. pane: the title of a side pane, such as the selected issue. section: a group of rows, such as Machines or Needs you. */
  size?: HeadingSize;
  /** The heading element, to fit the page's outline. It does not change the look. Defaults to 1 for page and 2 otherwise. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Muted text at the right end of the line, such as "3, costliest to undo first" or a count. */
  note?: ReactNode;
  children?: ReactNode;
}

/**
 * A heading at one of three sizes from the theme's type scale: page, pane and section. A heading is
 * never smaller than the text under it and never loud: one page title per screen, a pane title over
 * a side pane, section titles over rows. `note` puts muted text at the right end of the line.
 */
export function Heading({ size = "section", level, note, className, children, ...rest }: HeadingProps) {
  const Tag = `h${level ?? (size === "page" ? 1 : 2)}` as "h1";
  const cls = ["tm-heading", `tm-heading-${size}`, className].filter(Boolean).join(" ");
  return (
    <Tag {...rest} className={cls}>
      <span className="tm-heading-text">{children}</span>
      {note != null && <small className="tm-heading-note">{note}</small>}
    </Tag>
  );
}
