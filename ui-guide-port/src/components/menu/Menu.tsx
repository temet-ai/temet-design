"use client";
// Menu (Menu page): items and separators on a raised surface, and the button that opens one. The menu unfolds
// from its trigger and folds away through motion.ts; the keys are the ones the Menu page lists.
import { useEffect, useLayoutEffect, useRef, useState, type ButtonHTMLAttributes, type CSSProperties, type HTMLAttributes,
  type KeyboardEvent, type ReactNode, type Ref } from "react";
import { cx } from "../../foundations/cx";
import { Icon, type IconName } from "../../foundations/Icon";
import { fold, unfold } from "../../foundations/motion";
import { Button, type ButtonProps } from "../button/Button";
import "./style.css";

const ITEM = '[role^="menuitem"]';
/** The items of this menu, not those of a submenu inside it. */
const itemsOf = (menu: Element) => [...menu.querySelectorAll<HTMLElement>(ITEM)].filter((i) => i.closest('[role="menu"]') === menu);
const usable = (els: HTMLElement[]) => els.filter((i) => i.getAttribute("aria-disabled") !== "true");

export type CloseReason = "item" | "escape" | "tab";

export type MenuProps = HTMLAttributes<HTMLDivElement> & {
  /** Names the menu when its trigger does not. */
  label?: string;
  /** Called when an item is chosen (not one that opens a submenu or keeps the menu open), or on Escape or Tab. */
  onClose?: (reason: CloseReason) => void;
  ref?: Ref<HTMLDivElement>;
};

export function Menu({ label, onClose, className, onKeyDown, onClick, children, ref, ...rest }: MenuProps) {
  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented) return;
    if (e.key === "Escape") { e.preventDefault(); onClose?.("escape"); return; }
    if (e.key === "Tab") { onClose?.("tab"); return; }
    const menu = e.currentTarget, list = itemsOf(menu), i = list.indexOf(e.target as HTMLElement);
    if (i < 0) return;
    const go = (n: number) => { e.preventDefault(); list[(n + list.length) % list.length].focus(); };
    if (e.key === "ArrowDown") go(i + 1);
    else if (e.key === "ArrowUp") go(i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(list.length - 1);
    else if (e.key.length === 1 && /\S/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      // A letter moves focus to the next item that starts with it.
      const k = e.key.toLowerCase();
      for (let n = 1; n <= list.length; n++) {
        const it = list[(i + n) % list.length];
        if (it.textContent?.trim().toLowerCase().startsWith(k)) { e.preventDefault(); it.focus(); break; }
      }
    }
  };
  const click = (e: React.MouseEvent<HTMLDivElement>) => {
    onClick?.(e);
    const it = (e.target as Element).closest<HTMLElement>(ITEM);
    if (!it) return;
    if (it.getAttribute("aria-disabled") === "true" || it.hasAttribute("aria-haspopup") || it.hasAttribute("data-keep-open")) return;
    onClose?.("item");
  };
  return <div ref={ref} className={cx("c-menu", className)} role="menu" aria-label={label} onKeyDown={keys} onClick={click} {...rest}>{children}</div>;
}

export type MenuItemProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "role"> & {
  /** An icon before the label: every item has one, or none does. */
  icon?: IconName;
  /** The shortcut, at the end of the item. */
  kbd?: string;
  /** A destructive item: put it last, after a separator. */
  danger?: boolean;
  /** An item that turns something on or off: draws the check mark, or its empty place when false. */
  checked?: boolean;
  /** One of several exclusive choices: role menuitemradio instead of menuitemcheckbox. */
  radio?: boolean;
  /** The menu stays open when this item is chosen, so people can change several. */
  keepOpen?: boolean;
  /** Items of a submenu: the item shows the submenu mark and Right arrow opens it. */
  submenu?: ReactNode;
  /** A state drawn on purpose: focus or off. An off item stays in place, dimmed and still focusable. */
  state?: "focus" | "off";
};

const spacer: CSSProperties = { width: "var(--size-icon)", flex: "none" };
const subStyle: CSSProperties = { position: "absolute", insetInlineStart: "100%", top: 0, zIndex: 6, width: "max-content" };

export function MenuItem({ icon, kbd, danger, checked, radio, keepOpen, submenu, state, className, children, onClick, onKeyDown, ...rest }: MenuItemProps) {
  const [open, setOpen] = useState(false), item = useRef<HTMLButtonElement>(null), sub = useRef<HTMLDivElement>(null), want = useRef(false);
  const off = state === "off";
  const role = checked === undefined ? "menuitem" : radio ? "menuitemradio" : "menuitemcheckbox";
  useEffect(() => {
    if (open && want.current && sub.current) { want.current = false; itemsOf(sub.current.firstElementChild!)[0]?.focus(); }
  }, [open]);
  const btn = (
    <button type="button" ref={item} role={role} tabIndex={-1} aria-checked={checked} aria-disabled={off || undefined}
      aria-haspopup={submenu ? "menu" : undefined} aria-expanded={submenu ? open : undefined} data-keep-open={keepOpen ? "" : undefined}
      className={cx("c-mi", danger && "danger", state && `is-${state}`, className)}
      onClick={(e) => { if (off) { e.preventDefault(); return; } onClick?.(e); if (submenu) { want.current = false; setOpen(true); } }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (submenu && e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); want.current = true; if (open) itemsOf(sub.current!.firstElementChild!)[0]?.focus(); else setOpen(true); }
      }}
      {...rest}>
      {checked !== undefined ? (checked ? <Icon name="check" className="on" /> : <span style={spacer} />) : icon && <Icon name={icon} />}
      {children}
      {kbd && <kbd>{kbd}</kbd>}
      {submenu && <Icon name="tri-right" dir style={{ marginInlineStart: "auto" }} />}
    </button>
  );
  if (!submenu) return btn;
  return (
    <div style={{ position: "relative", display: "grid" }} onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => { if ((e.key === "ArrowLeft" || e.key === "Escape") && sub.current?.contains(e.target as Node)) { e.preventDefault(); e.stopPropagation(); setOpen(false); item.current?.focus(); } }}>
      {btn}
      <div ref={sub} style={{ ...subStyle, display: open ? undefined : "none" }}>
        <Menu data-sub="">{submenu}</Menu>
      </div>
    </div>
  );
}

/** The line between groups of items. */
export function MenuSeparator({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("c-sep", className)} role="separator" {...rest} />;
}

export type MenuButtonProps = Omit<ButtonProps, "onClick" | "endIcon"> & {
  /** The menu's items: MenuItem and MenuSeparator. */
  menu: ReactNode;
  /** Names the menu when the trigger's label does not. */
  menuLabel?: string;
  /** The menu lines up with the trigger's end edge instead of its start edge (the end part of a split button). */
  alignEnd?: boolean;
  defaultOpen?: boolean;
  /** Controlled: pass open and onOpenChange together. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** A button that opens a menu below it. It moves above the button when there is no room below. */
export function MenuButton({ menu, menuLabel, alignEnd, defaultOpen = false, open: controlled, onOpenChange, children, ...button }: MenuButtonProps) {
  const [own, setOwn] = useState(defaultOpen), open = controlled ?? own;
  const root = useRef<HTMLDivElement>(null), pop = useRef<HTMLDivElement>(null);
  const initiallyHidden = useRef(!open), focus = useRef<"first" | "last" | null>(null), first = useRef(true);
  const [above, setAbove] = useState(false);
  const set = (next: boolean, focusOn: "first" | "last" | null = null) => {
    focus.current = next ? focusOn : null;
    if (controlled === undefined) setOwn(next);
    onOpenChange?.(next);
  };

  useLayoutEffect(() => {
    const el = pop.current; if (!el) return;
    el.getAnimations().forEach((a) => a.cancel());
    if (open) {
      el.hidden = false;
      const r = el.getBoundingClientRect(), t = root.current!.querySelector("button")!.getBoundingClientRect();
      setAbove(r.bottom > innerHeight && t.top > r.height);
      const list = usable(itemsOf(el.firstElementChild!));
      if (!first.current) unfold(el, list);
      const f = focus.current === "last" ? list[list.length - 1] : focus.current === "first" ? list[0] : null;
      f?.focus();
    } else if (!first.current) {
      fold(el).finished.then(() => { if (pop.current && !pop.current.dataset.open) pop.current.hidden = true; }, () => {});
    }
    if (open) el.dataset.open = ""; else delete el.dataset.open;
    first.current = false;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    // A click outside closes the menu and leaves focus where the click put it.
    const away = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) set(false); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  });

  const triggerKeys = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") { e.preventDefault(); if (open) { focus.current = "first"; usable(itemsOf(pop.current!.firstElementChild!))[0]?.focus(); } else set(true, "first"); }
    else if (e.key === "ArrowUp") { e.preventDefault(); set(true, "last"); if (open) usable(itemsOf(pop.current!.firstElementChild!)).at(-1)?.focus(); }
    else if (e.key === "Escape" && open) { e.preventDefault(); set(false); }
    else if (e.key === "Tab") set(false);
  };
  const close = (reason: CloseReason) => { set(false); if (reason !== "tab") root.current?.querySelector("button")?.focus(); };
  const place: CSSProperties = { position: "absolute", zIndex: 5, width: "max-content", insetInlineStart: alignEnd ? undefined : 0, insetInlineEnd: alignEnd ? 0 : undefined,
    ...(above ? { bottom: "calc(100% + var(--s1))" } : { top: "calc(100% + var(--s1))" }) };

  return (
    <div ref={root} style={{ position: "relative", display: "inline-flex" }}>
      <Button {...button} endIcon={button.iconOnly ? undefined : "tri-down"} aria-haspopup="menu" aria-expanded={open}
        onClick={() => (open ? set(false) : set(true, "first"))} onKeyDown={triggerKeys}>{children}</Button>
      <div ref={pop} style={place} hidden={initiallyHidden.current}>
        <Menu label={menuLabel} onClose={close}>{menu}</Menu>
      </div>
    </div>
  );
}
