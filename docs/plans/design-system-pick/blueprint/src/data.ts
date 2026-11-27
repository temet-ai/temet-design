// One screen of temet-work, the same data for all three mockups.
// temet-work runs groups of coding-agent sessions through tickets: refine, work, review,
// check, merge, deploy. People read the agents' decisions afterwards and can overturn them.

export type Stage =
  | "refining" | "working" | "in review" | "with arbiter" | "checks" | "merging" | "deployed";

export const stages: Stage[] = ["refining", "working", "in review", "with arbiter", "checks", "merging", "deployed"];

export type Status = "ok" | "running" | "waiting" | "failed" | "idle";

export const areas = [
  {
    id: "temet", name: "temet",
    projects: [
      { id: "radar", name: "radar", icon: "terminal", waiting: 2 },
      { id: "mike", name: "mike", icon: "database", waiting: 1 },
      { id: "ask-kit", name: "ask-kit", icon: "search", waiting: 0 },
      { id: "tether", name: "tether", icon: "link", waiting: 0 },
    ],
  },
  {
    id: "guild", name: "guild",
    projects: [
      { id: "guild-ui", name: "guild-ui", icon: "layout", waiting: 1 },
      { id: "guild-api", name: "guild-api", icon: "server", waiting: 0 },
      { id: "guild-base", name: "guild-base", icon: "box", waiting: 0 },
    ],
  },
];

export const groups = [
  {
    id: "g1", name: "radar sign-in", milestone: "radar 0.4",
    agents: [
      { id: "a1", role: "refiner", runtime: "Claude", model: "opus", machine: "omit", status: "idle" as Status, on: "radar#47" },
      { id: "a2", role: "author", runtime: "Claude", model: "sonnet", machine: "omit", status: "running" as Status, on: "radar#44" },
      { id: "a3", role: "reviewer", runtime: "Codex", model: "gpt-5-codex", machine: "deus", status: "waiting" as Status, on: "radar#44" },
      { id: "a4", role: "arbiter", runtime: "Claude", model: "opus", machine: "omit", status: "idle" as Status, on: "—" },
    ],
  },
  {
    id: "g2", name: "guild checkout", milestone: "guild Q1",
    agents: [
      { id: "a5", role: "author", runtime: "Claude", model: "sonnet", machine: "mac", status: "running" as Status, on: "guild#212" },
      { id: "a6", role: "reviewer", runtime: "Claude", model: "opus", machine: "mac", status: "failed" as Status, on: "guild#209" },
    ],
  },
];

export const machines = [
  { name: "omit", slots: 4, used: 3 },
  { name: "deus", slots: 2, used: 1 },
  { name: "mac", slots: 2, used: 2 },
];

export const limits = [
  { account: "Claude", window: "5 hours", used: 62, resets: "14:20" },
  { account: "Claude", window: "7 days", used: 41, resets: "Mon 09:00" },
  { account: "Codex", window: "5 hours", used: 18, resets: "15:05" },
];

// The selected project: radar. Milestones, and issues in them, each at a stage.
export const project = {
  id: "radar", name: "radar", tracker: "GitHub temet-ai/radar", codeHost: "github.com/temet-ai/radar",
  milestones: [
    {
      name: "radar 0.4", due: "12 Dec", done: 7, total: 12,
      issues: [
        { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart", stage: "in review" as Stage, group: "radar sign-in", agent: "reviewer · Codex", updated: "4 min ago", round: 2 },
        { key: "radar#51", title: "Slack channel list pages past 1,000 channels", stage: "with arbiter" as Stage, group: "radar sign-in", agent: "arbiter · Claude", updated: "11 min ago", round: 3 },
        { key: "radar#47", title: "Show unread counts per channel in the side bar", stage: "refining" as Stage, group: "radar sign-in", agent: "refiner · Claude", updated: "20 min ago", round: 0 },
        { key: "radar#39", title: "Resize no longer clears the screen on kitty", stage: "deployed" as Stage, group: "radar sign-in", agent: "—", updated: "2 h ago", round: 1 },
        { key: "radar#42", title: "Keep the cursor row when a message arrives", stage: "checks" as Stage, group: "radar sign-in", agent: "author · Claude", updated: "26 min ago", round: 1 },
      ],
    },
    {
      name: "radar 0.5", due: "16 Jan", done: 0, total: 6,
      issues: [
        { key: "radar#55", title: "Search messages across every connected workspace", stage: "working" as Stage, group: "radar sign-in", agent: "author · Claude", updated: "1 min ago", round: 0 },
        { key: "radar#58", title: "Mouse selection copies over OSC 52 inside tmux", stage: "merging" as Stage, group: "radar sign-in", agent: "—", updated: "8 min ago", round: 2 },
      ],
    },
  ],
};

// The issue open in the right column.
export const issue = {
  key: "radar#44",
  title: "Signing in from radar stores a user token that outlives a restart",
  stage: "in review" as Stage,
  plan: {
    folder: "omit:~/work/radar-2",
    merge: "squash after CI and one approval",
    checks: [
      { doneWhen: "Signing in stores a user token in the system keyring", provenBy: "cargo nextest run -p radar-slack sign_in", status: "ok" as Status },
      { doneWhen: "The token is read back after radar restarts", provenBy: "restart radar, open #general", status: "running" as Status },
      { doneWhen: "A revoked token sends the user back to sign-in", provenBy: "cargo nextest run -p radar-slack revoked", status: "waiting" as Status },
    ],
  },
  pull: { number: 212, branch: "radar-44-keyring-token", ci: "ok" as Status, ciText: "CI passed in 3 m 12 s", additions: 184, deletions: 37, files: 6 },
  rounds: [
    {
      n: 1, by: "reviewer · Codex", verdict: "blocked",
      points: [
        { text: "The token is written to ~/.config in plain text when the keyring is locked.", reply: "Now refuses to store and asks to unlock the keyring.", resolved: true },
        { text: "No test for a revoked token.", reply: "Added radar-slack revoked.", resolved: true },
      ],
    },
    {
      n: 2, by: "reviewer · Codex", verdict: "in progress",
      points: [
        { text: "sign_in() swallows the keyring error and returns Ok(()).", reply: "", resolved: false },
      ],
    },
  ],
  decisions: [
    {
      id: "d1", by: "author · Claude", at: "10:41",
      took: "Store the token in the system keyring (Secret Service on Linux, Keychain on macOS)",
      weighed: ["Keyring", "Encrypted file in ~/.config", "Ask on every start"],
      why: "Survives restarts, needs no key of our own, and is where other desktop apps keep tokens.",
      overturnBefore: "the pull request merges",
    },
    {
      id: "d2", by: "arbiter · Claude", at: "10:52",
      took: "Refuse to store when the keyring is locked, rather than fall back to a file",
      weighed: ["Refuse and ask", "Fall back to a file"],
      why: "A plain-text fallback is the thing round 1 blocked.",
      overturnBefore: "round 2 closes",
    },
  ],
};

// "Needs you": decisions agents already made and acted on, for Dawid to read. Nothing waits on
// them; work carries on. Sorted by how costly they get to undo (soonest point of no return first).
export const needsYou = [
  { issue: "radar#51", by: "arbiter · Claude", took: "Page the channel list 200 at a time instead of loading all", overturnBefore: "merge, in about 20 min", cost: "high" },
  { issue: "guild#209", by: "reviewer · Claude", took: "Skip the flaky checkout end-to-end test for this pull request", overturnBefore: "deploy to staging", cost: "high" },
  { issue: "radar#44", by: "arbiter · Claude", took: "Refuse to store the token when the keyring is locked", overturnBefore: "round 2 closes", cost: "medium" },
  { issue: "mike#318", by: "author · Claude", took: "Keep the old /sessions route as a redirect for one release", overturnBefore: "the next release", cost: "low" },
];
