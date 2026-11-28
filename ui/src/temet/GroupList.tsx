import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import { Button, Callout } from "@blueprintjs/core";
import { Play, Stop } from "@blueprintjs/icons";
import { AttentionText } from "./Attention";
import { Tooltip } from "../blueprint-wrapped";
import { AGENT_DRAG } from "./drag";
import { Heading } from "./Heading";
import { ListRow } from "./ListRow";
import { StatusTag } from "./StatusTag";
import type { StatusName } from "./status";

export interface GroupListAgent {
  /** A stable id for the agent. */
  id: string;
  /** The agent's role in its group, such as author or reviewer. */
  role: ReactNode;
  /** Where it runs, such as "omit · opus". It stays on the role's line and is cut with an ellipsis when it does not fit; hover shows `detail`. */
  where?: string;
  /** The full text shown on hover over `where`, such as "Claude · omit · opus". Defaults to `where`. */
  detail?: string;
  /** The agent's state, shown as a StatusTag unless it is the list's `usual` state. */
  status: StatusName;
  /** Stops the agent (`temet-work stop AGENT`): a Stop button at the end of its row, shown while the pointer is on the row or the focus is in it. It asks nothing first, since Start again on its issue undoes it. */
  onStop?: () => void;
  /** Set while the stop is sent: the Stop button is busy. */
  stopping?: boolean;
  /** Why the last stop failed, such as the daemon's reply, shown under the row with Stop left to send again. */
  stopError?: ReactNode;
  /** The person stopped this agent: the row says so under its name, in the attention colour, and holds Start again in place of its status and Stop, since nothing starts on its issue until then. */
  stopped?: boolean;
  /** Lets agents start on its issue again (`temet-work start ISSUE`), from the row of a stopped agent. */
  onStartAgain?: () => void;
  /** Set while Start again is sent: its button is busy. */
  starting?: boolean;
}

export interface GroupListGroup {
  /** A stable id for the group. */
  id: string;
  /** The group's name. */
  name: ReactNode;
  /** Muted text at the right of the name, such as the milestone the group works on. */
  note?: ReactNode;
  /** The group's agents, in order. */
  agents: GroupListAgent[];
  /** The muted line in place of the agent rows when there are none, such as "No agents running · 324 ended". Defaults to "No agents". */
  empty?: ReactNode;
}

export interface GroupListProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** The heading over all the groups. */
  title?: ReactNode;
  /** The heading element's level, to fit the page's outline. Each group's name is one level below it. */
  level?: 1 | 2 | 3 | 4 | 5;
  /** The groups, in order. */
  groups: GroupListGroup[];
  /** Lets each agent row be dragged onto an IssueCard to assign the agent; the drag carries its id as AGENT_DRAG. */
  draggableAgents?: boolean;
  /** The state most agents are in, which their rows leave unsaid: only an agent in another state shows a StatusTag. Defaults to running. */
  usual?: StatusName;
}

/**
 * Agent groups in a side column: each group's name and milestone over one row per agent with its
 * role and where it runs. Only an agent in a state other than `usual` (running) shows its status,
 * so the rows do not all say the same word. An agent the person can stop takes two lines, its name
 * then where it works, and its Stop shows while the pointer is on the row or the focus is in it.
 * An agent the person stopped stays in the list, saying so, with Start again. This list is the
 * screen's one place for its agents and what they work on. A group with no agents says so.
 */
export function GroupList({ title = "Groups", level = 2, groups, draggableAgents, usual = "running", ...rest }: GroupListProps) {
  const Name = `h${level + 1}` as "h3";
  // Stop turns into Start again on the same row, so once the stop is through the focus goes there.
  const root = useRef<HTMLElement>(null);
  const pressed = useRef<string | null>(null);
  useEffect(() => {
    const id = pressed.current;
    const agent = id ? groups.flatMap((g) => g.agents).find((a) => a.id === id) : undefined;
    if (!id || !agent || agent.stopping) return;
    pressed.current = null;
    if (agent.stopped) root.current?.querySelector<HTMLElement>(`[data-agent="${CSS.escape(id)}"] button`)?.focus({ preventScroll: true });
  });
  return (
    <section {...rest} ref={root}>
      <Heading className="tm-list-title" level={level}>
        {title}
      </Heading>
      {groups.map((group) => (
        <div className="tm-groups-group" key={group.id}>
          <Name className="tm-groups-head">
            <span className="tm-groups-name">{group.name}</span>
            {group.note != null && <small className="tm-groups-note">{group.note}</small>}
          </Name>
          {group.agents.length === 0 && <ListRow className="tm-groups-empty" compact title="" meta={group.empty ?? "No agents"} />}
          {group.agents.map((agent) => [
            agent.stopped ? (
              <ListRow
                key={agent.id}
                data-agent={agent.id}
                strong
                title={agent.role}
                meta={
                  <>
                    {agent.where != null && <span title={agent.detail ?? agent.where}>{agent.where}</span>}
                    <AttentionText className="tm-groups-stopped">
                      <Stop size={12} />
                      Stopped by you
                    </AttentionText>
                  </>
                }
                end={agent.onStartAgain && <Button size="small" variant="outlined" icon={<Play />} text="Start again" loading={agent.starting} onClick={agent.onStartAgain} />}
              />
            ) : (
            <ListRow
              key={agent.id}
              className={draggableAgents ? "tm-groups-drag" : undefined}
              draggable={draggableAgents || undefined}
              onDragStart={
                draggableAgents
                  ? (e) => {
                      e.dataTransfer.setData(AGENT_DRAG, agent.id);
                      e.dataTransfer.effectAllowed = "link";
                    }
                  : undefined
              }
              // A row with Stop takes two lines, so where the agent works stays whole under its name.
              compact={!agent.onStop}
              strong
              title={agent.role}
              meta={agent.where != null && <span title={agent.detail ?? agent.where}>{agent.where}</span>}
              end={
                <>
                  {agent.status !== usual && <StatusTag status={agent.status} />}
                  {agent.onStop && (
                    // Shown on the row's hover or focus; kept in place so the row does not move when it shows.
                    <span className={["tm-reveal", (agent.stopping || agent.stopError != null) && "tm-reveal-shown"].filter(Boolean).join(" ")}>
                      <Tooltip content={`Stop ${typeof agent.role === "string" ? agent.role : "the agent"}`} compact placement="right">
                        <Button
                          size="small"
                          variant="minimal"
                          icon={<Stop />}
                          aria-label={`Stop ${typeof agent.role === "string" ? agent.role : "the agent"}`}
                          loading={agent.stopping}
                          onClick={() => {
                            pressed.current = agent.id;
                            agent.onStop?.();
                          }}
                        />
                      </Tooltip>
                    </span>
                  )}
                </>
              }
            />
            ),
            agent.stopError != null && (
              <Callout key={`${agent.id}:error`} className="tm-groups-error" intent="danger" compact title="Not stopped">
                {agent.stopError}
              </Callout>
            ),
          ])}
        </div>
      ))}
    </section>
  );
}
