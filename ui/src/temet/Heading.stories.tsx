import type { Meta, StoryObj } from "@storybook/react-vite";
import { Notifications } from "@blueprintjs/icons";
import { AttentionText, Heading } from "@temet-ai/design";

const meta = {
  title: "temet/Heading",
  component: Heading,
  args: { size: "section" },
  argTypes: { size: { control: "inline-radio", options: ["page", "pane", "section"] } },
  decorators: [(Story) => <div style={{ maxWidth: 440 }}><Story /></div>],
} satisfies Meta<typeof Heading>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A section title over rows in a side column. */
export const Section: Story = {
  render: (args) => <Heading {...args}>Machines</Heading>,
};

/** A note at the right end: a count, or how the rows are ordered. */
export const WithNote: Story = {
  render: (args) => (
    <Heading {...args} note="3, costliest to undo first">
      <AttentionText>
        <Notifications /> Needs you
      </AttentionText>
    </Heading>
  ),
};

/** The one title of a screen: the selected project. */
export const Page: Story = {
  args: { size: "page" },
  render: (args) => <Heading {...args}>radar</Heading>,
};

/** The title of the side pane: the selected issue. Long titles wrap. */
export const Pane: Story = {
  args: { size: "pane" },
  render: (args) => <Heading {...args}>Keep the agent's keyring token out of the build log when CI retries a failed step</Heading>,
};

/** The three sizes together, each over the text it heads. */
export const Scale: Story = {
  render: () => (
    <div>
      <Heading size="page">radar</Heading>
      <p className="bp6-text-muted">Issues in Linear · code on GitHub</p>
      <Heading size="pane">Rotate the deploy key on omit</Heading>
      <p>radar#44 · Review</p>
      <Heading note="2 groups">Groups</Heading>
      <p>reviewer · omit · opus</p>
    </div>
  ),
};
