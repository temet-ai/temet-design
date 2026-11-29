import type { HTMLAttributes, ReactNode } from "react";

export interface StatusBarProps extends HTMLAttributes<HTMLElement> {
  /** What goes at the left, in order, such as the daemon's HoldControl `inline` and how many agents run. */
  start?: ReactNode;
  /** What goes at the right, in order. */
  end?: ReactNode;
}

/**
 * A bar across the bottom of the window, as Herdr's status bar is, for what holds for the whole
 * window rather than for one project: the daemon's state and its hold, and how many agents run.
 * One line in the small size; items at the left and at the right. Put it in AppShell's `status`.
 */
export function StatusBar({ start, end, className, ...rest }: StatusBarProps) {
  return (
    <footer {...rest} className={["tm-statusbar", className].filter(Boolean).join(" ")}>
      <div className="tm-statusbar-side">{start}</div>
      <div className="tm-statusbar-side">{end}</div>
    </footer>
  );
}
