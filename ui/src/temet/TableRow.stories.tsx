import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { HTMLTable, TableRow } from "@temet-ai/design";

const meta = {
  title: "temet/TableRow",
  component: TableRow,
  args: { selected: true },
} satisfies Meta<typeof TableRow>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Click a row to select it. The selected row has an accent wash with a line above and below. */
export const InATable: Story = {
  render: function IssueList() {
    const [selected, setSelected] = useState("radar#44");
    const issues = [
      { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart", updated: "4 min ago" },
      { key: "radar#51", title: "Slack channel list pages past 1,000 channels", updated: "11 min ago" },
      { key: "radar#47", title: "Show unread counts per channel in the side bar", updated: "20 min ago" },
      { key: "radar#39", title: "Resize no longer clears the screen on kitty", updated: "2 h ago" },
    ];
    return (
      <HTMLTable compact interactive style={{ width: "100%", maxWidth: 720 }}>
        <thead>
          <tr>
            <th>Key</th>
            <th>Title</th>
            <th>Updated</th>
          </tr>
        </thead>
        <tbody>
          {issues.map((i) => (
            <TableRow key={i.key} selected={i.key === selected} onClick={() => setSelected(i.key)}>
              <td>{i.key}</td>
              <td>{i.title}</td>
              <td>{i.updated}</td>
            </TableRow>
          ))}
        </tbody>
      </HTMLTable>
    );
  },
};
