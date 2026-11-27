import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProgressBar } from "@temet-ai/design";

const meta = {
  title: "Blueprint/ProgressBar",
  component: ProgressBar,
  args: { value: 0.62, stripes: false, animate: false },
  argTypes: {
    intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"] },
    value: { control: { type: "range", min: 0, max: 1, step: 0.01 } },
  },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
} satisfies Meta<typeof ProgressBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const BuildSlots: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--tm-space-5)", width: "var(--tm-col-left)" }}>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between" }}><span>omit</span><span>3 / 4 slots</span></div>
        <ProgressBar {...args} value={0.75} intent="primary" />
      </div>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between" }}><span>deus</span><span>1 / 2 slots</span></div>
        <ProgressBar {...args} value={0.5} intent="primary" />
      </div>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between" }}><span>mac</span><span>2 / 2 slots</span></div>
        <ProgressBar {...args} value={1} intent="primary" />
      </div>
    </div>
  ),
};

export const AccountLimits: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--tm-space-5)", width: "var(--tm-col-left)" }}>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between" }}><span>Claude 5 h</span><span>62% · resets 14:20</span></div>
        <ProgressBar {...args} value={0.62} intent="primary" />
      </div>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between" }}><span>Claude 7 d</span><span>41% · resets Mon 09:00</span></div>
        <ProgressBar {...args} value={0.41} intent="primary" />
      </div>
    </div>
  ),
};

/** Without a value the bar is indeterminate; use it while checks run for an unknown time. */
export const Indeterminate: Story = { args: { value: undefined, stripes: true, animate: true } };
