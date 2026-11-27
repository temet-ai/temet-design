import type { Meta, StoryObj } from "@storybook/react-vite";
import { DocumentOpen, Edit, Duplicate, Rocket, Undo } from "@blueprintjs/icons";
import { KeyComboTag, Menu, MenuDivider, MenuItem } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Menu",
  component: Menu,
  args: { size: "medium" },
  argTypes: { size: { control: "inline-radio", options: ["small", "medium", "large"] } },
  decorators: [(Story) => <div style={{ width: 260 }}><Story /></div>],
  render: (args) => (
    <Menu {...args}>
      <MenuItem icon={<DocumentOpen />} text="Open" label="O" />
      <MenuItem icon={<Duplicate />} text="Copy key" label="Y" />
      <MenuItem icon={<Edit />} text="Reassign" label="R" />
      <MenuDivider />
      <MenuItem icon={<Undo />} text="Overturn decision" />
    </Menu>
  ),
} satisfies Meta<typeof Menu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithKeyCombos: Story = {
  render: (args) => (
    <Menu {...args}>
      <MenuItem icon={<DocumentOpen />} text="Open" labelElement={<KeyComboTag combo="o" minimal />} />
      <MenuItem icon={<Edit />} text="Reassign" labelElement={<KeyComboTag combo="mod+r" minimal />} />
      <MenuItem icon={<Undo />} text="Overturn decision" labelElement={<KeyComboTag combo="mod+z" minimal />} />
    </Menu>
  ),
};

export const WithSubmenu: Story = {
  render: (args) => (
    <Menu {...args}>
      <MenuItem icon={<Edit />} text="Reassign to">
        <MenuItem text="author · Claude" />
        <MenuItem text="reviewer · Codex" />
        <MenuItem text="arbiter · Claude" />
      </MenuItem>
      <MenuItem icon={<Rocket />} text="Deploy to staging" disabled />
    </Menu>
  ),
};

export const WithTitle: Story = {
  render: (args) => (
    <Menu {...args}>
      <MenuDivider title="Machines" />
      <MenuItem text="omit" label="3 of 4 slots" />
      <MenuItem text="deus" label="1 of 2 slots" />
      <MenuItem text="mac" label="2 of 2 slots" disabled />
    </Menu>
  ),
};
