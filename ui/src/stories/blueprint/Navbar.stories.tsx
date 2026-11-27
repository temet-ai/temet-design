import type { Meta, StoryObj } from "@storybook/react-vite";
import { Notifications, Search, Cog } from "@blueprintjs/icons";
import { Button, Navbar, NavbarDivider, NavbarGroup, NavbarHeading } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Navbar",
  component: Navbar,
  render: (args) => (
    <Navbar {...args}>
      <NavbarGroup>
        <NavbarHeading>temet-work</NavbarHeading>
        <NavbarDivider />
        <Button variant="minimal" text="Radar" />
        <Button variant="minimal" text="Agents" />
        <Button variant="minimal" text="Machines" />
      </NavbarGroup>
      <NavbarGroup align="right">
        <Button variant="minimal" icon={<Search />} aria-label="Search" />
        <Button variant="minimal" icon={<Notifications />} aria-label="Needs you" />
        <Button variant="minimal" icon={<Cog />} aria-label="Settings" />
      </NavbarGroup>
    </Navbar>
  ),
} satisfies Meta<typeof Navbar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Milestone: Story = {
  render: (args) => (
    <Navbar {...args}>
      <NavbarGroup>
        <NavbarHeading>radar 0.4</NavbarHeading>
        <NavbarDivider />
        <Button variant="minimal" text="Issues" />
        <Button variant="minimal" text="Milestones" />
      </NavbarGroup>
    </Navbar>
  ),
};
