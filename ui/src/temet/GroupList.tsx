import type { HTMLAttributes, ReactNode } from "react";
import { Button, Callout } from "@blueprintjs/core";
import { Stop } from "@blueprintjs/icons";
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
  /** The agent's state, shown as a StatusTag. */
  status: StatusName;
  /** Stops the agent (`temet-work stop AGENT`): a Stop button at the end of its row. It asks nothing first, since Start again on its issue undoes it. */
  onStop?: () => void;
  /** Set while the stop is sent: the Stop button is busy. */
  stopping?: boolean;
  /** Why the last stop failed, such as the daemon's reply, shown under the row with Stop left to send again. */
  stopError?: ReactNode;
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
}

/**
 * Agent groups in a side column: each group's name and milestone over one row per agent with its
 * role, where it runs and its status. An agent the person can stop takes two lines: its name,
 * status and Stop, then where it works. A group with no agents says so.
 */
export function GroupList({ title = "Groups", level = 2, groups, draggableAgents, ...rest }: GroupListProps) {
  const Name = `h${level + 1}` as "h3";
  return (
    <section {...rest}>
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
                  <StatusTag status={agent.status} />
                  {agent.onStop && (
                    <Tooltip content={`Stop ${typeof agent.role === "string" ? agent.role : "the agent"}`} compact placement="right">
                      <Button
                        size="small"
                        variant="minimal"
                        icon={<Stop />}
                        aria-label={`Stop ${typeof agent.role === "string" ? agent.role : "the agent"}`}
                        loading={agent.stopping}
                        onClick={agent.onStop}
                      />
                    </Tooltip>
                  )}
                </>
              }
            />,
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
