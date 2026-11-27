import type { Meta, StoryObj } from "@storybook/react-vite";
import { KeyComboTag } from "@temet-ai/design";

const meta = {
  title: "Blueprint/KeyComboTag",
  component: KeyComboTag,
  args: { combo: "mod+k" },
} satisfies Meta<typeof KeyComboTag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Minimal: Story = { args: { combo: "shift+o", minimal: true } };

export const IssueKeys: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "max-content max-content", gap: "8px 16px", alignItems: "center" }}>
      <span>Next issue</span><KeyComboTag combo="j" />
      <span>Previous issue</span><KeyComboTag combo="k" />
      <span>Open</span><KeyComboTag combo="o" />
      <span>Command palette</span><KeyComboTag combo="mod+k" />
    </div>
  ),
};
