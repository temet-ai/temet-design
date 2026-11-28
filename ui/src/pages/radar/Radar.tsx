// temet-work's main screen for one project, composed from the design system's parts only. The
// sample data in ./data.ts has the shape of temet-work's own view on 28 Nov: one project and no
// areas, 53 open issues (43 in a milestone no group takes), 33 open decisions on 7 issues, long
// plan checks, and either no agent running (the daemon stopped) or seven.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { GitBranch, GitRepo, Link } from "@blueprintjs/icons";
import {
  AppShell, Classes, GroupList, IssuePane, IssueTable, MilestonePanel, motion, NeedsYou, PageHeader, SegmentedControl, SideNav, StageCounts, StatusTag,
  type GroupListAgent, type IssueDecision, type IssueSummary, type IssueTab, type NeedsYouIssue, type OverturnChoice, type PropertyItem, type StageName,
} from "@temet-ai/design";
import { decisions as allDecisions, doneCount, endedAgents, group, issues as baseIssues, milestones, project, runningAgents, type Agent, type Decision, type Issue } from "./data";

type GroupBy = "milestone" | "stage" | "group";
/** Where an overturn stands: its confirm open, being sent, sent, or refused by the daemon. */
type OverturnState = "open" | "sending" | "sent" | "failed";
type Overturn = { state: OverturnState; option?: string; reason?: string };

export interface RadarProps {
  /** Whether temet-work's daemon answers. Stopped, as in the real view: no agent runs, and an overturn comes back not sent. Running: seven agents work, two new issues are being refined, and an overturn goes through. */
  daemon?: "stopped" | "running";
  /** How the issues are grouped at first. */
  groupBy?: GroupBy;
  /** The issue open in the pane at first, or null for no pane. */
  selected?: string | null;
  /** The pane's tab at first. Left out, it opens on Decisions when the issue has open ones, else on Plan. */
  tab?: IssueTab;
  /** An overturn already under way at first, on a decision of the selected issue: the decision's number, the option and reason typed, and where it stands. */
  overturn?: { decision: number; option?: string; reason?: string; state: OverturnState };
}

const costRank = { high: 0, medium: 1, low: 2 } as const;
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

const summary = (i: Issue, agents: Agent[]): IssueSummary => {
  const on = agents.filter((a) => a.issue === i.key);
  return {
    key: i.key,
    title: i.title,
    stage: i.stage,
    group: i.group ?? undefined,
    milestone: i.milestone,
    agent: on.length ? on.map((a) => a.id).join(", ") : undefined,
    updated: i.updated,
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

function Nav({ running, issues, open }: { running: boolean; issues: Issue[]; open: number }) {
  const agents: GroupListAgent[] = running
    ? runningAgents.map((a) => ({
        id: a.id,
        role: a.id,
        where: a.issue,
        detail: [a.doing, `${a.machine} · ${a.model}`, `started ${a.started}`].filter(Boolean).join(" · "),
        status: agentStatus[a.state],
      }))
    : [];
  const counts: Partial<Record<StageName, number>> = { done: doneCount };
  for (const i of issues) counts[i.stage] = (counts[i.stage] ?? 0) + 1;
  return (
    <SideNav projects={[{ id: project.id, name: project.name, icon: <GitRepo />, waiting: open }]} selected={project.id}>
      <StageCounts counts={counts} />
      <GroupList
        groups={[
          {
            id: group.id,
            name: group.name,
            note: group.milestones.join(", "),
            agents,
            empty: `No agents running · ${endedAgents} ended`,
          },
        ]}
      />
    </SideNav>
  );
}

function Middle({
  issues, agents, groupBy, onGroupBy, needs, selected, onSelect, onNeed,
}: {
  issues: Issue[];
  agents: Agent[];
  groupBy: GroupBy;
  onGroupBy: (by: GroupBy) => void;
  needs: NeedsYouIssue[];
  selected: string | null;
  onSelect: (key: string) => void;
  onNeed: (key: string) => void;
}) {
  const showAgent = agents.length ? undefined : false;
  const open = milestones.filter((m) => issues.some((i) => i.milestone === m.id));
  return (
    <>
      <PageHeader
        title={project.name}
        facts={[
          { icon: <Link />, label: "Issues", value: project.tracker },
          { icon: <GitBranch />, label: "Code", value: project.codeHost },
        ]}
        actionsLabel="Group by"
        actions={
          <SegmentedControl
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
        }
      />
      <NeedsYou buildUp issues={needs} selected={selected ?? undefined} onSelect={onNeed} />
      {groupBy === "milestone" ? (
        open.map((m) => (
          <MilestonePanel key={m.id} buildUp name={m.id} done={m.done} total={m.total} note={scopeNote(m.id, issues)}>
            <IssueTable issues={issues.filter((i) => i.milestone === m.id).map((i) => summary(i, agents))} selected={selected ?? undefined} onSelect={onSelect} showAgent={showAgent} />
          </MilestonePanel>
        ))
      ) : (
        <MilestonePanel key={groupBy} buildUp name="All issues" summary={`${issues.length} open in ${open.map((m) => m.id).join(", ")}`}>
          <IssueTable issues={issues.map((i) => summary(i, agents))} groupBy={groupBy} showMilestone selected={selected ?? undefined} onSelect={onSelect} showAgent={showAgent} />
        </MilestonePanel>
      )}
    </>
  );
}

function Side({
  issues, selected, agents, decisions, overturns, tab, onTab, onOverturn, onClose, onSelect,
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
  onSelect: (key: string) => void;
}) {
  const region = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(selected);
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (selected === shown || !region.current) return;
    const el = region.current;
    motion.change(el, () => setShown(selected), () => [...(el.firstElementChild?.children ?? [])]);
  }, [selected, shown]);

  // A decision whose overturn is under way when the screen opens is scrolled into view.
  useEffect(() => {
    region.current?.querySelector(".tm-overturn, .tm-decision-done")?.closest(".tm-row")?.scrollIntoView({ block: "center" });
  }, []);

  const i = issues.find((x) => x.key === shown) ?? issues.find((x) => x.key === selected)!;
  const own = decisions.filter((d) => d.issue === i.key).sort(byCost);
  const on = agents.filter((a) => a.issue === i.key);
  const outOfScope = i.group != null && !group.milestones.includes(i.milestone);
  const facts: PropertyItem[] = [
    { label: "Milestone", value: outOfScope ? `${i.milestone} · out of scope for ${i.group}` : i.milestone },
    { label: "Group", value: i.group ?? "None yet" },
    ...(i.dependsOn.length
      ? [
          {
            label: "Waits for",
            value: i.dependsOn.map((k) => (
              <a key={k} className={Classes.MONOSPACE_TEXT} href={`#${k}`} onClick={(e) => (e.preventDefault(), onSelect(k))}>
                {k}
              </a>
            )),
          },
        ]
      : []),
    ...(i.pull
      ? [{ label: "Pull request", value: [`#${i.pull.number}`, <StatusTag key="checks" status={i.checksOk ? "passed" : "failed"}>{i.checksOk ? "Checks passed" : "Checks failed"}</StatusTag>] }]
      : []),
    { label: "Agents", value: on.length ? on.map((a) => a.id).join(", ") : "None running" },
    {
      label: "Tracker",
      value: (
        <a href={`${project.issuesUrl}/${i.key.split("#")[1]}`} target="_blank" rel="noreferrer">
          {project.tracker.replace(/^GitHub /, "")}#{i.key.split("#")[1]}
        </a>
      ),
    },
    { label: "Updated", value: i.updated },
  ];
  return (
    <div ref={region}>
      <IssuePane
        key={i.key}
        issueKey={i.key}
        title={i.title}
        stage={i.stage}
        round={i.round}
        facts={facts}
        plan={i.checks.length ? { checks: i.checks } : undefined}
        rounds={i.reviews.length ? i.reviews : undefined}
        decisions={own.length ? own.map((d) => decisionRow(d, overturns[d.id])) : undefined}
        tab={tab}
        onTabChange={onTab}
        onOverturn={(d, _row, choice) => onOverturn(own.find((x) => String(x.id) === d.id)!, choice)}
        onClose={onClose}
      />
    </div>
  );
}

/** temet-work's screen for one project: the project, its stages and its agents on the left, Needs you and the issues in the middle, the selected issue on the right. */
export function Radar({ daemon = "stopped", groupBy: firstGroupBy = "milestone", selected: firstSelected = "clacks#212", tab: firstTab, overturn }: RadarProps) {
  const running = daemon === "running";
  const issues = issuesFor(running);
  const agents = running ? runningAgents : [];
  const [groupBy, setGroupBy] = useState<GroupBy>(firstGroupBy);
  const [selected, setSelected] = useState<string | null>(firstSelected);
  const [tab, setTab] = useState<IssueTab | undefined>(firstTab ?? (allDecisions.some((d) => d.issue === firstSelected) ? "decisions" : "plan"));
  const [overturns, setOverturns] = useState<Record<number, Overturn>>(overturn ? { [overturn.decision]: overturn } : {});

  const open = allDecisions.filter((d) => overturns[d.id]?.state !== "sent");
  // One Needs-you row per issue with open decisions: the costliest first, then the most decisions.
  const needs: NeedsYouIssue[] = [...new Set(open.map((d) => d.issue))]
    .map((key) => {
      const own = open.filter((d) => d.issue === key).sort(byCost);
      return { key, title: issues.find((i) => i.key === key)!.title, costs: own.map((d) => d.cost), overturnBefore: own[0].point };
    })
    .sort((a, b) => costRank[a.costs[0]] - costRank[b.costs[0]] || b.costs.filter((c) => c === b.costs[0]).length - a.costs.filter((c) => c === a.costs[0]).length || b.costs.length - a.costs.length);

  const select = (key: string, nextTab?: IssueTab) => {
    setSelected(key);
    setTab(nextTab ?? (open.some((d) => d.issue === key) ? "decisions" : "plan"));
  };

  const send = (d: Decision, choice: OverturnChoice) => {
    setOverturns((m) => ({ ...m, [d.id]: { state: "sending", ...choice } }));
    // The app sends `temet-work overturn DECISION OPTION REASON` over the daemon's socket.
    window.setTimeout(() => setOverturns((m) => ({ ...m, [d.id]: { state: running ? "sent" : "failed", ...choice } })), 1200);
  };

  const issue = selected ? issues.find((i) => i.key === selected) : undefined;
  return (
    <AppShell
      navLabel="Project, stages and agents"
      nav={<Nav running={running} issues={issues} open={open.length} />}
      sideLabel={issue ? `Issue ${issue.key}` : undefined}
      side={
        issue && (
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
            onSelect={(key) => select(key)}
          />
        )
      }
    >
      <Middle
        issues={issues}
        agents={agents}
        groupBy={groupBy}
        onGroupBy={setGroupBy}
        needs={needs}
        selected={selected}
        onSelect={(key) => select(key)}
        onNeed={(key) => select(key, "decisions")}
      />
    </AppShell>
  );
}
