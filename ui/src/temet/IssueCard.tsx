import { useState, type DragEvent, type HTMLAttributes, type JSX, type KeyboardEvent } from "react";
import { Button } from "@blueprintjs/core";
import { More, Notifications } from "@blueprintjs/icons";
import { Popover } from "../blueprint-wrapped";
import { AttentionText } from "./Attention";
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
  /** How many of its decisions are open, shown with the Needs-you bell when above 0. */
  decisions?: number;
  /** How long ago it changed, such as "6 min ago". */
  updated?: string;
  /** The agent a person stopped on it, such as author-69: "Stopped by you" in the attention colour, since no agent starts on it until the person starts it again. */
  stopped?: string;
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
}

/**
 * An issue as a card on a StageBoard: its key, its title, the agents on it and how long ago it
 * changed, with the Needs-you bell and count when it has open decisions. A click opens it in the
 * pane; the button at the top right opens its actions menu. A movable card is dragged to another
 * stage, and an agent from the left column is dropped on it to assign it; the menu does both too.
 */
export function IssueCard({
  issueKey, title, agents = [], decisions = 0, stopped, updated, selected, onOpen, menu, movable, onAgentDrop, onDragStart, onDragEnd, className, ...rest
}: IssueCardProps) {
  const [over, setOver] = useState(false);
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
        {decisions > 0 && (
          <AttentionText className="tm-card-needs" aria-label={`${decisions} decisions need you`}>
            <Notifications size={12} />
            {decisions}
          </AttentionText>
        )}
        {menu && (
          <span className="tm-card-menu" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
            <Popover placement="bottom-end" content={menu}>
              <Button variant="minimal" size="small" icon={<More />} aria-label={`Actions for ${issueKey}`} />
            </Popover>
          </span>
        )}
      </div>
      <div className="tm-card-title">{title}</div>
      {(agents.length > 0 || over || updated || stopped) && (
        <div className="tm-card-foot">
          <div className="tm-card-agents">
            {stopped && <AttentionText title={`${stopped} stopped by you`}>Stopped by you</AttentionText>}
            {agents.map((a) => (
              <StatusTag key={a.id} status={a.status}>
                {a.label}
              </StatusTag>
            ))}
            {over && <span className="tm-card-muted">Drop to assign</span>}
          </div>
          {updated && <span className="tm-card-muted tm-card-updated">{updated}</span>}
        </div>
      )}
    </div>
  );
}
