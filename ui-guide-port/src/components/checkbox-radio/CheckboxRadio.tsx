"use client";
// Checkbox, radio, radio group and the choice that holds a control and its label (Checkbox and radio page).
import { useEffect, useRef, type FieldsetHTMLAttributes, type InputHTMLAttributes, type LabelHTMLAttributes, type ReactNode, type Ref } from "react";
import { cx } from "../../foundations/cx";
import { ErrorText } from "../text-field/TextField";
import "../../blocks/interaction/style.css";
import "./style.css";

type Box = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> & { state?: "focus" | "err"; ref?: Ref<HTMLInputElement> };

/** Checkbox. indeterminate draws the dash of a select-all box; set it in code, so screen readers read it as mixed. */
export function Checkbox({ indeterminate, state, className, ref, ...rest }: Box & { indeterminate?: boolean }) {
  const own = useRef<HTMLInputElement | null>(null);
  useEffect(() => { if (own.current) own.current.indeterminate = !!indeterminate; }, [indeterminate]);
  return <input type="checkbox" className={cx("c-check", state === "focus" ? "is-focus" : state, indeterminate && "is-mixed", className)}
    ref={(el) => { own.current = el; if (typeof ref === "function") ref(el); else if (ref) ref.current = el; }}
    aria-invalid={state === "err" || undefined} {...rest} />;
}

/** Radio button; name groups it with the others of its set. */
export function Radio({ state, className, ...rest }: Box) {
  return <input type="radio" className={cx("c-radio", state === "focus" ? "is-focus" : state, className)} aria-invalid={state === "err" || undefined} {...rest} />;
}

/** A control and its label: the whole label is the target. controlLast puts the control after the label. */
export function Choice({ label, controlLast, disabled, className, children, ...rest }:
  Omit<LabelHTMLAttributes<HTMLLabelElement>, "children"> & { label?: ReactNode; controlLast?: boolean; disabled?: boolean; children: ReactNode }) {
  return <label className={cx("c-choice", disabled && "is-disabled", className)} {...rest}>{controlLast ? <>{label}{children}</> : <>{children}{label}</>}</label>;
}

export type RadioGroupProps = Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange"> & {
  /** The question the options answer: the legend. */
  legend: ReactNode;
  name: string;
  options: { value: string; label: ReactNode; disabled?: boolean }[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (v: string) => void;
  /** Shown under the last option; the radios take the error edge. */
  error?: ReactNode;
};
/** Radios in a fieldset. Native radios give the keyboard: Tab reaches the chosen one, the arrows move and choose, wrapping at the ends. */
export function RadioGroup({ legend, name, options, value, defaultValue, onValueChange, error, className, ...rest }: RadioGroupProps) {
  const errId = `${name}-err`;
  return (
    <fieldset className={cx("x-group", className)} aria-describedby={error ? errId : undefined}
      style={{ display: "grid", justifyItems: "start", border: 0, margin: 0, padding: 0, minWidth: 0 }} {...rest}>
      <legend style={{ fontSize: "var(--type-label)", fontWeight: "var(--weight-label)", padding: "0 0 var(--s1)" }}>{legend}</legend>
      {options.map((o) => (
        <Choice key={o.value} label={o.label} disabled={o.disabled}>
          <Radio name={name} value={o.value} disabled={o.disabled} state={error ? "err" : undefined}
            {...(value !== undefined ? { checked: value === o.value } : { defaultChecked: defaultValue === o.value })}
            onChange={() => onValueChange?.(o.value)} />
        </Choice>
      ))}
      {error && <ErrorText id={errId} style={{ marginTop: "var(--s1)" }}>{error}</ErrorText>}
    </fieldset>
  );
}
