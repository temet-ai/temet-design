import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { SegmentedControl } from "@temet-ai/design";

const meta = {
  title: "Blueprint/SegmentedControl",
  component: SegmentedControl,
  args: {
    options: [
      { label: "Milestone", value: "milestone" },
      { label: "Stage", value: "stage" },
      { label: "Group", value: "group" },
    ],
    defaultValue: "milestone",
    inline: true,
    onValueChange: fn(),
  },
  argTypes: {
    intent: { control: "inline-radio", options: ["none", "primary"] },
    size: { control: "inline-radio", options: ["small", "medium", "large"] },
  },
} satisfies Meta<typeof SegmentedControl>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Primary: Story = { args: { intent: "primary", defaultValue: "stage" } };

export const Small: Story = { args: { size: "small", defaultValue: "group" } };

/** Labelled the way the issue list uses it. */
export const GroupBy: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <span>Group by</span>
      <SegmentedControl {...args} />
    </div>
  ),
};

export const Fill: Story = {
  args: { fill: true, inline: false, options: [{ label: "Working", value: "w" }, { label: "In review", value: "r" }, { label: "With arbiter", value: "a" }, { label: "Deployed", value: "d" }], defaultValue: "r" },
  decorators: [(Story) => <div style={{ width: 460 }}><Story /></div>],
};
