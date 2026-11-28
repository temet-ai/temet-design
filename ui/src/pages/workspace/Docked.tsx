// Sketch 3, Docked: temet-work as a workbench of panels the person docks, tabs, splits, floats and
// maximises, as in an editor. The layout is kept in localStorage between visits. The work itself
// (issues, agents, plans, selection) comes from the shared WorkProvider in ./work, so a card dragged
// to another stage here is in that stage in the other layouts too.
//
// Default layout: a left column of Projects and Needs you, each as high as its rows, over the
// selected Issue; the Board across the rest, with Agents (each machine's slots) under it. Agents sits
// under the Board, not behind Needs you, so an agent can be dragged straight up onto a card.
//
// Two kinds of drag live side by side: a panel's tab is dragged with the browser's own drag and drop
// (dockview), a card or an agent with pointer events (dnd-kit, in WorkProvider). They start on
// different elements, so neither sees the other's drag.
import "dockview-react/dist/styles/dockview.css";
import "./docked.css";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { DockviewReact, type DockviewApi, type DockviewReadyEvent, type IDockviewHeaderActionsProps, type IDockviewPanelProps } from "dockview-react";
import { Add, Application, Edit, InfoSign, Maximize, Minimize, Reset, WarningSign } from "@blueprintjs/icons";
import {
  AttentionButton, AttentionText, Button, CheckList, ListRow, Menu, MenuItem, motion, Popover, PropertyList, STAGES, STAGE_NAMES, StageTag, Tooltip,
  type StageName,
} from "@temet-ai/design";
import { machines, projects } from "./data";
import { AgentToken, IssueCard, StageDrop, useWork } from "./work";

const KEY = "tw-dock";
const COST = { high: 0, medium: 1, low: 2 } as const;

/** The panels the workbench can hold, in the order the Add panel menu lists them. */
const PANELS = [
  { id: "projects", title: "Projects" },
  { id: "board", title: "Board" },
  { id: "issue", title: "Issue" },
  { id: "needs", title: "Needs you" },
  { id: "agents", title: "Agents" },
] as const;
type PanelId = (typeof PANELS)[number]["id"];

/** What only this layout keeps: the open project, overturned decisions and the way to Needs you. */
type Dock = {
  project: string;
  openProject: (id: string) => void;
  /** Selects an issue and opens its project. */
  openIssue: (key: string) => void;
  overturned: Set<string>;
  overturn: (key: string, row: HTMLElement | null) => void;
  /** Brings the Needs you panel forward and scrolls to the issue's row there. */
  showNeed: (key: string) => void;
};
const DockContext = createContext<Dock | null>(null);
const useDock = () => useContext(DockContext)!;

/** Props that make a row act as a control by mouse and by keyboard. */
const pick = (fn: () => void, selected: boolean) => ({
  role: "button",
  tabIndex: 0,
  "aria-pressed": selected,
  onClick: fn,
  onKeyDown: (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fn();
    }
  },
});

/**
 * Content that arrives row by row when it mounts. When `swap` changes the old content fades out and
 * the new rows arrive (motion.change), in the same element: the panel is never remounted.
 */
function Arrive({ swap, children, className }: { swap: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(swap);
  const [body, setBody] = useState(children);
  const first = useRef(true);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (first.current) {
      first.current = false;
      motion.arrive([...el.querySelectorAll("[data-row]")]);
      return;
    }
    if (swap === shown) {
      setBody(children);
      return;
    }
    motion.change(el, () => {
      setShown(swap);
      setBody(children);
    }, () => [...el.querySelectorAll("[data-row]")]);
  }, [swap, shown, children]);
  return (
    <div ref={ref} className={className}>
      {body}
    </div>
  );
}

// ----- Projects -----

function ProjectsPanel() {
  const w = useWork();
  const d = useDock();
  return (
    <div className="tw-dock-scroll">
      <div className="tw-dock-strip-head">
        <span className="tw-dock-area">temet</span>
        <span className="tw-dock-strip">
          {STAGE_NAMES.map((s) => {
            const Icon = STAGES[s];
            return (
              <Tooltip key={s} content={s} placement="top" compact>
                <span className="tw-dock-cell tw-dock-cell-head" aria-label={s}>
                  <Icon size={12} />
                </span>
              </Tooltip>
            );
          })}
        </span>
        <span className="tw-dock-needs-head">Needs you</span>
      </div>
      <Arrive swap="projects">
        {projects.map((p) => {
          const mine = w.issues.filter((i) => i.project === p.id);
          const needs = mine.filter((i) => i.needsYou && !d.overturned.has(i.key)).length;
          return (
            <div key={p.id} data-row className={p.id === d.project ? "tw-dock-project tw-dock-selected" : "tw-dock-project"} {...pick(() => d.openProject(p.id), p.id === d.project)}>
              <span className="tw-dock-project-name">{p.name}</span>
              <span className="tw-dock-strip" aria-label={`${p.name} issues by stage`}>
                {STAGE_NAMES.map((s) => {
                  const n = mine.filter((i) => i.stage === s).length;
                  return (
                    <span key={s} className={n ? "tw-dock-cell tw-dock-cell-full" : "tw-dock-cell"} aria-label={`${s}: ${n}`}>
                      {n || ""}
                    </span>
                  );
                })}
              </span>
              <span className="tw-dock-needs">{needs ? <AttentionText>{needs}</AttentionText> : <span className="tw-dock-muted">0</span>}</span>
            </div>
          );
        })}
      </Arrive>
    </div>
  );
}

// ----- Board -----

/**
 * The open project's issues, one column per stage across the panel in the order work moves. Each
 * column takes a dropped card; a stage with no issues is a narrow column with its icon that still
 * takes one, and widens while a card is carried.
 */
function BoardPanel() {
  const w = useWork();
  const d = useDock();
  const p = projects.find((x) => x.id === d.project)!;
  const mine = w.issues.filter((i) => i.project === p.id);
  const by = (s: StageName) => mine.filter((i) => i.stage === s);
  const cols = STAGE_NAMES.map((s) => (by(s).length ? "minmax(var(--tw-dock-col-min), 1fr)" : "var(--tw-dock-col-empty)")).join(" ");
  return (
    <div className="tw-dock-scroll">
      <Arrive swap={p.id} className="tw-dock-board">
        <div className="tw-dock-board-head" data-row>
          <span className="tw-dock-board-name">{p.name}</span>
          <span className="tw-dock-muted">{p.milestones.map((m) => `${m.name}, due ${m.due}`).join(" · ")}</span>
        </div>
        <div className="tw-dock-stages" style={{ gridTemplateColumns: cols }}>
          {STAGE_NAMES.map((s) => {
            const list = by(s);
            if (!list.length) {
              const Icon = STAGES[s];
              return (
                <StageDrop key={s} project={p.id} stage={s} className="tw-dock-stage tw-dock-stage-empty">
                  <Tooltip content={`${s}: no issues`} placement="top" compact>
                    <span className="tw-dock-stage-icon" aria-label={`${s}: no issues`} data-row>
                      <Icon size={12} />
                    </span>
                  </Tooltip>
                </StageDrop>
              );
            }
            return (
              <StageDrop key={s} project={p.id} stage={s} className="tw-dock-stage">
                <div className="tw-dock-lane-head" data-row>
                  <StageTag stage={s} />
                  <span className="tw-dock-muted">{list.length}</span>
                </div>
                {list.map((i) => (
                  <IssueCard key={i.key} issueKey={i.key} />
                ))}
              </StageDrop>
            );
          })}
        </div>
      </Arrive>
    </div>
  );
}

// ----- Agents -----

/**
 * Each machine as a row of its slots. A slot holds an agent the person drags onto a card to assign
 * it (or from one card to another); an agent with no issue is free to assign. A slot with no agent
 * reads Free. Agents past the machine's slots sit in slots drawn with a dashed edge.
 */
function AgentsPanel() {
  const w = useWork();
  const d = useDock();
  return (
    <div className="tw-dock-scroll">
      <Arrive swap="agents" className="tw-dock-machines">
        {machines.map((m) => {
          const on = w.agents.filter((a) => a.machine === m.id);
          const cells = Math.max(m.slots, on.length);
          return (
            <section key={m.id} className="tw-dock-machine" aria-label={m.name} data-row>
              <div className="tw-dock-machine-head">
                <span className="tw-dock-machine-name">{m.name}</span>
              </div>
              <div className="tw-dock-slots">
                {Array.from({ length: cells }, (_, n) => {
                  const a = on[n];
                  if (!a) return <div key={n} className="tw-dock-slot tw-dock-slot-free">Free</div>;
                  const sel = !!a.issue && a.issue === w.selected;
                  const cls = ["tw-dock-slot", !a.issue && "tw-dock-slot-idle", n >= m.slots && "tw-dock-slot-over", sel && "tw-dock-selected"].filter(Boolean).join(" ");
                  return (
                    <div key={a.id} className={cls} onClick={() => a.issue && d.openIssue(a.issue)}>
                      <AgentToken id={a.id} detail />
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </Arrive>
    </div>
  );
}

// ----- Needs you -----

function NeedsPanel() {
  const w = useWork();
  const d = useDock();
  const rows = w.issues.filter((i) => i.needsYou && !d.overturned.has(i.key)).sort((a, b) => COST[a.needsYou!.cost] - COST[b.needsYou!.cost]);
  return (
    <div className="tw-dock-scroll">
      <Arrive swap="needs">
        {rows.length === 0 && <div className="tw-dock-muted tw-dock-empty">No decisions wait on you</div>}
        {rows.map((i) => {
          const n = i.needsYou!;
          return (
            <ListRow
              key={i.key}
              data-row
              data-need={i.key}
              inset
              metaFirst
              className={i.key === w.selected ? "tw-dock-pickable tw-dock-selected" : "tw-dock-pickable"}
              meta={
                <span className="tw-dock-need-meta">
                  <span className="tm-mono">{i.key}</span>
                  <span className="tw-dock-cost">
                    {n.cost === "low" ? <InfoSign size={12} /> : <WarningSign size={12} />}
                    {n.cost} to undo
                  </span>
                  <span>before {n.before}</span>
                </span>
              }
              title={n.took}
              end={
                <AttentionButton
                  size="small"
                  text="Overturn"
                  onClick={(e) => {
                    e.stopPropagation();
                    d.overturn(i.key, (e.currentTarget as HTMLElement).closest(".tm-row"));
                  }}
                />
              }
              {...pick(() => d.openIssue(i.key), i.key === w.selected)}
            />
          );
        })}
      </Arrive>
    </div>
  );
}

// ----- Issue -----

/** The selected issue: its facts, its agents (draggable to another card), its plan and the Refine and Expand actions. */
function IssuePanel() {
  const w = useWork();
  const d = useDock();
  const i = w.issue(w.selected);
  const body = !i ? (
    <div className="tw-dock-muted tw-dock-empty" data-row>
      Select an issue on the board
    </div>
  ) : (
    <>
      <div className="tw-dock-issue-head" data-row>
        <span className="tm-mono">{i.key}</span>
        <span className="tw-dock-issue-title">{i.title}</span>
      </div>
      <div className="tw-dock-issue-actions" data-row>
        <Button size="small" icon={<Edit />} text="Refine" onClick={() => w.refine(i.key)} />
        <Button
          size="small"
          variant="minimal"
          icon={w.expanded.has(i.key) ? <Minimize /> : <Maximize />}
          text={w.expanded.has(i.key) ? "Collapse on board" : "Expand on board"}
          onClick={() => w.toggle(i.key)}
        />
      </div>
      <div data-row>
        <PropertyList
          items={[
            { label: "Stage", value: <StageTag stage={i.stage} /> },
            { label: "Project", value: projects.find((p) => p.id === i.project)?.name ?? i.project },
            { label: "Milestone", value: i.milestone },
            { label: "Group", value: i.group || "None" },
            { label: "Agents", value: i.agents.length ? i.agents.map((id) => <AgentToken key={id} id={id} />) : "None" },
            { label: "Round", value: i.round ? i.round : "Not reviewed yet" },
            { label: "Updated", value: i.updated },
            ...(i.needsYou && !d.overturned.has(i.key)
              ? [{
                  label: "Needs you",
                  value: (
                    <span className="tw-dock-agent">
                      <AttentionText>Yes</AttentionText>
                      <Button size="small" variant="minimal" text="Show" onClick={() => d.showNeed(i.key)} />
                    </span>
                  ),
                }]
              : []),
            ...(d.overturned.has(i.key) ? [{ label: "Decision", value: "Overturned just now" }] : []),
          ]}
        />
      </div>
      <div className="tw-dock-plan" data-row>
        <div className="tw-dock-plan-head">Plan</div>
        <CheckList checks={w.plans[i.key] ?? []} />
      </div>
    </>
  );
  return (
    <div className="tw-dock-scroll">
      <Arrive swap={i?.key ?? "none"} className="tw-dock-issue">
        {body}
      </Arrive>
    </div>
  );
}

// ----- Workbench -----

const components: Record<PanelId, React.FunctionComponent<IDockviewPanelProps>> = {
  projects: ProjectsPanel,
  board: BoardPanel,
  issue: IssuePanel,
  needs: NeedsPanel,
  agents: AgentsPanel,
};

/** Float and maximise for each group, at the right end of its tab row. */
function GroupActions({ group, containerApi, api }: IDockviewHeaderActionsProps) {
  const [, redraw] = useState(0);
  useEffect(() => {
    const a = containerApi.onDidMaximizedGroupChange(() => redraw((n) => n + 1));
    const b = api.onDidLocationChange(() => redraw((n) => n + 1));
    return () => {
      a.dispose();
      b.dispose();
    };
  }, [containerApi, api]);
  const floating = api.location.type === "floating";
  const max = api.isMaximized();
  return (
    <div className="tw-dock-actions">
      {!floating && (
        <Tooltip content="Float" placement="bottom" compact>
          <Button size="small" variant="minimal" icon={<Application />} aria-label="Float" onClick={() => containerApi.addFloatingGroup(group, { width: 420, height: 320, x: 80, y: 60 })} />
        </Tooltip>
      )}
      {!floating && (
        <Tooltip content={max ? "Restore" : "Maximise"} placement="bottom" compact>
          <Button
            size="small"
            variant="minimal"
            icon={max ? <Minimize /> : <Maximize />}
            aria-label={max ? "Restore" : "Maximise"}
            onClick={() => (max ? api.exitMaximized() : api.maximize())}
          />
        </Tooltip>
      )}
    </div>
  );
}

function defaultLayout(api: DockviewApi) {
  api.clear();
  api.addPanel({ id: "board", component: "board", title: "Board" });
  api.addPanel({ id: "projects", component: "projects", title: "Projects", position: { referencePanel: "board", direction: "left" }, initialWidth: api.width < 1300 ? 320 : 360 });
  api.addPanel({ id: "needs", component: "needs", title: "Needs you", position: { referencePanel: "projects", direction: "below" } });
  api.addPanel({ id: "issue", component: "issue", title: "Issue", position: { referencePanel: "needs", direction: "below" } });
  api.addPanel({ id: "agents", component: "agents", title: "Agents", position: { referencePanel: "board", direction: "below" } });
  // Projects and Needs you are as high as their rows; Issue takes the rest of the left column.
  const tabRow = 28, head = 31, row = 33;
  api.getPanel("projects")?.group.api.setSize({ height: tabRow + head + row * projects.length + 4 });
  api.getPanel("needs")?.group.api.setSize({ height: tabRow + 3 * 86 + 8 });
  api.getPanel("agents")?.group.api.setSize({ height: tabRow + 3 * 44 + 3 * 12 + 24 });
  api.getPanel("board")?.api.setActive();
}

export interface DockedProps {
  /** The open project's id, when a shell shares it between layouts. */
  project?: string;
  /** Called with a project's id when the person opens it. */
  onProject?: (id: string) => void;
  /** A control a shell places in this layout's top bar, just left of Add panel, such as the switch between layouts. */
  switcher?: ReactNode;
}

/** temet-work as a workbench of panels. Must sit inside a WorkProvider. */
export function Docked({ project: projectProp, onProject, switcher }: DockedProps = {}) {
  const w = useWork();
  const [projectOwn, setProjectOwn] = useState("radar");
  const project = projectProp ?? projectOwn;
  const [overturned, setOverturned] = useState<Set<string>>(new Set());
  const [api, setApi] = useState<DockviewApi | null>(null);
  const [open, setOpen] = useState<string[]>([]);

  const openProject = useCallback(
    (id: string) => {
      setProjectOwn(id);
      onProject?.(id);
    },
    [onProject],
  );
  const { select, issue } = w;
  const openIssue = useCallback(
    (key: string) => {
      select(key);
      const i = issue(key);
      if (i && i.project !== project) openProject(i.project);
    },
    [select, issue, project, openProject],
  );
  const overturn = useCallback((key: string, row: HTMLElement | null) => {
    const done = () => setOverturned((s) => new Set(s).add(key));
    if (row) motion.collapse(row, false).finished.then(done, done);
    else done();
  }, []);
  const showNeed = useCallback(
    (key: string) => {
      if (!api) return;
      let panel = api.getPanel("needs");
      if (!panel) panel = api.addPanel({ id: "needs", component: "needs", title: "Needs you", floating: { width: 420, height: 320, x: 80, y: 60 } });
      panel.api.setActive();
      requestAnimationFrame(() => document.querySelector(`[data-need="${key}"]`)?.scrollIntoView({ block: "nearest" }));
    },
    [api],
  );
  const dock = useMemo<Dock>(() => ({ project, openProject, openIssue, overturned, overturn, showNeed }), [project, openProject, openIssue, overturned, overturn, showNeed]);

  const onReady = (e: DockviewReadyEvent) => {
    const a = e.api;
    const saved = localStorage.getItem(KEY);
    try {
      if (!saved) throw new Error("no saved layout");
      a.fromJSON(JSON.parse(saved));
      if (a.panels.length === 0) throw new Error("empty layout");
    } catch {
      defaultLayout(a);
    }
    const sync = () => setOpen(a.panels.map((p) => p.id));
    sync();
    a.onDidLayoutChange(() => {
      localStorage.setItem(KEY, JSON.stringify(a.toJSON()));
      sync();
    });
    setApi(a);
  };

  const closed = PANELS.filter((p) => !open.includes(p.id));
  const add = (id: PanelId, title: string) => {
    if (!api) return;
    const ref = api.activePanel ?? api.panels[0];
    api.addPanel({ id, component: id, title, ...(ref ? { position: { referencePanel: ref, direction: "within" as const } } : {}) });
  };

  return (
    <DockContext.Provider value={dock}>
      <div className="tw-dock">
        <div className="tw-dock-bar">
          <span className="tw-dock-bar-title">temet</span>
          <span className="tw-dock-bar-end">
            {switcher}
            <Popover
              placement="bottom-end"
              content={
                <Menu>
                  {closed.length === 0 && <MenuItem disabled text="Every panel is open" />}
                  {closed.map((p) => (
                    <MenuItem key={p.id} text={p.title} onClick={() => add(p.id, p.title)} />
                  ))}
                </Menu>
              }
            >
              <Button size="small" variant="minimal" icon={<Add />} text="Add panel" />
            </Popover>
            <Button
              size="small"
              variant="minimal"
              icon={<Reset />}
              text="Reset layout"
              onClick={() => {
                if (!api) return;
                localStorage.removeItem(KEY);
                defaultLayout(api);
              }}
            />
          </span>
        </div>
        <DockviewReact
          className="tw-dock-view"
          theme={{ name: "temet", className: "tw-dock-theme", colorScheme: "dark" }}
          components={components}
          rightHeaderActionsComponent={GroupActions}
          onReady={onReady}
        />
      </div>
    </DockContext.Provider>
  );
}
