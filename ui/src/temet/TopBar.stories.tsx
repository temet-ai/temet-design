import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Help, User } from "@blueprintjs/icons";
import { AppShell, Button, TopBar } from "@temet-ai/design";

const meta = {
  title: "temet/TopBar",
  component: TopBar,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof TopBar>;
export default meta;
type Story = StoryObj<typeof meta>;

/** In AppShell: the product's name over the left column, search over the main column, help and the account at the end. */
export const InAppShell: Story = {
  render: (args) => (
    <AppShell
      navLabel="Projects"
      nav={null}
      top={
        <TopBar
          {...args}
          product="temet-work"
          search={{ label: "Search issues in every project", onChange: fn() }}
          end={
            <>
              <Button size="small" variant="minimal" icon={<Help />} aria-label="Help" />
              <Button size="small" variant="minimal" icon={<User />} aria-label="Account" />
            </>
          }
        />
      }
    />
  ),
};

/** A search with text in it. */
export const Searching: Story = {
  render: (args) => (
    <AppShell
      navLabel="Projects"
      nav={null}
      top={<TopBar {...args} product="temet-work" search={{ label: "Search issues in every project", defaultValue: "keyring" }} />}
    />
  ),
};

/** Search alone keeps its place over the main column. */
export const SearchOnly: Story = {
  render: (args) => (
    <AppShell navLabel="Projects" nav={null} top={<TopBar {...args} search={{ label: "Search issues in every project" }} />} />
  ),
};
