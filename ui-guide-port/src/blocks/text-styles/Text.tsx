// Text in one of the named roles (Text styles page): each role sets face, size, weight, leading and spacing together.
import type { ElementType, HTMLAttributes } from "react";
import { cx } from "../../foundations/cx";
import "./style.css";

export type TextRole = "figure" | "display" | "title" | "section" | "subsection" | "body" | "reading" | "label" | "caption" | "code";
export type TextProps = HTMLAttributes<HTMLElement> & { role: TextRole; as?: ElementType; em?: boolean; leading?: "loose" | "tight" };

export function Text({ role, as: Tag = "span", em, leading, className, ...rest }: TextProps) {
  return <Tag className={cx(`c-text-${role}`, em && "em", leading, className)} {...rest} />;
}
