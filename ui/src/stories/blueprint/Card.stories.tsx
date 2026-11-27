import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Button, Card, CutPanel, StatusTag, Tag } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Card",
  component: Card,
  args: { interactive: false, onClick: fn() },
  argTypes: { elevation: { control: "inline-radio", options: [0, 1, 2, 3, 4] } },
  render: (args) => (
    <div style={{ width: 360 }}>
      <Card {...args}>
        <strong>radar#44</strong>
        <div>Signing in from radar stores a user token that outlives a restart</div>
      </Card>
    </div>
  ),
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** An interactive card highlights on hover and takes focus; use it when the whole card opens something. */
export const Interactive: Story = { args: { interactive: true } };

/** Inside a CutPanel the card loses its own border and takes the panel's cut corners. */
export const InCutPanel: Story = {
  render: () => (
    <div style={{ width: 400 }}>
      <CutPanel>
        <Card>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
            <strong>radar#51</strong>
            <StatusTag status="inProgress">With arbiter</StatusTag>
            <Tag>Claude</Tag>
          </div>
          <div style={{ marginBottom: 8 }}>Slack channel list pages past 1,000 channels</div>
          <Button size="small" variant="outlined" text="Open" />
        </Card>
      </CutPanel>
    </div>
  ),
};
