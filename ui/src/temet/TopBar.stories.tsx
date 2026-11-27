import type { Meta, StoryObj } from "@storybook/react-vite";
import { Help, Search, User } from "@blueprintjs/icons";
import { AppShell, Button, InputGroup, NavbarHeading, TopBar } from "@temet-ai/design";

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
          start={<NavbarHeading>temet-work</NavbarHeading>}
          search={<InputGroup size="small" fill leftIcon={<Search />} aria-label="Search issues in every project" />}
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
      top={
        <TopBar
          {...args}
          start={<NavbarHeading>temet-work</NavbarHeading>}
          search={<InputGroup size="small" fill leftIcon={<Search />} aria-label="Search issues in every project" defaultValue="keyring" />}
        />
      }
    />
  ),
};

/** Search alone keeps its place over the main column. */
export const SearchOnly: Story = {
  render: (args) => (
    <AppShell
      navLabel="Projects"
      nav={null}
      top={<TopBar {...args} search={<InputGroup size="small" fill leftIcon={<Search />} aria-label="Search issues in every project" />} />}
    />
  ),
};
