// Inline message (Inline message page; also the callout) and the error summary at the top of a failed form.
// Built from the icon, the button and the link: a status colour always comes with its icon and its words.
import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Icon, type IconName } from "../../foundations/Icon";
import { Row } from "../../foundations/Layout";
import { Button } from "../button/Button";
import "../../blocks/interaction/style.css";
// The error summary's rules are written in the form pattern's stylesheet (the guide's CSS files it under form).
import "./style.css";

export type MessageKind = "info" | "success" | "warning" | "danger";
export const MESSAGE_ICON: Record<MessageKind, IconName> = { info: "info", success: "ok", warning: "warn", danger: "stop" };

export type InlineMessageProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  kind?: MessageKind;
  /** What happened, then what to do. */
  children: ReactNode;
  /** The one place to go next, at the end of the first line: a label (drawn as a link) or your own element. */
  action?: ReactNode;
  actionHref?: string;
  onAction?: () => void;
  /** Adds a close button, for a result people may want out of the way. A message about a condition that still holds has none. */
  onClose?: () => void;
  /** Announce it: the message appears after the page has loaded (role alert for danger, status for the others). */
  live?: boolean;
};

export function InlineMessage({ kind = "info", children, action, actionHref, onAction, onClose, live, className, role, ...rest }: InlineMessageProps) {
  const link = typeof action === "string"
    ? <a href={actionHref ?? "#"} onClick={onAction && ((e) => { if (!actionHref) e.preventDefault(); onAction(); })}>{action}</a>
    : action;
  const close = onClose && <Button kind="quiet" size="sm" icon="close" iconOnly onClick={onClose}>Dismiss message</Button>;
  const end = link && close ? <Row gap="s2">{link}{close}</Row> : link || close || <span />;
  return (
    <div className={cx("c-msg", kind, className)} role={role ?? (live ? (kind === "danger" ? "alert" : "status") : undefined)} {...rest}>
      <Icon name={MESSAGE_ICON[kind]} />
      <span>{children}</span>
      {end}
    </div>
  );
}

export type ErrorSummaryProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  title: ReactNode;
  /** One line per field in error, each a link to its field. */
  items: { text: ReactNode; href: string }[];
};

/** At the top of a form that failed to send. It takes focus (tabindex -1) so a script can move focus to it. */
export function ErrorSummary({ title, items, className, ...rest }: ErrorSummaryProps) {
  return (
    <div className={cx("c-errsum", className)} tabIndex={-1} {...rest}>
      <b><Icon name="stop" />{title}</b>
      <ul>{items.map((i, n) => <li key={n}><a href={i.href}>{i.text}</a></li>)}</ul>
    </div>
  );
}
