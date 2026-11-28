import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { motion, NeedsYou } from "@temet-ai/design";

const meta = {
  title: "temet/NeedsYou",
  component: NeedsYou,
  args: {
    note: "4, costliest to undo first",
    onOverturn: fn(),
    decisions: [
      { id: "1", issue: "radar#51", by: "arbiter · Claude", took: "Page the channel list 200 at a time instead of loading all", cost: "high", overturnBefore: "merge, in about 20 min", options: [{ id: "all", label: "Load every channel at once" }] },
      { id: "2", issue: "guild#209", by: "reviewer · Claude", took: "Skip the flaky checkout end-to-end test for this pull request", cost: "high", overturnBefore: "deploy to staging", options: [{ id: "fix", label: "Fix the test before merging" }] },
      { id: "3", issue: "radar#44", by: "arbiter · Claude", took: "Refuse to store the token when the keyring is locked", cost: "medium", overturnBefore: "round 2 closes", options: [{ id: "file", label: "Fall back to a file" }] },
      { id: "4", issue: "mike#318", by: "author · Claude", took: "Keep the old /sessions route as a redirect for one release", cost: "low", overturnBefore: "the next release", options: [{ id: "remove", label: "Remove the old /sessions route now" }] },
    ],
  },
} satisfies Meta<typeof NeedsYou>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** At the width of the middle column on a 1214 px screen, the line above each decision wraps. */
export const Narrow: Story = {
  decorators: [(Story) => <div style={{ maxWidth: "var(--tm-col-right-wide)" }}><Story /></div>],
};

/** Once an overturn is confirmed, the app closes the row with motion.collapse, then drops the decision. */
export const Overturning: Story = {
  render: function Needs(args) {
    const [decisions, setDecisions] = useState(args.decisions);
    return (
      <NeedsYou
        {...args}
        buildUp
        note={`${decisions.length}, costliest to undo first`}
        decisions={decisions}
        onOverturn={(decision, row) => {
          motion.collapse(row, false).finished.then(() => setDecisions((list) => list.filter((d) => d.id !== decision.id)));
        }}
      />
    );
  },
};
