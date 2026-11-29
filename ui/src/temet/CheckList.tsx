import { Fragment, useLayoutEffect, useRef, useState, type HTMLAttributes } from "react";
import { flushSync } from "react-dom";
import { Button } from "@blueprintjs/core";
import { Minus, Plus } from "@blueprintjs/icons";
import { grow } from "../motion/motion";
import { ListRow } from "./ListRow";
import { SendButton } from "./SendButton";
import { STATUS, type StatusName } from "./status";
import { StatusTag } from "./StatusTag";

/** One check in an issue's plan. */
export interface PlanCheck {
  /** What has to be true for the work to be done. A long one shows its first lines until opened. */
  doneWhen: string;
  /** The command or action that shows it. */
  provenBy: string;
  /** Where the check stands. Leave it out for a check that has not run yet: the row then has no status tag. */
  status?: StatusName;
  /** Text in place of the status word, such as "Passed in 41 s". */
  statusText?: string;
}

export interface CheckListProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** The checks, in the plan's order. */
  checks: PlanCheck[];
  /** Sends a check with its context to a session, from the SendButton at the end of its row. */
  onSend?: (check: PlanCheck, index: number) => void;
}

function CheckRow({ check, quiet, onSend }: { check: PlanCheck; quiet?: boolean; onSend?: () => void }) {
  const body = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const [long, setLong] = useState(false);
  // What the person asked for, which the button shows at once, and whether the text is clamped,
  // which follows it once the row has grown or closed.
  const [open, setOpen] = useState(false);
  const [clamped, setClamped] = useState(true);

  // Whether the clamped text is cut, measured again when the column changes width.
  useLayoutEffect(() => {
    const el = body.current;
    if (!el || !clamped) return;
    const row = el.closest(".tm-row") ?? el;
    const measure = () => setLong([...row.querySelectorAll<HTMLElement>(".tm-check-clamp")].some((c) => c.scrollHeight > c.clientHeight + 1));
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, [clamped]);

  // Opening, the row unclamps and grows from its clamped height to its full height; closing, it
  // closes to its clamped height, then clamps. A click during either turns it back from where it is.
  const toggle = () => {
    const el = row.current;
    const next = !open;
    setOpen(next);
    if (!el) return setClamped(!next);
    if (next) {
      const from = el.getBoundingClientRect().height;
      flushSync(() => setClamped(false));
      grow(el, true, { from });
    } else {
      // The clamped height, measured on a copy of the row with the clamp on: the row itself may be
      // held at another height by an opening still under way.
      const copy = el.cloneNode(true) as HTMLElement;
      Object.assign(copy.style, { position: "absolute", visibility: "hidden", pointerEvents: "none", width: `${el.getBoundingClientRect().width}px`, height: "auto" });
      copy.querySelectorAll("[data-clamp]").forEach((c) => c.classList.add("tm-check-clamp"));
      el.parentElement!.appendChild(copy);
      const rest = copy.getBoundingClientRect().height;
      copy.remove();
      grow(el, false, { rest, then: () => flushSync(() => setClamped(true)) });
    }
  };

  const clamp = clamped ? "tm-check-clamp" : undefined;
  const openable = long || open || !clamped;
  return (
    <ListRow
      ref={row}
      data-row
      className={openable ? "tm-check-openable" : undefined}
      // A cut check opens with a click anywhere on its row, except on its buttons or while text is being selected.
      onClick={
        openable
          ? (e) => {
              if ((e.target as HTMLElement).closest("button, a") || window.getSelection()?.toString()) return;
              toggle();
            }
          : undefined
      }
      title={
        <div ref={body}>
          <div data-clamp className={clamp}>
            {check.doneWhen}
          </div>
        </div>
      }
      meta={
        <span data-clamp className={clamp}>
          Proven by{" "}
          <span className="tm-mono">
            {check.provenBy.split(" ").map((word, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span className="tm-check-word">{word}</span>
              </Fragment>
            ))}
          </span>
        </span>
      }
      end={
        <>
          {check.status && !quiet && <StatusTag status={check.status}>{check.statusText}</StatusTag>}
          {openable ? (
            // For the keyboard; the pointer opens the row anywhere. The ellipsis shows the text is cut.
            <span className={["tm-reveal", open && "tm-reveal-shown"].filter(Boolean).join(" ")}>
              <Button
                size="small"
                variant="minimal"
                icon={open ? <Minus /> : <Plus />}
                aria-label={open ? "Show less" : "Show all"}
                aria-expanded={open}
                onClick={toggle}
              />
            </span>
          ) : (
            // Holds the button's place, so status tags line up whether a row opens or not.
            <Button className="tm-check-toggle-none" size="small" variant="minimal" icon={<Plus />} disabled tabIndex={-1} aria-hidden />
          )}
          {onSend && (
            // Shown on the row under the pointer or holding the focus: a plan has up to 16 checks.
            <span className="tm-reveal">
              <SendButton item="the check" onClick={onSend} />
            </span>
          )}
        </>
      }
    />
  );
}

/**
 * The checks of an issue's plan: for each, what done means, what proves it and its status. When
 * more than half share a status, a line over the list says so ("7 of 8 waiting") and only the
 * others show their tag, so the rows do not all say the same word. A long done-when or proven-by shows its first lines, with plus to
 * open it whole and minus to close it: the row grows from its clamped height to its full height and
 * closes back to it (motion.ts grow). A check that has not run has no status tag. With no checks
 * it says "No checks yet". A command wraps between words, never at a hyphen; only a word wider
 * than the list breaks inside.
 */
/** The status more than half the checks share, if one does. */
function usualStatus(checks: PlanCheck[]): StatusName | undefined {
  const counts = new Map<StatusName, number>();
  for (const c of checks) if (c.status) counts.set(c.status, (counts.get(c.status) ?? 0) + 1);
  return [...counts].find(([, n]) => n * 2 > checks.length)?.[0];
}

export function CheckList({ checks, onSend, className, ...rest }: CheckListProps) {
  // The state most checks are in is said once, over the list; only a check in another state has a tag.
  const usual = checks.length > 2 ? usualStatus(checks) : undefined;
  const usualCount = usual ? checks.filter((c) => c.status === usual).length : 0;
  const word = usual && STATUS[usual].word.toLowerCase();
  return (
    <div {...rest} className={["tm-checks", className].filter(Boolean).join(" ")}>
      {checks.length === 0 && <ListRow data-row title="No checks yet" />}
      {usual && <div className="tm-checks-usual">{usualCount === checks.length ? `All ${usualCount} ${word}` : `${usualCount} of ${checks.length} ${word}`}</div>}
      {checks.map((c, i) => (
        <CheckRow key={i} check={c} quiet={c.status === usual && !c.statusText} onSend={onSend && (() => onSend(c, i))} />
      ))}
    </div>
  );
}
