import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { NeedsYou } from "@temet-ai/design";

const meta = {
  title: "temet/NeedsYou",
  component: NeedsYou,
  args: {
    onSelect: fn(),
    issues: [
      { key: "clacks#212", title: "Relays drop the GNU overhead when a message passes through more than three towers", costs: ["medium", "medium", "low", "low", "low", "low", "low", "low", "low", "low", "low"], overturnBefore: "merge" },
      { key: "clacks#207", title: "Add a per-tower message rate so the Hub can route around a slow tower", costs: ["medium", "low", "low", "low", "low", "low", "low"], overturnBefore: "merge" },
      { key: "clacks#201", title: "Messages queued during fog are sent in the wrong order when the fog lifts", costs: ["medium", "low", "low", "low", "low", "low"], overturnBefore: "merge" },
      { key: "clacks#219", title: "Night lamps switch on by the clock instead of the light reading at each tower", costs: ["medium", "low", "low", "low"], overturnBefore: "merge" },
      { key: "clacks#208", title: "Shutter driver retries a failed frame forever and blocks the line behind it", costs: ["low", "low", "low"], overturnBefore: "merge" },
      { key: "clacks#203", title: "Billing counts a relayed message twice when the hop crosses from Grand Trunk to a private line", costs: ["low"], overturnBefore: "merge" },
      { key: "clacks#215", title: "Tower status page shows a relay as up for a minute after its shutters jam", costs: ["low"], overturnBefore: "merge" },
    ],
  },
} satisfies Meta<typeof NeedsYou>;
export default meta;
type Story = StoryObj<typeof meta>;

/** 33 decisions on 7 issues: one row per issue, five shown, the costliest first. Every decision is open until merge, so the heading says it once. */
export const Default: Story = {};

/** The issue open in the pane is the selected row; a click selects another. */
export const Selecting: Story = {
  render: function Selecting(args) {
    const [selected, setSelected] = useState("clacks#212");
    return <NeedsYou {...args} selected={selected} onSelect={setSelected} />;
  },
};

/** "Show 2 more" pressed: every row, and minus to show fewer again. */
export const AllRows: Story = { args: { limit: 10 } };

/** Decisions with different deadlines: each row says its own, and the heading only counts. */
export const Deadlines: Story = {
  args: {
    issues: [
      { key: "clacks#203", title: "Billing counts a relayed message twice when the hop crosses from Grand Trunk to a private line", costs: ["high", "low"], overturnBefore: "deploy" },
      { key: "clacks#212", title: "Relays drop the GNU overhead when a message passes through more than three towers", costs: ["medium", "low", "low"], overturnBefore: "merge" },
      { key: "clacks#219", title: "Night lamps switch on by the clock instead of the light reading at each tower", costs: ["low"], overturnBefore: "round 2 closes" },
    ],
  },
};

/** When every decision is cheap to undo there is no cost column. */
export const OnlyLowCost: Story = {
  args: {
    issues: [
      { key: "clacks#208", title: "Shutter driver retries a failed frame forever and blocks the line behind it", costs: ["low", "low", "low"], overturnBefore: "merge" },
      { key: "clacks#215", title: "Tower status page shows a relay as up for a minute after its shutters jam", costs: ["low"], overturnBefore: "merge" },
    ],
  },
};

/** At the width of the middle column on a 1214 px screen. */
export const Narrow: Story = {
  decorators: [(Story) => <div style={{ maxWidth: "calc(1214px - var(--tm-col-left-narrow) - var(--tm-col-right-narrow))" }}><Story /></div>],
};
