// An icon from the one angular set, drawn inline so it needs no sprite on the page. It takes the colour of its text.
import type { SVGProps } from "react";
import { ICON_SHAPES, type IconName } from "./icon-shapes";
import "./css/icons.css";

export type { IconName };
export type IconProps = Omit<SVGProps<SVGSVGElement>, "name"> & {
  name: IconName;
  /** sm beside captions and in a status label, lg in the top bar; the default sits beside body text. */
  size?: "sm" | "lg";
  /** Points along the line of reading, so it mirrors in right-to-left text. */
  dir?: boolean;
  /** The heavy line marks the current or selected item. */
  heavy?: boolean;
  /** An effect, each for one reason only: see the Icons page. */
  effect?: "appear" | "disappear" | "draw" | "bounce" | "wiggle" | "stepping" | "pulse" | "breathe" | "spin" | "scaled";
};

export function Icon({ name, size, dir, heavy, effect, className, ...rest }: IconProps) {
  const s = ICON_SHAPES[name];
  const cls = ["ic", size, dir && "dir", heavy && "heavy", effect, className].filter(Boolean).join(" ");
  return <svg className={cls} viewBox={s.viewBox} aria-hidden="true" {...rest} dangerouslySetInnerHTML={{ __html: s.body }} />;
}
