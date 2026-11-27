// Surface: the one source of background, border, cut, level and padding (Surface page). Everything that sits on a
// surface (card, panel, menu, dialog) is built from this.
import type { ElementType, HTMLAttributes } from "react";
import { cx } from "../../foundations/cx";
import "./style.css";

export type SurfaceProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  /** sunken sits below the page, inverse is dark ink. */
  tone?: "sunken" | "inverse";
  /** Its elevation level: card, raised (menus, popovers) or overlay (dialogs). Flat when left out. */
  level?: "card" | "raised" | "overlay";
  /** A material the content behind shows through, blurred, instead of a solid surface. */
  material?: "ultrathin" | "thin" | "regular" | "thick" | "clear";
};

export function Surface({ as: Tag = "div", tone, level, material, className, ...rest }: SurfaceProps) {
  const base = material ? cx("c-material", material !== "regular" && material) : "c-surface";
  return <Tag className={cx(base, tone, level, className)} {...rest} />;
}
