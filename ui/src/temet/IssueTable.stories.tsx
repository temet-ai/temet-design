import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { CutPanel, IssueTable } from "@temet-ai/design";

const meta = {
  title: "temet/IssueTable",
  component: IssueTable,
  args: {
    selected: "radar#44",
    onSelect: fn(),
    issues: [
      { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart", stage: "in review", group: "radar sign-in", agent: "reviewer · Codex", updated: "4 min ago" },
      { key: "radar#51", title: "Slack channel list pages past 1,000 channels", stage: "with arbiter", group: "radar sign-in", agent: "arbiter · Claude", updated: "11 min ago" },
      { key: "radar#47", title: "Show unread counts per channel in the side bar", stage: "refining", group: "radar sign-in", agent: "refiner · Claude", updated: "20 min ago" },
      { key: "radar#39", title: "Resize no longer clears the screen on kitty", stage: "deployed", group: "radar sign-in", updated: "2 h ago" },
      { key: "guild#212", title: "Checkout keeps the basket after a failed payment", stage: "checks", group: "guild checkout", agent: "author · Claude", updated: "26 min ago" },
    ],
  },
  render: (args) => (
    <CutPanel>
      <IssueTable {...args} />
    </CutPanel>
  ),
} satisfies Meta<typeof IssueTable>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Click a row, or focus it and press Enter, to select it. */
export const Selecting: Story = {
  render: function Selecting(args) {
    const [selected, setSelected] = useState("radar#51");
    return (
      <CutPanel>
        <IssueTable {...args} selected={selected} onSelect={setSelected} />
      </CutPanel>
    );
  },
};

export const ByStage: Story = {
  args: { groupBy: "stage" },
};

export const ByGroup: Story = {
  args: { groupBy: "group" },
};

/** A narrow table leaves out the Updated column and keeps Agent. */
export const Narrow: Story = {
  decorators: [(Story) => <div style={{ maxWidth: "calc(var(--tm-col-right-wide) + var(--tm-space-6))" }}><Story /></div>],
};

/** Narrower still, it leaves out the Agent column too. */
export const Narrowest: Story = {
  decorators: [(Story) => <div style={{ maxWidth: "var(--tm-col-right-narrow)" }}><Story /></div>],
};

/** With no issues there is no table and no head row. */
export const Empty: Story = {
  args: { issues: [], selected: undefined },
};
