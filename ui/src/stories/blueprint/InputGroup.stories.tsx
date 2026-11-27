import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Search, Filter } from "@blueprintjs/icons";
import { Button, InputGroup } from "@temet-ai/design";

const meta = {
  title: "Blueprint/InputGroup",
  component: InputGroup,
  args: { placeholder: "Issue key or title", onChange: fn() },
  argTypes: {
    intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"] },
    size: { control: "inline-radio", options: ["small", "medium", "large"] },
  },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
} satisfies Meta<typeof InputGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Search_: Story = {
  name: "Search",
  args: { type: "search", leftIcon: <Search />, placeholder: "Search issues" },
};

export const RightElement: Story = {
  args: {
    leftIcon: <Filter />,
    placeholder: "Filter agents",
    defaultValue: "reviewer",
    rightElement: <Button variant="minimal" size="small" text="Clear" />,
  },
};

export const Intents: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 8 }}>
      <InputGroup {...args} intent="primary" defaultValue="radar#44" />
      <InputGroup {...args} intent="success" defaultValue="mike#318" />
      <InputGroup {...args} intent="warning" defaultValue="guild#209" />
      <InputGroup {...args} intent="danger" defaultValue="radar#4x" />
    </div>
  ),
};

export const Disabled: Story = { args: { disabled: true, defaultValue: "omit" } };
