import type { Meta, StoryObj } from "@storybook/react-vite";
import { HerdrWindow } from "./HerdrWindow";
import { busy } from "./data";

const meta = {
  title: "Herdr/Window",
  component: HerdrWindow,
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen", options: { showPanel: false } },
  decorators: [
    (Story) => (
      <div style={{ height: "100vh", minHeight: 700 }}>
        <Story />
      </div>
    ),
  ],
  args: { sidebarWidth: 330 },
} satisfies Meta<typeof HerdrWindow>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Herdr in layout main-plus with Raster in the sidebar, as on 27 Nov 2026, the sidebar widened to 330 px as in that day's window. */
export const Window: Story = {};

/** A busier day: every agent state, sub-agents, terminals and machines in each state. */
export const Busy: Story = { args: { machines: busy, shown: "temet-work", focused: "author" } };

/** The sidebar narrowed under 160 px, with Raster as a rail. */
export const NarrowSidebar: Story = { args: { sidebarWidth: 64 } };
