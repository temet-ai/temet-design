import type { HTMLAttributes } from "react";
import { Button, type ButtonProps } from "@blueprintjs/core";

export interface AttentionButtonProps extends Omit<ButtonProps, "intent" | "variant"> {}

/**
 * An outlined button in the attention colour, for the action on something that asks for the
 * person, such as Overturn on an agent's decision. Never more than one kind of action per row.
 */
export function AttentionButton({ className, ...rest }: AttentionButtonProps) {
  return <Button {...rest} variant="outlined" className={["tm-attention", className].filter(Boolean).join(" ")} />;
}

export interface AttentionTextProps extends HTMLAttributes<HTMLSpanElement> {}

/** Text in the attention colour, such as the "Needs you" heading. Colour on the text only, never a fill behind it. */
export function AttentionText({ className, ...rest }: AttentionTextProps) {
  return <span {...rest} className={["tm-attention-text", className].filter(Boolean).join(" ")} />;
}
