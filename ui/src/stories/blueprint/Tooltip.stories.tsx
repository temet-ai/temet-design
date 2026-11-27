import type { Meta, StoryObj } from "@storybook/react-vite";
import { Undo } from "@blueprintjs/icons";
import { Button, Tooltip } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Tooltip",
  component: Tooltip,
  args: { content: "Overturn this decision before the pull request merges", placement: "top" },
  argTypes: { placement: { control: "select", options: ["top", "bottom", "left", "right"] } },
  parameters: { docs: { story: { inline: false, height: "160px" } } },
  render: (args) => (
    <div style={{ padding: "48px 120px" }}>
      <Tooltip {...args}>
        <Button icon={<Undo />} text="Overturn" />
      </Tooltip>
    </div>
  ),
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Open without hover, for a screenshot. */
export const Opened: Story = { args: { isOpen: true, usePortal: false } };

export const Disabled: Story = { args: { disabled: true } };
