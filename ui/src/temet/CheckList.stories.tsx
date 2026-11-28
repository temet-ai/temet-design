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

/** Most checks in one state: a line over the list says it once, and only the check in another state has a tag. */
export const MostlyWaiting: Story = {
  args: {
    checks: [
      { doneWhen: "Signing in stores a user token in the system keyring", provenBy: "cargo nextest run -p radar-slack sign_in", status: "passed" },
      { doneWhen: "The token is read back after radar restarts", provenBy: "restart radar, open #general", status: "waiting" },
      { doneWhen: "A revoked token sends the user back to sign-in", provenBy: "cargo nextest run -p radar-slack revoked", status: "waiting" },
      { doneWhen: "A locked keyring stops sign-in with a message", provenBy: "cargo nextest run -p radar-slack locked", status: "waiting" },
      { doneWhen: "Two workspaces keep two tokens", provenBy: "cargo nextest run -p radar-slack two_workspaces", status: "waiting" },
      { doneWhen: "Signing out removes the token", provenBy: "cargo nextest run -p radar-slack sign_out", status: "waiting" },
      { doneWhen: "No token is written to the config file", provenBy: "grep for token in ~/.config/radar", status: "waiting" },
      { doneWhen: "The keyring prompt names radar", provenBy: "sign in on a fresh account and read the prompt", status: "waiting" },
    ],
  },
};

export const NoChecks: Story = {
  args: { checks: [] },
};

/** A plan written before any check has run: no status tags, and the summary says so. */
export const NotRunYet: Story = {
  args: {
    checks: [
      { doneWhen: "Night lamps switch on when the tower's own light sensor reads below the level its operator set.", provenBy: "cargo nextest run -p clacks-lamps sensor_switches_on" },
      { doneWhen: "A failed sensor leaves the lamps on the clock, never on all day or off all night.", provenBy: "cargo nextest run -p clacks-lamps failed_sensor_uses_clock" },
    ],
  },
};

/** Long checks show three lines of done-when and two of proven-by; plus opens one whole, minus closes it. */
export const LongChecks: Story = {
  args: {
    checks: [
      {
        doneWhen:
          "A message sent from Ankh-Morpork to Genua over the eight towers of the coast line arrives with the X-Clacks-Overhead field exactly as the sending tower set it: the same value, in the same position in the header, with no extra spaces and no second copy of the field. This holds when the message is rerouted by the Hub after it has left the first tower, when it waits at any tower during fog and is sent on later, and when a tower on the way restarts while the message is in its queue.",
        provenBy: "cargo nextest run -p clacks-network overhead_survives_eight_towers overhead_survives_reroute overhead_survives_fog overhead_survives_restart overhead_survives_signal_box",
        status: "passed",
      },
      {
        doneWhen:
          "The relay's log line for a hop shows the overhead at debug level and is absent at info. At info a tower's log grows by no more lines per message than it did before the change, measured over an hour of the recorded Ankh-Morpork traffic replayed through a test tower.",
        provenBy: "scripts/replay-traffic --line ankh-morpork --hours 1 --level info, then compare line counts with the run on main; the counts must match to the line",
        status: "waiting",
      },
      { doneWhen: "No setting turns the copy off on any tower.", provenBy: "grep for overhead in the tower config schema finds no key", status: "passed" },
    ],
  },
};
