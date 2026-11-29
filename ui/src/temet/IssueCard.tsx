import { createContext, useContext, useLayoutEffect, useRef, useState, type DragEvent, type HTMLAttributes, type JSX, type KeyboardEvent, type Ref } from "react";
import { Button } from "@blueprintjs/core";
import { More } from "@blueprintjs/icons";
import { Popover } from "../blueprint-wrapped";
import { stay, Tick, useStay, type StayMotion } from "../motion/react";
import { AGENT_DRAG, ISSUE_DRAG } from "./drag";
import type { StatusName } from "./status";
import { StatusTag } from "./StatusTag";

/** An agent on the card. */
export interface IssueCardAgent {
  /** The agent's id. */
  id: string;
  /** The agent as the card names it, such as author-71. */
  label: string;
  /** The agent's state, as a StatusTag. */
  status: StatusName;
}

export interface IssueCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** The issue's key, such as clacks#212. */
  issueKey: string;
  /** The issue's title. It takes up to three lines, then ends in an ellipsis. */
  title: string;
  /** The agents on the issue now. */
  agents?: IssueCardAgent[];
  /** How long ago it changed, such as "6 min ago". */
  updated?: string;
  /** How many decisions the agents took on it that are still open to overturn: plain text in the foot ("11 decisions"), read in the issue's pane. */
  decisions?: number;
  /** Draws the card as the one open in the pane: the selected wash with a line above and below. */
  selected?: boolean;
  /** Called on a click, or Enter or Space, to open the issue in the pane. */
  onOpen?: () => void;
  /** The actions menu, such as IssueActions, behind a button at the top right. */
  menu?: JSX.Element;
  /** Lets the card be dragged to another stage; the drag carries the key as ISSUE_DRAG. */
  movable?: boolean;
  /** Called with an agent's id when an agent from GroupList (an AGENT_DRAG) is dropped on the card. */
  onAgentDrop?: (agentId: string) => void;
  /** The card's outer element, for a board that moves its cards. */
  ref?: Ref<HTMLDivElement>;
}

/** How a card tells the board around it that it is about to change height and has changed, so the
 *  cards below travel instead of jumping: StageBoard provides it. Not exported from the package. */
export const CardResize = createContext<{ before: () => void; after: () => void } | null>(null);

/**
 * An issue as a card on a StageBoard: its key, its title and how long ago it changed. A click
 * opens it in the pane; the button at the top right opens its actions menu. A movable card is
 * dragged to another stage, and an agent from the left column is dropped on it to assign it; the
 * menu does both too. With `decisions`, its foot says how many decisions the agents took on it
 * are still open, in the same quiet text as its age; they are read and overturned in its pane.
 * What its agents are doing and the stage counts have their one place elsewhere (GroupList,
 * StageCounts), so the card repeats neither. `agents` is for a board shown without the left column.
 *
 * An agent added to `agents` draws its tag into the foot from its left edge, and one taken off
 * leaves back to its left edge before the foot closes up (join).
 */
export function IssueCard({
  issueKey, title, agents = [], updated, decisions = 0, selected, onOpen, menu, movable, onAgentDrop, onDragStart, onDragEnd, className, ...rest
}: IssueCardProps) {
  const [over, setOver] = useState(false);
  const resize = useContext(CardResize);
  const board = useRef(resize);
  board.current = resize;
  const join = useRef<StayMotion>(null);
  if (!join.current) {
    const j = stay.join();
    // The card may shrink once a tag has left: the board measures first, so what is below travels up.
    join.current = { arrive: j.arrive, leave: (el, drop) => j.leave(el, () => (board.current?.before(), drop())) };
  }
  const tags = useStay(agents, (a) => a.id, join.current);
  const tagSig = tags.map((t) => t.key).join();
  const firstTags = useRef(true);
  useLayoutEffect(() => {
    if (firstTags.current) firstTags.current = false;
    else resize?.after();
  }, [tagSig, resize]);
  const [dragging, setDragging] = useState(false);
  const carriesAgent = (e: DragEvent) => !!onAgentDrop && e.dataTransfer.types.includes(AGENT_DRAG);
  const press = (e: KeyboardEvent) => {
    if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    onOpen?.();
  };
  const cls = ["tm-card", selected && "tm-card-selected", over && "tm-card-target", dragging && "tm-card-dragging", className].filter(Boolean).join(" ");
  return (
    <div
      {...rest}
      className={cls}
      data-row
      role={onOpen ? "button" : undefined}
      tabIndex={onOpen ? 0 : undefined}
      aria-pressed={onOpen ? !!selected : undefined}
      aria-label={`${issueKey}: ${title}`}
      draggable={movable || undefined}
      onClick={onOpen}
      onKeyDown={press}
      onDragStart={(e) => {
        if (!movable) return;
        e.dataTransfer.setData(ISSUE_DRAG, issueKey);
        e.dataTransfer.effectAllowed = "move";
        setDragging(true);
        onDragStart?.(e);
      }}
      onDragEnd={(e) => {
        setDragging(false);
        onDragEnd?.(e);
      }}
      onDragOver={(e) => {
        if (!carriesAgent(e)) return;
        e.preventDefault();
        e.stopPropagation();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        if (!carriesAgent(e)) return;
        e.preventDefault();
        e.stopPropagation();
        setOver(false);
        onAgentDrop!(e.dataTransfer.getData(AGENT_DRAG));
      }}
    >
      <div className="tm-card-head">
        <span className="tm-mono">{issueKey}</span>
        {menu && (
          <span className="tm-card-menu tm-reveal" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
            <Popover placement="bottom-end" content={menu}>
              <Button variant="minimal" size="small" icon={<More />} aria-label={`Actions for ${issueKey}`} />
            </Popover>
          </span>
        )}
      </div>
      <div className="tm-card-title">{title}</div>
      {(tags.length > 0 || over || updated || decisions > 0) && (
        <div className="tm-card-foot">
          <div className="tm-card-agents">
            {tags.map(({ key, item, ref }) => (
              <StatusTag key={key} ref={ref} status={item.status}>
                {item.label}
              </StatusTag>
            ))}
            {over ? (
              <span className="tm-card-muted">Drop to assign</span>
            ) : (
              decisions > 0 && (
                <span className="tm-card-muted">
                  <Tick value={decisions} chars={Math.max(2, String(decisions).length)} /> {decisions === 1 ? "decision" : "decisions"}
                </span>
              )
            )}
          </div>
          {updated && <span className="tm-card-muted tm-card-updated">{updated}</span>}
        </div>
      )}
    </div>
  );
}
