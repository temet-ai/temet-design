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
    options: [
      { id: "all", label: "Load every channel at once" },
      { id: "page-1000", label: "Page the channel list 1,000 at a time" },
    ],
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
  args: { issue: "mike#318", by: "author · Claude", took: "Keep the old /sessions route as a redirect for one release", cost: "low", options: [{ id: "remove", label: "Remove the old /sessions route now" }], overturnBefore: "the next release" },
};

export const MediumCost: Story = {
  args: { issue: "radar#44", took: "Refuse to store the token when the keyring is locked", cost: "medium", options: [{ id: "file", label: "Fall back to a file" }], overturnBefore: "round 2 closes" },
};

/** Overturn opens the confirm. Its Overturn button is disabled until an option and a reason are given. */
export const Overturning: Story = {
  args: { defaultDraft: {} },
};

/** An option alone is not enough. */
export const OverturnOptionChosen: Story = {
  args: { defaultDraft: { option: "page-1000" } },
};

/** With an option and a reason, Overturn can be pressed. */
export const OverturnReady: Story = {
  args: { defaultDraft: { option: "page-1000", reason: "200 at a time makes five requests where one would do." } },
};

/** With no other option to switch to, there is no button. */
export const NoOptions: Story = {
  args: { options: undefined },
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
    options: [
      { id: "file", label: "Encrypted file in ~/.config" },
      { id: "ask", label: "Ask on every start" },
    ],
    overturnBefore: "the pull request merges",
  },
  decorators: [(Story) => <div style={{ maxWidth: "var(--tm-col-right-narrow)" }}><Story /></div>],
};

/** In the pane the confirm opens under the reasons and the deadline. */
export const WithReasonsOverturning: Story = {
  args: { ...WithReasons.args, defaultDraft: {} },
  decorators: WithReasons.decorators,
};

export const WithReasonsOverturned: Story = {
  args: { ...WithReasons.args, overturned: "Overturned just now" },
  decorators: WithReasons.decorators,
};

const question = {
  issue: undefined,
  by: "refiner-66",
  cost: "low" as const,
  question: "How many towers should the end-to-end test send a message through?",
  took: "8",
  why: "Four is the smallest count that shows the bug, but the Ankh-Morpork to Genua line has eight towers and is the longest in use. Eight covers both without making the test slower than the rest of the suite; twelve added forty seconds and covered no line that exists.",
  options: [
    { id: "1", label: "4" },
    { id: "3", label: "12" },
  ],
  overturnBefore: "merge",
};
const reason = "The Überwald line has twelve towers from next month, so the test should cover it.";

/** With the agent's question: the question is the title, then what it took, the other options and why. An answer such as "8" reads only with its question. */
export const WithQuestion: Story = {
  args: question,
  decorators: [(Story) => <div style={{ maxWidth: "var(--tm-col-right)" }}><Story /></div>],
};

/** The confirm under a question. Escape or Cancel closes it; Overturn waits for an option and a reason. */
export const WithQuestionOverturning: Story = { args: { ...question, defaultDraft: {} }, decorators: WithQuestion.decorators };

/** With one other option there is nothing to pick: it starts chosen and only the reason is asked for. */
export const OneOtherOption: Story = {
  args: {
    ...question,
    question: "Should the fix ship behind a setting so a tower can turn it off?",
    took: "No setting",
    cost: "medium",
    why: "A setting would let one tower drop the overhead again, which is the bug.",
    options: [{ id: "1", label: "Yes, on by default" }],
    defaultDraft: {},
  },
  decorators: WithQuestion.decorators,
};

/** While the app sends it: the controls are disabled and the button is busy. */
export const Sending: Story = { args: { ...question, defaultDraft: { option: "3", reason }, pending: true }, decorators: WithQuestion.decorators };

/** The send failed: the daemon's reply above the buttons, the option and reason kept, so Overturn sends again. */
export const NotSent: Story = {
  args: {
    ...question,
    defaultDraft: { option: "3", reason },
    error: "No temet-work daemon answers at ~/.local/state/temet-work/daemon.sock. Start the daemon, then press Overturn again.",
  },
  decorators: WithQuestion.decorators,
};

/** Sent: what it was switched to and why, in place of the deadline and the button. */
export const Sent: Story = {
  args: { ...question, overturned: "Overturned just now", overturnedTo: "12", overturnReason: reason },
  decorators: WithQuestion.decorators,
};
