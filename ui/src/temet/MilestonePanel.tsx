import type { ReactNode } from "react";
import { ProgressBar, SectionCard } from "@blueprintjs/core";
import { CutPanel, type CutPanelProps } from "./CutPanel";
import { Section } from "./Section";

export interface MilestonePanelProps extends Omit<CutPanelProps, "attention" | "padded" | "children" | "title"> {
  /** The panel's title: a milestone's name, or what the issues are grouped by, such as "By stage". */
  name: string;
  /** When the milestone is due, such as 12 Dec. */
  due?: string;
  /** How many of its issues are done. With `total`, draws the figure and a progress bar. */
  done?: number;
  /** How many issues it has. */
  total?: number;
  /** Text under the title in place of the done figure and due date, such as "7 issues". */
  summary?: string;
  /** The title's heading level, to fit the page's outline. Defaults to 2. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** The panel's content, usually an IssueTable. */
  children?: ReactNode;
}

/**
 * A cut-corner panel for a milestone and its issues: the name, how many are done and when it is
 * due, a progress bar, and an IssueTable below. Without `done` and `total` it has no bar, for a
 * panel that groups issues by stage or group.
 */
export function MilestonePanel({ name, due, done, total, summary, headingLevel = 2, children, ...rest }: MilestonePanelProps) {
  const counted = done != null && total != null;
  const subtitle = summary ?? [counted && `${done} / ${total} done`, due && `due ${due}`].filter(Boolean).join(" · ");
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
              <ProgressBar intent="primary" value={total ? done / total : 0} stripes={false} animate={false} aria-label={`${name}: ${done} of ${total} done`} />
            </div>
          ) : undefined
        }
      >
        <SectionCard padded={false}>{children}</SectionCard>
      </Section>
    </CutPanel>
  );
}
