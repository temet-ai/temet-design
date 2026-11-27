import type { Meta, StoryObj } from "@storybook/react-vite";
import { Radar as RadarScreen } from "./Radar";

const meta = {
  title: "Pages/temet-work radar",
  component: RadarScreen,
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen", a11y: { context: "body" }, options: { showPanel: false } },
} satisfies Meta<typeof RadarScreen>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The radar project in temet-work. */
export const Radar: Story = {};
