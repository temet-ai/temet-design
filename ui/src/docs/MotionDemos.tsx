// Live demos of every movement in src/motion/motion.ts and of Blueprint's overlays moved by
// src/theme/motion.css, for the Motion page, and the tables of tokens and movements read from the
// theme and from MOVEMENTS. A demo plays when it scrolls into view, rests in its finished state, and
// plays again, until Pause. Slow motion runs it at a quarter speed: the movements in motion.ts take
// k = 4, and the duration tokens are set four times longer on the demo's stage, so Blueprint's
// transitions slow down with them. Under reduced motion a demo waits for Play. Its stage keeps one
// height, so nothing below it moves.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Button, DialogBody, DialogFooter, DrawerSize, HTMLTable, Menu, MenuItem, OverlayToaster, Spinner } from "@blueprintjs/core";
import { Archive, DocumentOpen, Duplicate, Edit, GitMerge, Minus, Person, Plus, Refresh, TickCircle, Undo } from "@blueprintjs/icons";
import {
  MOVEMENTS,
  arrive,
  buildUp,
  change,
  collapse,
  d,
  edge,
  fill,
  fold,
  grow,
  join,
  pane,
  still,
  stream,
  swap,
  tick,
  unfold,
  wait as unmountAfter,
  type DurationToken,
  type Movement,
  type Step,
} from "../motion/motion";
import { Tick, stay, useStay, useStayOne, useTravel } from "../motion/react";
import { Collapse, Dialog, Drawer, Popover } from "../blueprint-wrapped";
import { AppShell } from "../temet/AppShell";
import { CutPanel } from "../temet/CutPanel";
import { IssueCard, type IssueCardAgent } from "../temet/IssueCard";
import { Meter } from "../temet/Meter";
import { PropertyList, type PropertyItem } from "../temet/PropertyList";
import { StageBoard, type BoardIssue } from "../temet/StageBoard";
import { StatusTag } from "../temet/StatusTag";
import { StageTag } from "../temet/StageTag";
import type { StageName } from "../temet/stages";
import "./docs.css";

type Run = (root: HTMLElement, k: number) => number | Promise<number>;

const DURATIONS: DurationToken[] = ["--tm-d-state", "--tm-d-small", "--tm-d-panel", "--tm-d-stage", "--tm-d-stagger"];

interface DemoProps {
  title: string;
  /** Height of the stage in px; the finished state must fit. */
  height: number;
  /** Puts the stage back to where the movement starts. */
  reset?: (root: HTMLElement) => void;
  /** Plays the movement and returns its length in ms. */
  run: Run;
  /** False when slow motion must not stretch the CSS tokens, because Blueprint waits a fixed time. */
  stretchTokens?: boolean;
  children: ReactNode;
}

/** The time a demo rests in its finished state, from --tm-d-loop. */
const hold = (k: number, times = 1) => d("--tm-d-loop", k) * times;
const pause = (ms: number) => new Promise<number>((r) => window.setTimeout(() => r(ms), ms));

function Demo({ title, height, reset, run, stretchTokens = true, children }: DemoProps) {
  const stage = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(() => still());
  const [slow, setSlow] = useState(false);
  // The speed of the run in progress: the tokens are stretched from the start of a slow run, so a
  // run started at real speed finishes on real-speed tokens.
  const [runK, setRunK] = useState(1);
  const state = useRef({ paused, slow, visible: false, timer: 0, playing: false });
  state.current.paused = paused;
  state.current.slow = slow;
  // The latest run and reset, so a demo that re-renders after its run has returned, such as one
  // whose rows are dropped once they have left, does not restart its loop mid-movement.
  const play = useRef({ run, reset });
  play.current = { run, reset };

  useEffect(() => {
    const el = stage.current!;
    const s = state.current;
    const loop = async () => {
      window.clearTimeout(s.timer);
      if (s.paused || !s.visible || s.playing) return;
      s.playing = true;
      // Cancel the demo's own movements, not CSS animations such as a spinner's turn.
      el.getAnimations({ subtree: true }).forEach((a) => a instanceof CSSAnimation || a instanceof CSSTransition || a.cancel());
      play.current.reset?.(el);
      const k = s.slow ? 4 : 1;
      flushSync(() => setRunK(k));
      const t = await play.current.run(el, k);
      s.playing = false;
      s.timer = window.setTimeout(loop, t + hold(k));
    };
    const seen = new IntersectionObserver(([e]) => {
      s.visible = e.isIntersecting;
      if (s.visible) loop();
      else window.clearTimeout(s.timer);
    });
    seen.observe(el);
    (el as HTMLElement & { replay?: () => void }).replay = loop;
    return () => {
      seen.disconnect();
      window.clearTimeout(s.timer);
    };
  }, []);

  const replay = () => (stage.current as (HTMLElement & { replay?: () => void }) | null)?.replay?.();
  useEffect(() => {
    if (!paused) replay();
    else window.clearTimeout(state.current.timer);
  }, [paused, slow]);

  const stretched = runK > 1 && stretchTokens ? Object.fromEntries(DURATIONS.map((t) => [t, `${d(t, runK)}ms`])) : {};

  return (
    <div className="tm-docs-demo sb-unstyled">
      <div className="tm-docs-demo-head">
        <strong>{title}</strong>
        <div className="tm-docs-demo-controls">
          <Button size="small" variant="minimal" text={paused ? "Play" : "Pause"} onClick={() => setPaused(!paused)} />
          <Button size="small" variant="minimal" active={slow} text="Slow motion" onClick={() => setSlow(!slow)} />
        </div>
      </div>
      <div ref={stage} className="tm-docs-stage" style={{ height, ...stretched } as CSSProperties}>
        {children}
      </div>
    </div>
  );
}

const issues: [string, string, StageName][] = [
  ["radar#44", "Signing in from radar stores a user token that outlives a restart", "in review"],
  ["radar#51", "Slack channel list pages past 1,000 channels", "with arbiter"],
  ["radar#47", "Show unread counts per channel in the side bar", "refining"],
];

/** A panel builds up: its area opens from the top, its border draws along the cut, its rows arrive. */
export function BuildUpDemo() {
  return (
    <Demo title="Build up: a panel arrives" height={116} run={(root, k) => buildUp(root.querySelector<HTMLElement>(".tm-cut")!, { k })}>
      <CutPanel>
        <HTMLTable compact style={{ width: "100%" }}>
          <tbody>
            {issues.map(([key, title, stage]) => (
              <tr key={key}>
                <td>{key}</td>
                <td>{title}</td>
                <td>
                  <StageTag stage={stage} />
                </td>
              </tr>
            ))}
          </tbody>
        </HTMLTable>
      </CutPanel>
    </Demo>
  );
}

/** Rows arrive one after another from the top. */
export function ArriveDemo() {
  return (
    <Demo title="Arrive: rows come in turn" height={100} run={(root, k) => arrive([...root.querySelectorAll(".tm-docs-row")], { k })}>
      {[
        ["refiner", "Claude · opus · omit", "idle"],
        ["author", "Claude · sonnet · omit", "running"],
        ["reviewer", "Codex · gpt-5-codex · deus", "waiting"],
      ].map(([role, where, status]) => (
        <div className="tm-docs-row" key={role}>
          <span>
            <strong>{role}</strong> <span className="bp6-text-muted">{where}</span>
          </span>
          <StatusTag status={status as "idle" | "running" | "waiting"} />
        </div>
      ))}
    </Demo>
  );
}

const review =
  "The token is written to ~/.config in plain text when the keyring is locked. Refuse to store it instead, and say so in the sign-in dialog, so a restart asks again.";

/** A reviewer's comment streams in word by word, into a panel that already holds its height. */
export function StreamDemo() {
  return (
    <Demo
      title="Stream: a review comment arrives as it is written"
      height={84}
      run={(root, k) => stream([...root.querySelectorAll(".tm-docs-word-stream")], { k })}
    >
      <CutPanel>
        <div className="tm-docs-row">
          <strong>Round 2 · reviewer · Codex</strong>
          <StatusTag status="running" />
        </div>
        <p>
          {review.split(" ").map((w, i) => (
            <span className="tm-docs-word-stream" key={i}>
              {w}{" "}
            </span>
          ))}
        </p>
      </CutPanel>
    </Demo>
  );
}

/** A body grows open, its rows arriving, then closes again from the height it has. */
export function GrowDemo() {
  const reset = (root: HTMLElement) => {
    const body = root.querySelector<HTMLElement>(".tm-docs-body")!;
    body.style.height = "0px";
    body.style.overflow = "hidden";
  };
  const run: Run = async (root, k) => {
    const body = root.querySelector<HTMLElement>(".tm-docs-body")!;
    const t = grow(body, true, { k, rows: [...body.children] });
    await pause(t + hold(k));
    return grow(body, false, { k });
  };
  return (
    <Demo title="Grow: a part opens and closes" height={110} reset={reset} run={run}>
      <div className="tm-docs-row">
        <strong>Round 1 · reviewer · Codex</strong>
        <StatusTag status="blocked" />
      </div>
      <div className="tm-docs-body">
        <div className="tm-docs-row">
          <span>The token is written to ~/.config in plain text when the keyring is locked.</span>
          <StatusTag status="resolved" />
        </div>
        <div className="tm-docs-row">
          <span>No test for a revoked token.</span>
          <StatusTag status="resolved" />
        </div>
      </div>
    </Demo>
  );
}

/** A menu shows its first three items, then grows to show them all as the rest arrive, and closes back. */
export function ExpandDemo() {
  const rest = (root: HTMLElement) => {
    const items = root.querySelectorAll<HTMLElement>(".tm-docs-expand li");
    return items[3].offsetTop;
  };
  const reset = (root: HTMLElement) => {
    const box = root.querySelector<HTMLElement>(".tm-docs-expand")!;
    box.style.height = `${rest(root)}px`;
    box.style.overflow = "hidden";
  };
  const run: Run = async (root, k) => {
    const box = root.querySelector<HTMLElement>(".tm-docs-expand")!;
    const extra = [...box.querySelectorAll("li")].slice(3);
    await pause(hold(k, 0.5));
    const t = grow(box, true, { k, rows: extra });
    await pause(t + hold(k));
    return grow(box, false, { k, rest: rest(root) });
  };
  return (
    <Demo title="Expand: a menu goes from three items to all of them" height={230} reset={reset} run={run}>
      <div className="tm-docs-expand" style={{ display: "inline-block" }}>
        <Menu>
          <MenuItem icon={<DocumentOpen />} text="Open" />
          <MenuItem icon={<Duplicate />} text="Copy key" />
          <MenuItem icon={<Edit />} text="Reassign" />
          <MenuItem icon={<Person />} text="Ask the author" />
          <MenuItem icon={<Refresh />} text="Run checks again" />
          <MenuItem icon={<Archive />} text="Archive" />
          <MenuItem icon={<Undo />} text="Overturn decision" />
        </Menu>
      </div>
    </Demo>
  );
}

/** A menu unfolds from its button, its items arriving in turn, then folds away faster. */
export function UnfoldDemo() {
  const reset = (root: HTMLElement) => (root.querySelector<HTMLElement>(".tm-docs-menu")!.style.opacity = "1");
  const run: Run = async (root, k) => {
    const menu = root.querySelector<HTMLElement>(".tm-docs-menu")!;
    const t = unfold(menu, [...menu.querySelectorAll("li")], { k });
    await pause(t + hold(k));
    const a = fold(menu, { k });
    await a.finished;
    menu.style.opacity = "0";
    return 0;
  };
  return (
    <Demo title="Unfold: a menu opens from its control" height={190} reset={reset} run={run}>
      <div className="tm-docs-menu">
        <Menu>
          <MenuItem icon={<DocumentOpen />} text="Open" />
          <MenuItem icon={<Duplicate />} text="Copy key" />
          <MenuItem icon={<Edit />} text="Reassign" />
          <MenuItem icon={<Undo />} text="Overturn decision" />
        </Menu>
      </div>
    </Demo>
  );
}

/** A side pane slides in from its edge and its contents arrive once it is in place, then it slides out. */
export function PaneDemo() {
  const run: Run = async (root, k) => {
    const el = root.querySelector<HTMLElement>(".tm-docs-pane")!;
    const t = pane(el, true, { k, parts: [...el.children] });
    await pause(t + hold(k));
    return pane(el, false, { k });
  };
  return (
    <Demo title="Pane: an issue slides in from the right and out again" height={150} run={run}>
      <div className="tm-docs-pane-frame">
        <div className="tm-docs-pane">
          <strong>radar#44</strong>
          <span>Signing in from radar stores a user token that outlives a restart</span>
          <StatusTag status="inProgress">Round 2</StatusTag>
        </div>
      </div>
    </Demo>
  );
}

/** A notice arrives over the edge from a short way off, then leaves the way it came. */
export function EdgeDemo() {
  const run: Run = async (root, k) => {
    const el = root.querySelector<HTMLElement>(".tm-docs-toast")!;
    const a = edge(el, true, { k });
    await a.finished;
    await pause(hold(k));
    await edge(el, false, { k }).finished;
    return 0;
  };
  return (
    <Demo title="Edge: a notice comes in and goes" height={80} run={run}>
      <div className="tm-docs-toast">
        <GitMerge /> radar#39 merged and deployed
      </div>
    </Demo>
  );
}

/** A row leaves for good and the rows below move up into its place. */
export function CollapseDemo() {
  const run: Run = async (root, k) => {
    const row = root.querySelectorAll<HTMLElement>(".tm-docs-row")[1];
    await collapse(row, false, { k }).finished;
    await pause(hold(k, 0.75));
    await collapse(row, true, { k }).finished;
    row.getAnimations().forEach((a) => a.cancel());
    return 0;
  };
  return (
    <Demo title="Collapse: an overturned decision leaves the list" height={130} run={run}>
      {[
        ["radar#51", "Page the channel list 200 at a time instead of loading all"],
        ["guild#209", "Skip the flaky checkout end-to-end test for this pull request"],
        ["radar#44", "Refuse to store the token when the keyring is locked"],
      ].map(([key, took]) => (
        <div className="tm-docs-row tm-docs-row-ruled" key={key}>
          <span>
            <strong>{key}</strong> {took}
          </span>
        </div>
      ))}
    </Demo>
  );
}

/** An icon changes in its own square, so the words beside it stay where they are. */
export function SwapDemo() {
  const reset = (root: HTMLElement) => {
    root.querySelector<HTMLElement>(".tm-docs-word")!.textContent = "CI running";
    root.querySelectorAll<HTMLElement>(".tm-docs-icon > *").forEach((el) => (el.style.opacity = ""));
  };
  const run: Run = async (root, k) => {
    const [from, to] = root.querySelectorAll<HTMLElement>(".tm-docs-icon > *");
    await pause(hold(k, 0.75));
    root.querySelector<HTMLElement>(".tm-docs-word")!.textContent = "CI passed in 3 m 12 s";
    const t = swap(from, to, { k });
    await pause(t);
    from.style.opacity = "0";
    to.style.opacity = "1";
    return 0;
  };
  return (
    <Demo title="Swap: running becomes passed" height={40} reset={reset} run={run}>
      <div className="tm-docs-swap">
        <span className="tm-docs-icon">
          <Spinner size={16} />
          <TickCircle className="tm-docs-tick" />
        </span>
        <span className="tm-docs-word">CI running</span>
      </div>
    </Demo>
  );
}

/** Two meters change value: each bar fills along its track and each figure rolls to its new value in
 *  a box as wide as its longest value, so the words beside the figures never move. */
export function TickFillDemo() {
  const reset = (root: HTMLElement) => {
    const [a, b] = root.querySelectorAll<HTMLElement>(".tm-docs-count");
    a.textContent = "99";
    b.textContent = "2";
    const [ma, mb] = root.querySelectorAll<HTMLElement>(".bp6-progress-meter");
    ma.style.transition = "none";
    mb.style.transition = "none";
    ma.style.width = "99%";
    mb.style.width = "50%";
  };
  const run: Run = async (root, k) => {
    const [a, b] = root.querySelectorAll<HTMLElement>(".tm-docs-count");
    const [ma, mb] = root.querySelectorAll<HTMLElement>(".bp6-progress-meter");
    await pause(hold(k, 0.5));
    const t1 = Math.max(tick(a, "100", { k }), fill(ma, 1, { k }));
    await pause(hold(k, 0.5));
    const t2 = Math.max(tick(b, "3", { k }), fill(mb, 0.75, { k }));
    return Math.max(t1, t2);
  };
  return (
    <Demo title="Tick and fill: 99 checks become 100, a third build slot fills" height={110} reset={reset} run={run}>
      <div className="tm-docs-meters">
        <Meter
          label="Checks on radar#44"
          value={0.99}
          reading={
            <>
              <span className="tm-docs-count">
                99
              </span>{" "}
              of 100 passed
            </>
          }
        />
        <Meter
          label="omit build slots"
          value={0.5}
          reading={
            <>
              <span className="tm-docs-count">
                2
              </span>{" "}
              of 4 in use
            </>
          }
        />
      </div>
    </Demo>
  );
}

const picked: { key: string; title: string; props: PropertyItem[] }[] = [
  {
    key: "radar#44",
    title: "Signing in from radar stores a user token that outlives a restart",
    props: [
      { label: "Stage", value: <StageTag stage="in review" /> },
      { label: "Round", value: "2 of 3" },
    ],
  },
  {
    key: "radar#51",
    title: "Slack channel list pages past 1,000 channels",
    props: [
      { label: "Stage", value: <StageTag stage="with arbiter" /> },
      { label: "Arbiter", value: "arbiter-3" },
      { label: "Round", value: "3 of 3" },
      { label: "Waiting", value: "38 min" },
    ],
  },
];

/** The pane shows another issue: its old content fades out, the new rows arrive from the top, and the
 *  panel's lower edge eases to the new content's height instead of jumping. */
export function ChangeDemo() {
  const [n, setN] = useState(0);
  const run: Run = async (root, k) => {
    const region = root.querySelector<HTMLElement>(".tm-docs-region")!;
    const frame = root.querySelector<HTMLElement>(".tm-cut")!;
    const rows = () => [...region.children];
    const t = change(region, () => flushSync(() => setN(1)), rows, { k, frame });
    await pause(t + hold(k));
    return change(region, () => flushSync(() => setN(0)), rows, { k, frame });
  };
  const { key, title, props } = picked[n];
  return (
    <Demo title="Change: the issue pane shows another issue and its edge follows" height={190} run={run}>
      <CutPanel padded style={{ width: 440 }}>
        <div className="tm-docs-region">
          <strong>{key}</strong>
          <span>{title}</span>
          <PropertyList items={props} labelWidth="narrow" />
        </div>
      </CutPanel>
    </Demo>
  );
}

const card = (el: Element) => (el.classList.contains("tm-card") ? el.getAttribute("aria-label")!.split(":")[0] : `head:${[...el.parentElement!.children].indexOf(el)}`);
const author = (label: string, status: IssueCardAgent["status"] = "running"): IssueCardAgent => ({ id: label, label, status });
const flow: BoardIssue[] = [
  { key: "clacks#212", title: "Retry the webhook when GitHub answers 502", stage: "refining", agents: [author("refiner-12")] },
  { key: "clacks#215", title: "Group the activity feed by day", stage: "refining", updated: "1 h ago" },
  { key: "clacks#220", title: "Keep the draft when the editor reloads", stage: "ready", updated: "6 min ago" },
  { key: "clacks#218", title: "Show who reviews on the pull request row", stage: "working", agents: [author("author-71")] },
  { key: "clacks#209", title: "Name the failing check in the merge notice", stage: "in review", agents: [author("reviewer-4", "waiting")] },
];
const moved = flow.map((i) => (i.key === "clacks#220" ? { ...i, stage: "working" as const, agents: [author("author-72")] } : i));

/** An issue moves from ready to working: the card goes over the others to its new cell and the card
 *  already there moves down, while the ready column, now empty, narrows and the columns to its right
 *  widen, their cards moving and resizing with them. Then it goes back. */
export function TravelDemo() {
  const [there, setThere] = useState(false);
  const k = useRef(1);
  const board = useRef<HTMLDivElement>(null);
  // A cell shows its cards in list order, so clacks#220 lands above clacks#218.
  const issues = there ? moved : flow;
  useTravel(board, there, { select: ".tm-card, .tm-board-head", key: card, lead: ["clacks#220"], columns: ".tm-board", k: k.current });
  const run: Run = async (_root, slow) => {
    k.current = slow;
    await pause(hold(slow, 0.5));
    flushSync(() => setThere(true));
    await pause(d("--tm-d-panel", slow) + hold(slow));
    flushSync(() => setThere(false));
    return d("--tm-d-panel", slow);
  };
  return (
    <Demo title="Travel: an issue moves from ready to working" height={272} run={run}>
      <div ref={board}>
        <StageBoard stages={["refining", "ready", "working", "in review"]} lanes={[{ id: "m3", title: "Milestone 3 · webhooks", issues }]} />
      </div>
    </Demo>
  );
}

const inReview: BoardIssue[] = [
  { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart", stage: "in review", agents: [author("reviewer-4", "waiting")] },
  { key: "radar#47", title: "Show unread counts per channel in the side bar", stage: "in review", updated: "12 min ago" },
  { key: "radar#52", title: "Mute a channel from its context menu", stage: "in review", updated: "40 min ago" },
  { key: "radar#53", title: "Keep the scroll place when a thread opens", stage: "in review", agents: [author("reviewer-5", "running")] },
  { key: "radar#55", title: "Read the workspace name from the token", stage: "in review", updated: "2 h ago" },
];

/** A cell shows two cards. Show 3 more: the button moves down and the three cards arrive in turn.
 *  Show fewer: the three close upward to their top edges together, then the button moves up. */
export function LeaveDemo() {
  const [all, setAll] = useState(false);
  const k = useRef(1);
  const cell = useRef<HTMLDivElement>(null);
  const rows = useStay(all ? inReview : inReview.slice(0, 2), (i) => i.key, stay.leave({ k: k.current }));
  useTravel(cell, rows.map((r) => r.key).join(), { k: k.current });
  const run: Run = async (_root, slow) => {
    k.current = slow;
    await pause(hold(slow, 0.5));
    flushSync(() => setAll(true));
    await pause(d("--tm-d-small", slow) * 2 + d("--tm-d-stagger", slow) * 2 + hold(slow));
    flushSync(() => setAll(false));
    return d("--tm-d-small", slow) * 2;
  };
  return (
    <Demo title="Leave: Show fewer closes the cards it showed" height={470} run={run}>
      <div ref={cell} style={{ display: "grid", gap: "var(--tm-space-3)", width: 400 }}>
        {rows.map(({ key, item, ref }) => (
          <div key={key} ref={ref} data-key={key}>
            <IssueCard issueKey={item.key} title={item.title} agents={item.agents} updated={item.updated} />
          </div>
        ))}
        <div data-key="more">
          <Button size="small" variant="minimal" icon={all ? <Minus /> : <Plus />} text={all ? "Show fewer" : "Show 3 more"} />
        </div>
      </div>
    </Demo>
  );
}

/** Agents are dropped on a card: each tag draws in from its left edge into the card's foot, after
 *  the ones already there. When an agent leaves the issue its tag goes back to its left edge. */
export function JoinDemo() {
  const [agents, setAgents] = useState<IssueCardAgent[]>([]);
  const run: Run = async (root, k) => {
    const last = () => root.querySelector(".tm-card-agents > :last-child")!;
    const add = async (a: IssueCardAgent, list: IssueCardAgent[]) => {
      flushSync(() => setAgents(list));
      await pause(join(last(), true, { k }) + hold(k));
      return a;
    };
    const drop = (list: IssueCardAgent[]) => new Promise<number>((done) => join(last(), false, { k, then: () => (flushSync(() => setAgents(list)), done(0)) }));
    const a = author("author-71");
    const r = author("reviewer-4", "waiting");
    await pause(hold(k, 0.5));
    await add(a, [a]);
    await add(r, [a, r]);
    await drop([a]);
    await pause(hold(k, 0.5));
    return drop([]);
  };
  return (
    <Demo title="Join: agents take the issue, then leave it" height={110} run={run}>
      <div style={{ width: 300 }}>
        <IssueCard issueKey="clacks#212" title="Retry the webhook when GitHub answers 502" agents={agents} updated="4 min ago" />
      </div>
    </Demo>
  );
}

const milestoneIssues = [
  { key: "radar#51", title: "Page the channel list 200 at a time instead of loading all", updated: "38 min ago" },
  { key: "guild#209", title: "Skip the flaky checkout end-to-end test for this pull request", updated: "12 min ago" },
  { key: "radar#44", title: "Refuse to store the token when the keyring is locked", updated: "4 min ago" },
];

/** An issue moves to another milestone: its row in this milestone's table closes upward, then the
 *  table closes over its space and the rows and the button below move up. It comes back the other way. */
export function CollapseRowDemo() {
  const [gone, setGone] = useState(false);
  const k = useRef(1);
  const box = useRef<HTMLDivElement>(null);
  const rows = useStay(gone ? milestoneIssues.filter((w) => w.key !== "guild#209") : milestoneIssues, (w) => w.key, stay.collapse({ k: k.current, box: () => box.current ?? undefined }));
  const run: Run = async (_root, slow) => {
    k.current = slow;
    await pause(hold(slow, 0.5));
    flushSync(() => setGone(true));
    await pause(d("--tm-d-small", slow) * 1.5 + hold(slow));
    flushSync(() => setGone(false));
    return d("--tm-d-small", slow) * 1.5;
  };
  return (
    <Demo title="Collapse in a table: an issue moves to another milestone" height={190} run={run}>
      <div ref={box}>
        {/* Fixed columns, so they stay put when a wide row leaves. */}
        <HTMLTable compact style={{ width: "100%", tableLayout: "fixed" }}>
          <colgroup>
            <col style={{ width: "6.5em" }} />
            <col />
            <col style={{ width: "7em" }} />
          </colgroup>
          <thead>
            <tr>
              <th>Key</th>
              <th>Title</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ key, item, ref }) => (
              <tr key={key} ref={ref}>
                <td>{item.key}</td>
                <td>{item.title}</td>
                <td>{item.updated}</td>
              </tr>
            ))}
          </tbody>
        </HTMLTable>
        <Button size="small" variant="minimal" icon={<Plus />} text="Show 2 more" />
      </div>
    </Demo>
  );
}

const listed: [string, string, StageName][] = [
  ["clacks#212", "Retry the webhook on a 502", "refining"],
  ["clacks#218", "Name the reviewer on a pull request", "working"],
  ["clacks#209", "Name the failing check", "in review"],
];
// The docs column is narrower than a window, so the demo's shell takes narrower side columns.
const narrowShell = { height: "100%", "--tm-col-left": "120px", "--tm-col-right": "250px" } as CSSProperties;

/** In the list the pane takes a column: as it slides in, its column opens and the main column's
 *  right edge stays on the pane's left edge, the table narrowing with it. It leaves the same way. */
export function PaneColumnDemo() {
  const [open, setOpen] = useState(false);
  const k = useRef(1);
  const wrap = useRef<HTMLDivElement>(null);
  const shell = () => wrap.current!.firstElementChild as HTMLElement;
  const side = useStayOne(open ? listed[0] : null, {
    arrive: (el) => void pane(el.closest("aside")!, true, { k: k.current, frame: shell(), parts: [...el.children] }),
    leave: (el, drop) => void pane(el.closest("aside")!, false, { k: k.current, frame: shell(), then: drop }),
  });
  const run: Run = async (_root, slow) => {
    k.current = slow;
    await pause(hold(slow, 0.5));
    flushSync(() => setOpen(true));
    await pause(d("--tm-d-panel", slow) + d("--tm-d-small", slow) + hold(slow));
    flushSync(() => setOpen(false));
    return d("--tm-d-small", slow);
  };
  return (
    <Demo title="Pane taking a column: the main column gives way as the issue slides in" height={124} run={run}>
      <div ref={wrap} style={{ height: "100%" }}>
        <AppShell
          style={narrowShell}
          nav={
            <>
              <strong>clacks</strong>
              <span className="bp6-text-muted">Milestone 3</span>
            </>
          }
          side={
            side && (
              <div ref={side.ref} className="tm-docs-region">
                <strong>{side.item[0]}</strong>
                <span>{side.item[1]}</span>
                <PropertyList labelWidth="narrow" items={[{ label: "Stage", value: <StageTag stage={side.item[2]} /> }, { label: "Agent", value: "refiner-12" }]} />
              </div>
            )
          }
        >
          <HTMLTable compact style={{ width: "100%" }}>
            <tbody>
              {listed.map(([key, title, stage]) => (
                <tr key={key}>
                  <td>{key}</td>
                  <td>{title}</td>
                  <td>
                    <StageTag stage={stage} />
                  </td>
                </tr>
              ))}
            </tbody>
          </HTMLTable>
        </AppShell>
      </div>
    </Demo>
  );
}

/** A group is held: its status word and its count of working agents tick in boxes as wide as their
 *  longest values, so nothing beside them moves. Then it resumes. */
export function TickWordDemo() {
  const [held, setHeld] = useState(false);
  const k = useRef(1);
  const run: Run = async (_root, slow) => {
    k.current = slow;
    await pause(hold(slow, 0.5));
    flushSync(() => setHeld(true));
    await pause(d("--tm-d-small", slow) + hold(slow));
    flushSync(() => setHeld(false));
    return d("--tm-d-small", slow);
  };
  return (
    <Demo title="Tick a word: Running becomes Held" height={40} run={run}>
      <div className="tm-docs-row">
        <span>
          <strong>clacks</strong> <span className="bp6-text-muted">Milestone 3 · webhooks</span>
        </span>
        <span>
          <Tick value={held ? 0 : 3} chars={1} k={k.current} /> agents working
        </span>
        <StatusTag status={held ? "waiting" : "running"}>
          <Tick value={held ? "Held" : "Running"} values={["Running", "Held"]} k={k.current} />
        </StatusTag>
      </div>
    </Demo>
  );
}

// ===== Blueprint's overlays, moved by src/theme/motion.css =====

/** Opens a Blueprint overlay, holds it, closes it and waits for it to unmount. The overlay is given
 *  wait() as its transitionDuration, stretched by k with the tokens. */
function useOverlayLoop(name: Parameters<typeof unmountAfter>[0]) {
  const [open, setOpen] = useState(false);
  const [k, setK] = useState(1);
  const run: Run = async (_root, slow) => {
    flushSync(() => {
      setK(slow);
      setOpen(true);
    });
    await pause(unmountAfter(name) * slow + hold(slow, 1.25));
    flushSync(() => setOpen(false));
    await pause(unmountAfter(name) * slow);
    return 0;
  };
  return { open, transitionDuration: unmountAfter(name) * k, run };
}

/** Blueprint's Popover with a menu unfolds from its button and folds away. */
export function PopoverDemo() {
  const { open, transitionDuration, run } = useOverlayLoop("popover");
  return (
    <Demo title="Popover: a menu unfolds from its button" height={200} run={run}>
      <Popover
        isOpen={open}
        usePortal={false}
        autoFocus={false}
        enforceFocus={false}
        placement="bottom-start"
        transitionDuration={transitionDuration}
        content={
          <Menu>
            <MenuItem icon={<DocumentOpen />} text="Open" />
            <MenuItem icon={<Duplicate />} text="Copy key" />
            <MenuItem icon={<Edit />} text="Reassign" />
            <MenuItem icon={<Undo />} text="Overturn decision" />
          </Menu>
        }
      >
        <Button text="radar#44" />
      </Popover>
    </Demo>
  );
}

/** Blueprint's Dialog: the backdrop dims, the dialog opens from its top edge, then its parts arrive. */
export function DialogDemo() {
  const { open, transitionDuration, run } = useOverlayLoop("dialog");
  return (
    <Demo title="Dialog: opens from its top edge, then its parts arrive" height={260} run={run}>
      <Dialog
        isOpen={open}
        usePortal={false}
        enforceFocus={false}
        autoFocus={false}
        canOutsideClickClose={false}
        isCloseButtonShown={false}
        transitionDuration={transitionDuration}
        title="Overturn the decision on radar#51"
      >
        <DialogBody>
          The arbiter chose to page the channel list 200 at a time. Overturning sends the issue back to the refiner with your
          reason.
        </DialogBody>
        <DialogFooter actions={<Button intent="primary" text="Overturn" />} />
      </Dialog>
    </Demo>
  );
}

/** Blueprint's Drawer slides in from the right, its parts arrive, and it slides out. */
export function DrawerDemo() {
  const { open, transitionDuration, run } = useOverlayLoop("drawer");
  return (
    <Demo title="Drawer: slides in from the right, then out" height={220} run={run}>
      <Drawer
        isOpen={open}
        usePortal={false}
        enforceFocus={false}
        autoFocus={false}
        canOutsideClickClose={false}
        isCloseButtonShown={false}
        size={DrawerSize.SMALL}
        transitionDuration={transitionDuration}
        title="radar#44"
      >
        <DialogBody>Signing in from radar stores a user token that outlives a restart.</DialogBody>
        <DialogFooter actions={<StatusTag status="inProgress">Round 2</StatusTag>} />
      </Drawer>
    </Demo>
  );
}

/** Blueprint's toasts come in over the toaster's top edge, the one already there moves down to make
 *  room, and they leave the way they came. OverlayToaster waits a fixed 350 ms, so slow motion does
 *  not stretch this demo. */
export function ToastDemo() {
  const toaster = useRef<OverlayToaster>(null);
  const run: Run = async (_root, k) => {
    const t = toaster.current!;
    t.clear();
    const first = t.show({ message: "radar#39 merged and deployed", icon: <GitMerge />, timeout: 0, isCloseButtonShown: false });
    await pause(hold(k, 0.75));
    const second = t.show({ message: "radar#44 is waiting for you", icon: <Person />, timeout: 0, isCloseButtonShown: false });
    await pause(hold(k, 1.25));
    t.dismiss(second);
    await pause(hold(k, 0.5));
    t.dismiss(first);
    await pause(MOVEMENTS.toast.blueprint.fixedWait);
    return 0;
  };
  return (
    <Demo title="Toast: notices come in over the top edge and leave the same way" height={140} run={run} stretchTokens={false}>
      <OverlayToaster ref={toaster} usePortal={false} position="top" />
    </Demo>
  );
}

/** Blueprint's Collapse opens and closes on one duration, because it waits the same time either way. */
export function BlueprintCollapseDemo() {
  const { open, transitionDuration, run } = useOverlayLoop("collapseBlueprint");
  return (
    <Demo title="Collapse: a review round opens and closes" height={110} run={run}>
      <div className="tm-docs-row">
        <strong>Round 1 · reviewer · Codex</strong>
        <StatusTag status="resolved" />
      </div>
      <Collapse isOpen={open} transitionDuration={transitionDuration}>
        <div className="tm-docs-row">
          <span>The token is written to ~/.config in plain text when the keyring is locked.</span>
          <StatusTag status="resolved" />
        </div>
        <div className="tm-docs-row">
          <span>No test for a revoked token.</span>
          <StatusTag status="resolved" />
        </div>
      </Collapse>
    </Demo>
  );
}

// ===== Tables read from the theme and from MOVEMENTS =====

const value = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** The duration and curve tokens with the values the current theme gives them. */
export function MotionTokens() {
  const rows: [string, string][] = [
    ["--tm-d-state", "a change of colour or opacity alone; every fade under reduced motion"],
    ["--tm-d-small", "a small movement, a row arriving, anything closing"],
    ["--tm-d-panel", "a panel, pane or dialog opening"],
    ["--tm-d-stage", "a border drawing"],
    ["--tm-d-stagger", "the gap between rows arriving"],
    ["--tm-d-loop", "how long a demo on this page rests before it plays again"],
    ["--tm-d-drift", "one way of the hue edge on the panel the person is in (CutPanel's here)"],
    ["--tm-ease-out", "arriving"],
    ["--tm-ease-in", "leaving"],
    ["--tm-ease-state", "a change that goes both ways on one curve, such as Collapse"],
    ["--tm-ease-linear", "the hue edge's drift, at one speed throughout"],
    ["--tm-slide", "how far a notice travels to its edge"],
  ];
  return (
    <HTMLTable compact>
      <thead>
        <tr>
          <th>Token</th>
          <th>Value</th>
          <th>For</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, use]) => (
          <tr key={name}>
            <td>
              <code>{name}</code>
            </td>
            <td>
              <code>{name.startsWith("--tm-d-") ? `${Math.round(parseFloat(value(name)) * (/[^m]s$/.test(value(name)) ? 1000 : 1))} ms` : value(name)}</code>
            </td>
            <td>{use}</td>
          </tr>
        ))}
      </tbody>
    </HTMLTable>
  );
}

const show = (v: Record<string, string | number>) =>
  Object.entries(v)
    .map(([p, x]) => `${p} ${x}`)
    .join(", ");
const delayText = (s: Step) => (s.delay ?? []).map((p) => (p.times === 1 ? p.token : `${p.times} × ${p.token}`)).join(" + ");

/** Every movement in MOVEMENTS, step by step, as tokens.json carries it. */
export function MovementTable() {
  const rows = Object.entries(MOVEMENTS as Record<string, Movement>).flatMap(([name, m]) =>
    (["open", "close"] as const).flatMap((way) =>
      (m[way] ?? []).map((s, i) => ({ key: `${name}-${way}-${i}`, way: i === 0 ? way : "", s, m })),
    ).map((r, i) => ({ ...r, name: i === 0 ? name : "", first: i === 0 })),
  );
  return (
    <HTMLTable compact>
      <thead>
        <tr>
          <th>Movement</th>
          <th>Way</th>
          <th>What</th>
          <th>From → to</th>
          <th>Duration · curve</th>
          <th>Starts after · stagger</th>
          <th>Reduced motion</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ key, name, way, s, m, first }) => (
          <tr key={key}>
            <td>
              <code>{name}</code>
            </td>
            <td>{way}</td>
            <td>{s.what}</td>
            <td>
              {show(s.from)} → {show(s.to)}
            </td>
            <td>
              <code style={{ whiteSpace: "nowrap" }}>{s.duration}</code> · <code style={{ whiteSpace: "nowrap" }}>{s.curve}</code>
            </td>
            <td>
              {delayText(s) && <code style={{ whiteSpace: "nowrap" }}>{delayText(s)}</code>}
              {s.stagger && (
                <>
                  {delayText(s) ? " · " : ""}every <code style={{ whiteSpace: "nowrap" }}>{s.stagger}</code>
                </>
              )}
            </td>
            <td>
              {first && m.reduced.kind === "fade" && (
                <>
                  fades over <code style={{ whiteSpace: "nowrap" }}>--tm-d-state</code>
                </>
              )}
              {first && m.reduced.kind !== "fade" && "at once"}
            </td>
          </tr>
        ))}
      </tbody>
    </HTMLTable>
  );
}
