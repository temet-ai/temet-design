// One screen of temet-work, the radar project, in the design system's own types.
// temet-work runs groups of coding-agent sessions through tickets: refine, work, review,
// check, merge, deploy. People read the agents' decisions afterwards and can overturn them.
import type {
  GroupListGroup, IssueDecision, IssuePlan, IssuePullRequest, IssueSummary, MeterListItem, NeedsYouDecision, ReviewRound, SideNavArea, StageName,
} from "@temet-ai/design";

/** The areas and their projects, with the name of each project's icon. Only radar has data. */
export const areas: (Omit<SideNavArea, "projects"> & { projects: (Omit<SideNavArea["projects"][number], "icon"> & { icon: string })[] })[] = [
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

export const groups: GroupListGroup[] = [
  {
    id: "g1", name: "radar slack", note: "radar 0.4, 0.5",
    agents: [
      { id: "a1", role: "refiner", where: "omit · opus", detail: "Claude · omit · opus", status: "running" },
      { id: "a2", role: "author", where: "omit · sonnet", detail: "Claude · omit · sonnet", status: "running" },
      { id: "a3", role: "reviewer", where: "deus · gpt-5-codex", detail: "Codex · deus · gpt-5-codex", status: "running" },
      { id: "a4", role: "arbiter", where: "omit · opus", detail: "Claude · omit · opus", status: "running" },
    ],
  },
  {
    id: "g3", name: "radar terminal", note: "radar 0.4, 0.5",
    agents: [
      { id: "a7", role: "author", where: "deus · sonnet", detail: "Claude · deus · sonnet", status: "running" },
      { id: "a8", role: "reviewer", where: "omit · gpt-5-codex", detail: "Codex · omit · gpt-5-codex", status: "running" },
    ],
  },
  {
    id: "g2", name: "guild checkout", note: "guild Q1",
    agents: [
      { id: "a5", role: "author", where: "mac · sonnet", detail: "Claude · mac · sonnet", status: "running" },
      { id: "a6", role: "reviewer", where: "mac · opus", detail: "Claude · mac · opus", status: "failed" },
    ],
  },
];

export const machines: MeterListItem[] = [
  { id: "omit", label: "omit", value: 3 / 4, reading: "3 / 4 slots", barLabel: "omit build slots in use" },
  { id: "deus", label: "deus", value: 1 / 2, reading: "1 / 2 slots", barLabel: "deus build slots in use" },
  { id: "mac", label: "mac", value: 2 / 2, reading: "2 / 2 slots", barLabel: "mac build slots in use" },
];

export const limits: MeterListItem[] = [
  { id: "claude-5h", label: "Claude 5 h", value: 0.62, reading: "62%", note: "resets 14:20", barLabel: "Claude 5 hours use" },
  { id: "claude-7d", label: "Claude 7 d", value: 0.41, reading: "41%", note: "resets Mon 09:00", barLabel: "Claude 7 days use" },
  { id: "codex-5h", label: "Codex 5 h", value: 0.18, reading: "18%", note: "resets 15:05", barLabel: "Codex 5 hours use" },
];

type Milestone = { name: string; due: string; done: number; total: number; issues: (IssueSummary & { round: number })[] };

// The selected project: radar. Milestones, and issues in them, each at a stage.
export const project: { id: string; name: string; tracker: string; codeHost: string; milestones: Milestone[] } = {
  id: "radar", name: "radar", tracker: "github.com/temet-ai/radar/issues", codeHost: "github.com/temet-ai/radar",
  milestones: [
    {
      name: "radar 0.4", due: "12 Dec", done: 1, total: 5,
      issues: [
        { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart", stage: "in review", group: "radar slack", agent: "reviewer · Codex", updated: "4 min ago", round: 2 },
        { key: "radar#51", title: "Slack channel list pages past 1,000 channels", stage: "with arbiter", group: "radar slack", agent: "arbiter · Claude", updated: "11 min ago", round: 2 },
        { key: "radar#47", title: "Show unread counts per channel in the side bar", stage: "refining", group: "radar slack", agent: "refiner · Claude", updated: "20 min ago", round: 0 },
        { key: "radar#39", title: "Resize no longer clears the screen on kitty", stage: "deployed", group: "radar terminal", updated: "2 h ago", round: 1 },
        { key: "radar#42", title: "Keep the cursor row when a message arrives", stage: "working", group: "radar terminal", agent: "author · Claude", updated: "26 min ago", round: 0 },
      ],
    },
    {
      name: "radar 0.5", due: "16 Jan", done: 0, total: 2,
      issues: [
        { key: "radar#55", title: "Search messages across every connected workspace", stage: "working", group: "radar slack", agent: "author · Claude", updated: "1 min ago", round: 0 },
        { key: "radar#58", title: "Mouse selection copies over OSC 52 inside tmux", stage: "in review", group: "radar terminal", agent: "reviewer · Codex", updated: "8 min ago", round: 2 },
      ],
    },
  ],
};

// The issue open in the right column.
export const issue: {
  key: string; title: string; stage: StageName; plan: IssuePlan; pull: IssuePullRequest; rounds: ReviewRound[]; decisions: (IssueDecision & { overturnBefore: string })[];
} = {
  key: "radar#44",
  title: "Signing in from radar stores a user token that outlives a restart",
  stage: "in review",
  plan: {
    folder: "omit:~/work/radar-2",
    merge: "squash after CI and one approval",
    checks: [
      { doneWhen: "Signing in stores a user token in the system keyring", provenBy: "cargo nextest run -p radar-slack sign_in", status: "passed" },
      { doneWhen: "The token is read back after radar restarts", provenBy: "cargo nextest run -p radar-slack token_survives_restart", status: "running" },
      { doneWhen: "A revoked token sends the user back to sign-in", provenBy: "cargo nextest run -p radar-slack revoked", status: "waiting" },
    ],
  },
  pull: { number: 212, branch: "radar-44-keyring-token", ci: "passed", ciText: "CI passed in 3 m 12 s", additions: 184, deletions: 37, files: 6 },
  rounds: [
    {
      round: 1, by: "reviewer · Codex", status: "blocked",
      points: [
        { text: "The token is written to ~/.config in plain text when the keyring is locked.", reply: "Now refuses to store and asks to unlock the keyring.", resolved: true },
        { text: "No test for a revoked token.", reply: "Added radar-slack revoked.", resolved: true },
      ],
    },
    {
      round: 2, by: "reviewer · Codex", status: "inProgress",
      points: [{ text: "sign_in() swallows the keyring error and returns Ok(()).", resolved: false }],
    },
  ],
  decisions: [
    {
      id: "d1", by: "author · Claude", at: "10:41",
      took: "Store the token in the system keyring (Secret Service on Linux, Keychain on macOS)",
      weighed: ["Keyring", "Encrypted file in ~/.config", "Ask on every start"],
      why: "Survives restarts, needs no key of our own, and is where other desktop apps keep tokens.",
      options: [{ id: "file", label: "Encrypted file in ~/.config" }, { id: "ask", label: "Ask on every start" }],
      overturnBefore: "the pull request merges",
    },
    {
      id: "d2", by: "arbiter · Claude", at: "10:52",
      took: "Refuse to store the token when the keyring is locked rather than fall back to a file",
      weighed: ["Refuse and ask", "Fall back to a file"],
      why: "A plain-text fallback is the thing round 1 blocked.",
      options: [{ id: "file", label: "Fall back to a file" }],
      overturnBefore: "round 2 closes",
    },
  ],
};

/** Plans for issues other than radar#44 that have one so far. */
export const plans: Record<string, IssuePlan> = {
  "radar#47": {
    folder: "omit:~/work/radar-3",
    merge: "squash after CI and one approval",
    checks: [
      { doneWhen: "Each channel in the side bar shows its unread count", provenBy: "cargo nextest run -p radar-ui unread_counts", status: "waiting" },
      { doneWhen: "Reading a channel clears its count", provenBy: "cargo nextest run -p radar-ui read_clears_count", status: "waiting" },
      { doneWhen: "Muted channels show no count", provenBy: "cargo nextest run -p radar-ui muted", status: "waiting" },
    ],
  },
};

/** The pull request and review rounds of issues other than radar#44 that have been reviewed. */
export const reviews: Record<string, { pull: IssuePullRequest; rounds: ReviewRound[] }> = {
  "radar#51": {
    pull: { number: 214, branch: "radar-51-channel-paging", ci: "passed", ciText: "CI passed in 2 m 48 s", additions: 96, deletions: 21, files: 4 },
    rounds: [
      {
        round: 1, by: "reviewer · Codex", status: "blocked",
        points: [{ text: "Loading every channel takes 40 s at 3,000 channels.", reply: "Pages the list 200 at a time.", resolved: true }],
      },
      {
        round: 2, by: "reviewer · Codex", status: "blocked",
        points: [{ text: "Channels on later pages are missing from search until they load.", reply: "Search asks the server, so it finds them.", resolved: false }],
      },
    ],
  },
  "radar#58": {
    pull: { number: 219, branch: "radar-58-osc52-tmux", ci: "running", ciText: "CI running, 1 m 05 s so far", additions: 58, deletions: 9, files: 3 },
    rounds: [
      {
        round: 1, by: "reviewer · Codex", status: "blocked",
        points: [{ text: "Copies nothing when tmux has set-clipboard off.", reply: "Falls back to tmux's own paste buffer.", resolved: true }],
      },
      { round: 2, by: "reviewer · Codex", status: "inProgress", points: [{ text: "No test for a selection longer than 100 kB.", resolved: false }] },
    ],
  },
  "radar#39": {
    pull: { number: 203, branch: "radar-39-kitty-resize", ci: "passed", ciText: "CI passed in 2 m 31 s", additions: 22, deletions: 6, files: 2 },
    rounds: [{ round: 1, by: "reviewer · Claude", status: "passed", points: [{ text: "Clears once per resize, not once per row.", resolved: true }] }],
  },
};

/** The project each needsYou row belongs to, by id, so the side nav counts what waits on the person. */
export const needProject: Record<string, string> = { n1: "radar", n2: "guild-ui", n3: "radar", n5: "radar", n4: "mike" };

/** Rows of needsYou that are the same decision as one in radar#44's pane, by id. Overturning
 *  either overturns both. */
export const sameDecision: Record<string, string> = { n3: "d2", n5: "d1" };

// Decisions agents already made and acted on, for the person to read. Nothing waits on them; work
// carries on. Sorted by how costly they get to undo, soonest point of no return first.
export const needsYou: NeedsYouDecision[] = [
  {
    id: "n1", issue: "radar#51", by: "arbiter · Claude", took: "Page the channel list 200 at a time instead of loading all", overturnBefore: "merge, in about 20 min", cost: "high",
    options: [{ id: "all", label: "Load every channel at once" }, { id: "scroll", label: "Load channels as the list scrolls" }],
  },
  {
    id: "n2", issue: "guild#209", by: "reviewer · Claude", took: "Skip the flaky checkout end-to-end test for this pull request", overturnBefore: "deploy to staging", cost: "high",
    options: [{ id: "retry", label: "Run the test and retry it once on failure" }, { id: "hold", label: "Hold the pull request until the test is fixed" }],
  },
  {
    id: "n3", issue: "radar#44", by: "arbiter · Claude", took: "Refuse to store the token when the keyring is locked rather than fall back to a file", overturnBefore: "round 2 closes", cost: "medium",
    options: [{ id: "file", label: "Fall back to a file" }],
  },
  {
    id: "n5", issue: "radar#44", by: "author · Claude", took: "Store the token in the system keyring (Secret Service on Linux, Keychain on macOS)", overturnBefore: "the pull request merges", cost: "medium",
    options: [{ id: "file", label: "Encrypted file in ~/.config" }, { id: "ask", label: "Ask on every start" }],
  },
  {
    id: "n4", issue: "mike#318", by: "author · Claude", took: "Keep the old /sessions route as a redirect for one release", overturnBefore: "the next release", cost: "low",
    options: [{ id: "remove", label: "Remove the old route now" }, { id: "two", label: "Keep the redirect for two releases" }],
  },
];
