import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, NonIdealState } from "@temet-ai/design";

const meta = {
  title: "Blueprint/NonIdealState",
  component: NonIdealState,
  args: { icon: "inbox", title: "No issues in this milestone", description: "Issues added to radar 0.5 appear here." },
  argTypes: { layout: { control: "inline-radio", options: ["vertical", "horizontal"] } },
  decorators: [(Story) => <div style={{ width: 480 }}><Story /></div>],
} satisfies Meta<typeof NonIdealState>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithAction: Story = {
  render: (args) => <NonIdealState {...args} action={<Button intent="primary" text="New issue" />} />,
};

export const Horizontal: Story = { args: { layout: "horizontal" } };

export const Unreachable: Story = {
  args: { icon: "error", title: "Could not reach mike", description: "The connection to omit was refused." },
  render: (args) => <NonIdealState {...args} action={<Button text="Retry" />} />,
};
