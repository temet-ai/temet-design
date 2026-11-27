import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Add, GitMerge, Refresh, Undo } from "@blueprintjs/icons";
import { Button } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Button",
  component: Button,
  args: { text: "Merge", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["solid", "outlined", "minimal"] },
    intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"] },
    size: { control: "inline-radio", options: ["small", "medium", "large"] },
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The primary button takes the accent fill. One primary action per view. */
export const Primary: Story = { args: { intent: "primary", icon: <GitMerge />, text: "Merge" } };

/** Solid, outlined and minimal, from loudest to quietest. */
export const Variants: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 8 }}>
      <Button {...args} intent="primary" icon={<GitMerge />} text="Merge" />
      <Button {...args} variant="outlined" icon={<Refresh />} text="Re-run checks" />
      <Button {...args} variant="minimal" icon={<Add />} text="New issue" />
    </div>
  ),
};

/** Intents in the temet theme: primary is magenta, success blue, warning yellow, danger red. */
export const Intents: Story = {
  render: (args) => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, max-content)", gap: 8 }}>
      {(["solid", "outlined", "minimal"] as const).flatMap((variant) =>
        (["none", "primary", "success", "warning", "danger"] as const).map((intent) => (
          <Button key={variant + intent} {...args} variant={variant} intent={intent} text={intent === "none" ? "Default" : intent[0].toUpperCase() + intent.slice(1)} />
        )),
      )}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <Button {...args} size="small" icon={<Undo />} text="Overturn" />
      <Button {...args} size="medium" icon={<Undo />} text="Overturn" />
      <Button {...args} size="large" icon={<Undo />} text="Overturn" />
    </div>
  ),
};

export const States: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 8 }}>
      <Button {...args} loading text="Merge" intent="primary" />
      <Button {...args} disabled text="Merge" intent="primary" />
      <Button {...args} active text="Milestone" variant="outlined" />
    </div>
  ),
};

/** Hover, focus and pressed, all at once (storybook-addon-pseudo-states). */
export const PseudoStates: Story = {
  parameters: { pseudo: { hover: ["#hover"], focusVisible: ["#focus"], active: ["#active"] } },
  render: (args) => (
    <div style={{ display: "flex", gap: 8 }}>
      <Button {...args} id="hover" intent="primary" text="Hover" />
      <Button {...args} id="focus" intent="primary" text="Focus" />
      <Button {...args} id="active" intent="primary" text="Pressed" />
    </div>
  ),
};
