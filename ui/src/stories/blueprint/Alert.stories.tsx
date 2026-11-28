import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { Alert, Button } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Alert",
  component: Alert,
  args: {
    isOpen: true,
    intent: "primary",
    cancelButtonText: "Cancel",
    confirmButtonText: "Overturn",
    onCancel: fn(),
    onConfirm: fn(),
  },
  parameters: { docs: { story: { inline: false, height: "420px" } } },
  render: (args) => (
    <Alert {...args}>
      <p>Overturning this decision restarts review round 2 on radar#44. The author works on the pull request again.</p>
    </Alert>
  ),
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Merge: Story = {
  args: { confirmButtonText: "Merge" },
  render: (args) => (
    <Alert {...args}>
      <p>Merge radar#44 with squash after CI and one approval.</p>
    </Alert>
  ),
};

export const OpenedByButton: Story = {
  args: { isOpen: false },
  // Drawn in the docs page itself, so the frame holds only the button and the alert opens over the page.
  parameters: { docs: { story: { inline: true, height: "auto" } } },
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button text="Overturn decision" icon="undo" onClick={() => setOpen(true)} />
        <Alert {...args} isOpen={open} onCancel={() => setOpen(false)} onConfirm={() => setOpen(false)}>
          <p>Overturning this decision restarts review round 2 on radar#44.</p>
        </Alert>
      </>
    );
  },
};
