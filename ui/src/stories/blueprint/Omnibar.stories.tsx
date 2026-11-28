import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { useState } from "react";
import { Button, MenuItem, Omnibar, type ItemPredicate, type ItemRenderer } from "@temet-ai/design";

interface Issue {
  key: string;
  title: string;
  stage: string;
}

const meta = {
  title: "Blueprint/Omnibar",
  component: Omnibar,
  args: {
    items: [],
    itemRenderer: () => null,
    onItemSelect: fn(),
    inputProps: { placeholder: "Go to an issue" },
    isOpen: true,
    overlayProps: { usePortal: false },
    onClose: fn(),
  },
  // The omnibar's backdrop fills the whole view: the story's own window, or the docs frame.
  parameters: { layout: "fullscreen", docs: { story: { inline: false, height: "420px" } } },
  // An open omnibar needs the full view for its backdrop; the button story holds only its button.
  decorators: [(Story, { args }) => (args.isOpen ? <div style={{ height: "100vh", position: "relative" }}><Story /></div> : <Story />)],
  render: function Render(args) {
    const issues: Issue[] = [
      { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart", stage: "in review" },
      { key: "radar#51", title: "Slack channel list pages past 1,000 channels", stage: "with arbiter" },
      { key: "radar#47", title: "Show unread counts per channel in the side bar", stage: "refining" },
      { key: "radar#42", title: "Keep the cursor row when a message arrives", stage: "working" },
      { key: "mike#318", title: "Session list loses its scroll position after a refresh", stage: "working" },
      { key: "guild#209", title: "Checkout total ignores the discount on a second visit", stage: "in review" },
    ];
    const renderIssue: ItemRenderer<Issue> = (issue, { handleClick, handleFocus, modifiers }) => {
      if (!modifiers.matchesPredicate) return null;
      return (
        <MenuItem
          key={issue.key}
          roleStructure="listoption"
          text={`${issue.key}  ${issue.title}`}
          label={issue.stage}
          active={modifiers.active}
          onClick={handleClick}
          onFocus={handleFocus}
        />
      );
    };
    const filterIssue: ItemPredicate<Issue> = (query, issue) =>
      `${issue.key} ${issue.title}`.toLowerCase().includes(query.toLowerCase());
    return (
      <Omnibar<Issue>
        {...args}
        items={issues}
        itemRenderer={renderIssue}
        itemPredicate={filterIssue}
        noResults={<MenuItem disabled text="No match" roleStructure="listoption" />}
      />
    );
  },
} satisfies Meta<typeof Omnibar<Issue>>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithQuery: Story = { args: { query: "radar" } };

export const OpenedByButton: Story = {
  args: { isOpen: false, overlayProps: { usePortal: true } },
  // Drawn in the docs page itself, so the frame holds only the button and the omnibar opens over the page.
  parameters: { layout: "padded", docs: { story: { inline: true, height: "auto" } } },
  render: function Render(args) {
    const issues: Issue[] = [
      { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart", stage: "in review" },
      { key: "radar#51", title: "Slack channel list pages past 1,000 channels", stage: "with arbiter" },
      { key: "mike#318", title: "Session list loses its scroll position after a refresh", stage: "working" },
    ];
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button text="Go to issue" variant="outlined" onClick={() => setOpen(true)} />
        <Omnibar<Issue>
          {...args}
          isOpen={open}
          onClose={() => setOpen(false)}
          items={issues}
          itemRenderer={(issue, { handleClick, modifiers }) => (
            <MenuItem key={issue.key} roleStructure="listoption" text={`${issue.key}  ${issue.title}`} label={issue.stage} active={modifiers.active} onClick={handleClick} />
          )}
          itemPredicate={(query, issue) => `${issue.key} ${issue.title}`.toLowerCase().includes(query.toLowerCase())}
          noResults={<MenuItem disabled text="No match" roleStructure="listoption" />}
        />
      </>
    );
  },
};
