import type { Meta, StoryObj } from "@storybook/react-vite";
import { Radar } from "./Radar";

const meta = {
  title: "Pages/temet-work radar",
  component: Radar,
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen", a11y: { context: "body" } },
} satisfies Meta<typeof Radar>;
export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The radar project in temet-work. Click an area label to open or close it, an issue row to show
 * it on the right, a tab to switch the issue's view, and Overturn in Needs you to overturn a
 * decision. Switch the attention colour on the toolbar.
 */
export const Radar1440: Story = { name: "Radar", parameters: { viewport: { defaultViewport: "w1440" } } };
