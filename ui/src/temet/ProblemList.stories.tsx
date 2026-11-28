import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { ProblemList } from "@temet-ai/design";

const meta = {
  title: "temet/ProblemList",
  component: ProblemList,
  args: {
    onSend: fn(),
    problems: [
      { name: "tracker", text: "GitHub answered 502 three times; the next read is in 2 min" },
      { name: "start reviewer on clacks#203", text: "the runner could not open a terminal: no free slot on local; it tries again when one frees" },
    ],
  },
  decorators: [(Story) => <div style={{ maxWidth: 720 }}><Story /></div>],
} satisfies Meta<typeof ProblemList>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Two problems, each with Send to session at its end. */
export const Default: Story = {};

/** Without onSend, the rows have no button. */
export const ReadOnly: Story = { args: { onSend: undefined } };
