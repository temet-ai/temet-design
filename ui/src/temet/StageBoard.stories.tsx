import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { IssueActions, StageBoard, type BoardIssue, type BoardLane, type IssueCardAgent, type StageName } from "@temet-ai/design";

const lanes: BoardLane[] = [
  {
    id: "0.4",
    title: "0.4",
    issues: [
      { key: "clacks#212", title: "Relays drop the GNU overhead when a message passes through more than three towers", stage: "fixing", updated: "6 min ago", agents: [{ id: "author-71", label: "author-71", status: "running" }] },
      { key: "clacks#215", title: "Tower status page shows a relay as up for a minute after its shutters jam", stage: "working", updated: "14 min ago", agents: [{ id: "author-69", label: "author-69", status: "running" }] },
      { key: "clacks#219", title: "Night lamps switch on by the clock instead of the light reading at each tower", stage: "ready", updated: "2 h ago" },
      { key: "clacks#224", title: "Codebook import rejects a page with more than 64 codes", stage: "new", updated: "9 h ago" },
    ],
  },
  {
    id: "0.5",
    title: "0.5",
    issues: [
      { key: "clacks#201", title: "Messages queued during fog are sent in the wrong order when the fog lifts", stage: "in review", updated: "3 min ago", agents: [{ id: "reviewer-74", label: "reviewer-74", status: "running" }] },
      { key: "clacks#207", title: "Add a per-tower message rate so the Hub can route around a slow tower", stage: "ready", updated: "1 h ago" },
      { key: "clacks#208", title: "Shutter driver retries a failed frame forever and blocks the line behind it", stage: "ready", updated: "1 h ago" },
      { key: "clacks#210", title: "Message search times out on a tower log with more than a million lines", stage: "ready", updated: "3 h ago" },
      { key: "clacks#209", title: "Codebook editor shows the wrong code count after an import", stage: "ready", updated: "4 h ago" },
      { key: "clacks#211", title: "Tower status page sorts relays by name instead of along the line", stage: "ready", updated: "5 h ago" },
    ],
  },
  {
    id: "Backlog",
    title: "Backlog",
    note: "no group takes it",
    defaultOpen: false,
    issues: [
      { key: "clacks#160", title: "Show which operator sent a message in the relay log", stage: "ready", updated: "4 h ago" },
      { key: "clacks#228", title: "Translate the status page into Überwaldean", stage: "new", updated: "10 h ago" },
      { key: "clacks#230", title: "Pigeon fallback for lines that are down longer than a day", stage: "new", updated: "11 h ago" },
    ],
  },
];

const meta = {
  title: "temet/StageBoard",
  component: StageBoard,
  args: { lanes, selected: "clacks#212", onOpen: fn(), onMove: fn(), onAssign: fn() },
} satisfies Meta<typeof StageBoard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Three milestones as lanes, Backlog closed with its counts. Empty stages are narrow columns with their icon. 0.5's ready cell has five cards, four shown. */
export const Default: Story = {};

/** Cards move: drag one to another stage of its own lane, or use its menu, and it travels there; an agent assigned or unassigned by the menu joins or leaves the card's foot. */
export const Moving: Story = {
  render: function Moving(args) {
    const [state, setState] = useState(args.lanes);
    const agents: IssueCardAgent[] = [
      { id: "author-71", label: "author-71", status: "running" },
      { id: "author-69", label: "author-69", status: "running" },
      { id: "reviewer-74", label: "reviewer-74", status: "running" },
      { id: "refiner-83", label: "refiner-83", status: "idle" },
    ];
    const change = (key: string, to: (i: BoardIssue) => BoardIssue) => setState((ls) => ls.map((l) => ({ ...l, issues: l.issues.map((i) => (i.key === key ? to(i) : i)) })));
    const move = (key: string, stage: StageName) => change(key, (i) => ({ ...i, stage, updated: "just now" }));
    const assign = (id: string, key: string) => {
      const agent = agents.find((a) => a.id === id)!;
      setState((ls) =>
        ls.map((l) => ({
          ...l,
          issues: l.issues.map((i) => ({ ...i, agents: i.key === key ? [...(i.agents ?? []).filter((a) => a.id !== id), agent] : i.agents?.filter((a) => a.id !== id) })),
        })),
      );
    };
    const unassign = (id: string) => setState((ls) => ls.map((l) => ({ ...l, issues: l.issues.map((i) => ({ ...i, agents: i.agents?.filter((a) => a.id !== id) })) })));
    const label = (a: IssueCardAgent) => ({ id: a.id, label: a.label });
    return (
      <StageBoard
        {...args}
        lanes={state}
        onMove={move}
        onAssign={assign}
        menu={(i) => (
          <IssueActions
            stage={i.stage}
            onMove={(s) => move(i.key, s)}
            assignable={agents.filter((a) => !i.agents?.some((x) => x.id === a.id)).map(label)}
            onAssign={(id) => assign(id, i.key)}
            assigned={(i.agents ?? []).map(label)}
            onUnassign={unassign}
          />
        )}
      />
    );
  },
};

/** The board as it mounts with `buildUp`: the column heads, then each lane with its cards, one lane after another. */
export const BuildUp: Story = { args: { buildUp: true } };
