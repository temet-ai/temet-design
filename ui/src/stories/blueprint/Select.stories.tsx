import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { useState } from "react";
import { CaretDown } from "@blueprintjs/icons";
import { Button, MenuItem, Select, type ItemPredicate, type ItemRenderer } from "@temet-ai/design";

interface Repository {
  name: string;
  area: "temet" | "guild";
  waiting: number;
}

const meta = {
  title: "Blueprint/Select",
  component: Select,
  args: {
    items: [],
    itemRenderer: () => null,
    onItemSelect: fn(),
    filterable: true,
    popoverProps: { minimal: true },
  },
  render: function Render(args) {
    const repositories: Repository[] = [
      { name: "radar", area: "temet", waiting: 2 },
      { name: "mike", area: "temet", waiting: 1 },
      { name: "ask-kit", area: "temet", waiting: 0 },
      { name: "tether", area: "temet", waiting: 0 },
      { name: "guild-ui", area: "guild", waiting: 1 },
      { name: "guild-api", area: "guild", waiting: 0 },
      { name: "guild-base", area: "guild", waiting: 0 },
    ];
    const renderRepository: ItemRenderer<Repository> = (repo, { handleClick, handleFocus, modifiers }) => {
      if (!modifiers.matchesPredicate) return null;
      return (
        <MenuItem
          key={repo.name}
          roleStructure="listoption"
          text={repo.name}
          label={repo.waiting > 0 ? `${repo.waiting} waiting` : repo.area}
          active={modifiers.active}
          disabled={modifiers.disabled}
          onClick={handleClick}
          onFocus={handleFocus}
        />
      );
    };
    const filterRepository: ItemPredicate<Repository> = (query, repo) =>
      `${repo.name} ${repo.area}`.toLowerCase().includes(query.toLowerCase());
    const [selected, setSelected] = useState<Repository>(repositories[0]);
    return (
      <Select<Repository>
        {...args}
        items={repositories}
        itemRenderer={renderRepository}
        itemPredicate={filterRepository}
        noResults={<MenuItem disabled text="No match" roleStructure="listoption" />}
        onItemSelect={(repo, event) => {
          setSelected(repo);
          args.onItemSelect(repo, event);
        }}
      >
        <Button text={selected.name} endIcon={<CaretDown />} variant="outlined" disabled={args.disabled} />
      </Select>
    );
  },
} satisfies Meta<typeof Select<Repository>>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Open on load so the list shows in a screenshot. */
export const Open: Story = {
  args: { popoverProps: { isOpen: true, usePortal: false, minimal: true } },
  decorators: [(Story) => <div style={{ height: 300 }}><Story /></div>],
  parameters: { docs: { story: { inline: false, height: "320px" } } },
};

export const NotFilterable: Story = { args: { filterable: false } };

export const Disabled: Story = { args: { disabled: true } };
