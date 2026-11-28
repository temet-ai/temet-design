import { useId, useState, type HTMLAttributes, type ReactNode } from "react";
import { Tab } from "@blueprintjs/core";
import { Tabs } from "../blueprint-wrapped";
import { CheckList, type PlanCheck } from "./CheckList";
import { CutPanel } from "./CutPanel";
import { DecisionRow, type Decision, type OverturnChoice } from "./DecisionRow";
import { Heading } from "./Heading";
import { ListRow } from "./ListRow";
import { PropertyList, type PropertyItem } from "./PropertyList";
import { ReviewRounds, type ReviewRound } from "./ReviewRounds";
import type { StageName } from "./stages";
import { StageTag } from "./StageTag";
import type { StatusName } from "./status";
import { StatusTag } from "./StatusTag";

/** The tabs of an issue's pane. */
export type IssueTab = "plan" | "pull" | "review" | "decisions";

/** How an issue is to be done and shown to be done. */
export interface IssuePlan {
  /** The folder the work happens in, with its machine, such as omit:~/work/radar-2. */
  folder: string;
  /** How the work is merged. */
  merge: string;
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

/** A decision taken on the issue, with an id to tell it apart. */
export interface IssueDecision extends Decision {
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
  /** More panels under the tabs. */
  children?: ReactNode;
}

/**
 * temet-work's right column: the selected issue's title, key and stage, then its plan, pull
 * request, review rounds and decisions as tabs; with only one of those it shows it with no tab
 * row. For an issue with none of them yet, pass `facts`. It goes in AppShell's `side`.
 */
export function IssuePane({
  issueKey, title, stage, facts, plan, pull, rounds, decisions, tab, defaultTab, onTabChange, onOverturn, className, children, ...rest
}: IssuePaneProps) {
  const id = useId();
  const [own, setOwn] = useState(defaultTab);
  const tabs = [
    plan && {
      id: "plan" as const,
      title: "Plan",
      panel: (
        <div className="tm-issue-stack">
          <PropertyList items={[{ label: "Folder", value: plan.folder, mono: true }, { label: "Merge", value: plan.merge }]} />
          <CheckList checks={plan.checks} />
        </div>
      ),
    },
    pull && {
      id: "pull" as const,
      title: "Pull request",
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
    rounds && { id: "review" as const, title: "Review", panel: <ReviewRounds rounds={rounds} /> },
    decisions && {
      id: "decisions" as const,
      title: "Decisions",
      panel: (
        <div>
          {decisions.length === 0 && <ListRow data-row title="No decisions yet" />}
          {decisions.map((decision) => {
            const { id: decisionId, ...row } = decision;
            return <DecisionRow {...row} key={decisionId} onOverturn={onOverturn && ((el, choice) => onOverturn(decision, el, choice))} />;
          })}
        </div>
      ),
    },
  ].filter((t) => !!t);

  const wanted = tab ?? own;
  const open = tabs.find((t) => t.id === wanted)?.id ?? tabs[0]?.id;

  return (
    <div {...rest} className={["tm-issue-stack", className].filter(Boolean).join(" ")}>
      <div>
        <Heading size="pane">{title}</Heading>
        <div className="tm-issue-facts-line">
          <span className="tm-mono">{issueKey}</span>
          <StageTag stage={stage} />
        </div>
      </div>
      {facts && (
        <CutPanel padded>
          <PropertyList items={facts} />
        </CutPanel>
      )}
      {tabs.length === 1 && tabs[0].panel}
      {tabs.length > 1 && (
        <Tabs
          id={id}
          selectedTabId={open}
          renderActiveTabPanelOnly
          onChange={(next) => {
            setOwn(next as IssueTab);
            onTabChange?.(next as IssueTab);
          }}
        >
          {tabs.map((t) => (
            <Tab key={t.id} id={t.id} title={t.title} panel={t.panel} />
          ))}
        </Tabs>
      )}
      {children}
    </div>
  );
}
