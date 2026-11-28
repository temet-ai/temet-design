import type { Meta, StoryObj } from "@storybook/react-vite";
import { IssueTable, MilestonePanel } from "@temet-ai/design";

const meta = {
  title: "temet/MilestonePanel",
  component: MilestonePanel,
  args: { name: "radar 0.4", done: 7, total: 12, due: "12 Dec" },
  render: (args) => (
    <MilestonePanel {...args}>
      <IssueTable
        selected="radar#44"
        onSelect={() => {}}
        issues={[
          { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart", stage: "in review", agent: "reviewer · Codex", updated: "4 min ago" },
          { key: "radar#51", title: "Slack channel list pages past 1,000 channels", stage: "with arbiter", agent: "arbiter · Claude", updated: "11 min ago" },
          { key: "radar#42", title: "Keep the cursor row when a message arrives", stage: "in review", agent: "reviewer · Codex", updated: "26 min ago" },
        ]}
      />
    </MilestonePanel>
  ),
} satisfies Meta<typeof MilestonePanel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NotStarted: Story = {
  args: { name: "radar 0.5", done: 0, total: 6, due: "16 Jan" },
};

/** A milestone with no issues: its name, its due date and "No issues". */
export const Empty: Story = {
  args: { name: "radar 0.6", done: 0, total: 0, due: "27 Feb" },
  render: (args) => <MilestonePanel {...args} />,
};

/** Grouped by stage there is no milestone figure, so no bar. */
export const ByStage: Story = {
  args: { name: "By stage", done: undefined, total: undefined, due: undefined, summary: "3 issues" },
  render: (args) => (
    <MilestonePanel {...args}>
      <IssueTable
        groupBy="stage"
        issues={[
          { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart", stage: "in review", agent: "reviewer · Codex", updated: "4 min ago" },
          { key: "radar#51", title: "Slack channel list pages past 1,000 channels", stage: "with arbiter", agent: "arbiter · Claude", updated: "11 min ago" },
          { key: "radar#42", title: "Keep the cursor row when a message arrives", stage: "in review", agent: "reviewer · Codex", updated: "26 min ago" },
        ]}
      />
    </MilestonePanel>
  ),
};

/** A milestone no agent group takes: its issues wait, and the note says why. */
export const NotTaken: Story = {
  args: { name: "Backlog", done: 1, total: 44, due: undefined, note: "no group takes it" },
};

/** As it mounts with `buildUp`: the area opens, the border draws along the cut, then the rows arrive. A number in place of true starts it that many ms late. */
export const BuildUp: Story = { args: { buildUp: true } };
