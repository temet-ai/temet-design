import { Fragment, type HTMLAttributes } from "react";
import { ListRow } from "./ListRow";
import type { StatusName } from "./status";
import { StatusTag } from "./StatusTag";

/** One check in an issue's plan. */
export interface PlanCheck {
  /** What has to be true for the work to be done. */
  doneWhen: string;
  /** The command or action that shows it. */
  provenBy: string;
  /** Where the check stands. */
  status: StatusName;
  /** Text in place of the status word, such as "Passed in 41 s". */
  statusText?: string;
}

export interface CheckListProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** The checks, in the plan's order. */
  checks: PlanCheck[];
}

/**
 * The checks of an issue's plan: for each, what done means, what proves it and its status. With no
 * checks it says "No checks yet". A command wraps between words, never at a hyphen; only a word
 * wider than the list breaks inside.
 */
export function CheckList({ checks, ...rest }: CheckListProps) {
  return (
    <div {...rest}>
      {checks.length === 0 && <ListRow data-row title="No checks yet" />}
      {checks.map((c) => (
        <ListRow
          data-row
          key={c.doneWhen}
          strong
          title={c.doneWhen}
          meta={
            <span>
              Proven by{" "}
              <span className="tm-mono">
                {c.provenBy.split(" ").map((word, i) => (
                  <Fragment key={i}>
                    {i > 0 && " "}
                    <span className="tm-check-word">{word}</span>
                  </Fragment>
                ))}
              </span>
            </span>
          }
          end={<StatusTag status={c.status}>{c.statusText}</StatusTag>}
        />
      ))}
    </div>
  );
}
