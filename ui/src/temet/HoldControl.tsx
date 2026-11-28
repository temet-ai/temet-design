import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import { Button, Callout } from "@blueprintjs/core";
import { Pause, Play } from "@blueprintjs/icons";
import { AttentionButton, AttentionText } from "./Attention";
import { Heading } from "./Heading";
import { ListRow } from "./ListRow";
import { StatusTag } from "./StatusTag";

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
}

/**
 * Whether temet-work's daemon is running or held, and the one control that holds or resumes it,
 * for the left column: holding stops new work in every project (agents at work finish their turn),
 * so it sits with what spans projects. Running shows its status and Hold; held shows since when and
 * how long in the attention colour, with Resume as the attention button, since nothing new starts
 * until the person resumes. Neither asks to confirm: Resume undoes Hold. While the app sends one,
 * set `pending`; once it is over the focus goes to the button there is then. If it fails, set
 * `failed` and `error`. With no daemon answering there is nothing to press.
 */
export function HoldControl({
  held, heldSince, heldFor, answering = true, pending, failed, error, onHold, onResume, title = "Daemon", level = 2, ...rest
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

  const state = !answering ? (
    <StatusTag status="failed">Not answering</StatusTag>
  ) : held ? (
    <AttentionText className="tm-hold-held">
      <Pause />
      {heldSince ? `Held since ${heldSince}` : "Held"}
    </AttentionText>
  ) : (
    <StatusTag status="running" />
  );
  const action = !answering ? null : held ? (
    <AttentionButton size="small" icon={<Play />} text="Resume" loading={pending === "resume"} onClick={press(onResume)} />
  ) : (
    <Button size="small" variant="outlined" icon={<Pause />} text="Hold" loading={pending === "hold"} onClick={press(onHold)} />
  );
  return (
    <section {...rest}>
      <Heading className="tm-list-title" level={level}>
        {title}
      </Heading>
      {/* Held, the time it has held goes on a line of its own under since when. */}
      <ListRow
        className="tm-hold-row"
        compact={!(answering && held && heldFor)}
        title={state}
        meta={answering && held && heldFor ? `for ${heldFor}` : undefined}
        end={action && <span ref={button}>{action}</span>}
      />
      {error != null && (
        <Callout className="tm-hold-error" intent="danger" compact title={failed === "resume" ? "Not resumed" : "Not held"}>
          {error}
        </Callout>
      )}
    </section>
  );
}
