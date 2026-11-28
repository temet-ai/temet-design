import { useLayoutEffect, useRef, type ReactNode } from "react";
import { ProgressBar, SectionCard } from "@blueprintjs/core";
import { buildUp as build } from "../motion/motion";
import { CutPanel, type CutPanelProps } from "./CutPanel";
import { IssueTable } from "./IssueTable";
import { Section } from "./Section";

export interface MilestonePanelProps extends Omit<CutPanelProps, "attention" | "padded" | "children" | "title" | "buildUp"> {
  /** The panel's title: a milestone's name, or what the issues are grouped by, such as "By stage". */
  name: string;
  /** When the milestone is due, such as 12 Dec. */
  due?: string;
  /** How many of its issues are done. With `total`, draws the figure and a progress bar. */
  done?: number;
  /** How many issues it has. At 0 the panel shows only its name, its due date and "No issues". */
  total?: number;
  /** Text under the title in place of the done figure and due date, such as "7 issues". */
  summary?: string;
  /** Muted text added after the figures, such as "no group takes it" for a milestone no agent group works on. */
  note?: string;
  /** The title's heading level, to fit the page's outline. Defaults to 2. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** The panel's content, usually an IssueTable. */
  children?: ReactNode;
  /** Builds the panel up when it mounts (CutPanel's buildUp): its area opens, its border draws, then the rows in view arrive. A number starts it that many ms late, for panels that build up one after another. */
  buildUp?: boolean | number;
}

/**
 * A cut-corner panel for a milestone and its issues: the name, how many are done and when it is
 * due, a progress bar, and an IssueTable below. Without `done` and `total` it has no bar, for a
 * panel that groups issues by stage or group. With `total` 0 it shows only the name, the due date
 * and "No issues": no done figure, no bar and no table head, and `summary` and the children are
 * left out.
 *
 * With `buildUp` it builds up as it mounts: the area opens, the border draws along the cut, then
 * the rows in view arrive one after another (buildUp); rows below the fold are already there when
 * the person scrolls to them.
 */
export function MilestonePanel({ name, due, done, total, summary, note, headingLevel = 2, buildUp, children, ...rest }: MilestonePanelProps) {
  const card = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = card.current?.closest<HTMLElement>(".tm-cut");
    if (buildUp == null || buildUp === false || !el) return;
    const bottom = window.innerHeight;
    const rows = [...el.querySelectorAll(".bp6-section-header, tbody tr, [data-row]")].filter((r) => r.getBoundingClientRect().top < bottom);
    build(el, { lead: typeof buildUp === "number" ? buildUp : 0, rows });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const empty = total === 0;
  const counted = !empty && done != null && total != null;
  const dueText = due && `due ${due}`;
  const figures = empty ? dueText : (summary ?? [counted && `${done} / ${total} done`, dueText].filter(Boolean).join(" · "));
  const subtitle = [figures, note].filter(Boolean).join(" · ");
  return (
    <CutPanel {...rest}>
      <Section
        compact
        elevation={0}
        headingLevel={headingLevel}
        title={name}
        subtitle={subtitle || undefined}
        rightElement={
          counted ? (
            <div className="tm-milestone-bar">
              <ProgressBar intent="primary" value={done / total} stripes={false} animate={false} aria-label={`${name}: ${done} of ${total} done`} />
            </div>
          ) : undefined
        }
      >
        <SectionCard ref={card} padded={false}>{empty ? <IssueTable issues={[]} /> : children}</SectionCard>
      </Section>
    </CutPanel>
  );
}
