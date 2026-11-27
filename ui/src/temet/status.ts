// The status vocabulary, kept out of .tsx files: Storybook's docgen plugin reads .tsx files and
// would take this map for a component and write displayName onto it.
import type { ComponentType } from "react";
import type { Intent } from "@blueprintjs/core";
import { BanCircle, CrossCircle, Issue, Pause, Refresh, TickCircle, Time, type SVGIconProps } from "@blueprintjs/icons";

/** How one status is drawn: always an icon, a word and an intent colour. */
export interface StatusView {
  /** The word shown, unless the tag is given its own text. */
  word: string;
  /** The icon, drawn before the word. Statuses that differ in meaning differ in icon. */
  icon: ComponentType<SVGIconProps>;
  /** The colour. success is blue in the temet theme, so red never stands against green. */
  intent: Intent;
}

/**
 * Every status temet's apps show. Statuses that mean different things differ in icon as well as
 * colour, so they can be told apart without colour. Pairs that share both name one state in two
 * places: Passed (a check) and Resolved (a review point), Running (an agent) and In progress
 * (a review round).
 */
export const STATUS = {
  passed: { word: "Passed", icon: TickCircle, intent: "success" },
  resolved: { word: "Resolved", icon: TickCircle, intent: "success" },
  running: { word: "Running", icon: Refresh, intent: "primary" },
  inProgress: { word: "In progress", icon: Refresh, intent: "primary" },
  waiting: { word: "Waiting", icon: Time, intent: "none" },
  idle: { word: "Idle", icon: Pause, intent: "none" },
  open: { word: "Open", icon: Issue, intent: "warning" },
  blocked: { word: "Blocked", icon: BanCircle, intent: "warning" },
  failed: { word: "Failed", icon: CrossCircle, intent: "danger" },
} as const satisfies Record<string, StatusView>;

/** A status name from {@link STATUS}. */
export type StatusName = keyof typeof STATUS;

/** Every status name, in the order STATUS lists them. */
export const STATUS_NAMES = Object.keys(STATUS) as StatusName[];
