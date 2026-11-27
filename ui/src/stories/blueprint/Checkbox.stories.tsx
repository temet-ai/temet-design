import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Checkbox } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Checkbox",
  component: Checkbox,
  args: { label: "Only issues waiting on me", onChange: fn() },
  argTypes: { size: { control: "inline-radio", options: ["small", "medium", "large"] } },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <div>
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Some repositories selected" indeterminate />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled and checked" disabled defaultChecked />
    </div>
  ),
};

/** Parent checkbox over the repositories it controls. */
export const Repositories: Story = {
  render: () => (
    <div>
      <Checkbox label="temet" indeterminate />
      <div style={{ paddingLeft: 24 }}>
        <Checkbox label="radar" defaultChecked />
        <Checkbox label="mike" defaultChecked />
        <Checkbox label="ask-kit" />
        <Checkbox label="tether" />
      </div>
    </div>
  ),
};

export const Inline: Story = {
  args: { inline: true },
  render: (args) => (
    <div>
      <Checkbox {...args} label="radar" defaultChecked />
      <Checkbox {...args} label="mike" />
      <Checkbox {...args} label="tether" />
    </div>
  ),
};
