// The stages an issue goes through in temet-work, each with its one icon. Kept out of .tsx files:
// Storybook's docgen plugin would take this map for a component.
import type { ComponentType } from "react";
import { Cog, Comparison, Edit, EyeOpen, GitMerge, Properties, Rocket, type SVGIconProps } from "@blueprintjs/icons";

/** Every stage, in order, with the icon that stands for it wherever the stage is shown. */
export const STAGES = {
  refining: Edit,
  working: Cog,
  "in review": EyeOpen,
  "with arbiter": Comparison,
  checks: Properties,
  merging: GitMerge,
  deployed: Rocket,
} as const satisfies Record<string, ComponentType<SVGIconProps>>;

/** A stage name from {@link STAGES}. */
export type StageName = keyof typeof STAGES;

/** Every stage name, in the order an issue goes through them. */
export const STAGE_NAMES = Object.keys(STAGES) as StageName[];
