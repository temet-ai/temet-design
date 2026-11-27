import { useState } from "react";
import { GitRepo } from "@blueprintjs/icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { TagInput } from "@temet-ai/design";

const meta = {
  title: "Blueprint/TagInput",
  component: TagInput,
  args: { values: ["radar", "mike"], placeholder: "Add repository", onChange: fn() },
  argTypes: { intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"] } },
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
  render: function Render(args) {
    const [values, setValues] = useState<React.ReactNode[]>([...args.values]);
    return <TagInput {...args} values={values} onChange={(next) => { setValues(next); args.onChange?.(next); }} />;
  },
} satisfies Meta<typeof TagInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = { args: { values: [], placeholder: "Add reviewer" } };

export const Many: Story = {
  args: { values: ["radar", "mike", "ask-kit", "tether", "guild-ui", "guild-api", "guild-base"], placeholder: "Add repository" },
};

export const Disabled: Story = { args: { disabled: true } };

export const LeftIcon: Story = { args: { leftIcon: <GitRepo />, values: ["guild-ui", "guild-api"] } };
