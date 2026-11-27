"use client";
// Top bar (Top bar page): the bar across the top of every screen. The brand, the main sections, then the end group
// of help, account and search. Sticky keeps it at the top while the page scrolls; once the page has scrolled, a soft
// shadow shows under it.
import { useEffect, useState, type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Button } from "../../components/button/Button";
import { Tooltip } from "../../components/tooltip/Tooltip";
import { Search, type SearchProps } from "../../components/text-field/TextField";
import { Brand } from "../images/Images";
import "../../blocks/interaction/style.css";
import "./style.css";

export type TopLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** The section the page is in. */
  current?: boolean;
  /** A state drawn on purpose, for a picture of the link. */
  state?: "hover";
};

/** One main section. */
export function TopLink({ current, state, className, ...rest }: TopLinkProps) {
  return <a className={cx(state && `is-${state}`, className) || undefined} aria-current={current ? "page" : undefined} {...rest} />;
}

/** The links to the 2 to 5 main sections. */
export function TopLinks({ label = "Main", className, ...rest }: HTMLAttributes<HTMLElement> & { label?: string }) {
  return <nav className={cx("c-top-links", className)} aria-label={label} {...rest} />;
}

/** What sits at the end of the bar: search, help and the account. */
export function TopEnd({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("c-top-end", className)} {...rest} />;
}

/** A quiet icon button of the end group, with its name in a tooltip. */
export function TopButton({ icon, children, ...rest }: Omit<React.ComponentProps<typeof Button>, "kind" | "iconOnly" | "icon" | "children"> & { icon: React.ComponentProps<typeof Button>["icon"]; children: string }) {
  return <Tooltip content={children}><Button kind="quiet" icon={icon} iconOnly {...rest}>{children}</Button></Tooltip>;
}

export type TopBarProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  /** The product name beside the mark. */
  name?: string;
  /** The start page the brand links to. */
  homeHref?: string;
  /** The main sections: label, address and whether it is the current one. */
  links?: { label: string; href?: string; current?: boolean }[];
  /** Replaces the brand. */
  brand?: ReactNode;
  /** Something between the links and the end group. */
  mid?: ReactNode;
  /** Props of the search field; leave out for a bar without search. */
  search?: SearchProps | false;
  /** Replaces the end group's buttons (default: help and account); pass null for none. */
  end?: ReactNode;
  /** Stays at the top while the page scrolls. */
  sticky?: boolean;
  /** Draws the scrolled shadow. Left out, a sticky bar sets it itself once the page has scrolled. */
  scrolled?: boolean;
  onLinkClick?: (label: string) => void;
};

export function TopBar({ name = "mike", homeHref = "#", links = [], brand, mid, search = false, end, sticky, scrolled, onLinkClick, className, ...rest }: TopBarProps) {
  const [auto, setAuto] = useState(false);
  useEffect(() => {
    if (!sticky || scrolled !== undefined) return;
    const on = () => setAuto(window.scrollY > 0);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [sticky, scrolled]);
  const shadow = scrolled ?? auto;
  return (
    <header className={cx("c-top", sticky && "sticky", sticky && shadow && "scrolled", !sticky && scrolled && "scrolled", className)} {...rest}>
      {brand ?? <Brand name={name} href={homeHref} label={`${name}, start page`} />}
      {links.length > 0 && (
        <TopLinks>
          {links.map((l) => <TopLink key={l.label} href={l.href ?? "#"} current={l.current} onClick={onLinkClick ? () => onLinkClick(l.label) : undefined}>{l.label}</TopLink>)}
        </TopLinks>
      )}
      {mid}
      <TopEnd>
        {search && <Search size="sm" {...search} />}
        {end === undefined ? <><TopButton icon="help">Help</TopButton><TopButton icon="user">Account</TopButton></> : end}
      </TopEnd>
    </header>
  );
}
