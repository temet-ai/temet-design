import { Tag as BpTag } from "@blueprintjs/core";
import { STAGES, type StageName } from "./stages";

export interface StageTagProps {
  /** The issue's stage. Its icon comes from STAGES, so a stage looks the same everywhere. */
  stage: StageName;
  /** Extra class names on the tag. */
  className?: string;
}

/**
 * An issue's stage as its icon and name, in the default colour. A stage says where the issue is
 * in its work and has no status colour; a status uses StatusTag.
 */
export function StageTag({ stage, className }: StageTagProps) {
  const Icon = STAGES[stage];
  return (
    <BpTag className={["tm-status", className].filter(Boolean).join(" ")} minimal icon={<Icon />}>
      {stage}
    </BpTag>
  );
}
