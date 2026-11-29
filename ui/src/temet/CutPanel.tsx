import { useLayoutEffect, useRef, type HTMLAttributes, type ReactNode, type Ref } from "react";
import { buildUp } from "../motion/motion";

export interface CutPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** The panel's outer element. */
  ref?: Ref<HTMLDivElement>;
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
  /** Builds the panel up when it mounts: the body opens from the top, the border draws along the cut, then the rows arrive. A number starts it that many ms later, for a panel that builds up after the ones above it. */
  buildUp?: boolean | number;
  children?: ReactNode;
}

/**
 * A panel with its corners cut at top left and bottom right, the border following the cut.
 * Every panel and card in temet's apps is one: wrap a Blueprint Section or Card in it, or any
 * content with `padded`. Card and Section lose their own shadow border inside it. `here` marks the
 * one panel for the item the person is in (the shown space, the current machine) with a moving hue
 * edge; `attention` marks the one panel that asks for the person, and wins when
 * both are set. With `buildUp` it builds up when it mounts (motion.ts buildUp): its area opens from
 * the top, its border draws along the cut, then its rows arrive.
 */
export function CutPanel({ attention, here, padded, buildUp: build, className, children, ref: outer, ...rest }: CutPanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const bind = (el: HTMLDivElement | null) => {
    ref.current = el;
    if (typeof outer === "function") return outer(el);
    if (outer) outer.current = el;
  };
  useLayoutEffect(() => {
    if (build !== undefined && build !== false && ref.current) buildUp(ref.current, { lead: typeof build === "number" ? build : 0 });
  }, [build]);
  const cls = ["tm-cut", attention ? "tm-attention" : here && "tm-here", className].filter(Boolean).join(" ");
  return (
    <div ref={bind} className={cls} {...rest}>
      <div className={padded ? "tm-cut-body tm-padded" : "tm-cut-body"}>{children}</div>
    </div>
  );
}
