// Layout items: the only things that set the space between other items (Layout page). Each takes its gap from a
// spacing token, never a typed size.
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import "./css/layout.css";
import { cx } from "./cx";

type Space = "s1" | "s2" | "s3" | "s4" | "s5" | "s6" | "s7" | "s8";
type Box = HTMLAttributes<HTMLDivElement> & { gap?: Space; children?: ReactNode };
const vars = (gap?: Space, more: Record<string, string | number | undefined> = {}) =>
  ({ ...(gap ? { "--gap": `var(--${gap})` } : {}), ...Object.fromEntries(Object.entries(more).filter(([, v]) => v !== undefined)) }) as CSSProperties;


/** Items one above another. */
export const Stack = ({ gap, className, style, ...rest }: Box) => <div className={cx("c-stack", className)} style={{ ...vars(gap), ...style }} {...rest} />;
/** Items side by side, wrapping when the row is full. */
export const Row = ({ gap, className, style, ...rest }: Box) => <div className={cx("c-row", className)} style={{ ...vars(gap), ...style }} {...rest} />;
/** Equal columns; fill makes as many as fit at the minimum column width. */
export const Grid = ({ gap, cols, fill, className, style, ...rest }: Box & { cols?: number; fill?: boolean }) =>
  <div className={cx("c-grid", fill && "fill", className)} style={{ ...vars(gap, { "--cols": cols }), ...style }} {...rest} />;
/** The main area and a side pane, with a handle between them; apart puts them on two separate surfaces. */
export const Split = ({ main, side, handle = true, apart, className, ...rest }: Omit<Box, "children"> & { main: ReactNode; side: ReactNode; handle?: boolean; apart?: boolean }) => (
  <div className={cx("c-split", apart && "apart", className)} {...rest}>
    {main}
    {handle && !apart && <div className="c-handle" role="separator" aria-orientation="vertical" tabIndex={0} aria-label="Resize the side pane" />}
    {side}
  </div>
);

