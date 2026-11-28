// The work the three layouts show and change: issues, their plans and the agents on them, with the
// things a person does to them. Move an issue to another stage (drag the card onto a stage, or Move
// to in its menu), assign an agent (drag the agent onto a card, or Assign in the card's menu),
// refine an issue (its plan in a dialog, then back to the refiner) and expand a card in place to read
// its plan and decisions. Every layout renders cards with IssueCard and stages with StageDrop inside
// one WorkProvider, so a change made in one layout is there in the others.
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import {
  DndContext, DragOverlay, pointerWithin, PointerSensor, KeyboardSensor, useDraggable, useDroppable, useSensor, useSensors, type DragEndEvent, type DragStartEvent,
} from "@dnd-kit/core";
import { Add, Cross, Maximize, Minimize, More, Notifications, Person, Edit as EditIcon, ArrowRight, Trash } from "@blueprintjs/icons";
import {
  Button, Collapse, Dialog, DialogBody, DialogFooter, FormGroup, InputGroup, Menu, MenuDivider, MenuItem, OverlayToaster, Popover, StageTag,
  STAGE_NAMES, StatusTag, TextArea, type StageName, type Toaster,
} from "@temet-ai/design";
import { agents as seedAgents, machines, plans as seedPlans, projects as seedProjects, type Agent, type Check, type Issue } from "./data";
import "./work.css";

export type WorkIssue = Issue & { project: string };

type Work = {
  issues: WorkIssue[];
  agents: Agent[];
  plans: Record<string, Check[]>;
  selected: string;
  select: (key: string) => void;
  expanded: Set<string>;
  toggle: (key: string) => void;
  /** Moves an issue to a stage; before another issue's key, or to the end of the stage. */
  move: (key: string, stage: StageName, before?: string) => void;
  /** Puts an agent on an issue, taking it off any issue it was on. */
  assign: (agent: string, key: string) => void;
  /** Takes an agent off its issue; it stays started on its machine. */
  unassign: (agent: string) => void;
  /** Opens the refine dialog for an issue. */
  refine: (key: string) => void;
  issue: (key: string) => WorkIssue | undefined;
  agent: (id: string) => Agent;
};

const Ctx = createContext<Work | null>(null);

/** The shared work; throws outside a WorkProvider. */
export function useWork() {
  const w = useContext(Ctx);
  if (!w) throw new Error("useWork outside WorkProvider");
  return w;
}

const KEY = "tw-work";
type Saved = { issues: WorkIssue[]; agents: Agent[]; plans: Record<string, Check[]> };
const seed = (): Saved => ({
  issues: seedProjects.flatMap((p) => p.issues.map((i) => ({ ...i, project: p.id }))),
  agents: seedAgents,
  plans: seedPlans,
});
const load = (): Saved => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? "null") as Saved | null;
    return s?.issues?.length ? s : seed();
  } catch {
    return seed();
  }
};

/** Puts the previous agent ids right after a change to `agents`, keeping each issue's list in step. */
function withAgents(issues: WorkIssue[], agents: Agent[]): WorkIssue[] {
  return issues.map((i) => ({ ...i, agents: agents.filter((a) => a.issue === i.key).map((a) => a.id) }));
}

/** Holds the work, the drag and drop for cards and agents, the refine dialog and the toasts. */
export function WorkProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Saved>(load);
  const [selected, setSelected] = useState("radar#44");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [refining, setRefining] = useState<string | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const toaster = useRef<Toaster | null>(null);
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(state)), [state]);
  useEffect(() => {
    let live = true;
    void OverlayToaster.create({ position: "bottom" }).then((t) => {
      if (live) toaster.current = t;
    });
    return () => {
      live = false;
    };
  }, []);
  const say = (message: string) => toaster.current?.show({ message, timeout: 3000 });

  const issue = (key: string) => state.issues.find((i) => i.key === key);
  const agent = (id: string) => state.agents.find((a) => a.id === id)!;

  const move = (key: string, stage: StageName, before?: string) => {
    const it = issue(key);
    if (!it || (it.stage === stage && before === undefined)) return;
    setState((s) => {
      const rest = s.issues.filter((i) => i.key !== key);
      const moved = { ...it, stage, updated: "just now" };
      const at = before ? rest.findIndex((i) => i.key === before) : -1;
      if (at < 0) {
        const last = rest.map((i) => i.project === it.project && i.stage === stage).lastIndexOf(true);
        rest.splice(last < 0 ? rest.length : last + 1, 0, moved);
      } else rest.splice(at, 0, moved);
      return { ...s, issues: rest };
    });
    if (it.stage !== stage) say(`${key} moved to ${stage}`);
  };

  const assign = (id: string, key: string) => {
    const a = agent(id);
    if (a.issue === key) return;
    setState((s) => {
      const agents = s.agents.map((x) => (x.id === id ? { ...x, issue: key, state: "running" as const } : x));
      return { ...s, agents, issues: withAgents(s.issues, agents) };
    });
    say(a.issue ? `${a.role} on ${a.machine} moved from ${a.issue} to ${key}` : `${a.role} on ${a.machine} assigned to ${key}`);
  };

  const unassign = (id: string) => {
    const a = agent(id);
    setState((s) => {
      const agents = s.agents.map((x) => (x.id === id ? { ...x, issue: undefined, state: "idle" as const } : x));
      return { ...s, agents, issues: withAgents(s.issues, agents) };
    });
    say(`${a.role} on ${a.machine} taken off ${a.issue}`);
  };

  const savePlan = (key: string, title: string, checks: Check[], send: boolean) => {
    setState((s) => ({
      ...s,
      plans: { ...s.plans, [key]: checks },
      issues: s.issues.map((i) => (i.key === key ? { ...i, title, checks: checks.length ? [checks.filter((c) => c.status === "passed").length, checks.length] : undefined } : i)),
    }));
    if (!send) return say(`${key} plan saved`);
    move(key, "refining");
    const free = state.agents.find((a) => a.role === "refiner" && !a.issue);
    if (free) assign(free.id, key);
    else say(`${key} waits in refining; no refiner is free`);
  };

  const work: Work = {
    issues: state.issues, agents: state.agents, plans: state.plans,
    selected, select: setSelected,
    expanded, toggle: (key) => setExpanded((s) => { const n = new Set(s); if (n.has(key)) n.delete(key); else n.add(key); return n; }),
    move, assign, unassign, refine: setRefining, issue, agent,
  };

  // A short press-and-move starts a drag, so a click on a card still selects it.
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }), useSensor(KeyboardSensor));
  const onStart = (e: DragStartEvent) => setDragging(String(e.active.id));
  const onEnd = (e: DragEndEvent) => {
    setDragging(null);
    const from = String(e.active.id);
    const to = e.over ? String(e.over.id) : null;
    if (!to) return;
    const [kind, id] = split(from);
    const [where, target, stage] = split(to);
    if (kind === "agent" && where === "issue") return assign(id, target);
    if (kind === "issue" && where === "stage") {
      const it = issue(id);
      if (it && it.project !== target) return say(`${id} stays in ${it.project}; issues move between stages, not projects`);
      return move(id, stage as StageName);
    }
    if (kind === "issue" && where === "issue" && id !== target) {
      const t = issue(target);
      const it = issue(id);
      if (t && it && t.project === it.project) move(id, t.stage, target);
    }
  };

  return (
    <Ctx.Provider value={work}>
      {/* The drop goes where the pointer is, not where most of the dragged card's outline is. */}
      <DndContext sensors={sensors} collisionDetection={pointerWithin} onDragStart={onStart} onDragEnd={onEnd} onDragCancel={() => setDragging(null)}>
        {children}
        <DragOverlay dropAnimation={{ duration: 200, easing: "cubic-bezier(0.27, 1.06, 0.18, 1)" }}>{dragging ? <Ghost id={dragging} /> : null}</DragOverlay>
      </DndContext>
      {refining && <RefineDialog issueKey={refining} onClose={() => setRefining(null)} onSave={savePlan} />}
    </Ctx.Provider>
  );
}

const split = (id: string) => id.split(":") as [string, string, string?];

/** What follows the pointer while dragging: the card's key and title, or the agent. */
function Ghost({ id }: { id: string }) {
  const w = useWork();
  const [kind, key] = split(id);
  if (kind === "agent") {
    const a = w.agent(key);
    return <div className="tw-ghost tw-ghost-agent">{`${a.role} · ${a.machine}`}</div>;
  }
  const i = w.issue(key);
  return (
    <div className="tw-ghost">
      <span className="tw-mono">{key}</span>
      <span>{i?.title}</span>
    </div>
  );
}

const statusOf = (a: Agent) => (a.state === "running" ? "running" : a.state === "failed" ? "failed" : a.state === "waiting" ? "waiting" : "idle");

/**
 * An agent the person can drag onto a card to assign it, or from one card to another. `detail`
 * adds the issue it is on, for lists outside a card. `bare` leaves the machine out, for a token
 * that sits in its machine's own row.
 */
export function AgentToken({ id, detail, bare, className }: { id: string; detail?: boolean; bare?: boolean; className?: string }) {
  const w = useWork();
  const a = w.agent(id);
  const { setNodeRef, listeners, attributes, isDragging } = useDraggable({ id: `agent:${id}` });
  const text = [a.role, !bare && a.machine, detail && (a.issue ?? "free")].filter(Boolean).join(" · ");
  return (
    <span ref={setNodeRef} {...listeners} {...attributes} className={["tw-token", isDragging && "tw-token-dragging", className].filter(Boolean).join(" ")} title={`${a.harness} · ${a.model}. Drag onto an issue to assign.`}>
      <StatusTag status={statusOf(a)}>{text}</StatusTag>
    </span>
  );
}

/** Agents not on any issue, by machine, for the Assign menu and for lists. */
export function freeAgents(agents: Agent[]) {
  return agents.filter((a) => !a.issue);
}

/** A stage of one project that takes a dropped card. Highlights while a card is over it. */
export function StageDrop({ project, stage, className, children }: { project: string; stage: StageName; className?: string; children?: ReactNode }) {
  const { setNodeRef, isOver, active } = useDroppable({ id: `stage:${project}:${stage}` });
  const carrying = String(active?.id ?? "").startsWith("issue:");
  return (
    <div ref={setNodeRef} className={["tw-drop", carrying && "tw-drop-ready", isOver && carrying && "tw-drop-over", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}

/** The card's menu: expand, refine, move to another stage, assign or take off an agent. */
function CardMenu({ it }: { it: WorkIssue }) {
  const w = useWork();
  const open = w.expanded.has(it.key);
  return (
    <Menu>
      <MenuItem icon={open ? <Minimize /> : <Maximize />} text={open ? "Collapse" : "Expand"} onClick={() => w.toggle(it.key)} />
      <MenuItem icon={<EditIcon />} text="Refine" onClick={() => w.refine(it.key)} />
      <MenuDivider />
      <MenuItem icon={<ArrowRight />} text="Move to">
        {STAGE_NAMES.filter((s) => s !== it.stage).map((s) => (
          <MenuItem key={s} text={s} onClick={() => w.move(it.key, s)} />
        ))}
      </MenuItem>
      <MenuItem icon={<Person />} text="Assign">
        {machines.map((m) => {
          const on = w.agents.filter((a) => a.machine === m.id && a.issue !== it.key);
          return on.length ? (
            <MenuItem key={m.id} text={m.name}>
              {on.map((a) => (
                <MenuItem key={a.id} text={a.role} label={a.issue ?? "free"} onClick={() => w.assign(a.id, it.key)} />
              ))}
            </MenuItem>
          ) : null;
        })}
      </MenuItem>
      {it.agents.length > 0 && (
        <MenuItem icon={<Cross />} text="Unassign">
          {it.agents.map((id) => {
            const a = w.agent(id);
            return <MenuItem key={id} text={`${a.role} · ${a.machine}`} onClick={() => w.unassign(id)} />;
          })}
        </MenuItem>
      )}
    </Menu>
  );
}

/**
 * An issue as a card the person drags to another stage, drops agents on, opens a menu on, and
 * expands in place. `compact` shows the key only, for small tiles. The card does not list its
 * agents; the layout's agent list does. `needs` marks a card that needs the person with a bell
 * and the deadline, for a layout with no Needs you list of its own.
 */
export function IssueCard({ issueKey, compact, needs, className }: { issueKey: string; compact?: boolean; needs?: boolean; className?: string }) {
  const w = useWork();
  const it = w.issue(issueKey);
  const drag = useDraggable({ id: `issue:${issueKey}` });
  const drop = useDroppable({ id: `issue:${issueKey}` });
  if (!it) return null;
  const open = w.expanded.has(issueKey);
  const plan = w.plans[issueKey];
  const need = needs ? it.needsYou : undefined;
  const agentOver = drop.isOver && String(drop.active?.id).startsWith("agent:");
  const cls = [
    "tw-card", compact && "tw-card-compact", need && "tw-card-needs", w.selected === issueKey && "tw-card-selected",
    drag.isDragging && "tw-card-dragging", agentOver && "tw-card-target", open && "tw-card-open", className,
  ].filter(Boolean).join(" ");
  return (
    <div
      ref={(el) => { drag.setNodeRef(el); drop.setNodeRef(el); }}
      {...drag.listeners}
      {...drag.attributes}
      className={cls}
      onClick={() => w.select(issueKey)}
      onDoubleClick={() => w.toggle(issueKey)}
    >
      <div className="tw-card-head">
        <span className="tw-mono">{it.key}</span>
        {need && <Notifications size={12} className="tw-card-flag" aria-label="Needs you" />}
        {(agentOver || !compact) && <span className="tw-card-muted">{agentOver ? "Drop to assign" : it.updated}</span>}
        <span className="tm-reveal" onPointerDown={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
          <Popover placement="bottom-end" content={<CardMenu it={it} />}>
            <Button variant="minimal" size="small" icon={<More />} aria-label={`Actions for ${it.key}`} />
          </Popover>
        </span>
      </div>
      {!compact && <div className="tw-card-title">{it.title}</div>}
      {!compact && need && <div className="tw-card-needs-line">{`Overturn before ${need.before}`}</div>}
      <Collapse isOpen={open}>
        <div className="tw-card-more" onPointerDown={(e) => e.stopPropagation()}>
          <StageTag stage={it.stage} />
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
          ) : (
            <div className="tw-card-muted">No plan yet</div>
          )}
          {need && (
            <div className="tw-card-decision">
              <span className="tw-card-muted">Decision</span>
              <span>{need.took}</span>
            </div>
          )}
          <div className="tw-card-actions">
            <Button size="small" icon={<EditIcon />} text="Refine" onClick={() => w.refine(it.key)} />
            <Button size="small" variant="minimal" icon={<Minimize />} text="Collapse" onClick={() => w.toggle(it.key)} />
          </div>
        </div>
      </Collapse>
    </div>
  );
}

/** The plan of one issue: its title and its checks, each a line of what has to be true and the command that proves it. */
function RefineDialog({ issueKey, onClose, onSave }: { issueKey: string; onClose: () => void; onSave: (key: string, title: string, checks: Check[], send: boolean) => void }) {
  const w = useWork();
  const it = w.issue(issueKey)!;
  const [title, setTitle] = useState(it.title);
  const [checks, setChecks] = useState<Check[]>(w.plans[issueKey] ?? []);
  const set = (n: number, part: Partial<Check>) => setChecks((c) => c.map((x, i) => (i === n ? { ...x, ...part } : x)));
  const done = (send: boolean) => {
    onSave(issueKey, title, checks.filter((c) => c.doneWhen.trim()), send);
    onClose();
  };
  return (
    <Dialog isOpen title={`Refine ${issueKey}`} onClose={onClose} className="tw-refine bp6-dark" style={{ width: 720 }}>
      <DialogBody>
        <FormGroup label="Title" labelFor="tw-refine-title">
          <InputGroup id="tw-refine-title" value={title} onChange={(e) => setTitle(e.target.value)} />
        </FormGroup>
        <div className="tw-refine-head">
          <span>Done when</span>
          <span>Proven by</span>
        </div>
        {checks.map((c, n) => (
          <div key={n} className="tw-refine-row">
            <TextArea aria-label={`Check ${n + 1}: done when`} value={c.doneWhen} autoResize onChange={(e) => set(n, { doneWhen: e.target.value })} />
            <InputGroup aria-label={`Check ${n + 1}: proven by`} className="tw-mono" value={c.provenBy} onChange={(e) => set(n, { provenBy: e.target.value })} />
            <Button variant="minimal" icon={<Trash />} aria-label={`Delete check ${n + 1}`} onClick={() => setChecks((x) => x.filter((_, i) => i !== n))} />
          </div>
        ))}
        {!checks.length && <div className="tw-card-muted tw-refine-empty">No checks yet</div>}
        <Button variant="minimal" icon={<Add />} text="Add check" onClick={() => setChecks((c) => [...c, { doneWhen: "", provenBy: "", status: "waiting" }])} />
      </DialogBody>
      <DialogFooter
        actions={
          <>
            <Button text="Cancel" onClick={onClose} />
            <Button text="Save" onClick={() => done(false)} />
            <Button intent="primary" text="Save and send to refiner" onClick={() => done(true)} />
          </>
        }
      />
    </Dialog>
  );
}
