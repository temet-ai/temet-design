import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Minus, Plus } from "@blueprintjs/icons";
import { Button, Collapse } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Collapse",
  component: Collapse,
  args: { isOpen: true },
  render: (args) => (
    <div style={{ width: 420 }}>
      <Collapse {...args}>
        <p>Weighed: keyring, encrypted file in ~/.config, ask on every start. Overturn before the pull request merges.</p>
      </Collapse>
    </div>
  ),
} satisfies Meta<typeof Collapse>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithToggle: Story = {
  args: { isOpen: false },
  render: function Render(args) {
    const [open, setOpen] = useState(args.isOpen ?? false);
    return (
      <div style={{ width: 420 }}>
        <Button
          variant="minimal"
          icon={open ? <Minus /> : <Plus />}
          text="Alternatives weighed"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        />
        <Collapse {...args} isOpen={open}>
          <p>Keyring, encrypted file in ~/.config, ask on every start.</p>
        </Collapse>
      </div>
    );
  },
};

export const OpenWithToggle: Story = {
  args: { isOpen: true },
  render: WithToggle.render,
};
