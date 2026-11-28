import type { HTMLAttributes, ReactNode } from "react";

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** The left column: projects, groups and their agents, machines and limits. */
  nav: ReactNode;
  /** The left column's accessible name. */
  navLabel?: string;
  /** The right column: the selected item, such as an issue. Leave it out for a screen with no selection. */
  side?: ReactNode;
  /** The right column's accessible name. */
  sideLabel?: string;
  /** Lays the right pane over the right of the main column instead of giving it a column, for a main column that needs its full width, such as a StageBoard. */
  sideOver?: boolean;
  /** A bar across the top of all three columns. */
  top?: ReactNode;
  /** The middle column: the screen's main content. */
  children?: ReactNode;
}

/**
 * temet-work's frame: a left column, the main column and an optional right pane, with an optional
 * bar across the top. It fills the window and each column scrolls on its own. The side columns take
 * the theme's column widths, which change with the screen width so the middle keeps its room.
 */
export function AppShell({ nav, navLabel = "Navigation", side, sideLabel = "Selected item", sideOver, top, className, children, ...rest }: AppShellProps) {
  const cls = ["tm-shell", top != null && "tm-shell-top", side != null && "tm-shell-side", side != null && sideOver && "tm-shell-over", className].filter(Boolean).join(" ");
  return (
    <div {...rest} className={cls}>
      {top != null && <header className="tm-shell-bar">{top}</header>}
      <nav className="tm-shell-col tm-shell-nav" aria-label={navLabel}>
        {nav}
      </nav>
      <main className="tm-shell-col tm-shell-main">{children}</main>
      {side != null && (
        <aside className="tm-shell-col tm-shell-pane" aria-label={sideLabel}>
          {side}
        </aside>
      )}
    </div>
  );
}
