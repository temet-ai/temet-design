import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Button, Callout } from "@blueprintjs/core";
import { Play, Stop } from "@blueprintjs/icons";
import { AttentionText } from "./Attention";
import { Tooltip } from "../blueprint-wrapped";
import { change } from "../motion/motion";
import { stay, useStay, useStayOne, useTravel } from "../motion/react";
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

/** One agent's row, and the note under it when its stop failed. A row whose agent is stopped, or
 *  stops being stopped, keeps its place and changes its insides (motion.ts change). */
function AgentRow({ agent, draggable, usual, onStartPressed }: { agent: GroupListAgent; draggable?: boolean; usual: StatusName; onStartPressed?: () => void }) {
  const row = useRef<HTMLDivElement>(null);
  const [stopped, setStopped] = useState(!!agent.stopped);
  const swap = !!agent.stopped !== stopped;
  // Until the change puts the new state in, the row keeps the agent as it was.
  const kept = useRef(agent);
  if (!swap) kept.current = agent;
  const a = kept.current;
  useLayoutEffect(() => {
    if (!swap) return;
    const el = row.current;
    const next = !!agent.stopped;
    if (!el) return setStopped(next);
    change(el, () => flushSync(() => setStopped(next)), () => [...el.children], { frame: el });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swap]);
  // Stop turns into Start again on the same row, so once the row shows the stop the focus goes there.
  const pressed = useRef(false);
  useEffect(() => {
    if (!pressed.current || agent.stopping) return;
    if (stopped) row.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
    if (stopped || agent.stopError != null) pressed.current = false;
  }, [stopped, agent.stopping, agent.stopError]);
  // A busy button is disabled, which drops the focus; the row holds it until the button is back.
  const holdFocus = () =>
    requestAnimationFrame(() => {
      const el = row.current;
      if (el && !el.contains(document.activeElement)) el.focus({ preventScroll: true });
    });
  const note = useStayOne(a.stopError ?? null, stay.collapse());
  const name = typeof a.role === "string" ? a.role : "the agent";
  return (
    <>
      {a.stopped ? (
        <ListRow
          ref={row}
          data-agent={a.id}
          tabIndex={-1}
          strong
          title={a.role}
          meta={
            <>
              {a.where != null && <span title={a.detail ?? a.where}>{a.where}</span>}
              <AttentionText className="tm-groups-stopped">
                <Stop size={12} />
                Stopped by you
              </AttentionText>
            </>
          }
          end={
            a.onStartAgain && (
              <Button
                size="small"
                variant="outlined"
                icon={<Play />}
                text="Start again"
                loading={a.starting}
                onClick={() => {
                  onStartPressed?.();
                  a.onStartAgain?.();
                  holdFocus();
                }}
              />
            )
          }
        />
      ) : (
        <ListRow
          ref={row}
          className={draggable ? "tm-groups-drag" : undefined}
          tabIndex={-1}
          draggable={draggable || undefined}
          onDragStart={
            draggable
              ? (e) => {
                  e.dataTransfer.setData(AGENT_DRAG, a.id);
                  e.dataTransfer.effectAllowed = "link";
                }
              : undefined
          }
          // A row with Stop takes two lines, so where the agent works stays whole under its name.
          compact={!a.onStop}
          strong
          title={a.role}
          meta={a.where != null && <span title={a.detail ?? a.where}>{a.where}</span>}
          end={
            <>
              {a.status !== usual && <StatusTag status={a.status} />}
              {a.onStop && (
                // Shown on the row's hover or focus; kept in place so the row does not move when it shows.
                <span className={["tm-reveal", (a.stopping || a.stopError != null) && "tm-reveal-shown"].filter(Boolean).join(" ")}>
                  <Tooltip content={`Stop ${name}`} compact placement="right">
                    <Button size="small" variant="minimal" icon={<Stop />} aria-label={`Stop ${name}`}
                      loading={a.stopping}
                      onClick={() => {
                        pressed.current = true;
                        a.onStop?.();
                        holdFocus();
                      }}
                    />
                  </Tooltip>
                </span>
              )}
            </>
          }
        />
      )}
      {note && (
        <div ref={note.ref} className="tm-groups-error">
          <Callout intent="danger" compact title="Not stopped">
            {note.item}
          </Callout>
        </div>
      )}
    </>
  );
}

/** One group: its name, then its agents. An agent added opens in and one taken away collapses; one
 *  that changes place travels there. */
function Group({ group, level, draggable, usual }: { group: GroupListGroup; level: number; draggable?: boolean; usual: StatusName }) {
  const Name = `h${level + 1}` as "h3";
  const rows = useStay(group.agents, (a) => a.id, stay.collapse());
  const box = useRef<HTMLDivElement>(null);
  // Rows added in this render open in by themselves, so travel leaves them out.
  const keys = rows.map((r) => r.key).join();
  const known = useRef(new Set(rows.map((r) => r.key)));
  const added = new Set(rows.filter((r) => !known.current.has(r.key)).map((r) => r.key));
  useLayoutEffect(() => {
    known.current = new Set(rows.map((r) => r.key));
  });
  useTravel(box, keys, { select: ":scope > [data-key]:not([data-added])" });
  // Start again replaces the stopped row with the new agent's, so once that row is in, the focus
  // goes to it: to its Stop, or to the row when it has none.
  const restart = useRef<Set<string> | null>(null);
  useEffect(() => {
    const before = restart.current;
    if (!before) return;
    const fresh = rows.find((r) => !r.leaving && !before.has(r.key) && !r.item.stopped);
    if (!fresh) return;
    restart.current = null;
    const el = box.current?.querySelector<HTMLElement>(`:scope > [data-key="${CSS.escape(fresh.key)}"] [tabindex="-1"]`);
    (el?.querySelector<HTMLElement>("button") ?? el)?.focus({ preventScroll: true });
  });
  return (
    <div className="tm-groups-group" ref={box}>
      <Name className="tm-groups-head">
        <span className="tm-groups-name">{group.name}</span>
        {group.note != null && <small className="tm-groups-note">{group.note}</small>}
      </Name>
      {rows.length === 0 && <ListRow className="tm-groups-empty" compact title="" meta={group.empty ?? "No agents"} />}
      {rows.map(({ key, item, leaving, ref }) => (
        <div key={key} ref={ref} data-key={key} data-added={added.has(key) || undefined} inert={leaving || undefined}>
          <AgentRow agent={item} draggable={draggable} usual={usual} onStartPressed={() => (restart.current = new Set(rows.map((r) => r.key)))} />
        </div>
      ))}
    </div>
  );
}

/**
 * Agent groups in a panel, never in the left column, whose groups and agents SideNav draws: each group's name and milestone over one row per agent with its
 * role and where it runs. Only an agent in a state other than `usual` (running) shows its status,
 * so the rows do not all say the same word. An agent the person can stop takes two lines, its name
 * then where it works, and its Stop shows while the pointer is on the row or the focus is in it.
 * An agent the person stopped stays in the list, saying so, with Start again. This list is the
 * screen's one place for its agents and what they work on. A group with no agents says so.
 * An agent that stops keeps its row, which changes its insides to the stopped state (motion.ts
 * change); an agent added opens in and one taken away collapses (collapse), one that changes place
 * travels there (travel), and the note under a row whose stop failed opens and closes (collapse).
 */
export function GroupList({ title = "Groups", level = 2, groups, draggableAgents, usual = "running", ...rest }: GroupListProps) {
  return (
    <section {...rest}>
      <Heading className="tm-list-title" level={level}>
        {title}
      </Heading>
      {groups.map((group) => (
        <Group key={group.id} group={group} level={level} draggable={draggableAgents} usual={usual} />
      ))}
    </section>
  );
}
