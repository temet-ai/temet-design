"use client";
// Select: a field that opens a list of options (Select page). The face is a button with the listbox roles; the list is
// a menu surface that unfolds from it and folds away through motion.ts, and the highlight follows aria-activedescendant.
import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Icon } from "../../foundations/Icon";
import { fold, unfold } from "../../foundations/motion";
import "../../blocks/interaction/style.css";
import "../text-field/style.css";
import "../menu/style.css";
import "./style.css";

export type SelectOption = { value: string; label?: ReactNode; disabled?: boolean };
export type SelectProps = {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Shown, in the faint colour, while nothing is chosen. */
  placeholder?: string;
  size?: "sm";
  disabled?: boolean;
  /** Draws the error edge; pair it with a Field's error through aria-describedby. */
  invalid?: boolean;
  /** A drawn state, for a picture: focus. */
  state?: "focus";
  /** Draws the list open (for a picture); it is otherwise opened by people. */
  defaultOpen?: boolean;
  id?: string;
  className?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
};

const text = (o: SelectOption) => String(o.label ?? o.value);

export function Select({ options, value, defaultValue, onValueChange, placeholder = "Choose…", size, disabled, invalid, state, defaultOpen = false, id, className, ...aria }: SelectProps) {
  const [own, setOwn] = useState(defaultValue);
  const chosen = value ?? own;
  const [open, setOpen] = useState(defaultOpen), [shown, setShown] = useState(defaultOpen), [cur, setCur] = useState(-1);
  const uid = useId(), fid = id ?? `${uid}-face`, lid = `${uid}-list`, oid = (i: number) => `${uid}-o${i}`;
  const wrap = useRef<HTMLDivElement>(null), face = useRef<HTMLButtonElement>(null), list = useRef<HTMLDivElement>(null);
  const first = useRef(true), latest = useRef(open);
  latest.current = open;
  const current = options.find((o) => o.value === chosen);

  const enabled = (i: number) => i >= 0 && i < options.length && !options[i].disabled;
  const step = (from: number, dir: 1 | -1) => { for (let i = from; i >= 0 && i < options.length; i += dir) if (enabled(i)) return i; return -1; };
  const openList = () => {
    if (disabled) return;
    const sel = options.findIndex((o) => o.value === chosen);
    setCur(enabled(sel) ? sel : step(0, 1));
    setShown(true); setOpen(true);
  };
  const closeList = () => setOpen(false);
  const choose = (i: number) => {
    if (!enabled(i)) return;
    if (value === undefined) setOwn(options[i].value);
    onValueChange?.(options[i].value);
    closeList(); face.current?.focus();
  };

  // Opening unfolds the list from the face and its options arrive; closing folds it away, then removes it.
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = list.current;
    if (!el) return;
    el.getAnimations().forEach((a) => a.cancel());
    if (open) unfold(el, [...el.querySelectorAll('[role="option"]')]);
    else fold(el).finished.then(() => { if (!latest.current) setShown(false); }, () => {});
  }, [open]);

  // A click outside closes it, keeping the value.
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) closeList(); };
    document.addEventListener("mousedown", away);
    return () => document.removeEventListener("mousedown", away);
  }, [open]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    const go = (i: number) => { e.preventDefault(); if (!open) openList(); else if (i >= 0) setCur(i); };
    const last = step(options.length - 1, -1);
    if (e.key === "ArrowDown") go(open ? (step(cur + 1, 1) >= 0 ? step(cur + 1, 1) : cur) : cur);
    else if (e.key === "ArrowUp") go(open ? (step(cur - 1, -1) >= 0 ? step(cur - 1, -1) : cur) : cur);
    else if (e.key === "Home") go(step(0, 1));
    else if (e.key === "End") go(last);
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (open && cur >= 0) choose(cur); else openList(); }
    else if (e.key === "Escape" && open) { e.preventDefault(); closeList(); }
    else if (e.key === "Tab" && open) closeList();
    else if (e.key.length === 1 && /\S/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const k = e.key.toLowerCase(), starts = (j: number) => enabled(j) && text(options[j]).toLowerCase().startsWith(k);
      let m = options.findIndex((_, j) => j > cur && starts(j));
      if (m < 0) m = options.findIndex((_, j) => starts(j));
      if (m >= 0) go(m);
    }
  };

  return (
    <div ref={wrap} style={{ position: "relative", display: "grid", gap: "var(--s1)" }}>
      <button ref={face} id={fid} type="button" disabled={disabled}
        className={cx("c-input c-select", size, invalid && "err", state && `is-${state}`, !current && "is-placeholder", className)}
        style={{ display: "flex", alignItems: "center", textAlign: "start" }}
        role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={lid}
        aria-activedescendant={open && cur >= 0 ? oid(cur) : undefined} aria-invalid={invalid || undefined} {...aria}
        onClick={() => (open ? closeList() : openList())} onKeyDown={onKeyDown}>
        <span>{current ? text(current) : placeholder}</span>
      </button>
      {shown && (
        <div ref={list} id={lid} className="c-menu" role="listbox" tabIndex={-1} aria-labelledby={aria["aria-labelledby"] ?? fid}
          style={{ position: "absolute", insetInlineStart: 0, top: "calc(100% + var(--s1))", minWidth: "100%", maxHeight: "calc(var(--size-menu-item) * 8 + var(--s2))", overflowY: "auto" }}>
          {options.map((o, i) => (
            <div key={o.value} id={oid(i)} role="option" aria-selected={o.value === chosen} aria-disabled={o.disabled || undefined}
              className={cx("c-mi", i === cur && "is-focus", o.disabled && "is-off")}
              onMouseDown={(e) => e.preventDefault()} onClick={() => choose(i)}>
              {o.value === chosen ? <Icon name="check" className="on" /> : <span style={{ width: "var(--size-icon)", flex: "none" }} />}
              <span>{o.label ?? o.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
