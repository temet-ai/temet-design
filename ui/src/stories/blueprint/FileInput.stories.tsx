import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { FileInput } from "@temet-ai/design";

const meta = {
  title: "Blueprint/FileInput",
  component: FileInput,
  args: { text: "Choose a log file", buttonText: "Browse", onInputChange: fn() },
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
} satisfies Meta<typeof FileInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = { args: { text: "radar-44-review.log", hasSelection: true } };

export const Fill: Story = { args: { fill: true } };

export const Disabled: Story = { args: { disabled: true } };
