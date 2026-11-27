import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { DecisionRow } from "@temet-ai/design";

const meta = {
  title: "temet/DecisionRow",
  component: DecisionRow,
  args: {
    issue: "radar#51",
    by: "arbiter · Claude",
    took: "Page the channel list 200 at a time instead of loading all",
    cost: "high",
    overturnBefore: "merge, in about 20 min",
    onOverturn: fn(),
  },
  decorators: [(Story) => <div style={{ maxWidth: "calc(var(--tm-col-right) * 2)" }}><Story /></div>],
} satisfies Meta<typeof DecisionRow>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A short row: issue, who, cost to undo and deadline above the decision, Overturn at the right. */
export const Short: Story = {};

/** A decision that is cheap to undo has a neutral tag with its own icon. */
export const LowCost: Story = {
  args: { issue: "mike#318", by: "author · Claude", took: "Keep the old /sessions route as a redirect for one release", cost: "low", overturnBefore: "the next release" },
};

export const MediumCost: Story = {
  args: { issue: "radar#44", took: "Refuse to store the token when the keyring is locked", cost: "medium", overturnBefore: "round 2 closes" },
};

/** Without onOverturn the row only states the decision and its deadline. */
export const ReadOnly: Story = {
  args: { onOverturn: undefined },
};

/** Once overturned, the deadline and the button give way to the note. */
export const Overturned: Story = {
  args: { overturned: "Overturned just now" },
};

/** In an issue's pane: when, what was weighed and why, with the action under them. */
export const WithReasons: Story = {
  args: {
    issue: undefined,
    cost: undefined,
    by: "author · Claude",
    at: "10:41",
    took: "Store the token in the system keyring (Secret Service on Linux, Keychain on macOS)",
    weighed: ["Keyring", "Encrypted file in ~/.config", "Ask on every start"],
    why: "Survives restarts, needs no key of our own, and is where other desktop apps keep tokens.",
    overturnBefore: "the pull request merges",
  },
  decorators: [(Story) => <div style={{ maxWidth: "var(--tm-col-right-narrow)" }}><Story /></div>],
};

export const WithReasonsOverturned: Story = {
  args: { ...WithReasons.args, overturned: "Overturned just now" },
  decorators: WithReasons.decorators,
};
