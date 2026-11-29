import { useEffect, useRef, useState, type CSSProperties, type DragEvent, type HTMLAttributes, type JSX } from "react";
import {
  Add,
  BanCircle,
  CrossCircle,
  Error as ErrorIcon,
  FolderClose,
  FolderOpen,
  MenuClosed,
  MenuOpen,
  Minus,
  Notifications,
  Plus,
  Settings,
  Stop,
  Time,
} from "@blueprintjs/icons";
import { Button, Spinner } from "@blueprintjs/core";
import { Tooltip } from "../blueprint-wrapped";
import { AttentionText } from "./Attention";
import { AGENT_DRAG } from "./drag";
import { Tick } from "../motion/react";
import { STATUS, type StatusName } from "./status";

/** One of the five project colours, `--tm-project-1` to `--tm-project-5`. */
export type SideNavColour = 1 | 2 | 3 | 4 | 5;
const COLOURS = 5;

export interface SideNavAgent {
  /** The agent's id, as passed to `selectedAgent` and `onSelectAgent`. */
  id: string;
  /** The agent's name, such as author-71. */
  name: string;
  /** What it works on, such as an issue key, in the code face after the name. */
  on?: string;
  /** The text shown on hover over the row, such as "Claude · omit · opus". */
  detail?: string;
  /**
   * The agent's state, as a small mark at the row's right: a turning spinner while it runs, a ring
   * when idle, a clock while it waits, a dot when it has passed, and the icon and word when it is
   * blocked or failed. The word is the mark's tooltip and its accessible name.
   */
  status: StatusName;
  /** How long it has been in that state, such as "<1m", "14m", "3h" or "2d", before the mark. */
  since?: string;
  /** A stop the person sent is on its way: "Stopping" in place of the mark. */
  stopping?: boolean;
  /** Why the person's stop failed: the Error icon and "Not stopped" in place of the mark, and the reason under the row, in the danger colour. */
  stopError?: string;
  /** The person stopped the agent: the Stop icon and "Stopped by you" in place of the mark, in the attention colour. */
  stopped?: boolean;
}

export interface SideNavGroup {
  /** The group's id. */
  id: string;
  /** The group's name, in capitals in the project's colour above its agents. */
  name: string;
  /** Muted text after the name, such as the milestones the group takes. */
  note?: string;
  /** The group's agents, in order, joined by a bracket in the project's colour. A group with none shows its name alone. */
  agents: SideNavAgent[];
}

export interface SideNavProject {
  /** The project's id, as passed to `selected` and `onSelect`. */
  id: string;
  /** The project's name. */
  name: string;
  /** The project's own logo, from @blueprintjs/icons, for its tile. Without one the tile shows `tileText(...)` of its name. */
  icon?: JSX.Element;
  /** The project's colour. Without one the nth project down the column, counting areas in order and from 0, takes colour n mod 5 + 1. */
  colour?: SideNavColour;
  /** How many things in the project wait on the person. Shown with the Notifications icon when above 0. */
  waiting?: number;
  /** The groups working on the project, each with its agents, under the project's heading. */
  groups?: SideNavGroup[];
}

export interface SideNavArea {
  /** The area's id. */
  id: string;
  /** The area's name, at the top of its card. */
  name: string;
  /** The projects in the area, in order. */
  projects: SideNavProject[];
}

/** Where a dragged project goes: into an area (none for the projects in no area), before another project, or last. */
export interface SideNavPlace {
  /** The area it goes into; without one it goes among the projects in no area. */
  area?: string;
  /** The project it goes before; without one it goes last. */
  before?: string;
}

export interface SideNavProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect" | "children"> {
  /** The app's name, at the top of the column beside the collapse button. */
  product?: string;
  /** The areas and their projects. Each area is a card; the one holding the selected project has the moving hue edge. */
  areas?: SideNavArea[];
  /** Projects in no area, after the cards, outside any card. */
  projects?: SideNavProject[];
  /** The id of the project on screen. */
  selected?: string;
  /**
   * Gives the area holding the selected project the moving hue edge, as the panel the person is in.
   * Defaults to true; set it false while another panel on screen has the edge, such as an open
   * IssuePane's, since only one panel has it.
   */
  here?: boolean;
  /** Called with a project's id when its heading or its tile on the rail is clicked. */
  onSelect?: (id: string) => void;
  /** The id of the agent the person switched to: its row takes a wash of its project's colour. */
  selectedAgent?: string;
  /** Called with an agent's id when its row is clicked. */
  onSelectAgent?: (id: string) => void;
  /** Lets each agent row be dragged onto an IssueCard to assign the agent; the drag carries its id as AGENT_DRAG. */
  draggableAgents?: boolean;
  /** A state the rows leave unsaid, when nearly every agent is in it. Without it every row shows its mark. */
  usual?: StatusName;
  /** The ids of the areas and projects that start folded. Every other one starts open. */
  defaultClosed?: string[];
  /** Draws the column as the rail: one tile per project, in the same order, and the button that opens the column again. */
  collapsed?: boolean;
  /** Called when the person presses the collapse or expand button. Without it there is no button. */
  onCollapsedChange?: (collapsed: boolean) => void;
  /**
   * Called when the person asks for a new project: with no argument from the Add button beside
   * "Projects", with an area's id from that area's own Add button. Without it there are no Add buttons.
   */
  onAddProject?: (area?: string) => void;
  /** Called when the person presses a project's Settings button, shown on its heading under the pointer. Without it there is none. */
  onProjectSettings?: (id: string) => void;
  /**
   * Called when the person drops a dragged project heading: onto another heading (above or below
   * it, by the half it lands on), onto an area's card (last in that area), or below the cards
   * (among the projects in no area). Without it projects do not drag. The app moves the project
   * and passes the new `areas` and `projects` back.
   */
  onMoveProject?: (id: string, to: SideNavPlace) => void;
  /** Called when the person drops a dragged area card above or below another; `before` is the area it goes before, none for last. Without it cards do not drag. */
  onMoveArea?: (id: string, before?: string) => void;
}

/** The nth project down the column (areas in order, then the projects in no area), counting from 0, takes colour n mod 5 + 1, so neighbours differ. */
const colourOf = (p: SideNavProject, n: number) => ({ "--tm-project": `var(--tm-project-${p.colour ?? (n % COLOURS) + 1})` }) as CSSProperties;
const waitingLabel = (n: number) => `${n} waiting on you`;
const count = (n: number, one: string, many: string) => (n === 1 ? `1 ${one}` : `${n} ${many}`);
const PROJECT_DRAG = "application/x-temet-project";
const AREA_DRAG = "application/x-temet-area";

/**
 * The text on each project's tile, by id: the shortest of the name's first letter, the first letters
 * of its first two words, and its first two letters that no other project in the list shares, in
 * capitals. So guild-ui, guild-api and guild-base read GU, GA and GB, and the tiles differ without
 * their colour.
 */
export function tileText(projects: { id: string; name: string }[]): Map<string, string> {
  const forms = (name: string) => {
    const words = name.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    const letters = Array.from(words.join(""));
    return [letters.slice(0, 1).join(""), words.slice(0, 2).map((w) => Array.from(w)[0]).join(""), letters.slice(0, 2).join("")].map((f) => f.toUpperCase());
  };
  const all = projects.map((p) => ({ id: p.id, forms: forms(p.name) }));
  const out = new Map<string, string>();
  for (const p of all) {
    const pick = p.forms.find((f, k) => f && all.every((q) => q.id === p.id || q.forms[k] !== f));
    out.set(p.id, pick ?? p.forms[2]);
  }
  return out;
}

function Tile({ project, text }: { project: SideNavProject; text?: string }) {
  return (
    <span className="tm-sidenav-tile" aria-hidden>
      {project.icon ?? text}
    </span>
  );
}

function Waiting({ count: n }: { count: number }) {
  return (
    <Tooltip content={waitingLabel(n)} compact placement="right">
      <AttentionText className="tm-sidenav-waiting" aria-label={waitingLabel(n)}>
        <Notifications size={12} />
        <Tick value={n} chars={String(n).length} />
      </AttentionText>
    </Tooltip>
  );
}

function Fold({ open, label, onClick }: { open: boolean; label: string; onClick: () => void }) {
  return (
    <button type="button" className="tm-sidenav-fold" aria-expanded={open} aria-label={open ? `Fold ${label}` : `Open ${label}`} onClick={onClick}>
      {open ? <Minus size={12} /> : <Plus size={12} />}
    </button>
  );
}

/** A small icon button at a row's end, named by its tooltip. With `reveal` it shows only on the row under the pointer or holding the focus. */
function RowButton({ label, icon, reveal, onClick }: { label: string; icon: JSX.Element; reveal?: boolean; onClick: () => void }) {
  return (
    <Tooltip content={label} compact placement="right">
      <button type="button" className={["tm-sidenav-btn", reveal && "tm-sidenav-reveal"].filter(Boolean).join(" ")} aria-label={label} onClick={onClick}>
        {icon}
      </button>
    </Tooltip>
  );
}

/** An agent's state as Herdr's Raster draws it: a mark that changes shape with the state, the word on hover. */
function Mark({ status }: { status: StatusName }) {
  const word = STATUS[status].word;
  if (status === "blocked" || status === "failed") {
    return (
      <span className={`tm-sidenav-flag tm-sidenav-flag-${status}`}>
        {status === "blocked" ? <BanCircle size={12} /> : <CrossCircle size={12} />}
        {word}
      </span>
    );
  }
  const mark =
    status === "running" || status === "inProgress" ? (
      <Spinner size={12} intent="primary" className="tm-sidenav-spinner" />
    ) : status === "waiting" ? (
      <Time size={12} className="tm-sidenav-clock" />
    ) : status === "passed" || status === "resolved" ? (
      <span className="tm-sidenav-dot" />
    ) : (
      <span className="tm-sidenav-ring" />
    );
  return (
    <Tooltip content={word} compact placement="right">
      <span className="tm-sidenav-mark" role="img" aria-label={word}>
        {mark}
      </span>
    </Tooltip>
  );
}

type Drag =
  | { kind: "project"; id: string; over?: string; below?: boolean; into?: string | null }
  | { kind: "area"; id: string; over?: string; below?: boolean };

/**
 * temet-work's left column, and only that, drawn as Herdr's Raster sidebar: the projects in their
 * areas, and under each project the groups working on it with their agents. It takes no children:
 * the daemon's hold, stage counts and what a person does to an agent have their places elsewhere.
 *
 * "Projects" heads the list, with an Add button when `onAddProject` is given. Each area is a
 * rounded card with a quiet edge; the area holding the project on screen has the moving hue edge
 * unless `here` is off. A card's head has a folder tile, the area's name and plus or minus to fold
 * it, and an Add button on the card under the pointer. A project's heading has a tile in the
 * project's colour with white letters no other project's tile has, its name in capitals and a rule
 * in its colour to the row's end: full on the project on screen, whose name is brighter, and faint
 * on the rest. When something waits on the person it ends with the Notifications icon and the
 * count. A click shows the project; Settings shows on the heading under the pointer. Projects in
 * no area follow the cards, outside any card.
 *
 * Under a project, each group's name in capitals in the project's colour, then its agents joined
 * by a bracket in that colour: the agent's name and what it is on, wrapping rather than cut, and at
 * the right of the first line how long it has been in its state and its mark (a spinner while it
 * runs, a ring when idle, a clock while it waits, a dot when it passed, the icon and word when
 * blocked or failed), or what became of the person's stop of it. The agent switched to takes a
 * wash of its project's colour across the card. A folded area or project says what it holds.
 *
 * With `onMoveProject` a project's heading drags: onto another heading to go above or below it,
 * onto a card to join that area, or below the cards to leave its area; a line in the accent colour
 * shows where it lands. With `onMoveArea` a card drags by its head the same way. With `collapsed`
 * the column is the rail: the project tiles in a column, the one on screen selected, the
 * Notifications icon on one that waits. Put it in AppShell's `nav`, which sizes it. A waiting count
 * ticks in place when it changes (motion.ts tick).
 */
export function SideNav({
  product,
  areas = [],
  projects = [],
  selected,
  here = true,
  onSelect,
  selectedAgent,
  onSelectAgent,
  draggableAgents,
  usual,
  defaultClosed,
  collapsed,
  onCollapsedChange,
  onAddProject,
  onProjectSettings,
  onMoveProject,
  onMoveArea,
  className,
  ...rest
}: SideNavProps) {
  const [closed, setClosed] = useState(() => new Set(defaultClosed));
  const [drag, setDrag] = useState<Drag | null>(null);
  const fold = (id: string) =>
    setClosed((was) => {
      const next = new Set(was);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  // Collapse and Expand swap the column for the rail, so the button pressed is gone: once the
  // other one is drawn, the focus goes to it.
  const toggleRef = useRef<HTMLSpanElement>(null);
  const pressed = useRef(false);
  useEffect(() => {
    if (!pressed.current) return;
    pressed.current = false;
    toggleRef.current?.querySelector("button")?.focus({ preventScroll: true });
  }, [collapsed]);

  const cls = ["tm-sidenav", collapsed && "tm-sidenav-rail", className].filter(Boolean).join(" ");
  const all = [...areas.flatMap((a) => a.projects), ...projects];
  const order = new Map(all.map((p, n) => [p.id, n]));
  const texts = tileText(all);
  const colour = (p: SideNavProject) => colourOf(p, order.get(p.id) ?? 0);
  const toggle = onCollapsedChange && (
    <span ref={toggleRef} className="tm-sidenav-toggle">
      <Tooltip content={collapsed ? "Expand" : "Collapse"} compact placement="right">
        <Button
          variant="minimal"
          size="small"
          icon={collapsed ? <MenuOpen /> : <MenuClosed />}
          aria-label={collapsed ? "Expand" : "Collapse"}
          aria-expanded={!collapsed}
          onClick={() => {
            pressed.current = true;
            onCollapsedChange(!collapsed);
          }}
        />
      </Tooltip>
    </span>
  );

  if (collapsed) {
    const cell = (p: SideNavProject) => (
      <Tooltip key={p.id} content={p.waiting ? `${p.name} · ${waitingLabel(p.waiting)}` : p.name} compact placement="right">
        <button
          type="button"
          className="tm-sidenav-cell"
          style={colour(p)}
          aria-label={p.waiting ? `${p.name}, ${waitingLabel(p.waiting)}` : p.name}
          aria-current={p.id === selected ? "page" : undefined}
          onClick={() => onSelect?.(p.id)}
        >
          <Tile project={p} text={texts.get(p.id)} />
          {!!p.waiting && (
            <AttentionText className="tm-sidenav-cell-waiting">
              <Notifications size={10} />
            </AttentionText>
          )}
        </button>
      </Tooltip>
    );
    return (
      <div {...rest} className={cls}>
        <div className="tm-sidenav-head">{toggle}</div>
        {areas.map((area) => (
          <div key={area.id} className="tm-sidenav-rail-area" role="group" aria-label={area.name}>
            {area.projects.map(cell)}
          </div>
        ))}
        {projects.length > 0 && <div className="tm-sidenav-rail-area">{projects.map(cell)}</div>}
      </div>
    );
  }

  // ----- Dragging projects and areas -----
  const areaOf = (id: string) => areas.find((a) => a.projects.some((p) => p.id === id))?.id;
  const listOf = (area?: string) => (area ? (areas.find((a) => a.id === area)?.projects ?? []) : projects);
  const half = (e: DragEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return e.clientY > r.top + r.height / 2;
  };
  const dropProject = (id: string, to: SideNavPlace) => {
    setDrag(null);
    if (to.before === id) return;
    onMoveProject?.(id, to);
  };
  const headingDrag = (p: SideNavProject) =>
    onMoveProject
      ? {
          draggable: true,
          onDragStart: (e: DragEvent<HTMLDivElement>) => {
            e.dataTransfer.setData(PROJECT_DRAG, p.id);
            e.dataTransfer.effectAllowed = "move";
            setDrag({ kind: "project", id: p.id });
          },
          onDragOver: (e: DragEvent<HTMLDivElement>) => {
            if (drag?.kind !== "project") return;
            e.preventDefault();
            e.stopPropagation();
            const below = half(e);
            if (drag.over !== p.id || drag.below !== below || drag.into !== undefined) setDrag({ ...drag, over: p.id, below, into: undefined });
          },
          onDrop: (e: DragEvent<HTMLDivElement>) => {
            if (drag?.kind !== "project") return;
            e.preventDefault();
            e.stopPropagation();
            const area = areaOf(p.id);
            const list = listOf(area);
            const at = list.findIndex((q) => q.id === p.id);
            const before = half(e) ? list.slice(at + 1).find((q) => q.id !== drag.id)?.id : p.id;
            dropProject(drag.id, { area, before });
          },
          onDragEnd: () => setDrag(null),
        }
      : {};
  // A card, or the space below the cards (area null), takes a project dropped on it as its last.
  const intoDrag = (area: string | null): { onDragOver?: (e: DragEvent<HTMLDivElement>) => void; onDrop?: (e: DragEvent<HTMLDivElement>) => void } =>
    onMoveProject
      ? {
          onDragOver: (e: DragEvent<HTMLDivElement>) => {
            if (drag?.kind !== "project") return;
            e.preventDefault();
            if (drag.into !== area) setDrag({ ...drag, over: undefined, into: area });
          },
          onDrop: (e: DragEvent<HTMLDivElement>) => {
            if (drag?.kind !== "project") return;
            e.preventDefault();
            dropProject(drag.id, { area: area ?? undefined });
          },
        }
      : {};
  // A card takes a dragged project (into its area) and a dragged card (above or below it).
  const cardDrag = (area: SideNavArea) => {
    const project = intoDrag(area.id);
    return {
      onDragOver: (e: DragEvent<HTMLDivElement>) => {
        project.onDragOver?.(e);
        if (drag?.kind !== "area" || !onMoveArea) return;
        e.preventDefault();
        const below = half(e);
        if (drag.over !== area.id || drag.below !== below) setDrag({ ...drag, over: area.id, below });
      },
      onDrop: (e: DragEvent<HTMLDivElement>) => {
        project.onDrop?.(e);
        if (drag?.kind !== "area" || !onMoveArea) return;
        e.preventDefault();
        setDrag(null);
        const at = areas.findIndex((a) => a.id === area.id);
        const before = half(e) ? areas.slice(at + 1).find((a) => a.id !== drag.id)?.id : area.id;
        if (before !== drag.id) onMoveArea(drag.id, before);
      },
    };
  };
  const line = (below?: boolean) => <span className={`tm-sidenav-drop ${below ? "tm-sidenav-drop-below" : "tm-sidenav-drop-above"}`} aria-hidden />;

  // ----- Rows -----
  const agentRow = (a: SideNavAgent, link: "mid" | "last") => (
    <div key={a.id} className="tm-sidenav-linked">
      <button
        type="button"
        className="tm-sidenav-agent"
        title={a.detail}
        aria-current={a.id === selectedAgent ? "true" : undefined}
        onClick={() => onSelectAgent?.(a.id)}
        draggable={(draggableAgents && !a.stopped) || undefined}
        onDragStart={
          draggableAgents && !a.stopped
            ? (e) => {
                e.dataTransfer.setData(AGENT_DRAG, a.id);
                e.dataTransfer.effectAllowed = "link";
              }
            : undefined
        }
      >
        <span className="tm-sidenav-agent-main">
          <span className="tm-sidenav-agent-name">{a.name}</span>
          {a.on != null && <span className="tm-sidenav-agent-on">{a.on}</span>}
        </span>
        <span className="tm-sidenav-agent-end">
          {a.stopped ? (
            <AttentionText className="tm-sidenav-agent-state">
              <Stop size={12} />
              Stopped by you
            </AttentionText>
          ) : a.stopError != null ? (
            <span className="tm-sidenav-agent-state tm-sidenav-failed">
              <ErrorIcon size={12} />
              Not stopped
            </span>
          ) : a.stopping ? (
            <span className="tm-sidenav-agent-state tm-sidenav-note">Stopping</span>
          ) : (
            <>
              {a.since != null && <span className="tm-sidenav-since">{a.since}</span>}
              {a.status !== usual && <Mark status={a.status} />}
            </>
          )}
        </span>
        {!a.stopped && a.stopError != null && <span className="tm-sidenav-agent-error">{a.stopError}</span>}
      </button>
      <span className={`tm-sidenav-link tm-sidenav-link-${link}`} aria-hidden />
    </div>
  );

  const project = (p: SideNavProject) => {
    const groups = p.groups ?? [];
    const open = !closed.has(p.id);
    const agents = groups.reduce((n, g) => n + g.agents.length, 0);
    const shown = p.id === selected;
    const over = drag?.kind === "project" && drag.over === p.id && drag.id !== p.id;
    return (
      <div key={p.id} className={["tm-sidenav-project", drag?.kind === "project" && drag.id === p.id && "tm-sidenav-dragged"].filter(Boolean).join(" ")} style={colour(p)}>
        <div className={["tm-sidenav-heading", shown && "tm-sidenav-shown"].filter(Boolean).join(" ")} {...headingDrag(p)}>
          {over && line(drag.below)}
          <button type="button" className="tm-sidenav-project-row" aria-current={shown ? "page" : undefined} onClick={() => onSelect?.(p.id)}>
            <Tile project={p} text={texts.get(p.id)} />
            <span className="tm-sidenav-name">{p.name}</span>
            <span className="tm-sidenav-rule" />
          </button>
          {!open && agents > 0 && <span className="tm-sidenav-note">{count(agents, "agent", "agents")}</span>}
          {!!p.waiting && <Waiting count={p.waiting} />}
          {onProjectSettings && <RowButton reveal label={`Settings for ${p.name}`} icon={<Settings size={12} />} onClick={() => onProjectSettings(p.id)} />}
          {groups.length > 0 && <Fold open={open} label={p.name} onClick={() => fold(p.id)} />}
        </div>
        {open &&
          groups.map((g) => (
            <div key={g.id} className="tm-sidenav-group" role="group" aria-label={g.name}>
              <div className={["tm-sidenav-group-head", g.agents.length > 0 && "tm-sidenav-linked"].filter(Boolean).join(" ")}>
                <span className="tm-sidenav-group-name">{g.name}</span>
                {g.note != null && <span className="tm-sidenav-note">{g.note}</span>}
                {g.agents.length > 0 && <span className="tm-sidenav-link tm-sidenav-link-first" aria-hidden />}
              </div>
              {g.agents.map((a, k) => agentRow(a, k === g.agents.length - 1 ? "last" : "mid"))}
            </div>
          ))}
      </div>
    );
  };

  return (
    <div {...rest} className={cls}>
      {(product || toggle) && (
        <div className="tm-sidenav-head">
          {product && <span className="tm-sidenav-product">{product}</span>}
          {toggle}
        </div>
      )}
      <div className="tm-sidenav-bar">
        <span className="tm-sidenav-bar-name">Projects</span>
        {onAddProject && <RowButton label="Add project" icon={<Add size={14} />} onClick={() => onAddProject()} />}
      </div>
      {areas.map((area) => {
        const open = !closed.has(area.id);
        const waiting = area.projects.reduce((n, p) => n + (p.waiting ?? 0), 0);
        const isHere = here && area.projects.some((p) => p.id === selected);
        const into = drag?.kind === "project" && drag.into === area.id && areaOf(drag.id) !== area.id;
        const over = drag?.kind === "area" && drag.over === area.id && drag.id !== area.id;
        return (
          <div
            key={area.id}
            className={[
              "tm-sidenav-card",
              isHere && "tm-sidenav-here",
              into && "tm-sidenav-into",
              drag?.kind === "area" && drag.id === area.id && "tm-sidenav-dragged",
            ]
              .filter(Boolean)
              .join(" ")}
            {...cardDrag(area)}
          >
            {over && line(drag.below)}
            <div className="tm-sidenav-card-in">
              <div
                className="tm-sidenav-card-head"
                draggable={!!onMoveArea || undefined}
                onDragStart={
                  onMoveArea
                    ? (e) => {
                        e.dataTransfer.setData(AREA_DRAG, area.id);
                        e.dataTransfer.effectAllowed = "move";
                        setDrag({ kind: "area", id: area.id });
                      }
                    : undefined
                }
                onDragEnd={() => setDrag(null)}
              >
                <button type="button" className="tm-sidenav-card-name" aria-expanded={open} onClick={() => fold(area.id)}>
                  <span className="tm-sidenav-card-tile" aria-hidden>
                    {open ? <FolderOpen size={14} /> : <FolderClose size={14} />}
                  </span>
                  <span className="tm-sidenav-area-name">{area.name}</span>
                </button>
                {!open && <span className="tm-sidenav-note">{count(area.projects.length, "project", "projects")}</span>}
                {!open && waiting > 0 && <Waiting count={waiting} />}
                {onAddProject && <RowButton reveal label={`Add project to ${area.name}`} icon={<Add size={12} />} onClick={() => onAddProject(area.id)} />}
                <Fold open={open} label={area.name} onClick={() => fold(area.id)} />
              </div>
              {open && <div className="tm-sidenav-projects">{area.projects.map(project)}</div>}
            </div>
          </div>
        );
      })}
      {(projects.length > 0 || (drag?.kind === "project" && areaOf(drag.id))) && (
        <div className={["tm-sidenav-loose", drag?.kind === "project" && drag.into === null && areaOf(drag.id) && "tm-sidenav-into"].filter(Boolean).join(" ")} {...intoDrag(null)}>
          {projects.length > 0 ? projects.map(project) : <span className="tm-sidenav-note">No area</span>}
        </div>
      )}
    </div>
  );
}
