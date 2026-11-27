// Raster, Herdr's sidebar list, rebuilt in React from docs/plans/herdr-raster/RECIPE.md: a card per
// machine, the projects on it as headings, every agent and terminal under its project with its
// state and how long it has been in it. Alt+Up/Down walk the list; Alt+Left gives it the keyboard.
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { Tooltip } from "@temet-ai/design";
import { Glyph, MachineIcon, ProgramIcon } from "./icons";
import { MACHINE_KINDS, PROJECT_COLOURS, type Agent, type AgentStatus, type Machine, type Project, type Terminal } from "./data";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./herdr.css";

export interface RasterProps {
  /** The machines, in the order Raster draws them until one is dragged. */
  machines: Machine[];
  /** The id of the space shown in the window; its card gets the rainbow edge. */
  shown?: string;
  /** The id of the focused agent or terminal. */
  focused?: string;
  /** Width of the sidebar in px. Under 160 the list becomes a rail of numbered cells. */
  width?: number;
  /** Start with the keyboard on the list (a lavender right edge). */
  hasKeys?: boolean;
  /** Machines and projects folded at first. */
  folded?: string[];
  /** Called when a row is focused, with its id and its project's id. */
  onFocus?: (row: string, project: string) => void;
}

type Stop = { id: string; project: string };
const URGENCY: AgentStatus[] = ["blocked", "working", "done", "idle"];

const colourOf = (p: Project) => PROJECT_COLOURS[p.colour];
const agentsOf = (p: Project) => p.tabs.flatMap((t) => t.agents);
const allProjects = (m: Machine) => m.projects.flatMap((p) => [p, ...(p.worktrees ?? [])]);

function Status({ status }: { status: AgentStatus }) {
  if (status === "working") return <Glyph name="spinner" className="hd-spinner" size={12} label="Working" />;
  if (status === "blocked") return <span className="hd-needs">Needs you</span>;
  if (status === "done") return <span className="hd-dot" role="img" aria-label="Done" />;
  return <span className="hd-ring" role="img" aria-label="Idle" />;
}

function Tip({ text, children }: { text: string; children: ReactNode }) {
  return (
    <Tooltip content={text} placement="right" targetTagName="div" className="hd-tip" popoverClassName="hd-tooltip" portalClassName="hd-theme" hoverOpenDelay={500}>
      {children}
    </Tooltip>
  );
}

/** Herdr's sidebar list of machines, projects, agents and terminals. */
export function Raster({ machines, shown: shownAt, focused: focusedAt, width = 268, hasKeys = false, folded: foldedAt = [], onFocus }: RasterProps) {
  const [order, setOrder] = useState(() => machines.map((m) => m.name));
  const [projectOrder, setProjectOrder] = useState<Record<string, string[]>>(() =>
    Object.fromEntries(machines.map((m) => [m.name, m.projects.map((p) => p.id)])),
  );
  const [folded, setFolded] = useState(() => new Set(foldedAt));
  const [focused, setFocused] = useState(focusedAt);
  const [shown, setShown] = useState(shownAt);
  const [keys, setKeys] = useState(hasKeys);
  const [tabNames, setTabNames] = useState<Record<string, string>>({});
  const [drag, setDrag] = useState<{ kind: "machine" | "project"; id: string; over?: string; below?: boolean } | null>(null);
  const list = useRef<HTMLElement>(null);

  const ordered = useMemo(
    () =>
      order
        .map((n) => machines.find((m) => m.name === n)!)
        .filter(Boolean)
        .map((m) => ({ ...m, projects: (projectOrder[m.name] ?? []).map((id) => m.projects.find((p) => p.id === id)!).filter(Boolean) })),
    [order, projectOrder, machines],
  );
  const cards = ordered.length > 1;

  // The stops Alt+Up/Down visit, in the order drawn: each agent and terminal under an open
  // project; an empty or folded project is one stop; folded machines are skipped.
  const stops = useMemo<Stop[]>(() => {
    const out: Stop[] = [];
    for (const m of ordered) {
      if (cards && folded.has(m.name)) continue;
      for (const p of allProjects(m)) {
        const rows = [...agentsOf(p).map((a) => a.id), ...p.terminals.map((t) => t.id)];
        if (!rows.length || folded.has(p.id)) out.push({ id: `project:${p.id}`, project: p.id });
        else rows.forEach((id) => out.push({ id, project: p.id }));
      }
    }
    return out;
  }, [ordered, folded, cards]);

  const focus = useCallback(
    (id: string, project: string) => {
      setFocused(id);
      setShown(project);
      onFocus?.(id, project);
    },
    [onFocus],
  );
  const walk = useCallback(
    (step: 1 | -1) => {
      if (!stops.length) return;
      const at = stops.findIndex((s) => s.id === focused);
      const next = stops[(at + step + stops.length) % stops.length];
      focus(next.id, next.project);
      requestAnimationFrame(() => list.current?.querySelector(`[data-stop="${CSS.escape(next.id)}"]`)?.scrollIntoView({ block: "nearest" }));
    },
    [stops, focused, focus],
  );

  // Alt+Up/Down walk from anywhere; Alt+Left gives the list the keyboard.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (!e.altKey) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        walk(e.key === "ArrowDown" ? 1 : -1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setKeys(true);
        list.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [walk]);

  const onListKey = (e: KeyboardEvent) => {
    if (e.altKey) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      walk(e.key === "ArrowDown" ? 1 : -1);
    } else if (e.key === "Enter" || e.key === "ArrowRight" || e.key === "Escape") {
      e.preventDefault();
      setKeys(false);
      list.current?.blur();
    }
  };

  const toggle = (id: string) =>
    setFolded((f) => {
      const n = new Set(f);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const drop = () => {
    if (!drag?.over || drag.over === drag.id) return setDrag(null);
    if (drag.kind === "machine") {
      setOrder((o) => {
        const rest = o.filter((n) => n !== drag.id);
        const i = rest.indexOf(drag.over!) + (drag.below ? 1 : 0);
        return [...rest.slice(0, i), drag.id, ...rest.slice(i)];
      });
    } else {
      const machine = ordered.find((m) => m.projects.some((p) => p.id === drag.id))!.name;
      setProjectOrder((po) => {
        const rest = po[machine].filter((id) => id !== drag.id);
        const i = rest.indexOf(drag.over!) + (drag.below ? 1 : 0);
        return { ...po, [machine]: [...rest.slice(0, i), drag.id, ...rest.slice(i)] };
      });
    }
    setDrag(null);
  };

  if (width < 160) return <Rail machines={ordered} shown={shown} onShow={(p) => setShown(p)} />;

  // ---------- rows ----------
  const statusOfProject = (p: Project): AgentStatus | null => {
    const s = agentsOf(p).map((a) => a.status);
    return URGENCY.find((u) => s.includes(u)) ?? null;
  };

  const agentRow = (a: Agent, p: Project, m: Machine, tabLabel: string, last: boolean) => {
    const on = a.id === focused;
    const quiet = a.status === "idle" && !on;
    const tip = [a.cwd, `${a.program === "codex" ? "Codex" : "Claude"} · ${cards ? `${m.name} · ` : ""}${tabLabel}`].join("\n");
    return (
      <Tip text={tip}>
        <div
          className={`hd-row${on ? " is-focused" : ""}${quiet ? " is-quiet" : ""}${last ? " is-last" : ""}`}
          data-stop={a.id}
          onClick={() => focus(a.id, p.id)}
        >
          <span className="hd-row-icon">
            <ProgramIcon program={a.program} size={14} />
          </span>
          <span className="hd-row-title">{a.folder ? `${a.folder} · ${a.title}` : a.title}</span>
          <span className="hd-row-end">
            <span className="hd-time">{a.since}</span>
            <Status status={a.status} />
          </span>
        </div>
      </Tip>
    );
  };

  const terminalRow = (t: Terminal, p: Project, last: boolean) => {
    const on = t.id === focused;
    return (
      <Tip text={`${t.cwd}\n${t.program}`}>
        <div className={`hd-row hd-terminal${on ? " is-focused" : ""}${last ? " is-last" : ""}`} data-stop={t.id} onClick={() => focus(t.id, p.id)}>
          <span className="hd-row-icon">
            <ProgramIcon program={t.program} size={14} muted={!on} />
          </span>
          <span className="hd-row-title">{t.title}</span>
        </div>
      </Tip>
    );
  };

  const projectRows = (p: Project, m: Machine, end: boolean, ind: number) => {
    if (folded.has(p.id)) return null;
    const out: ReactNode[] = [];
    const lastId = p.terminals.at(-1)?.id ?? agentsOf(p).at(-1)?.id;
    for (const tab of p.tabs) {
      const mates = tab.agents.length > 1;
      const busy = tab.agents.some((a) => a.status === "working");
      const name = tabNames[tab.id] ?? tab.name;
      const label = name ?? `tab ${tab.number}`;
      if (mates) out.push(<TabLabel key={tab.id + "-label"} name={name} number={tab.number} busy={busy} onRename={(n) => setTabNames((t) => ({ ...t, [tab.id]: n }))} />);
      tab.agents.forEach((a, k) => {
        const link = !mates ? null : k === tab.agents.length - 1 ? "last" : "mid";
        const row = agentRow(a, p, m, label, end && a.id === lastId);
        out.push(
          <div key={a.id} className="hd-linked">
            {row}
            {link && <span className={`hd-rail-piece is-${link}${busy ? " is-busy" : ""}`} />}
          </div>,
        );
        (a.subAgents ?? []).forEach((s) => {
          out.push(
            <div key={s.id} className="hd-linked">
              <div className={`hd-sub${s.peeked ? " is-peeked" : ""}`} title={s.name}>
                <span className="hd-elbow is-turn" />
                <ProgramIcon program={s.program} size={13} />
                <span className="hd-sub-name">{s.name}</span>
                <Status status={s.status} />
              </div>
              {link === "mid" && <span className={`hd-rail-piece is-through${busy ? " is-busy" : ""}`} />}
            </div>,
          );
        });
      });
    }
    p.terminals.forEach((t) => out.push(<div key={t.id}>{terminalRow(t, p, end && t.id === lastId)}</div>));
    return <div style={{ "--ind": `${ind}px` } as CSSProperties}>{out}</div>;
  };

  const heading = (p: Project, m: Machine, worktree: boolean) => {
    const on = p.id === shown;
    const rows = agentsOf(p).length + p.terminals.length;
    const isFolded = folded.has(p.id);
    const branch = p.branch && (p.branch.state !== "inStep" || !["main", "master"].includes(p.branch.name)) ? p.branch : null;
    const urgent = statusOfProject(p);
    const fold = rows > 0 && (
      <button
        type="button"
        className="hd-btn hd-fold"
        aria-label={isFolded ? `Show ${rows} terminals` : "Hide its terminals"}
        onClick={(e) => {
          e.stopPropagation();
          toggle(p.id);
        }}
      >
        {isFolded && <span>{rows}</span>}
        {isFolded && urgent && <Status status={urgent} />}
        <Glyph name={isFolded ? "chevron-right" : "chevron-down"} size={11} />
      </button>
    );
    const over = drag?.kind === "project" && drag.over === p.id && drag.id !== p.id;
    return (
      <div
        className={`hd-heading${on ? " is-on" : ""}${branch ? " has-branch" : ""}${drag?.id === p.id ? " is-dragged" : ""}`}
        data-stop={`project:${p.id}`}
        draggable={!worktree}
        onDragStart={(e) => {
          e.dataTransfer.effectAllowed = "move";
          setDrag({ kind: "project", id: p.id });
        }}
        onDragOver={(e) => {
          if (drag?.kind !== "project" || !m.projects.some((x) => x.id === drag.id)) return;
          e.preventDefault();
          const r = e.currentTarget.getBoundingClientRect();
          setDrag({ ...drag, over: p.id, below: e.clientY > r.top + r.height / 2 });
        }}
        onDrop={drop}
        onDragEnd={() => setDrag(null)}
        onClick={() => {
          setShown(p.id);
          if (!rows || isFolded) focus(`project:${p.id}`, p.id);
        }}
      >
        {over && <span className={`hd-drop-line ${drag!.below ? "is-below" : "is-above"}`} style={{ [drag!.below ? "bottom" : "top"]: -1 }} />}
        {worktree ? (
          <span className="hd-tree-tile" style={{ marginLeft: 22 }}>
            <Glyph name="branch" size={13} />
          </span>
        ) : p.logo ? (
          <span className="hd-tile is-logo">
            <MachineIcon kind="omarchy" size={14} />
          </span>
        ) : (
          <span className="hd-tile">{p.name[0].toUpperCase()}</span>
        )}
        <span className="hd-project-name">{p.name.toUpperCase()}</span>
        {branch ? (
          <span className="hd-rule-col">
            <span className="hd-rule" />
            <span className="hd-branch-line">
              <span className={`hd-branch is-${branch.state}`}>{branch.name}</span>
              {fold}
            </span>
          </span>
        ) : (
          <span className="hd-rule-wrap">
            <span className="hd-rule" />
            {fold}
          </span>
        )}
      </div>
    );
  };

  const projects = (m: Machine, inCard: boolean) =>
    m.projects.map((p, i) => {
      const lastProject = i === m.projects.length - 1;
      const wts = p.worktrees ?? [];
      return (
        <div key={p.id} className="hd-project" style={{ "--c": colourOf(p) } as CSSProperties}>
          {heading(p, m, false)}
          {projectRows(p, m, inCard && lastProject && !wts.length, 0)}
          {wts.map((w, j) => (
            <div key={w.id} className="hd-project" style={{ "--c": colourOf(w) } as CSSProperties}>
              {heading(w, m, true)}
              {projectRows(w, m, inCard && lastProject && j === wts.length - 1, 22)}
            </div>
          ))}
        </div>
      );
    });

  const card = (m: Machine) => {
    const kind = MACHINE_KINDS[m.kind];
    const connected = m.state === "connected";
    const isFolded = folded.has(m.name);
    const here = m.projects.some((p) => p.id === shown || p.worktrees?.some((w) => w.id === shown));
    const rainbow = connected && here && drag?.id !== m.name;
    const over = drag?.kind === "machine" && drag.over === m.name && drag.id !== m.name;
    const body = (
      <>
        <Tip text={`${kind.label}${connected ? " · connected" : ""}`}>
          <div
            className="hd-machine-head"
            draggable
            onDragStart={(e) => {
              e.dataTransfer.effectAllowed = "move";
              setDrag({ kind: "machine", id: m.name });
            }}
            onDragEnd={() => setDrag(null)}
            onClick={() => toggle(m.name)}
          >
            <span className="hd-machine-tile">
              <MachineIcon kind={m.kind} size={14} />
            </span>
            <span className="hd-machine-name">{m.name}</span>
            {m.state === "away" && <span>{m.reason ?? "asleep"}</span>}
            {m.state === "rebuilt" && <RebuiltConnect name={m.name} />}
            {connected && (
              <button type="button" className="hd-btn hd-machine-add" aria-label={`New space on ${m.name}`} onClick={(e) => e.stopPropagation()}>
                +
              </button>
            )}
            <span className="hd-conn-dot" role="img" aria-label={connected ? "Connected" : "Not connected"} />
            <Glyph name={isFolded ? "chevron-right" : "chevron-down"} size={11} />
          </div>
        </Tip>
        {!isFolded && m.state === "login" && <LoginRow name={m.name} />}
        {!isFolded && connected && !m.projects.length && (
          <div className="hd-new-space">
            <Glyph name="plus" size={12} />
            New space there
          </div>
        )}
        {!isFolded && m.state !== "rebuilt" && projects(m, true)}
      </>
    );
    return (
      <div
        key={m.name}
        className={`hd-card${connected ? "" : " is-away"}${here ? " is-here" : ""}${rainbow ? " is-rainbow" : ""}${drag?.id === m.name ? " is-dragged" : ""}`}
        style={{ "--m": connected ? kind.colour : "var(--hd-dim)" } as CSSProperties}
        onDragOver={(e) => {
          if (drag?.kind !== "machine") return;
          e.preventDefault();
          const r = e.currentTarget.getBoundingClientRect();
          setDrag({ ...drag, over: m.name, below: e.clientY > r.top + r.height / 2 });
        }}
        onDrop={drop}
      >
        {over && <span className={`hd-drop-line ${drag!.below ? "is-below" : "is-above"}`} />}
        {rainbow ? <div className="hd-card-inner">{body}</div> : body}
      </div>
    );
  };

  return (
    <nav
      ref={list}
      className={`hd-raster${keys ? " has-keys" : ""}`}
      tabIndex={0}
      aria-label="Spaces"
      onFocus={() => setKeys(true)}
      onBlur={() => setKeys(false)}
      onKeyDown={onListKey}
    >
      <div className="hd-raster-head">
        <span>Spaces</span>
        <button type="button" className="hd-btn hd-raster-add" aria-label="New space" tabIndex={-1}>
          <Glyph name="plus" size={14} />
        </button>
      </div>
      <div className="hd-raster-list">{cards ? ordered.map(card) : ordered.flatMap((m) => projects(m, false))}</div>
    </nav>
  );
}

function TabLabel({ name, number, busy, onRename }: { name?: string; number: number; busy: boolean; onRename: (name: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(name ?? "");
  const end = (keep: boolean) => {
    if (keep) onRename(draft.trim());
    setEditing(false);
  };
  return (
    <div className="hd-tab-label">
      <span className={`hd-rail-piece is-first${busy ? " is-busy" : ""}`} />
      {editing ? (
        <input
          className="hd-tab-input"
          autoFocus
          value={draft}
          placeholder="name this tab"
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => end(true)}
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === "Enter") end(true);
            if (e.key === "Escape") end(false);
          }}
        />
      ) : (
        <button
          type="button"
          className="hd-tab-name"
          title="Rename this tab"
          onClick={(e) => {
            e.stopPropagation();
            setDraft(name ?? "");
            setEditing(true);
          }}
        >
          {name || `tab ${number}`}
        </button>
      )}
    </div>
  );
}

function LoginRow({ name }: { name: string }) {
  const [copied, setCopied] = useState(false);
  const command = `hc machine login ${name}`;
  return (
    <>
      <div className="hd-machine-note">needs a login: run</div>
      <div className="hd-machine-login">
        <span>{command}</span>
        <button
          type="button"
          className="hd-btn hd-copy"
          onClick={() => {
            void navigator.clipboard?.writeText(command).catch(() => undefined);
            setCopied(true);
          }}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </>
  );
}

function RebuiltConnect({ name }: { name: string }) {
  const [state, setState] = useState<"idle" | "busy" | "failed">("idle");
  return (
    <span style={{ display: "inline-flex", gap: 3, whiteSpace: "nowrap" }}>
      {state === "failed" ? (
        <span style={{ color: "var(--hd-blocked)" }}>{name} did not answer</span>
      ) : (
        <>
          <span>rebuilt ·</span>
          <button
            type="button"
            className="hd-link"
            onClick={(e) => {
              e.stopPropagation();
              setState("busy");
              window.setTimeout(() => setState("failed"), 1500);
            }}
          >
            {state === "busy" ? "Connecting…" : "Connect"}
          </button>
        </>
      )}
    </span>
  );
}

/** Under 160 px: per machine its icon, then a numbered cell per space, marked when something in it is done or needs you. */
function Rail({ machines, shown, onShow }: { machines: Machine[]; shown?: string; onShow: (project: string) => void }) {
  let n = 0;
  return (
    <div className="hd-raster">
      <div className="hd-rail">
        {machines.map((m) => {
          const kind = MACHINE_KINDS[m.kind];
          const connected = m.state === "connected";
          return (
            <div key={m.name} style={{ display: "contents", "--m": connected ? kind.colour : "var(--hd-dim)" } as CSSProperties}>
              <div className="hd-rail-machine" title={`${m.name} · ${kind.label}`}>
                <MachineIcon kind={m.kind} size={13} />
                {machines.length > 1 && <span className={`hd-rail-badge${connected ? "" : " is-away"}`} />}
              </div>
              {allProjects(m).map((p) => {
                n += 1;
                const s = agentsOf(p).map((a) => a.status);
                const mark = s.includes("blocked") ? "blocked" : s.includes("done") ? "done" : null;
                return (
                  <div key={p.id} className={`hd-rail-cell${p.id === shown ? " is-on" : ""}`} title={p.name} onClick={() => onShow(p.id)}>
                    {n}
                    <span className="hd-rail-mark" style={{ color: mark === "blocked" ? "var(--hd-blocked)" : mark === "done" ? "var(--hd-done)" : "var(--hd-dim)" }}>
                      {mark ? "●" : "·"}
                    </span>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
