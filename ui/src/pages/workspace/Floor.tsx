// Layout "Floor": the area's work placed by stage. One column per stage, one row per project, each
// issue an IssueCard in the cell for its project and stage. The person drags cards between stages and
// agents from the machine bar onto cards (both through ./work), resizes columns and rows, and folds
// rows. The board's own layout is kept in localStorage under "tw-floor"; the work is in WorkProvider.
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { Cross, Edit, Maximize, Minimize, Minus, Notifications, Plus, Reset } from "@blueprintjs/icons";
import {
  AttentionText, Button, Heading, motion, PropertyList, STAGES, STAGE_NAMES, StageTag, StatusTag, Tooltip, type StageName,
} from "@temet-ai/design";
import { machines, projects } from "./data";
import { AgentToken, IssueCard, StageDrop, useWork, type WorkIssue } from "./work";
import "./floor.css";

const KEY = "tw-floor";
const MIN_COL = 150;
const MIN_ROW = 96;
/** A project with this many issues or fewer is folded to one line until the person opens it. */
const SMALL = 2;

/** What the person has changed on the board, kept between visits. */
type Layout = {
  widths: Partial<Record<StageName, number>>;
  heights: Record<string, number>;
  /** Projects with more than SMALL issues that the person folded. */
  collapsed: string[];
  /** Projects with SMALL issues or fewer that the person opened. */
  opened: string[];
};
const empty: Layout = { widths: {}, heights: {}, collapsed: [], opened: [] };
const load = (): Layout => {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    return empty;
  }
};
const keep = (l: Layout) => (localStorage.setItem(KEY, JSON.stringify(l)), l);

/** Drags an edge: calls move with how far the pointer has gone since the press. */
function dragEdge(e: ReactPointerEvent<HTMLElement>, move: (dx: number, dy: number) => void, done: () => void) {
  e.preventDefault();
  e.stopPropagation();
  const el = e.currentTarget;
  el.setPointerCapture(e.pointerId);
  const x0 = e.clientX;
  const y0 = e.clientY;
  const onMove = (ev: PointerEvent) => move(ev.clientX - x0, ev.clientY - y0);
  const onUp = () => {
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerup", onUp);
    el.removeEventListener("pointercancel", onUp);
    done();
  };
  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerup", onUp);
  el.addEventListener("pointercancel", onUp);
}

/** The selected issue's facts, plan and decision. */
function PaneBody({ it }: { it: WorkIssue }) {
  const w = useWork();
  const plan = w.plans[it.key];
  const open = w.expanded.has(it.key);
  return (
    <div className="tw-floor-pane-body">
      <span className="tw-floor-key" data-row>{it.key}</span>
      <Heading size="pane">{it.title}</Heading>
      <div className="tw-floor-pane-stage" data-row>
        <StageTag stage={it.stage} />
      </div>
      <div data-row>
        <PropertyList
          items={[
            { label: "Project", value: it.project },
            { label: "Milestone", value: it.milestone },
            { label: "Group", value: it.group || "None" },
            { label: "Agents", value: it.agents.length ? it.agents.map((id) => <AgentToken key={id} id={id} />) : "None" },
            { label: "Round", value: it.round ?? "Not reviewed yet" },
            { label: "Updated", value: it.updated },
          ]}
        />
      </div>
      <div data-row>
        <Heading size="section">Plan</Heading>
        {plan?.length ? (
          <ul className="tw-floor-plan">
            {plan.map((c, n) => (
              <li key={n}>
                <StatusTag status={c.status} />
                <span>{c.doneWhen}</span>
                <code>{c.provenBy}</code>
              </li>
            ))}
          </ul>
        ) : (
          <div className="tw-floor-muted">No plan yet</div>
        )}
      </div>
      {it.needsYou && (
        <div data-row>
          <Heading size="section">
            <AttentionText>Decision</AttentionText>
          </Heading>
          <PropertyList items={[{ label: "Took", value: it.needsYou.took }, { label: "Overturn", value: `before ${it.needsYou.before}` }]} />
        </div>
      )}
      <div className="tw-floor-pane-actions" data-row>
        <Button size="small" icon={<Edit />} text="Refine" onClick={() => w.refine(it.key)} />
        <Button size="small" variant="minimal" icon={open ? <Minimize /> : <Maximize />} text={open ? "Collapse on board" : "Expand on board"} onClick={() => w.toggle(it.key)} />
      </div>
    </div>
  );
}

/**
 * The right pane. It opens with motion once; while it stays open, selecting another issue swaps
 * what is inside it in place (motion.change), as the radar screen's side pane does.
 */
function Pane({ onClose }: { onClose: () => void }) {
  const w = useWork();
  const root = useRef<HTMLElement>(null);
  const region = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(w.selected);
  const first = useRef(true);
  useLayoutEffect(() => {
    if (root.current) motion.pane(root.current, true);
  }, []);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (w.selected === shown || !region.current) return;
    const el = region.current;
    motion.change(el, () => setShown(w.selected), () => [...el.querySelectorAll("[data-row]")]);
  }, [w.selected, shown]);
  const it = w.issue(shown);
  return (
    <aside ref={root} className="tw-floor-pane" aria-label="Selected issue">
      <div className="tw-floor-pane-head">
        <Button variant="minimal" size="small" icon={<Cross />} aria-label="Close" onClick={onClose} />
      </div>
      <div ref={region} className="tw-floor-pane-region">
        {it ? <PaneBody it={it} /> : <div className="tw-floor-muted">No issue selected</div>}
      </div>
    </aside>
  );
}

/**
 * Work in the temet area placed by stage, every project a row. Use inside a WorkProvider, which
 * holds the issues, agents and selection it shares with the other layouts. `switcher` puts the
 * workspace's layout switch in the top bar, just left of Reset layout.
 */
export function Floor({ switcher }: { switcher?: ReactNode } = {}) {
  const w = useWork();
  const [layout, setLayout] = useState<Layout>(load);
  const [paneOpen, setPaneOpen] = useState(false);
  const firstSelect = useRef(true);

  // Selecting a card opens the pane; the selection the workspace starts with does not.
  useEffect(() => {
    if (firstSelect.current) {
      firstSelect.current = false;
      return;
    }
    setPaneOpen(true);
  }, [w.selected]);

  const change = (f: (l: Layout) => Layout) => setLayout((l) => keep(f(l)));
  const count = (project: string) => w.issues.filter((i) => i.project === project).length;
  const small = (project: string) => count(project) <= SMALL;
  const isShut = (project: string) => (small(project) ? !layout.opened.includes(project) : layout.collapsed.includes(project));
  const setShut = (l: Layout, project: string, shut: boolean): Layout =>
    small(project)
      ? { ...l, opened: shut ? l.opened.filter((p) => p !== project) : [...l.opened, project] }
      : { ...l, collapsed: shut ? [...l.collapsed, project] : l.collapsed.filter((p) => p !== project) };

  const board = useRef<HTMLDivElement>(null);
  const fold = (project: string) => {
    const rowEl = board.current?.querySelector<HTMLElement>(`[data-cells="${project}"]`);
    if (isShut(project)) {
      change((l) => setShut(l, project, false));
      requestAnimationFrame(() => {
        const el = board.current?.querySelector<HTMLElement>(`[data-cells="${project}"]`);
        if (el) motion.collapse(el, true);
      });
    } else if (rowEl) {
      motion.collapse(rowEl, false).finished.then(() => change((l) => setShut(l, project, true)));
    }
  };

  // A stage with no card in any open row shrinks to a strip showing its icon.
  const bare = new Set(STAGE_NAMES.filter((s) => !w.issues.some((i) => i.stage === s && !isShut(i.project))));
  const cols = STAGE_NAMES.map((s) =>
    bare.has(s) ? "var(--tw-floor-strip)" : layout.widths[s] ? `${layout.widths[s]}px` : `minmax(${MIN_COL}px, 1fr)`,
  ).join(" ");

  const moved = JSON.stringify(layout) !== JSON.stringify(empty);

  return (
    <div className={paneOpen ? "tw-floor tw-floor-with-pane" : "tw-floor"}>
      <header className="tw-floor-bar">
        {/* What needs the person is said once, on its own issue: the card's bell, or its key's in a folded lane. */}
        <Heading size="page">temet</Heading>
        {switcher}
        <Button variant="minimal" size="small" icon={<Reset />} text="Reset layout" disabled={!moved} onClick={() => setLayout(keep(empty))} />
      </header>

      {/* A click on a card opens the pane, also when that card is already the selected one. */}
      <div className="tw-floor-board" ref={board} onClick={(e) => (e.target as HTMLElement).closest(".tw-card") && setPaneOpen(true)}>
        <div className="tw-floor-grid tw-floor-stages" style={{ gridTemplateColumns: cols }}>
          {STAGE_NAMES.map((s) => {
            if (bare.has(s)) {
              const Icon = STAGES[s];
              return (
                <div key={s} className="tw-floor-stage tw-floor-stage-bare" data-stage={s}>
                  <Tooltip content={`${s}, no issues`} placement="bottom">
                    <Icon aria-label={s} />
                  </Tooltip>
                </div>
              );
            }
            return (
              <div key={s} className="tw-floor-stage" data-stage={s}>
                <StageTag stage={s} />
                <span
                  className="tw-floor-col-edge"
                  role="separator"
                  aria-orientation="vertical"
                  aria-label={`Resize ${s}`}
                  onPointerDown={(e) => {
                    const w0 = (e.currentTarget.parentElement as HTMLElement).offsetWidth;
                    dragEdge(e, (dx) => setLayout((l) => ({ ...l, widths: { ...l.widths, [s]: Math.max(MIN_COL, Math.round(w0 + dx)) } })), () => setLayout(keep));
                  }}
                />
              </div>
            );
          })}
        </div>

        {projects.map((p) => {
          const shut = isShut(p.id);
          const mine = w.issues.filter((i) => i.project === p.id);
          const h = layout.heights[p.id];
          return (
            <section key={p.id} className="tw-floor-lane" aria-label={p.name}>
              <div className="tw-floor-lane-head">
                <Button variant="minimal" size="small" icon={shut ? <Plus /> : <Minus />} text={p.name} aria-expanded={!shut} onClick={() => fold(p.id)} />
                {shut && (
                  <span className="tw-floor-inline">
                    {mine.map((i) => (
                      <Button
                        key={i.key}
                        variant="minimal"
                        size="small"
                        className={i.needsYou ? "tw-floor-inline-card tw-floor-inline-needs" : "tw-floor-inline-card"}
                        icon={i.needsYou ? <Notifications /> : undefined}
                        aria-label={i.needsYou ? `${i.key} · ${i.stage} · needs you` : undefined}
                        text={`${i.key} · ${i.stage}`}
                        onClick={() => w.select(i.key)}
                      />
                    ))}
                  </span>
                )}
              </div>
              {!shut && (
                <div className="tw-floor-cells-wrap" data-cells={p.id}>
                  <div className="tw-floor-grid tw-floor-cells" style={{ gridTemplateColumns: cols, height: h ? `${h}px` : undefined }}>
                    {STAGE_NAMES.map((s) => (
                      <StageDrop key={s} project={p.id} stage={s} className="tw-floor-cell">
                        {mine.filter((i) => i.stage === s).map((i) => (
                          <IssueCard key={i.key} issueKey={i.key} />
                        ))}
                      </StageDrop>
                    ))}
                  </div>
                  <div
                    className="tw-floor-row-edge"
                    role="separator"
                    aria-orientation="horizontal"
                    aria-label={`Resize ${p.name}`}
                    onPointerDown={(e) => {
                      const h0 = (e.currentTarget.previousElementSibling as HTMLElement).offsetHeight;
                      dragEdge(e, (_dx, dy) => setLayout((l) => ({ ...l, heights: { ...l.heights, [p.id]: Math.max(MIN_ROW, Math.round(h0 + dy)) } })), () => setLayout(keep));
                    }}
                  />
                </div>
              )}
            </section>
          );
        })}
      </div>

      <footer className="tw-floor-machines" aria-label="Machines">
        {machines.map((m) => (
          <div key={m.id} className="tw-floor-machine">
            <span className="tw-floor-machine-name">{m.name}</span>
            <div className="tw-floor-slots">
              {w.agents.filter((a) => a.machine === m.id).map((a) => (
                <AgentToken key={a.id} id={a.id} detail />
              ))}
            </div>
          </div>
        ))}
      </footer>

      {paneOpen && <Pane onClose={() => setPaneOpen(false)} />}
    </div>
  );
}
