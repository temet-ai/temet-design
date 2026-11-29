import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Button, Callout } from "@blueprintjs/core";
import { Error as ErrorIcon, Pause, Play } from "@blueprintjs/icons";
import { d, grow, MOVEMENTS } from "../motion/motion";
import { stay, Tick, useStayOne } from "../motion/react";
import { AttentionText } from "./Attention";
import { Heading } from "./Heading";
import { ListRow } from "./ListRow";
import { StatusTag } from "./StatusTag";
import { Tooltip } from "../blueprint-wrapped";

export interface HoldControlProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Whether the daemon is held, as the view says. */
  held: boolean;
  /** When the hold began, such as 14:52. */
  heldSince?: string;
  /** How long it has held, such as "38 min" or "under a minute". */
  heldFor?: string;
  /** False while no daemon answers on its socket: the row says so and there is nothing to press. */
  answering?: boolean;
  /** A hold or resume the app is sending: its button is busy. */
  pending?: "hold" | "resume";
  /** Which command failed, for the note's title: "Not held" or "Not resumed". */
  failed?: "hold" | "resume";
  /**
   * Why the last hold or resume failed, such as "the daemon stopped before it answered", shown
   * under the row with the button left as it was, so pressing it sends again. A refusal that only
   * says the daemon is already as asked ("already held", "not held") is no failure: show the state
   * the reply gives, with no note.
   */
  error?: ReactNode;
  /** Holds the daemon (`temet-work hold`). */
  onHold?: () => void;
  /** Resumes it (`temet-work resume`). */
  onResume?: () => void;
  /** The heading over the row. */
  title?: ReactNode;
  /** The heading element's level, to fit the page's outline. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /**
   * One line with no heading, for a StatusBar: "Daemon", the state and the button. Held, it says
   * for how long, with since when on hover. A failure shows after the button as the Error icon and
   * the note's title in the danger colour, with its reason on hover.
   */
  inline?: boolean;
}

/** The tick (motion.ts) for a state that is more than a word: the old state rises out of its box and
 *  the new rises in, on the tick's durations and curves. Under reduced motion it changes at once. */
function tickState(old: HTMLElement, now: HTMLElement) {
  const [out, into] = MOVEMENTS.tick.open;
  const curve = (name: string) => getComputedStyle(old).getPropertyValue(name).trim();
  [old, now].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
  old.animate([{ transform: "none", opacity: 1, visibility: "visible" }, { transform: "translateY(-100%)", opacity: 0, visibility: "visible" }], { duration: d(out.duration), easing: curve(out.curve) });
  now.animate([{ transform: "translateY(100%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: d(into.duration), easing: curve(into.curve) });
}

/**
 * Whether temet-work's daemon is running or held, and the one control that holds or resumes it:
 * holding stops new work in every project (agents at work finish their turn), so it sits with what
 * spans the window, `inline` in a StatusBar, never in the left column. Running shows its status and Hold; held shows since when and
 * how long in the attention colour, with Resume as the attention button, since nothing new starts
 * until the person resumes. Neither asks to confirm: Resume undoes Hold. While the app sends one,
 * set `pending`; once it is over the focus goes to the button there is then. If it fails, set
 * `failed` and `error`. With no daemon answering there is nothing to press.
 * Holding or resuming ticks the state in place (motion.ts tick) and the button's word with it, the
 * button keeping its width; the "for" line grows in or out with the row (grow), and the error note
 * opens and closes under it (collapse).
 */
export function HoldControl({
  held, heldSince, heldFor, answering = true, pending, failed, error, onHold, onResume, title = "Daemon", level = 2, inline, className, ...rest
}: HoldControlProps) {
  const button = useRef<HTMLSpanElement>(null);
  // Hold turns into Resume and back, so a press leaves no button behind to hold the focus: once
  // the send it started is over, the focus goes to the button there is now.
  const pressed = useRef(false);
  useEffect(() => {
    if (pending || !pressed.current) return;
    pressed.current = false;
    button.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [pending, held, error]);
  const press = (act?: () => void) => () => {
    pressed.current = true;
    act?.();
  };

  // Running and held share one box as wide as the wider, so a change ticks in place.
  const states = useRef<HTMLSpanElement>(null);
  const heldWas = useRef(held);
  useLayoutEffect(() => {
    if (heldWas.current === held) return;
    heldWas.current = held;
    const box = states.current;
    if (box?.children.length === 2) tickState(box.children[held ? 0 : 1] as HTMLElement, box.children[held ? 1 : 0] as HTMLElement);
  }, [held]);
  const state = !answering ? (
    <StatusTag status="failed">Not answering</StatusTag>
  ) : (
    <span ref={states} className="tm-hold-state">
      <span aria-hidden={held || undefined}>
        <StatusTag status="running" />
      </span>
      <span aria-hidden={!held || undefined}>
        <AttentionText className="tm-hold-held">
          <Pause />
          {heldSince ? `Held since ${heldSince}` : "Held"}
        </AttentionText>
      </span>
    </span>
  );
  // One button whose word ticks between Hold and Resume, so it keeps its place and the focus.
  const action = !answering ? null : (
    <Button
      size="small"
      variant="outlined"
      className={held ? "tm-attention" : undefined}
      icon={held ? <Play /> : <Pause />}
      text={<Tick value={held ? "Resume" : "Hold"} values={["Hold", "Resume"]} />}
      aria-label={held ? "Resume" : "Hold"}
      loading={pending === (held ? "resume" : "hold")}
      onClick={press(held ? onResume : onHold)}
    />
  );

  // The "for" line: it grows in with the row, and stays while the row closes back to one line.
  const wantFor = answering && held && heldFor ? heldFor : null;
  const [keptFor, setKeptFor] = useState(wantFor);
  useEffect(() => {
    if (wantFor != null) setKeptFor(wantFor);
  }, [wantFor]);
  const shownFor = wantFor ?? keptFor;
  const leaving = wantFor == null && keptFor != null;
  const row = useRef<HTMLDivElement>(null);
  const was = useRef({ has: shownFor != null, leaving });
  const from = useRef<number | null>(null);
  const moved = was.current.has !== (shownFor != null) || was.current.leaving !== leaving;
  // Measured while the row still has its old content.
  if (moved && from.current == null && row.current) from.current = row.current.getBoundingClientRect().height;
  useLayoutEffect(() => {
    const prev = was.current;
    was.current = { has: shownFor != null, leaving };
    if (prev.has === (shownFor != null) && prev.leaving === leaving) return;
    const start = from.current;
    from.current = null;
    const el = row.current;
    if (!el) return;
    if (leaving) {
      // The one-line row's height, measured on a copy without the line.
      const copy = el.cloneNode(true) as HTMLElement;
      copy.classList.add("tm-row-compact");
      copy.querySelector(".tm-row-meta")?.remove();
      Object.assign(copy.style, { position: "absolute", visibility: "hidden", width: `${el.getBoundingClientRect().width}px`, height: "auto" });
      el.parentElement!.appendChild(copy);
      const rest = copy.getBoundingClientRect().height;
      copy.remove();
      grow(el, false, { rest, then: () => flushSync(() => setKeptFor(null)) });
    } else if (shownFor != null) {
      grow(el, true, { from: start ?? undefined });
    }
  }, [shownFor != null, leaving]);

  const note = useStayOne(error ?? null, stay.collapse());
  if (inline) {
    const failedTitle = failed === "resume" ? "Not resumed" : "Not held";
    // One fact once: how long it has held, with since when on hover.
    const inlineState =
      answering && held ? (
        <Tooltip content={heldSince ? `Since ${heldSince}` : "Held"} compact placement="top">
          <AttentionText className="tm-hold-held" tabIndex={0}>
            <Pause />
            {heldFor ? `Held for ${heldFor}` : heldSince ? `Held since ${heldSince}` : "Held"}
          </AttentionText>
        </Tooltip>
      ) : (
        state
      );
    return (
      <span {...rest} className={["tm-hold-inline", className].filter(Boolean).join(" ")}>
        <span className="tm-hold-label">{title}</span>
        {inlineState}
        {action && <span ref={button}>{action}</span>}
        {error != null && (
          <Tooltip content={<>{error}</>} compact placement="top">
            <span className="tm-hold-failed" tabIndex={0}>
              <ErrorIcon />
              {failedTitle}
            </span>
          </Tooltip>
        )}
      </span>
    );
  }
  return (
    <section {...rest} className={className}>
      <Heading className="tm-list-title" level={level}>
        {title}
      </Heading>
      {/* Held, the time it has held goes on a line of its own under since when. */}
      <ListRow
        ref={row}
        className="tm-hold-row"
        compact={shownFor == null}
        title={state}
        meta={shownFor != null ? `for ${shownFor}` : undefined}
        end={action && <span ref={button}>{action}</span>}
      />
      {note && (
        <div ref={note.ref}>
          <Callout className="tm-hold-error" intent="danger" compact title={failed === "resume" ? "Not resumed" : "Not held"}>
            {note.item}
          </Callout>
        </div>
      )}
    </section>
  );
}
