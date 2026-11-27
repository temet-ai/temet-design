// Sample data for Herdr's window and its Raster sidebar, as on 2026-11-27: the machines, the
// projects on them, and the agents and terminals in each. Values follow docs/plans/herdr-raster/.

/** An agent's state, as Raster marks it. */
export type AgentStatus = "working" | "blocked" | "done" | "idle";
export type Program = "claude" | "codex" | "shell" | "nvim" | "node";
/** One of Raster's six project colours, by its ANSI slot. */
export type ProjectColour = "ansi6" | "ansi3" | "ansi4" | "ansi5" | "ansi2" | "ansi1";
export type MachineKind = "omarchy" | "mac" | "pi" | "docker";
export type MachineState = "connected" | "away" | "login" | "rebuilt";

export interface SubAgent {
  id: string;
  program: Program;
  name: string;
  /** Sub-agents never show done; an error shows as blocked. */
  status: Exclude<AgentStatus, "done">;
  peeked?: boolean;
}

export interface Agent {
  id: string;
  program: Program;
  /** What it is doing: the tab's name, the agent's title or Claude's session name. */
  title: string;
  status: AgentStatus;
  /** Time in its state: "<1m", "14m", "3h", "2d". */
  since: string;
  /** Set when it works outside its space's folder. */
  folder?: string;
  cwd: string;
  subAgents?: SubAgent[];
}

export interface Tab {
  id: string;
  number: number;
  /** A name someone typed for the tab. */
  name?: string;
  agents: Agent[];
}

export interface Terminal {
  id: string;
  program: Program;
  title: string;
  cwd: string;
}

export interface Project {
  id: string;
  name: string;
  colour: ProjectColour;
  /** The repo's logo, else the tile shows the first letter. */
  logo?: "omarchy";
  /** Shown only when not main or master, or when there is work to push or pull. */
  branch?: { name: string; state: "ahead" | "behind" | "inStep" };
  tabs: Tab[];
  terminals: Terminal[];
  /** Worktrees sit under their checkout's heading. */
  worktrees?: Project[];
}

export interface Machine {
  name: string;
  kind: MachineKind;
  state: MachineState;
  /** Why it is away: "unreachable", "asleep". */
  reason?: string;
  projects: Project[];
}

/** Raster's six project colours, in the order a new space takes them. */
export const PROJECT_COLOURS: Record<ProjectColour, string> = {
  ansi6: "#22a99a",
  ansi3: "#e3814f",
  ansi4: "#5b8def",
  ansi5: "#8b7cf6",
  ansi2: "#3fae6a",
  ansi1: "#d9649a",
};

/** Machine kinds: Omarchy takes the theme's accent. */
export const MACHINE_KINDS: Record<MachineKind, { colour: string; label: string }> = {
  omarchy: { colour: "var(--hd-accent)", label: "Omarchy" },
  mac: { colour: "#b4bcc6", label: "macOS" },
  pi: { colour: "#d6336c", label: "Raspberry Pi" },
  docker: { colour: "#2496ed", label: "container" },
};

const claude = (id: string, title: string, status: AgentStatus, since: string, cwd: string, more: Partial<Agent> = {}): Agent => ({
  id, program: "claude", title, status, since, cwd, ...more,
});

/** The machines as the screenshot of 2026-11-27 shows them. */
export const machines: Machine[] = [
  {
    name: "omit",
    kind: "omarchy",
    state: "connected",
    projects: [
      {
        id: "temet-design",
        name: "temet-design",
        colour: "ansi5",
        tabs: [
          { id: "td-1", number: 1, agents: [claude("blueprint-storybook", "blueprint-storybook", "working", "1h", "/mnt/data/projects/temet/temet-design")] },
          { id: "td-2", number: 2, agents: [claude("storybook-mcp", "storybook-mcp", "idle", "<1m", "/mnt/data/projects/temet/temet-design")] },
        ],
        terminals: [],
      },
      {
        id: "omarchy",
        name: "omarchy",
        colour: "ansi6",
        logo: "omarchy",
        tabs: [{ id: "om-1", number: 1, agents: [claude("herdr-raster", "Storybook MCP herdr raster setup", "working", "<1m", "/mnt/data/projects/omarchy")] }],
        terminals: [],
      },
      {
        id: "temet-work",
        name: "temet-work",
        colour: "ansi4",
        tabs: [
          {
            id: "tw-1",
            number: 1,
            agents: [
              claude("system-state", "System state overview", "working", "1m", "/mnt/data/projects/temet/temet-work"),
              claude("doctor", "Doctor setup cleanup for AGENTS.md", "idle", "2m", "/mnt/data/projects/temet/temet-work"),
            ],
          },
        ],
        terminals: [],
      },
    ],
  },
  {
    name: "mac",
    kind: "mac",
    state: "connected",
    projects: [
      {
        id: "temet-work-mac",
        name: "temet-work",
        colour: "ansi3",
        tabs: [{ id: "twm-1", number: 1, agents: [claude("cross-machine", "Temet-work cross-machine collaboration", "idle", "1m", "~/projects/temet-work")] }],
        terminals: [],
      },
    ],
  },
  { name: "infra", kind: "pi", state: "connected", projects: [] },
  { name: "deus", kind: "pi", state: "connected", projects: [] },
  { name: "ha", kind: "docker", state: "connected", projects: [] },
];

/** The space shown in the window and its focused agent, as in the screenshot. */
export const shown = { machine: "omit", project: "temet-design", focused: "storybook-mcp" };

/** A busier list for the state stories: every status, sub-agents, terminals, branches and a worktree. */
export const busy: Machine[] = [
  {
    name: "omit",
    kind: "omarchy",
    state: "connected",
    projects: [
      {
        id: "temet-work",
        name: "temet-work",
        colour: "ansi4",
        branch: { name: "radar-44-keyring-token", state: "ahead" },
        tabs: [
          {
            id: "tw-1",
            number: 1,
            name: "radar sign-in",
            agents: [
              claude("author", "Store the token in the system keyring", "working", "14m", "/mnt/data/projects/temet/temet-work", {
                subAgents: [
                  { id: "sub-1", program: "claude", name: "Read radar-slack sign_in", status: "working" },
                  { id: "sub-2", program: "claude", name: "Find keyring crates", status: "idle", peeked: true },
                ],
              }),
              { id: "reviewer", program: "codex", title: "Review round 2 of radar#44", status: "blocked", since: "3m", cwd: "/mnt/data/projects/temet/temet-work" },
            ],
          },
          { id: "tw-2", number: 2, agents: [claude("refiner", "Plan radar#47 unread counts per channel", "done", "26m", "/mnt/data/projects/temet/temet-work")] },
        ],
        terminals: [
          { id: "t-1", program: "shell", title: "cargo nextest run -p radar-slack", cwd: "/mnt/data/projects/temet/temet-work" },
          { id: "t-2", program: "nvim", title: "sign_in.rs", cwd: "/mnt/data/projects/temet/temet-work" },
        ],
        worktrees: [
          {
            id: "temet-work-wt",
            name: "radar-51",
            colour: "ansi4",
            branch: { name: "radar-51-page-channels", state: "behind" },
            tabs: [{ id: "wt-1", number: 1, agents: [claude("arbiter", "Settle paging the channel list", "working", "<1m", "/mnt/data/projects/temet/temet-work-51")] }],
            terminals: [],
          },
        ],
      },
      {
        id: "ask-kit",
        name: "ask-kit",
        colour: "ansi3",
        tabs: [{ id: "ak-1", number: 1, agents: [claude("ask-tuner", "Tune the docker kit from its journal", "idle", "2d", "/mnt/data/projects/ask-kit", { folder: "~/.config/ask-kit" })] }],
        terminals: [{ id: "t-3", program: "node", title: "vite dev :5173", cwd: "/mnt/data/projects/ask-kit/site" }],
      },
    ],
  },
  {
    name: "mac",
    kind: "mac",
    state: "away",
    reason: "asleep",
    projects: [],
  },
  { name: "infra", kind: "pi", state: "login", projects: [] },
  { name: "deus", kind: "pi", state: "rebuilt", projects: [] },
  { name: "ha", kind: "docker", state: "connected", projects: [] },
];

/** One computer: Raster shows no cards. */
export const oneComputer: Machine[] = [machines[0]];
