import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef } from "react";
import { Button, OverlayToaster, Toast } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Toast",
  component: Toast,
  args: { message: "radar#44 moved to in review", icon: "git-merge", intent: "primary", timeout: 0, onDismiss: () => {} },
  argTypes: { intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"] } },
  parameters: { docs: { story: { inline: false, height: "280px" } } },
} satisfies Meta<typeof Toast>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A toast rendered inside a fixed-height container so a screenshot shows it. */
export const Default: Story = {
  render: (args) => (
    <div style={{ position: "relative", height: 240, width: 480 }}>
      <OverlayToaster usePortal={false} position="top-right">
        <Toast key="toast" {...args} />
      </OverlayToaster>
    </div>
  ),
};

export const Intents: Story = {
  render: () => (
    <div style={{ position: "relative", height: 320, width: 480 }}>
      <OverlayToaster usePortal={false} position="top-right">
        <Toast key="passed" message="Checks passed on radar#44" intent="success" icon="tick-circle" timeout={0} onDismiss={() => {}} />
        <Toast key="slot" message="Slot limit reached on mac" intent="warning" icon="warning-sign" timeout={0} onDismiss={() => {}} />
        <Toast key="failed" message="Checks failed on guild#209" intent="danger" icon="error" timeout={0} onDismiss={() => {}} />
      </OverlayToaster>
    </div>
  ),
};

export const OpenedByButton: Story = {
  render: function Render() {
    const toaster = useRef<OverlayToaster>(null);
    return (
      <>
        <Button
          text="Merge"
          icon="git-merge"
          onClick={() => toaster.current?.show({ message: "radar#44 is merging", icon: "git-merge", intent: "primary" })}
        />
        <OverlayToaster ref={toaster} position="top-right" />
      </>
    );
  },
};
