import { useState, type ReactNode } from "react";
import {
  Button, HTMLTable, ProgressBar, SegmentedControl, Section, SectionCard, Tab, Tabs, Tag, Tooltip, Tree, Card,
  type TreeNodeInfo, type Intent,
} from "@blueprintjs/core";
import {
  Box, Cog, Comparison, Console, Database, Edit, Error, EyeOpen, GitBranch, GitMerge, Layers, Layout, Link, Minus,
  Notifications, Pause, Plus, Properties, Refresh, Rocket, Search, TickCircle, Time, BanCircle, Desktop,
} from "@blueprintjs/icons";
import { areas, groups, machines, limits, project, issue, needsYou, type Stage, type Status } from "./data";

const projectIcons: Record<string, React.JSX.Element> = {
  terminal: <Console />, database: <Database />, search: <Search />, link: <Link />, layout: <Layout />, server: <Desktop />, box: <Box />,
};
const stageIcons: Record<Stage, React.JSX.Element> = {
  refining: <Edit />, working: <Cog />, "in review": <EyeOpen />, "with arbiter": <Comparison />,
  checks: <Properties />, merging: <GitMerge />, deployed: <Rocket />,
};
const statusView: Record<Status, { icon: React.JSX.Element; word: string; intent: Intent }> = {
  ok: { icon: <TickCircle />, word: "Passed", intent: "success" },
  running: { icon: <Refresh />, word: "Running", intent: "primary" },
  waiting: { icon: <Time />, word: "Waiting", intent: "none" },
  failed: { icon: <Error />, word: "Failed", intent: "danger" },
  idle: { icon: <Pause />, word: "Idle", intent: "none" },
};

function StatusTag({ status, word }: { status: Status; word?: string }) {
  const s = statusView[status];
  return <Tag minimal intent={s.intent} icon={s.icon}>{word ?? s.word}</Tag>;
}
function StageTag({ stage }: { stage: Stage }) {
  return <Tag minimal icon={stageIcons[stage]}>{stage}</Tag>;
}
/** Cut-corner frame; the border follows the cut. */
function Cut({ children, attn }: { children: ReactNode; attn?: boolean }) {
  return <div className={"cut" + (attn ? " attn" : "")}>{children}</div>;
}
function Heading({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return <h2 className="h"><span>{children}</span>{right && <small>{right}</small>}</h2>;
}

function NavTree({ selected }: { selected: string }) {
  const [open, setOpen] = useState<Record<string, boolean>>({ temet: true, guild: true });
  const nodes: TreeNodeInfo[] = areas.map((a) => ({
    id: a.id,
    className: "area",
    label: a.name,
    icon: open[a.id] ? <Minus /> : <Plus />,
    isExpanded: open[a.id],
    childNodes: a.projects.map((p) => ({
      id: p.id,
      label: p.name,
      icon: projectIcons[p.icon],
      isSelected: p.id === selected,
      secondaryLabel: p.waiting > 0 ? (
        <Tooltip content={`${p.waiting} waiting`} compact><Tag minimal>{p.waiting}</Tag></Tooltip>
      ) : undefined,
    })),
  }));
  return (
    <Tree
      className="nav-tree"
      contents={nodes}
      onNodeClick={(n) => { if (areas.some((a) => a.id === n.id)) setOpen((o) => ({ ...o, [n.id as string]: !o[n.id as string] })); }}
    />
  );
}

function Sidebar() {
  return (
    <aside className="col col-left">
      <NavTree selected="radar" />
      <div>
        <Heading>Groups</Heading>
        {groups.map((g) => (
          <div className="grp" key={g.id}>
            <div className="row" style={{ justifyContent: "space-between", fontWeight: 600 }}>
              <span>{g.name}</span><span className="muted" style={{ fontWeight: 400, fontSize: 12 }}>{g.milestone}</span>
            </div>
            {g.agents.map((a) => (
              <div className="agent" key={a.id}>
                <div className="l1"><span>{a.role}</span><StatusTag status={a.status} /></div>
                <div className="l2">{a.runtime} · {a.model} · {a.machine}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div>
        <Heading>Machines</Heading>
        {machines.map((m) => (
          <div className="slot" key={m.name}>
            <div className="l1"><span>{m.name}</span><span className="muted">{m.used} / {m.slots} slots</span></div>
            <ProgressBar intent="primary" value={m.used / m.slots} stripes={false} animate={false} />
          </div>
        ))}
      </div>
      <div>
        <Heading>Limits</Heading>
        {limits.map((l) => (
          <div className="slot" key={l.account + l.window}>
            <div className="l1"><span>{l.account} · {l.window}</span><span>{l.used}%</span></div>
            <ProgressBar intent="primary" value={l.used / 100} stripes={false} animate={false} />
            <div className="muted" style={{ fontSize: 12, marginTop: 2 }}>Resets {l.resets}</div>
          </div>
        ))}
      </div>
    </aside>
  );
}

function NeedsYou() {
  return (
    <Cut attn>
      <Card>
        <div style={{ padding: "8px 12px 4px" }}>
          <Heading right={`${needsYou.length}, costliest to undo first`}>
            <span className="needs-title"><Notifications />Needs you</span>
          </Heading>
        </div>
        {needsYou.map((n) => (
          <div className="need" key={n.issue}>
            <div className="meta"><b>{n.issue}</b><span>{n.by}</span><Tag minimal icon={<Error />} intent={n.cost === "low" ? "none" : "warning"}>{n.cost} to undo</Tag></div>
            <div className="took">{n.took}</div>
            <div className="act"><span className="attn-text">Overturn before {n.overturnBefore}</span><Button size="small" intent="warning" variant="outlined">Overturn</Button></div>
          </div>
        ))}
      </Card>
    </Cut>
  );
}

type Issue = (typeof project.milestones)[number]["issues"][number];
function IssueTable({ issues, sel, onSel }: { issues: Issue[]; sel: string; onSel: (k: string) => void }) {
  return (
    <HTMLTable compact interactive style={{ width: "100%" }}>
      <thead><tr><th>Key</th><th>Title</th><th>Stage</th><th>Agent</th><th>Updated</th></tr></thead>
      <tbody>
        {issues.map((i) => (
          <tr key={i.key} className={i.key === sel ? "sel" : ""} onClick={() => onSel(i.key)}>
            <td className="mono">{i.key}</td>
            <td className="title-cell">{i.title}</td>
            <td><StageTag stage={i.stage} /></td>
            <td className="muted" style={{ whiteSpace: "nowrap" }}>{i.agent}</td>
            <td className="muted" style={{ whiteSpace: "nowrap" }}>{i.updated}</td>
          </tr>
        ))}
      </tbody>
    </HTMLTable>
  );
}
type GroupBy = "milestone" | "stage" | "group";
function Middle({ sel, onSel }: { sel: string; onSel: (k: string) => void }) {
  const [by, setBy] = useState<GroupBy>("milestone");
  const all = project.milestones.flatMap((m) => m.issues);
  const sections: { name: string; sub: string; progress?: number; issues: Issue[] }[] =
    by === "milestone" ? project.milestones.map((m) => ({ name: m.name, sub: `${m.done} / ${m.total} done · due ${m.due}`, progress: m.done / m.total, issues: m.issues }))
    : by === "stage" ? (["refining", "working", "in review", "with arbiter", "checks", "merging", "deployed"] as Stage[]).map((s) => ({ name: s, sub: "", issues: all.filter((i) => i.stage === s) })).filter((s) => s.issues.length)
    : [...new Set(all.map((i) => i.group))].map((g) => ({ name: g, sub: "", issues: all.filter((i) => i.group === g) }));
  return (
    <main className="col col-mid">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 20, lineHeight: 1.2 }}>{project.name}</h1>
          <div className="row muted" style={{ gap: 14, marginTop: 2 }}>
            <span className="row"><Link /> {project.tracker}</span>
            <span className="row"><GitBranch /> {project.codeHost}</span>
          </div>
        </div>
        <div className="row"><span className="muted">Group by</span>
          <SegmentedControl size="small" intent="primary" value={by} onValueChange={(v) => setBy(v as GroupBy)}
            options={[{ label: "Milestone", value: "milestone" }, { label: "Stage", value: "stage" }, { label: "Group", value: "group" }]} />
        </div>
      </div>
      <NeedsYou />
      {sections.map((s) => (
        <Cut key={s.name}>
          <Section compact elevation={0} title={s.name} subtitle={s.sub || `${s.issues.length} issues`}
            rightElement={s.progress !== undefined ? <div style={{ width: 120 }}><ProgressBar intent="primary" value={s.progress} stripes={false} animate={false} /></div> : undefined}>
            <SectionCard padded={false}><IssueTable issues={s.issues} sel={sel} onSel={onSel} /></SectionCard>
          </Section>
        </Cut>
      ))}
    </main>
  );
}

function Overturn({ before }: { before: string }) {
  return (
    <div className="foot">
      <span className="attn-text">Overturn before {before}</span>
      <Button size="small" intent="warning" variant="outlined">Overturn</Button>
    </div>
  );
}
function Right() {
  const [tab, setTab] = useState<string>("decisions");
  return (
    <aside className="col col-right">
      <div>
        <h2 className="issue-title">{issue.title}</h2>
        <div className="row"><span className="mono">{issue.key}</span><StageTag stage={issue.stage} /></div>
      </div>
      <Tabs id="issue" selectedTabId={tab} onChange={(t) => setTab(String(t))} renderActiveTabPanelOnly>
        <Tab id="plan" title="Plan" panel={
          <div>
            <dl className="kv" style={{ margin: "0 0 4px" }}>
              <dt>Folder</dt><dd className="mono">{issue.plan.folder}</dd>
              <dt>Merge</dt><dd>{issue.plan.merge}</dd>
            </dl>
            {issue.plan.checks.map((c) => (
              <div className="check" key={c.doneWhen}>
                <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start" }}><span style={{ fontWeight: 600 }}>{c.doneWhen}</span><StatusTag status={c.status} /></div>
                <div className="muted" style={{ fontSize: 12 }}>Proven by <span className="mono">{c.provenBy}</span></div>
              </div>
            ))}
          </div>} />
        <Tab id="pr" title="Pull request" panel={
          <dl className="kv">
            <dt>Number</dt><dd>#{issue.pull.number}</dd>
            <dt>Branch</dt><dd className="mono">{issue.pull.branch}</dd>
            <dt>CI</dt><dd><StatusTag status={issue.pull.ci} word={issue.pull.ciText} /></dd>
            <dt>Lines</dt><dd><Tag minimal intent="primary">+{issue.pull.additions}</Tag> <Tag minimal intent="warning">−{issue.pull.deletions}</Tag></dd>
            <dt>Files</dt><dd>{issue.pull.files}</dd>
          </dl>} />
        <Tab id="review" title="Review" panel={<Rounds />} />
        <Tab id="decisions" title="Decisions" panel={
          <div>
            {issue.decisions.map((d) => (
              <div className="dec" key={d.id}>
                <div className="muted" style={{ fontSize: 12 }}>{d.by} · {d.at}</div>
                <div className="took">{d.took}</div>
                <dl>
                  <dt>Weighed</dt><dd>{d.weighed.map((w) => <Tag minimal key={w}>{w}</Tag>)}</dd>
                  <dt>Why</dt><dd style={{ display: "block" }}>{d.why}</dd>
                </dl>
                <Overturn before={d.overturnBefore} />
              </div>
            ))}
          </div>} />
      </Tabs>
      {tab !== "review" && <Cut><Section compact elevation={0} title="Review rounds"><SectionCard><Rounds /></SectionCard></Section></Cut>}
    </aside>
  );
}
function Rounds() {
  return (
    <div>
      {issue.rounds.map((r) => (
        <div key={r.n} style={{ marginBottom: 6 }}>
          <div className="row" style={{ justifyContent: "space-between", fontWeight: 600 }}>
            <span>Round {r.n} <span className="muted" style={{ fontWeight: 400 }}>· {r.by}</span></span>
            {r.verdict === "blocked" ? <Tag minimal intent="warning" icon={<BanCircle />}>Blocked</Tag> : <Tag minimal intent="primary" icon={<Refresh />}>In progress</Tag>}
          </div>
          {r.points.map((p) => (
            <div className="point" key={p.text}>
              <p>{p.text}</p>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start" }}>
                <span className="reply">{p.reply ? `Author: ${p.reply}` : "No reply yet"}</span>
                {p.resolved ? <Tag minimal intent="success" icon={<TickCircle />}>Resolved</Tag> : <Tag minimal intent="warning" icon={<Error />}>Open</Tag>}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [sel, setSel] = useState("radar#44");
  void Layers;
  return (
    <div className="app bp6-dark">
      <Sidebar />
      <Middle sel={sel} onSel={setSel} />
      <Right />
    </div>
  );
}
