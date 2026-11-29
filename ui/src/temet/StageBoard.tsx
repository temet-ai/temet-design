import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type DragEvent, type HTMLAttributes, type JSX, type ReactNode } from "react";
import { Button } from "@blueprintjs/core";
import { Minus, Plus } from "@blueprintjs/icons";
import { Tooltip } from "../blueprint-wrapped";
import { arrive, places, travel, type Places } from "../motion/motion";
import { stay, Tick, useStay, useTravel } from "../motion/react";
import { ISSUE_DRAG } from "./drag";
import { CardResize, IssueCard, type IssueCardAgent } from "./IssueCard";
import { STAGE_NAMES, STAGES, type StageName } from "./stages";
import { StageTag } from "./StageTag";

/** One issue on the board. */
export interface BoardIssue {
  /** The issue's key. */
  key: string;
  /** The issue's title. */
  title: string;
  /** Its stage: the column it sits in. */
  stage: StageName;
  /** The agents on it now. */
  agents?: IssueCardAgent[];
  /** How long ago it changed. */
  updated?: string;
  /** How many of its decisions are still open to overturn, said in the card's foot. */
  decisions?: number;
}

/** A row of the board, such as a milestone, with its issues. */
export interface BoardLane {
  /** The lane's id, such as the milestone's name. */
  id: string;
  /** The lane's heading. */
  title: ReactNode;
  /** Muted text after the heading, such as "no group takes it". */
  note?: ReactNode;
  /** Whether the lane starts open. Defaults to true. */
  defaultOpen?: boolean;
  /** Its issues, in order. */
  issues: BoardIssue[];
}

export interface StageBoardProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** The lanes, top to bottom. */
  lanes: BoardLane[];
  /** The columns, in order. Defaults to every stage but done. A stage with no issue in any lane is a narrow column with only its icon. */
  stages?: StageName[];
  /** The key of the issue open in the pane. */
  selected?: string;
  /** Called with a key when a card is clicked, to open it in the pane. */
  onOpen?: (key: string) => void;
  /** Called when a card is dropped on another stage of its own lane. Without it cards cannot be dragged. */
  onMove?: (key: string, stage: StageName) => void;
  /** Called when an agent from GroupList is dropped on a card. */
  onAssign?: (agentId: string, key: string) => void;
  /** The actions menu for a card, such as IssueActions. */
  menu?: (issue: BoardIssue) => JSX.Element;
  /** How many cards a cell shows before "Show N more". Defaults to 4. A card moved into a cell stays in view past it. */
  limit?: number;
  /** Builds the board up when it mounts: the column heads, then each lane with its cards, one lane after another. A number starts it that many ms late, for a board that builds up after the panels above it. */
  buildUp?: boolean | number;
}

/** A card, or a cell's "Show N more" button, as the board shows it. */
type Slot =
  | { kind: "card"; key: string; lane: string; stage: StageName; issue: BoardIssue }
  | { kind: "more"; key: string; lane: string; stage: StageName; hidden: number; all: boolean };
/** A closed lane's count for one stage. */
type Count = { key: string; lane: string; stage: StageName; n: number };

/**
 * temet-work's issues as a board: a column per stage, a lane per milestone (or any grouping), a
 * card per issue. A card is dragged to another stage of its own lane, an agent dragged from a list
 * that offers it is dropped on a card, and every card has the same actions by its menu. A lane opens and closes
 * with plus and minus and shows its count per stage while closed; a cell past `limit` cards shows
 * "Show N more". Stages with no issue anywhere shrink to their icon, so the columns in use keep
 * their width. Each column head names its stage and how many issues it holds across the lanes;
 * the heads stay at the top while the board scrolls.
 *
 * How it moves: a card moved to another stage travels there over the others, from where it was let
 * go when it was dropped, while the cards it leaves and joins make room and a column that gains its
 * first card or loses its last eases to its width (travel). A closing lane's cards, and the cards
 * "Show fewer" hides, close upward before what is below moves up (leave); an opening lane's cards
 * and the cards "Show N more" adds arrive once what is below has moved down. With `buildUp` it
 * builds up lane by lane (arrive).
 */
export function StageBoard({ lanes, stages = STAGE_NAMES.filter((s) => s !== "done"), selected, onOpen, onMove, onAssign, menu, limit = 4, buildUp, className, style, ...rest }: StageBoardProps) {
  const board = useRef<HTMLDivElement>(null);
  const [closed, setClosed] = useState(() => new Set(lanes.filter((l) => l.defaultOpen === false).map((l) => l.id)));
  const [more, setMore] = useState<Set<string>>(new Set());
  // Where each card was drop-grabbed, and where the last one was let go: a dropped card settles from there.
  const grab = useRef<{ dx: number; dy: number; w: number; h: number } | null>(null);
  const dropped = useRef<{ key: string; rect: DOMRect } | null>(null);
  // The card being dragged: in a ref for the drop handlers, which can run before a re-render, and
  // in state for the cells' look.
  const dragRef = useRef<{ key: string; lane: string; stage: StageName } | null>(null);
  const [drag, setDragState] = useState<{ key: string; lane: string; stage: StageName } | null>(null);
  const setDrag = (d: { key: string; lane: string; stage: StageName } | null) => {
    dragRef.current = d;
    setDragState(d);
  };
  const [over, setOver] = useState<string | null>(null);

  const used = new Set(lanes.flatMap((l) => l.issues.map((i) => i.stage)));
  const held = (s: StageName) => lanes.reduce((n, l) => n + l.issues.filter((i) => i.stage === s).length, 0);
  const columns = stages.map((s) => (used.has(s) ? "minmax(var(--tm-board-col-min), 1fr)" : "var(--tm-board-col-empty)")).join(" ");
  const grid: CSSProperties = { ...style, gridTemplateColumns: columns };
  // Cards that changed cell since the last commit lead the movement, and a card moved into a cell
  // stays in view past `limit` until that cell is shown in full or fewer, or its lane closes.
  const cellOf = new Map(lanes.flatMap((l) => l.issues.map((i) => [i.key, `${l.id}\u0000${i.stage}`] as const)));
  const lastCells = useRef<Map<string, string> | null>(null);
  const kept = useRef(new Set<string>());
  const was = lastCells.current;
  const moved = was ? [...cellOf].filter(([k, c]) => was.has(k) && was.get(k) !== c).map(([k]) => k) : [];
  moved.forEach((k) => kept.current.add(k));
  const forget = (lane: string, stage?: StageName) =>
    lanes.find((l) => l.id === lane)?.issues.forEach((i) => (stage == null || i.stage === stage) && kept.current.delete(i.key));

  const slots: Slot[] = [];
  for (const lane of lanes) {
    if (closed.has(lane.id)) continue;
    for (const s of stages) {
      const id = `${lane.id}:${s}`;
      const here = lane.issues.filter((i) => i.stage === s);
      const all = more.has(id);
      const shown = all ? here : here.filter((i, n) => n < limit || kept.current.has(i.key));
      for (const i of shown) slots.push({ kind: "card", key: i.key, lane: lane.id, stage: s, issue: i });
      const hidden = here.length - shown.length;
      if (all ? here.length > limit : hidden > 0) slots.push({ kind: "more", key: `${id}:more`, lane: lane.id, stage: s, hidden, all });
    }
  }
  // Cards and buttons stay while they leave; a closed lane's counts show once its cards have left.
  const staying = useStay(slots, (x) => x.key, stay.leave());
  const counts: Count[] = [];
  for (const lane of lanes) {
    if (!closed.has(lane.id)) continue;
    for (const s of stages) {
      const n = lane.issues.filter((i) => i.stage === s).length;
      if (n && !staying.some((x) => x.item.lane === lane.id && x.item.stage === s)) counts.push({ key: `${lane.id}:${s}:count`, lane: lane.id, stage: s, n });
    }
  }
  const countsStaying = useStay(counts, (c) => c.key, stay.leave());
  // What changes the layout: a card or button added, dropped or changed, a count shown or dropped,
  // a column narrowed or widened. A card that starts leaving, or comes back while it leaves, keeps
  // its room, so nothing travels then.
  const layout = [
    stages.map((s) => (used.has(s) ? s : "-")).join(),
    staying
      .map(({ key, item }) =>
        [key, item.lane, item.stage, item.kind === "card" ? [item.issue.title, item.issue.updated, item.issue.agents?.map((a) => a.id).join("+")].join("/") : `${item.hidden}/${item.all}`].join(":"),
      )
      .join("|"),
    countsStaying.map((c) => `${c.key}:${c.item.n}`).join("|"),
  ].join("\n");
  useTravel(board, layout, {
    // What is leaving closes where it is: travel would take its leave over and open it again.
    select: "[data-key]:not([data-leaving])",
    columns: true,
    lead: moved,
    from: (key) => (dropped.current?.key === key ? dropped.current.rect : undefined),
  });
  useLayoutEffect(() => {
    lastCells.current = cellOf;
    dropped.current = null;
  });
  // A card whose foot closes up after an agent's tag has left: what is below travels up.
  const resize = useMemo(() => {
    let snap: Places | null = null;
    const items = () => [...(board.current?.querySelectorAll("[data-key]:not([data-leaving])") ?? [])];
    return {
      before: () => void (board.current && (snap = places(board.current, items()))),
      after: () => {
        if (board.current && snap) travel(board.current, items(), snap);
        snap = null;
      },
    };
  }, []);
  // The first build: the column heads, then each lane's head and cells together, lane by lane.
  useLayoutEffect(() => {
    const root = board.current;
    if (buildUp == null || buildUp === false || !root) return;
    const heads = [...root.querySelectorAll(":scope > .tm-board-head")];
    const rows = lanes.map((l) => [...root.querySelectorAll(`:scope > [data-lane="${CSS.escape(l.id)}"]`)]);
    arrive([heads, ...rows], { start: typeof buildUp === "number" ? buildUp : 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = (set: Set<string>, id: string) => {
    const next = new Set(set);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  };

  const target = (lane: string, stage: StageName) => ({
    onDragOver: (e: DragEvent) => {
      const drag = dragRef.current;
      if (!drag || drag.lane !== lane || drag.stage === stage || !e.dataTransfer.types.includes(ISSUE_DRAG)) return;
      e.preventDefault();
      setOver(`${lane}:${stage}`);
    },
    onDragLeave: () => setOver((o) => (o === `${lane}:${stage}` ? null : o)),
    onDrop: (e: DragEvent) => {
      const drag = dragRef.current;
      if (!drag || drag.lane !== lane || drag.stage === stage) return;
      e.preventDefault();
      setOver(null);
      setDrag(null);
      const g = grab.current;
      dropped.current = g ? { key: drag.key, rect: new DOMRect(e.clientX - g.dx, e.clientY - g.dy, g.w, g.h) } : null;
      onMove?.(drag.key, stage);
    },
  });

  return (
    <CardResize.Provider value={resize}>
    <div {...rest} ref={board} className={["tm-board", drag && "tm-board-dragging", className].filter(Boolean).join(" ")} style={grid}>
      {stages.map((s) => {
        const Icon = STAGES[s];
        return used.has(s) ? (
          <div key={s} className="tm-board-head">
            <StageTag stage={s} />
            <span className="tm-issue-count"><Tick value={held(s)} chars={String(held(s)).length} /></span>
          </div>
        ) : (
          <div key={s} className="tm-board-head tm-board-head-empty">
            <Tooltip content={`${s}: no issues`} compact placement="bottom">
              <span className="tm-board-icon" aria-label={`${s}: no issues`}>
                <Icon />
              </span>
            </Tooltip>
          </div>
        );
      })}
      {lanes.map((lane) => {
        const open = !closed.has(lane.id);
        // A closed lane's cards are hidden, so its head says what their feet would: the open decisions on them.
        const withDecisions = lane.issues.filter((i) => (i.decisions ?? 0) > 0);
        const decisionCount = withDecisions.reduce((n, i) => n + (i.decisions ?? 0), 0);
        return [
          <div key={`${lane.id}:head`} className="tm-board-lane" data-key={`lane:${lane.id}`} data-lane={lane.id}>
            {/* Kept at the left edge while the board scrolls sideways, so a row never loses its name. */}
            <span className="tm-board-lane-label">
              <Button
                className="tm-disclosure-head"
                variant="minimal"
                size="small"
                icon={open ? <Minus /> : <Plus />}
                aria-expanded={open}
                text={lane.title}
                onClick={() => {
                  if (open) forget(lane.id);
                  setClosed((c) => toggle(c, lane.id));
                }}
              />
              <span className="tm-board-lane-note">
                {lane.issues.length === 1 ? "1 issue" : `${lane.issues.length} issues`}
                {!open && decisionCount > 0 && <> · {decisionCount === 1 ? "1 decision" : `${decisionCount} decisions on ${withDecisions.length === 1 ? "1 issue" : `${withDecisions.length} issues`}`}</>}
                {lane.note != null && <> · {lane.note}</>}
              </span>
            </span>
          </div>,
          ...stages.map((s) => {
            const id = `${lane.id}:${s}`;
            const here = staying.filter((x) => x.item.lane === lane.id && x.item.stage === s);
            const count = countsStaying.find((c) => c.item.lane === lane.id && c.item.stage === s);
            const cls = ["tm-board-cell", !used.has(s) && "tm-board-cell-empty", drag?.lane === lane.id && drag.stage !== s && "tm-board-cell-ready", over === id && "tm-board-cell-over"]
              .filter(Boolean)
              .join(" ");
            return (
              <div key={id} className={cls} data-lane={lane.id} {...target(lane.id, s)}>
                {count && (
                  <span ref={count.ref} data-key={count.key} data-leaving={count.leaving || undefined} className={["tm-board-count", count.leaving && "tm-board-count-leaving"].filter(Boolean).join(" ")}>
                    {count.item.n}
                  </span>
                )}
                {here.map(({ key, item, ref, leaving }) =>
                  item.kind === "card" ? (
                    <IssueCard
                      key={key}
                      ref={ref}
                      data-key={key}
                      data-leaving={leaving || undefined}
                      inert={leaving || undefined}
                      issueKey={item.issue.key}
                      title={item.issue.title}
                      agents={item.issue.agents}
                      updated={item.issue.updated}
                      decisions={item.issue.decisions}
                      selected={key === selected}
                      onOpen={onOpen && (() => onOpen(key))}
                      menu={menu?.(item.issue)}
                      movable={!!onMove}
                      onAgentDrop={onAssign && ((agent) => onAssign(agent, key))}
                      onDragStart={(e) => {
                        const r = e.currentTarget.getBoundingClientRect();
                        grab.current = { dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width, h: r.height };
                        setDrag({ key, lane: lane.id, stage: s });
                      }}
                      onDragEnd={() => {
                        setDrag(null);
                        setOver(null);
                      }}
                    />
                  ) : (
                    <Button
                      key={key}
                      ref={ref as (el: HTMLButtonElement | null) => void}
                      data-key={key}
                      data-leaving={leaving || undefined}
                      inert={leaving || undefined}
                      size="small"
                      variant="minimal"
                      icon={item.all ? <Minus /> : <Plus />}
                      text={item.all ? "Show fewer" : `Show ${item.hidden} more`}
                      aria-expanded={item.all}
                      onClick={() => {
                        forget(lane.id, s);
                        setMore((m) => toggle(m, id));
                      }}
                    />
                  ),
                )}
              </div>
            );
          }),
        ];
      })}
    </div>
    </CardResize.Provider>
  );
}
