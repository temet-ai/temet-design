import type { Meta, StoryObj } from "@storybook/react-vite";
import { FormGroup, InputGroup } from "@temet-ai/design";

const meta = {
  title: "Blueprint/FormGroup",
  component: FormGroup,
  args: {
    label: "Branch name",
    labelFor: "branch-name",
    labelInfo: "(required)",
    helperText: "Created from main when the author starts.",
    children: [],
  },
  argTypes: {
    intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"] },
    inline: { control: "boolean" },
  },
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
} satisfies Meta<typeof FormGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <FormGroup {...args}>
      <InputGroup id="branch-name" defaultValue="radar-44-token-lifetime" />
    </FormGroup>
  ),
};

export const Invalid: Story = {
  args: { intent: "danger", helperText: "radar-44 is already used by another branch." },
  render: (args) => (
    <FormGroup {...args}>
      <InputGroup id="branch-name" intent="danger" defaultValue="radar-44" />
    </FormGroup>
  ),
};

export const Inline: Story = {
  args: { inline: true, label: "Machine", labelFor: "machine", labelInfo: undefined, helperText: undefined },
  decorators: [(Story) => <div style={{ width: 420 }}><Story /></div>],
  render: (args) => (
    <FormGroup {...args}>
      <InputGroup id="machine" defaultValue="omit" />
    </FormGroup>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, label: "Reviewer", labelFor: "reviewer", labelInfo: undefined, helperText: "Set by the group." },
  render: (args) => (
    <FormGroup {...args}>
      <InputGroup id="reviewer" disabled defaultValue="reviewer · Codex" />
    </FormGroup>
  ),
};
