import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { TimePicker } from "@temet-ai/design";

const meta = {
  title: "Blueprint/TimePicker",
  component: TimePicker,
  args: { defaultValue: new Date(2026, 10, 27, 14, 20), onChange: fn() },
  argTypes: {
    precision: { control: "inline-radio", options: ["minute", "second", "millisecond"] },
  },
} satisfies Meta<typeof TimePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Reset time of the Claude 5 hour window. */
export const Default: Story = {};

export const WithSeconds: Story = { args: { precision: "second" } };

export const TwelveHour: Story = { args: { useAmPm: true } };

export const ArrowsOnly: Story = { args: { showArrowButtons: true } };

export const Disabled: Story = { args: { disabled: true } };
