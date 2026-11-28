import type { ReactNode } from "react";
import { Notifications } from "@blueprintjs/icons";
import { AttentionText } from "./Attention";
import { CutPanel, type CutPanelProps } from "./CutPanel";
import { DecisionRow, type Decision, type OverturnChoice } from "./DecisionRow";
import { Heading } from "./Heading";

/** A decision in the list, with an id to tell it apart. */
export interface NeedsYouDecision extends Decision {
  /** Unique among the decisions in the list. */
  id: string;
}

export interface NeedsYouProps extends Omit<CutPanelProps, "attention" | "here" | "padded" | "children" | "onSelect"> {
  /** The decisions, shown in the order given: pass the costliest to undo first. */
  decisions: NeedsYouDecision[];
  /** Muted text beside the heading, such as "4, costliest to undo first". Defaults to the count. */
  note?: ReactNode;
  /** The heading's level, to fit the page's outline. Defaults to 2. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** Called when a row's overturn is confirmed, with the decision, the row's element and the chosen option and reason. */
  onOverturn?: (decision: NeedsYouDecision, row: HTMLElement, choice: OverturnChoice) => void;
}

/**
 * The agents' decisions for the person to read, in one attention panel at the top of temet-work's
 * middle column. Nothing waits on them; each can be overturned until its deadline. It renders
 * nothing when there are no decisions. A screen has one.
 */
export function NeedsYou({ decisions, note, headingLevel = 2, onOverturn, ...rest }: NeedsYouProps) {
  if (!decisions.length) return null;
  return (
    <CutPanel {...rest} attention>
      <div className="tm-needs-head">
        <Heading level={headingLevel} note={note ?? decisions.length}>
          <AttentionText className="tm-needs-title">
            <Notifications />
            Needs you
          </AttentionText>
        </Heading>
      </div>
      {decisions.map((decision) => {
        const { id, ...row } = decision;
        return <DecisionRow {...row} key={id} inset onOverturn={onOverturn && ((el, choice) => onOverturn(decision, el, choice))} />;
      })}
    </CutPanel>
  );
}
