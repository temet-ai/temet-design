"use client";
// Panel (Panel and section stack page): a surface that groups the parts of one thing. Its head holds the item's name,
// its status and a close button; its sections open and close; its actions sit under a rule at the foot.
import { useId, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Text } from "../../blocks/text-styles/Text";
import { Button } from "../../components/button/Button";
import { headerKeys } from "./SectionStack";
import "../../components/section/style.css";
import "./style.css";

export type PanelProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  /** The item's name. With a title the panel is a complementary region named by it. */
  title?: ReactNode;
  /** The item's status, after the title: a StatusLabel. */
  status?: ReactNode;
  /** Adds the close button. */
  onClose?: () => void;
  /** The close button's name, which names the item: "Close details of temet-work". */
  closeLabel?: string;
  /** Small buttons for this item, under a rule at the foot. */
  actions?: ReactNode;
  /** The sections: Section parts. */
  children?: ReactNode;
};

export function Panel({ title, status, onClose, closeLabel, actions, className, children, onKeyDown, ...rest }: PanelProps) {
  const id = useId();
  const head = title !== undefined || onClose;
  return (
    <div className={cx("c-panel", className)} role={title !== undefined ? "complementary" : undefined} aria-labelledby={title !== undefined ? id : undefined}
      onKeyDown={(e) => { onKeyDown?.(e); if (!e.defaultPrevented) headerKeys(e); }} {...rest}>
      {head && (
        <div className="head">
          <Text role="subsection" as="h3" id={id}>{title}</Text>
          {status}
          {onClose && <Button kind="quiet" size="sm" icon="close" iconOnly onClick={onClose}>{closeLabel ?? (typeof title === "string" ? `Close details of ${title}` : "Close")}</Button>}
        </div>
      )}
      {children}
      {actions && <div className="acts">{actions}</div>}
    </div>
  );
}
