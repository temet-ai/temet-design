import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { SendButton } from "@temet-ai/design";

const meta = {
  title: "temet/SendButton",
  component: SendButton,
  args: { onClick: fn(), item: "the check" },
} satisfies Meta<typeof SendButton>;
export default meta;
type Story = StoryObj<typeof meta>;

/** At the end of a row, before or after the row's status. */
export const Default: Story = {};
