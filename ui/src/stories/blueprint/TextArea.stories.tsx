import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { TextArea } from "@temet-ai/design";

const meta = {
  title: "Blueprint/TextArea",
  component: TextArea,
  args: { placeholder: "Why are you overturning this decision?", fill: true, rows: 3, onChange: fn() },
  argTypes: {
    intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"] },
    size: { control: "inline-radio", options: ["small", "medium", "large"] },
  },
  decorators: [(Story) => <div style={{ width: 400 }}><Story /></div>],
} satisfies Meta<typeof TextArea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = {
  args: { fill: true, defaultValue: "The token is written to disk on sign-in and never cleared on sign-out." },
};

/** Grows with its content. */
export const AutoResize: Story = { args: { autoResize: true, fill: true, defaultValue: "Reproduce: sign in, restart radar, open settings.\nThe token is still there." } };

export const Invalid: Story = { args: { intent: "danger", defaultValue: "" } };
