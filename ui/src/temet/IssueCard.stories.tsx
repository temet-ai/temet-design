import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { IssueActions, IssueCard } from "@temet-ai/design";

const meta = {
  title: "temet/IssueCard",
  component: IssueCard,
  args: {
    issueKey: "clacks#212",
    title: "Relays drop the GNU overhead when a message passes through more than three towers",
    updated: "6 min ago",
    decisions: 11,
    agents: [
      { id: "author-71", label: "author-71", status: "running" },
      { id: "investigator-6", label: "investigator-6", status: "running" },
    ],
    onOpen: fn(),
    movable: true,
    onAgentDrop: fn(),
  },
  decorators: [(Story) => <div style={{ width: "var(--tm-board-col-min)" }}><Story /></div>],
} satisfies Meta<typeof IssueCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** An issue with open decisions and two agents on it. */
export const Default: Story = {};

/** The card open in the pane. */
export const Selected: Story = { args: { selected: true } };

/** With its actions menu behind the button at the top right. */
export const WithMenu: Story = {
  render: (args) => (
    <IssueCard
      {...args}
      menu={
        <IssueActions
          stage="fixing"
          onOpen={() => {}}
          onRefine={() => {}}
          onMove={() => {}}
          assignable={[{ id: "refiner-82", label: "refiner-82", detail: "free" }]}
          onAssign={() => {}}
          assigned={[{ id: "author-71", label: "author-71", detail: "clacks#212" }]}
          onUnassign={() => {}}
        />
      }
    />
  ),
};

/** A new issue: no agent, no decision. */
export const Quiet: Story = {
  args: { issueKey: "clacks#228", title: "Translate the status page into Überwaldean", decisions: 0, agents: [], updated: "10 h ago" },
};
