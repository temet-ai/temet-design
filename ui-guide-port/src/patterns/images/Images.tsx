// Images and logos (Images and logos page): the product mark, the brand (mark and name) and a picture cropped to the
// system's cut frame.
import type { AnchorHTMLAttributes, HTMLAttributes, ImgHTMLAttributes } from "react";
import { cx } from "../../foundations/cx";
import "./style.css";

export type MarkProps = HTMLAttributes<HTMLSpanElement> & {
  /** The mark in the light colour, for the ink surface. */
  onInk?: boolean;
};

/** The product's square mark. */
export function Mark({ onInk, className, ...rest }: MarkProps) {
  return <span className={cx("c-mark", onInk && "on-ink", className)} aria-hidden="true" {...rest} />;
}

export type BrandProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & {
  /** The product name. */
  name?: string;
  /** Makes the brand a link to the start page. The mark and name then share one link named by `label`. */
  href?: string;
  /** The link's name for screen readers ("mike, start page"). */
  label?: string;
  onInk?: boolean;
};

/** The mark and the product name on one top line; a link to the start page when `href` is given. */
export function Brand({ name = "mike", href, label, onInk, className, ...rest }: BrandProps) {
  const c = cx("c-brand", onInk && "on-ink", className);
  if (href === undefined) return <span className={c}><Mark />{name}</span>;
  return <a className={c} href={href} aria-label={label} {...rest}><Mark />{name}</a>;
}

export type ImgProps = ImgHTMLAttributes<HTMLImageElement> & {
  /** The smaller cut, for pictures beside text. */
  size?: "sm";
  /** Required: describe the picture, or pass "" when it only decorates. */
  alt: string;
};

/** A picture cropped to the cut frame: top-left and bottom-right corners cut. */
export function Img({ size, className, alt, ...rest }: ImgProps) {
  return <img className={cx("c-img", size, className)} alt={alt} {...rest} />;
}
