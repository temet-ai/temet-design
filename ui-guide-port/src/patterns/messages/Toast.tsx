"use client";
// Toast and the corner it arrives in (Toast, banner and callout page): the result of an action, for a moment. It arrives
// over the edge (motion.edge) and leaves the way it came. One without an action leaves by itself after --d-toast; one
// with an action stays until it is acted on or closed. Hovering it or focusing inside it holds it, and none leaves while
// a dialog is open. Escape closes it.
import { Children, useEffect, useLayoutEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../../foundations/cx";
import { Icon } from "../../foundations/Icon";
import { d, edge } from "../../foundations/motion";
import { Button } from "../../components/button/Button";
import { Link } from "../../components/link/Link";
import { MESSAGE_ICON } from "../../components/inline-message/InlineMessage";
import "../../blocks/interaction/style.css";
import "./style.css";

export type ToastProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  /** success also stands for a plain result; danger is announced at once. */
  kind?: "success" | "danger";
  /** What happened. */
  children: ReactNode;
  /** The one thing to do next: a label (drawn as a link) or your own element. A toast with an action stays until it is acted on or closed. */
  action?: ReactNode;
  actionHref?: string;
  onAction?: () => void;
  /** The close button's name; false leaves the button out. */
  closeLabel?: string | false;
  /** Called once the toast has left: remove it from your state here. */
  onClose?: () => void;
};

export function Toast({ kind = "success", children, action, actionHref, onAction, closeLabel = "Close notification", onClose, className, role, ...rest }: ToastProps) {
  const el = useRef<HTMLDivElement>(null), timer = useRef(0), held = useRef(false), gone = useRef(false);
  const keepsStaying = action !== undefined;
  const latest = useRef({ onClose }); latest.current = { onClose };

  const leave = () => {
    const node = el.current; if (!node || gone.current) return;
    gone.current = true; clearTimeout(timer.current);
    const done = () => { node.style.visibility = "hidden"; latest.current.onClose?.(); };
    edge(node, false).finished.then(done, done);
  };
  const arm = () => {
    clearTimeout(timer.current);
    if (keepsStaying) return;
    timer.current = window.setTimeout(() => {
      if (held.current || document.documentElement.hasAttribute("data-dialog")) arm(); else leave();
    }, d("--d-toast"));
  };

  useLayoutEffect(() => { if (el.current) edge(el.current, true); }, []);
  useEffect(() => {
    arm();
    const key = (e: KeyboardEvent) => { if (e.key === "Escape" && !e.defaultPrevented) leave(); };
    document.addEventListener("keydown", key);
    return () => { clearTimeout(timer.current); document.removeEventListener("keydown", key); };
  }, []);

  const link = typeof action === "string"
    ? <Link href={actionHref ?? "#"} onClick={(e) => { if (!actionHref) e.preventDefault(); onAction?.(); leave(); }}>{action}</Link>
    : action;
  const close = closeLabel !== false && <Button kind="quiet" size="sm" icon="close" iconOnly onClick={leave}>{closeLabel}</Button>;
  return (
    <div ref={el} className={cx("c-toast", kind === "danger" && "danger", className)} role={role ?? (kind === "danger" ? "alert" : "status")}
      onMouseEnter={() => { held.current = true; }} onMouseLeave={() => { held.current = false; arm(); }}
      onFocus={() => { held.current = true; }} onBlur={() => { held.current = false; arm(); }} {...rest}>
      <Icon name={MESSAGE_ICON[kind]} />
      <span>{children}</span>
      {link ?? (close ? <span /> : null)}
      {close || null}
    </div>
  );
}

/** The lower corner toasts arrive in. A new toast replaces the one on screen: only the last child shows. */
export function ToastRegion({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("c-toast-region", className)} {...rest}>{Children.toArray(children).at(-1)}</div>;
}
