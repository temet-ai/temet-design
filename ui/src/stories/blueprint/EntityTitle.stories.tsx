import type { Meta, StoryObj } from "@storybook/react-vite";
import { EntityTitle, StatusTag, Tag } from "@temet-ai/design";

const meta = {
  title: "Blueprint/EntityTitle",
  component: EntityTitle,
  args: { title: "radar#44", subtitle: "Signing in from radar stores a user token that outlives a restart", icon: "git-branch" },
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
} satisfies Meta<typeof EntityTitle>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Ellipsized: Story = { args: { ellipsize: true } };

export const WithTags: Story = {
  render: (args) => (
    <EntityTitle {...args} tags={<><Tag>Claude</Tag><StatusTag status="inProgress">In review</StatusTag></>} />
  ),
};

export const Loading: Story = { args: { loading: true } };
