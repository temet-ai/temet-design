// temet-work's main screen for one project (radar), composed from the design system's parts only.
// The sample data is in ./data.ts; radar#44 has a plan, pull request, review and decisions, radar#47 a plan.
import { useEffect, useLayoutEffect, useRef, useState, type JSX } from "react";
import { Box, Console, Database, Desktop, GitBranch, Layout, Link, Notifications, Search } from "@blueprintjs/icons";
import {
  Alert, AppShell, GroupList, IssuePane, IssueTable, MeterList, MilestonePanel, motion, NeedsYou, OverlayToaster, PageHeader,
  SegmentedControl, SideNav, type NeedsYouDecision, type Toaster,
} from "@temet-ai/design";
import { areas, groups, issue, limits, machines, needProject, needsYou, plans, project, sameDecision } from "./data";

const projectIcons: Record<string, JSX.Element> = {
  terminal: <Console />, database: <Database />, search: <Search />, link: <Link />, layout: <Layout />, server: <Desktop />, box: <Box />,
};

type GroupBy = "milestone" | "stage" | "group";
/** What an Overturn button asks to overturn. */
type Ask = { issue: string; by: string; took: string; need?: NeedsYouDecision; row?: HTMLElement; decision?: string };

/** The confirm question, such as "Overturn the arbiter's decision on radar#51? Claude chose to page the channel list…". */
function question({ by, issue: key, took }: Ask) {
  const [role, runtime] = by.split(" · ");
  return `Overturn the ${role}'s decision on ${key}? ${runtime ?? role} chose to ${took.charAt(0).toLowerCase()}${took.slice(1)}.`;
}

function Nav({ needs }: { needs: NeedsYouDecision[] }) {
  // Each project's count is what in Needs you belongs to it, so it drops when a decision is overturned.
  // The sample has data for radar only, so selecting another project changes nothing.
  const navAreas = areas.map((a) => ({
    ...a,
    projects: a.projects.map((p) => ({ ...p, icon: projectIcons[p.icon], waiting: needs.filter((n) => needProject[n.id] === p.id).length })),
  }));
  return (
    <SideNav areas={navAreas} selected={project.id}>
      <GroupList groups={groups} />
      <MeterList title="Machines" meters={machines} />
      <MeterList title="Limits" meters={limits} />
    </SideNav>
  );
}

function Middle({ selected, onSelect, needs, onOverturn }: { selected: string; onSelect: (key: string) => void; needs: NeedsYouDecision[]; onOverturn: (ask: Ask) => void }) {
  const [by, setBy] = useState<GroupBy>("milestone");
  const all = project.milestones.flatMap((m) => m.issues);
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
            value={by}
            onValueChange={(v) => setBy(v as GroupBy)}
            options={[
              { label: "Milestone", value: "milestone" },
              { label: "Stage", value: "stage" },
              { label: "Group", value: "group" },
            ]}
          />
        }
      />
      <NeedsYou
        buildUp
        decisions={needs}
        note={`${needs.length}, costliest to undo first`}
        onOverturn={(n, row) => onOverturn({ issue: n.issue ?? "", by: n.by, took: n.took, need: n, row })}
      />
      {by === "milestone" ? (
        project.milestones.map((m) => (
          <MilestonePanel key={m.name} buildUp name={m.name} done={m.done} total={m.total} due={m.due}>
            <IssueTable issues={m.issues} selected={selected} onSelect={onSelect} />
          </MilestonePanel>
        ))
      ) : (
        <MilestonePanel
          key={by}
          buildUp
          name={by === "stage" ? "By stage" : "By group"}
          // With one group, its own row already gives the count.
          summary={new Set(all.map((i) => (by === "stage" ? i.stage : i.group))).size > 1 ? `${all.length} issues` : undefined}
        >
          <IssueTable issues={all} groupBy={by} selected={selected} onSelect={onSelect} />
        </MilestonePanel>
      )}
    </>
  );
}

function Side({ selected, overturned, onOverturn }: { selected: string; overturned: Set<string>; onOverturn: (ask: Ask) => void }) {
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

  const ms = project.milestones.find((m) => m.issues.some((x) => x.key === shown))!;
  const i = ms.issues.find((x) => x.key === shown)!;
  const full = i.key === issue.key;
  // Every issue shows the same facts first, then whatever it has so far as tabs.
  return (
    <div ref={region}>
      <IssuePane
        key={i.key}
        issueKey={i.key}
        title={i.title}
        stage={i.stage}
        facts={[
          { label: "Milestone", value: ms.name },
          { label: "Group", value: i.group },
          { label: "Agent", value: i.agent },
          { label: "Round", value: i.round > 0 ? i.round : "Not reviewed yet" },
          { label: "Updated", value: i.updated },
        ]}
        plan={full ? issue.plan : plans[i.key]}
        pull={full ? issue.pull : undefined}
        rounds={full ? issue.rounds : undefined}
        decisions={full ? issue.decisions.map((d) => (overturned.has(d.id) ? { ...d, overturned: "Overturned just now" } : d)) : []}
        // An issue's open decisions are already in Needs you, so the pane opens on the plan.
        defaultTab="plan"
        onOverturn={(d) => onOverturn({ issue: i.key, by: d.by, took: d.took, decision: d.id })}
      />
    </div>
  );
}

/** The radar project in temet-work: projects and agents on the left, issues in the middle, the selected issue on the right. */
export function Radar() {
  const [selected, setSelected] = useState(issue.key);
  const [needs, setNeeds] = useState(needsYou);
  const [overturned, setOverturned] = useState<Set<string>>(new Set());
  const [ask, setAsk] = useState<Ask | null>(null);
  const toaster = useRef<Toaster | null>(null);

  useEffect(() => {
    let live = true;
    void OverlayToaster.create({ position: "bottom-right" }).then((t) => {
      if (live) toaster.current = t;
    });
    return () => {
      live = false;
    };
  }, []);

  const overturn = () => {
    if (!ask) return;
    const done = ask;
    setAsk(null);
    // A Needs-you row and a decision in the pane can be the same decision; overturning one overturns both.
    const need = done.need ?? needs.find((n) => sameDecision[n.id] === done.decision);
    const decision = done.decision ?? (done.need ? sameDecision[done.need.id] : undefined);
    const drop = () => setNeeds((list) => list.filter((n) => n !== need));
    if (need && done.row) motion.collapse(done.row, false).finished.then(drop);
    else if (need) drop();
    if (decision) setOverturned((s) => new Set(s).add(decision));
    toaster.current?.show({ message: `Overturned on ${done.issue}: ${done.took}`, icon: <Notifications />, timeout: 5000 });
  };

  return (
    <>
      <AppShell
        navLabel="Projects, agents and machines"
        nav={<Nav needs={needs} />}
        sideLabel={`Issue ${selected}`}
        side={<Side selected={selected} overturned={overturned} onOverturn={setAsk} />}
      >
        <Middle selected={selected} onSelect={setSelected} needs={needs} onOverturn={setAsk} />
      </AppShell>
      <Alert isOpen={!!ask} cancelButtonText="Cancel" confirmButtonText="Overturn" intent="primary" onCancel={() => setAsk(null)} onConfirm={overturn}>
        {ask && <p>{question(ask)}</p>}
      </Alert>
    </>
  );
}
