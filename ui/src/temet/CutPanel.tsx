import { useLayoutEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import { buildUp } from "../motion/motion";

export interface CutPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Draws the border in the attention colour, for the one panel on screen that asks for the person. Wins over `here`: a panel with both has the attention border and no hue edge. */
  attention?: boolean;
  /**
   * Marks the panel as the item the person is in, such as the shown space or the current machine:
   * a slowly moving hue edge in place of the border, still under reduced motion. Set it on exactly
   * one panel on screen. Panels only: a row in a list, such as the open project in SideNav, takes
   * the selected wash. Never for hover, for the selected item in a list of choices, or for a
   * status; `attention` wins when both are set.
   */
  here?: boolean;
  /** Pads the body. Leave it off when the child is a Section or Card, which pads itself. */
  padded?: boolean;
  /** Builds the panel up when it mounts: the body opens from the top, the border draws along the cut, then the rows arrive. */
  buildUp?: boolean;
  children?: ReactNode;
}

/**
 * A panel with its corners cut at top left and bottom right, the border following the cut.
 * Every panel and card in temet's apps is one: wrap a Blueprint Section or Card in it, or any
 * content with `padded`. Card and Section lose their own shadow border inside it. `here` marks the
 * one panel for the item the person is in (the shown space, the current machine) with a moving hue
 * edge; `attention` marks the one panel that asks for the person, and wins when
 * both are set.
 */
export function CutPanel({ attention, here, padded, buildUp: build, className, children, ...rest }: CutPanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (build && ref.current) buildUp(ref.current);
  }, [build]);
  const cls = ["tm-cut", attention ? "tm-attention" : here && "tm-here", className].filter(Boolean).join(" ");
  return (
    <div ref={ref} className={cls} {...rest}>
      <div className={padded ? "tm-cut-body tm-padded" : "tm-cut-body"}>{children}</div>
    </div>
  );
}
