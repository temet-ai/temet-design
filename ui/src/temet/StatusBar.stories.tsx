import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { HoldControl, StatusBar } from "@temet-ai/design";

const meta = {
  title: "temet/StatusBar",
  component: StatusBar,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof StatusBar>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The daemon running, with Hold, and how many agents run. */
export const Running: Story = {
  args: {
    start: (
      <>
        <HoldControl inline held={false} onHold={fn()} />
        <span>4 agents · 2 working</span>
      </>
    ),
  },
};

/** The daemon held: since when, for how long, and Resume. */
export const Held: Story = {
  args: {
    start: (
      <>
        <HoldControl inline held heldSince="14:52" heldFor="38 min" onResume={fn()} />
        <span>4 agents · none working</span>
      </>
    ),
  },
};

/** No daemon answers: the bar says so, with nothing to press. */
export const NotAnswering: Story = {
  args: { start: <HoldControl inline held={false} answering={false} /> },
};
