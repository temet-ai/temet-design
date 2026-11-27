// Button, button group and split button (Button page). Built from the icon and the interaction states.
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Icon, type IconName } from "../../foundations/Icon";
import "../../blocks/interaction/style.css";
import "../../foundations/css/motion.css";
import "./style.css";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  kind?: "primary" | "secondary" | "quiet" | "danger";
  size?: "sm" | "lg";
  /** An icon before the label. */
  icon?: IconName;
  /** An icon after the label, such as the mark of a button that opens a menu. */
  endIcon?: IconName;
  /** Only the icon shows; the label becomes the button's name for screen readers and its tooltip. */
  iconOnly?: boolean;
  /** The action is running: a line runs along the button's foot. */
  loading?: boolean;
  /** A state drawn on purpose, for a picture of the button: hover, focus, pressed, selected or off. */
  state?: "hover" | "focus" | "pressed" | "sel" | "off";
  children?: ReactNode;
};

export function Button({ kind = "secondary", size, icon, endIcon, iconOnly, loading, state, className, children, type = "button", ...rest }: ButtonProps) {
  const name = iconOnly && typeof children === "string" ? children : undefined;
  return (
    <button type={type} className={cx("c-btn", kind, iconOnly && "icon", size, state && `is-${state}`, loading && "loading", className)}
      aria-label={name} aria-busy={loading || undefined} {...rest}>
      {icon && <Icon name={icon} size={size === "sm" ? "sm" : undefined} />}
      {!iconOnly && children}
      {endIcon && <Icon name={endIcon} size="sm" />}
    </button>
  );
}

/** Buttons of one size on one line; connected shares their edges, as a segmented control. */
export function ButtonGroup({ connected, label, role, className, children }: { connected?: boolean; label?: string; role?: string; className?: string; children: ReactNode }) {
  return <div className={cx("c-btn-group", connected && "connected", className)} role={role} aria-label={label}>{children}</div>;
}

/** The main action and a menu button of the same kind and size beside it. */
export function SplitButton({ children, menuLabel, kind = "primary", size, expanded = false, onClick, onMenu }:
  { children: ReactNode; menuLabel: string; kind?: ButtonProps["kind"]; size?: ButtonProps["size"]; expanded?: boolean; onClick?: () => void; onMenu?: () => void }) {
  return (
    <div className="c-split-btn">
      <Button kind={kind} size={size} onClick={onClick}>{children}</Button>
      <Button kind={kind} size={size} icon="more" iconOnly aria-haspopup="menu" aria-expanded={expanded} onClick={onMenu}>{menuLabel}</Button>
    </div>
  );
}
