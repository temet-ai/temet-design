import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { HTMLTable, TableRow, Tag } from "@temet-ai/design";

const meta = {
  title: "Blueprint/HTMLTable",
  component: HTMLTable,
  args: { compact: false, interactive: false, bordered: false, striped: false },
  argTypes: {
    compact: { description: "Shorter rows, for lists people scan, such as a milestone's issues." },
    interactive: { description: "Rows take a hover colour and a pointer, for rows that open something." },
    bordered: { description: "Lines between every cell." },
    striped: { description: "Every other row a shade lighter." },
  },
  render: (args) => (
    <HTMLTable {...args}>
      <thead>
        <tr><th>Key</th><th>Title</th><th>Stage</th><th>Agent</th><th>Updated</th></tr>
      </thead>
      <tbody>
        <tr><td>radar#44</td><td>Signing in from radar stores a user token that outlives a restart</td><td><Tag>in review</Tag></td><td>reviewer · Codex</td><td>4 min ago</td></tr>
        <tr><td>radar#51</td><td>Slack channel list pages past 1,000 channels</td><td><Tag>with arbiter</Tag></td><td>arbiter · Claude</td><td>11 min ago</td></tr>
        <tr><td>radar#47</td><td>Show unread counts per channel in the side bar</td><td><Tag>refining</Tag></td><td>refiner · Claude</td><td>20 min ago</td></tr>
        <tr><td>radar#39</td><td>Resize no longer clears the screen on kitty</td><td><Tag>deployed</Tag></td><td>none</td><td>2 h ago</td></tr>
      </tbody>
    </HTMLTable>
  ),
} satisfies Meta<typeof HTMLTable>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Compact: Story = { args: { compact: true, bordered: true } };

/** radar#44 is the selected row; click another row to move the selection. */
export const SelectedRow: Story = {
  render: function Render(args) {
    const [selected, setSelected] = useState("radar#44");
    const rows = [
      { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart", stage: "in review", updated: "4 min ago" },
      { key: "radar#51", title: "Slack channel list pages past 1,000 channels", stage: "with arbiter", updated: "11 min ago" },
      { key: "radar#47", title: "Show unread counts per channel in the side bar", stage: "refining", updated: "20 min ago" },
      { key: "radar#39", title: "Resize no longer clears the screen on kitty", stage: "deployed", updated: "2 h ago" },
    ];
    return (
      <HTMLTable {...args} interactive compact>
        <thead>
          <tr><th>Key</th><th>Title</th><th>Stage</th><th>Updated</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <TableRow key={r.key} selected={r.key === selected} onClick={() => setSelected(r.key)}>
              <td>{r.key}</td><td>{r.title}</td><td><Tag>{r.stage}</Tag></td><td>{r.updated}</td>
            </TableRow>
          ))}
        </tbody>
      </HTMLTable>
    );
  },
};
