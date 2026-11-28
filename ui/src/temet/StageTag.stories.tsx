import type { Meta, StoryObj } from "@storybook/react-vite";
import { StageTag, STAGE_NAMES } from "@temet-ai/design";

const meta = {
  title: "temet/StageTag",
  component: StageTag,
  args: { stage: "in review" },
  argTypes: { stage: { control: "select", options: STAGE_NAMES } },
} satisfies Meta<typeof StageTag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Every stage, in the daemon's order. */
export const AllStages: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <StageTag stage="new" />
      <StageTag stage="refining" />
      <StageTag stage="ready" />
      <StageTag stage="working" />
      <StageTag stage="in review" />
      <StageTag stage="fixing" />
      <StageTag stage="with arbiter" />
      <StageTag stage="merging" />
      <StageTag stage="deploying" />
      <StageTag stage="verifying" />
      <StageTag stage="done" />
    </div>
  ),
};

/** The three stages that count review rounds, with the round, as in an issue's header. */
export const WithRound: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <StageTag stage="in review" round={2} />
      <StageTag stage="fixing" round={1} />
      <StageTag stage="with arbiter" round={3} />
    </div>
  ),
};
