import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { AppShell, GroupList, IssuePane, IssueTable, MeterList, MilestonePanel, NeedsYou } from "@temet-ai/design";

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
        options: [{ id: "file", label: "Encrypted file in ~/.config" }, { id: "ask", label: "Ask on every start" }],
        overturnBefore: "the pull request merges",
      },
      {
        id: "d2", by: "arbiter · Claude", at: "10:52",
        took: "Refuse to store when the keyring is locked, rather than fall back to a file",
        weighed: ["Refuse and ask", "Fall back to a file"],
        why: "A plain-text fallback is the thing round 1 blocked.",
        options: [{ id: "file", label: "Fall back to a file" }],
        overturnBefore: "round 2 closes",
      },
    ],
  },
  // The pane takes the side column's width, except in the full-screen story, where AppShell sets it.
  decorators: [(Story, { parameters }) => <div style={parameters.layout === "fullscreen" ? undefined : { maxWidth: "var(--tm-col-right)" }}><Story /></div>],
} satisfies Meta<typeof IssuePane>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Decisions: Story = {};

export const Plan: Story = {
  args: { defaultTab: "plan" },
};

/** With only a plan there is no tab row. */
export const PlanOnly: Story = {
  args: { pull: undefined, rounds: undefined, decisions: undefined, defaultTab: "plan" },
};

export const PullRequest: Story = {
  args: { defaultTab: "pull" },
};

export const Review: Story = {
  args: { defaultTab: "review" },
};

export const NoDecisions: Story = {
  args: { decisions: [] },
};

/** The work composites in AppShell: what needs the person and a milestone's issues in the middle, the selected issue at the side. */
export const InTheShell: Story = {
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <AppShell
      side={<IssuePane {...args} />}
      nav={
        <>
          <GroupList
            groups={[
              {
                id: "sign-in",
                name: "radar sign-in",
                note: "radar 0.4",
                agents: [
                  { id: "a1", role: "author", where: "omit · sonnet", detail: "Claude · omit · sonnet", status: "running" },
                  { id: "a2", role: "reviewer", where: "deus · gpt-5-codex", detail: "Codex · deus · gpt-5-codex", status: "waiting" },
                  { id: "a3", role: "arbiter", where: "omit · opus", detail: "Claude · omit · opus", status: "idle" },
                ],
              },
            ]}
          />
          <MeterList
            title="Machines"
            meters={[
              { id: "omit", label: "omit", value: 3 / 4, reading: "3 / 4 slots", barLabel: "omit build slots in use" },
              { id: "deus", label: "deus", value: 1 / 2, reading: "1 / 2 slots", barLabel: "deus build slots in use" },
            ]}
          />
        </>
      }
    >
      <NeedsYou
        note="2, costliest to undo first"
        onOverturn={() => {}}
        decisions={[
          { id: "1", issue: "radar#51", by: "arbiter · Claude", took: "Page the channel list 200 at a time instead of loading all", cost: "high", overturnBefore: "merge, in about 20 min", options: [{ id: "all", label: "Load every channel at once" }] },
          { id: "2", issue: "radar#44", by: "arbiter · Claude", took: "Refuse to store the token when the keyring is locked", cost: "medium", overturnBefore: "round 2 closes", options: [{ id: "file", label: "Fall back to a file" }] },
        ]}
      />
      <MilestonePanel name="radar 0.4" done={7} total={12} due="12 Dec">
        <IssueTable
          selected="radar#44"
          onSelect={() => {}}
          issues={[
            { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart", stage: "in review", agent: "reviewer · Codex", updated: "4 min ago" },
            { key: "radar#51", title: "Slack channel list pages past 1,000 channels", stage: "with arbiter", agent: "arbiter · Claude", updated: "11 min ago" },
            { key: "radar#47", title: "Show unread counts per channel in the side bar", stage: "refining", agent: "refiner · Claude", updated: "20 min ago" },
          ]}
        />
      </MilestonePanel>
    </AppShell>
  ),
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
