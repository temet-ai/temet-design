import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";
import { More } from "@blueprintjs/icons";
import { Button, Menu, MenuItem, OverflowList, Popover, Tag } from "@temet-ai/design";

type Repo = { name: string };

const meta = {
  title: "Blueprint/OverflowList",
  component: OverflowList,
  args: { collapseFrom: "end" },
  argTypes: { collapseFrom: { control: "inline-radio", options: ["start", "end"] } },
  decorators: [(Story) => <div style={{ width: 280, display: "flex" }}><Story /></div>],
  render: (args) => (
    <OverflowList<Repo>
      {...(args as ComponentProps<typeof OverflowList<Repo>>)}
      items={["radar", "mike", "ask-kit", "tether", "guild-ui", "guild-api", "guild-base"].map((name) => ({ name }))}
      visibleItemRenderer={(repo) => <Tag key={repo.name} style={{ flexShrink: 0 }}>{repo.name}</Tag>}
      overflowRenderer={(items) => (
        <Popover
          content={
            <Menu>
              {items.map((r) => (
                <MenuItem key={r.name} text={r.name} />
              ))}
            </Menu>
          }
        >
          <Button variant="minimal" size="small" icon={<More />} aria-label={`${items.length} more repositories`} />
        </Popover>
      )}
    />
  ),
} satisfies Meta<ComponentProps<typeof OverflowList<Repo>>>;
export default meta;
type Story = StoryObj<Partial<ComponentProps<typeof OverflowList<Repo>>>>;

export const Default: Story = {};

export const CollapseFromStart: Story = { args: { collapseFrom: "start" } };

export const Wide: Story = {
  decorators: [(Story) => <div style={{ width: 560, display: "flex" }}><Story /></div>],
};
