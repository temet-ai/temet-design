"use client";
// Navigation item, group label and the nav list they make (Navigation item page). A collapsible group opens and
// closes through motion.grow, its items arriving one after another.
import { useId, useLayoutEffect, useRef, useState, type AnchorHTMLAttributes, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Icon, type IconName } from "../../foundations/Icon";
import { grow } from "../../foundations/motion";
import "../../blocks/interaction/style.css";
import "./style.css";

/** The nav list: groups and items on a column. */
export function Nav({ label, className, children, ...rest }: HTMLAttributes<HTMLElement> & { label?: string }) {
  return <nav className={cx("c-nav", className)} aria-label={label} {...rest}>{children}</nav>;
}

export type NavItemProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  icon?: IconName;
  /** A number people act on, such as running sessions. Leave it out when there is nothing to count. */
  count?: ReactNode;
  /** The page on screen: exactly one item. */
  current?: boolean;
  /** A state drawn on purpose, for a picture of the item. */
  state?: "hover" | "focus" | "pressed" | "off";
};

export function NavItem({ icon, count, current, state, className, children, ...rest }: NavItemProps) {
  const off = state === "off";
  return (
    <a className={cx(state && `is-${state}`, className) || undefined} aria-current={current ? "page" : undefined} aria-disabled={off || undefined} {...rest}>
      {icon && <Icon name={icon} />}
      {children}
      {count !== undefined && count !== "" && <span className="cnt">{count}</span>}
    </a>
  );
}

export type NavGroupProps = {
  /** The group's label. */
  label: ReactNode;
  /** Makes the label a button that opens and closes the group, whose items follow it. */
  collapsible?: boolean;
  defaultOpen?: boolean;
  /** Controlled: pass open and onOpenChange together. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The items of a collapsible group; a plain group's items are the siblings that follow it. */
  children?: ReactNode;
};

export function NavGroup({ label, collapsible, defaultOpen = true, open: controlled, onOpenChange, children }: NavGroupProps) {
  const [own, setOwn] = useState(defaultOpen), open = controlled ?? own;
  const id = useId(), body = useRef<HTMLDivElement>(null), first = useRef(true);
  // Fixed at the first render, so React never writes over the height that motion.grow sets.
  const style = useRef<CSSProperties>({ overflow: "hidden", ...(open ? {} : { height: "0px" }) }).current;
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return; }
    if (body.current) grow(body.current, open, { rows: open ? [...body.current.querySelectorAll("a")] : [] });
  }, [open]);
  if (!collapsible) return <><div className="c-nav-group">{label}</div>{children}</>;
  const toggle = () => { const next = !open; if (controlled === undefined) setOwn(next); onOpenChange?.(next); };
  return (
    <>
      <button type="button" className="c-nav-group" aria-expanded={open} aria-controls={id} onClick={toggle}>{label}</button>
      <div className="c-nav-items" id={id} ref={body} inert={!open} style={style}>{children}</div>
    </>
  );
}
