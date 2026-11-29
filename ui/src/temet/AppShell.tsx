import { useLayoutEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import { arrive, pane as slidePane } from "../motion/motion";
import { stay, useStayOne } from "../motion/react";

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
  /** Builds the screen up when it mounts: the left column's sections arrive one after another and the right pane slides in. The main column builds up its own panels. */
  buildUp?: boolean;
  /** The middle column: the screen's main content. */
  children?: ReactNode;
}

/** The parts of a column that arrive one after another: the elements marked `data-part`, or else
 *  the children of its first element that holds more than one. */
function parts(col: HTMLElement): Element[] {
  const marked = col.querySelectorAll("[data-part]");
  if (marked.length) return [...marked];
  let el: Element = col;
  while (el.children.length === 1) el = el.children[0];
  return [...el.children];
}

/**
 * temet-work's frame: a left column, the main column and an optional right pane, with an optional
 * bar across the top. It fills the window and each column scrolls on its own. The side columns take
 * the theme's column widths, which change with the screen width so the middle keeps its room.
 * The pane slides in from the right edge when `side` is given and out when it is taken away
 * (motion.ts pane); with a column of its own, the main column's edge follows the pane's edge, and
 * with `sideOver` it lies over the main column. Its parts arrive once it is in place. A new `side`
 * while the pane is shown changes nothing here: the pane stays and its owner changes its insides.
 */
export function AppShell({ nav, navLabel = "Navigation", side, sideLabel = "Selected item", sideOver, top, buildUp, className, children, ...rest }: AppShellProps) {
  const pane = useStayOne(side == null || side === false ? null : side, stay.pane({ column: !sideOver, parts }));
  // While the pane slides out it is still in its column, so the shell keeps its classes.
  const shown = pane != null;
  const cls = ["tm-shell", top != null && "tm-shell-top", shown && "tm-shell-side", shown && sideOver && "tm-shell-over", className].filter(Boolean).join(" ");

  const shell = useRef<HTMLDivElement>(null);
  const navEl = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!buildUp) return;
    if (navEl.current) arrive(parts(navEl.current));
    const el = shell.current?.querySelector<HTMLElement>(":scope > .tm-shell-pane");
    if (el) slidePane(el, true, { frame: sideOver ? undefined : shell.current!, parts: parts(el) });
    // Only when the screen opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div {...rest} ref={shell} className={cls}>
      {top != null && <header className="tm-shell-bar">{top}</header>}
      <nav ref={navEl} className="tm-shell-col tm-shell-nav" aria-label={navLabel}>
        {nav}
      </nav>
      <main className="tm-shell-col tm-shell-main">{children}</main>
      {pane && (
        <aside ref={pane.ref} className="tm-shell-col tm-shell-pane" aria-label={sideLabel} inert={pane.leaving || undefined}>
          {pane.item}
        </aside>
      )}
    </div>
  );
}
