// Sample data shared by the workspace sketches: one area (temet) with four projects, the issues in
// each, the agents working them and the machines they run on. Every sketch reads this same data and
// differs only in how it lays the work out.
import type { StageName } from "@temet-ai/design";

export type AgentState = "running" | "waiting" | "failed" | "idle";
export type Machine = { id: string; name: string; slots: number };
export type Agent = { id: string; role: string; model: string; harness: "Claude" | "Codex"; machine: string; state: AgentState; issue?: string };
export type Issue = {
  key: string;
  title: string;
  stage: StageName;
  milestone: string;
  group: string;
  updated: string;
  /** Ids of the agents on this issue now. */
  agents: string[];
  /** A decision on this issue the person can still overturn. */
  needsYou?: { took: string; before: string; cost: "high" | "medium" | "low" };
  /** Checks passed of the plan's total, once there is a plan. */
  checks?: [number, number];
  round?: number;
};
export type Project = { id: string; name: string; area: string; groups: string[]; milestones: { name: string; due: string }[]; issues: Issue[] };

export const machines: Machine[] = [
  { id: "omit", name: "omit", slots: 5 },
  { id: "deus", name: "deus", slots: 4 },
  { id: "mac", name: "mac", slots: 3 },
];

export const agents: Agent[] = [
  { id: "a1", role: "refiner", model: "opus", harness: "Claude", machine: "omit", state: "running", issue: "radar#47" },
  { id: "a2", role: "author", model: "sonnet", harness: "Claude", machine: "omit", state: "running", issue: "radar#55" },
  { id: "a3", role: "reviewer", model: "gpt-5-codex", harness: "Codex", machine: "deus", state: "running", issue: "radar#44" },
  { id: "a4", role: "arbiter", model: "opus", harness: "Claude", machine: "omit", state: "waiting", issue: "radar#51" },
  { id: "a7", role: "author", model: "sonnet", harness: "Claude", machine: "deus", state: "running", issue: "radar#42" },
  { id: "a8", role: "reviewer", model: "gpt-5-codex", harness: "Codex", machine: "omit", state: "running", issue: "radar#58" },
  { id: "m1", role: "author", model: "sonnet", harness: "Claude", machine: "mac", state: "running", issue: "mike#318" },
  { id: "m2", role: "reviewer", model: "opus", harness: "Claude", machine: "mac", state: "failed", issue: "mike#322" },
  { id: "t1", role: "refiner", model: "opus", harness: "Claude", machine: "deus", state: "waiting", issue: "tether#88" },
  // Started and on no issue: the person assigns them.
  { id: "k1", role: "author", model: "sonnet", harness: "Claude", machine: "omit", state: "idle" },
  { id: "k2", role: "reviewer", model: "gpt-5-codex", harness: "Codex", machine: "deus", state: "idle" },
  { id: "k3", role: "refiner", model: "opus", harness: "Claude", machine: "mac", state: "idle" },
];

/** A plan's check: what has to be true, the command that proves it, and where it stands. */
export type Check = { doneWhen: string; provenBy: string; status: "passed" | "running" | "waiting" | "failed" };

/** The plans written so far, by issue key. An issue with no entry has no plan yet. */
export const plans: Record<string, Check[]> = {
  "radar#47": [
    { doneWhen: "Each channel in the side bar shows its unread count", provenBy: "cargo nextest run -p radar-ui unread_counts", status: "waiting" },
    { doneWhen: "Reading a channel clears its count", provenBy: "cargo nextest run -p radar-ui read_clears_count", status: "waiting" },
    { doneWhen: "Muted channels show no count", provenBy: "cargo nextest run -p radar-ui muted", status: "waiting" },
  ],
  "radar#44": [
    { doneWhen: "Signing in stores a user token in the system keyring", provenBy: "cargo nextest run -p radar-slack sign_in", status: "passed" },
    { doneWhen: "The token is read back after radar restarts", provenBy: "cargo nextest run -p radar-slack token_survives_restart", status: "running" },
    { doneWhen: "A revoked token sends the user back to sign-in", provenBy: "cargo nextest run -p radar-slack revoked", status: "waiting" },
  ],
  "radar#60": [
    { doneWhen: "radar reconnects within 5 s of the laptop waking", provenBy: "cargo nextest run -p radar-net wake_reconnect", status: "passed" },
    { doneWhen: "Messages sent while asleep arrive after reconnecting", provenBy: "cargo nextest run -p radar-net backlog", status: "passed" },
    { doneWhen: "No duplicate messages after reconnecting", provenBy: "cargo nextest run -p radar-net no_duplicates", status: "passed" },
    { doneWhen: "The status line shows Reconnecting while it waits", provenBy: "cargo nextest run -p radar-ui reconnecting", status: "passed" },
    { doneWhen: "A failed reconnect retries with backoff", provenBy: "cargo nextest run -p radar-net backoff", status: "running" },
  ],
  "radar#39": [
    { doneWhen: "Resizing on kitty keeps the screen's contents", provenBy: "cargo nextest run -p radar-term kitty_resize", status: "passed" },
    { doneWhen: "The screen clears once per resize, not once per row", provenBy: "cargo nextest run -p radar-term clear_once", status: "passed" },
  ],
  "mike#309": [
    { doneWhen: "The fleet page shows each fleet's cost in dollars", provenBy: "cargo nextest run -p mike-web fleet_cost", status: "passed" },
    { doneWhen: "Cost sums every seat's requests", provenBy: "cargo nextest run -p mike-store fleet_cost_sum", status: "passed" },
    { doneWhen: "A fleet with no requests shows $0.00", provenBy: "cargo nextest run -p mike-web fleet_cost_zero", status: "passed" },
  ],
  "ask-kit#71": [
    { doneWhen: "Every shot a kit runs is written to its journal", provenBy: "uv run pytest tests/test_journal.py", status: "passed" },
    { doneWhen: "The journal records the shot's exit status", provenBy: "uv run pytest tests/test_journal.py -k status", status: "passed" },
  ],
};

export const projects: Project[] = [
  {
    id: "radar", name: "radar", area: "temet",
    groups: ["radar slack", "radar terminal"],
    milestones: [{ name: "radar 0.4", due: "12 Dec" }, { name: "radar 0.5", due: "16 Jan" }],
    issues: [
      { key: "radar#47", title: "Show unread counts per channel in the side bar", stage: "refining", milestone: "radar 0.4", group: "radar slack", updated: "20 min ago", agents: ["a1"], checks: [0, 3] },
      { key: "radar#55", title: "Search messages across every connected workspace", stage: "working", milestone: "radar 0.5", group: "radar slack", updated: "1 min ago", agents: ["a2"] },
      { key: "radar#42", title: "Keep the cursor row when a message arrives", stage: "working", milestone: "radar 0.4", group: "radar terminal", updated: "26 min ago", agents: ["a7"] },
      { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart", stage: "in review", milestone: "radar 0.4", group: "radar slack", updated: "4 min ago", agents: ["a3"], checks: [1, 3], round: 2,
        needsYou: { took: "Refuse to store the token when the keyring is locked", before: "round 2 closes", cost: "medium" } },
      { key: "radar#58", title: "Mouse selection copies over OSC 52 inside tmux", stage: "in review", milestone: "radar 0.5", group: "radar terminal", updated: "8 min ago", agents: ["a8"], round: 2 },
      { key: "radar#51", title: "Slack channel list pages past 1,000 channels", stage: "with arbiter", milestone: "radar 0.4", group: "radar slack", updated: "11 min ago", agents: ["a4"], round: 2,
        needsYou: { took: "Page the channel list 200 at a time", before: "merge, in about 20 min", cost: "high" } },
      { key: "radar#60", title: "Reconnect after the laptop wakes from sleep", stage: "fixing", milestone: "radar 0.4", group: "radar terminal", updated: "3 min ago", agents: [], checks: [4, 5], round: 1 },
      { key: "radar#39", title: "Resize no longer clears the screen on kitty", stage: "done", milestone: "radar 0.4", group: "radar terminal", updated: "2 h ago", agents: [], checks: [2, 2], round: 1 },
    ],
  },
  {
    id: "mike", name: "mike", area: "temet",
    groups: ["mike capture"],
    milestones: [{ name: "mike 1.2", due: "5 Dec" }],
    issues: [
      { key: "mike#318", title: "Move the sessions page to /s and keep a redirect", stage: "working", milestone: "mike 1.2", group: "mike capture", updated: "6 min ago", agents: ["m1"],
        needsYou: { took: "Keep the old /sessions route as a redirect for one release", before: "the next release", cost: "low" } },
      { key: "mike#322", title: "Index tool output so search finds command text", stage: "in review", milestone: "mike 1.2", group: "mike capture", updated: "14 min ago", agents: ["m2"], round: 1 },
      { key: "mike#309", title: "Show cost per fleet on the fleet page", stage: "merging", milestone: "mike 1.2", group: "mike capture", updated: "2 min ago", agents: [], checks: [3, 3], round: 2 },
    ],
  },
  {
    id: "ask-kit", name: "ask-kit", area: "temet",
    groups: [],
    milestones: [{ name: "ask-kit 0.9", due: "20 Dec" }],
    issues: [
      { key: "ask-kit#71", title: "Journal every shot a kit runs", stage: "done", milestone: "ask-kit 0.9", group: "", updated: "1 d ago", agents: [], checks: [2, 2], round: 1 },
    ],
  },
  {
    id: "tether", name: "tether", area: "temet",
    groups: ["tether mail"],
    milestones: [{ name: "tether 0.3", due: "9 Jan" }],
    issues: [
      { key: "tether#88", title: "Deliver mail to a session that restarted", stage: "refining", milestone: "tether 0.3", group: "tether mail", updated: "40 min ago", agents: ["t1"] },
      { key: "tether#90", title: "Show unread mail count in the status line", stage: "new", milestone: "tether 0.3", group: "tether mail", updated: "1 h ago", agents: [] },
    ],
  },
];

export const agentById = (id: string) => agents.find((a) => a.id === id)!;
export const projectById = (id: string) => projects.find((p) => p.id === id)!;
