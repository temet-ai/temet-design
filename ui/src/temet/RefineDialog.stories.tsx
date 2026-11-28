import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { RefineDialog } from "@temet-ai/design";

const meta = {
  title: "temet/RefineDialog",
  component: RefineDialog,
  args: {
    isOpen: true,
    issueKey: "clacks#219",
    title: "Night lamps switch on by the clock instead of the light reading at each tower",
    checks: [
      { doneWhen: "Night lamps switch on when the tower's own light sensor reads below the level its operator set.", provenBy: "cargo nextest run -p clacks-lamps sensor_switches_on" },
      { doneWhen: "A failed sensor leaves the lamps on the clock, never on all day or off all night.", provenBy: "cargo nextest run -p clacks-lamps failed_sensor_uses_clock" },
      { doneWhen: "The six Überwald towers with older controllers stay on the clock, and the plan says so.", provenBy: "docs/handbook/lamps.md, read in review" },
    ],
    onClose: fn(),
    onSave: fn(),
  },
  parameters: { docs: { story: { inline: false, height: "560px" } } },
} satisfies Meta<typeof RefineDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

/** An issue with a plan: its title and three checks to edit, add to and delete. */
export const Default: Story = {};

/** A new issue with no plan yet. */
export const NoPlan: Story = { args: { issueKey: "clacks#228", title: "Translate the status page into Überwaldean", checks: [] } };
