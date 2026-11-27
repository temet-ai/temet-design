import type { HTMLAttributes, ReactNode } from "react";

export interface PropertyItem {
  /** What the value is, such as Branch or Milestone. Shown muted in the label column. */
  label: ReactNode;
  /** The value. An array is laid out as a wrapping row, for a set of tags. */
  value: ReactNode;
  /** Sets the value in the code face, for keys, branches and folders. */
  mono?: boolean;
}

export interface PropertyListProps extends HTMLAttributes<HTMLDListElement> {
  /** The label and value pairs, in order. */
  items: PropertyItem[];
  /** narrow: a shorter label column, for short labels such as Why and Weighed inside a row. */
  labelWidth?: "normal" | "narrow";
}

/**
 * Labels and values in two columns, such as an issue's milestone, agent and round or a pull
 * request's branch and CI. Labels are muted and share one column width, so lists line up from
 * panel to panel. A value that is a list of tags wraps under itself.
 */
export function PropertyList({ items, labelWidth = "normal", className, ...rest }: PropertyListProps) {
  const cls = ["tm-props", labelWidth === "narrow" && "tm-props-narrow", className].filter(Boolean).join(" ");
  return (
    <dl {...rest} className={cls}>
      {items.map((item, i) => (
        <div className="tm-props-item" key={i}>
          <dt>{item.label}</dt>
          <dd className={[item.mono && "tm-mono", Array.isArray(item.value) && "tm-props-set"].filter(Boolean).join(" ") || undefined}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
