// Status label (Status label page): a status colour always comes with its icon and its word. Built from the icon.
import { cx } from "../../foundations/cx";
import { Icon, type IconName } from "../../foundations/Icon";
import "./style.css";

export type StatusKind = "info" | "running" | "success" | "warning" | "danger" | "neutral";
export const STATUS_ICON: Record<StatusKind, IconName> = { info: "info", running: "running", success: "ok", warning: "warn", danger: "stop", neutral: "wait" };

export function StatusLabel({ kind, children, icon, className }: { kind: StatusKind; children: string; icon?: IconName; className?: string }) {
  return (
    <span className={cx("c-status", kind === "running" ? "info" : kind, className)}>
      <Icon name={icon ?? STATUS_ICON[kind]} size="sm" />{children}
    </span>
  );
}
