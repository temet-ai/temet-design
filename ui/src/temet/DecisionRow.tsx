import type { HTMLAttributes, MouseEvent } from "react";
import { InfoSign, WarningSign } from "@blueprintjs/icons";
import { AttentionButton, AttentionText } from "./Attention";
import { ListRow } from "./ListRow";
import { PropertyList } from "./PropertyList";
import { Tag } from "./Tag";

/** How costly a decision is to undo. */
export type UndoCost = "high" | "medium" | "low";

/** A decision an agent has already made and acted on. */
export interface Decision {
  /** What was decided, in one sentence. */
  took: string;
  /** Who decided: role and runtime, such as "arbiter · Claude". */
  by: string;
  /** The issue's key, such as radar#51. Leave it out inside that issue's own pane. */
  issue?: string;
  /** When it was decided, such as 10:41. */
  at?: string;
  /** How costly it is to undo, shown as a tag with an icon and words. */
  cost?: UndoCost;
  /** The options that were weighed. */
  weighed?: string[];
  /** Why this one was taken. */
  why?: string;
  /** The point after which it can no longer be overturned, such as "round 2 closes". */
  overturnBefore?: string;
  /** Set once the decision is overturned, such as "Overturned just now". It replaces the action. */
  overturned?: string;
}

export interface DecisionRowProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "children">, Decision {
  /** Called by the Overturn button with the row's element, so the app can ask to confirm and then close the row with motion.collapse. Without it there is no button. */
  onOverturn?: (row: HTMLElement) => void;
  /** Pads the sides to line up with a padded panel's content. */
  inset?: boolean;
}

/**
 * One decision an agent made, with the deadline for overturning it and the Overturn button. With
 * only the decision, it is a short row with the button at the right, as in NeedsYou. With
 * `weighed` or `why` it also lists them, and the deadline and button sit under the list, as in an
 * issue's pane.
 */
export function DecisionRow({ took, by, issue, at, cost, weighed, why, overturnBefore, overturned, onOverturn, ...rest }: DecisionRowProps) {
  const detailed = !!weighed?.length || why != null;
  const deadline = !overturned && overturnBefore ? <AttentionText>Overturn before {overturnBefore}</AttentionText> : null;
  const action = overturned ? (
    <span className="tm-decision-done">{overturned}</span>
  ) : onOverturn ? (
    <AttentionButton
      size="small"
      text="Overturn"
      aria-label={`Overturn the decision by ${by}${issue ? ` on ${issue}` : ""}: ${took}`}
      onClick={(e: MouseEvent<HTMLElement>) => onOverturn(e.currentTarget.closest<HTMLElement>(".tm-row")!)}
    />
  ) : null;
  return (
    <ListRow
      {...rest}
      data-row
      metaFirst
      strong={detailed}
      title={took}
      meta={
        <>
          {issue && <span className="tm-decision-issue">{issue}</span>}
          <span>{at ? `${by} · ${at}` : by}</span>
          {cost && (
            <Tag minimal intent={cost === "low" ? "none" : "warning"} icon={cost === "low" ? <InfoSign /> : <WarningSign />}>
              {cost} to undo
            </Tag>
          )}
          {!detailed && deadline}
        </>
      }
      end={!detailed && action}
    >
      {detailed ? (
        <>
          <PropertyList
            labelWidth="narrow"
            items={[
              ...(weighed?.length ? [{ label: "Weighed", value: weighed.map((w) => <Tag minimal multiline key={w}>{w}</Tag>) }] : []),
              ...(why != null ? [{ label: "Why", value: why }] : []),
            ]}
          />
          {(deadline || action) && (
            <div className="tm-decision-act">
              {deadline}
              {action}
            </div>
          )}
        </>
      ) : undefined}
    </ListRow>
  );
}
