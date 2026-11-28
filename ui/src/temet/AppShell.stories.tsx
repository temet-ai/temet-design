import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Search } from "@blueprintjs/icons";
import { AppShell, CutPanel, Heading, InputGroup, IssueTable, ListRow, Meter, MilestonePanel, PropertyList, StageTag, StatusTag } from "@temet-ai/design";

// AppShell fills the window. On the docs page each example is cut to one height and takes the
// column's width, with a margin that keeps the frame's edge in view.
function ShellFrame({ children }: { children: ReactNode }) {
  return (
    <div style={{ boxSizing: "border-box", width: "100vw", maxWidth: "100%", padding: "var(--tm-space-5)" }}>
      <div style={{ height: "var(--tm-col-right-narrow)", overflow: "hidden" }}>{children}</div>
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

/** Left column, main column and the selected issue on the right. */
export const ThreeColumns: Story = {
  render: (args) => (
    <AppShell
      {...args}
      navLabel="Projects, agents and machines"
      nav={
        <>
          <section>
            <Heading note="radar 0.4">keyring</Heading>
            <ListRow compact strong title="builder" meta="omit · opus" end={<StatusTag status="running" />} />
            <ListRow compact strong title="reviewer" meta="deus · sonnet" end={<StatusTag status="waiting" />} />
          </section>
          <section>
            <Heading>Machines</Heading>
            <Meter label="omit" value={0.75} reading="3 / 4 slots" />
            <Meter label="deus" value={0.5} reading="1 / 2 slots" />
          </section>
        </>
      }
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
                { label: "Agent", value: "builder-2" },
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
        <ListRow strong title="radar#44 Keep the keyring token out of the CI log" meta="builder-2 · 12 min ago" end={<StageTag stage="in review" />} />
        <ListRow strong title="radar#47 Rotate the deploy key on omit" meta="reviewer · 1 h ago" end={<StageTag stage="working" />} />
      </CutPanel>
    </AppShell>
  ),
};

/** No selection: the main column takes the room of the right pane. */
export const TwoColumns: Story = {
  render: (args) => (
    <AppShell
      {...args}
      nav={
        <section>
          <Heading>Machines</Heading>
          <Meter label="omit" value={0.75} reading="3 / 4 slots" />
          <Meter label="mac" value={1} reading="2 / 2 slots" />
        </section>
      }
    >
      <Heading size="page">Machines</Heading>
      <CutPanel padded>
        <ListRow strong title="omit" meta="Linux · 4 build slots" end={<StatusTag status="running" />} />
        <ListRow strong title="mac" meta="macOS · 2 build slots" end={<StatusTag status="idle" />} />
      </CutPanel>
    </AppShell>
  ),
};

/** With a bar across the top, holding the search over every project. */
export const WithTopBar: Story = {
  render: (args) => (
    <AppShell
      {...args}
      top={<InputGroup size="small" leftIcon={<Search />} aria-label="Search issues in every project" defaultValue="keyring" style={{ maxWidth: 320 }} />}
      nav={
        <section>
          <Heading note="radar 0.4">keyring</Heading>
          <ListRow compact strong title="builder" meta="omit · opus" end={<StatusTag status="running" />} />
        </section>
      }
      side={
        <CutPanel padded>
          <PropertyList items={[{ label: "Milestone", value: "radar 0.4" }, { label: "Agent", value: "builder" }]} />
        </CutPanel>
      }
    >
      <Heading size="page">radar</Heading>
      <MilestonePanel name="radar 0.4" done={7} total={12} due="12 Dec">
        <IssueTable
          issues={[
            { key: "radar#44", title: "Keep the keyring token out of the CI log", stage: "in review", agent: "builder-2", updated: "12 min ago" },
            { key: "radar#47", title: "Rotate the deploy key on omit", stage: "working", agent: "reviewer", updated: "1 h ago" },
          ]}
        />
      </MilestonePanel>
    </AppShell>
  ),
};
