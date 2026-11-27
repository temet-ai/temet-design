import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { DocumentOpen, Duplicate, Edit, Rocket, Undo } from "@blueprintjs/icons";
import { Menu, MenuItem } from "@temet-ai/design";

const meta = {
  title: "Blueprint/MenuItem",
  component: MenuItem,
  args: { text: "Reassign", icon: <Edit />, label: "R", onClick: fn() },
  argTypes: {
    intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"] },
  },
  // A menu fills its row; in an app it sits in a popover. The left column's width keeps it that size.
  decorators: [(Story) => <div style={{ width: "var(--tm-col-left)" }}><Story /></div>],
  render: (args) => (
    <Menu>
      <MenuItem {...args} />
    </Menu>
  ),
} satisfies Meta<typeof MenuItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The item for the row the keyboard or the open submenu is on. */
export const Active: Story = { args: { text: "Open", icon: <DocumentOpen />, label: "O", active: true } };

/** A state the item is in, such as the current sort order. */
export const Selected: Story = { args: { text: "Copy key", icon: <Duplicate />, label: "Y", roleStructure: "listoption", selected: true } };

export const Danger: Story = { args: { text: "Overturn decision", icon: <Undo />, label: undefined, intent: "danger" } };

export const Disabled: Story = { args: { text: "Deploy to staging", icon: <Rocket />, label: undefined, disabled: true } };

/** Children make a submenu; Blueprint's caret marks that it opens. */
export const WithSubmenu: Story = {
  args: { text: "Reassign to", label: undefined },
  render: (args) => (
    <Menu>
      <MenuItem {...args}>
        <MenuItem text="author · Claude" />
        <MenuItem text="reviewer · Codex" />
        <MenuItem text="arbiter · Claude" />
      </MenuItem>
    </Menu>
  ),
};
