import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";
import { fn } from "storybook/test";
import { StatusTag, Tab, Tabs } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Tabs",
  component: Tabs,
  args: { id: "issue-pane", defaultSelectedTabId: "plan", onChange: fn() },
  decorators: [(Story) => <div style={{ width: 520 }}><Story /></div>],
  render: (args) => (
    <Tabs {...args}>
      <Tab id="plan" title="Plan" panel={<p>Folder omit:~/work/radar-2. Merge: squash after CI and one approval.</p>} />
      <Tab id="pull" title="Pull request" panel={<StatusTag status="passed">CI passed in 3 m 12 s</StatusTag>} />
      <Tab id="review" title="Review" panel={<p>Round 2 by reviewer, Codex: 1 point open.</p>} />
      <Tab id="decisions" title="Decisions" panel={<p>2 decisions. The first can be overturned until the pull request merges.</p>} />
    </Tabs>
  ),
} satisfies Meta<ComponentProps<typeof Tabs>>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Vertical: Story = { args: { vertical: true } };

export const WithDisabledTab: Story = {
  render: (args) => (
    <Tabs {...args}>
      <Tab id="plan" title="Plan" panel={<p>Folder omit:~/work/radar-2.</p>} />
      <Tab id="pull" title="Pull request" panel={<p>radar-44-keyring-token</p>} />
      <Tab id="review" title="Review" disabled panel={<p>No review has started.</p>} />
    </Tabs>
  ),
};
