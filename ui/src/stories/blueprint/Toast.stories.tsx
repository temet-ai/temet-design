import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef } from "react";
import { Notifications } from "@blueprintjs/icons";
import { Button, OverlayToaster, Toast } from "@temet-ai/design";

/** How long a toast stays, from --tm-d-toast, which the browser may give in s or ms; without it the toast stays until dismissed. */
const toastTimeout = () => {
  const v = getComputedStyle(document.documentElement).getPropertyValue("--tm-d-toast").trim();
  return (parseFloat(v) || 0) * (v.endsWith("ms") ? 1 : v.endsWith("s") ? 1000 : 1);
};

const meta = {
  title: "Blueprint/Toast",
  component: Toast,
  args: { message: "Overturned on radar#51: page the channel list", icon: <Notifications />, timeout: 0, onDismiss: () => {} },
  argTypes: {
    intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"], description: "Colours the icon and the border; the toast keeps the theme's toast surface." },
    message: { description: "What happened, in a few words." },
    icon: { description: "An icon name drawn before the message." },
    timeout: { description: "Milliseconds before it closes by itself; 0 keeps it until dismissed." },
    onDismiss: { description: "Called when it closes, by timeout or by its close button." },
  },
  parameters: { docs: { story: { inline: false, height: "280px" } } },
} satisfies Meta<typeof Toast>;
export default meta;
type Story = StoryObj<typeof meta>;

/** One toast, shown in place and kept open; OpenedByButton closes after --tm-d-toast. */
export const Default: Story = {
  render: (args) => (
    <div style={{ paddingTop: 16, width: "min(480px, 100%)" }}>
      <div style={{ position: "relative", height: 240 }}>
      <OverlayToaster usePortal={false} position="top-right">
        <Toast key="toast" {...args} />
      </OverlayToaster>
      </div>
    </div>
  ),
};

export const Intents: Story = {
  render: () => (
    <div style={{ paddingTop: 16, width: "min(480px, 100%)" }}>
      <div style={{ position: "relative", height: 320 }}>
      <OverlayToaster usePortal={false} position="top-right">
        <Toast key="review" message="radar#44 moved to in review" intent="primary" icon="git-merge" timeout={0} onDismiss={() => {}} />
        <Toast key="passed" message="Checks passed on radar#44" intent="success" icon="tick-circle" timeout={0} onDismiss={() => {}} />
        <Toast key="slot" message="Slot limit reached on mac" intent="warning" icon="warning-sign" timeout={0} onDismiss={() => {}} />
        <Toast key="failed" message="Checks failed on guild#209" intent="danger" icon="error" timeout={0} onDismiss={() => {}} />
      </OverlayToaster>
      </div>
    </div>
  ),
};

export const OpenedByButton: Story = {
  render: function Render() {
    const toaster = useRef<OverlayToaster>(null);
    return (
      <>
        <Button
          text="Overturn"
          icon="undo"
          onClick={() => toaster.current?.show({ message: "Overturned on radar#51: page the channel list", icon: <Notifications />, timeout: toastTimeout() })}
        />
        <OverlayToaster ref={toaster} position="bottom-right" />
      </>
    );
  },
};
