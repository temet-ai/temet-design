import type { HTMLAttributes } from "react";
import { ListRow } from "./ListRow";
import { SendButton } from "./SendButton";
import type { StatusName } from "./status";
import { StatusTag } from "./StatusTag";

/** One point a reviewer raised. */
export interface ReviewPoint {
  /** The reviewer's point. */
  text: string;
  /** The author's reply. Leave it out while there is none. */
  reply?: string;
  /** Whether the point is settled. */
  resolved: boolean;
}

/** One round of review. */
export interface ReviewRound {
  /** The round's number, from 1. */
  round: number;
  /** The reviewer: role and runtime, such as "reviewer · Codex". */
  by: string;
  /** Where the round stands, such as blocked or inProgress. */
  status: StatusName;
  /** The points raised in this round. */
  points: ReviewPoint[];
}

export interface ReviewRoundsProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** The rounds, oldest first. */
  rounds: ReviewRound[];
  /** Sends a point with its context to a session, from the SendButton at the end of its row. */
  onSend?: (round: ReviewRound, point: ReviewPoint) => void;
}

/**
 * An issue's review rounds: for each round its reviewer and status, then every point with the
 * author's reply. Only a point in the other state than most of its round's (open or resolved) says
 * which it is in, and its Send shows while the pointer is on it or the focus is in it. With no rounds it says "Not reviewed yet".
 */
/** Whether most of a round's points are resolved (a tie counts as open). */
const mostlyResolved = (r: ReviewRound) => r.points.filter((p) => p.resolved).length * 2 > r.points.length;

export function ReviewRounds({ rounds, onSend, className, ...rest }: ReviewRoundsProps) {
  return (
    <div {...rest} className={["tm-rounds", className].filter(Boolean).join(" ")}>
      {rounds.length === 0 && <ListRow data-row title="Not reviewed yet" />}
      {rounds.map((r) => (
        <div key={r.round}>
          <ListRow data-row compact strong className="tm-round-head"title={`Round ${r.round}`} meta={r.by} end={<StatusTag status={r.status} />} />
          {r.points.map((p) => (
            <ListRow
              data-row
              key={p.text}
              title={p.text}
              meta={p.reply ? `Author: ${p.reply}` : "No reply yet"}
              end={
                <>
                  {/* Only a point in the other state than most of its round's says which it is in. */}
                  {p.resolved !== mostlyResolved(r) && <StatusTag status={p.resolved ? "resolved" : "open"} />}
                  {onSend && (
                    <span className="tm-reveal">
                      <SendButton item="the point" onClick={() => onSend(r, p)} />
                    </span>
                  )}
                </>
              }
            />
          ))}
        </div>
      ))}
    </div>
  );
}
