import type { Meta, StoryObj } from "@storybook/react-vite";
import { GroupList } from "@temet-ai/design";

const meta = {
  title: "temet/GroupList",
  component: GroupList,
  args: { groups: [] },
  decorators: [(Story) => <div style={{ maxWidth: 260 }}><Story /></div>],
} satisfies Meta<typeof GroupList>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Two groups, each under its milestone. */
export const Default: Story = {
  render: (args) => (
    <GroupList
      {...args}
      groups={[
        {
          id: "sign-in",
          name: "radar sign-in",
          note: "radar 0.4",
          agents: [
            { id: "a1", role: "refiner", where: "omit · opus", detail: "Claude · omit · opus", status: "idle" },
            { id: "a2", role: "author", where: "omit · sonnet", detail: "Claude · omit · sonnet", status: "running" },
            { id: "a3", role: "reviewer", where: "deus · gpt-5-codex", detail: "Codex · deus · gpt-5-codex", status: "waiting" },
            { id: "a4", role: "arbiter", where: "omit · opus", detail: "Claude · omit · opus", status: "idle" },
          ],
        },
        {
          id: "checkout",
          name: "guild checkout",
          note: "guild Q1",
          agents: [
            { id: "a5", role: "author", where: "mac · sonnet", detail: "Claude · mac · sonnet", status: "passed" },
            { id: "a6", role: "reviewer", where: "mac · opus", detail: "Claude · mac · opus", status: "failed" },
          ],
        },
      ]}
    />
  ),
};

/** Each agent keeps to one line: a place or group name that does not fit is cut short, and hover shows the place whole. The status keeps its whole word. */
export const LongNames: Story = {
  render: (args) => (
    <GroupList
      {...args}
      groups={[
        {
          id: "slack",
          name: "radar Slack channel paging and unread counts",
          note: "radar 0.5",
          agents: [
            { id: "b1", role: "reviewer", where: "deus · claude-sonnet-5 · radar-44-keyring-token", status: "waiting" },
            { id: "b2", role: "author", where: "omit · claude-opus-5 · radar-51-channel-pages", status: "blocked" },
          ],
        },
      ]}
    />
  ),
};

/** A group whose agents have all been closed. */
export const NoAgents: Story = {
  render: (args) => <GroupList {...args} groups={[{ id: "base", name: "guild base", note: "guild Q1", agents: [] }]} />,
};

/** With the daemon stopped: the line says so and counts the agents in the record. */
export const NoAgentsRunning: Story = {
  render: (args) => (
    <GroupList {...args} groups={[{ id: "grand-trunk", name: "grand-trunk", note: "takes 0.4, 0.5 · refines 2 at once", agents: [], empty: "No agents running · 324 ended" }]} />
  ),
};
