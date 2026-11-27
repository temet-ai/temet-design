import type { Meta, StoryObj } from "@storybook/react-vite";
import { Heading, Meter } from "@temet-ai/design";

const meta = {
  title: "temet/Meter",
  component: Meter,
  args: { label: "omit", value: 0.75, reading: "3 / 4 slots" },
  argTypes: { value: { control: { type: "range", min: 0, max: 1, step: 0.01 } } },
  decorators: [(Story) => <div style={{ maxWidth: 260 }}><Story /></div>],
} satisfies Meta<typeof Meter>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A machine's build slots in use. */
export const Machine: Story = {};

/** An account's limit, with when it resets as a note. */
export const Limit: Story = {
  args: { label: "Claude Max 5 h", value: 0.62, reading: "62%", note: "resets 14:00" },
};

/** Nothing in use. */
export const Empty: Story = {
  args: { label: "deus", value: 0, reading: "0 / 2 slots" },
};

/** Full: every slot taken. */
export const Full: Story = {
  args: { label: "mac", value: 1, reading: "2 / 2 slots" },
};

/** A long label is cut short; the reading keeps its width. */
export const LongLabel: Story = {
  args: { label: "Claude Max weekly, all models", value: 0.41, reading: "41%", note: "resets Mon", barLabel: "Claude Max weekly use" },
};

/** Machines and limits under their headings, as in the left column. */
export const Column: Story = {
  render: () => (
    <div>
      <Heading>Machines</Heading>
      <Meter label="omit" value={0.75} reading="3 / 4 slots" />
      <Meter label="deus" value={0.5} reading="1 / 2 slots" />
      <Meter label="mac" value={1} reading="2 / 2 slots" />
      <Heading>Limits</Heading>
      <Meter label="Claude Max 5 h" value={0.62} reading="62%" note="resets 14:00" />
      <Meter label="Claude Max 7 d" value={0.99} reading="99%" note="resets Mon" />
    </div>
  ),
};
