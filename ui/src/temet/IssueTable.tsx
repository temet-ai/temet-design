import { useLayoutEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent } from "react";
import { HTMLTable, SectionCard } from "@blueprintjs/core";
import { Tick, useTravel } from "../motion/react";
import { STAGE_NAMES, type StageName } from "./stages";
import { StageTag } from "./StageTag";
import { TableRow } from "./TableRow";

/** One issue as a row of the table. */
export interface IssueSummary {
  /** The issue's key, such as radar#44. */
  key: string;
  /** The issue's title. It takes up to two lines, then ends in an ellipsis. */
  title: string;
  /** Where the issue is in its work. */
  stage: StageName;
  /** The agent group working on it, used by groupBy="group". */
  group?: string;
  /** Its milestone, shown in the Milestone column when `showMilestone` is set. */
  milestone?: string;
  /** The agent holding it: role and runtime. Shows None when left out. */
  agent?: string;
  /** How long ago it changed, such as "4 min ago". */
  updated: string;
  /** How many decisions the agents took on it are still open to overturn, said under its title ("11 decisions"). */
  decisions?: number;
}

export interface IssueTableProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  /** The issues, in order. */
  issues: IssueSummary[];
  /** Puts the issues under a row per stage or per agent group. Stages run from the furthest along to the first (done, verifying, deploying and on to new), so the issues closest to shipping come first, and the Stage column is left out. To group by milestone, give each MilestonePanel its own table. */
  groupBy?: "stage" | "group";
  /** The key of the selected issue. */
  selected?: string;
  /** Called with an issue's key when its row is clicked, or Enter or Space is pressed on it. Without it rows cannot be selected. */
  onSelect?: (key: string) => void;
  /** Whether the Agent column shows. Left out, it shows unless the title would lose its room even without the Updated column. Set it false when no agent is running, so a column of None takes no room. */
  showAgent?: boolean;
  /** Shows a Milestone column after the title, for tables that are not grouped by milestone. */
  showMilestone?: boolean;
}

/**
 * temet-work's issues as a table of key, title, stage, agent and last change. Every table takes the
 * theme's column widths, so columns line up from panel to panel. A narrow table leaves out the
 * Updated column, and a narrower one the Agent column too. With no issues it draws no table and no
 * head row, only "No issues".
 *
 * When the grouping or the order changes, each row moves from where it was to its place under its
 * new group, and the new group rows arrive once the others have made room (travel).
 */
export function IssueTable({ issues, groupBy, selected, onSelect, showAgent, showMilestone, className, ...rest }: IssueTableProps) {
  const self = useRef<HTMLDivElement>(null);
  // Which of the two optional columns there is room for: both, Agent alone, or neither.
  const [room, setRoom] = useState<"both" | "agent" | "neither">("both");
  const showStage = groupBy !== "stage";

  useLayoutEffect(() => {
    const el = self.current;
    if (!el) return;
    const measure = () => {
      const style = getComputedStyle(el);
      const px = (name: string) => parseFloat(style.getPropertyValue(`--tm-issue-col-${name}`)) || 0;
      const fixed = px("key") + (showStage ? px("stage") : 0) + (showMilestone ? px("milestone") : 0) + px("agent");
      setRoom(
        el.clientWidth >= fixed + px("updated") + px("title-min") ? "both" : el.clientWidth >= fixed + px("title-narrow") ? "agent" : "neither",
      );
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, [showStage, showMilestone]);

  const agent = showAgent ?? room !== "neither";
  // Without the Agent column by request, Updated has its room.
  const updated = showAgent === false || room === "both";
  const columns = 2 + Number(showStage) + Number(!!showMilestone) + Number(agent) + Number(updated);

  const groups: { id: string; stage?: StageName; issues: IssueSummary[] }[] =
    groupBy === "stage"
      ? [...STAGE_NAMES].reverse().map((s) => ({ id: s, stage: s, issues: issues.filter((i) => i.stage === s) })).filter((g) => g.issues.length)
      : groupBy === "group"
        ? [...new Set(issues.map((i) => i.group ?? "No group"))].map((g) => ({ id: g, issues: issues.filter((i) => (i.group ?? "No group") === g) }))
        : [{ id: "all", issues }];

  useTravel(self, `${columns}\n${groups.map((g) => `${g.id}:${g.issues.map((i) => i.key).join(",")}`).join("|")}`, { select: "tr[data-key]" });

  const press = (key: string) => (e: KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    onSelect?.(key);
  };

  // Not a table when empty: Blueprint rules off a table's first row, which would double the edge above it.
  if (!issues.length)
    return (
      <div {...rest} ref={self} className={className}>
        <SectionCard padded={false} className="tm-issue-quiet">
          No issues
        </SectionCard>
      </div>
    );

  return (
    <div {...rest} ref={self} className={className}>
      <HTMLTable compact interactive={!!onSelect} className="tm-issues">
        <colgroup>
          <col className="tm-issue-col-key" />
          <col />
          {showStage && <col className="tm-issue-col-stage" />}
          {showMilestone && <col className="tm-issue-col-milestone" />}
          {agent && <col className="tm-issue-col-agent" />}
          {updated && <col className="tm-issue-col-updated" />}
        </colgroup>
        <thead>
          <tr>
            <th>Key</th>
            <th>Title</th>
            {showStage && <th>Stage</th>}
            {showMilestone && <th>Milestone</th>}
            {agent && <th>Agent</th>}
            {updated && <th>Updated</th>}
          </tr>
        </thead>
        {groups.map((g) => (
          <tbody key={g.id}>
            {groupBy && (
              <tr data-key={`group:${groupBy}:${g.id}`}>
                <th colSpan={columns} scope="colgroup">
                  <span className="tm-issue-group">
                    {g.stage ? <StageTag stage={g.stage} /> : g.id}
                    {/* A stage's count is StageCounts' to say; a group's is said only here. */}
                    {!g.stage && <span className="tm-issue-count">{g.issues.length === 1 ? "1 issue" : `${g.issues.length} issues`}</span>}
                  </span>
                </th>
              </tr>
            )}
            {g.issues.map((i) => (
              <TableRow
                key={i.key}
                data-key={i.key}
                selected={onSelect || selected ? i.key === selected : undefined}
                tabIndex={onSelect ? 0 : undefined}
                onClick={onSelect && (() => onSelect(i.key))}
                onKeyDown={onSelect && press(i.key)}
              >
                <td className="tm-mono tm-issue-key" title={i.key}>
                  {i.key}
                </td>
                <td title={i.title}>
                  <div className="tm-issue-title">{i.title}</div>
                  {!!i.decisions && (
                    <div className="tm-issue-decisions">
                      <Tick value={i.decisions} chars={Math.max(2, String(i.decisions).length)} /> {i.decisions === 1 ? "decision" : "decisions"}
                    </div>
                  )}
                </td>
                {showStage && (
                  <td>
                    <StageTag stage={i.stage} />
                  </td>
                )}
                {showMilestone && <td>{i.milestone}</td>}
                {agent && <td className="tm-issue-quiet">{i.agent ?? "None"}</td>}
                {updated && <td className="tm-issue-quiet">{i.updated}</td>}
              </TableRow>
            ))}
          </tbody>
        ))}
      </HTMLTable>
    </div>
  );
}
