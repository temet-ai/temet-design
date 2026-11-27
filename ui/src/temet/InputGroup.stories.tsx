import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Search } from "@blueprintjs/icons";
import { Button, FormGroup, InputGroup } from "@temet-ai/design";

const meta = {
  title: "temet/InputGroup",
  component: InputGroup,
  args: { onValueChange: fn() },
  argTypes: { intent: { control: "inline-radio", options: ["none", "primary", "warning", "danger"] } },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
} satisfies Meta<typeof InputGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Searching the issues, named by its aria-label. */
export const SearchIssues: Story = {
  args: { type: "search", leftIcon: <Search />, "aria-label": "Search issues", defaultValue: "keyring" },
};

/** A labelled field from FormGroup. */
export const Labelled: Story = {
  render: (args) => (
    <FormGroup label="Branch" labelFor="tm-branch">
      <InputGroup {...args} id="tm-branch" defaultValue="radar-44-keyring-token" />
    </FormGroup>
  ),
};

/** An action at the right end of the field. */
export const WithAction: Story = {
  args: { "aria-label": "Machine name", defaultValue: "omit", rightElement: <Button variant="minimal" text="Rename" /> },
};

/** A value that cannot be used, with the reason under it. */
export const Danger: Story = {
  render: (args) => (
    <FormGroup label="Milestone" labelFor="tm-milestone" helperText="radar 0.3 is closed" intent="danger">
      <InputGroup {...args} id="tm-milestone" intent="danger" defaultValue="radar 0.3" />
    </FormGroup>
  ),
};

/** Disabled while an agent holds the issue. */
export const Disabled: Story = {
  args: { "aria-label": "Assignee", defaultValue: "builder-2", disabled: true },
};

/** Small, for a filter in a panel header. */
export const Small: Story = {
  args: { size: "small", leftIcon: <Search />, "aria-label": "Filter agents", defaultValue: "omit" },
};
