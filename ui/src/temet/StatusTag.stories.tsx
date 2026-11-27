import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusTag, STATUS_NAMES } from "@temet-ai/design";

const meta = {
  title: "temet/StatusTag",
  component: StatusTag,
  args: { status: "running" },
  argTypes: {
    status: { control: "select", options: STATUS_NAMES },
    children: { control: "text", table: { type: { summary: "ReactNode" } } },
  },
} satisfies Meta<typeof StatusTag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Every status. Each pairs an icon and a word with its colour, so none relies on colour alone. */
export const AllStatuses: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <StatusTag status="passed" />
      <StatusTag status="resolved" />
      <StatusTag status="running" />
      <StatusTag status="inProgress" />
      <StatusTag status="waiting" />
      <StatusTag status="idle" />
      <StatusTag status="open" />
      <StatusTag status="blocked" />
      <StatusTag status="failed" />
    </div>
  ),
};

/** The word can carry more detail; the icon and colour stay those of the status. */
export const OwnWord: Story = {
  render: (args) => (
    <StatusTag {...args} status="passed">
      CI passed in 3 m 12 s
    </StatusTag>
  ),
};

/** Agents with their status, as in temet-work's side bar. */
export const AgentList: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 6, width: "100%", maxWidth: 320, boxSizing: "border-box" }}>
      {[
        { role: "refiner", runtime: "Claude · opus · omit", status: "idle" as const },
        { role: "author", runtime: "Claude · sonnet · omit", status: "running" as const },
        { role: "reviewer", runtime: "Codex · gpt-5-codex · deus", status: "waiting" as const },
        { role: "reviewer", runtime: "Claude · opus · mac", status: "failed" as const },
      ].map((a) => (
        <div key={a.role + a.runtime} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div>{a.role}</div>
            <div className="bp6-text-muted bp6-text-small">{a.runtime}</div>
          </div>
          <StatusTag status={a.status} />
        </div>
      ))}
    </div>
  ),
};
