import type { HTMLAttributes } from "react";
import { stay, Tick, useStay, useStayOne } from "../motion/react";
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
 * A problem that goes collapses and the rows below move up (motion.ts collapse), its count ticks
 * (tick), and when the last one goes the panel collapses with it.
 */
export function ProblemList({ problems, onSend, headingLevel = 2, ...rest }: ProblemListProps) {
  const panel = useStayOne(problems.length ? true : null, stay.collapse());
  const rows = useStay(problems, (p) => p.name, stay.collapse());
  if (!panel) return null;
  const n = problems.length;
  return (
    <CutPanel {...rest} ref={panel.ref}>
      <div className="tm-problems-head">
        <Heading
          level={headingLevel}
          note={
            <>
              <Tick value={n} chars={String(Math.max(n, rows.length)).length} /> {n === 1 ? "problem" : "problems"}
            </>
          }
        >
          <span className="tm-problems-title">
            <CrossCircle />
            Problems
          </span>
        </Heading>
      </div>
      {rows.map(({ key, item: p, leaving, ref }) => (
        <ListRow key={key} ref={ref} inert={leaving || undefined} data-row inset title={<span className="tm-mono">{p.name}</span>} meta={p.text} end={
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
