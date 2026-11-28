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
  /** How long it has held, such as "38 min". */
  heldFor?: string;
  /** False while no daemon answers on its socket: the row says so and there is nothing to press. */
  answering?: boolean;
  /** A hold or resume the app is sending: its button is busy. */
  pending?: "hold" | "resume";
  /** Why the last hold or resume was refused, such as the daemon's reply. Shown under the row, with the button left as it was, so pressing it sends again. */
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
 * set `pending`; if the daemon refuses, set `error` with its reply. With no daemon answering there is
 * nothing to press.
 */
export function HoldControl({
  held, heldSince, heldFor, answering = true, pending, error, onHold, onResume, title = "Daemon", level = 2, ...rest
}: HoldControlProps) {
  const button = useRef<HTMLSpanElement>(null);
  // A refused command hands the focus back to the button, which sends it again.
  useEffect(() => {
    if (error != null) button.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [error]);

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
    <AttentionButton size="small" icon={<Play />} text="Resume" loading={pending === "resume"} onClick={onResume} />
  ) : (
    <Button size="small" variant="outlined" icon={<Pause />} text="Hold" loading={pending === "hold"} onClick={onHold} />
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
        <Callout className="tm-hold-error" intent="danger" compact title="Refused">
          {error}
        </Callout>
      )}
    </section>
  );
}
