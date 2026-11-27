import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card, CardList, StatusTag } from "@temet-ai/design";

const meta = {
  title: "Blueprint/CardList",
  component: CardList,
  args: { bordered: true, compact: false },
  render: (args) => (
    <div style={{ width: 560 }}>
      <CardList {...args}>
        <Card interactive>
          <strong>radar#44</strong>{" "}Signing in from radar stores a user token that outlives a restart
        </Card>
        <Card interactive>
          <strong>radar#51</strong>{" "}Slack channel list pages past 1,000 channels
        </Card>
        <Card interactive>
          <strong>radar#47</strong>{" "}Show unread counts per channel in the side bar
        </Card>
      </CardList>
    </div>
  ),
} satisfies Meta<typeof CardList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Compact: Story = { args: { compact: true } };

export const WithStages: Story = {
  render: (args) => (
    <div style={{ width: 560 }}>
      <CardList {...args}>
        <Card interactive style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
          <span><strong>radar#44</strong>{" "}Signing in from radar stores a user token that outlives a restart</span>
          <StatusTag status="inProgress">In review</StatusTag>
        </Card>
        <Card interactive style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
          <span><strong>radar#51</strong>{" "}Slack channel list pages past 1,000 channels</span>
          <StatusTag status="waiting">With arbiter</StatusTag>
        </Card>
        <Card interactive style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
          <span><strong>radar#39</strong>{" "}Resize no longer clears the screen on kitty</span>
          <StatusTag status="passed">Deployed</StatusTag>
        </Card>
      </CardList>
    </div>
  ),
};
