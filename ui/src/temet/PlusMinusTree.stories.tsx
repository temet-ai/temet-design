import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Box, Console, Database, Desktop, Layout, Link, Search } from "@blueprintjs/icons";
import { PlusMinusTree, Tag } from "@temet-ai/design";

const meta = {
  title: "temet/PlusMinusTree",
  component: PlusMinusTree,
  args: { contents: [], onNodeClick: fn(), onExpandedChange: fn() },
} satisfies Meta<typeof PlusMinusTree>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Areas and their repositories, as in temet-work's side bar. Click an area to open or close it. */
export const Default: Story = {
  render: (args) => (
    <div style={{ width: 260 }}>
      <PlusMinusTree
        {...args}
        defaultExpanded={["temet", "guild"]}
        contents={[
          {
            id: "temet",
            label: "temet",
            childNodes: [
              { id: "radar", label: "radar", icon: <Console />, isSelected: true, secondaryLabel: <Tag minimal>2</Tag> },
              { id: "mike", label: "mike", icon: <Database />, secondaryLabel: <Tag minimal>1</Tag> },
              { id: "ask-kit", label: "ask-kit", icon: <Search /> },
              { id: "tether", label: "tether", icon: <Link /> },
            ],
          },
          {
            id: "guild",
            label: "guild",
            childNodes: [
              { id: "guild-ui", label: "guild-ui", icon: <Layout />, secondaryLabel: <Tag minimal>1</Tag> },
              { id: "guild-api", label: "guild-api", icon: <Desktop /> },
              { id: "guild-base", label: "guild-base", icon: <Box /> },
            ],
          },
        ]}
      />
    </div>
  ),
};

/** One area open, one closed. */
export const OneAreaOpen: Story = {
  render: (args) => (
    <div style={{ width: 260 }}>
      <PlusMinusTree
        {...args}
        defaultExpanded={["temet"]}
        contents={[
          {
            id: "temet",
            label: "temet",
            childNodes: [
              { id: "radar", label: "radar", icon: <Console /> },
              { id: "mike", label: "mike", icon: <Database /> },
            ],
          },
          { id: "guild", label: "guild", childNodes: [{ id: "guild-ui", label: "guild-ui", icon: <Layout /> }] },
        ]}
      />
    </div>
  ),
};
