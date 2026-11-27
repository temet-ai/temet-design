import type { Meta, StoryObj } from "@storybook/react-vite";
import { Search } from "@blueprintjs/icons";
import { Button, ControlGroup, HTMLSelect, InputGroup } from "@temet-ai/design";

const meta = {
  title: "Blueprint/ControlGroup",
  component: ControlGroup,
  render: (args) => (
    <ControlGroup {...args}>
      <HTMLSelect options={["Issue", "Agent", "Machine"]} />
      <InputGroup placeholder="Search" leftIcon={<Search />} />
      <Button icon={<Search />} text="Find" />
    </ControlGroup>
  ),
} satisfies Meta<typeof ControlGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Fill: Story = {
  args: { fill: true },
  decorators: [(Story) => <div style={{ width: 520 }}><Story /></div>],
};

export const Vertical: Story = {
  args: { vertical: true },
  decorators: [(Story) => <div style={{ width: 280 }}><Story /></div>],
};
