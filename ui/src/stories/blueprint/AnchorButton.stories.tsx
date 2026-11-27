import type { Meta, StoryObj } from "@storybook/react-vite";
import { Share } from "@blueprintjs/icons";
import { AnchorButton } from "@temet-ai/design";

const meta = {
  title: "Blueprint/AnchorButton",
  component: AnchorButton,
  args: { text: "Open radar#44", href: "https://github.com/temet-ai/radar/issues/44", target: "_blank" },
  argTypes: {
    variant: { control: "inline-radio", options: ["solid", "outlined", "minimal"] },
    intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"] },
  },
} satisfies Meta<typeof AnchorButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** A link that looks like a button, for navigation to another page or app. */
export const WithIcon: Story = { args: { variant: "outlined", endIcon: <Share />, text: "Open in GitHub" } };

export const Disabled: Story = { args: { disabled: true, variant: "outlined", text: "Open pull request" } };

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 8 }}>
      <AnchorButton {...args} intent="primary" text="Open radar#44" />
      <AnchorButton {...args} variant="outlined" text="Open mike#318" />
      <AnchorButton {...args} variant="minimal" text="Open guild#209" />
    </div>
  ),
};
