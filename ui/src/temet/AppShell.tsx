import { useLayoutEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { arrive, pane as slidePane } from "../motion/motion";
import { stay, useStayOne } from "../motion/react";

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** The left column: a SideNav, and nothing else. */
  nav: ReactNode;
  /** The left column's accessible name. */
  navLabel?: string;
  /** The left column's width in px, as the person dragged it. Without it the column takes the theme's `--tm-col-left`. */
  navWidth?: number;
  /** The left column is the rail, `--tm-col-rail` wide; give the SideNav `collapsed` too. */
  navCollapsed?: boolean;
  /**
   * Called with the width as the person drags the left column's edge or moves it with the arrow
   * keys, kept between `--tm-col-left-min` and `--tm-col-left-max`. Without it the edge does not move.
   */
  onNavWidthChange?: (width: number) => void;
  /** Called with true when the edge is dragged under the narrowest width, and with false when the rail is dragged out past it. */
  onNavCollapsedChange?: (collapsed: boolean) => void;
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
  /** A bar across the bottom of all three columns: a StatusBar. */
  status?: ReactNode;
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

/** A token's px value, read where the shell is drawn. */
const px = (el: Element, token: string) => parseFloat(getComputedStyle(el).getPropertyValue(token)) || 0;

/** How far one arrow key press moves the left column's edge. */
const STEP = 16;

/**
 * temet-work's frame: a left column, the main column and an optional right pane, with optional
 * bars across the top and the bottom. It fills the window and each column scrolls on its own. The right column takes
 * the theme's widths, which change with the screen width so the middle keeps its room.
 * The pane slides in from the right edge when `side` is given and out when it is taken away
 * (motion.ts pane); with a column of its own, the main column's edge follows the pane's edge, and
 * with `sideOver` it lies over the main column. Its parts arrive once it is in place. A new `side`
 * while the pane is shown changes nothing here: the pane stays and its owner changes its insides.
 *
 * The left column takes `--tm-col-left` until the person sizes it: with `onNavWidthChange` its right
 * edge is a handle that drags (or moves with the arrow keys) between `--tm-col-left-min` and
 * `--tm-col-left-max`. Dragged under the narrowest width it folds to the rail, and the rail dragged
 * out unfolds; the app holds both and passes them back as `navWidth` and `navCollapsed`.
 */
export function AppShell({
  nav,
  navLabel = "Projects",
  navWidth,
  navCollapsed,
  onNavWidthChange,
  onNavCollapsedChange,
  side,
  sideLabel = "Selected item",
  sideOver,
  top,
  status,
  buildUp,
  className,
  style,
  children,
  ...rest
}: AppShellProps) {
  const pane = useStayOne(side == null || side === false ? null : side, stay.pane({ column: !sideOver, parts }));
  // While the pane slides out it is still in its column, so the shell keeps its classes.
  const shown = pane != null;
  const cls = ["tm-shell", top != null && "tm-shell-top", status != null && "tm-shell-status", shown && "tm-shell-side", shown && sideOver && "tm-shell-over", className].filter(Boolean).join(" ");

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

  const drag = useRef<{ x: number; width: number } | null>(null);
  // The edge's range, read from the theme's tokens once the shell is drawn.
  const [range, setRange] = useState<{ min: number; max: number; now: number }>();
  useLayoutEffect(() => {
    const el = shell.current;
    const column = el?.querySelector(":scope > .tm-shell-nav");
    if (el) setRange({ min: px(el, "--tm-col-left-min"), max: px(el, "--tm-col-left-max"), now: Math.round(column?.getBoundingClientRect().width ?? 0) });
  }, []);
  const width = navCollapsed ? "var(--tm-col-rail)" : navWidth != null ? `${navWidth}px` : undefined;
  const vars = (width ? { ...style, "--tm-col-left": width } : style) as CSSProperties | undefined;

  const limits = () => {
    const el = shell.current;
    return el ? { min: px(el, "--tm-col-left-min"), max: px(el, "--tm-col-left-max"), rail: px(el, "--tm-col-rail") } : null;
  };
  // The point between the rail and the narrowest column: the edge folds or unfolds as it crosses it.
  const place = (wanted: number) => {
    const l = limits();
    if (!l) return;
    const fold = wanted < (l.rail + l.min) / 2;
    if (fold !== !!navCollapsed) onNavCollapsedChange?.(fold);
    if (!fold) onNavWidthChange?.(Math.min(l.max, Math.max(l.min, Math.round(wanted))));
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    const column = e.currentTarget.parentElement?.querySelector(".tm-shell-nav");
    if (!column) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, width: column.getBoundingClientRect().width };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current) place(drag.current.width + e.clientX - drag.current.x);
  };
  const up = () => {
    drag.current = null;
  };
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    const l = limits();
    if (!l || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
    e.preventDefault();
    const now = navCollapsed ? l.rail : navWidth ?? px(shell.current!, "--tm-col-left");
    // From the rail one step out opens the column at its narrowest; from the narrowest one step in folds it.
    if (navCollapsed) {
      if (e.key === "ArrowRight") place(l.min);
    } else if (e.key === "ArrowLeft" && now - STEP < l.min) place(l.rail);
    else place(now + (e.key === "ArrowRight" ? STEP : -STEP));
  };

  return (
    <div {...rest} ref={shell} className={cls} style={vars}>
      {top != null && <header className="tm-shell-bar">{top}</header>}
      <nav ref={navEl} className="tm-shell-col tm-shell-nav" aria-label={navLabel}>
        {nav}
      </nav>
      {(onNavWidthChange || onNavCollapsedChange) && (
        <div
          className="tm-shell-edge"
          role="separator"
          aria-orientation="vertical"
          aria-label={`Resize ${navLabel}`}
          aria-valuemin={range?.min}
          aria-valuemax={range?.max}
          aria-valuenow={navCollapsed ? range?.min : navWidth ?? range?.now}
          aria-valuetext={navCollapsed ? "Folded to the rail" : undefined}
          tabIndex={0}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onKeyDown={key}
        />
      )}
      <main className="tm-shell-col tm-shell-main">{children}</main>
      {pane && (
        <aside ref={pane.ref} className="tm-shell-col tm-shell-pane" aria-label={sideLabel} inert={pane.leaving || undefined}>
          {pane.item}
        </aside>
      )}
      {status}
    </div>
  );
}
