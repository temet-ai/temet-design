"use client";
// Section stack (Panel and section stack page): sections straight in the page flow, between two rules. Up and Down
// move between the headers of the stack; Enter and Space open and close one, which the Section already does.
import type { HTMLAttributes, KeyboardEvent } from "react";
import { cx } from "../../foundations/cx";
import "../../components/section/style.css";

/** Up and Down move focus between the section headers inside the element the key went through. */
export function headerKeys(e: KeyboardEvent<HTMLElement>) {
  if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
  const target = e.target as HTMLElement;
  if (!target.classList.contains("c-sec-head")) return;
  const heads = [...e.currentTarget.querySelectorAll<HTMLElement>(".c-sec-head")], at = heads.indexOf(target);
  const next = heads[at + (e.key === "ArrowDown" ? 1 : -1)];
  if (next) { e.preventDefault(); next.focus(); }
}

/** Sections: pass Section parts as children. */
export function SectionStack({ className, onKeyDown, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("c-sec-stack", className)} onKeyDown={(e) => { onKeyDown?.(e); if (!e.defaultPrevented) headerKeys(e); }} {...rest} />;
}
