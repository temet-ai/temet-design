import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Switch } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Switch",
  component: Switch,
  args: { label: "Pause agents on omit", onChange: fn() },
  argTypes: { size: { control: "inline-radio", options: ["small", "medium", "large"] } },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <div>
      <Switch label="Notify when an issue waits on me" defaultChecked />
      <Switch label="Merge automatically after checks" />
      <Switch label="Run on mac" disabled />
      <Switch label="Run on deus" disabled defaultChecked />
    </div>
  ),
};

export const InnerLabels: Story = {
  args: { label: "Auto-merge", innerLabel: "Off", innerLabelChecked: "On", defaultChecked: true },
};

export const AlignRight: Story = {
  args: { alignIndicator: "end", label: "Show deployed issues", defaultChecked: true },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};
