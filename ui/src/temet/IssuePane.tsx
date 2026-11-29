import { useEffect, useId, useLayoutEffect, useRef, useState, type HTMLAttributes, type JSX, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Button, Classes, Tab } from "@blueprintjs/core";
import { Cross, More } from "@blueprintjs/icons";
import { Popover, Tabs, Tooltip } from "../blueprint-wrapped";
import { CheckList, type PlanCheck } from "./CheckList";
import { CutPanel } from "./CutPanel";
import { DecisionRow, type Decision, type DecisionRowProps, type OverturnChoice } from "./DecisionRow";
import { Heading } from "./Heading";
import { ListRow } from "./ListRow";
import { PropertyList, type PropertyItem } from "./PropertyList";
import { ReviewRounds, type ReviewPoint, type ReviewRound } from "./ReviewRounds";
import type { StageName } from "./stages";
import { StageTag } from "./StageTag";
import type { StatusName } from "./status";
import { StatusTag } from "./StatusTag";
import { change } from "../motion/motion";
import { Tick } from "../motion/react";

/** The tabs of an issue's pane. */
export type IssueTab = "plan" | "pull" | "review" | "decisions";

/** How an issue is to be done and shown to be done. */
export interface IssuePlan {
  /** The folder the work happens in, with its machine, such as local:~/work/clacks-2. */
  folder?: string;
  /** How the work is merged. */
  merge?: string;
  /** The checks that show it is done. */
  checks: PlanCheck[];
}

/** An issue's pull request. */
export interface IssuePullRequest {
  /** The pull request's number. */
  number: number;
  /** Its branch. */
  branch: string;
  /** Where its CI stands. */
  ci: StatusName;
  /** Text in place of the CI status word, such as "CI passed in 3 m 12 s". */
  ciText?: string;
  /** Lines added. */
  additions: number;
  /** Lines removed. */
  deletions: number;
  /** Files changed. */
  files: number;
}

/** A decision taken on the issue, with an id to tell it apart, and where its overturn stands when one is under way. */
export interface IssueDecision extends Decision, Pick<DecisionRowProps, "defaultDraft" | "pending" | "error"> {
  /** Unique among the issue's decisions. */
  id: string;
}

export interface IssuePaneProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** The issue's key, such as radar#44. */
  issueKey: string;
  /** The issue's title. */
  title: string;
  /** Where the issue is in its work. */
  stage: StageName;
  /** The review round, shown with the stage as the daemon writes it ("fixing, round 1"). */
  round?: number;
  /** Facts about the issue, such as milestone, agent and round, in a panel above the tabs. */
  facts?: PropertyItem[];
  /** The Plan tab. A tab shows only when its data is given. */
  plan?: IssuePlan;
  /** The Pull request tab. */
  pull?: IssuePullRequest;
  /** The Review tab. An empty list says the issue is not reviewed yet. */
  rounds?: ReviewRound[];
  /** The Decisions tab. */
  decisions?: IssueDecision[];
  /** The open tab, when the app holds that state. */
  tab?: IssueTab;
  /** The tab open at first. Defaults to the first one shown. */
  defaultTab?: IssueTab;
  /** Called with the tab after a click. */
  onTabChange?: (tab: IssueTab) => void;
  /** Called when a decision's overturn is confirmed, with the decision, the row's element and the chosen option and reason. */
  onOverturn?: (decision: IssueDecision, row: HTMLElement, choice: OverturnChoice) => void;
  /** Sends a decision with its context to a session, from a SendButton beside its Overturn. */
  onSendDecision?: (decision: IssueDecision) => void;
  /** Sends a plan check with its context to a session. */
  onSendCheck?: (check: PlanCheck, index: number) => void;
  /** Sends a review point with its context to a session. */
  onSendPoint?: (round: ReviewRound, point: ReviewPoint) => void;
  /** Closes the pane. With it the pane has a close button at the top right, and q closes it unless the focus is in a field. */
  onClose?: () => void;
  /** The issue's actions menu, such as IssueActions, behind a button beside the close button. */
  actions?: JSX.Element;
  /** Marks the facts panel with CutPanel's `here` edge, as the item the person is in. Set it when the pane shows the issue the person opened, and on no other panel. */
  here?: boolean;
  /** More panels under the tabs. */
  children?: ReactNode;
}

const oneDeadline = (ds: IssueDecision[]) => {
  const open = ds.filter((d) => !d.overturned);
  return open.length > 0 && open.every((d) => d.overturnBefore === open[0].overturnBefore) ? open[0].overturnBefore : undefined;
};

/** The rows of a region that arrive one after another: its [data-row] elements, and each other
 *  element on the way to them. */
function rowsOf(el: Element): Element[] {
  const out: Element[] = [];
  for (const c of el.children) {
    if (c.matches("[data-row]") || !c.querySelector("[data-row]")) out.push(c);
    else out.push(...rowsOf(c));
  }
  return out;
}
/**
 * temet-work's right column: the selected issue's title, key and stage, then its plan, pull
 * request, review rounds and decisions as tabs, Plan and Review with their counts (the issue's
 * card counts its decisions), and a deadline all its open decisions share said once over them; with only one of those it
 * shows it with no tab row. For an issue with none of them yet, pass `facts`. With `onClose` it
 * has a close button and closes on q. The head stays put and the rest scrolls under it, in its
 * own area. It goes in AppShell's `side`. Another tab changes the panel in place while the head
 * stays put: the old panel leaves, the new one's rows arrive, and the pane's height eases to the new
 * content's (motion.ts change). A tab's count ticks when it changes (tick); in AppShell the head and
 * panels are the parts that arrive once the pane has slid in.
 */
export function IssuePane({
  issueKey, title, stage, round, facts, plan, pull, rounds, decisions, tab, defaultTab, onTabChange, onOverturn, onSendDecision, onSendCheck, onSendPoint, onClose, actions, here, className, children, ...rest
}: IssuePaneProps) {
  const id = useId();
  const [own, setOwn] = useState(defaultTab);

  useEffect(() => {
    if (!onClose) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "q" || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable='true']")) return;
      onClose();
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [onClose]);
  const tabs = [
    plan && {
      id: "plan" as const,
      title: "Plan",
      count: plan.checks.length,
      most: plan.checks.length,
      panel: (
        <div className="tm-issue-stack">
          {(plan.folder != null || plan.merge != null) && (
            <PropertyList
              items={[
                ...(plan.folder != null ? [{ label: "Folder", value: plan.folder, mono: true }] : []),
                ...(plan.merge != null ? [{ label: "Merge", value: plan.merge }] : []),
              ]}
            />
          )}
          <CheckList checks={plan.checks} onSend={onSendCheck} />
        </div>
      ),
    },
    pull && {
      id: "pull" as const,
      title: "Pull request",
      count: undefined,
      most: 0,
      panel: (
        <PropertyList
          items={[
            { label: "Number", value: `#${pull.number}` },
            { label: "Branch", value: pull.branch, mono: true },
            { label: "CI", value: <StatusTag status={pull.ci}>{pull.ciText}</StatusTag> },
            { label: "Lines", value: `+${pull.additions} −${pull.deletions}` },
            { label: "Files", value: pull.files },
          ]}
        />
      ),
    },
    rounds && { id: "review" as const, title: "Review", count: rounds.length, most: rounds.length, panel: <ReviewRounds rounds={rounds} onSend={onSendPoint} /> },
    decisions && {
      id: "decisions" as const,
      title: "Decisions",
      // The card says how many; the tab does not say it again.
      count: undefined,
      most: 0,
      panel: (
        <div>
          {/* A deadline every open decision shares is said once, over them. */}
          {oneDeadline(decisions) && <div className="tm-decisions-deadline">Overturn before {oneDeadline(decisions)}</div>}
          {decisions.length === 0 && <ListRow data-row title="No decisions yet" />}
          {decisions.map((decision) => {
            const { id: decisionId, ...row } = decision;
            const deadline = oneDeadline(decisions) ? undefined : row.overturnBefore;
            return (
              <DecisionRow
                {...row}
                overturnBefore={deadline}
                key={decisionId}
                onOverturn={onOverturn && ((el, choice) => onOverturn(decision, el, choice))}
                onSend={onSendDecision && (() => onSendDecision(decision))}
              />
            );
          })}
        </div>
      ),
    },
  ].filter((t) => !!t);

  const wanted = tab ?? own;
  const open = tabs.find((t) => t.id === wanted)?.id ?? tabs[0]?.id;
  // The tab list follows a click at once; the panel shown follows it with motion.ts change, so the
  // old panel leaves before the new one is put in.
  const [shownTab, setShownTab] = useState(open);
  const panelEl = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (open === shownTab) return;
    const el = panelEl.current;
    if (!el) return setShownTab(open);
    change(el, () => flushSync(() => setShownTab(open)), () => rowsOf(el), { frame: el.closest<HTMLElement>(".tm-shell-pane") ?? undefined });
  }, [open, shownTab]);
  const shown = tabs.find((t) => t.id === shownTab) ?? tabs.find((t) => t.id === open);

  return (
    <div {...rest} className={["tm-issue-pane", className].filter(Boolean).join(" ")}>
      <div className="tm-issue-head" data-part>
        <div>
          <Heading size="pane">{title}</Heading>
          <div className="tm-issue-facts-line">
            <span className="tm-mono">{issueKey}</span>
            <StageTag stage={stage} round={round} />
          </div>
        </div>
        {(actions || onClose) && (
          <div className="tm-issue-head-buttons">
            {actions && (
              <Popover placement="bottom-end" content={actions}>
                <Button size="small" variant="minimal" icon={<More />} aria-label="Actions" />
              </Popover>
            )}
            {onClose && (
              <Tooltip content="Close (q)" compact placement="left">
                <Button size="small" variant="minimal" icon={<Cross />} aria-label="Close" aria-keyshortcuts="q" onClick={onClose} />
              </Tooltip>
            )}
          </div>
        )}
      </div>
      <div className="tm-issue-scroll tm-issue-stack">
        {facts && (
          <CutPanel padded here={here} data-part>
            <PropertyList items={facts} />
          </CutPanel>
        )}
        {tabs.length === 1 && <div data-part>{tabs[0].panel}</div>}
        {tabs.length > 1 && shown && (
          <div data-part>
            <Tabs
              id={id}
              selectedTabId={open}
              onChange={(next) => {
                setOwn(next as IssueTab);
                onTabChange?.(next as IssueTab);
              }}
            >
              {tabs.map((t) => (
                <Tab key={t.id} id={t.id} title={t.title} tagContent={t.count ? <Tick value={t.count} chars={String(t.most).length} /> : undefined} />
              ))}
            </Tabs>
            {/* The panel Tabs would render, with the ids its tabs point at, kept as one element so it can change in place. */}
            <div ref={panelEl} className={Classes.TAB_PANEL} role="tabpanel" id={`${Classes.TAB_PANEL}_${id}_${shown.id}`} aria-labelledby={`${Classes.TAB}-title_${id}_${shown.id}`}>
              {shown.panel}
            </div>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
