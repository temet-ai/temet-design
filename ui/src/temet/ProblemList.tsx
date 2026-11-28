import type { HTMLAttributes } from "react";
import { CrossCircle } from "@blueprintjs/icons";
import { CutPanel } from "./CutPanel";
import { Heading } from "./Heading";
import { ListRow } from "./ListRow";
import { SendButton } from "./SendButton";

/** One thing that is wrong now, as the daemon reports it. */
export interface Problem {
  /** What it is about, such as "deploy clacks#203". */
  name: string;
  /** What is wrong, such as "failed 3 times: the release was refused (exit 2)". */
  text: string;
}

export interface ProblemListProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** The problems, in the daemon's order. */
  problems: Problem[];
  /** Sends a problem with its context to a session, from the SendButton at the end of its row. */
  onSend?: (problem: Problem) => void;
  /** The heading's level, to fit the page's outline. Defaults to 2. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

/**
 * What is wrong now, as the daemon reports it: one row each with what it is about and what is wrong,
 * and the Send to session button at its end. It renders nothing when there is no problem.
 */
export function ProblemList({ problems, onSend, headingLevel = 2, ...rest }: ProblemListProps) {
  if (!problems.length) return null;
  return (
    <CutPanel {...rest}>
      <div className="tm-problems-head">
        <Heading level={headingLevel} note={problems.length === 1 ? "1 problem" : `${problems.length} problems`}>
          <span className="tm-problems-title">
            <CrossCircle />
            Problems
          </span>
        </Heading>
      </div>
      {problems.map((p) => (
        <ListRow key={p.name} data-row inset title={<span className="tm-mono">{p.name}</span>} meta={p.text} end={
            onSend && (
              <span className="tm-reveal">
                <SendButton item={p.name} onClick={() => onSend(p)} />
              </span>
            )
          } />
      ))}
    </CutPanel>
  );
}
