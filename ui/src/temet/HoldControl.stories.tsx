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

/** A hold that failed: the reply under the row, Hold as it was, to send again. A reply that the daemon is already held is no failure: the row shows Held. */
export const Failed: Story = { args: { failed: "hold", error: "the daemon stopped before it answered" } };

/** No daemon answers on its socket: nothing to press. */
export const NotAnswering: Story = { args: { answering: false } };
