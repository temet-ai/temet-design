// Tiles: the area is a board of project tiles the person drags and resizes. A narrow tile shows its
// project in words; a wide one shows its stages with cards. Opening a project gives a board of that
// project's parts (stages, needs you, agents, milestones, the selected issue), arranged the same
// way. Cards and agents come from ./work, so moving, assigning, refining and expanding work here as
// in the other layouts. The layouts and hidden tiles are kept in localStorage under "tw-tiles-4".
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import ReactGridLayout, { verticalCompactor, type Layout, type LayoutItem } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import { Add, ArrowLeft, Cross, Edit as EditIcon, Maximize, Minimize, Notifications, Reset } from "@blueprintjs/icons";
import { Button, CutPanel, Menu, MenuItem, motion, Popover, PropertyList, StageTag, STAGES, STAGE_NAMES, STATUS, StatusTag } from "@temet-ai/design";
import { machines, projectById, projects, type Agent, type Project } from "./data";
import { AgentToken, IssueCard, StageDrop, useWork, type WorkIssue } from "./work";
import "./tiles.css";

const KEY = "tw-tiles-4";
const COLS = 12;
/** The smallest row height; rows grow so that ROWS of them fill the board's height. */
const ROW = 24;
const ROWS = 20;
const GAP = 8;

type Saved = { area?: Layout; project?: Record<string, Layout>; hidden?: Record<string, string[]> };
const load = (): Saved => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Saved;
  } catch {
    return {};
  }
};
const save = (s: Saved) => localStorage.setItem(KEY, JSON.stringify(s));

const AREA_LAYOUT: Layout = [
  { i: "radar", x: 0, y: 0, w: 8, h: 20, minW: 3, minH: 4 },
  { i: "mike", x: 8, y: 0, w: 4, h: 8, minW: 3, minH: 4 },
  { i: "tether", x: 8, y: 8, w: 4, h: 6, minW: 3, minH: 4 },
  { i: "ask-kit", x: 8, y: 14, w: 4, h: 6, minW: 3, minH: 4 },
];

const PARTS = { stages: "Stages", needs: "Needs you", agents: "Agents", milestones: "Milestones", issue: "Issue" } as const;
type Part = keyof typeof PARTS;
const PROJECT_LAYOUT: Layout = [
  { i: "stages", x: 0, y: 0, w: 9, h: 12, minW: 4, minH: 5 },
  { i: "needs", x: 9, y: 0, w: 3, h: 7, minW: 3, minH: 3 },
  { i: "issue", x: 9, y: 7, w: 3, h: 13, minW: 3, minH: 4 },
  { i: "agents", x: 0, y: 12, w: 6, h: 8, minW: 3, minH: 3 },
  { i: "milestones", x: 6, y: 12, w: 3, h: 8, minW: 2, minH: 3 },
];

const agentStatus = (a: Agent) => (a.state === "running" ? "running" : a.state === "failed" ? "failed" : a.state === "waiting" ? "waiting" : "idle");
const ofProject = (issues: WorkIssue[], id: string) => issues.filter((i) => i.project === id);

/** A tile: a cut panel with a title bar that drags it, an optional action and a Remove button. */
function Tile({ title, extra, onRemove, attention, children }: { title: ReactNode; extra?: ReactNode; onRemove?: () => void; attention?: boolean; children: ReactNode }) {
  return (
    <CutPanel attention={attention} buildUp className="tw-tile">
      <div className="tw-tile-bar">
        <div className="tw-tile-handle">{title}</div>
        {extra}
        {onRemove && <Button className="tw-tile-remove" variant="minimal" size="small" icon={<Cross />} aria-label="Remove" title="Remove" onClick={onRemove} />}
      </div>
      <div className="tw-tile-body">{children}</div>
    </CutPanel>
  );
}

/** The project's stages as columns that take dropped cards. Columns with nothing in them stay, narrow. */
function StageStrip({ project, wide }: { project: Project; wide: boolean }) {
  const w = useWork();
  const mine = ofProject(w.issues, project.id);
  return (
    <div className="tw-strip">
      {STAGE_NAMES.map((s) => {
        const here = mine.filter((i) => i.stage === s);
        const Icon = STAGES[s];
        return (
          <StageDrop key={s} project={project.id} stage={s} className={here.length ? "tw-col" : "tw-col tw-col-empty"}>
            <div className="tw-col-head" title={s}>
              <Icon size={12} />
              {wide && <span>{s}</span>}
              <span className="tw-col-count">{here.length || ""}</span>
            </div>
            {here.map((i) => (
              <IssueCard key={i.key} issueKey={i.key} compact={!wide} />
            ))}
          </StageDrop>
        );
      })}
    </div>
  );
}

/** A project in words: how many issues are at each stage, what needs the person, what each agent is doing, and the issues. */
function Summary({ project }: { project: Project }) {
  const w = useWork();
  const mine = ofProject(w.issues, project.id);
  const needs = mine.filter((i) => i.needsYou);
  const on = mine.flatMap((i) => i.agents).map(w.agent);
  return (
    <div className="tw-sum">
      <div className="tw-sum-stages">
        {STAGE_NAMES.map((s) => {
          const n = mine.filter((i) => i.stage === s).length;
          if (!n) return null;
          const Icon = STAGES[s];
          return (
            <div key={s} className="tw-sum-stage">
              <Icon size={12} />
              <span>{s}</span>
              <span className="tw-sum-n">{n}</span>
            </div>
          );
        })}
      </div>
      {needs.map((i) => (
        <div key={i.key} className="tw-sum-need">
          <Notifications size={12} className="tw-block-flag" />
          <span className="tw-key">{i.key}</span>
          <span className="tw-sum-text">{i.needsYou!.took}</span>
        </div>
      ))}
      {on.map((a) => {
        const view = STATUS[agentStatus(a)];
        const Icon = view.icon;
        return (
          <div key={a.id} className={`tw-sum-agent tw-sum-${view.intent}`}>
            <Icon size={12} />
            <span>{`${a.role} · ${a.machine}`}</span>
            <span className="tw-muted">{`${view.word.toLowerCase()} · ${a.issue}`}</span>
          </div>
        );
      })}
      <div className="tw-sum-issues">
        {mine.map((i) => {
          const Icon = STAGES[i.stage];
          return (
            <div key={i.key} className="tw-sum-issue" title={`${i.key} · ${i.stage}`}>
              <Icon size={12} aria-label={i.stage} />
              <span className="tw-key">{i.key}</span>
              <span>{i.title}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProjectTile({ project, item, onOpen }: { project: Project; item?: LayoutItem; onOpen: () => void }) {
  const w = useWork();
  const mine = ofProject(w.issues, project.id);
  const needs = mine.filter((i) => i.needsYou).length;
  const failed = mine.flatMap((i) => i.agents).map(w.agent).filter((a) => a.state === "failed").length;
  // A tile grows from a summary into the project's stages once it is wide enough to read them.
  const board = (item?.w ?? 4) >= 6;
  return (
    <Tile
      attention={needs > 0}
      title={
        <>
          <span className="tw-tile-title">{project.name}</span>
          {needs > 0 && <span className="tw-needs">{needs === 1 ? "1 needs you" : `${needs} need you`}</span>}
          {failed > 0 && <span className="tw-muted">{`${failed} failed`}</span>}
        </>
      }
      extra={<Button size="small" variant="minimal" text="Open" onClick={onOpen} />}
    >
      {board ? <StageStrip project={project} wide /> : <Summary project={project} />}
    </Tile>
  );
}

function NeedsList({ project }: { project: Project }) {
  const w = useWork();
  const order = { high: 0, medium: 1, low: 2 };
  const rows = ofProject(w.issues, project.id).filter((i) => i.needsYou).sort((a, b) => order[a.needsYou!.cost] - order[b.needsYou!.cost]);
  if (!rows.length) return <div className="tw-muted tw-pad">No decisions to read</div>;
  return (
    <div className="tw-list">
      {rows.map((i) => (
        <div key={i.key} className={w.selected === i.key ? "tw-need tw-need-selected" : "tw-need"} role="button" tabIndex={0} onClick={() => w.select(i.key)} onKeyDown={(e) => e.key === "Enter" && w.select(i.key)}>
          <div className="tw-need-head">
            <span className="tw-key">{i.key}</span>
            <span className="tw-muted">{`${i.needsYou!.cost} to undo · before ${i.needsYou!.before}`}</span>
          </div>
          <div>{i.needsYou!.took}</div>
          <Button size="small" intent="warning" variant="outlined" text="Overturn" />
        </div>
      ))}
    </div>
  );
}

/** Machines as rows of slots; each filled slot holds an agent the person drags onto a card to assign. */
function AgentsBy() {
  const w = useWork();
  return (
    <div className="tw-list">
      {machines.map((m) => {
        const on = w.agents.filter((a) => a.machine === m.id);
        return (
          <div key={m.id} className="tw-machine">
            <div className="tw-machine-head">
              <span className="tw-tile-title">{m.name}</span>
            </div>
            <div className="tw-slots" style={{ gridTemplateColumns: `repeat(${m.slots}, minmax(0, 1fr))` }}>
              {Array.from({ length: m.slots }, (_, n) => {
                const a = on[n];
                if (!a) return <div key={n} className="tw-slot tw-slot-free">Free</div>;
                return (
                  <div key={n} className="tw-slot" onClick={() => a.issue && w.select(a.issue)}>
                    <AgentToken id={a.id} />
                    <span className="tw-key">{a.issue ?? "No issue"}</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Milestones({ project }: { project: Project }) {
  const w = useWork();
  return (
    <div className="tw-list">
      {project.milestones.map((m) => {
        const all = ofProject(w.issues, project.id).filter((i) => i.milestone === m.name);
        return (
          <div key={m.name} className="tw-ms">
            <div className="tw-machine-head">
              <span className="tw-tile-title">{m.name}</span>
              <span className="tw-muted">{`due ${m.due}`}</span>
            </div>
            <div className="tw-ms-stages">
              {STAGE_NAMES.map((s) => {
                const n = all.filter((i) => i.stage === s).length;
                if (!n) return null;
                const Icon = STAGES[s];
                return (
                  <span key={s} className="tw-sum-stage" title={s}>
                    <Icon size={12} />
                    <span>{`${s} ${n}`}</span>
                  </span>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** The selected issue. Selecting another swaps the contents in place, so the tile does not jump. */
function IssueFacts({ project }: { project: Project }) {
  const w = useWork();
  const region = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(w.selected);
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (w.selected === shown || !region.current) return;
    const el = region.current;
    motion.change(el, () => setShown(w.selected), () => [...el.children]);
  }, [w.selected, shown]);
  const i = w.issue(shown) ?? ofProject(w.issues, project.id)[0];
  if (!i) return null;
  const plan = w.plans[i.key];
  const open = w.expanded.has(i.key);
  return (
    <div ref={region} className="tw-pad">
      <div className="tw-key">{i.key}</div>
      <div className="tw-issue-title">{i.title}</div>
      <StageTag stage={i.stage} />
      <PropertyList
        items={[
          { label: "Milestone", value: i.milestone },
          { label: "Agents", value: i.agents.length ? i.agents.map((id) => { const a = w.agent(id); return `${a.role} · ${a.machine}`; }).join(", ") : "None" },
          { label: "Round", value: i.round ?? "Not reviewed yet" },
          { label: "Checks", value: plan?.length ? `${plan.filter((c) => c.status === "passed").length} of ${plan.length} passed` : "No plan yet" },
          { label: "Updated", value: i.updated },
        ]}
      />
      <div className="tw-card-actions">
        <Button size="small" icon={<EditIcon />} text="Refine" onClick={() => w.refine(i.key)} />
        <Button size="small" variant="minimal" icon={open ? <Minimize /> : <Maximize />} text={open ? "Collapse on board" : "Expand on board"} onClick={() => w.toggle(i.key)} />
      </div>
      {plan?.length ? (
        <ul className="tw-plan">
          {plan.map((c, n) => (
            <li key={n}>
              <StatusTag status={c.status}>{c.status}</StatusTag>
              <span>{c.doneWhen}</span>
              <code>{c.provenBy}</code>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** A board of tiles with the grid library; keeps its layout through `onChange`. */
function Board({ layout, onChange, children }: { layout: Layout; onChange: (l: Layout) => void; children: ReactNode }) {
  // Rows are sized so that ROWS of them fill the window's height: the default layouts fill the page at any size.
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<[number, number] | null>(null);
  useEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(() => setSize([el.clientWidth - 2 * GAP, el.clientHeight - 2 * GAP]));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const rowHeight = size ? Math.max(ROW, (size[1] - GAP * (ROWS - 1)) / ROWS) : ROW;
  return (
    <div ref={ref} className="tw-board">
      {size && (
        <ReactGridLayout
          width={size[0]}
          layout={layout}
          gridConfig={{ cols: COLS, rowHeight, margin: [GAP, GAP], containerPadding: [0, 0] }}
          dragConfig={{ enabled: true, handle: ".tw-tile-handle", cancel: "button" }}
          resizeConfig={{ enabled: true, handles: ["se", "e", "s"] }}
          compactor={verticalCompactor}
          onLayoutChange={onChange}
        >
          {children}
        </ReactGridLayout>
      )}
    </div>
  );
}

/** The area temet as project tiles; opening one shows that project's parts as tiles. Needs a WorkProvider. */
export function Tiles(props: {
  /** The open project's id, or null for the area, when a shell shares it. */
  open?: string | null;
  /** Called when the person opens a project or goes back to the area. */
  onOpen?: (id: string | null) => void;
  /** A control a shell puts in this layout's top bar, such as the choice of layout. */
  switcher?: ReactNode;
}) {
  const w = useWork();
  const [saved, setSaved] = useState<Saved>(load);
  const [ownOpen, setOwnOpen] = useState<string | null>(null);
  const open = props.open !== undefined ? props.open : ownOpen;
  const setOpen = (id: string | null) => (props.onOpen ?? setOwnOpen)(id);
  useEffect(() => save(saved), [saved]);

  const area = saved.area ?? AREA_LAYOUT;
  const project = open ? projectById(open) : null;
  const hidden = (open && saved.hidden?.[open]) || [];
  const pLayout = useMemo(() => (open ? (saved.project?.[open] ?? PROJECT_LAYOUT) : []).filter((l) => !hidden.includes(l.i)), [open, saved, hidden]);

  const setProject = (l: Layout) => open && setSaved((s) => ({ ...s, project: { ...s.project, [open]: l } }));
  const hide = (part: string) => open && setSaved((s) => ({ ...s, hidden: { ...s.hidden, [open]: [...hidden, part] } }));
  const show = (part: string) => {
    if (!open) return;
    const back = PROJECT_LAYOUT.find((l) => l.i === part)!;
    setSaved((s) => ({
      ...s,
      hidden: { ...s.hidden, [open]: hidden.filter((h) => h !== part) },
      project: { ...s.project, [open]: [...pLayout, { ...back, y: 1000 }] },
    }));
  };
  const reset = () => setSaved((s) => (open ? { ...s, project: { ...s.project, [open]: PROJECT_LAYOUT }, hidden: { ...s.hidden, [open]: [] } } : { ...s, area: AREA_LAYOUT }));

  // Selecting an issue while the Issue tile is removed brings it back.
  useEffect(() => {
    if (open && hidden.includes("issue")) show("issue");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [w.selected]);

  return (
    <div className="tw-tiles bp6-dark">
      <div className="tw-top">
        {project ? (
          <>
            <Button variant="minimal" size="small" icon={<ArrowLeft />} text="temet" onClick={() => setOpen(null)} />
            <span className="tw-top-title">{project.name}</span>
          </>
        ) : (
          <span className="tw-top-title">temet</span>
        )}
        <span className="tw-top-fill" />
        {props.switcher}
        {project && (
          <Popover
            placement="bottom-end"
            content={
              <Menu>
                {hidden.length ? hidden.map((h) => <MenuItem key={h} text={PARTS[h as Part]} onClick={() => show(h)} />) : <MenuItem disabled text="Every tile is shown" />}
              </Menu>
            }
          >
            <Button size="small" variant="minimal" icon={<Add />} text="Add tile" />
          </Popover>
        )}
        <Button size="small" variant="minimal" icon={<Reset />} text="Reset layout" onClick={reset} />
      </div>

      {!project ? (
        <Board key="area" layout={area} onChange={(l) => setSaved((s) => ({ ...s, area: l }))}>
          {projects.map((p) => (
            <div key={p.id}>
              <ProjectTile project={p} item={area.find((l) => l.i === p.id)} onOpen={() => setOpen(p.id)} />
            </div>
          ))}
        </Board>
      ) : (
        <Board key={open!} layout={pLayout} onChange={setProject}>
          {pLayout.map((l) => {
            const part = l.i as Part;
            return (
              <div key={part}>
                <Tile title={<span className="tw-tile-title">{PARTS[part]}</span>} onRemove={() => hide(part)} attention={part === "needs" && ofProject(w.issues, project.id).some((i) => i.needsYou)}>
                  {part === "stages" && <StageStrip project={project} wide={l.w >= 7} />}
                  {part === "needs" && <NeedsList project={project} />}
                  {part === "agents" && <AgentsBy />}
                  {part === "milestones" && <Milestones project={project} />}
                  {part === "issue" && <IssueFacts project={project} />}
                </Tile>
              </div>
            );
          })}
        </Board>
      )}
    </div>
  );
}
