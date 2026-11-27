import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Radio, RadioGroup } from "@temet-ai/design";

const meta = {
  title: "Blueprint/RadioGroup",
  component: RadioGroup,
  args: { label: "Runtime", onChange: fn(), defaultValue: "claude" },
  render: (args) => (
    <RadioGroup {...args}>
      <Radio label="Claude" value="claude" />
      <Radio label="Codex" value="codex" />
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Inline: Story = {
  args: { inline: true, label: "Machine", defaultValue: "omit" },
  render: (args) => (
    <RadioGroup {...args}>
      <Radio label="omit" value="omit" />
      <Radio label="deus" value="deus" />
      <Radio label="mac" value="mac" />
    </RadioGroup>
  ),
};

export const Disabled: Story = {
  args: { label: "Model", disabled: true, defaultValue: "opus" },
  render: (args) => (
    <RadioGroup {...args}>
      <Radio label="opus" value="opus" />
      <Radio label="sonnet" value="sonnet" />
      <Radio label="gpt-5-codex" value="gpt-5-codex" />
    </RadioGroup>
  ),
};

export const Options: Story = {
  args: { label: "Role", defaultValue: "reviewer", options: [
    { label: "refiner", value: "refiner" },
    { label: "author", value: "author" },
    { label: "reviewer", value: "reviewer" },
    { label: "arbiter", value: "arbiter" },
  ] },
  render: (args) => <RadioGroup {...args} />,
};
