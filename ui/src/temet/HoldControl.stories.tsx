import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { HoldControl } from "@temet-ai/design";

const meta = {
  title: "temet/HoldControl",
  component: HoldControl,
  args: { held: false, onHold: fn(), onResume: fn() },
  // A side column's width, but for the inline form, which a StatusBar holds across the window.
  decorators: [(Story, { args }) => <div style={{ maxWidth: args.inline ? "none" : "var(--tm-col-left)" }}><Story /></div>],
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

/** Inline, as a StatusBar holds it: one line, held for how long (since when on hover), with Resume. */
export const Inline: Story = {
  args: { inline: true, held: true, heldSince: "14:52", heldFor: "38 min" },
};

/** Inline after a failed hold: the note's title after the button, its reason on hover. */
export const InlineFailed: Story = {
  args: { inline: true, failed: "hold", error: "the daemon stopped before it answered" },
};
