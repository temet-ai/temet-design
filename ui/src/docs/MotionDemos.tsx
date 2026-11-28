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
import { Archive, DocumentOpen, Duplicate, Edit, GitMerge, Person, Refresh, TickCircle, Undo } from "@blueprintjs/icons";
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
import { Collapse, Dialog, Drawer, Popover } from "../blueprint-wrapped";
import { CutPanel } from "../temet/CutPanel";
import { Meter } from "../temet/Meter";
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

  useEffect(() => {
    const el = stage.current!;
    const s = state.current;
    const loop = async () => {
      window.clearTimeout(s.timer);
      if (s.paused || !s.visible || s.playing) return;
      s.playing = true;
      // Cancel the demo's own movements, not CSS animations such as a spinner's turn.
      el.getAnimations({ subtree: true }).forEach((a) => a instanceof CSSAnimation || a instanceof CSSTransition || a.cancel());
      reset?.(el);
      const k = s.slow ? 4 : 1;
      flushSync(() => setRunK(k));
      const t = await run(el, k);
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
  }, [reset, run]);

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

/** A region's content changes in place: the old fades out, the new rows arrive from the top. */
export function ChangeDemo() {
  const [n, setN] = useState(0);
  const run: Run = async (root, k) => {
    const region = root.querySelector<HTMLElement>(".tm-docs-region")!;
    const t = change(region, () => flushSync(() => setN(1)), () => [...region.children], { k });
    await pause(t + hold(k));
    return change(region, () => flushSync(() => setN(0)), () => [...region.children], { k });
  };
  const [key, title, stage] = issues[n];
  return (
    <Demo title="Change: the issue pane shows another issue" height={90} run={run}>
      <div className="tm-docs-region">
        <strong>{key}</strong>
        <span>{title}</span>
        <span>
          <StageTag stage={stage} />
        </span>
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
    ["--tm-rise", "how far a row rises as it arrives"],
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
      (m[way] ?? []).map((s, i) => ({ key: `${name}-${way}-${i}`, name: i === 0 && way === "open" ? name : "", way: i === 0 ? way : "", s, m, first: i === 0 && way === "open" })),
    ),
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
              <code>{s.duration}</code> · <code>{s.curve}</code>
            </td>
            <td>
              {delayText(s) && <code>{delayText(s)}</code>}
              {s.stagger && (
                <>
                  {delayText(s) ? " · " : ""}every <code>{s.stagger}</code>
                </>
              )}
            </td>
            <td>{first ? (m.reduced.kind === "fade" ? "fades over --tm-d-state" : "at once") : ""}</td>
          </tr>
        ))}
      </tbody>
    </HTMLTable>
  );
}
