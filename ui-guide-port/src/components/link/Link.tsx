// Link (Link page): a plain a with the accent line under its text. Built from the text styles and the icon.
import type { AnchorHTMLAttributes, CSSProperties } from "react";
import { cx } from "../../foundations/cx";
import { Icon } from "../../foundations/Icon";

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Goes to another site: the external icon follows the text, it opens in a new tab and `rel` is set. */
  external?: boolean;
  /** A link on a line of its own, at the label weight. */
  standalone?: boolean;
};

const standalone: CSSProperties = { fontWeight: "var(--weight-label)" };
const extIcon: CSSProperties = { marginInlineStart: "var(--s2)", verticalAlign: "text-bottom" };

export function Link({ external, standalone: alone, className, style, children, rel, target, ...rest }: LinkProps) {
  return (
    <a className={cx(alone && "x-sa", external && "x-ext", className)} style={alone ? { ...standalone, ...style } : style}
      target={external ? "_blank" : target} rel={external ? [rel, "noopener", "noreferrer"].filter(Boolean).join(" ") : rel} {...rest}>
      {children}
      {external && <><Icon name="ext" style={extIcon} /><span className="vh"> (opens in a new tab)</span></>}
    </a>
  );
}
