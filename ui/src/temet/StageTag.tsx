import { Tag as BpTag } from "@blueprintjs/core";
import { ROUND_STAGES, STAGES, type StageName } from "./stages";

export interface StageTagProps {
  /** The issue's stage. Its icon comes from STAGES, so a stage looks the same everywhere. */
  stage: StageName;
  /**
   * The review round, shown after the stage as the daemon writes it ("in review, round 2"). Only
   * in review, fixing and with arbiter have one; it is ignored on the other stages. Leave it out
   * in a table column, where the tag must stay short.
   */
  round?: number;
  /** Extra class names on the tag. */
  className?: string;
}

/**
 * An issue's stage as its icon and name, in the default colour. A stage says where the issue is
 * in its work and has no status colour; a status uses StatusTag. The eleven stages and their order
 * are the daemon's.
 */
export function StageTag({ stage, round, className }: StageTagProps) {
  const Icon = STAGES[stage];
  const withRound = round !== undefined && round > 0 && ROUND_STAGES.includes(stage);
  return (
    <BpTag className={["tm-status", className].filter(Boolean).join(" ")} minimal icon={<Icon />}>
      {withRound ? `${stage}, round ${round}` : stage}
    </BpTag>
  );
}
