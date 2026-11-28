// The stages an issue goes through in temet-work, each with its one icon. Kept out of .tsx files:
// Storybook's docgen plugin would take this map for a component.
import type { ComponentType } from "react";
import {
  Clipboard, Code, Edit, EyeOpen, GitMerge, Inbox, LabTest, Rocket, TakeAction, Tick, Wrench, type SVGIconProps,
} from "@blueprintjs/icons";

/**
 * Every stage, in the daemon's order (`Stage` in temet-work's core model), with the icon that stands
 * for it wherever the stage is shown. No icon here is also a status icon.
 */
export const STAGES = {
  /** Synced from the tracker, not taken by a group yet. */
  new: Inbox,
  /** A group took it; a refiner is writing its plan. */
  refining: Edit,
  /** It has a plan and waits for a work folder and for the issues it depends on. */
  ready: Clipboard,
  /** An author works on it in a work folder. */
  working: Code,
  /** Its pull request is in a review round. */
  "in review": EyeOpen,
  /** The author is fixing what a review round asked for, or a failed check. */
  fixing: Wrench,
  /** The rounds ran out with the reviewer still blocking; an arbiter rules. */
  "with arbiter": TakeAction,
  /** Review and checks passed; it is being merged. */
  merging: GitMerge,
  /** Merged; it is being deployed. */
  deploying: Rocket,
  /** Deployed; the real-session check is running. */
  verifying: LabTest,
  /** Merged, deployed, checked and closed, or closed in the tracker. */
  done: Tick,
} as const satisfies Record<string, ComponentType<SVGIconProps>>;

/** A stage name from {@link STAGES}. */
export type StageName = keyof typeof STAGES;

/** Every stage name, in the order an issue goes through them. */
export const STAGE_NAMES = Object.keys(STAGES) as StageName[];

/** The stages that count a review round: the daemon shows the round with each of them. */
export const ROUND_STAGES: readonly StageName[] = ["in review", "fixing", "with arbiter"];
