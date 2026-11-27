import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Disclosure, StatusTag, Tag } from "@temet-ai/design";

const meta = {
  title: "temet/Disclosure",
  component: Disclosure,
  args: { title: "Round 1 · reviewer · Codex", defaultOpen: true, onOpenChange: fn() },
} satisfies Meta<typeof Disclosure>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A review round whose points open and close under its heading. */
export const Open: Story = {
  render: (args) => (
    <div style={{ maxWidth: 440 }}>
      <Disclosure {...args} rightElement={<Tag minimal>2</Tag>}>
        <div style={{ display: "grid", gap: 8, padding: "4px 8px 8px 30px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
            <span>The token is written to ~/.config in plain text when the keyring is locked.</span>
            <StatusTag status="resolved" />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
            <span>No test for a revoked token.</span>
            <StatusTag status="resolved" />
          </div>
        </div>
      </Disclosure>
    </div>
  ),
};

export const Closed: Story = { args: { defaultOpen: false }, render: Open.render };
