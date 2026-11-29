import { useEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type JSX } from "react";
import { Error as ErrorIcon, MenuClosed, MenuOpen, Minus, Notifications, Plus, Stop } from "@blueprintjs/icons";
import { Button } from "@blueprintjs/core";
import { Tooltip } from "../blueprint-wrapped";
import { AttentionText } from "./Attention";
import { CutPanel } from "./CutPanel";
import { AGENT_DRAG } from "./drag";
import { Tick } from "../motion/react";
import { StatusTag } from "./StatusTag";
import type { StatusName } from "./status";

/** One of the four project colours, `--tm-project-1` to `--tm-project-4`. */
export type SideNavColour = 1 | 2 | 3 | 4;

export interface SideNavAgent {
  /** The agent's id, as passed to `selectedAgent` and `onSelectAgent`. */
  id: string;
  /** The agent's name, such as author-71. */
  name: string;
  /** What it works on, such as an issue key, in the code face after the name. */
  on?: string;
  /** The text shown on hover over the row, such as "Claude · omit · opus". */
  detail?: string;
  /** The agent's state, shown as a StatusTag unless it is the nav's `usual` state. */
  status: StatusName;
  /** A stop the person sent is on its way: "Stopping" in place of the state. */
  stopping?: boolean;
  /** Why the person's stop failed: the Error icon and "Not stopped" in place of the state, and the reason under the row, in the danger colour. */
  stopError?: string;
  /** The person stopped the agent: the Stop icon and "Stopped by you" in place of the state, in the attention colour. */
  stopped?: boolean;
}

export interface SideNavGroup {
  /** The group's id. */
  id: string;
  /** The group's name. */
  name: string;
  /** Muted text after the name, such as the milestones the group takes. */
  note?: string;
  /** The group's agents, in order. A group with none shows its name alone. */
  agents: SideNavAgent[];
}

export interface SideNavProject {
  /** The project's id, as passed to `selected` and `onSelect`. */
  id: string;
  /** The project's name. */
  name: string;
  /** The project's own logo, from @blueprintjs/icons, for its tile. Without one the tile shows `tileText(...)` of its name. */
  icon?: JSX.Element;
  /** The project's colour. Without one the nth project down the column, counting areas in order and from 0, takes colour n mod 4 + 1. */
  colour?: SideNavColour;
  /** How many things in the project wait on the person. Shown with the Notifications icon when above 0. */
  waiting?: number;
  /** The groups working on the project, each with its agents, under the project's row. */
  groups?: SideNavGroup[];
}

export interface SideNavArea {
  /** The area's id. */
  id: string;
  /** The area's name. */
  name: string;
  /** The projects in the area, in order. */
  projects: SideNavProject[];
}

export interface SideNavProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect" | "children"> {
  /** The app's name, at the top of the column beside the collapse button. */
  product?: string;
  /** The areas and their projects. Each area is a panel; the one holding the selected project has the hue edge. */
  areas?: SideNavArea[];
  /** Projects in no area, after the areas, outside any panel. */
  projects?: SideNavProject[];
  /** The id of the project on screen. */
  selected?: string;
  /**
   * Gives the area holding the selected project the moving hue edge, as the panel the person is in.
   * Defaults to true; set it false while another panel on screen has the edge, such as an open
   * IssuePane's, since only one panel has it.
   */
  here?: boolean;
  /** Called with a project's id when its row or its tile on the rail is clicked. */
  onSelect?: (id: string) => void;
  /** The id of the agent the person switched to: its row takes the selected wash. */
  selectedAgent?: string;
  /** Called with an agent's id when its row is clicked. */
  onSelectAgent?: (id: string) => void;
  /** Lets each agent row be dragged onto an IssueCard to assign the agent; the drag carries its id as AGENT_DRAG. */
  draggableAgents?: boolean;
  /** The state most agents are in, which their rows leave unsaid. Defaults to running. */
  usual?: StatusName;
  /** The ids of the areas and projects that start folded. Every other one starts open. */
  defaultClosed?: string[];
  /** Draws the column as the rail: one tile per project, in the same order, and the button that opens the column again. */
  collapsed?: boolean;
  /** Called when the person presses the collapse or expand button. Without it there is no button. */
  onCollapsedChange?: (collapsed: boolean) => void;
}

/** The nth project down the column (areas in order, then the projects in no area), counting from 0, takes colour n mod 4 + 1, so neighbours differ. */
const colourOf = (p: SideNavProject, n: number) => ({ "--tm-project": `var(--tm-project-${p.colour ?? (n % 4) + 1})` }) as CSSProperties;
const waitingLabel = (n: number) => `${n} waiting on you`;
const count = (n: number, one: string, many: string) => (n === 1 ? `1 ${one}` : `${n} ${many}`);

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

/**
 * temet-work's left column, and only that: the projects in their areas, and under each project the
 * groups working on it with their agents, laid out as Herdr's sidebar is. It takes no children: the
 * daemon's hold, stage counts and what a person does to an agent have their places elsewhere.
 *
 * Each area is a CutPanel whose name folds it with plus and minus; the area holding the project on
 * screen has the moving hue edge unless `here` is off. A project's row has a tile in the project's
 * colour with letters no other project's tile has, its name in capitals, a rule in its colour to the
 * fold column (full on the project on screen, whose row takes the selected wash) and, when something
 * waits on the person, the Notifications icon and the count; a click shows the project. Projects in
 * no area follow the areas, outside any panel. Under a project, each group's name and milestones,
 * and its agents joined by a bracket in the project's colour: the agent's name, what it is on, and
 * its state only when it is not the usual one, or what became of the person's stop of it, at the
 * right of the first line; a name and issue too long for the row wrap under it. A click on an agent switches to it. A
 * folded area or project says what it holds. With `collapsed` the column is the rail: the project
 * tiles in a column, the one on screen selected, the Notifications icon on one that waits. Put it in
 * AppShell's `nav`, which sizes it. A waiting count ticks in place when it changes (motion.ts tick).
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
  usual = "running",
  defaultClosed,
  collapsed,
  onCollapsedChange,
  className,
  ...rest
}: SideNavProps) {
  const [closed, setClosed] = useState(() => new Set(defaultClosed));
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

  const agentRow = (a: SideNavAgent) => (
    <button
      key={a.id}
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
        a.status !== usual && <StatusTag status={a.status} />
      )}
      {!a.stopped && a.stopError != null && <span className="tm-sidenav-agent-error">{a.stopError}</span>}
    </button>
  );

  const project = (p: SideNavProject) => {
    const groups = p.groups ?? [];
    const open = !closed.has(p.id);
    const agents = groups.reduce((n, g) => n + g.agents.length, 0);
    return (
      <div key={p.id} className="tm-sidenav-project" style={colour(p)}>
        <div className="tm-sidenav-project-head">
          <button type="button" className="tm-sidenav-project-row" aria-current={p.id === selected ? "page" : undefined} onClick={() => onSelect?.(p.id)}>
            <Tile project={p} text={texts.get(p.id)} />
            <span className="tm-sidenav-name">{p.name}</span>
            <span className="tm-sidenav-rule" />
            {!open && agents > 0 && <span className="tm-sidenav-note">{count(agents, "agent", "agents")}</span>}
            {!!p.waiting && <Waiting count={p.waiting} />}
          </button>
          {/* Every project keeps the fold's column, so the rules end in one line. */}
          {groups.length > 0 ? <Fold open={open} label={p.name} onClick={() => fold(p.id)} /> : <span className="tm-sidenav-fold" aria-hidden />}
        </div>
        {open &&
          groups.map((g) => (
            <div key={g.id} className="tm-sidenav-group" role="group" aria-label={g.name}>
              <div className="tm-sidenav-group-head">
                <span className="tm-sidenav-group-name">{g.name}</span>
                {g.note != null && <span className="tm-sidenav-note">{g.note}</span>}
              </div>
              {g.agents.map(agentRow)}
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
      {areas.map((area) => {
        const open = !closed.has(area.id);
        const waiting = area.projects.reduce((n, p) => n + (p.waiting ?? 0), 0);
        return (
          <CutPanel key={area.id} className="tm-sidenav-area" here={here && area.projects.some((p) => p.id === selected)}>
            <div className="tm-sidenav-area-head">
              <span className="tm-sidenav-area-name">{area.name}</span>
              {!open && <span className="tm-sidenav-note">{count(area.projects.length, "project", "projects")}</span>}
              {!open && waiting > 0 && <Waiting count={waiting} />}
              <Fold open={open} label={area.name} onClick={() => fold(area.id)} />
            </div>
            {open && <div className="tm-sidenav-projects">{area.projects.map(project)}</div>}
          </CutPanel>
        );
      })}
      {projects.length > 0 && <div className="tm-sidenav-projects">{projects.map(project)}</div>}
    </div>
  );
}
