import type { Meta, StoryObj } from "@storybook/react-vite";
import { CompoundTag } from "@temet-ai/design";

const meta = {
  title: "Blueprint/CompoundTag",
  component: CompoundTag,
  args: { leftContent: "model", children: "opus" },
} satisfies Meta<typeof CompoundTag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Minimal: Story = { args: { minimal: true } };

export const AgentFacts: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <CompoundTag leftContent="runtime">Claude</CompoundTag>
      <CompoundTag leftContent="model">gpt-5-codex</CompoundTag>
      <CompoundTag leftContent="machine" icon="desktop">omit</CompoundTag>
      <CompoundTag leftContent="slots" minimal>3 of 4</CompoundTag>
    </div>
  ),
};
