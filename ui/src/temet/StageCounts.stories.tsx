import type { Meta, StoryObj } from "@storybook/react-vite";
import { StageCounts } from "@temet-ai/design";

const meta = {
  title: "temet/StageCounts",
  component: StageCounts,
  args: { counts: { new: 27, ready: 22, working: 1, "in review": 2, fixing: 1, done: 91 } },
  decorators: [(Story) => <div style={{ maxWidth: "var(--tm-col-left)" }}><Story /></div>],
} satisfies Meta<typeof StageCounts>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A project with the daemon stopped: most issues new or ready, a few being worked, the stages after review empty. */
export const Default: Story = {};

/** Work moving through every stage. */
export const Busy: Story = {
  args: { counts: { new: 4, refining: 2, ready: 6, working: 3, "in review": 2, fixing: 1, "with arbiter": 1, merging: 1, deploying: 1, verifying: 1, done: 140 } },
};
