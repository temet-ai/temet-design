"use client";
// Form (Form page): the fields an action needs, in one column, with the action at the end. After a failed submit the
// error summary stands at the top and takes focus; each of its links moves focus to its field. The fields are the
// text-field, select and checkbox parts; put them in as children. The form does not check values: the caller does,
// on submit and again when a field loses focus after the first failure, and passes what it found as `errors`.
import { useEffect, useRef, type FormEvent, type FormHTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Text } from "../../blocks/text-styles/Text";
import { Button } from "../../components/button/Button";
import { ErrorSummary } from "../../components/inline-message/InlineMessage";
import "./style.css";

export type FormError = { /** The id of the field in error. */ field: string; /** What is wrong and what to enter: "Budget: enter a number in dollars, for example 40." */ message: ReactNode };

export type FormProps = Omit<FormHTMLAttributes<HTMLFormElement>, "title" | "onSubmit"> & {
  /** What is being made: the form's heading, and its name. */
  title?: string;
  /** Called on submit with the default action prevented. */
  onSubmit?: (e: FormEvent<HTMLFormElement>) => void;
  /** The fields in error, in field order. A failed submit shows them in the summary at the top. */
  errors?: FormError[];
  /** The summary's title; "Fix 2 fields" when left out. */
  summaryTitle?: (count: number) => string;
  /** The primary button, named after the action: "Start". */
  submitLabel: string;
  /** The form is being sent: the primary button shows its loading state, the fields stay as they are. */
  sending?: boolean;
  /** A Cancel button before the primary one. */
  onCancel?: () => void;
  cancelLabel?: string;
  /** Extra buttons in the row, before Cancel. */
  actions?: ReactNode;
  children?: ReactNode;
};

export function Form({ title, onSubmit, errors = [], summaryTitle, submitLabel, sending, onCancel, cancelLabel = "Cancel", actions, className, children, ...rest }: FormProps) {
  const form = useRef<HTMLFormElement>(null), failed = useRef(false);
  // A submit that ends with errors moves focus to the summary, once the errors are on screen.
  useEffect(() => { if (failed.current && errors.length) { failed.current = false; form.current?.querySelector<HTMLElement>(".c-errsum")?.focus(); } }, [errors]);
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); failed.current = true; onSubmit?.(e); setTimeout(() => { failed.current = false; }); };
  const go = (e: MouseEvent<HTMLDivElement>) => {
    const a = (e.target as Element).closest("a"); if (!a) return;
    e.preventDefault();
    document.getElementById(a.getAttribute("href")!.replace(/^#/, ""))?.focus();
  };
  return (
    <form ref={form} className={cx("c-form", className)} noValidate aria-label={title} onSubmit={submit} {...rest}>
      {title && <Text role="subsection" as="h4">{title}</Text>}
      {errors.length > 0 && (
        <ErrorSummary role="alert" title={(summaryTitle ?? ((n) => `Fix ${n} ${n === 1 ? "field" : "fields"}`))(errors.length)}
          items={errors.map((x) => ({ text: x.message, href: `#${x.field}` }))} onClick={go} />
      )}
      {children}
      <div className="acts">
        {actions}
        {onCancel && <Button kind="quiet" onClick={onCancel}>{cancelLabel}</Button>}
        <Button kind="primary" type="submit" loading={sending}>{submitLabel}</Button>
      </div>
    </form>
  );
}
