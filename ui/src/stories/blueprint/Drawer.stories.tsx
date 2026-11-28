import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button, DialogBody, Drawer, StatusTag } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Drawer",
  component: Drawer,
  args: { isOpen: true, usePortal: false, title: "Decision on radar#44", icon: "properties", size: 360, position: "right", onClose: () => {} },
  argTypes: { position: { control: "inline-radio", options: ["top", "bottom", "left", "right"] } },
  // The drawer and its backdrop fill the whole view: the story's own window, or the docs frame.
  parameters: { layout: "fullscreen", docs: { story: { inline: false, height: "420px" } } },
  render: (args) => (
    <div style={{ position: "relative", height: "100vh" }}>
      <Drawer {...args}>
        <DialogBody>
          <p>The author stores the token in the system keyring (Secret Service on Linux, Keychain on macOS).</p>
          <div style={{ display: "flex", gap: 8 }}>
            <StatusTag status="passed">Passed</StatusTag>
            <StatusTag status="inProgress">Round 2</StatusTag>
          </div>
        </DialogBody>
      </Drawer>
    </div>
  ),
} satisfies Meta<typeof Drawer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const FromBottom: Story = { args: { position: "bottom", size: 200 } };

export const OpenedByButton: Story = {
  args: { isOpen: false, usePortal: true },
  // Drawn in the docs page itself, so the frame holds only the button and the drawer opens over the page.
  parameters: { layout: "padded", docs: { story: { inline: true, height: "auto" } } },
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button text="Open decision" icon="properties" onClick={() => setOpen(true)} />
        <Drawer {...args} isOpen={open} onClose={() => setOpen(false)}>
          <DialogBody>
            <p>The author stores the token in the system keyring (Secret Service on Linux, Keychain on macOS).</p>
            <StatusTag status="inProgress">Round 2</StatusTag>
          </DialogBody>
        </Drawer>
      </>
    );
  },
};
