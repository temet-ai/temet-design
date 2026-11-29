// temet-work's main screen for one project, composed from the design system's parts only. The
// sample data in ./data.ts has the shape of temet-work's own view on 28 Nov: one project and no
// areas (`projects` adds made-up others in two areas), 53 open issues (43 in a milestone no group takes), 33 open decisions on 7 issues, long
// plan checks, and either no agent running (the daemon stopped) or seven. The issues show as a list
// or as a stage board; on the board a card moves to another stage by drag, an agent is assigned by
// dragging it from the left column onto a card, and the same actions are in each issue's menu.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { GitBranch, Link, Tick } from "@blueprintjs/icons";
import {
  AppShell, Classes, HoldControl, IssueActions, ProblemList, SendToSession, IssuePane, IssueTable, MilestonePanel, motion, PageHeader, RefineDialog, SegmentedControl, SideNav,
  StageBoard, StatusBar, StatusTag,
  type BoardIssue, type BoardLane, type IssueActionsAgent, type IssueDecision, type IssueSummary, type IssueTab,
  type OverturnChoice, type PropertyItem, type RefineCheck, type SendSession, type SendTarget, type SideNavAgent, type StageName,
} from "@temet-ai/design";
import { decisions as allDecisions, doneCount, group, otherAreas, issues as baseIssues, milestones, ownSessions, problems, project, runningAgents, type Agent, type Decision, type Issue } from "./data";

type View = "list" | "board";
type GroupBy = "milestone" | "stage" | "group";
/** Where an overturn stands: its confirm open, being sent, sent, or refused by the daemon. */
type OverturnState = "open" | "sending" | "sent" | "failed";
type Overturn = { state: OverturnState; option?: string; reason?: string };

export interface RadarProps {
  /** Whether temet-work's daemon answers, and whether a person holds it. Stopped, as in the real view: no daemon answers, no agent runs, and an overturn comes back not sent. Running: seven agents work, two new issues are being refined, and an overturn goes through. Held: as running, but held since 14:52, so nothing new starts and the agents finish their turn. */
  daemon?: "stopped" | "running" | "held";
  /** A hold or resume under way at first: being sent, or failed. */
  hold?: "holding" | "resuming" | "failed";
  /** The issues as a list grouped by `groupBy`, or as a board of stages by milestone. */
  view?: View;
  /** How the list groups the issues at first. */
  groupBy?: GroupBy;
  /** The issue open in the pane at first, or null for no pane. */
  selected?: string | null;
  /** The pane's tab at first. Left out, it opens on Decisions when the issue has open ones, else on Plan. */
  tab?: IssueTab;
  /** An overturn already under way at first, on a decision of the selected issue: the decision's number, the option and reason typed, and where it stands. */
  overturn?: { decision: number; option?: string; reason?: string; state: OverturnState };
  /** The key of an issue whose Refine dialog is open at first. */
  refine?: string;
  /** A person's stop of author-69 (on clacks#215) under way at first: being sent, done (its issue waits for Start again), or failed. */
  stop?: "stopping" | "stopped" | "failed";
  /** A Send to session dialog open at first, on clacks#212 or its first problem: what is sent, and where the send stands. */
  send?: { item: "issue" | "decision" | "check" | "point" | "problem"; state?: "sending" | "sent" | "failed" };
  /** Puts clacks in its area grand-trunk, beside made-up projects in two areas, as a person with several projects sees the left column. */
  projects?: boolean;
}

/** What a Send to session dialog sends: its title, the item's text, what goes with it, the issue it belongs to. */
type Sending = { item: string; preview: string; context: string[]; issue?: string; from?: "card" | "pane" };

/** What goes with anything about an issue: the issue, its plan, review, decisions and pull request. */
const contextOf = (i: Issue, decisionCount: number) =>
  [
    `issue ${i.key}`,
    i.checks.length ? `plan, ${i.checks.length} checks` : "",
    i.reviews.length ? `review, ${i.reviews.length === 1 ? "1 round" : `${i.reviews.length} rounds`}` : "",
    decisionCount ? `${decisionCount} decisions` : "",
    i.pull ? `pull request #${i.pull.number}` : "",
  ].filter(Boolean);

const costRank = { high: 0, medium: 1, low: 2 } as const;
/** The widths at which the left column starts as the rail. */
const NARROW = "(max-width: 767px)";
/** An agent's role from its id, such as author from author-69. */
const baseAgentRole = (id?: string) => id?.replace(/-\d+$/, "");
const byCost = (a: Decision, b: Decision) => costRank[a.cost] - costRank[b.cost] || a.id - b.id;
const agentStatus = { working: "running", idle: "idle", blocked: "blocked", ended: "idle" } as const;
/** The daemon's reply when nothing answers on its socket, as temet-work's command line prints it. */
const noDaemon = "No temet-work daemon answers at ~/.local/state/temet-work/daemon.sock. Start the daemon, then press Overturn again.";

/** The issues as the screen shows them: with the daemon running, its refiners have taken two new issues in 0.4. */
function issuesFor(running: boolean): Issue[] {
  if (!running) return baseIssues;
  const refining = new Set(runningAgents.filter((a) => a.role === "refiner").map((a) => a.issue));
  return baseIssues.map((i) => (refining.has(i.key) ? { ...i, stage: "refining" as StageName, group: group.id, updated: "just now" } : i));
}

/** For a milestone no group takes: say so, and how many of its issues a group still holds, out of scope. */
const scopeNote = (milestone: string, issues: Issue[]) => {
  if (group.milestones.includes(milestone)) return undefined;
  const held = issues.filter((i) => i.milestone === milestone && i.group != null).length;
  return held ? `no group takes it · ${held} held by ${group.name}, out of scope` : "no group takes it";
};

const summary = (i: Issue, agents: Agent[], decisions = 0): IssueSummary => {
  const on = agents.filter((a) => a.issue === i.key);
  return {
    key: i.key,
    title: i.title,
    stage: i.stage,
    group: i.group ?? undefined,
    milestone: i.milestone,
    agent: on.length ? on.map((a) => a.id).join(", ") : undefined,
    updated: i.updated,
    decisions,
  };
};

/** One decision as DecisionRow takes it: the question, the option taken and the others to switch to, numbered from 1 as the daemon counts them. */
const decisionRow = (d: Decision, o: Overturn | undefined): IssueDecision => ({
  id: String(d.id),
  question: d.question,
  took: d.options[d.chosen],
  by: d.by,
  cost: d.cost,
  why: d.reason,
  options: d.options.map((label, n) => ({ id: String(n + 1), label })).filter((_, n) => n !== d.chosen),
  overturnBefore: d.point,
  defaultDraft: o && o.state !== "sent" ? { option: o.option, reason: o.reason } : undefined,
  pending: o?.state === "sending",
  error: o?.state === "failed" ? noDaemon : undefined,
  overturned: o?.state === "sent" ? "Overturned just now" : undefined,
  overturnedTo: o?.state === "sent" && o.option ? d.options[Number(o.option) - 1] : undefined,
  overturnReason: o?.state === "sent" ? o.reason : undefined,
});

/** The work the person can change on this screen: stages, agents on issues, titles and plans. */
type Actions = {
  move: (key: string, stage: StageName) => void;
  assign: (agent: string, key: string) => void;
  unassign: (agent: string) => void;
  /** Opens Refine; `from` is where its menu was, so the focus can go back there. */
  refine: (key: string, from: "card" | "pane") => void;
  /** Opens Send to session for an item. */
  send: (s: Sending) => void;
  /** Stops one agent (`temet-work stop AGENT`). */
  stop: (agent: string) => void;
  /** Lets agents start again on an issue whose agent a person stopped. */
  startAgain: (key: string) => void;
  /** The agent a person stopped on each issue, by issue key, and the issues being started again. */
  stoppedOn: Record<string, string>;
  starting: Set<string>;
  open: (key: string) => void;
};

/** An issue's actions menu, the same on a card, behind the pane's actions button and in the list's pane. */
function actionsMenu(i: Issue, agents: Agent[], a: Actions, withOpen: boolean) {
  const label = (x: Agent): IssueActionsAgent => ({ id: x.id, label: x.id, detail: x.issue ?? "free" });
  // On the issue already, so the issue would say nothing: where each runs tells them apart.
  const onIt = (x: Agent): IssueActionsAgent => ({ id: x.id, label: x.id, detail: `${x.machine} · ${x.model}` });
  return (
    <IssueActions
      stage={i.stage}
      onOpen={withOpen ? () => a.open(i.key) : undefined}
      onRefine={() => a.refine(i.key, withOpen ? "card" : "pane")}
      onSend={() => a.send({ item: i.key, preview: i.title, context: contextOf(i, allDecisions.filter((d) => d.issue === i.key).length), issue: i.key, from: withOpen ? "card" : "pane" })}
      onStartAgain={a.stoppedOn[i.key] ? () => a.startAgain(i.key) : undefined}
      onMove={(s) => a.move(i.key, s)}
      assignable={agents.filter((x) => x.issue !== i.key).map(label)}
      onAssign={(id) => a.assign(id, i.key)}
      assigned={agents.filter((x) => x.issue === i.key).map(onIt)}
      onUnassign={a.unassign}
      onStop={a.stop}
    />
  );
}

/** The daemon's hold as the left column shows it. */
type Hold = { answering: boolean; held: boolean; since?: string; for?: string; pending?: "hold" | "resume"; failed?: "hold" | "resume"; error?: string };

function Nav({
  agents, stops, stoppedOn, order, here, onAgent, collapsed, onCollapsed, withProjects, shownProject, onProject,
}: {
  withProjects?: boolean;
  /** The project on screen, and a person's pick of another. */
  shownProject: string;
  onProject: (id: string) => void;
  agents: Agent[];
  stops: Record<string, { pending?: boolean; error?: string }>;
  stoppedOn: Record<string, string>;
  /** Every agent's id in the order the list shows them, stopped ones included. */
  order: string[];
  here: boolean;
  onAgent: (id: string) => void;
  collapsed: boolean;
  onCollapsed: (collapsed: boolean) => void;
}) {
  const running: SideNavAgent[] = agents.map((a) => ({
    id: a.id,
    name: a.id,
    on: a.issue ?? undefined,
    detail: [a.doing, `${a.machine} · ${a.model}`, `started ${a.started}`].filter(Boolean).join(" · "),
    status: a.issue ? agentStatus[a.state] : "idle",
    stopping: stops[a.id]?.pending,
    stopError: stops[a.id]?.error,
  }));
  // An agent the person stopped stays under its group, saying so; Start again is in its issue's menu.
  const stopped: SideNavAgent[] = Object.entries(stoppedOn).map(([key, id]) => ({ id, name: id, on: key, status: "idle", stopped: true }));
  // A stopped agent keeps its place, so the rows under the pointer do not move when one stops.
  const at = (id: string) => (order.includes(id) ? order.indexOf(id) : order.length);
  const rows = [...running, ...stopped].sort((a, b) => at(a.id) - at(b.id));
  const shown = { id: project.id, name: project.name, groups: [{ id: group.id, name: group.name, note: group.milestones.join(", "), agents: rows }] };
  return (
    // The project on screen has no waiting count beside it: each issue's card counts its own decisions.
    <SideNav
      product="temet-work"
      {...(withProjects
        ? { areas: otherAreas.map((a, n) => (n === 0 ? { ...a, projects: [shown, ...a.projects] } : a)) }
        : { projects: [shown] })}
      selected={shownProject}
      onSelect={onProject}
      here={here}
      onSelectAgent={onAgent}
      draggableAgents
      collapsed={collapsed}
      onCollapsedChange={onCollapsed}
    />
  );
}

/** What holds for the whole window: the daemon's hold and how many agents run. */
function Status({ agents, hold, onHold, onResume }: { agents: Agent[]; hold: Hold; onHold: () => void; onResume: () => void }) {
  const working = agents.filter((a) => a.issue && a.state === "working").length;
  return (
    <StatusBar
      start={
        <>
          <HoldControl
            inline
            answering={hold.answering}
            held={hold.held}
            heldSince={hold.since}
            heldFor={hold.for}
            pending={hold.pending}
            failed={hold.failed}
            error={hold.error}
            onHold={onHold}
            onResume={onResume}
          />
          {hold.answering && <span>{`${agents.length === 1 ? "1 agent" : `${agents.length} agents`} · ${working === 0 ? "none" : working} working`}</span>}
        </>
      }
    />
  );
}

function Middle({
  issues, agents, view, onView, groupBy, onGroupBy, decisionsOn, selected, actions,
}: {
  issues: Issue[];
  agents: Agent[];
  view: View;
  onView: (v: View) => void;
  groupBy: GroupBy;
  onGroupBy: (by: GroupBy) => void;
  /** How many decisions on an issue are still open, said on its card and its row. */
  decisionsOn: (key: string) => number;
  selected: string | null;
  actions: Actions;
}) {
  // The left column is where the agents and their issues are: the tables have no Agent column.
  const showAgent = false;
  const open = milestones.filter((m) => issues.some((i) => i.milestone === m.id));
  const lanes: BoardLane[] = open.map((m) => ({
    id: m.id,
    title: m.id,
    note: scopeNote(m.id, issues),
    // A milestone no group takes starts closed: its counts show, its cards wait behind plus.
    defaultOpen: group.milestones.includes(m.id),
    issues: issues
      .filter((i) => i.milestone === m.id)
      .map((i) => ({
        key: i.key,
        title: i.title,
        stage: i.stage,
        updated: i.updated,
        decisions: decisionsOn(i.key),
      })),
  }));
  const byKey = (b: BoardIssue) => issues.find((i) => i.key === b.key)!;
  // The pane lies over the board's right: a card it would cover is scrolled into view beside it.
  // The board stops only where a column starts, so no column is left cut in half at either edge.
  useEffect(() => {
    if (view !== "board" || !selected) return;
    const frame = requestAnimationFrame(() => {
      const card = document.querySelector<HTMLElement>(".tm-board .tm-card-selected");
      const pane = document.querySelector<HTMLElement>(".tm-shell-pane");
      const board = card?.closest<HTMLElement>(".tm-board");
      const main = card?.closest<HTMLElement>(".tm-shell-main");
      if (!card || !pane || !board || !main) return;
      const c = card.getBoundingClientRect();
      // Where the pane comes to rest: while it slides in, its transform still holds it off to the right.
      const edge = pane.getBoundingClientRect().left - new DOMMatrix(getComputedStyle(pane).transform).m41;
      const left = main.getBoundingClientRect().left;
      if (c.right <= edge && c.left >= left) return;
      // Each column's start as a scroll position: scrolled there, the column meets the main column's
      // left edge, so nothing of the column before it shows in the padding.
      const b = board.getBoundingClientRect().left;
      const pad = parseFloat(getComputedStyle(main).paddingLeft) || 0;
      const offsets = [...board.querySelectorAll<HTMLElement>(":scope > .tm-board-head")].map((h) => Math.round(h.getBoundingClientRect().left - b));
      const at = (s: number) => (s > 0 ? s + pad : 0);
      const starts = offsets.map(at);
      const own = at(Math.max(0, ...offsets.filter((s) => s <= Math.round(c.left - b))));
      let to: number;
      if (c.right > edge) {
        const want = main.scrollLeft + (c.right - edge);
        to = Math.min(own, starts.find((s) => s >= want) ?? own);
      } else to = own;
      main.scrollTo({ left: to });
    });
    return () => cancelAnimationFrame(frame);
  }, [view, selected]);
  // The screen opening: the panels below the problems build up top to bottom, each a stagger after
  // the one above; a panel mounted later, by Board/List or Group by, builds up as it comes.
  const opening = useRef(true);
  useEffect(() => void (opening.current = false), []);
  const above = agents.length > 0 ? 1 : 0;
  const lead = (n: number) => (opening.current ? (above + n) * motion.d("--tm-d-stagger") : true);
  return (
    <>
      <PageHeader
        title={project.name}
        facts={[
          { icon: <Link />, label: "Issues", value: project.tracker },
          { icon: <GitBranch />, label: "Code", value: project.codeHost },
          { icon: <Tick />, label: "Done", value: `${doneCount} issues` },
        ]}
        actionsLabel="View"
        actions={[
          <SegmentedControl
            key="view"
            size="small"
            intent="primary"
            value={view}
            onValueChange={(v) => onView(v as View)}
            options={[
              { label: "Board", value: "board" },
              { label: "List", value: "list" },
            ]}
          />,
          view === "list" && (
            <span key="group-by-label" className={Classes.TEXT_MUTED} id="radar-group-by">
              Group by
            </span>
          ),
          view === "list" && (
            <SegmentedControl
              key="group-by"
              aria-labelledby="radar-group-by"
              size="small"
              intent="primary"
              value={groupBy}
              onValueChange={(v) => onGroupBy(v as GroupBy)}
              options={[
                { label: "Milestone", value: "milestone" },
                { label: "Stage", value: "stage" },
                { label: "Group", value: "group" },
              ]}
            />
          ),
        ]}
      />
      {agents.length > 0 && (
        <ProblemList
          problems={problems}
          onSend={(p) => {
            const on = issues.find((i) => p.name.endsWith(i.key));
            actions.send({ item: p.name, preview: p.text, context: on ? contextOf(on, 0) : ["the daemon's problem"], issue: on?.key });
          }}
        />
      )}
      {view === "board" ? (
        <StageBoard
          buildUp={lead(0)}
          lanes={lanes}
          selected={selected ?? undefined}
          onOpen={actions.open}
          onMove={actions.move}
          onAssign={actions.assign}
          menu={(b) => actionsMenu(byKey(b), agents, actions, true)}
        />
      ) : groupBy === "milestone" ? (
        open.map((m, n) => (
          <MilestonePanel key={m.id} buildUp={lead(n)} name={m.id} done={m.done} total={m.total} note={scopeNote(m.id, issues)}>
            <IssueTable issues={issues.filter((i) => i.milestone === m.id).map((i) => summary(i, agents, decisionsOn(i.key)))} selected={selected ?? undefined} onSelect={actions.open} showAgent={showAgent} />
          </MilestonePanel>
        ))
      ) : (
        // Stage and Group show the same panel: its rows move to their new groups.
        <MilestonePanel key="all" buildUp={lead(0)} name="All issues" summary={`${issues.length} open in ${open.map((m) => m.id).join(", ")}`}>
          <IssueTable issues={issues.map((i) => summary(i, agents, decisionsOn(i.key)))} groupBy={groupBy} showMilestone selected={selected ?? undefined} onSelect={actions.open} showAgent={showAgent} />
        </MilestonePanel>
      )}
    </>
  );
}

function Side({
  issues, selected, agents, decisions, overturns, tab, onTab, onOverturn, onClose, actions,
}: {
  issues: Issue[];
  selected: string;
  agents: Agent[];
  decisions: Decision[];
  overturns: Record<number, Overturn>;
  tab?: IssueTab;
  onTab: (tab: IssueTab) => void;
  onOverturn: (d: Decision, choice: OverturnChoice) => void;
  onClose: () => void;
  actions: Actions;
}) {
  const region = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(selected);
  const first = useRef(true);
  // Picking another issue changes what the open pane holds; the pane itself stays where it is and
  // its bottom edge eases to the new content's height.
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (selected === shown || !region.current) return;
    const el = region.current;
    motion.change(el, () => flushSync(() => setShown(selected)), () => [...(el.firstElementChild?.children ?? [])], {
      frame: el.closest<HTMLElement>(".tm-shell-pane") ?? undefined,
    });
  }, [selected, shown]);

  // A decision whose overturn is under way when the screen opens is scrolled into view.
  useEffect(() => {
    region.current?.querySelector(".tm-overturn, .tm-decision-done")?.closest(".tm-row")?.scrollIntoView({ block: "center" });
  }, []);

  const i = issues.find((x) => x.key === shown) ?? issues.find((x) => x.key === selected)!;
  const own = decisions.filter((d) => d.issue === i.key).sort(byCost);
  const facts: PropertyItem[] = [
    { label: "Group", value: i.group ?? "None yet" },
    ...(i.dependsOn.length
      ? [
          {
            label: "Waits for",
            value: i.dependsOn.map((k) => (
              <a key={k} className={Classes.MONOSPACE_TEXT} href={`#${k}`} onClick={(e) => (e.preventDefault(), actions.open(k))}>
                {k}
              </a>
            )),
          },
        ]
      : []),
    ...(i.pull
      ? [{ label: "Pull request", value: [`#${i.pull.number}`, <StatusTag key="checks" status={i.checksOk ? "passed" : "failed"}>{i.checksOk ? "Checks passed" : "Checks failed"}</StatusTag>] }]
      : []),
    {
      label: "Tracker",
      value: (
        <a href={`${project.issuesUrl}/${i.key.split("#")[1]}`} target="_blank" rel="noreferrer">
          {project.tracker.replace(/^GitHub /, "")}#{i.key.split("#")[1]}
        </a>
      ),
    },
  ];
  return (
    <div ref={region}>
      <IssuePane
        key={i.key}
        here
        issueKey={i.key}
        title={i.title}
        stage={i.stage}
        round={i.round}
        facts={facts}
        actions={actionsMenu(i, agents, actions, false)}
        plan={i.checks.length ? { checks: i.checks } : undefined}
        rounds={i.reviews.length ? i.reviews : undefined}
        decisions={own.length ? own.map((d) => decisionRow(d, overturns[d.id])) : undefined}
        tab={tab}
        onTabChange={onTab}
        onOverturn={(d, _row, choice) => onOverturn(own.find((x) => String(x.id) === d.id)!, choice)}
        onSendDecision={(d) => actions.send({ item: `decision ${d.id} on ${i.key}`, preview: d.question ?? d.took, context: ["its options and why", ...contextOf(i, own.length)], issue: i.key })}
        onSendCheck={(c, n) => actions.send({ item: `check ${n + 1} on ${i.key}`, preview: c.doneWhen, context: ["how it is proven", ...contextOf(i, own.length)], issue: i.key })}
        onSendPoint={(r, p) => actions.send({ item: `a round ${r.round} point on ${i.key}`, preview: p.text, context: [p.reply ? "the author's reply" : "no reply yet", ...contextOf(i, own.length)], issue: i.key })}
        onClose={onClose}
      />
    </div>
  );
}

/** temet-work's screen for one project: the project, its stages and its agents on the left, the issues as a board or a list in the middle, each saying how many of its decisions are open, the selected issue on the right. */
export function Radar({
  daemon = "stopped", hold: firstHold, stop: stopFirst, send: firstSend, view: firstView = "list", groupBy: firstGroupBy = "milestone", selected: firstSelected = "clacks#212", tab: firstTab, overturn, refine: firstRefine, projects: withProjects,
}: RadarProps) {
  const running = daemon !== "stopped";
  // The hold, from the view's held and held_since.
  const [hold, setHold] = useState<Hold>(() => ({
    answering: running,
    held: daemon === "held" || firstHold === "resuming",
    since: daemon === "held" || firstHold === "resuming" ? "14:52" : undefined,
    for: daemon === "held" || firstHold === "resuming" ? "38 min" : undefined,
    pending: firstHold === "holding" ? "hold" : firstHold === "resuming" ? "resume" : undefined,
    failed: firstHold === "failed" ? "hold" : undefined,
    error: firstHold === "failed" ? "the daemon stopped before it answered" : undefined,
  }));
  // What the screen does with the daemon's reply to `temet-work hold` or `temet-work resume`. A
  // refusal that it is already as asked is the state the person wanted: show it, with no note.
  const replied = (cmd: "hold" | "resume", reply: { ok: true } | { error: string }) =>
    setHold((h) => {
      const base = { ...h, pending: undefined, failed: undefined, error: undefined };
      if ("ok" in reply) return cmd === "hold" ? { ...base, held: true, since: "15:30", for: "under a minute" } : { ...base, held: false, since: undefined, for: undefined };
      const already = /^the daemon is already held, since ([^;]+)/.exec(reply.error);
      if (already) return { ...base, held: true, since: already[1], for: undefined };
      if (reply.error.startsWith("the daemon is not held")) return { ...base, held: false, since: undefined, for: undefined };
      return { ...base, failed: cmd, error: reply.error };
    });
  const holdNow = () => {
    setHold((h) => ({ ...h, pending: "hold", failed: undefined, error: undefined }));
    window.setTimeout(() => replied("hold", { ok: true }), 900);
  };
  const resumeNow = () => {
    setHold((h) => ({ ...h, pending: "resume", failed: undefined, error: undefined }));
    window.setTimeout(() => replied("resume", { ok: true }), 900);
  };
  const [issues, setIssues] = useState(() => issuesFor(running));
  // A story that opens with author-69 already stopped starts without it.
  const [agents, setAgents] = useState<Agent[]>(() => (running ? runningAgents.filter((a) => stopFirst !== "stopped" || a.id !== "author-69") : []));
  const [view, setView] = useState<View>(firstView);
  const [groupBy, setGroupBy] = useState<GroupBy>(firstGroupBy);
  const [selected, setSelected] = useState<string | null>(firstSelected);
  const [tab, setTab] = useState<IssueTab | undefined>(firstTab ?? (allDecisions.some((d) => d.issue === firstSelected) ? "decisions" : "plan"));
  const [overturns, setOverturns] = useState<Record<number, Overturn>>(overturn ? { [overturn.decision]: overturn } : {});
  const [refining, setRefining] = useState<string | null>(firstRefine ?? null);
  // Send to session: the item open in the dialog, kept while it closes, and where the send stands.
  const [sending, setSending] = useState<Sending | null>(() => {
    if (!firstSend) return null;
    const i = baseIssues.find((x) => x.key === "clacks#212")!;
    const d = allDecisions.find((x) => x.id === 2)!;
    const ctx = contextOf(i, allDecisions.filter((x) => x.issue === i.key).length);
    return {
      issue: { item: i.key, preview: i.title, context: ctx, issue: i.key },
      decision: { item: `decision 2 on ${i.key}`, preview: d.question, context: ["its options and why", ...ctx], issue: i.key },
      check: { item: `check 1 on ${i.key}`, preview: i.checks[0].doneWhen, context: ["how it is proven", ...ctx], issue: i.key },
      point: { item: `a round 1 point on ${i.key}`, preview: i.reviews[0].points[0].text, context: ["the author's reply", ...ctx], issue: i.key },
      problem: { item: problems[1].name, preview: problems[1].text, context: contextOf(baseIssues.find((x) => x.key === "clacks#203")!, 1), issue: "clacks#203" },
    }[firstSend.item];
  });
  const [sendOpen, setSendOpen] = useState(!!firstSend);
  const [sendState, setSendState] = useState<{ state?: "sending" | "sent" | "failed"; sentTo?: string; error?: string }>(() => ({
    state: firstSend?.state,
    sentTo: firstSend?.state === "sent" ? "author-71" : undefined,
    error: firstSend?.state === "failed" ? noDaemon.replace(" Start the daemon, then press Overturn again.", "") : undefined,
  }));
  // The issue the dialog shows, kept while it closes, and the menu that opened it.
  const [shownRefine, setShownRefine] = useState<string | null>(firstRefine ?? null);
  const refineFrom = useRef<"card" | "pane">("pane");

  const open = allDecisions.filter((d) => overturns[d.id]?.state !== "sent");
  const send = (d: Decision, choice: OverturnChoice) => {
    setOverturns((m) => ({ ...m, [d.id]: { state: "sending", ...choice } }));
    // The app sends `temet-work overturn DECISION OPTION REASON` over the daemon's socket.
    window.setTimeout(() => setOverturns((m) => ({ ...m, [d.id]: { state: running ? "sent" : "failed", ...choice } })), 1200);
  };

  // The project on screen: clacks, or another the person picked in the left column, which this
  // story has no issues for.
  const [shownProject, setShownProject] = useState(project.id);
  const other = shownProject === project.id ? undefined : otherAreas.flatMap((a) => a.projects).find((p) => p.id === shownProject);

  // The left column as the person sized it.
  const [navWidth, setNavWidth] = useState<number>();
  // Under 768 px the column starts as the rail, so the main column keeps its room.
  const [navCollapsed, setNavCollapsed] = useState(() => window.matchMedia(NARROW).matches);
  useEffect(() => {
    const narrow = window.matchMedia(NARROW);
    const follow = () => setNavCollapsed(narrow.matches);
    narrow.addEventListener("change", follow);
    return () => narrow.removeEventListener("change", follow);
  }, []);

  // A person's stop of one agent: nothing starts on its issue again until they say so.
  type Stops = Record<string, { pending?: boolean; error?: string }>;
  const [stops, setStops] = useState<Stops>((): Stops =>
    stopFirst === "stopping" ? { "author-69": { pending: true } } : stopFirst === "failed" ? { "author-69": { error: "author-69 has ended; there is nothing to stop" } } : {},
  );
  const [stoppedOn, setStoppedOn] = useState<Record<string, string>>((): Record<string, string> => (stopFirst === "stopped" ? { "clacks#215": "author-69" } : {}));
  const [starting, setStarting] = useState<Set<string>>(new Set());
  // The left column's order: a stopped agent keeps its slot, and the agent Start again starts takes it.
  const [order, setOrder] = useState<string[]>(() => runningAgents.map((a) => a.id));
  // The app sends `temet-work stop AGENT` (temet-work #257); with no daemon nothing answers.
  const stopAgent = (id: string) => {
    setStops((m) => ({ ...m, [id]: { pending: true } }));
    window.setTimeout(() => {
      if (!running) return setStops((m) => ({ ...m, [id]: { error: noDaemon.replace(" Start the daemon, then press Overturn again.", "") } }));
      const on = agents.find((a) => a.id === id)?.issue;
      setStops((m) => ({ ...m, [id]: {} }));
      setAgents((list) => list.filter((a) => a.id !== id));
      if (on) setStoppedOn((m) => ({ ...m, [on]: id }));
    }, 900);
  };
  // `temet-work start ISSUE`: the loop starts a fresh agent for the issue's step.
  const startAgain = (key: string) => {
    setStarting((s) => new Set(s).add(key));
    window.setTimeout(() => {
      const was = stoppedOn[key];
      const role = (baseAgentRole(was) ?? "author") as Agent["role"];
      const id = `${role}-${119 + agents.length}`;
      setAgents((list) => [...list, { id, role, issue: key, machine: "local", model: "opus", state: "working", doing: "", started: "just now" }]);
      setOrder((o) => (o.includes(was) ? o.map((x) => (x === was ? id : x)) : [...o, id]));
      setStoppedOn((m) => {
        const next = { ...m };
        delete next[key];
        return next;
      });
      setStarting((s) => {
        const next = new Set(s);
        next.delete(key);
        return next;
      });
    }, 900);
  };

  const update = (key: string, change: Partial<Issue>) => setIssues((list) => list.map((i) => (i.key === key ? { ...i, ...change, updated: "just now" } : i)));
  const actions: Actions = {
    open: (key) => {
      setSelected(key);
      setTab(open.some((d) => d.issue === key) ? "decisions" : "plan");
    },
    move: (key, stage) => update(key, { stage }),
    assign: (agent, key) => setAgents((list) => list.map((a) => (a.id === agent ? { ...a, issue: key, state: "working" } : a))),
    unassign: (agent) => setAgents((list) => list.map((a) => (a.id === agent ? { ...a, issue: undefined as unknown as string, state: "idle" } : a))),
    stop: stopAgent,
    stoppedOn,
    starting,
    startAgain,
    send: (s) => {
      setSending(s);
      setSendState({});
      setSendOpen(true);
    },
    refine: (key, from) => {
      refineFrom.current = from;
      setRefining(key);
      setShownRefine(key);
    },
  };
  // Back to the Actions button whose menu opened Refine: the menu item itself is gone.
  const refineClosed = () => {
    const key = shownRefine;
    setShownRefine(null);
    const button =
      refineFrom.current === "card"
        ? document.querySelector<HTMLElement>(`[aria-label="Actions for ${key}"]`)
        : document.querySelector<HTMLElement>(".tm-shell-pane [aria-label=Actions]");
    button?.focus();
  };
  const saveRefine = (key: string, title: string, checks: RefineCheck[], sendOn: boolean) => {
    const before = issues.find((i) => i.key === key)!;
    update(key, { title, checks: checks.map((c, n) => ({ ...c, status: before.checks[n]?.doneWhen === c.doneWhen ? before.checks[n].status : undefined })), ...(sendOn ? { stage: "refining" as StageName, group: before.group ?? group.id } : {}) });
    // Sent to a refiner: a free one takes it when there is one.
    const free = sendOn && agents.find((a) => a.role === "refiner" && !a.issue);
    if (free) actions.assign(free.id, key);
    setRefining(null);
  };

  // The sessions an item can go to: agents on its issue first, then the other running agents,
  // then the person's own sessions.
  const sessions: SendSession[] = [
    ...agents.filter((a) => a.issue && a.issue === sending?.issue).map((a) => ({ id: a.id, name: a.id, detail: `${a.role} · ${a.model}`, group: `On ${a.issue}` })),
    ...agents.filter((a) => a.issue !== sending?.issue).map((a) => ({ id: a.id, name: a.id, detail: `${a.role} · ${a.issue ?? "free"} · ${a.model}`, group: "Running" })),
    ...ownSessions.map((s) => ({ ...s, group: "Yours" })),
  ];
  // The app sends the item and its context (temet-work #256); with no daemon nothing answers.
  const sendNow = (to: SendTarget) => {
    setSendState({ state: "sending" });
    window.setTimeout(
      () =>
        setSendState(
          running
            ? { state: "sent", sentTo: "session" in to ? sessions.find((s) => s.id === to.session)?.name : `a new session in ${to.folder}` }
            : { state: "failed", error: noDaemon.replace(" Start the daemon, then press Overturn again.", "") },
        ),
      1100,
    );
  };

  const issue = selected ? issues.find((i) => i.key === selected) : undefined;
  const refineIssue = shownRefine ? issues.find((i) => i.key === shownRefine) : undefined;
  return (
    <>
      <AppShell
        buildUp
        navLabel="Projects"
        navWidth={navWidth}
        navCollapsed={navCollapsed}
        onNavWidthChange={setNavWidth}
        onNavCollapsedChange={setNavCollapsed}
        nav={
          <Nav
            agents={agents}
            stops={stops}
            stoppedOn={stoppedOn}
            order={order}
            here={!issue || !!other}
            onAgent={(id) => {
              const on = agents.find((a) => a.id === id)?.issue ?? Object.entries(stoppedOn).find(([, a]) => a === id)?.[0];
              if (on) actions.open(on);
            }}
            collapsed={navCollapsed}
            onCollapsed={setNavCollapsed}
            withProjects={withProjects}
            shownProject={shownProject}
            onProject={setShownProject}
          />
        }
        status={<Status agents={agents} hold={hold} onHold={holdNow} onResume={resumeNow} />}
        sideLabel={issue && !other ? `Issue ${issue.key}` : undefined}
        // On the board the pane lies over the right of it, so the columns keep their width.
        sideOver={view === "board"}
        side={
          issue && !other && (
            <Side
              issues={issues}
              selected={issue.key}
              agents={agents}
              decisions={allDecisions}
              overturns={overturns}
              tab={tab}
              onTab={setTab}
              onOverturn={send}
              onClose={() => setSelected(null)}
              actions={actions}
            />
          )
        }
      >
        {other ? (
          <>
            <PageHeader title={other.name} />
            <IssueTable issues={[]} />
          </>
        ) : (
        <Middle
          issues={issues}
          agents={agents}
          view={view}
          onView={setView}
          groupBy={groupBy}
          onGroupBy={setGroupBy}
          decisionsOn={(key) => open.filter((d) => d.issue === key).length}
          selected={selected}
          actions={actions}
        />
        )}
      </AppShell>
      {sending && (
        <SendToSession
          isOpen={sendOpen}
          item={sending.item}
          preview={sending.preview}
          context={sending.context}
          sessions={sessions}
          defaultFolder="~/work/clacks"
          state={sendState.state}
          sentTo={sendState.sentTo}
          error={sendState.error}
          onSend={sendNow}
          onClose={() => setSendOpen(false)}
          onClosed={() => {
            // From a menu the item that opened it is gone: back to that menu's Actions button.
            const from = sending.from;
            setSending(null);
            if (from === "card") document.querySelector<HTMLElement>(`[aria-label="Actions for ${sending.issue}"]`)?.focus();
            if (from === "pane") document.querySelector<HTMLElement>(".tm-shell-pane [aria-label=Actions]")?.focus();
          }}
        />
      )}
      {refineIssue && (
        <RefineDialog
          isOpen={refining != null}
          onClosed={refineClosed}
          issueKey={refineIssue.key}
          title={refineIssue.title}
          checks={refineIssue.checks.map((c) => ({ doneWhen: c.doneWhen, provenBy: c.provenBy }))}
          onClose={() => setRefining(null)}
          onSave={(title, checks, sendOn) => saveRefine(refineIssue.key, title, checks, sendOn)}
        />
      )}
    </>
  );
}
