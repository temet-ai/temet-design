import { useLayoutEffect, useRef, type ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Help, User } from "@blueprintjs/icons";
import { AppShell, Button, GroupList, IssueTable, MeterList, MilestonePanel, TopBar } from "@temet-ai/design";

// AppShell fills the window. On the docs page the example is cut off at the bottom of the shell's
// bar, so the props table follows the bar, with a margin that keeps the frame's edge in view.
function BarFrame({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = frame.current!;
    const bar = el.querySelector<HTMLElement>(".tm-shell-bar")!;
    const fit = () => {
      el.style.height = `${bar.offsetHeight}px`;
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(bar);
    return () => watch.disconnect();
  }, []);
  return (
    // The docs frame is as wide as its story: asking for the window's width fills the column.
    <div style={{ boxSizing: "border-box", width: "100vw", maxWidth: "100%", padding: "var(--tm-space-5)" }}>
      <div ref={frame} style={{ overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
}

const meta = {
  title: "temet/TopBar",
  component: TopBar,
  parameters: { layout: "fullscreen", docs: { source: { excludeDecorators: true } } },
  decorators: [(Story, context) => (context.viewMode === "docs" ? <BarFrame><Story /></BarFrame> : <Story />)],
} satisfies Meta<typeof TopBar>;
export default meta;
type Story = StoryObj<typeof meta>;

/** In AppShell: the product's name over the left column, search over the main column, help and the account at the end. */
export const InAppShell: Story = {
  render: (args) => (
    <AppShell
      navLabel="Projects"
      nav={
        <>
          <GroupList
            groups={[
              {
                id: "sign-in",
                name: "radar sign-in",
                note: "radar 0.4",
                agents: [
                  { id: "a1", role: "author", where: "omit · sonnet", detail: "Claude · omit · sonnet", status: "running" },
                  { id: "a2", role: "reviewer", where: "deus · gpt-5-codex", detail: "Codex · deus · gpt-5-codex", status: "waiting" },
                  { id: "a3", role: "arbiter", where: "omit · opus", detail: "Claude · omit · opus", status: "idle" },
                ],
              },
            ]}
          />
          <MeterList
            title="Machines"
            meters={[
              { id: "omit", label: "omit", value: 3 / 4, reading: "3 / 4 slots", barLabel: "omit build slots in use" },
              { id: "deus", label: "deus", value: 1 / 2, reading: "1 / 2 slots", barLabel: "deus build slots in use" },
            ]}
          />
        </>
      }
      top={
        <TopBar
          {...args}
          product="temet-work"
          search={{ label: "Search issues in every project" }}
          end={
            <>
              <Button size="small" variant="minimal" icon={<Help />} aria-label="Help" />
              <Button size="small" variant="minimal" icon={<User />} aria-label="Account" />
            </>
          }
        />
      }
    >
      <MilestonePanel name="radar 0.4" done={7} total={12} due="12 Dec">
        <IssueTable
          issues={[
            { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart", stage: "in review", agent: "reviewer · Codex", updated: "4 min ago" },
            { key: "radar#51", title: "Slack channel list pages past 1,000 channels", stage: "with arbiter", agent: "arbiter · Claude", updated: "11 min ago" },
            { key: "radar#47", title: "Show unread counts per channel in the side bar", stage: "refining", agent: "refiner · Claude", updated: "20 min ago" },
            { key: "radar#42", title: "Keep the cursor row when a message arrives", stage: "working", agent: "author · Claude", updated: "26 min ago" },
          ]}
        />
      </MilestonePanel>
      <MilestonePanel name="radar 0.5" done={0} total={2} due="16 Jan">
        <IssueTable
          issues={[
            { key: "radar#55", title: "Search messages across every connected workspace", stage: "working", agent: "author · Claude", updated: "1 min ago" },
            { key: "radar#58", title: "Mouse selection copies over OSC 52 inside tmux", stage: "in review", agent: "reviewer · Codex", updated: "8 min ago" },
          ]}
        />
      </MilestonePanel>
    </AppShell>
  ),
};

/** A search with text in it. */
export const Searching: Story = {
  render: (args) => (
    <AppShell
      navLabel="Projects"
      nav={null}
      top={<TopBar {...args} product="temet-work" search={{ label: "Search issues in every project", defaultValue: "keyring" }} />}
    />
  ),
};

/** Search alone keeps its place over the main column. */
export const SearchOnly: Story = {
  render: (args) => (
    <AppShell navLabel="Projects" nav={null} top={<TopBar {...args} search={{ label: "Search issues in every project" }} />} />
  ),
};
