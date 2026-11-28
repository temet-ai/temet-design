import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { HoldControl } from "@temet-ai/design";

const meta = {
  title: "temet/HoldControl",
  component: HoldControl,
  args: { held: false, onHold: fn(), onResume: fn() },
  decorators: [(Story) => <div style={{ maxWidth: "var(--tm-col-left)" }}><Story /></div>],
} satisfies Meta<typeof HoldControl>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Running: its status and Hold. */
export const Running: Story = {};

/** Hold pressed: busy until the daemon answers. */
export const Holding: Story = { args: { pending: "hold" } };

/** Held: since when and how long, and Resume. */
export const Held: Story = { args: { held: true, heldSince: "14:52", heldFor: "38 min" } };

/** Resume pressed: busy until the daemon answers. */
export const Resuming: Story = { args: { held: true, heldSince: "14:52", heldFor: "38 min", pending: "resume" } };

/** Refused: the daemon's reply under the row, the button as it was. */
export const Refused: Story = { args: { error: "the daemon is already held, since 14:52; temet-work resume lifts the hold" } };

/** No daemon answers on its socket: nothing to press. */
export const NotAnswering: Story = { args: { answering: false } };
