import type { Meta, StoryObj } from "@storybook/react-vite";
import { CheckList } from "@temet-ai/design";

const meta = {
  title: "temet/CheckList",
  component: CheckList,
  args: {
    checks: [
      { doneWhen: "Signing in stores a user token in the system keyring", provenBy: "cargo nextest run -p radar-slack sign_in", status: "passed" },
      { doneWhen: "The token is read back after radar restarts", provenBy: "restart radar, open #general", status: "running" },
      { doneWhen: "A revoked token sends the user back to sign-in", provenBy: "cargo nextest run -p radar-slack revoked", status: "waiting" },
    ],
  },
  decorators: [(Story) => <div style={{ maxWidth: "var(--tm-col-right)" }}><Story /></div>],
} satisfies Meta<typeof CheckList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** A failed check, and a status word replaced with the run's time. */
export const FailedAndTimed: Story = {
  args: {
    checks: [
      { doneWhen: "Signing in stores a user token in the system keyring", provenBy: "cargo nextest run -p radar-slack sign_in", status: "passed", statusText: "Passed in 41 s" },
      { doneWhen: "A revoked token sends the user back to sign-in", provenBy: "cargo nextest run -p radar-slack revoked", status: "failed" },
    ],
  },
};

export const NoChecks: Story = {
  args: { checks: [] },
};
