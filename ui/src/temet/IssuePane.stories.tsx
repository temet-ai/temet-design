import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { IssuePane } from "@temet-ai/design";

const meta = {
  title: "temet/IssuePane",
  component: IssuePane,
  args: {
    issueKey: "radar#44",
    title: "Signing in from radar stores a user token that outlives a restart",
    stage: "in review",
    defaultTab: "decisions",
    onOverturn: fn(),
    plan: {
      folder: "omit:~/work/radar-2",
      merge: "squash after CI and one approval",
      checks: [
        { doneWhen: "Signing in stores a user token in the system keyring", provenBy: "cargo nextest run -p radar-slack sign_in", status: "passed" },
        { doneWhen: "The token is read back after radar restarts", provenBy: "restart radar, open #general", status: "running" },
        { doneWhen: "A revoked token sends the user back to sign-in", provenBy: "cargo nextest run -p radar-slack revoked", status: "waiting" },
      ],
    },
    pull: { number: 212, branch: "radar-44-keyring-token", ci: "passed", ciText: "CI passed in 3 m 12 s", additions: 184, deletions: 37, files: 6 },
    rounds: [
      {
        round: 1, by: "reviewer · Codex", status: "blocked",
        points: [{ text: "The token is written to ~/.config in plain text when the keyring is locked.", reply: "Now refuses to store and asks to unlock the keyring.", resolved: true }],
      },
      {
        round: 2, by: "reviewer · Codex", status: "inProgress",
        points: [{ text: "sign_in() swallows the keyring error and returns Ok(()).", resolved: false }],
      },
    ],
    decisions: [
      {
        id: "d1", by: "author · Claude", at: "10:41",
        took: "Store the token in the system keyring (Secret Service on Linux, Keychain on macOS)",
        weighed: ["Keyring", "Encrypted file in ~/.config", "Ask on every start"],
        why: "Survives restarts, needs no key of our own, and is where other desktop apps keep tokens.",
        overturnBefore: "the pull request merges",
      },
      {
        id: "d2", by: "arbiter · Claude", at: "10:52",
        took: "Refuse to store when the keyring is locked, rather than fall back to a file",
        weighed: ["Refuse and ask", "Fall back to a file"],
        why: "A plain-text fallback is the thing round 1 blocked.",
        overturnBefore: "round 2 closes",
      },
    ],
  },
  decorators: [(Story) => <div style={{ maxWidth: "var(--tm-col-right)" }}><Story /></div>],
} satisfies Meta<typeof IssuePane>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Decisions: Story = {};

export const Plan: Story = {
  args: { defaultTab: "plan" },
};

export const PullRequest: Story = {
  args: { defaultTab: "pull" },
};

export const Review: Story = {
  args: { defaultTab: "review" },
};

/** An issue with no plan, pull request or review yet shows its facts. */
export const FactsOnly: Story = {
  args: {
    issueKey: "radar#47",
    title: "Show unread counts per channel in the side bar",
    stage: "refining",
    plan: undefined,
    pull: undefined,
    rounds: undefined,
    decisions: undefined,
    defaultTab: undefined,
    facts: [
      { label: "Milestone", value: "radar 0.4" },
      { label: "Group", value: "radar sign-in" },
      { label: "Agent", value: "refiner · Claude" },
      { label: "Updated", value: "20 min ago" },
    ],
  },
};
