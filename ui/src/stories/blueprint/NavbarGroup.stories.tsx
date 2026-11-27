import type { Meta, StoryObj } from "@storybook/react-vite";
import { Cog, Notifications, Search } from "@blueprintjs/icons";
import { Button, Navbar, NavbarDivider, NavbarGroup, NavbarHeading } from "@temet-ai/design";

const meta = {
  title: "Blueprint/NavbarGroup",
  component: NavbarGroup,
  args: { align: "left" },
  argTypes: {
    align: { control: "inline-radio", options: ["left", "right"] },
  },
  render: (args) => (
    <Navbar>
      <NavbarGroup {...args}>
        <NavbarHeading>temet-work</NavbarHeading>
        <NavbarDivider />
        <Button variant="minimal" text="Radar" />
        <Button variant="minimal" text="Agents" />
        <Button variant="minimal" text="Machines" />
      </NavbarGroup>
    </Navbar>
  ),
} satisfies Meta<typeof NavbarGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Left: Story = {};

/** A right-aligned group holds the icon buttons at the end of the bar. */
export const Right: Story = {
  args: { align: "right" },
  render: (args) => (
    <Navbar>
      <NavbarGroup>
        <NavbarHeading>temet-work</NavbarHeading>
      </NavbarGroup>
      <NavbarGroup {...args}>
        <Button variant="minimal" icon={<Search />} aria-label="Search" />
        <Button variant="minimal" icon={<Notifications />} aria-label="Needs you" />
        <Button variant="minimal" icon={<Cog />} aria-label="Settings" />
      </NavbarGroup>
    </Navbar>
  ),
};
