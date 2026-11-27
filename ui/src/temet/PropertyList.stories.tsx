import type { Meta, StoryObj } from "@storybook/react-vite";
import { CutPanel, PropertyList, StatusTag, Tag } from "@temet-ai/design";

const meta = {
  title: "temet/PropertyList",
  component: PropertyList,
  args: { labelWidth: "normal", items: [] },
  argTypes: { labelWidth: { control: "inline-radio", options: ["normal", "narrow"] } },
  decorators: [(Story) => <div style={{ maxWidth: 440 }}><Story /></div>],
} satisfies Meta<typeof PropertyList>;
export default meta;
type Story = StoryObj<typeof meta>;

/** An issue's facts in the side pane. */
export const Issue: Story = {
  render: (args) => (
    <PropertyList
      {...args}
      items={[
        { label: "Milestone", value: "radar 0.4" },
        { label: "Group", value: "keyring" },
        { label: "Agent", value: "builder-2" },
        { label: "Round", value: "Not reviewed yet" },
        { label: "Updated", value: "12 min ago" },
      ]}
    />
  ),
};

/** Keys, branches and folders in the code face; a status as a StatusTag. */
export const PullRequest: Story = {
  render: (args) => (
    <PropertyList
      {...args}
      items={[
        { label: "Number", value: "#212" },
        { label: "Branch", value: "radar-44-keyring-token", mono: true },
        { label: "CI", value: <StatusTag status="passed">CI passed in 3 m 12 s</StatusTag> },
        { label: "Lines", value: "+184 −37" },
        { label: "Folder", value: "docs/plans/radar-44/", mono: true },
      ]}
    />
  ),
};

/** The narrow label column, for short labels inside a decision row. A list of tags wraps. */
export const Narrow: Story = {
  args: { labelWidth: "narrow" },
  render: (args) => (
    <PropertyList
      {...args}
      items={[
        {
          label: "Weighed",
          value: [
            <Tag minimal key="a">Keyring</Tag>,
            <Tag minimal key="b">Encrypted file in ~/.config</Tag>,
            <Tag minimal key="c">Environment variable</Tag>,
          ],
        },
        { label: "Why", value: "The keyring is already unlocked on omit and deus, and the token never touches the disk." },
      ]}
    />
  ),
};

/** In a padded CutPanel, as the issue pane shows an issue with no plan yet. */
export const InPanel: Story = {
  render: (args) => (
    <CutPanel padded>
      <PropertyList
        {...args}
        items={[
          { label: "Milestone", value: "radar 0.4" },
          { label: "Agent", value: "builder-2" },
          { label: "Machine", value: "omit" },
        ]}
      />
    </CutPanel>
  ),
};
