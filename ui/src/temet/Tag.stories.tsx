import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Comparison, EyeOpen, GitMerge, WarningSign } from "@blueprintjs/icons";
import { Tag } from "@temet-ai/design";

const meta = {
  title: "temet/Tag",
  component: Tag,
  args: { minimal: true },
  argTypes: { intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"] } },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Tag {...args} icon={<EyeOpen />}>
      in review
    </Tag>
  ),
};

/** Minimal tags in each intent. The warning tag is outlined: a yellow wash reads olive on the dark ground. */
export const Intents: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Tag minimal>Keyring</Tag>
      <Tag minimal intent="primary">radar 0.4</Tag>
      <Tag minimal intent="success">+184</Tag>
      <Tag minimal intent="warning" icon={<WarningSign />}>
        high to undo
      </Tag>
      <Tag minimal intent="danger">−37</Tag>
    </div>
  ),
};

/** Stage tags in temet-work: an icon for each stage and the stage name. */
export const Stages: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8 }}>
      <Tag minimal icon={<EyeOpen />}>in review</Tag>
      <Tag minimal icon={<Comparison />}>with arbiter</Tag>
      <Tag minimal icon={<GitMerge />}>merging</Tag>
    </div>
  ),
};

/** Options weighed in a decision, removable while editing them. */
export const Removable: Story = {
  args: { minimal: false, onRemove: fn() },
  render: (args) => (
    <div style={{ display: "flex", gap: 8 }}>
      <Tag {...args}>Keyring</Tag>
      <Tag {...args}>Encrypted file in ~/.config</Tag>
    </div>
  ),
};
