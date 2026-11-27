// Avatar (Avatar page): a person's initials on a small square with cut corners.
import type { HTMLAttributes } from "react";
import { cx } from "../../foundations/cx";
import "./style.css";

export type AvatarProps = HTMLAttributes<HTMLSpanElement> & {
  /** One to three letters. */
  initials: string;
  /** The person's name, when the initials stand alone: screen readers read it instead of the letters. */
  name?: string;
};

export function Avatar({ initials, name, className, ...rest }: AvatarProps) {
  return <span className={cx("c-avatar", className)} role={name ? "img" : undefined} aria-label={name} {...rest}>{initials}</span>;
}
