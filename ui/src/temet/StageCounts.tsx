import type { HTMLAttributes, ReactNode } from "react";
import { Tick } from "../motion/react";
import { Heading } from "./Heading";
import { ListRow } from "./ListRow";
import { STAGE_NAMES, type StageName } from "./stages";
import { StageTag } from "./StageTag";

export interface StageCountsProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** How many issues are at each stage. A stage left out counts 0. */
  counts: Partial<Record<StageName, number>>;
  /** The heading over the list. */
  title?: ReactNode;
  /** The heading element's level, to fit the page's outline. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

/**
 * Every stage in the daemon's order with how many of the project's issues are at it: where the work
 * sits at a glance, and which stages are empty. Not for the left column, which holds SideNav alone;
 * the Project page says its counts on the board's column heads and the list's stage groups. A stage
 * at 0 keeps its row with its count muted, so the eleven rows always line up the same. A count
 * that changes ticks in place (motion.ts tick).
 */
export function StageCounts({ counts, title = "Stages", level = 2, ...rest }: StageCountsProps) {
  return (
    <section {...rest}>
      <Heading className="tm-list-title" level={level}>
        {title}
      </Heading>
      {STAGE_NAMES.map((stage) => {
        const n = counts[stage] ?? 0;
        return <ListRow key={stage} compact title={<StageTag stage={stage} />} end={<Tick value={n} chars={2} className={n ? "tm-stage-count" : "tm-stage-count tm-stage-none"} />} />;
      })}
    </section>
  );
}
