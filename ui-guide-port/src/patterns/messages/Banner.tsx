// Banner (Toast, banner and callout page): a message across the top of the page about the whole app. One at a time,
// under the top bar; it goes when the state it reports ends. Built from the icon and the link.
import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Icon } from "../../foundations/Icon";
import { Link } from "../../components/link/Link";
import { MESSAGE_ICON } from "../../components/inline-message/InlineMessage";
import "../../blocks/interaction/style.css";
import "./style.css";

export type BannerProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  kind?: "info" | "warning" | "danger";
  children: ReactNode;
  /** The one thing to do: a label (drawn as a link) or your own element. */
  action?: ReactNode;
  actionHref?: string;
  onAction?: () => void;
};

export function Banner({ kind = "info", children, action, actionHref, onAction, className, ...rest }: BannerProps) {
  const link = typeof action === "string"
    ? <Link href={actionHref ?? "#"} onClick={(e) => { if (!actionHref) e.preventDefault(); onAction?.(); }}>{action}</Link>
    : action;
  return (
    <div className={cx("c-banner", kind !== "info" && kind, className)} role="status" {...rest}>
      <Icon name={MESSAGE_ICON[kind]} />
      <span>{children}</span>
      {link}
    </div>
  );
}
