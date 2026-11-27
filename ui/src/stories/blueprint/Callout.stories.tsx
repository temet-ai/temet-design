import type { Meta, StoryObj } from "@storybook/react-vite";
import { Callout } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Callout",
  component: Callout,
  args: { title: "Keyring is locked", children: "radar cannot store the token until the keyring is unlocked." },
  argTypes: { intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"] } },
  decorators: [(Story) => <div style={{ width: 460 }}><Story /></div>],
} satisfies Meta<typeof Callout>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Each intent. The warning callout has a yellow outline and no fill. */
export const Intents: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Callout title="Review round 2 started">reviewer, Codex, is reading the pull request.</Callout>
      <Callout intent="primary" title="radar#44 is in review">Round 2 by reviewer, Codex.</Callout>
      <Callout intent="success" title="CI passed">Checks passed in 3 m 12 s.</Callout>
      <Callout intent="warning" title="Slot limit reached on mac">2 of 2 build slots are in use.</Callout>
      <Callout intent="danger" title="Checks failed on guild#209">checkout end-to-end test timed out.</Callout>
    </div>
  ),
};

export const WithoutTitle: Story = { args: { title: undefined, intent: "warning", children: "Overturning this decision restarts round 2." } };
