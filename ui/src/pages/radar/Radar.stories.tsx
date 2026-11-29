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
 * no agent running. Each issue with open decisions says how many on its row; they are read and
 * overturned in its pane. q or the close button closes the pane.
 */
export const Radar: Story = {};

/**
 * The issues as a board: a column per stage, a lane per milestone, Backlog closed with its counts
 * because no group takes it. Drag a card to another stage of its lane; open its menu for Open,
 * Refine, Move to, Assign and Unassign. The pane lies over the right of the board, so the columns
 * keep their width, and picking another card changes what the pane holds.
 */
export const Board: Story = { args: { view: "board", selected: "clacks#219" } };

/** The board with the daemon running. Drag an agent from the left column onto a card to assign it: the agent's row then names that issue. */
export const BoardAgentsRunning: Story = { args: { view: "board", daemon: "running", selected: "clacks#219" } };

/** The board with the pane closed: the columns take the width. */
export const BoardPaneClosed: Story = { args: { view: "board", selected: null } };

/** Refine on clacks#219: its title and the checks of its plan, to edit, add and delete. Save keeps them; Save and send to refiner also hands the issue to a refiner. Escape, the close button or Cancel closes it. */
export const Refine: Story = { args: { view: "board", daemon: "running", selected: "clacks#219", refine: "clacks#219" } };

/** The daemon running: seven agents in the left column, each with its issue, and two new issues being refined. An overturn here goes through. */
export const AgentsRunning: Story = { args: { daemon: "running" } };

/** The daemon held since 14:52: nothing new starts in any project, and the agents at work finish their turn. Resume in the left column starts work again; it asks nothing first, since Hold undoes it. */
export const Held: Story = { args: { daemon: "held", view: "board", selected: "clacks#219" } };

/** Hold pressed: the button is busy until the daemon answers. */
export const Holding: Story = { args: { daemon: "running", hold: "holding", view: "board", selected: "clacks#219" } };

/** Resume pressed: the button is busy until the daemon answers. */
export const Resuming: Story = { args: { daemon: "held", hold: "resuming", view: "board", selected: "clacks#219" } };

/** Not held: the daemon stopped before it answered. Its reply shows under the row, with Hold to send again. A refusal that the daemon is already held is no failure: the row shows Held since then, with no note. */
export const HoldFailed: Story = { args: { daemon: "running", hold: "failed", view: "board", selected: "clacks#219" } };

/** Send to session on a decision: the decision with its context, the sessions to pick from (agents on clacks#212 first, then the other running agents, then your own sessions, then New session with a folder), and an optional note. */
export const SendDecision: Story = { args: { daemon: "running", send: { item: "decision" } } };

/** Send to session on an issue, from its card's menu or the pane's Actions. */
export const SendIssue: Story = { args: { daemon: "running", view: "board", send: { item: "issue" } } };

/** Send to session on a plan check. */
export const SendCheck: Story = { args: { daemon: "running", tab: "plan", send: { item: "check" } } };

/** Send to session on a review point. */
export const SendReviewPoint: Story = { args: { daemon: "running", tab: "review", send: { item: "point" } } };

/** Send to session on a problem line: the daemon's problems show over the issues while it runs. */
export const SendProblem: Story = { args: { daemon: "running", send: { item: "problem" } } };

/** Sending: the Send button is busy. */
export const SendSending: Story = { args: { daemon: "running", send: { item: "decision", state: "sending" } } };

/** Sent: where it went, and Close. */
export const SendSent: Story = { args: { daemon: "running", send: { item: "decision", state: "sent" } } };

/** Not sent: no daemon answers. The choice and the note are kept, so Send sends again. */
export const SendFailed: Story = { args: { send: { item: "decision", state: "failed" } } };

/** Stop pressed on author-69 in the left column: the button is busy until the daemon answers. Stop asks nothing first, since Start again undoes it. */
export const AgentStopping: Story = { args: { daemon: "running", view: "board", selected: "clacks#215", stop: "stopping" } };

/** author-69 stopped by you: its row in the left column says so and holds Start again (also in the issue's menu). No agent starts on clacks#215 until then. */
export const AgentStopped: Story = { args: { daemon: "running", view: "board", selected: "clacks#215", stop: "stopped" } };

/** Not stopped: the daemon's reply under the row, Stop left to send again. */
export const AgentStopFailed: Story = { args: { daemon: "running", view: "board", selected: "clacks#215", stop: "failed" } };

/** Group by Stage: the furthest stage first, so the issues being worked come before the 22 ready and 27 new ones. */
export const GroupedByStage: Story = { args: { groupBy: "stage" } };

/** Group by Group: grand-trunk's 26 issues, then the 27 no group has taken. */
export const GroupedByGroup: Story = { args: { groupBy: "group" } };

/** The pane closed: the issues take the width. An issue opens it again. */
export const PaneClosed: Story = { args: { selected: null } };

/** clacks among other projects, in two areas, with seven agents running: the left column as a person with several projects sees it. With the pane open, the pane's facts have the hue edge. */
export const Projects: Story = { args: { projects: true, daemon: "running" } };

/** The same with no pane: the hue edge is on clacks' area, the panel the person is in. */
export const ProjectsPaneClosed: Story = { args: { projects: true, daemon: "running", selected: null } };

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

/** Step 4: sent. The decision shows what it was switched to and why, and the issue's card and row count one decision fewer. */
export const OverturnSent: Story = {
  args: { daemon: "running", overturn: { decision: 2, option: "3", reason: "The Überwald line has twelve towers from next month, so the test should cover it.", state: "sent" } },
};

/** Not sent: with the daemon stopped nothing answers. The confirm says so and keeps the option and the reason, so Overturn sends it again. */
export const OverturnNotSent: Story = {
  args: { overturn: { decision: 2, option: "3", reason: "The Überwald line has twelve towers from next month, so the test should cover it.", state: "failed" } },
};
