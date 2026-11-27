// Nav bar and rail (Nav bar page): the window's start region, holding the pages of the current section. The rail is
// the nav bar narrowed to its icons, each with a tooltip that names it.
import type { AnchorHTMLAttributes, HTMLAttributes } from "react";
import { cx } from "../../foundations/cx";
import { Icon, type IconName } from "../../foundations/Icon";
import { Tooltip } from "../../components/tooltip/Tooltip";
import "../../components/menu/style.css";
import "../../components/nav-item/style.css";
import "../../blocks/interaction/style.css";
import "./style.css";

export type NavBarProps = HTMLAttributes<HTMLElement> & {
  /** Names the nav for screen readers: the section ("Sessions"), so it is told apart from the top bar's "Main". */
  label: string;
};

/** The nav bar: put NavGroup and NavItem inside. It is the list itself, so it takes no Nav inside it. */
export function NavBar({ label, className, ...rest }: NavBarProps) {
  return <nav className={cx("c-navbar c-nav", className)} aria-label={label} {...rest} />;
}

export type RailItemProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & {
  icon: IconName;
  /** The item's name: its accessible name and its tooltip. */
  label: string;
  current?: boolean;
};

/** An icon-only item of the rail. */
export function RailItem({ icon, label, current, ...rest }: RailItemProps) {
  return (
    <Tooltip content={label}>
      <a aria-label={label} aria-current={current ? "page" : undefined} {...rest}><Icon name={icon} heavy={current} /></a>
    </Tooltip>
  );
}

/** A thin line between two groups of rail items. */
export function RailSeparator() {
  return <div className="c-sep" role="separator" />;
}

export type RailProps = HTMLAttributes<HTMLElement> & { label: string };

/** The icon-only rail: put RailItem and RailSeparator inside. */
export function Rail({ label, className, ...rest }: RailProps) {
  return <nav className={cx("c-rail", className)} aria-label={label} {...rest} />;
}
