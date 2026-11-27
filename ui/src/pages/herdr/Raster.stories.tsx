import type { Meta, StoryObj } from "@storybook/react-vite";
import { Raster, type RasterProps } from "./Raster";
import { busy, machines, oneComputer, type Machine } from "./data";

const meta = {
  title: "Herdr/Raster",
  component: Raster,
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen", options: { showPanel: false } },
  args: { machines, shown: "temet-design", focused: "storybook-mcp", width: 268 },
  decorators: [
    (Story, { args, parameters }) =>
      parameters.board ? (
        <Story />
      ) : (
        <div className="hd-theme" style={{ width: args.width, height: parameters.fullHeight ? "100vh" : "auto", minHeight: parameters.fullHeight ? 640 : 0, background: "var(--hd-chrome)" }}>
          <Story />
        </div>
      ),
  ],
} satisfies Meta<typeof Raster>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Five machines, the shown space's card with the rainbow edge. Alt+Down walks the list. */
export const Machines: Story = { parameters: { fullHeight: true } };

/** With one computer the list has no cards. */
export const OneComputer: Story = { args: { machines: oneComputer } };

/** Every agent state, sub-agents, terminals, a branch ahead and one behind, a worktree, and machines away, needing a login and rebuilt. */
export const States: Story = { args: { machines: busy, shown: "temet-work", focused: "reviewer" }, parameters: { fullHeight: true } };

/** The list has the keyboard: Up and Down walk it, Enter, Right or Escape go back. */
export const KeyboardFocus: Story = { args: { machines: busy, shown: "temet-work", focused: "author", hasKeys: true } };

/** A folded machine and a folded project, which shows its count and its most urgent state. */
export const Folded: Story = { args: { machines: busy, shown: "ask-kit", focused: "ask-tuner", folded: ["temet-work", "mac"] } };

/** Under 160 px the list is a rail of numbered cells, marked when something is done or needs you. */
export const Rail: Story = { args: { machines: busy, shown: "temet-work", width: 64 } };

const project = (agents: Machine["projects"][number]["tabs"][number]["agents"], extra: Partial<Machine["projects"][number]> = {}) => ({
  id: "temet-work",
  name: "temet-work",
  colour: "ansi4" as const,
  tabs: agents.map((a, i) => ({ id: `t${i}`, number: i + 1, agents: [a] })),
  terminals: [],
  ...extra,
});
const at = "/mnt/data/projects/temet/temet-work";

/** An agent row in each state: working, needs you, done and idle; the focused one tinted; a long title wraps. */
export const AgentRows: Story = {
  args: {
    shown: "temet-work",
    focused: "a-done",
    machines: [
      {
        name: "omit",
        kind: "omarchy",
        state: "connected",
        projects: [
          project([
            { id: "a-working", program: "claude", title: "Store the token in the system keyring", status: "working", since: "14m", cwd: at },
            { id: "a-blocked", program: "codex", title: "Review round 2 of radar#44", status: "blocked", since: "3m", cwd: at },
            { id: "a-done", program: "claude", title: "Plan radar#47 unread counts", status: "done", since: "26m", cwd: at },
            { id: "a-idle", program: "claude", title: "Doctor setup cleanup for AGENTS.md", status: "idle", since: "2h", cwd: at },
            { id: "a-long", program: "claude", title: "Temet-work cross-machine collaboration between omit and the mac", status: "working", since: "<1m", cwd: at },
            { id: "a-away", program: "claude", title: "Tune the docker kit", status: "idle", since: "2d", cwd: at, folder: "~/.config/ask-kit" },
            {
              id: "a-subs",
              program: "claude",
              title: "Page the channel list 200 at a time",
              status: "working",
              since: "6m",
              cwd: at,
              subAgents: [
                { id: "a-sub-1", program: "claude", name: "Read the Slack paging docs", status: "working" },
                { id: "a-sub-2", program: "claude", name: "Find callers of list_channels", status: "idle" },
              ],
            },
          ]),
        ],
      },
    ],
  },
};

/** Agents sharing a tab joined by a bracket: it breathes while one of them works, and rests at 60 % when none does. Click the tab's name to rename it. */
export const TabMates: Story = {
  args: {
    shown: "temet-work",
    focused: "m1",
    machines: [
      {
        name: "omit",
        kind: "omarchy",
        state: "connected",
        projects: [
          {
            id: "temet-work",
            name: "temet-work",
            colour: "ansi4",
            tabs: [
              {
                id: "busy",
                number: 1,
                agents: [
                  { id: "m1", program: "claude", title: "System state overview", status: "working", since: "1m", cwd: at },
                  { id: "m2", program: "claude", title: "Doctor setup cleanup for AGENTS.md", status: "idle", since: "2m", cwd: at },
                ],
              },
            ],
            terminals: [],
          },
          {
            id: "temet-design",
            name: "temet-design",
            colour: "ansi5",
            tabs: [
              {
                id: "rest",
                number: 2,
                name: "storybook",
                agents: [
                  { id: "m3", program: "claude", title: "blueprint-storybook", status: "done", since: "5m", cwd: at },
                  { id: "m4", program: "claude", title: "storybook-mcp", status: "idle", since: "12m", cwd: at },
                ],
              },
            ],
            terminals: [],
          },
          {
            id: "ask-kit",
            name: "ask-kit",
            colour: "ansi3",
            tabs: [
              {
                id: "kits",
                number: 1,
                name: "kit tuning",
                agents: [
                  { id: "m5", program: "claude", title: "Tune the docker kit from its journal", status: "working", since: "3m", cwd: at },
                  { id: "m6", program: "codex", title: "Review the docker kit's new checks", status: "blocked", since: "1m", cwd: at },
                  { id: "m7", program: "claude", title: "Record the outcome for the next review", status: "idle", since: "20m", cwd: at },
                ],
              },
            ],
            terminals: [],
          },
        ],
      },
    ],
  },
};

/** Project headings: a logo tile and letter tiles, shown and not, a branch ahead, one behind, none, and a worktree under its checkout. */
export const ProjectHeadings: Story = {
  args: {
    shown: "temet-design",
    focused: "h1",
    machines: [
      {
        name: "omit",
        kind: "omarchy",
        state: "connected",
        projects: [
          project([{ id: "h1", program: "claude", title: "blueprint-storybook", status: "working", since: "1h", cwd: at }], { id: "temet-design", name: "temet-design", colour: "ansi5" }),
          project([{ id: "h2", program: "claude", title: "Storybook MCP herdr raster setup", status: "idle", since: "<1m", cwd: at }], { id: "omarchy", name: "omarchy", colour: "ansi6", logo: "omarchy" }),
          project([{ id: "h3", program: "claude", title: "Store the token in the system keyring", status: "working", since: "14m", cwd: at }], {
            branch: { name: "radar-44-keyring-token", state: "ahead" },
            worktrees: [
              {
                id: "radar-51",
                name: "radar-51",
                colour: "ansi4",
                branch: { name: "radar-51-page-channels", state: "behind" },
                tabs: [{ id: "w", number: 1, agents: [{ id: "h4", program: "claude", title: "Settle paging the channel list", status: "blocked", since: "2m", cwd: at }] }],
                terminals: [],
              },
            ],
          }),
          project([{ id: "h5", program: "codex", title: "Tune the docker kit", status: "done", since: "3h", cwd: at }], {
            id: "ask-kit",
            name: "ask-kit",
            colour: "ansi3",
            terminals: [{ id: "h6", program: "node", title: "vite dev :5173", cwd: at }],
          }),
        ],
      },
    ],
  },
};

/** Machine cards: connected, away, needing a login (Copy), rebuilt (Connect), with no spaces, and folded. */
export const MachineCards: Story = {
  args: {
    shown: "x",
    machines: [
      { name: "omit", kind: "omarchy", state: "connected", projects: [] },
      { name: "mac", kind: "mac", state: "away", reason: "asleep", projects: [] },
      { name: "infra", kind: "pi", state: "login", projects: [] },
      { name: "deus", kind: "pi", state: "rebuilt", projects: [] },
      { name: "ha", kind: "docker", state: "connected", projects: [] },
      { name: "nas", kind: "docker", state: "away", reason: "unreachable", projects: [] },
    ],
    folded: ["ha"],
  },
};

/** Four of the part stories side by side, at the sidebar's own width. Folded and the rail have their own stories. */
export const Board: Story = {
  parameters: { board: true },
  render: () => {
    const parts: [string, RasterProps][] = [
      ["Agent rows", AgentRows.args as RasterProps],
      ["Tab mates", TabMates.args as RasterProps],
      ["Project headings", ProjectHeadings.args as RasterProps],
      ["Machine cards", MachineCards.args as RasterProps],
    ];
    return (
      <div className="hd-theme hd-board">
        {parts.map(([label, props]) => (
          <figure key={label} className="hd-board-cell">
            <figcaption>{label}</figcaption>
            <Raster {...props} />
          </figure>
        ))}
      </div>
    );
  },
};
