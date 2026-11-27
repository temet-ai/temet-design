import type { Meta, StoryObj } from "@storybook/react-vite";
import { DocumentOpen, Edit, Duplicate, Undo } from "@blueprintjs/icons";
import { Button, Menu, MenuItem, Popover } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Popover",
  component: Popover,
  args: { placement: "bottom-start" },
  argTypes: { placement: { control: "select", options: ["top", "bottom", "left", "right", "bottom-start", "bottom-end"] } },
  parameters: { docs: { story: { inline: false, height: "260px" } } },
  render: (args) => (
    <div style={{ padding: 24, minHeight: 200 }}>
      <Popover
        {...args}
        content={
          <Menu>
            <MenuItem icon={<DocumentOpen />} text="Open" />
            <MenuItem icon={<Duplicate />} text="Copy key" />
            <MenuItem icon={<Edit />} text="Reassign" />
            <MenuItem icon={<Undo />} text="Overturn decision" />
          </Menu>
        }
      >
        <Button variant="outlined" text="radar#44" />
      </Popover>
    </div>
  ),
} satisfies Meta<typeof Popover>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Opened: Story = { args: { isOpen: true, usePortal: false } };

export const Hover: Story = {
  args: { interactionKind: "hover" },
  render: (args) => (
    <div style={{ padding: 24, minHeight: 120 }}>
      <Popover {...args} content={<div style={{ padding: "var(--tm-space-5)", width: "var(--tm-col-left)" }}>Reviewer, Codex, round 2. 1 point open.</div>}>
        <Button variant="outlined" text="radar#44" />
      </Popover>
    </div>
  ),
};
