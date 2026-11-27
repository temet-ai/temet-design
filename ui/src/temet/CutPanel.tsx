import { useLayoutEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import { buildUp } from "../motion/motion";

export interface CutPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Draws the border in the attention colour, for the one panel on screen that asks for the person. */
  attention?: boolean;
  /** Pads the body. Leave it off when the child is a Section or Card, which pads itself. */
  padded?: boolean;
  /** Builds the panel up when it mounts: the body opens from the top, the border draws along the cut, then the rows arrive. */
  buildUp?: boolean;
  children?: ReactNode;
}

/**
 * A panel with its corners cut at top left and bottom right, the border following the cut.
 * Every panel and card in temet's apps is one: wrap a Blueprint Section or Card in it, or any
 * content with `padded`. Card and Section lose their own shadow border inside it.
 */
export function CutPanel({ attention, padded, buildUp: build, className, children, ...rest }: CutPanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (build && ref.current) buildUp(ref.current);
  }, [build]);
  const cls = ["tm-cut", attention && "tm-attention", className].filter(Boolean).join(" ");
  return (
    <div ref={ref} className={cls} {...rest}>
      <div className={padded ? "tm-cut-body tm-padded" : "tm-cut-body"}>{children}</div>
    </div>
  );
}
