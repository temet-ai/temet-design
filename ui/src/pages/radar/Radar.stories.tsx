import type { Meta, StoryObj } from "@storybook/react-vite";
import { Radar as RadarScreen } from "./Radar";

const meta = {
  title: "Pages/temet-work radar",
  component: RadarScreen,
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen", a11y: { context: "body" }, options: { showPanel: false } },
  // Each story starts from its own state, so a change of args starts the screen again.
  render: (args) => <RadarScreen key={JSON.stringify(args)} {...args} />,
} satisfies Meta<typeof RadarScreen>;
export default meta;
type Story = StoryObj<typeof meta>;

/**
 * One project in the shape of temet-work's own view on 28 Nov, with the daemon stopped: no areas,
 * 53 open issues of which 43 are in Backlog, which no group takes, 33 open decisions on 7 issues,
 * no agent running. Needs you lists the 7 issues, five at first; a row opens that issue's
 * decisions in the pane. q or the close button closes the pane.
 */
export const Radar: Story = {};

/** The daemon running: seven agents in the left column and the Agent column, two new issues being refined. An overturn here goes through. */
export const AgentsRunning: Story = { args: { daemon: "running" } };

/** Group by Stage: the furthest stage first, so the issues being worked come before the 22 ready and 27 new ones. */
export const GroupedByStage: Story = { args: { groupBy: "stage" } };

/** Group by Group: grand-trunk's 26 issues, then the 27 no group has taken. */
export const GroupedByGroup: Story = { args: { groupBy: "group" } };

/** The pane closed: the issues take the width. A Needs-you row or an issue opens it again. */
export const PaneClosed: Story = { args: { selected: null } };

/** An issue's plan: twelve checks, a summary of where they stand, long ones cut to their first lines with plus to open them. */
export const PlanChecks: Story = { args: { tab: "plan" } };

/** Overturn, step 1: Overturn on a decision opens the other options and a reason under it. Its Overturn button waits for both. */
export const OverturnOpen: Story = { args: { overturn: { decision: 2, state: "open" } } };

/** Step 2: an option chosen and a reason given. Overturn sends `temet-work overturn 2 3 REASON`; Escape or Cancel closes it unsent. */
export const OverturnReady: Story = {
  args: { daemon: "running", overturn: { decision: 2, option: "3", reason: "The Überwald line has twelve towers from next month, so the test should cover it.", state: "open" } },
};

/** Step 3: being sent. The confirm keeps its place with its controls disabled and the button busy. */
export const OverturnSending: Story = {
  args: { daemon: "running", overturn: { decision: 2, option: "3", reason: "The Überwald line has twelve towers from next month, so the test should cover it.", state: "sending" } },
};

/** Step 4: sent. The decision shows what it was switched to and why, and Needs you counts one decision fewer. */
export const OverturnSent: Story = {
  args: { daemon: "running", overturn: { decision: 2, option: "3", reason: "The Überwald line has twelve towers from next month, so the test should cover it.", state: "sent" } },
};

/** Not sent: with the daemon stopped nothing answers. The confirm says so and keeps the option and the reason, so Overturn sends it again. */
export const OverturnNotSent: Story = {
  args: { overturn: { decision: 2, option: "3", reason: "The Überwald line has twelve towers from next month, so the test should cover it.", state: "failed" } },
};
