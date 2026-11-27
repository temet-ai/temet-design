import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef } from "react";
import { GitMerge } from "@blueprintjs/icons";
import { Button, OverlayToaster } from "@temet-ai/design";

const meta = {
  title: "Blueprint/OverlayToaster",
  component: OverlayToaster,
  args: { position: "top-right", maxToasts: 3 },
  argTypes: {
    position: {
      control: "select",
      options: ["top", "top-left", "top-right", "bottom", "bottom-left", "bottom-right"],
    },
  },
  parameters: { docs: { story: { inline: false, height: "280px" } } },
  render: function Render(args) {
    const toaster = useRef<OverlayToaster>(null);
    return (
      <>
        <Button
          text="Merge"
          icon={<GitMerge />}
          onClick={() => toaster.current?.show({ message: "radar#44 is merging", icon: "git-merge", intent: "primary" })}
        />
        <OverlayToaster {...args} ref={toaster} />
      </>
    );
  },
} satisfies Meta<typeof OverlayToaster>;
export default meta;
type Story = StoryObj<typeof meta>;

/** One toaster per app; each press of Merge adds a toast, up to `maxToasts`. */
export const Default: Story = {};

export const BottomLeft: Story = { args: { position: "bottom-left" } };
