// Switch: a setting that is on or off and takes effect at once (Switch page). A checkbox with the switch role.
import type { InputHTMLAttributes, ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Choice } from "../checkbox-radio/CheckboxRadio";
import "../../blocks/interaction/style.css";
import "./style.css";

export type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> & {
  /** Names the setting; the whole label is the target. Without it the switch needs its own aria-label. */
  label?: ReactNode;
  /** The switch after the label, as in a settings row. */
  labelFirst?: boolean;
  state?: "focus";
};
export function Switch({ label, labelFirst, state, className, ...rest }: SwitchProps) {
  const sw = <input type="checkbox" role="switch" className={cx("c-switch", state && "is-focus", className)} {...rest} />;
  return label === undefined ? sw : <Choice label={label} controlLast={labelFirst} disabled={rest.disabled}>{sw}</Choice>;
}
