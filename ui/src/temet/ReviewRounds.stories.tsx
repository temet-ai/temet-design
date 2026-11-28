import type { Meta, StoryObj } from "@storybook/react-vite";
import { ReviewRounds } from "@temet-ai/design";

const meta = {
  title: "temet/ReviewRounds",
  component: ReviewRounds,
  args: {
    rounds: [
      {
        round: 1, by: "reviewer · Codex", status: "blocked",
        points: [
          { text: "The token is written to ~/.config in plain text when the keyring is locked.", reply: "Now refuses to store and asks to unlock the keyring.", resolved: true },
          { text: "No test for a revoked token.", reply: "Added radar-slack revoked.", resolved: true },
        ],
      },
      {
        round: 2, by: "reviewer · Codex", status: "inProgress",
        points: [
          { text: "sign_in() swallows the keyring error and returns Ok(()).", resolved: false },
          { text: "The retry loop has no upper bound.", reply: "Stops after three tries.", resolved: true },
        ],
      },
    ],
  },
  decorators: [(Story) => <div style={{ maxWidth: "var(--tm-col-right)" }}><Story /></div>],
} satisfies Meta<typeof ReviewRounds>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NotReviewed: Story = {
  args: { rounds: [] },
};
