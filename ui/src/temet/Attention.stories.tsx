import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { AttentionButton, AttentionText, CutPanel, DecisionRow } from "@temet-ai/design";

const meta = {
  title: "temet/AttentionButton",
  component: AttentionButton,
  subcomponents: { AttentionText },
  args: { text: "Overturn", size: "small", onClick: fn() },
} satisfies Meta<typeof AttentionButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** DecisionRow draws both: the deadline in AttentionText and the AttentionButton, in an attention panel as in temet-work's Needs you. Switch the attention colour on the toolbar. */
export const InADecision: Story = {
  render: () => (
    <CutPanel attention>
      <DecisionRow
        inset
        issue="radar#51"
        by="arbiter · Claude"
        took="Page the channel list 200 at a time instead of loading all"
        overturnBefore="merge, in about 20 min"
        options={[{ id: "all", label: "Load every channel at once" }]}
        onOverturn={() => {}}
      />
    </CutPanel>
  ),
};
