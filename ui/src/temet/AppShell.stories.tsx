import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppShell, CutPanel, HoldControl, Heading, IssuePane, ListRow, PropertyList, SideNav, StageTag, StatusBar, StatusTag, TopBar, type SideNavArea } from "@temet-ai/design";

// AppShell fills the window. On the docs page each example is cut off under its longest column's
// content and takes the column's width, with a margin that keeps the frame's edge in view. Its side
// columns follow the window's width, which the frame does not have, so they take their narrow
// widths here.
function ShellFrame({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = frame.current!;
    const columns = [...el.querySelectorAll<HTMLElement>(".tm-shell-col")];
    const fit = () => {
      const bar = el.querySelector<HTMLElement>(".tm-shell-bar")?.offsetHeight ?? 0;
      const needs = columns.map((column) => {
        const last = column.lastElementChild;
        if (!last) return 0;
        return last.getBoundingClientRect().bottom - column.getBoundingClientRect().top + column.scrollTop + parseFloat(getComputedStyle(column).paddingBottom);
      });
      el.style.height = `${Math.ceil(bar + Math.max(...needs))}px`;
    };
    fit();
    const watch = new ResizeObserver(fit);
    columns.forEach((column) => [...column.children].forEach((child) => watch.observe(child)));
    return () => watch.disconnect();
  }, []);
  const narrow = { "--tm-col-left": "var(--tm-col-left-narrow)", "--tm-col-right": "var(--tm-col-right-narrow)" } as CSSProperties;
  return (
    <div style={{ ...narrow, boxSizing: "border-box", width: "100vw", maxWidth: "100%", padding: "var(--tm-space-5)" }}>
      <div ref={frame} style={{ overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
}

const meta = {
  title: "temet/AppShell",
  component: AppShell,
  parameters: { layout: "fullscreen", docs: { source: { excludeDecorators: true } } },
  decorators: [(Story, context) => (context.viewMode === "docs" ? <ShellFrame><Story /></ShellFrame> : <Story />)],
  args: { nav: null },
} satisfies Meta<typeof AppShell>;
export default meta;
type Story = StoryObj<typeof meta>;

// The left column holds a SideNav and nothing else.
const areas: SideNavArea[] = [
  {
    id: "temet",
    name: "temet",
    projects: [
      {
        id: "radar",
        name: "radar",
        waiting: 1,
        groups: [
          {
            id: "sign-in",
            name: "sign-in",
            note: "radar 0.4",
            agents: [
              { id: "author-2", name: "author-2", on: "radar#44", detail: "Claude · omit · sonnet", status: "running", since: "12m" },
              { id: "reviewer-5", name: "reviewer-5", on: "radar#44", detail: "Codex · deus · gpt-5-codex", status: "waiting", since: "4m" },
            ],
          },
        ],
      },
      { id: "mike", name: "mike" },
    ],
  },
];
// Under 768 px the column starts as the rail, as an app would start it.
// The person can fold and open it with the button or the edge.
function useNarrow(): [boolean, (collapsed: boolean) => void] {
  const [narrow, setNarrow] = useState(() => window.matchMedia("(max-width: 767px)").matches);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const follow = () => setNarrow(query.matches);
    query.addEventListener("change", follow);
    return () => query.removeEventListener("change", follow);
  }, []);
  return [narrow, setNarrow];
}
const nav = ([narrow, setNarrow]: [boolean, (collapsed: boolean) => void], here = true) => (
  <SideNav product="temet-work" areas={areas} selected="radar" here={here} collapsed={narrow} onCollapsedChange={setNarrow} />
);

/** Left column, main column and the selected issue on the right. */
export const ThreeColumns: Story = {
  render: function Render(args) {
    const narrow = useNarrow();
    const [collapsed, setCollapsed] = narrow;
    return (
    <AppShell
      {...args}
      navCollapsed={collapsed}
      onNavCollapsedChange={setCollapsed}
      nav={nav(narrow, false)}
      sideLabel="Issue radar#44"
      side={
        <>
          <div>
            <Heading size="pane">Keep the keyring token out of the CI log</Heading>
            <StageTag stage="in review" />
          </div>
          <CutPanel padded>
            <PropertyList
              items={[
                { label: "Milestone", value: "radar 0.4" },
                { label: "Agents", value: "author-2, reviewer-5" },
                { label: "Branch", value: "radar-44-keyring-token", mono: true },
              ]}
            />
          </CutPanel>
        </>
      }
    >
      <Heading size="page">radar</Heading>
      <CutPanel padded>
        <Heading note="2 issues">radar 0.4</Heading>
        <ListRow strong title={<><span className="tm-decision-issue">radar#44</span> Keep the keyring token out of the CI log</>} meta="author-2 · 12 min ago" end={<StageTag stage="in review" />} />
        <ListRow strong title={<><span className="tm-decision-issue">radar#47</span> Rotate the deploy key on omit</>} meta="1 h ago" end={<StageTag stage="ready" />} />
      </CutPanel>
    </AppShell>
    );
  },
};

/** No selection: the main column takes the room of the right pane. */
export const TwoColumns: Story = {
  render: function Render(args) {
    const narrow = useNarrow();
    const [collapsed, setCollapsed] = narrow;
    return (
    <AppShell
      {...args}
      navCollapsed={collapsed}
      onNavCollapsedChange={setCollapsed}
      nav={nav(narrow)}
    >
      <Heading size="page">Machines</Heading>
      <CutPanel padded>
        <ListRow strong title="omit" meta="Linux · 4 build slots" end={<StatusTag status="running" />} />
        <ListRow strong title="mac" meta="macOS · 2 build slots" end={<StatusTag status="idle" />} />
      </CutPanel>
    </AppShell>
    );
  },
};

/** With TopBar across the top: the product's name and the search over every project. */
export const WithTopBar: Story = {
  render: function Render(args) {
    const narrow = useNarrow();
    const [collapsed, setCollapsed] = narrow;
    return (
    <AppShell
      {...args}
      navCollapsed={collapsed}
      onNavCollapsedChange={setCollapsed}
      top={<TopBar product="temet-work" search={{ label: "Search issues in every project", defaultValue: "keyring" }} />}
      nav={nav(narrow, false)}
      sideLabel="Issue radar#44"
      side={
        <IssuePane
          issueKey="radar#44"
          title="Keep the keyring token out of the CI log"
          stage="in review"
          facts={[
            { label: "Milestone", value: "radar 0.4" },
            { label: "Agents", value: "author-2, reviewer-5" },
            { label: "Updated", value: "12 min ago" },
          ]}
          plan={{
            folder: "omit:~/work/radar-2",
            merge: "squash after CI and one approval",
            checks: [
              { doneWhen: "The CI log holds no token", provenBy: "cargo nextest run -p radar-slack ci_log", status: "passed" },
              { doneWhen: "Signing in still works after a restart", provenBy: "cargo nextest run -p radar-slack sign_in", status: "running" },
            ],
          }}
        />
      }
    >
      <Heading size="page">radar</Heading>
      <CutPanel padded>
        <Heading note="4 issues">radar 0.4</Heading>
        <ListRow strong title={<><span className="tm-decision-issue">radar#44</span> Keep the keyring token out of the CI log</>} meta="author-2 · 12 min ago" end={<StageTag stage="in review" />} />
        <ListRow strong title={<><span className="tm-decision-issue">radar#47</span> Rotate the deploy key on omit</>} meta="1 h ago" end={<StageTag stage="ready" />} />
        <ListRow strong title={<><span className="tm-decision-issue">radar#51</span> Page the channel list past 1,000 channels</>} meta="2 h ago" end={<StageTag stage="ready" />} />
        <ListRow strong title={<><span className="tm-decision-issue">radar#42</span> Keep the cursor row when a message arrives</>} meta="3 h ago" end={<StageTag stage="ready" />} />
      </CutPanel>
      <CutPanel padded>
        <Heading note="2 issues">radar 0.5</Heading>
        <ListRow strong title={<><span className="tm-decision-issue">radar#55</span> Search every connected workspace</>} meta="1 min ago" end={<StageTag stage="refining" />} />
        <ListRow strong title={<><span className="tm-decision-issue">radar#58</span> Copy a mouse selection inside tmux</>} meta="8 min ago" end={<StageTag stage="new" />} />
      </CutPanel>
    </AppShell>
    );
  },
};

/** With StatusBar across the bottom: what holds for the whole window, the daemon's hold and how many agents run. */
export const WithStatusBar: Story = {
  render: function Render(args) {
    const narrow = useNarrow();
    const [collapsed, setCollapsed] = narrow;
    return (
    <AppShell
      {...args}
      navCollapsed={collapsed}
      onNavCollapsedChange={setCollapsed}
      nav={nav(narrow)}
      status={
        <StatusBar
          start={
            <>
              <HoldControl inline held heldSince="14:52" heldFor="38 min" onResume={() => {}} />
              <span>2 agents · 1 working</span>
            </>
          }
        />
      }
    >
      <Heading size="page">radar</Heading>
      <CutPanel padded>
        <Heading note="2 issues">radar 0.4</Heading>
        <ListRow strong title={<><span className="tm-decision-issue">radar#44</span> Keep the keyring token out of the CI log</>} meta="author-2 · 12 min ago" end={<StageTag stage="in review" />} />
        <ListRow strong title={<><span className="tm-decision-issue">radar#47</span> Rotate the deploy key on omit</>} meta="1 h ago" end={<StageTag stage="ready" />} />
      </CutPanel>
    </AppShell>
    );
  },
};
