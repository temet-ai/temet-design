import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, ButtonGroup, Divider } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Divider",
  component: Divider,
  render: (args) => (
    // In a row the divider has no height of its own; stretching it draws it as a line.
    <div style={{ display: "flex", alignItems: "center", gap: "var(--tm-space-2)" }}>
      <Button variant="minimal" text="Plan" />
      <Divider {...args} style={{ alignSelf: "stretch" }} />
      <Button variant="minimal" text="Pull request" />
      <Divider {...args} style={{ alignSelf: "stretch" }} />
      <Button variant="minimal" text="Review" />
    </div>
  ),
} satisfies Meta<typeof Divider>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Horizontal: Story = {
  render: (args) => (
    <div style={{ width: 320 }}>
      <div>radar 0.4, due 12 Dec</div>
      <Divider {...args} style={{ margin: "8px 0" }} />
      <div>radar 0.5, due 16 Jan</div>
    </div>
  ),
};

export const InButtonGroup: Story = {
  render: (args) => (
    <ButtonGroup>
      <Button text="Open" />
      <Divider {...args} />
      <Button text="Overturn" />
    </ButtonGroup>
  ),
};
