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
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div>
        <div>omit: 3 of 4 slots</div>
        <ProgressBar {...args} value={0.75} intent="primary" />
      </div>
      <div>
        <div>deus: 1 of 2 slots</div>
        <ProgressBar {...args} value={0.5} intent="primary" />
      </div>
      <div>
        <div>mac: 2 of 2 slots</div>
        <ProgressBar {...args} value={1} intent="warning" />
      </div>
    </div>
  ),
};

export const AccountLimits: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div>
        <div>Claude, 5 hours: 62% used, resets 14:20</div>
        <ProgressBar {...args} value={0.62} />
      </div>
      <div>
        <div>Claude, 7 days: 41% used, resets Mon 09:00</div>
        <ProgressBar {...args} value={0.41} />
      </div>
      <div>
        <div>Codex, 5 hours: 18% used, resets 15:05</div>
        <ProgressBar {...args} value={0.18} />
      </div>
    </div>
  ),
};

/** Without a value the bar is indeterminate; use it while checks run for an unknown time. */
export const Indeterminate: Story = { args: { value: undefined, stripes: true, animate: true } };
