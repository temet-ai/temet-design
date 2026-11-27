import type { Meta, StoryObj } from "@storybook/react-vite";
import { Classes, Code, H1, H2, H3, H4, H5, H6, Pre, Text } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Typography",
  component: H4,
  render: (args) => <H4 {...args}>Reviewer round 2</H4>,
} satisfies Meta<typeof H4>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Headings: Story = {
  render: () => (
    <div>
      <H1>radar 0.4</H1>
      <H2>Signing in from radar</H2>
      <H3>Decisions</H3>
      <H4>Reviewer round 2</H4>
      <H5>Checks</H5>
      <H6>Updated 4 min ago</H6>
    </div>
  ),
};

export const RunningText: Story = {
  render: () => (
    <div style={{ width: 420 }} className={Classes.RUNNING_TEXT}>
      <H4>Why keyring</H4>
      <p>
        The author stores the token in the system keyring. It survives restarts and needs no key of our own. Run{" "}
        <Code>cargo nextest run -p radar-slack sign_in</Code> to prove it.
      </p>
      <p className={Classes.TEXT_MUTED}>Overturn this decision before the pull request merges.</p>
    </div>
  ),
};

export const EllipsizedText: Story = {
  render: () => (
    <div style={{ width: 240 }}>
      <Text ellipsize>Signing in from radar stores a user token that outlives a restart</Text>
    </div>
  ),
};

export const CodeAndPre: Story = {
  render: () => (
    <div style={{ width: 460 }}>
      <p>
        Branch <Code>radar-44-keyring-token</Code>
      </p>
      <Pre>{`cargo nextest run -p radar-slack revoked\n  PASS radar-slack revoked_token_returns_to_sign_in`}</Pre>
    </div>
  ),
};
