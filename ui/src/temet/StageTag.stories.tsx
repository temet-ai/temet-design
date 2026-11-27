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

/** Every stage, in the order an issue goes through them. */
export const AllStages: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <StageTag stage="refining" />
      <StageTag stage="working" />
      <StageTag stage="in review" />
      <StageTag stage="with arbiter" />
      <StageTag stage="checks" />
      <StageTag stage="merging" />
      <StageTag stage="deployed" />
    </div>
  ),
};
