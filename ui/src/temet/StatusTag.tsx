import type { ReactNode } from "react";
import { Tag as BpTag, type TagProps as BpTagProps } from "@blueprintjs/core";
import { STATUS, type StatusName } from "./status";

export interface StatusTagProps
  extends Omit<
    BpTagProps,
    | "icon" | "intent" | "round" | "minimal" | "children" | "size" | "large"
    | "onRemove" | "interactive" | "onClick" | "endIcon" | "rightIcon" | "multiline" | "fill" | "active" | "htmlTitle"
  > {
  /** Which status to show. Its icon, word and colour come from STATUS. */
  status: StatusName;
  /** Text in place of the status word, such as "CI passed in 3 m 12 s". The icon and colour stay. */
  children?: ReactNode;
  /** medium beside body text; large in a page header. */
  size?: "medium" | "large";
}

/**
 * A status as icon, word and colour together, never colour alone. Use it wherever a run, check,
 * agent or review point has a state. The word can be replaced; the icon and colour cannot.
 * It never shrinks, so the word is never cut short beside long text.
 */
export function StatusTag({ status, children, className, ...rest }: StatusTagProps) {
  const view = STATUS[status];
  const Icon = view.icon;
  return (
    <BpTag {...rest} className={["tm-status", className].filter(Boolean).join(" ")} minimal intent={view.intent} icon={<Icon />}>
      {children ?? view.word}
    </BpTag>
  );
}
