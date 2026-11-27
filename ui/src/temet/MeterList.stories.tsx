import type { Meta, StoryObj } from "@storybook/react-vite";
import { MeterList } from "@temet-ai/design";

const meta = {
  title: "temet/MeterList",
  component: MeterList,
  args: { title: "Machines", meters: [] },
  decorators: [(Story) => <div style={{ maxWidth: 260 }}><Story /></div>],
} satisfies Meta<typeof MeterList>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Build slots in use on each machine; the mac is full. */
export const Machines: Story = {
  render: (args) => (
    <MeterList
      {...args}
      title="Machines"
      meters={[
        { id: "omit", label: "omit", value: 3 / 4, reading: "3 / 4 slots", barLabel: "omit build slots in use" },
        { id: "deus", label: "deus", value: 1 / 2, reading: "1 / 2 slots", barLabel: "deus build slots in use" },
        { id: "mac", label: "mac", value: 1, reading: "2 / 2 slots", barLabel: "mac build slots in use" },
      ]}
    />
  ),
};

/** Account limits, each with the time it resets. */
export const Limits: Story = {
  render: (args) => (
    <MeterList
      {...args}
      title="Limits"
      meters={[
        { id: "claude-5h", label: "Claude 5 h", value: 0.62, reading: "62%", note: "resets 14:20" },
        { id: "claude-7d", label: "Claude 7 d", value: 0.41, reading: "41%", note: "resets Mon 09:00" },
        { id: "codex-5h", label: "Codex 5 h", value: 0.18, reading: "18%", note: "resets 15:05" },
      ]}
    />
  ),
};

/** Nothing in use, with a count at the end of the heading. */
export const Empty: Story = {
  render: (args) => (
    <MeterList
      {...args}
      title="Machines"
      note="2"
      meters={[
        { id: "omit", label: "omit", value: 0, reading: "0 / 4 slots" },
        { id: "deus", label: "deus", value: 0, reading: "0 / 2 slots" },
      ]}
    />
  ),
};

/** A long label is cut short before the figure. */
export const LongLabel: Story = {
  render: (args) => (
    <MeterList
      {...args}
      title="Limits"
      meters={[{ id: "long", label: "Claude team account for radar and guild, 7 d", value: 0.97, reading: "97%", note: "resets Mon 09:00" }]}
    />
  ),
};
