import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { EditableText } from "@temet-ai/design";

const meta = {
  title: "Blueprint/EditableText",
  component: EditableText,
  args: { defaultValue: "radar sign-in", placeholder: "Group name", onConfirm: fn() },
  argTypes: { intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"] } },
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
} satisfies Meta<typeof EditableText>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Click the text to edit it. Enter confirms, Escape cancels. */
export const Default: Story = {};

export const Multiline: Story = {
  args: { multiline: true, minLines: 2, defaultValue: "Signing in from radar stores a user token that outlives a restart." },
};

export const Empty: Story = { args: { defaultValue: "" } };

export const Disabled: Story = { args: { disabled: true } };
