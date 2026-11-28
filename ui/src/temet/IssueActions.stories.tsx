import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { IssueActions } from "@temet-ai/design";

const meta = {
  title: "temet/IssueActions",
  component: IssueActions,
  args: {
    stage: "ready",
    onOpen: fn(),
    onRefine: fn(),
    onMove: fn(),
    onAssign: fn(),
    onUnassign: fn(),
    assignable: [
      { id: "author-69", label: "author-69", detail: "clacks#215" },
      { id: "refiner-82", label: "refiner-82", detail: "free" },
    ],
    assigned: [{ id: "author-71", label: "author-71", detail: "clacks#219" }],
  },
  decorators: [(Story) => <div style={{ width: 220 }}><Story /></div>],
} satisfies Meta<typeof IssueActions>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Every action: Open, Refine, Move to a stage, Assign an agent, Unassign one. Move to, Assign and Unassign open submenus. */
export const Default: Story = {};

/** In an issue's pane there is no Open: the issue is already open. */
export const InPane: Story = { args: { onOpen: undefined } };

/** With the daemon stopped no agent runs, so there is nothing to assign. */
export const NoAgents: Story = { args: { assignable: [], assigned: [] } };
