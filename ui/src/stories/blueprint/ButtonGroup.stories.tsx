import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Button, ButtonGroup } from "@temet-ai/design";
import { GitMerge, Refresh, Search, Undo } from "@blueprintjs/icons";

const meta = {
  title: "Blueprint/ButtonGroup",
  component: ButtonGroup,
  args: { variant: "outlined", children: [] },
  argTypes: {
    variant: { control: "inline-radio", options: ["solid", "outlined", "minimal"] },
    size: { control: "inline-radio", options: ["small", "medium", "large"] },
  },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button icon={<Refresh />} text="Re-run checks" onClick={fn()} />
      <Button icon={<Search />} text="Find" onClick={fn()} />
      <Button icon={<GitMerge />} text="Merge" onClick={fn()} />
    </ButtonGroup>
  ),
} satisfies Meta<typeof ButtonGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Vertical: Story = { args: { vertical: true } };

/** Fills the width of its container, for a toolbar over a narrow panel. */
export const Fill: Story = {
  args: { fill: true },
  decorators: [(Story) => <div style={{ width: 420 }}><Story /></div>],
};

export const Minimal: Story = {
  args: { variant: "minimal" },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button icon={<Undo />} text="Overturn" onClick={fn()} />
      <Button icon={<Refresh />} text="Re-run" onClick={fn()} />
    </ButtonGroup>
  ),
};
