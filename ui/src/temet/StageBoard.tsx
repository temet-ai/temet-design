import { useRef, useState, type CSSProperties, type DragEvent, type HTMLAttributes, type JSX, type ReactNode } from "react";
import { Button } from "@blueprintjs/core";
import { Minus, Plus } from "@blueprintjs/icons";
import { Tooltip } from "../blueprint-wrapped";
import { ISSUE_DRAG } from "./drag";
import { IssueCard, type IssueCardAgent } from "./IssueCard";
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
  /** How many cards a cell shows before "Show N more". Defaults to 4. */
  limit?: number;
}

/**
 * temet-work's issues as a board: a column per stage, a lane per milestone (or any grouping), a
 * card per issue. A card is dragged to another stage of its own lane, an agent from the left column
 * is dropped on a card, and every card has the same actions by its menu. A lane opens and closes
 * with plus and minus and shows its count per stage while closed; a cell past `limit` cards shows
 * "Show N more". Stages with no issue anywhere shrink to their icon, so the columns in use keep
 * their width. The column heads name the stage only: how many issues each stage holds is
 * StageCounts' to say, in the left column. The column heads stay at the top while the board scrolls.
 */
export function StageBoard({ lanes, stages = STAGE_NAMES.filter((s) => s !== "done"), selected, onOpen, onMove, onAssign, menu, limit = 4, className, style, ...rest }: StageBoardProps) {
  const [closed, setClosed] = useState(() => new Set(lanes.filter((l) => l.defaultOpen === false).map((l) => l.id)));
  const [more, setMore] = useState<Set<string>>(new Set());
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
  const columns = stages.map((s) => (used.has(s) ? "minmax(var(--tm-board-col-min), 1fr)" : "var(--tm-board-col-empty)")).join(" ");
  const grid: CSSProperties = { ...style, gridTemplateColumns: columns };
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
      onMove?.(drag.key, stage);
    },
  });

  return (
    <div {...rest} className={["tm-board", drag && "tm-board-dragging", className].filter(Boolean).join(" ")} style={grid}>
      {stages.map((s) => {
        const Icon = STAGES[s];
        return used.has(s) ? (
          <div key={s} className="tm-board-head">
            <StageTag stage={s} />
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
          <div key={`${lane.id}:head`} className="tm-board-lane">
            {/* Kept at the left edge while the board scrolls sideways, so a row never loses its name. */}
            <span className="tm-board-lane-label">
              <Button
                className="tm-disclosure-head"
                variant="minimal"
                size="small"
                icon={open ? <Minus /> : <Plus />}
                aria-expanded={open}
                text={lane.title}
                onClick={() => setClosed((c) => toggle(c, lane.id))}
              />
              <span className="tm-board-lane-note">
                {lane.issues.length === 1 ? "1 issue" : `${lane.issues.length} issues`}
                {!open && decisionCount > 0 && <> · {decisionCount === 1 ? "1 decision" : `${decisionCount} decisions on ${withDecisions.length}`}</>}
                {lane.note != null && <> · {lane.note}</>}
              </span>
            </span>
          </div>,
          ...stages.map((s) => {
            const id = `${lane.id}:${s}`;
            const here = lane.issues.filter((i) => i.stage === s);
            const all = more.has(id);
            const shown = open ? (all ? here : here.slice(0, limit)) : [];
            const cls = ["tm-board-cell", !used.has(s) && "tm-board-cell-empty", drag?.lane === lane.id && drag.stage !== s && "tm-board-cell-ready", over === id && "tm-board-cell-over"]
              .filter(Boolean)
              .join(" ");
            return (
              <div key={id} className={cls} {...target(lane.id, s)}>
                {!open && here.length > 0 && <span className="tm-board-count">{here.length}</span>}
                {shown.map((i) => (
                  <IssueCard
                    key={i.key}
                    issueKey={i.key}
                    title={i.title}
                    agents={i.agents}
                    updated={i.updated}
                    decisions={i.decisions}
                    selected={i.key === selected}
                    onOpen={onOpen && (() => onOpen(i.key))}
                    menu={menu?.(i)}
                    movable={!!onMove}
                    onAgentDrop={onAssign && ((agent) => onAssign(agent, i.key))}
                    onDragStart={() => setDrag({ key: i.key, lane: lane.id, stage: s })}
                    onDragEnd={() => {
                      setDrag(null);
                      setOver(null);
                    }}
                  />
                ))}
                {open && here.length > limit && (
                  <Button
                    size="small"
                    variant="minimal"
                    icon={all ? <Minus /> : <Plus />}
                    text={all ? "Show fewer" : `Show ${here.length - limit} more`}
                    aria-expanded={all}
                    onClick={() => setMore((m) => toggle(m, id))}
                  />
                )}
              </div>
            );
          }),
        ];
      })}
    </div>
  );
}
