import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card, CardList, StageTag } from "@temet-ai/design";

const meta = {
  title: "Blueprint/CardList",
  component: CardList,
  args: { bordered: true, compact: false },
} satisfies Meta<typeof CardList>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Issues as a list of cards; each card opens its issue. */
export const Default: Story = {
  render: (args) => (
    <div style={{ width: 560 }}>
      <CardList {...args}>
        <Card interactive>
          <span>
            <strong>radar#44</strong> Signing in from radar stores a user token that outlives a restart
          </span>
        </Card>
        <Card interactive>
          <span>
            <strong>radar#51</strong> Slack channel list pages past 1,000 channels
          </span>
        </Card>
        <Card interactive>
          <span>
            <strong>radar#47</strong> Show unread counts per channel in the side bar
          </span>
        </Card>
      </CardList>
    </div>
  ),
};

export const Compact: Story = { args: { compact: true }, render: Default.render };

/** Each card with the issue's stage on the right. */
export const WithStages: Story = {
  render: (args) => (
    <div style={{ width: 560 }}>
      <CardList {...args}>
        <Card interactive style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
          <span>
            <strong>radar#44</strong> Signing in from radar stores a user token that outlives a restart
          </span>
          <StageTag stage="in review" />
        </Card>
        <Card interactive style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
          <span>
            <strong>radar#51</strong> Slack channel list pages past 1,000 channels
          </span>
          <StageTag stage="with arbiter" />
        </Card>
        <Card interactive style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
          <span>
            <strong>radar#39</strong> Resize no longer clears the screen on kitty
          </span>
          <StageTag stage="deployed" />
        </Card>
      </CardList>
    </div>
  ),
};
