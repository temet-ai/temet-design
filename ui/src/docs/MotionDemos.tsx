// Live demos of every movement in src/motion/motion.ts, for the Motion page. A demo plays when it
// scrolls into view, rests in its finished state, and plays again, until Pause. Slow motion runs it
// at a quarter speed. Under reduced motion it waits for Play. Its box keeps one height, so nothing
// below it moves.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button, Menu, MenuItem, Spinner } from "@blueprintjs/core";
import { Cog, Duplicate, Edit, EyeOpen, GitMerge, TickCircle, Undo } from "@blueprintjs/icons";
import { arrive, buildUp, change, collapse, edge, fold, grow, pane, still, swap, unfold } from "../motion/motion";
import { CutPanel } from "../temet/CutPanel";
import { StatusTag } from "../temet/StatusTag";
import { Tag } from "../temet/Tag";
import "./docs.css";

type Run = (root: HTMLElement, k: number) => number | Promise<number>;

interface DemoProps {
  title: string;
  /** Height of the stage in px; the finished state must fit. */
  height: number;
  /** Puts the stage back to where the movement starts. */
  reset?: (root: HTMLElement) => void;
  /** Plays the movement and returns its length in ms. */
  run: Run;
  children: ReactNode;
}

const REST = 1400;

function Demo({ title, height, reset, run, children }: DemoProps) {
  const stage = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(() => still());
  const [slow, setSlow] = useState(false);
  const state = useRef({ paused, slow, visible: false, timer: 0, playing: false });
  state.current.paused = paused;
  state.current.slow = slow;

  useEffect(() => {
    const el = stage.current!;
    const s = state.current;
    const loop = async () => {
      window.clearTimeout(s.timer);
      if (s.paused || !s.visible || s.playing) return;
      s.playing = true;
      // Cancel the demo's own movements, not CSS animations such as a spinner's turn.
      el.getAnimations({ subtree: true }).forEach((a) => !(a instanceof CSSAnimation) && a.cancel());
      reset?.(el);
      const k = s.slow ? 4 : 1;
      const t = await run(el, k);
      s.playing = false;
      s.timer = window.setTimeout(loop, t + REST * (s.slow ? 2 : 1));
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
  }, [reset, run]);

  const replay = () => (stage.current as (HTMLElement & { replay?: () => void }) | null)?.replay?.();
  useEffect(() => {
    if (!paused) replay();
    else window.clearTimeout(state.current.timer);
  }, [paused, slow]);

  return (
    <div className="tm-docs-demo sb-unstyled">
      <div className="tm-docs-demo-head">
        <strong>{title}</strong>
        <div className="tm-docs-demo-controls">
          <Button size="small" variant="minimal" text={paused ? "Play" : "Pause"} onClick={() => setPaused(!paused)} />
          <Button size="small" variant="minimal" active={slow} text="Slow motion" onClick={() => setSlow(!slow)} />
        </div>
      </div>
      <div ref={stage} className="tm-docs-stage" style={{ height }}>
        {children}
      </div>
    </div>
  );
}

const issues = [
  ["radar#44", "Signing in from radar stores a user token that outlives a restart", "in review"],
  ["radar#51", "Slack channel list pages past 1,000 channels", "with arbiter"],
  ["radar#47", "Show unread counts per channel in the side bar", "refining"],
] as const;

const wait = (ms: number) => new Promise<number>((r) => window.setTimeout(() => r(ms), ms));

/** A panel builds up: it opens from the top, its border draws along the cut, its rows arrive. */
export function BuildUpDemo() {
  return (
    <Demo title="Build up: a panel arrives" height={150} run={(root, k) => buildUp(root.querySelector<HTMLElement>(".tm-cut")!, { k })}>
      <CutPanel>
        <table className="bp6-html-table bp6-compact" style={{ width: "100%" }}>
          <tbody>
            {issues.map(([key, title, stage]) => (
              <tr key={key}>
                <td>{key}</td>
                <td>{title}</td>
                <td>
                  <Tag minimal icon={<EyeOpen />}>
                    {stage}
                  </Tag>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CutPanel>
    </Demo>
  );
}

/** Rows arrive one after another from the top. */
export function ArriveDemo() {
  return (
    <Demo title="Arrive: rows come in turn" height={130} run={(root, k) => arrive([...root.querySelectorAll(".tm-docs-row")], { k })}>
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
    await wait(t + 1200 * k);
    return grow(body, false, { k });
  };
  return (
    <Demo title="Grow: a part opens and closes" height={150} reset={reset} run={run}>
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

/** A menu unfolds from its button, its items arriving in turn, then folds away faster. */
export function UnfoldDemo() {
  const reset = (root: HTMLElement) => (root.querySelector<HTMLElement>(".tm-docs-menu")!.style.opacity = "1");
  const run: Run = async (root, k) => {
    const menu = root.querySelector<HTMLElement>(".tm-docs-menu")!;
    const t = unfold(menu, [...menu.querySelectorAll("li")], { k });
    await wait(t + 1200 * k);
    const a = fold(menu, { k });
    await a.finished;
    menu.style.opacity = "0";
    return 0;
  };
  return (
    <Demo title="Unfold: a menu opens from its control" height={190} reset={reset} run={run}>
      <div className="tm-docs-menu">
        <Menu>
          <MenuItem icon={<EyeOpen />} text="Open" />
          <MenuItem icon={<Duplicate />} text="Copy key" />
          <MenuItem icon={<Edit />} text="Reassign" />
          <MenuItem icon={<Undo />} text="Overturn decision" />
        </Menu>
      </div>
    </Demo>
  );
}

/** A side pane slides in from its edge and its contents arrive once it is in place. */
export function PaneDemo() {
  const run: Run = async (root, k) => {
    const el = root.querySelector<HTMLElement>(".tm-docs-pane")!;
    const t = pane(el, true, { k, parts: [...el.children] });
    await wait(t + 1200 * k);
    return pane(el, false, { k });
  };
  return (
    <Demo title="Pane: an issue slides in from the right" height={150} run={run}>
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
    await wait(1400 * k);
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
    await wait(1000 * k);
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
    await wait(900 * k);
    root.querySelector<HTMLElement>(".tm-docs-word")!.textContent = "CI passed in 3 m 12 s";
    const t = swap(from, to, { k });
    await wait(t);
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

/** A region's content changes in place: the old fades out, the new rows arrive from the top. */
export function ChangeDemo() {
  const run: Run = async (root, k) => {
    const region = root.querySelector<HTMLElement>(".tm-docs-region")!;
    const swapIn = (n: number) => () => {
      const [key, title, stage] = issues[n];
      region.querySelector(".tm-docs-key")!.textContent = key;
      region.querySelector(".tm-docs-title")!.textContent = title;
      region.querySelector(".tm-docs-stage-word")!.textContent = stage;
    };
    const t = change(region, swapIn(1), () => [...region.children], { k });
    await wait(t + 1400 * k);
    return change(region, swapIn(0), () => [...region.children], { k });
  };
  return (
    <Demo title="Change: the issue pane shows another issue" height={90} run={run}>
      <div className="tm-docs-region">
        <strong className="tm-docs-key">radar#44</strong>
        <span className="tm-docs-title">Signing in from radar stores a user token that outlives a restart</span>
        <span>
          <Tag minimal icon={<Cog />}>
            <span className="tm-docs-stage-word">in review</span>
          </Tag>
        </span>
      </div>
    </Demo>
  );
}
