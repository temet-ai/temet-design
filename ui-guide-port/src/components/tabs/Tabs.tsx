"use client";
// Tabs (Tabs page): the views of one thing, with the indicator sliding under the chosen tab. Built from the
// interaction states; the indicator's slide is the stylesheet's (--d-small on --ease-spatial).
import { Children, createContext, isValidElement, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState,
  type ButtonHTMLAttributes, type HTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "../../foundations/cx";
import "../../blocks/interaction/style.css";
import "./style.css";

type Ctx = { id: string; value: string | undefined; select: (v: string) => void };
const TabsContext = createContext<Ctx | null>(null);
const useTabs = () => { const c = useContext(TabsContext); if (!c) throw new Error("Tab and TabPanel go inside Tabs"); return c; };
const ids = (c: Ctx, v: string) => ({ tab: `${c.id}-tab-${v}`, panel: `${c.id}-panel-${v}` });

export type TabsProps = {
  /** Names what the tabs belong to ("Session 41"). */
  label: string;
  defaultValue?: string;
  /** Controlled: pass value and onValueChange together. */
  value?: string;
  onValueChange?: (value: string) => void;
  /** Tab children make the row; TabPanel children follow it. */
  children: ReactNode;
  className?: string;
};

/** The row of Tab children, then the TabPanel children below it. */
export function Tabs({ label, defaultValue, value: controlled, onValueChange, className, children }: TabsProps) {
  const id = useId(), list = useRef<HTMLDivElement>(null), ind = useRef<HTMLSpanElement>(null), placed = useRef(false);
  const all = Children.toArray(children);
  const isPanel = (c: ReactNode) => isValidElement(c) && c.type === TabPanel;
  const tabs = all.filter((c) => !isPanel(c)), panels = all.filter(isPanel);
  const first = tabs.find(isValidElement) as { props: { value: string } } | undefined;
  const [own, setOwn] = useState(defaultValue ?? first?.props.value);
  const value = controlled ?? own;
  const select = useCallback((v: string) => { if (controlled === undefined) setOwn(v); onValueChange?.(v); }, [controlled, onValueChange]);

  const place = useCallback(() => {
    const t = list.current?.querySelector<HTMLElement>('.c-tab[aria-selected="true"]'), i = ind.current;
    if (!t || !i) return;
    // The first placement happens in place; only a change of tab slides.
    if (!placed.current) i.style.transition = "none";
    i.style.width = t.offsetWidth + "px";
    i.style.transform = `translateX(${t.offsetLeft}px)`;
    if (!placed.current) { placed.current = true; void i.offsetWidth; i.style.transition = ""; }
  }, []);
  useLayoutEffect(place, [place, value, tabs.length]);
  useEffect(() => {
    document.fonts?.ready.then(place);
    const ro = new ResizeObserver(place);
    if (list.current) ro.observe(list.current);
    return () => ro.disconnect();
  }, [place]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const els = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')], i = els.indexOf(e.target as HTMLButtonElement);
    if (i < 0) return;
    const to = e.key === "ArrowRight" ? els[(i + 1) % els.length] : e.key === "ArrowLeft" ? els[(i - 1 + els.length) % els.length]
      : e.key === "Home" ? els[0] : e.key === "End" ? els[els.length - 1] : null;
    if (!to) return;
    e.preventDefault(); to.click(); to.focus();
  };

  return (
    <TabsContext.Provider value={{ id, value, select }}>
      <div className={cx("c-tabs", className)} role="tablist" aria-label={label} ref={list} onKeyDown={onKeyDown}>
        {tabs}
        <span className="c-tab-ind" ref={ind} />
      </div>
      {panels}
    </TabsContext.Provider>
  );
}

export type TabProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value"> & {
  value: string;
  /** How many items the panel lists. */
  count?: ReactNode;
  /** A state drawn on purpose, for a picture of the tab. */
  state?: "hover" | "focus" | "pressed";
};

export function Tab({ value, count, state, className, children, onClick, ...rest }: TabProps) {
  const c = useTabs(), on = c.value === value, n = ids(c, value);
  return (
    <button type="button" role="tab" id={n.tab} className={cx("c-tab", state && `is-${state}`, className)} aria-selected={on} aria-controls={n.panel}
      tabIndex={on ? 0 : -1} onClick={(e) => { onClick?.(e); c.select(value); }} {...rest}>
      {children}{count !== undefined && count !== "" && <> <span className="cnt">{count}</span></>}
    </button>
  );
}

export type TabPanelProps = HTMLAttributes<HTMLDivElement> & { value: string };

/** The view a tab shows. Every panel stays mounted, so each keeps its scroll, filters and open items. */
export function TabPanel({ value, children, style, ...rest }: TabPanelProps) {
  const c = useTabs(), n = ids(c, value);
  return <div role="tabpanel" id={n.panel} aria-labelledby={n.tab} tabIndex={0} hidden={c.value !== value} style={{ marginTop: "var(--s3)", ...style }} {...rest}>{children}</div>;
}
