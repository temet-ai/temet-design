import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { HTMLSelect } from "@temet-ai/design";

const meta = {
  title: "Blueprint/HTMLSelect",
  component: HTMLSelect,
  args: { options: ["omit", "deus", "mac"], onChange: fn() },
  argTypes: { size: { control: "inline-radio", options: ["small", "medium", "large"] } },
} satisfies Meta<typeof HTMLSelect>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLabels: Story = {
  args: { defaultValue: "reviewer", options: [
    { label: "Refiner", value: "refiner" },
    { label: "Author", value: "author" },
    { label: "Reviewer", value: "reviewer" },
    { label: "Arbiter", value: "arbiter" },
  ] },
};

export const Disabled: Story = { args: { disabled: true } };

export const Fill: Story = {
  args: { fill: true, options: ["radar 0.4", "radar 0.5"] },
  decorators: [(Story) => <div style={{ width: 300 }}><Story /></div>],
};

export const Minimal: Story = { args: { minimal: true, options: ["opus", "sonnet", "gpt-5-codex"] } };
