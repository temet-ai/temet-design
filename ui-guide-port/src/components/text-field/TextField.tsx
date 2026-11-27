"use client";
// Text field parts (Text field page): label, input, help, error, the field they make, the search field, tokens and
// inline edit. Built from the icon and the button.
import { cloneElement, isValidElement, useId, useRef, useState, type HTMLAttributes, type InputHTMLAttributes, type LabelHTMLAttributes, type ReactElement, type ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Icon } from "../../foundations/Icon";
import { Button } from "../button/Button";
import "../../blocks/interaction/style.css";
import "./style.css";

/** Field label, above its control. opt adds "(optional)", or the note you give it. */
export function Label({ opt, className, children, ...rest }: LabelHTMLAttributes<HTMLLabelElement> & { opt?: boolean | string }) {
  return <label className={cx("c-label", className)} {...rest}>{children}{opt && <> <span className="opt">{opt === true ? "(optional)" : opt}</span></>}</label>;
}

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  size?: "sm";
  /** A state drawn on purpose, for a picture: hover, focus, read only, or error. */
  state?: "hover" | "focus" | "readonly" | "err";
};
export function Input({ size, state, className, ...rest }: InputProps) {
  return <input className={cx("c-input", size, state === "err" ? "err" : state && `is-${state}`, className)} aria-invalid={state === "err" || undefined} {...rest} />;
}

/** Helper text under a field: what it wants. */
export const Help = ({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) => <span className={cx("c-help", className)} {...rest} />;

/** Field error: what is wrong and what to do. It is announced when it appears. */
export function ErrorText({ className, children, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cx("c-err", className)} role="alert" {...rest}><Icon name="stop" size="sm" />{children}</span>;
}

export type FieldControlProps = { id: string; "aria-describedby"?: string; "aria-invalid"?: true; className?: string };
export type FieldProps = {
  /** Leave out only when the control has its own aria-label. */
  label?: ReactNode;
  opt?: boolean | string;
  help?: ReactNode;
  error?: ReactNode;
  id?: string;
  className?: string;
  /** The control: an element that takes id, aria-describedby and aria-invalid, or a function that gets them. */
  children: ReactElement<Partial<FieldControlProps>> | ((p: FieldControlProps) => ReactNode);
};
/** Label, control, help and error, wired with htmlFor, aria-describedby and aria-invalid. */
export function Field({ label, opt, help, error, id, className, children }: FieldProps) {
  const auto = useId(), cid = id ?? auto, hid = `${cid}-help`, eid = `${cid}-err`;
  const described = [help && hid, error && eid].filter(Boolean).join(" ") || undefined;
  const p: FieldControlProps = { id: cid, "aria-describedby": described, "aria-invalid": error ? true : undefined };
  const control = typeof children === "function" ? children(p)
    : isValidElement(children) ? cloneElement(children, { ...p, className: cx((children.props as { className?: string }).className, !!error && "err") }) : children;
  return (
    <div className={cx("c-field", className)}>
      {label && <Label htmlFor={cid} opt={opt}>{label}</Label>}
      {control}
      {help && <Help id={hid}>{help}</Help>}
      {error && <ErrorText id={eid}>{error}</ErrorText>}
    </div>
  );
}

export type SearchProps = Omit<InputProps, "type" | "state"> & { state?: "hover" | "focus"; clearLabel?: string; onClear?: () => void };
/** Search field: a search icon that does nothing and, once there is text, a clear button. The placeholder names what is searched. */
export function Search({ placeholder = "Search sessions", value, defaultValue, onChange, onClear, clearLabel = "Clear search", size, state, className, ...rest }: SearchProps) {
  const ref = useRef<HTMLInputElement>(null);
  const [own, setOwn] = useState(String(defaultValue ?? ""));
  const text = value !== undefined ? String(value) : own;
  const clear = () => {
    if (value === undefined) setOwn("");
    onClear?.();
    ref.current?.focus();
  };
  return (
    <label className={cx("c-search", className)}>
      <Icon name="search" />
      <input ref={ref} className={cx("c-input", size, state && `is-${state}`)} type="search" placeholder={placeholder} aria-label={placeholder}
        value={text} onChange={(e) => { if (value === undefined) setOwn(e.target.value); onChange?.(e); }}
        style={text ? { paddingInlineEnd: "var(--s8)" } : undefined} {...rest} />
      {text && (
        <Button kind="quiet" size="sm" icon="close" iconOnly onClick={clear}
          style={{ position: "absolute", insetInlineEnd: "var(--s1)", top: "50%", transform: "translateY(-50%)" }}>{clearLabel}</Button>
      )}
    </label>
  );
}

/** A short name in a token field, with its remove button. */
export function Token({ children, sel, onRemove, removeLabel, className }: { children: string; sel?: boolean; onRemove?: () => void; removeLabel?: string; className?: string }) {
  return (
    <span className={cx("c-token", sel && "is-sel", className)}>
      {children}
      <Button kind="quiet" icon="close" iconOnly onClick={onRemove}>{removeLabel ?? `Remove ${children}`}</Button>
    </span>
  );
}

export type InlineEditProps = {
  /** What the value is called: "Budget". It names the button and the field. */
  name: string;
  value: string;
  /** How the value is shown, such as `$40 per day`. */
  format?: (v: string) => string;
  /** Returns an error message for a value that fails, or nothing. */
  validate?: (v: string) => string | undefined;
  onSave?: (v: string) => void;
  className?: string;
};
/** A value shown as text with a faint edit icon. A click turns it into a field: Enter saves, Escape puts the old value
 *  back, moving focus away saves, and a value that fails validate keeps the field open with its error. */
export function InlineEdit({ name, value, format = (v) => v, validate, onSave, className }: InlineEditProps) {
  const [editing, setEditing] = useState(false), [error, setError] = useState<string>();
  const input = useRef<HTMLInputElement>(null), btn = useRef<HTMLButtonElement>(null), done = useRef(false);
  const eid = useId();
  const finish = (save: boolean) => {
    if (done.current) return true;
    const v = input.current!.value.trim();
    if (save) {
      const msg = validate?.(v);
      if (msg) { setError(msg); return false; }
      if (v && v !== value) onSave?.(v);
    }
    done.current = true; setError(undefined); setEditing(false);
    return true;
  };
  const back = () => requestAnimationFrame(() => btn.current?.focus());
  if (editing) {
    return (
      <span style={{ display: "grid", gap: "var(--s1)" }}>
        <input ref={(el) => { input.current = el; if (el && !done.current && document.activeElement !== el) { el.focus(); el.select(); } }}
          className={cx("c-input", error && "err")} defaultValue={value} aria-label={name} aria-invalid={error ? true : undefined} aria-describedby={error ? eid : undefined}
          onKeyDown={(e) => {
            if (e.key === "Enter") { e.preventDefault(); if (finish(true)) back(); }
            else if (e.key === "Escape") { e.preventDefault(); finish(false); back(); }
          }}
          onBlur={() => { if (!done.current && !finish(true)) setTimeout(() => !done.current && input.current?.focus(), 0); }} />
        {error && <ErrorText id={eid}>{error}</ErrorText>}
      </span>
    );
  }
  return (
    <button ref={btn} type="button" className={cx("c-inline-edit", className)} aria-label={`Edit ${name.toLowerCase()}, ${format(value)}`}
      style={{ border: 0, background: "none", font: "inherit", color: "inherit", textAlign: "start" }}
      onClick={() => { done.current = false; setEditing(true); }}>
      <span>{format(value)}</span><Icon name="edit" size="sm" />
    </button>
  );
}
