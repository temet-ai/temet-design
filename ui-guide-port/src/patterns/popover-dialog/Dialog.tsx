"use client";
// Dialog and alert dialog (Popover and dialog page, Opening and closing page): a short task or a decision, in the middle
// of the window over a scrim. Focus moves in and is held; the page behind cannot be used. Escape, the close button and a
// click on the scrim close it. With a changed field in it, Escape and the scrim ask first, in the dialog itself.
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cx } from "../../foundations/cx";
import { fold, hide, show, unfold } from "../../foundations/motion";
import { Button } from "../../components/button/Button";
import "./style.css";

const FOCUSABLE = 'input:not([type="hidden"]):not(:disabled), select:not(:disabled), textarea:not(:disabled), button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])';

export type DialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  /** dialog for a task; alertdialog for an action that destroys data: no close button, and Escape and the scrim do what the safe button does. */
  role?: "dialog" | "alertdialog";
  /** The close button in the head. Not for an alert dialog. */
  close?: boolean;
  closeLabel?: string;
  /** The buttons at the end. Cancel and the close button close it at once, by calling onOpenChange(false). */
  actions?: ReactNode;
  /** A field in it has changed. Left out, the dialog notices input and change events itself. */
  dirty?: boolean;
  /** The question Escape and the scrim ask when something has changed. */
  discard?: { title?: ReactNode; message?: ReactNode; keepLabel?: string; discardLabel?: string; onDiscard?: () => void };
  children?: ReactNode;
  className?: string;
};

export function Dialog({ open, onOpenChange, title, role = "dialog", close = role === "dialog", closeLabel = "Close", actions, dirty, discard, children, className }: DialogProps) {
  const [present, setPresent] = useState(open), [asking, setAsking] = useState(false), [client, setClient] = useState(false);
  useEffect(() => setClient(true), []);
  const scrim = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null), from = useRef<HTMLElement | null>(null);
  const touched = useRef(false), down = useRef(false), shownOnce = useRef(false);
  const titleId = useId();
  const alert = role === "alertdialog";

  const initial = () => {
    const b = box.current; if (!b) return;
    const target = b.querySelector<HTMLElement>("[data-autofocus]") ?? (alert ? b.querySelector<HTMLElement>("[data-safe]") : null)
      ?? b.querySelector<HTMLElement>('.main:not([hidden]) :is(input:not([type="hidden"]), select, textarea)') ?? b.querySelector<HTMLElement>(".acts button") ?? b;
    target.focus();
  };

  // Opening: unfold the dialog and fade the scrim in, then put focus inside. Closing: fold both and give focus back.
  useLayoutEffect(() => {
    const b = box.current, s = scrim.current;
    if (open) {
      setPresent(true);
      if (b && s && !shownOnce.current) {
        shownOnce.current = true;
        from.current = document.activeElement as HTMLElement | null;
        touched.current = false;
        show(s); unfold(b, [...b.querySelectorAll(":scope > .main > *")]);
        initial();
      }
    } else if (shownOnce.current) {
      shownOnce.current = false;
      setAsking(false);
      from.current?.focus();
      if (b && s) Promise.allSettled([fold(b).finished, hide(s).finished]).then(() => setPresent(false)); else setPresent(false);
    }
  }, [open, present, client]);

  // The page behind cannot be used, and no toast shows, until the dialog closes.
  useEffect(() => {
    if (!open || !present) return;
    const host = scrim.current, held: Element[] = [];
    [...document.body.children].forEach((el) => { if (el !== host && !el.hasAttribute("inert") && el.getAttribute("role") !== "tooltip") { el.setAttribute("inert", ""); held.push(el); } });
    document.documentElement.setAttribute("data-dialog", "");
    return () => { held.forEach((el) => el.removeAttribute("inert")); document.documentElement.removeAttribute("data-dialog"); };
  }, [open, present]);

  useEffect(() => { if (asking) box.current?.querySelector<HTMLElement>("[data-keep]")?.focus(); }, [asking]);

  const ask = () => {
    if (!alert && (dirty ?? touched.current)) setAsking(true); else onOpenChange(false);
  };
  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); if (asking) { setAsking(false); setTimeout(initial); } else ask(); return; }
    if (e.key !== "Tab" || !box.current) return;
    const list = [...box.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.offsetParent !== null);
    if (!list.length) { e.preventDefault(); box.current.focus(); return; }
    const a = list[0], z = list[list.length - 1];
    if (e.shiftKey && (document.activeElement === a || document.activeElement === box.current)) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  };

  if (!client || (!open && !present)) return null;
  const q = { title: "Discard changes?", message: "What you changed will be lost.", keepLabel: "Keep editing", discardLabel: "Discard", ...discard };
  return createPortal(
    <div ref={scrim} className="c-scrim" onKeyDown={keys}
      onMouseDown={(e) => { down.current = e.target === e.currentTarget; }}
      onClick={(e) => { if (down.current && e.target === e.currentTarget) { if (asking) setAsking(false); else ask(); } down.current = false; }}>
      <div ref={box} className={cx("c-dialog", className)} role={role} aria-modal="true" aria-labelledby={asking ? `${titleId}-q` : titleId} tabIndex={-1}
        onInputCapture={() => { touched.current = true; }}>
        <div className="main" hidden={asking}>
          <div className="head">
            <h4 id={titleId}>{title}</h4>
            {close && <Button kind="quiet" size="sm" icon="close" iconOnly onClick={() => onOpenChange(false)}>{closeLabel}</Button>}
          </div>
          {children}
          {actions && <div className="acts">{actions}</div>}
        </div>
        {asking && (
          <div className="main">
            <div className="head"><h4 id={`${titleId}-q`}>{q.title}</h4></div>
            <p>{q.message}</p>
            <div className="acts">
              <Button data-keep="" kind="secondary" onClick={() => { setAsking(false); setTimeout(initial); }}>{q.keepLabel}</Button>
              <Button kind="danger" onClick={() => { q.onDiscard?.(); onOpenChange(false); }}>{q.discardLabel}</Button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

export type AlertDialogProps = Omit<DialogProps, "role" | "close" | "actions" | "dirty" | "discard"> & {
  confirmLabel: string;
  cancelLabel?: string;
  /** The destructive action. The dialog closes after it. */
  onConfirm: () => void;
};

/** A dialog for an action that destroys data. The safe button, Cancel, takes focus and is what Escape and the scrim do. */
export function AlertDialog({ confirmLabel, cancelLabel = "Cancel", onConfirm, onOpenChange, ...rest }: AlertDialogProps) {
  return (
    <Dialog role="alertdialog" onOpenChange={onOpenChange} {...rest} actions={
      <>
        <Button kind="secondary" data-safe="" onClick={() => onOpenChange(false)}>{cancelLabel}</Button>
        <Button kind="danger" onClick={() => { onConfirm(); onOpenChange(false); }}>{confirmLabel}</Button>
      </>
    } />
  );
}
