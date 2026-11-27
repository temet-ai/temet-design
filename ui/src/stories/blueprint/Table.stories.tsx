import type { Meta, StoryObj } from "@storybook/react-vite";
import { Cell, Column, HotkeysProvider, Table } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Table",
  component: Table,
  args: { numRows: 6, columnWidths: [90, 380, 110, 140, 100] },
  decorators: [(Story) => <HotkeysProvider><div style={{ width: 860, height: 260 }}><Story /></div></HotkeysProvider>],
  render: (args) => {
    const issues = [
      ["radar#44", "Signing in from radar stores a user token that outlives a restart", "in review", "reviewer · Codex", "4 min ago"],
      ["radar#51", "Slack channel list pages past 1,000 channels", "with arbiter", "arbiter · Claude", "11 min ago"],
      ["radar#47", "Show unread counts per channel in the side bar", "refining", "refiner · Claude", "20 min ago"],
      ["radar#39", "Resize no longer clears the screen on kitty", "deployed", "none", "2 h ago"],
      ["radar#42", "Keep the cursor row when a message arrives", "checks", "author · Claude", "26 min ago"],
      ["radar#55", "Search messages across every connected workspace", "working", "author · Claude", "1 min ago"],
    ];
    const names = ["Key", "Title", "Stage", "Agent", "Updated"];
    return (
      <Table {...args}>
        {names.map((name, c) => (
          <Column key={name} name={name} cellRenderer={(row) => <Cell>{issues[row][c]}</Cell>} />
        ))}
      </Table>
    );
  },
} satisfies Meta<typeof Table>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The table fills its container, so give the container a height. */
export const Default: Story = {};

export const WithoutRowHeader: Story = { args: { enableRowHeader: false } };

export const FewColumns: Story = {
  args: { columnWidths: [100, 420] },
  render: (args) => {
    const issues = [
      ["radar#44", "Signing in from radar stores a user token that outlives a restart"],
      ["radar#51", "Slack channel list pages past 1,000 channels"],
      ["radar#47", "Show unread counts per channel in the side bar"],
      ["radar#39", "Resize no longer clears the screen on kitty"],
      ["radar#42", "Keep the cursor row when a message arrives"],
      ["radar#55", "Search messages across every connected workspace"],
    ];
    return (
      <Table {...args}>
        <Column name="Key" cellRenderer={(row) => <Cell>{issues[row][0]}</Cell>} />
        <Column name="Title" cellRenderer={(row) => <Cell>{issues[row][1]}</Cell>} />
      </Table>
    );
  },
};
