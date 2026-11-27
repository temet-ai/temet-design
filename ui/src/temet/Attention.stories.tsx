import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { AttentionButton, AttentionText, CutPanel } from "@temet-ai/design";

const meta = {
  title: "temet/AttentionButton",
  component: AttentionButton,
  subcomponents: { AttentionText },
  args: { text: "Overturn", size: "small", onClick: fn() },
} satisfies Meta<typeof AttentionButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** An agent's decision with the deadline for overturning it, as in temet-work's Needs you. Switch the attention colour on the toolbar. */
export const DecisionRow: Story = {
  render: (args) => (
    <CutPanel attention padded style={{ maxWidth: 680 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <div>
          <div className="bp6-text-muted bp6-text-small">radar#51 · arbiter · Claude</div>
          <div>Page the channel list 200 at a time instead of loading all</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <AttentionText>Overturn before merge, in about 20 min</AttentionText>
          <AttentionButton {...args} />
        </div>
      </div>
    </CutPanel>
  ),
};
