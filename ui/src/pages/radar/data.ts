// One project in temet-work, in the shape of temet-work's own view on 28 Nov: one project and
// no areas, one group, four milestones, 53 open issues (43 of them in a milestone the group does
// not take), 33 open decisions on 7 issues, plan checks on 26 issues, and 324 agents in the record.
// The names are made up.
import type { PlanCheck, ReviewRound, StageName, UndoCost } from "@temet-ai/design";

export type Stage = StageName;
/** A plan check's state; undefined until the check has run once. */
export type CheckState = PlanCheck["status"];
export type Cost = UndoCost;
export type Check = PlanCheck;
export type Review = ReviewRound;

export interface Issue {
  key: string;
  title: string;
  stage: Stage;
  /** The review round, from 1; 0 before the first review. */
  round: number;
  milestone: string;
  /** The group that holds it; null for a new issue no group has taken. */
  group: string | null;
  dependsOn: string[];
  pull: { number: number; merged: boolean } | null;
  /** Whether the pull request's checks passed; null when there is no pull request. */
  checksOk: boolean | null;
  updated: string;
  checks: Check[];
  reviews: Review[];
}

export interface Decision {
  id: number;
  issue: string;
  by: string;
  question: string;
  options: string[];
  /** The option the agent took, as an index into options. */
  chosen: number;
  reason: string;
  cost: Cost;
  /** The point after which overturning costs more. */
  point: string;
  /** The option a person chose instead, once overturned. */
  overturnedTo: number | null;
  overturnReason: string;
}

export interface Agent {
  id: string;
  role: "refiner" | "author" | "reviewer" | "investigator" | "arbiter";
  issue: string;
  machine: string;
  model: string | null;
  state: "working" | "idle" | "blocked" | "ended";
  /** What it is doing, as the daemon reports it. */
  doing: string;
  started: string;
}

export const project = {
  id: "clacks",
  name: "clacks",
  tracker: "GitHub grand-trunk/clacks",
  issuesUrl: "https://github.com/grand-trunk/clacks/issues",
  codeHost: "github.com/grand-trunk/clacks",
  area: null as string | null,
};

/** In the tracker's order. A milestone with nothing open is counted, not listed. */
export const milestones = [
  { id: "0.4", done: 24, total: 29 },
  { id: "0.5", done: 40, total: 45 },
  { id: "Backlog", done: 1, total: 44 },
  { id: "0.3", done: 6, total: 6 },
];

export const group = { id: "grand-trunk", name: "grand-trunk", milestones: ["0.4", "0.5"], refiningAtOnce: 2 };

/**
 * Other projects for the left column, made up, in two areas: clacks in ankh-morpork beside two
 * more, and the watch's two. Only `projects` stories show them; the real view had one project.
 */
export const otherAreas = [
  { id: "ankh-morpork", name: "ankh-morpork", projects: [{ id: "semaphore-hub", name: "semaphore-hub", waiting: 2 }, { id: "tower-rota", name: "tower-rota" }] },
  { id: "watch", name: "watch", projects: [{ id: "pseudopolis-yard", name: "pseudopolis-yard", waiting: 1 }, { id: "duty-roster", name: "duty-roster" }] },
];

/** Done issues, counted and not listed. */
export const doneCount = 91;
/** Agents in the record that have ended. */
export const endedAgents = 324;

// ---------- Plan checks ----------

const longDoneWhen =
  "A message sent from Ankh-Morpork to Genua over the eight towers of the coast line arrives with the X-Clacks-Overhead field exactly as the sending tower set it: the same value, in the same position in the header, with no extra spaces and no second copy of the field. This holds when the message is rerouted by the Hub after it has left the first tower, when it waits at any tower during fog and is sent on later, when a tower on the way restarts while the message is in its queue, and when a tower on the way still speaks the old signal box protocol, as the three Lancre towers do. A message that arrives at a tower with an empty overhead value is passed on with the empty value kept, not dropped and not replaced, because that is what the Quirm towers send after a restart. A message that arrives with no overhead field at all is passed on without one. None of these cases writes a warning to the tower log, and the relay's log line for a hop shows the overhead it copied at debug level only.";

const featuredChecks: Check[] = [
  { doneWhen: longDoneWhen, provenBy: "cargo nextest run -p clacks-network overhead_survives_eight_towers overhead_survives_reroute overhead_survives_fog overhead_survives_restart overhead_survives_signal_box", status: "passed" },
  { doneWhen: "A message that passes through four towers keeps its overhead.", provenBy: "cargo nextest run -p clacks-network overhead_four_towers", status: "passed" },
  { doneWhen: "The relay copies the overhead in its send step, so every route, including a reroute by the Hub, passes through the copy. The receive step no longer touches the field.", provenBy: "cargo nextest run -p clacks-relay send_step_copies_overhead; grep shows no write to the overhead field in receive.rs", status: "passed" },
  {
    doneWhen: "An empty overhead value is passed on as an empty value. The copy code treats an empty string and a missing field as two different cases, and each has its own test, because the Quirm towers send an empty value for the first hour after a restart and a change that merged the two cases would drop the field for exactly those towers.",
    provenBy: "cargo nextest run -p clacks-relay empty_overhead_kept missing_overhead_not_added",
    status: "failed",
  },
  { doneWhen: "A message with no overhead field is passed on without one; no tower adds the network default.", provenBy: "cargo nextest run -p clacks-relay missing_overhead_not_added", status: "passed" },
  {
    doneWhen: "The three Lancre towers that still speak the old signal box protocol pass the overhead on as well. Their path keeps the old copy function, which now has a test of its own, and a comment above it names clacks#247 as the issue that retires it together with the protocol.",
    provenBy: "cargo nextest run -p clacks-signal-box overhead_kept_on_old_protocol",
    status: "running",
  },
  {
    doneWhen: "The relay's log line for a hop shows the overhead at debug level and is absent at info. At info a tower's log grows by no more lines per message than it did before the change, measured over an hour of the recorded Ankh-Morpork traffic replayed through a test tower.",
    provenBy: "scripts/replay-traffic --line ankh-morpork --hours 1 --level info, then compare line counts with the run on main; the counts must match to the line",
    status: "waiting",
  },
  { doneWhen: "No setting turns the copy off on any tower.", provenBy: "grep for overhead in the tower config schema finds no key", status: "passed" },
  {
    doneWhen: "A tower that restarts while a message waits in its queue sends the message on with its overhead after the restart. The queue file written before the restart and read after it keeps the field, and a queue file written by the version before this change, which has no field for it, is read without an error and its messages are sent on without an overhead.",
    provenBy: "cargo nextest run -p clacks-relay queue_survives_restart queue_reads_old_format; the old-format queue file is checked in under tests/data/queue-0.3.bin",
    status: "waiting",
  },
  {
    doneWhen: "Messages already sent without their overhead are left as they are; the change only affects messages sent after it is deployed, and the release note says so in one line.",
    provenBy: "CHANGELOG.md has the line under 0.4; no migration in the pull request",
    status: "waiting",
  },
  {
    doneWhen: "The end-to-end run on the test network sends 200 messages from Ankh-Morpork to Genua with fog on two towers and a restart on one, and every message arrives with its overhead. The run takes under four minutes, so it stays in the default test suite.",
    provenBy: "cargo nextest run -p clacks-network e2e_coast_line --run-ignored all; the run time is printed at the end and must be under 240 s on the test machine",
    status: "waiting",
  },
  { doneWhen: "The operators' handbook page on headers says the overhead is kept on every hop.", provenBy: "docs/handbook/headers.md, read in review", status: "waiting" },
];

/** A plan for an issue with no plan written out here: checks in the shape refiners write. */
function planFor(key: string, title: string, n: number, state: (i: number) => CheckState): Check[] {
  const slug = title.toLowerCase().replace(/[^a-z ]/g, "").split(" ").slice(0, 3).join("_");
  const pool: [string, string][] = [
    [`${title}: the case the issue describes no longer happens on the test network.`, `cargo nextest run -p clacks-network ${slug}`],
    [
      `A test that fails on main and passes on the branch shows the change for ${key}. It runs in the default suite, starts real tower processes rather than calling the changed function directly, and finishes in under a minute on the test machine, so it is not marked ignored.`,
      `cargo nextest run -p clacks-network ${slug}_regression`,
    ],
    [
      "The status page shows the change for every tower on the line, checked against the Ankh-Morpork to Sto Lat line in the test network, and the page still loads in under a second with all 112 towers listed.",
      "npm run e2e -- status-page; the timing is printed per page load",
    ],
    [
      "Nothing changes for the three Lancre towers that still speak the old signal box protocol: their traffic before and after the change is the same, message for message, over an hour of recorded traffic.",
      "scripts/replay-traffic --line lancre --hours 1 on main and on the branch, then diff the two outputs; the diff must be empty",
    ],
    [
      "Tower config written by 0.3 is read without an error and keeps every setting it had. A new key added by this change has a default that leaves a tower behaving as it does today, so a tower that is not upgraded and a tower that is upgraded but not configured send the same traffic.",
      "cargo nextest run -p clacks-config reads_0_3_config default_keeps_behaviour",
    ],
    ["The operators' handbook names the change on the page operators read for it.", "docs/handbook, read in review"],
    [
      "A tower that restarts in the middle of the change's work picks it up again where it stopped, with no message lost and none sent twice. This is checked with a restart at each of the points where the relay writes its queue file, not only at the start and the end.",
      `cargo nextest run -p clacks-relay ${slug}_restart_at_each_write`,
    ],
    [
      "The change adds no log line at info level. At debug, each new line names the tower, the line and the message id, so an operator can follow one message through the log.",
      "grep the diff for info! and warn!; read the debug lines in review",
    ],
    ["CHANGELOG.md has one line for the change under its milestone.", "CHANGELOG.md, read in review"],
    [
      "The Hub's view of the network is the same before and after the change when no tower is affected by it: the same routes, the same rates, the same towers marked up and down, over a day of recorded traffic.",
      "scripts/replay-traffic --hub --hours 24, then compare the route tables written at the end of each run",
    ],
  ];
  return Array.from({ length: n }, (_, i) => {
    const [doneWhen, provenBy] = pool[i % pool.length];
    return { doneWhen, provenBy, status: state(i) };
  });
}

const notRun = (): CheckState => undefined;

// ---------- Issues ----------

type Row = [key: string, title: string, stage: Stage, round: number, milestone: string, group: string | null, updated: string, checks: number, dependsOn?: string[]];

// The 53 open issues, in milestone order and then the tracker's order.
const rows: Row[] = [
  ["clacks#212", "Relays drop the GNU overhead when a message passes through more than three towers", "fixing", 1, "0.4", "grand-trunk", "6 min ago", 12],
  ["clacks#215", "Tower status page shows a relay as up for a minute after its shutters jam", "working", 0, "0.4", "grand-trunk", "14 min ago", 8],
  ["clacks#219", "Night lamps switch on by the clock instead of the light reading at each tower", "ready", 0, "0.4", "grand-trunk", "2 h ago", 7, ["clacks#215"]],
  ["clacks#224", "Codebook import rejects a page with more than 64 codes", "new", 0, "0.4", null, "9 h ago", 0],
  ["clacks#226", "Operators' rota sends two people to Sto Lat tower on the same night shift when one swaps a day off", "new", 0, "0.4", null, "11 h ago", 0],
  ["clacks#201", "Messages queued during fog are sent in the wrong order when the fog lifts", "in review", 2, "0.5", "grand-trunk", "3 min ago", 10],
  ["clacks#203", "Billing counts a relayed message twice when the hop crosses from Grand Trunk to a private line", "in review", 1, "0.5", "grand-trunk", "21 min ago", 9],
  ["clacks#207", "Add a per-tower message rate so the Hub can route around a slow tower", "ready", 0, "0.5", "grand-trunk", "1 h ago", 16, ["clacks#201"]],
  ["clacks#208", "Shutter driver retries a failed frame forever and blocks the line behind it", "ready", 0, "0.5", "grand-trunk", "1 h ago", 9],
  ["clacks#210", "Message search times out on a tower log with more than a million lines", "ready", 0, "0.5", "grand-trunk", "3 h ago", 13],
  ["clacks#160", "Show which operator sent a message in the relay log", "ready", 0, "Backlog", "grand-trunk", "4 h ago", 5],
  ["clacks#162", "Export a day's traffic for one tower as CSV", "ready", 0, "Backlog", "grand-trunk", "4 h ago", 5],
  ["clacks#165", "Tower config reload loses the line speed setting until the next restart of the relay daemon", "ready", 0, "Backlog", "grand-trunk", "5 h ago", 7, ["clacks#160"]],
  ["clacks#168", "Warn when a tower's codebook is older than the Hub's", "ready", 0, "Backlog", "grand-trunk", "5 h ago", 7],
  ["clacks#171", "Split the relay daemon's log into one file per line so Lancre's two lines can be read apart", "ready", 0, "Backlog", "grand-trunk", "5 h ago", 8, ["clacks#160"]],
  ["clacks#173", "Let a tower run in receive-only mode during repairs", "ready", 0, "Backlog", "grand-trunk", "6 h ago", 8],
  ["clacks#176", "Message ids collide after 65,535 messages in one day on the Ankh-Morpork to Sto Lat line", "ready", 0, "Backlog", "grand-trunk", "6 h ago", 9],
  ["clacks#178", "Route around a tower that has not answered for five minutes instead of waiting for an operator", "ready", 0, "Backlog", "grand-trunk", "6 h ago", 9, ["clacks#207"]],
  ["clacks#180", "Keep the last 30 days of tower logs and delete the rest", "ready", 0, "Backlog", "grand-trunk", "7 h ago", 9, ["clacks#171"]],
  ["clacks#183", "Status page lists towers in insertion order instead of along the line", "ready", 0, "Backlog", "grand-trunk", "7 h ago", 9],
  ["clacks#185", "Rate-limit the Hub's health check so a slow tower is not asked twice a second", "ready", 0, "Backlog", "grand-trunk", "7 h ago", 10, ["clacks#207"]],
  ["clacks#187", "Store the operators' rota in the database instead of the shared spreadsheet", "ready", 0, "Backlog", "grand-trunk", "8 h ago", 10],
  ["clacks#189", "A message to Genua that waits more than a day at Quirm is dropped without telling the sender", "ready", 0, "Backlog", "grand-trunk", "8 h ago", 10, ["clacks#201", "clacks#208"]],
  ["clacks#190", "Add a dry-run mode to the codebook import that lists what would change", "ready", 0, "Backlog", "grand-trunk", "8 h ago", 11, ["clacks#224"]],
  ["clacks#192", "Show a tower's weather reading next to its status so fog delays have a visible cause", "ready", 0, "Backlog", "grand-trunk", "9 h ago", 13, ["clacks#183"]],
  ["clacks#194", "Count the hops of each message and refuse one that loops between two towers more than twice", "ready", 0, "Backlog", "grand-trunk", "9 h ago", 15, ["clacks#212"]],
  ["clacks#196", "Relay daemon starts before the shutter driver is ready and logs a page of errors on every boot", "ready", 0, "Backlog", "grand-trunk", "10 h ago", 16],
  ["clacks#198", "Let the Hub pause one line without stopping the whole network", "ready", 0, "Backlog", "grand-trunk", "10 h ago", 8, ["clacks#207"]],
  ["clacks#228", "Translate the status page into Überwaldean", "new", 0, "Backlog", null, "10 h ago", 0],
  ["clacks#229", "Operators see a message's priority only once it is on the shutters, so urgent ones wait behind routine traffic", "new", 0, "Backlog", null, "11 h ago", 0],
  ["clacks#230", "Pigeon fallback for lines that are down longer than a day", "new", 0, "Backlog", null, "11 h ago", 0],
  ["clacks#231", "Record the reason an operator gives when a message is held back", "new", 0, "Backlog", null, "11 h ago", 0],
  ["clacks#232", "Status page refresh button reloads the whole page instead of the tower list", "new", 0, "Backlog", null, "12 h ago", 0],
  ["clacks#233", "Sign each message with the sending tower's key so a forged relay can be spotted at the Hub", "new", 0, "Backlog", null, "12 h ago", 0],
  ["clacks#234", "Lancre tower clock drifts four minutes a week and stamps messages late", "new", 0, "Backlog", null, "12 h ago", 0],
  ["clacks#235", "Add the Pseudopolis line to the network map", "new", 0, "Backlog", null, "12 h ago", 0],
  ["clacks#236", "Show how long each message spent at each tower on its way", "new", 0, "Backlog", null, "13 h ago", 0],
  ["clacks#237", "Codebook editor loses unsaved codes when the session times out", "new", 0, "Backlog", null, "13 h ago", 0],
  ["clacks#238", "Send the daily traffic report at dawn, not midnight, when the night shift has gone home and nobody reads it", "new", 0, "Backlog", null, "13 h ago", 0],
  ["clacks#239", "Billing rounds a half-word message up to a full word on private lines only", "new", 0, "Backlog", null, "13 h ago", 0],
  ["clacks#240", "Alert the Hub when a tower's shutter count drops below what the line speed needs", "new", 0, "Backlog", null, "14 h ago", 0],
  ["clacks#241", "Let operators mark a tower as under repair from the status page", "new", 0, "Backlog", null, "14 h ago", 0],
  ["clacks#242", "Make the relay daemon's config file the only source of line speeds", "new", 0, "Backlog", null, "14 h ago", 0],
  ["clacks#243", "Upgrade the shutter driver's serial library, which no longer builds on the new Genua towers", "new", 0, "Backlog", null, "14 h ago", 0],
  ["clacks#244", "Store a message's GNU overhead in the archive as well as on the line", "new", 0, "Backlog", null, "14 h ago", 0],
  ["clacks#245", "Show operators a count of messages waiting at their tower", "new", 0, "Backlog", null, "15 h ago", 0],
  ["clacks#246", "Tower log viewer freezes the browser on a log over 50 MB", "new", 0, "Backlog", null, "15 h ago", 0],
  ["clacks#247", "Retire the old signal box protocol once every tower runs the new relay daemon", "new", 0, "Backlog", null, "15 h ago", 0],
  ["clacks#248", "Add a test line between two spare towers so changes can be tried without touching paid traffic", "new", 0, "Backlog", null, "15 h ago", 0],
  ["clacks#249", "Sto Lat to Ankh-Morpork messages arrive with every second line break removed", "new", 0, "Backlog", null, "15 h ago", 0],
  ["clacks#250", "Measure the time from a message's arrival at the Hub to its first shutter frame and show it per line on the status page", "new", 0, "Backlog", null, "15 h ago", 0],
  ["clacks#251", "Operators' handbook still names the old Genua line codes", "new", 0, "Backlog", null, "15 h ago", 0],
  ["clacks#252", "Add a second Hub at Pseudopolis that takes over when Ankh-Morpork's goes quiet", "new", 0, "Backlog", null, "15 h ago", 0],
];

const checkStates: Record<string, (i: number) => CheckState> = {
  "clacks#201": (i) => (i < 6 ? "passed" : i === 6 ? "running" : "waiting"),
  "clacks#203": (i) => (i < 2 ? "passed" : i === 2 ? "running" : "waiting"),
  "clacks#215": (i) => (i < 1 ? "running" : "waiting"),
};

const pulls: Record<string, { number: number; merged: boolean }> = {
  "clacks#212": { number: 318, merged: false },
  "clacks#201": { number: 314, merged: false },
  "clacks#203": { number: 316, merged: false },
};

const reviews: Record<string, Review[]> = {
  "clacks#212": [
    {
      round: 1,
      by: "reviewer-73",
      status: "blocked",
      points: [
        { text: "No test for an empty overhead value. The Quirm towers send one after a restart, and the copy code treats it apart from a missing field.", reply: "Added empty_overhead_kept; it fails on the branch and I am fixing the copy.", resolved: false },
        { text: "The new log line for each hop is at info, which adds about 40,000 lines a day on the Ankh-Morpork line.", resolved: false },
      ],
    },
  ],
  "clacks#201": [
    {
      round: 1,
      by: "reviewer-62",
      status: "blocked",
      points: [{ text: "No test with fog on more than one tower, which is the case operators reported.", reply: "Added fog_on_three_towers.", resolved: true }],
    },
    { round: 2, by: "reviewer-74", status: "inProgress", points: [] },
  ],
};

export const issues: Issue[] = rows.map(([key, title, stage, round, milestone, grp, updated, n, dependsOn = []]) => ({
  key,
  title,
  stage,
  round,
  milestone,
  group: grp,
  dependsOn,
  pull: pulls[key] ?? null,
  checksOk: key in pulls ? key !== "clacks#212" : null,
  updated,
  checks: key === "clacks#212" ? featuredChecks : n ? planFor(key, title, n, checkStates[key] ?? notRun) : [],
  reviews: reviews[key] ?? [],
}));

// ---------- Decisions ----------

type D = [by: string, cost: Cost, question: string, options: string[], chosen: number, reason: string];

const decisionsBy: Record<string, D[]> = {
  "clacks#212": [
    ["refiner-66", "low", "Which towers does the fix cover: every tower, or only those on lines longer than three hops?", ["Every tower", "Only towers on lines longer than three hops"], 0,
      "The overhead is dropped in the relay code that every tower runs, and nothing in it is specific to long lines. Fixing it only on long lines would need a second code path and would leave the bug in place for the day a short line grows a fourth tower."],
    ["refiner-66", "low", "How many towers should the end-to-end test send a message through?", ["4", "8", "12"], 1,
      "Four is the smallest count that shows the bug, but the Ankh-Morpork to Genua line has eight towers and is the longest in use. Eight covers both without making the test slower than the rest of the suite; twelve added forty seconds and covered no line that exists."],
    ["refiner-66", "medium", "Should messages already sent without their overhead be repaired, or left as they are?", ["Repair them from the sending tower's log", "Leave them and fix only new messages"], 1,
      "The sending tower's log keeps the overhead for seven days, so a repair is possible, but it means rewriting messages that operators may already have read out. Leaving them affects about 300 messages a day until the fix ships, and none of them carry anything but the header. A repair can be its own issue if the Hub wants one."],
    ["refiner-66", "low", "Which header field should carry the overhead across a hop?", ["The existing X-Clacks-Overhead field", "A new field in the relay envelope"], 0,
      "Every tower already reads X-Clacks-Overhead; the bug is that the relay forgets to copy it. A new envelope field would need every tower upgraded at once."],
    ["refiner-66", "low", "Where should the regression test live?", ["In the relay crate's own tests", "In the network tests that start real towers"], 1,
      "The bug only shows when a message crosses real tower processes. The relay crate's tests call the copy function directly and passed the whole time the bug was in place."],
    ["refiner-66", "low", "What should a tower do with an incoming message that has no overhead at all?", ["Pass it on unchanged", "Add the overhead from the network default", "Refuse it"], 0,
      "Some private lines never set the overhead, and adding one would change messages the sender wrote. Refusing them would break those lines today over a header nobody on them asked for."],
    ["author-71", "low", "Copy the overhead in the relay's receive step or its send step?", ["Receive step", "Send step"], 1,
      "The send step already builds the outgoing envelope and is the one place every route passes through. Copying in the receive step would miss messages the Hub reroutes after they arrive, which is how the fourth-tower case loses it."],
    ["author-71", "low", "Keep the old copy function for the signal box protocol, or remove it?", ["Keep it until the old protocol is retired", "Remove it now"], 0,
      "Three towers on the Lancre line still speak the old signal box protocol, and that path uses the old function. Removing it would need those towers moved first, which is clacks#247."],
    ["author-71", "medium", "Should the fix ship behind a setting so a tower can turn it off?", ["Yes, on by default", "No setting"], 1,
      "A setting would let one tower drop the overhead again, which is the bug. The change copies one field and has a test across eight towers; if it misbehaves, reverting the commit is quicker than finding which towers turned a setting off."],
    ["reviewer-73", "low", "Is the missing test for an empty overhead value a blocking point?", ["Block until it is added", "Note it and pass"], 0,
      "An empty value is what the Quirm towers send after a restart, and the copy code treats an empty string and a missing field differently. Without a test the next change to that code can bring the bug back for exactly those towers."],
    ["reviewer-73", "low", "Accept the new log line on every hop at info, or ask for it at debug level?", ["Accept it at info", "Ask for debug level"], 1,
      "At info the line adds one log entry per hop per message, about 40,000 a day on the Ankh-Morpork line alone, and tower logs are already the reason clacks#246 exists."],
  ],
  "clacks#207": [
    ["refiner-81", "low", "Over what window should a tower's message rate be measured?", ["1 minute", "5 minutes", "15 minutes"], 1,
      "A minute swings with every long message and would make the Hub reroute on noise. Fifteen minutes is longer than most fog delays last, so a slow tower would have recovered before the Hub noticed. Five matches how often operators look at the status page."],
    ["refiner-81", "low", "Should the rate count words or messages?", ["Messages", "Words"], 1,
      "A tower's speed is set by how many shutter frames it sends, which follows words. Counting messages would make a tower that sends long reports look slow and one that sends short acknowledgements look fast."],
    ["refiner-81", "medium", "What rate counts as slow enough to route around?", ["Half the line's median", "A fixed 20 words a minute", "Set by each line's operator"], 0,
      "Lines differ by a factor of four in speed, so a fixed number would route around every tower on the Lancre line and none on the Ankh-Morpork one. Half the median follows each line's own speed with no setting to keep up to date. Operators can still pause a line by hand."],
    ["refiner-81", "low", "Where should the rate be stored?", ["In the Hub's memory only", "In the tower status table"], 1,
      "The status page already reads the tower status table, so the rate shows there with no new query, and it survives a Hub restart."],
    ["refiner-81", "low", "Should the status page show the rate?", ["Yes, next to each tower", "No, the Hub only"], 0,
      "When the Hub routes around a tower, operators need to see why, or they will think the tower is down and send someone up it."],
    ["refiner-81", "low", "Route around a slow tower at once, or after it stays slow for a while?", ["At once", "After two windows in a row"], 1,
      "A single slow window is often one long message. Waiting for two windows in a row costs at most ten minutes and avoids rerouting traffic back and forth every five."],
    ["refiner-81", "low", "How many checks should the plan have for the routing change?", ["Only the routing", "Routing, status page and the restart case"], 1,
      "The rate is used in three places, and the restart case is where a rate kept only in memory would have been lost. Leaving the status page out of the plan would let its column ship empty."],
  ],
  "clacks#201": [
    ["refiner-58", "low", "Which order counts as right after fog lifts?", ["The order messages arrived at the tower", "Priority first, then arrival order"], 1,
      "Operators already send urgent messages first by hand when a line comes back; the bug is that the relay ignores arrival order within a priority. Plain arrival order would hold an urgent message behind a morning of routine traffic."],
    ["refiner-58", "low", "Should the fix cover messages that waited at more than one fogged tower?", ["Yes", "No, single tower only"], 0,
      "Fog on the Lancre line often covers two or three towers at once, and that is the case operators reported. A fix for one tower would leave the reported case broken."],
    ["author-60", "low", "Sort the queue when fog lifts, or keep it sorted as messages arrive?", ["Sort when fog lifts", "Keep it sorted"], 1,
      "Keeping it sorted costs a little on every insert but means the queue is always ready. Sorting when fog lifts adds a pause of up to two seconds on a long queue, at the moment the line is needed."],
    ["author-60", "low", "Use the message's arrival time or its queue position to break a tie?", ["Arrival time", "Queue position"], 1,
      "Tower clocks drift (clacks#234), so two messages can carry the same or reversed times. The queue position is assigned by the tower itself and cannot be wrong."],
    ["author-60", "medium", "What should happen to a queue longer than the shutters can clear in an hour?", ["Send it all in order", "Send the first hour and ask the Hub about the rest", "Drop routine messages older than a day"], 0,
      "Dropping messages is a decision for the Hub, not the relay, and asking the Hub adds a step nobody is awake to answer at night. Sending in order clears the longest queue seen this year in about three hours, which operators said is acceptable."],
    ["reviewer-62", "low", "Is the round 1 point about the missing fog test answered?", ["Yes, resolve it", "No, keep it open"], 0,
      "The new test fogs three towers, queues messages of two priorities and checks the order at the far end, which is the case the point asked for."],
  ],
  "clacks#219": [
    ["refiner-77", "low", "Which light reading should switch the lamps?", ["The tower's own light sensor", "The nearest weather station"], 0,
      "Every tower in 0.4 has its own sensor, and the nearest weather station can be a valley away, in different light."],
    ["refiner-77", "low", "At what reading should the lamps switch on?", ["The level operators set by hand today", "A fixed 50 lux"], 0,
      "Operators have tuned the level per tower over years, for the hills behind each one. A fixed level would undo that tuning on the first night."],
    ["refiner-77", "low", "Keep the clock as a fallback when a sensor fails?", ["Yes", "No"], 0,
      "A failed sensor reads zero, which would leave the lamps on all day, or full, which would leave them off all night. The clock is wrong by up to an hour but never by twelve."],
    ["refiner-77", "medium", "Should the change reach the towers on the Überwald line, which have older lamp controllers?", ["Yes, with a controller upgrade", "No, leave them on the clock"], 1,
      "The older controllers have no input for a sensor, and replacing them is hardware work the agents cannot do or test. Leaving those six towers on the clock keeps them as they are today; the plan says so, so it is not mistaken for a bug later."],
  ],
  "clacks#208": [
    ["refiner-79", "low", "How many times should the driver retry a failed frame?", ["2", "5", "Until the operator stops it"], 1,
      "Most failed frames are a gust of wind and clear on the first or second try; the logs show none that cleared after the fourth. Five leaves room and still frees the line within a few seconds."],
    ["refiner-79", "low", "What should happen to a frame that still fails after the last retry?", ["Hold the message and tell the operator", "Skip the frame and send the rest"], 0,
      "A message with a missing frame can change meaning, and the receiving tower cannot tell. Holding it costs one message, and the operator decides."],
    ["refiner-79", "low", "Should the retry count be a setting?", ["Yes, per tower", "No, fixed in the driver"], 0,
      "The towers on the Genua coast fail more frames in sea wind than inland ones, and their operators asked to tune this. A per-tower setting is one value in the existing tower config."],
  ],
  "clacks#203": [
    ["reviewer-64", "low", "Block on the missing migration for messages already billed twice?", ["Block until a migration is added", "Pass, and file the migration as its own issue"], 1,
      "The fix stops new double counts and its tests show it. Correcting past invoices touches money already collected and needs the Hub's say on refunds, which no agent can give; it is a separate piece of work with its own owner."],
  ],
  "clacks#215": [
    ["author-69", "low", "Report a jam from the shutter driver directly, or wait for the next health check?", ["Wait for the next health check", "Report it from the driver at once"], 1,
      "The health check runs once a minute, which is the delay the issue is about. The driver already knows the moment a shutter jams and can mark the tower down in the status table itself."],
  ],
};

let nextId = 1;
export const decisions: Decision[] = Object.entries(decisionsBy).flatMap(([issue, list]) =>
  list.map(([by, cost, question, options, chosen, reason]) => ({
    id: nextId++,
    issue,
    by,
    question,
    options,
    chosen,
    reason,
    cost,
    point: "merge",
    overturnedTo: null,
    overturnReason: "",
  })),
);

// ---------- Agents ----------

/** The agents running when the daemon runs: about the most that run at once on this project. */
export const runningAgents: Agent[] = [
  { id: "author-71", role: "author", issue: "clacks#212", machine: "local", model: "opus", state: "working", doing: "fixing round 1", started: "38 min ago" },
  { id: "investigator-6", role: "investigator", issue: "clacks#212", machine: "local", model: "sonnet", state: "working", doing: "reading the Quirm logs", started: "12 min ago" },
  { id: "author-69", role: "author", issue: "clacks#215", machine: "local", model: "opus", state: "working", doing: "", started: "51 min ago" },
  { id: "reviewer-74", role: "reviewer", issue: "clacks#201", machine: "local", model: "opus", state: "working", doing: "round 2", started: "9 min ago" },
  { id: "reviewer-75", role: "reviewer", issue: "clacks#203", machine: "local", model: "sonnet", state: "idle", doing: "", started: "24 min ago" },
  { id: "refiner-82", role: "refiner", issue: "clacks#224", machine: "local", model: "opus", state: "working", doing: "", started: "4 min ago" },
  { id: "refiner-83", role: "refiner", issue: "clacks#226", machine: "local", model: "sonnet", state: "blocked", doing: "the issue names no tower", started: "2 min ago" },
];

// ---------- Problems and a person's own sessions ----------

/** What the daemon reports wrong while it runs: what it is about, and why. */
export const problems = [
  { name: "tracker", text: "GitHub answered 502 three times; the next read is in 2 min" },
  { name: "start reviewer on clacks#203", text: "the runner could not open a terminal: no free slot on local; it tries again when one frees" },
];

/** The person's own sessions, which can be sent items too. */
export const ownSessions = [
  { id: "own-notes", name: "clacks-notes", detail: "your session · ~/work/clacks" },
  { id: "own-hub", name: "hub-debug", detail: "your session · ~/work/hub" },
];
