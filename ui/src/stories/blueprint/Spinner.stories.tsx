import type { Meta, StoryObj } from "@storybook/react-vite";
import { Spinner } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Spinner",
  component: Spinner,
  args: { size: 32 },
  argTypes: {
    intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"] },
    size: { control: { type: "range", min: 10, max: 100, step: 2 } },
  },
} satisfies Meta<typeof Spinner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithValue: Story = { args: { value: 0.62 } };

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Spinner size={16} />
      <Spinner size={32} />
      <Spinner size={64} />
    </div>
  ),
};

export const Loading: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Spinner size={20} intent="primary" />
      <span>Loading issues from temet-ai/radar</span>
    </div>
  ),
};
