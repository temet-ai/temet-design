import type { HTMLAttributes } from "react";
import { ListRow } from "./ListRow";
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
}

/**
 * An issue's review rounds: for each round its reviewer and status, then every point with the
 * author's reply and whether it is open or resolved. With no rounds it says "Not reviewed yet".
 */
export function ReviewRounds({ rounds, className, ...rest }: ReviewRoundsProps) {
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
              end={<StatusTag status={p.resolved ? "resolved" : "open"} />}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
