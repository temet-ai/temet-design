import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";
import { fireEvent, within } from "storybook/test";
import { DocumentOpen, Edit, Link as LinkIcon, Undo } from "@blueprintjs/icons";
import { ContextMenu, Menu, MenuDivider, MenuItem } from "@temet-ai/design";

const meta = {
  title: "Blueprint/ContextMenu",
  component: ContextMenu,
  args: { children: undefined },
  parameters: { docs: { story: { inline: false, height: "320px" } } },
  render: (args) => (
    <ContextMenu
      {...args}
      content={
        <Menu>
          <MenuItem icon={<DocumentOpen />} text="Open" />
          <MenuItem icon={<LinkIcon />} text="Copy key" />
          <MenuItem icon={<Edit />} text="Reassign" />
          <MenuDivider />
          <MenuItem icon={<Undo />} text="Overturn decision" />
        </Menu>
      }
    >
      <div style={{ width: 460, padding: 12 }}>radar#44 Signing in from radar stores a user token that outlives a restart</div>
    </ContextMenu>
  ),
} satisfies Meta<typeof ContextMenu>;
export default meta;
type Story = StoryObj<Partial<ComponentProps<typeof ContextMenu>>>;

/** Right-click the row. */
export const Default: Story = {};

/** The menu opened by a right-click at load. */
export const Opened: Story = {
  play: async ({ canvasElement }) => {
    const row = await within(canvasElement).findByText(/radar#44/);
    fireEvent.contextMenu(row, { clientX: 120, clientY: 60 });
  },
};
