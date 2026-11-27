import type { Meta, StoryObj } from "@storybook/react-vite";
import { GitBranch, Link } from "@blueprintjs/icons";
import { PageHeader, SegmentedControl } from "@temet-ai/design";

const meta = {
  title: "temet/PageHeader",
  component: PageHeader,
  args: { title: "radar" },
} satisfies Meta<typeof PageHeader>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A project: where its issues and code live, and how its issues are grouped. */
export const Project: Story = {
  render: (args) => (
    <PageHeader
      {...args}
      title="radar"
      facts={[
        { icon: <Link />, label: "Issues", value: "GitHub temet-ai/radar" },
        { icon: <GitBranch />, label: "Code", value: "github.com/temet-ai/radar" },
      ]}
      actionsLabel="Group by"
      actions={
        <SegmentedControl
          size="small"
          intent="primary"
          defaultValue="milestone"
          options={[
            { label: "Milestone", value: "milestone" },
            { label: "Stage", value: "stage" },
            { label: "Group", value: "group" },
          ]}
        />
      }
    />
  ),
};

/** The title alone. */
export const TitleOnly: Story = {
  render: (args) => <PageHeader {...args} title="Machines" />,
};

/** Facts without controls. */
export const Facts: Story = {
  render: (args) => (
    <PageHeader
      {...args}
      title="omit"
      facts={[
        { label: "System", value: "Linux" },
        { label: "Build slots", value: "3 of 4 in use" },
      ]}
    />
  ),
};

/** In a narrow column the facts wrap and the controls move under the title. */
export const Narrow: Story = {
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
  render: (args) => (
    <PageHeader
      {...args}
      title="radar"
      facts={[
        { icon: <Link />, label: "Issues", value: "GitHub temet-ai/radar" },
        { icon: <GitBranch />, label: "Code", value: "github.com/temet-ai/radar" },
      ]}
      actionsLabel="Group by"
      actions={
        <SegmentedControl
          size="small"
          intent="primary"
          defaultValue="stage"
          options={[
            { label: "Milestone", value: "milestone" },
            { label: "Stage", value: "stage" },
            { label: "Group", value: "group" },
          ]}
        />
      }
    />
  ),
};
