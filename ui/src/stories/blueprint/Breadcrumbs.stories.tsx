import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Breadcrumbs } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Breadcrumbs",
  component: Breadcrumbs,
  args: { items: [{ text: "temet", onClick: fn() }, { text: "radar", onClick: fn() }, { text: "radar#44" }] },
} satisfies Meta<typeof Breadcrumbs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Items that do not fit collapse into an overflow menu. */
export const Collapsed: Story = {
  args: {
    items: [
      { text: "temet", onClick: fn() },
      { text: "radar", onClick: fn() },
      { text: "radar 0.4", onClick: fn() },
      { text: "radar#44", onClick: fn() },
      { text: "Decisions" },
    ],
    collapseFrom: "start",
    minVisibleItems: 2,
  },
  decorators: [(Story) => <div style={{ width: 200 }}><Story /></div>],
};
