import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { NumericInput } from "@temet-ai/design";

const meta = {
  title: "Blueprint/NumericInput",
  component: NumericInput,
  args: { defaultValue: 3, min: 1, max: 6, onValueChange: fn() },
  argTypes: {
    buttonPosition: { control: "inline-radio", options: ["right", "left", "none"] },
    intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"] },
  },
  decorators: [(Story) => <div style={{ width: 160 }}><Story /></div>],
} satisfies Meta<typeof NumericInput>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Build slots on a machine. */
export const Default: Story = { args: { placeholder: "Build slots" } };

export const ButtonsLeft: Story = { args: { buttonPosition: "left" } };

export const NoButtons: Story = { args: { buttonPosition: "none", defaultValue: 62, min: 0, max: 100, placeholder: "Percent used" } };

export const Disabled: Story = { args: { disabled: true } };
