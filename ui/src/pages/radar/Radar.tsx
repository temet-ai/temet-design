// temet-work's main screen for one project (radar), built from the design system. The sample data
// is in ./data.ts; it has full detail for radar#44 only.
import { useEffect, useLayoutEffect, useRef, useState, type JSX, type ReactNode } from "react";
import { Box, Console, Database, Desktop, GitBranch, InfoSign, Layout, Link, Notifications, Search, WarningSign } from "@blueprintjs/icons";
import {
  Alert, AttentionButton, AttentionText, CutPanel, HTMLTable, motion, OverlayToaster, PlusMinusTree, ProgressBar, Section, SectionCard,
  SegmentedControl, StageTag, StatusTag, Tab, TableRow, Tabs, Tag, Tooltip, type StatusName, type Toaster, type TreeNodeInfo,
} from "@temet-ai/design";
import { areas, groups, issue, limits, machines, needsYou, project, stages, type Status } from "./data";
import "./radar.css";

const projectIcons: Record<string, JSX.Element> = {
  terminal: <Console />, database: <Database />, search: <Search />, link: <Link />, layout: <Layout />, server: <Desktop />, box: <Box />,
};
/** temet-work's run status, in the design system's status vocabulary. */
const statusOf: Record<Status, StatusName> = { ok: "passed", running: "running", waiting: "waiting", failed: "failed", idle: "idle" };
const costIntent = { high: "warning", medium: "warning", low: "none" } as const;

type Issue = (typeof project.milestones)[number]["issues"][number];
type Need = (typeof needsYou)[number];
type Decision = (typeof issue.decisions)[number];
type GroupBy = "milestone" | "stage" | "group";
/** What an Overturn button asks to overturn. */
type Ask = { issue: string; by: string; took: string; need?: Need; row?: HTMLElement; decision?: string };

function Heading({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <h2 className="rd-h">
      <span>{children}</span>
      {right && <small>{right}</small>}
    </h2>
  );
}

// ---------- Left: everything across projects ----------

function NavTree() {
  // The sample has data for radar only, so the other repositories can't be opened here.
  const nodes: TreeNodeInfo[] = areas.map((a) => ({
    id: a.id,
    label: a.name,
    childNodes: a.projects.map((p) => ({
      id: p.id,
      label: p.name,
      icon: projectIcons[p.icon],
      isSelected: p.id === project.id,
      disabled: p.id !== project.id,
      secondaryLabel:
        p.waiting > 0 ? (
          <Tooltip content={`${p.waiting} waiting on you`} compact placement="right">
            <Tag minimal className={p.id === project.id ? undefined : "rd-dim"}>
              {p.waiting}
            </Tag>
          </Tooltip>
        ) : undefined,
    })),
  }));
  return <PlusMinusTree className="rd-nav" contents={nodes} defaultExpanded={areas.map((a) => a.id)} />;
}

function Sidebar() {
  return (
    <aside className="rd-col rd-left" aria-label="Projects, agents and machines">
      <NavTree />
      <section>
        <Heading>Groups</Heading>
        {groups.map((g) => (
          <div className="rd-group" key={g.id}>
            <div className="rd-group-head">
              <span>{g.name}</span>
              <span className="rd-muted">{g.milestone}</span>
            </div>
            {g.agents.map((a) => {
              const where = `${a.machine} · ${a.model}`;
              return (
                <div className="rd-agent" key={a.id}>
                  <span className="rd-agent-role">{a.role}</span>
                  <span className="rd-agent-where" title={`${a.runtime} · ${where}`}>
                    {where}
                  </span>
                  <StatusTag status={statusOf[a.status]} />
                </div>
              );
            })}
          </div>
        ))}
      </section>
      <section>
        <Heading>Machines</Heading>
        {machines.map((m) => (
          <div className="rd-meter" key={m.name}>
            <div className="rd-meter-l1">
              <span>{m.name}</span>
              <span className="rd-muted">
                {m.used} / {m.slots} slots
              </span>
            </div>
            <ProgressBar intent="primary" value={m.used / m.slots} stripes={false} animate={false} aria-label={`${m.name} build slots in use`} />
          </div>
        ))}
      </section>
      <section>
        <Heading>Limits</Heading>
        {limits.map((l) => (
          <div className="rd-meter" key={l.account + l.window}>
            <div className="rd-meter-l1">
              <span className="rd-nowrap">
                {l.account} {l.window.replace(" hours", " h").replace(" days", " d")}
              </span>
              <span className="rd-nowrap">
                {l.used}% <span className="rd-muted">· resets {l.resets}</span>
              </span>
            </div>
            <ProgressBar intent="primary" value={l.used / 100} stripes={false} animate={false} aria-label={`${l.account} ${l.window} use`} />
          </div>
        ))}
      </section>
    </aside>
  );
}

// ---------- Middle: the selected project ----------

/** Agents' decisions for the person to read, costliest to undo first. A row leaves when it is overturned. */
function NeedsYou({ needs, onOverturn }: { needs: Need[]; onOverturn: (ask: Ask) => void }) {
  return (
    <CutPanel attention buildUp className="rd-needs">
      <div className="rd-needs-head">
        <Heading right={`${needs.length}, costliest to undo first`}>
          <AttentionText className="rd-needs-title">
            <Notifications />
            Needs you
          </AttentionText>
        </Heading>
      </div>
      {needs.map((n) => (
        <div className="rd-need" key={n.issue} data-row>
          <div className="rd-need-meta">
            <b>{n.issue}</b>
            <span>{n.by}</span>
            <Tag className="rd-keep" minimal intent={costIntent[n.cost as keyof typeof costIntent]} icon={n.cost === "low" ? <InfoSign /> : <WarningSign />}>
              {n.cost} to undo
            </Tag>
          </div>
          <div className="rd-need-took">{n.took}</div>
          <div className="rd-need-act">
            <AttentionText>Overturn before {n.overturnBefore}</AttentionText>
            <AttentionButton
              size="small"
              text="Overturn"
              onClick={(e) => onOverturn({ issue: n.issue, by: n.by, took: n.took, need: n, row: (e.currentTarget as HTMLElement).closest(".rd-need") as HTMLElement })}
            />
          </div>
        </div>
      ))}
    </CutPanel>
  );
}

type Group = { name: ReactNode; key: string; count: number; issues: Issue[] };

/** The issues as one table, optionally in groups. The column the grouping already states is left out. */
function IssueTable({ groups: gs, showStage, showAgent, selected, onSelect }: { groups: Group[]; showStage: boolean; showAgent: boolean; selected: string; onSelect: (key: string) => void }) {
  const cols = 3 + Number(showStage) + Number(showAgent);
  const grouped = gs.length > 1 || gs[0]?.name !== null;
  return (
    <HTMLTable compact interactive className="rd-issues">
      <colgroup>
        <col className="rd-c-key" />
        <col />
        {showStage && <col className="rd-c-stage" />}
        {showAgent && <col className="rd-c-agent" />}
        <col className="rd-c-updated" />
      </colgroup>
      <thead>
        <tr>
          <th>Key</th>
          <th>Title</th>
          {showStage && <th>Stage</th>}
          {showAgent && <th>Agent</th>}
          <th>Updated</th>
        </tr>
      </thead>
      {gs.map((g) => (
        <tbody key={g.key}>
          {grouped && (
            <tr className="rd-group-row">
              <th colSpan={cols} scope="colgroup">
                <span className="rd-cell-tag">
                  {g.name}
                  <span className="rd-muted rd-normal">{g.count === 1 ? "1 issue" : `${g.count} issues`}</span>
                </span>
              </th>
            </tr>
          )}
          {g.issues.map((i) => (
            <TableRow key={i.key} selected={i.key === selected} onClick={() => onSelect(i.key)}>
              <td className="rd-mono">{i.key}</td>
              <td title={i.title}>
                <div className="rd-title">{i.title}</div>
              </td>
              {showStage && (
                <td>
                  <span className="rd-cell-tag">
                    <StageTag stage={i.stage} />
                  </span>
                </td>
              )}
              {showAgent && <td className="rd-muted rd-nowrap">{i.agent}</td>}
              <td className="rd-muted rd-nowrap">{i.updated}</td>
            </TableRow>
          ))}
        </tbody>
      ))}
    </HTMLTable>
  );
}

function Middle({ selected, onSelect, needs, onOverturn }: { selected: string; onSelect: (key: string) => void; needs: Need[]; onOverturn: (ask: Ask) => void }) {
  const [by, setBy] = useState<GroupBy>("milestone");
  // A narrow middle leaves out the Agent column: the agent shows in the issue pane and under Groups.
  const self = useRef<HTMLElement>(null);
  const [narrow, setNarrow] = useState(false);
  useLayoutEffect(() => {
    const el = self.current;
    if (!el) return;
    const watch = new ResizeObserver(([e]) => setNarrow(e.contentRect.width < 680));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  const all = project.milestones.flatMap((m) => m.issues);

  const panels =
    by === "milestone"
      ? project.milestones.map((m) => (
          <CutPanel key={m.name} buildUp>
            <Section
              compact
              elevation={0}
              headingLevel={2}
              title={m.name}
              subtitle={`${m.done} / ${m.total} done · due ${m.due}`}
              rightElement={
                <div className="rd-section-progress">
                  <ProgressBar intent="primary" value={m.done / m.total} stripes={false} animate={false} aria-label={`${m.name} done`} />
                </div>
              }
            >
              <SectionCard padded={false}>
                <IssueTable groups={[{ name: null, key: m.name, count: m.issues.length, issues: m.issues }]} showStage showAgent={!narrow} selected={selected} onSelect={onSelect} />
              </SectionCard>
            </Section>
          </CutPanel>
        ))
      : [
          <CutPanel key={by} buildUp>
            <Section compact elevation={0} headingLevel={2} title={by === "stage" ? "By stage" : "By group"} subtitle={`${all.length} issues`}>
              <SectionCard padded={false}>
                <IssueTable
                  groups={
                    by === "stage"
                      ? stages
                          .map((s) => ({ name: <StageTag stage={s} />, key: s, issues: all.filter((i) => i.stage === s) }))
                          .filter((g) => g.issues.length)
                          .map((g) => ({ ...g, count: g.issues.length }))
                      : [...new Set(all.map((i) => i.group))].map((g) => {
                          const issues = all.filter((i) => i.group === g);
                          return { name: <b>{g}</b>, key: g, issues, count: issues.length };
                        })
                  }
                  showStage={by !== "stage"}
                  showAgent={!narrow}
                  selected={selected}
                  onSelect={onSelect}
                />
              </SectionCard>
            </Section>
          </CutPanel>,
        ];

  return (
    <section ref={self} className="rd-col rd-mid" aria-label={`${project.name} issues`}>
      <header className="rd-page-head">
        <div>
          <h1 className="rd-h1">{project.name}</h1>
          <div className="rd-where">
            <span>
              <Link /> <span className="rd-muted">Issues</span> {project.tracker}
            </span>
            <span>
              <GitBranch /> <span className="rd-muted">Code</span> {project.codeHost}
            </span>
          </div>
        </div>
        <div className="rd-groupby">
          <span className="rd-muted" id="rd-groupby-label">
            Group by
          </span>
          <SegmentedControl
            aria-labelledby="rd-groupby-label"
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
        </div>
      </header>
      {needs.length > 0 && <NeedsYou needs={needs} onOverturn={onOverturn} />}
      {panels}
    </section>
  );
}

// ---------- Right: the selected issue ----------

function Rounds() {
  return (
    <div className="rd-rounds">
      {issue.rounds.map((r) => (
        <div key={r.n} className="rd-round" data-row>
          <div className="rd-round-head">
            <span>
              Round {r.n} <span className="rd-muted rd-normal">· {r.by}</span>
            </span>
            <StatusTag status={r.verdict === "blocked" ? "blocked" : "inProgress"} />
          </div>
          {r.points.map((p) => (
            <div className="rd-point" key={p.text}>
              <p>{p.text}</p>
              <div className="rd-point-foot">
                <span className="rd-muted">{p.reply ? `Author: ${p.reply}` : "No reply yet"}</span>
                <StatusTag status={p.resolved ? "resolved" : "open"} />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function IssueDetail({ overturned, onOverturn }: { overturned: Set<string>; onOverturn: (ask: Ask) => void }) {
  const [tab, setTab] = useState<string>("decisions");
  const decision = (d: Decision) => (
    <div className="rd-dec" key={d.id} data-row>
      <div className="rd-muted rd-small">
        {d.by} · {d.at}
      </div>
      <div className="rd-dec-took">{d.took}</div>
      <dl className="rd-kv rd-kv-narrow">
        <dt>Weighed</dt>
        <dd className="rd-tags">
          {d.weighed.map((w) => (
            <Tag minimal key={w}>
              {w}
            </Tag>
          ))}
        </dd>
        <dt>Why</dt>
        <dd>{d.why}</dd>
      </dl>
      <div className="rd-overturn">
        {overturned.has(d.id) ? (
          <span className="rd-muted">Overturned just now</span>
        ) : (
          <>
            <AttentionText>Overturn before {d.overturnBefore}</AttentionText>
            <AttentionButton size="small" text="Overturn" onClick={() => onOverturn({ issue: issue.key, by: d.by, took: d.took, decision: d.id })} />
          </>
        )}
      </div>
    </div>
  );
  return (
    <>
      <Tabs id="rd-issue" selectedTabId={tab} onChange={(t) => setTab(String(t))} renderActiveTabPanelOnly>
        <Tab
          id="plan"
          title="Plan"
          panel={
            <div>
              <dl className="rd-kv">
                <dt>Folder</dt>
                <dd className="rd-mono">{issue.plan.folder}</dd>
                <dt>Merge</dt>
                <dd>{issue.plan.merge}</dd>
              </dl>
              {issue.plan.checks.map((c) => (
                <div className="rd-check" key={c.doneWhen} data-row>
                  <div className="rd-check-head">
                    <span className="rd-strong">{c.doneWhen}</span>
                    <StatusTag status={statusOf[c.status]} />
                  </div>
                  <div className="rd-muted rd-small">
                    Proven by <span className="rd-mono">{c.provenBy}</span>
                  </div>
                </div>
              ))}
            </div>
          }
        />
        <Tab
          id="pr"
          title="Pull request"
          panel={
            <dl className="rd-kv">
              <dt>Number</dt>
              <dd>#{issue.pull.number}</dd>
              <dt>Branch</dt>
              <dd className="rd-mono">{issue.pull.branch}</dd>
              <dt>CI</dt>
              <dd>
                <StatusTag status={statusOf[issue.pull.ci]}>{issue.pull.ciText}</StatusTag>
              </dd>
              <dt>Lines</dt>
              <dd>
                +{issue.pull.additions} −{issue.pull.deletions}
              </dd>
              <dt>Files</dt>
              <dd>{issue.pull.files}</dd>
            </dl>
          }
        />
        <Tab id="review" title="Review" panel={<Rounds />} />
        <Tab id="decisions" title="Decisions" panel={<div>{issue.decisions.map(decision)}</div>} />
      </Tabs>
      {tab !== "review" && (
        <CutPanel>
          <Section compact elevation={0} headingLevel={3} title="Review rounds">
            <SectionCard>
              <Rounds />
            </SectionCard>
          </Section>
        </CutPanel>
      )}
    </>
  );
}

function IssueFacts({ i, milestone }: { i: Issue; milestone: string }) {
  return (
    <CutPanel padded>
      <dl className="rd-kv">
        <dt>Milestone</dt>
        <dd>{milestone}</dd>
        <dt>Group</dt>
        <dd>{i.group}</dd>
        <dt>Agent</dt>
        <dd>{i.agent}</dd>
        <dt>Round</dt>
        <dd>{i.round > 0 ? i.round : "Not reviewed yet"}</dd>
        <dt>Updated</dt>
        <dd>{i.updated}</dd>
      </dl>
    </CutPanel>
  );
}

function Right({ selected, overturned, onOverturn }: { selected: string; overturned: Set<string>; onOverturn: (ask: Ask) => void }) {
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
    motion.change(el, () => setShown(selected), () => [...el.querySelectorAll(":scope > *")]);
  }, [selected, shown]);

  const ms = project.milestones.find((m) => m.issues.some((x) => x.key === shown))!;
  const i = ms.issues.find((x) => x.key === shown)!;
  return (
    <section className="rd-col rd-right" aria-label={`Issue ${i.key}`}>
      <div ref={region} className="rd-right-body">
        <div>
          <h2 className="rd-issue-title">{i.title}</h2>
          <div className="rd-issue-meta">
            <span className="rd-mono">{i.key}</span>
            <StageTag stage={i.stage} />
          </div>
        </div>
        {i.key === issue.key ? <IssueDetail overturned={overturned} onOverturn={onOverturn} /> : <IssueFacts i={i} milestone={ms.name} />}
      </div>
    </section>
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
    if (done.need && done.row) motion.collapse(done.row, false).finished.then(() => setNeeds((list) => list.filter((n) => n !== done.need)));
    if (done.decision) setOverturned((s) => new Set(s).add(done.decision!));
    toaster.current?.show({ message: `Overturned on ${done.issue}: ${done.took}`, icon: <Notifications />, timeout: 5000 });
  };

  return (
    <div className="rd-app">
      <Sidebar />
      <main className="rd-main">
        <Middle selected={selected} onSelect={setSelected} needs={needs} onOverturn={setAsk} />
        <Right selected={selected} overturned={overturned} onOverturn={setAsk} />
      </main>
      <Alert isOpen={!!ask} cancelButtonText="Cancel" confirmButtonText="Overturn" intent="primary" icon={<Notifications />} onCancel={() => setAsk(null)} onConfirm={overturn}>
        {ask && (
          <p>
            Overturn {ask.by}'s decision on {ask.issue}: "{ask.took}"?
          </p>
        )}
      </Alert>
    </div>
  );
}
