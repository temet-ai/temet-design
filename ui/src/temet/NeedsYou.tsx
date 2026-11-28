import { useState, type KeyboardEvent, type ReactNode } from "react";
import { Button, HTMLTable } from "@blueprintjs/core";
import { Minus, Notifications, Plus, WarningSign } from "@blueprintjs/icons";
import { AttentionText } from "./Attention";
import { CutPanel, type CutPanelProps } from "./CutPanel";
import type { UndoCost } from "./DecisionRow";
import { Heading } from "./Heading";
import { TableRow } from "./TableRow";
import { Tag } from "./Tag";

/** An issue with open decisions, as one row of NeedsYou. */
export interface NeedsYouIssue {
  /** The issue's key, such as clacks#212. */
  key: string;
  /** The issue's title. It takes up to two lines, then ends in an ellipsis. */
  title: string;
  /** How costly each of its open decisions is to undo: one entry per decision, so its length is the count. */
  costs: UndoCost[];
  /** The point after which they can no longer be overturned, such as "merge". When every row has the same one, the heading says it once and the rows leave it out. */
  overturnBefore?: string;
}

export interface NeedsYouProps extends Omit<CutPanelProps, "attention" | "here" | "padded" | "children" | "onSelect"> {
  /** The issues with open decisions, in the order given: pass the costliest to undo first. */
  issues: NeedsYouIssue[];
  /** The key of the issue open in the pane, drawn as the selected row. */
  selected?: string;
  /** Called with an issue's key when its row is clicked, or Enter or Space is pressed on it. Open the issue's decisions in IssuePane. */
  onSelect?: (key: string) => void;
  /** How many rows show before "Show N more". Defaults to 5. */
  limit?: number;
  /** Muted text beside the heading in place of the count of decisions and issues. */
  note?: ReactNode;
  /** The heading's level, to fit the page's outline. Defaults to 2. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

const order: UndoCost[] = ["high", "medium", "low"];

/**
 * The agents' open decisions for the person to read, in one attention panel at the top of
 * temet-work's middle column: one row per issue with how many decisions it has and how many are
 * costly to undo. The decisions themselves are read and overturned in the issue's pane, so a busy
 * project with dozens of decisions still takes a few rows here. Rows past `limit` wait behind
 * "Show N more". Nothing waits on the decisions; each can be overturned until its deadline. It
 * renders nothing when no issue has an open decision. A screen has one.
 */
export function NeedsYou({ issues, selected, onSelect, limit = 5, note, headingLevel = 2, ...rest }: NeedsYouProps) {
  const [all, setAll] = useState(false);
  if (!issues.length) return null;

  const count = issues.reduce((n, i) => n + i.costs.length, 0);
  const deadlines = new Set(issues.map((i) => i.overturnBefore));
  const oneDeadline = deadlines.size === 1 ? issues[0].overturnBefore : undefined;
  // The costliest kind of decision on each issue that is costly at all, and how many of it.
  const costly = issues.map((i) => {
    const level = order.find((c) => c !== "low" && i.costs.includes(c));
    return level ? { level, n: i.costs.filter((c) => c === level).length } : null;
  });
  const anyCostly = costly.some(Boolean);
  const shown = all ? issues : issues.slice(0, limit);
  const hidden = issues.length - shown.length;

  const press = (key: string) => (e: KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    onSelect?.(key);
  };

  return (
    <CutPanel {...rest} attention>
      <div className="tm-needs-head">
        <Heading
          level={headingLevel}
          note={
            note ??
            `${count === 1 ? "1 decision" : `${count} decisions`} on ${issues.length === 1 ? "1 issue" : `${issues.length} issues`}${
              oneDeadline ? ` · overturn before ${oneDeadline}` : ""
            }`
          }
        >
          <AttentionText className="tm-needs-title">
            <Notifications />
            Needs you
          </AttentionText>
        </Heading>
      </div>
      <HTMLTable compact interactive={!!onSelect} className="tm-issues tm-needs-issues" aria-label="Issues with decisions to read">
        <colgroup>
          <col className="tm-issue-col-key" />
          <col />
          <col className="tm-needs-col-count" />
          {anyCostly && <col className="tm-needs-col-cost" />}
          {!oneDeadline && <col className="tm-needs-col-deadline" />}
        </colgroup>
        <tbody>
          {shown.map((i, n) => (
            <TableRow
              key={i.key}
              data-row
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
              </td>
              <td className="tm-needs-count">{i.costs.length === 1 ? "1 decision" : `${i.costs.length} decisions`}</td>
              {anyCostly && (
                <td>
                  {costly[n] && (
                    <Tag minimal icon={<WarningSign />}>
                      {costly[n].level.charAt(0).toUpperCase() + costly[n].level.slice(1)} undo cost: {costly[n].n}
                    </Tag>
                  )}
                </td>
              )}
              {!oneDeadline && <td className="tm-issue-quiet">{i.overturnBefore && `before ${i.overturnBefore}`}</td>}
            </TableRow>
          ))}
        </tbody>
      </HTMLTable>
      {issues.length > limit && (
        <div className="tm-needs-more">
          <Button
            size="small"
            variant="minimal"
            icon={all ? <Minus /> : <Plus />}
            text={all ? "Show fewer" : `Show ${hidden} more`}
            aria-expanded={all}
            onClick={() => setAll(!all)}
          />
        </div>
      )}
    </CutPanel>
  );
}
