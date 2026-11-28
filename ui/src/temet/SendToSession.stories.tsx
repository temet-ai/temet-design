import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { SendToSession } from "@temet-ai/design";

const meta = {
  title: "temet/SendToSession",
  component: SendToSession,
  args: {
    isOpen: true,
    item: "decision 2 on clacks#212",
    preview: "How many towers should the end-to-end test send a message through?",
    context: ["its options and why", "issue clacks#212", "plan, 12 checks", "review, 1 round", "11 decisions", "pull request #318"],
    sessions: [
      { id: "author-71", name: "author-71", detail: "author · opus", group: "On clacks#212" },
      { id: "investigator-6", name: "investigator-6", detail: "investigator · sonnet", group: "On clacks#212" },
      { id: "reviewer-74", name: "reviewer-74", detail: "reviewer · clacks#201 · opus", group: "Running" },
      { id: "own-notes", name: "clacks-notes", detail: "your session · ~/work/clacks", group: "Yours" },
    ],
    defaultFolder: "~/work/clacks",
    onSend: fn(),
    onClose: fn(),
  },
  parameters: { docs: { story: { inline: false, height: "620px" } } },
} satisfies Meta<typeof SendToSession>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Picking where it goes: the first agent on the item's issue is chosen to start with. */
export const Default: Story = {};

/** With no session running, only New session, with its folder to change. */
export const NoneRunning: Story = { args: { sessions: [] } };

/** Sending: Send is busy and the choices are disabled. */
export const Sending: Story = { args: { state: "sending" } };

/** Sent: where it went, and Close. */
export const Sent: Story = { args: { state: "sent", sentTo: "author-71" } };

/** Not sent: why, above the buttons; the choice and the note are kept. */
export const Failed: Story = { args: { state: "failed", error: "No temet-work daemon answers at ~/.local/state/temet-work/daemon.sock." } };
