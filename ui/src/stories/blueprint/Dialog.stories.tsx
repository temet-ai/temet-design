import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button, Dialog, DialogBody, DialogFooter, FormGroup, HTMLSelect } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Dialog",
  component: Dialog,
  args: { isOpen: true, usePortal: false, title: "Reassign radar#44", icon: "edit", onClose: () => {} },
  // The dialog's backdrop fills the whole view: the story's own window, or the docs frame.
  parameters: { layout: "fullscreen", docs: { story: { inline: false, height: "420px" } } },
  render: (args) => (
    <div style={{ position: "relative", height: "100vh" }}>
      <Dialog {...args}>
        <DialogBody>
          <FormGroup label="Agent" labelFor="agent">
            <HTMLSelect id="agent" fill options={["reviewer · Codex", "author · Claude", "arbiter · Claude"]} />
          </FormGroup>
        </DialogBody>
        <DialogFooter actions={<><Button text="Cancel" /><Button intent="primary" text="Reassign" /></>} />
      </Dialog>
    </div>
  ),
} satisfies Meta<typeof Dialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OpenedByButton: Story = {
  args: { isOpen: false, usePortal: true },
  // Drawn in the docs page itself, so the frame holds only the button and the dialog opens over the page.
  parameters: { layout: "padded", docs: { story: { inline: true, height: "auto" } } },
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button text="Reassign" icon="edit" onClick={() => setOpen(true)} />
        <Dialog {...args} isOpen={open} onClose={() => setOpen(false)}>
          <DialogBody>
            <FormGroup label="Agent" labelFor="agent">
              <HTMLSelect id="agent" fill options={["reviewer · Codex", "author · Claude", "arbiter · Claude"]} />
            </FormGroup>
          </DialogBody>
          <DialogFooter actions={<><Button text="Cancel" onClick={() => setOpen(false)} /><Button intent="primary" text="Reassign" onClick={() => setOpen(false)} /></>} />
        </Dialog>
      </>
    );
  },
};
