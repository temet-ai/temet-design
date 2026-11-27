import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { useState } from "react";
import { MenuItem, MultiSelect, type ItemPredicate, type ItemRenderer } from "@temet-ai/design";

interface Repository {
  name: string;
  area: "temet" | "guild";
}

const meta = {
  title: "Blueprint/MultiSelect",
  component: MultiSelect,
  args: {
    items: [],
    itemRenderer: () => null,
    tagRenderer: (repo: Repository) => repo.name,
    selectedItems: [],
    onItemSelect: fn(),
    onRemove: fn(),
    placeholder: "Filter by repository",
    popoverProps: { minimal: true },
  },
  decorators: [(Story) => <div style={{ width: 420 }}><Story /></div>],
  render: function Render(args) {
    const repositories: Repository[] = [
      { name: "radar", area: "temet" },
      { name: "mike", area: "temet" },
      { name: "ask-kit", area: "temet" },
      { name: "tether", area: "temet" },
      { name: "guild-ui", area: "guild" },
      { name: "guild-api", area: "guild" },
      { name: "guild-base", area: "guild" },
    ];
    const [selected, setSelected] = useState<string[]>(args.selectedItems.map((repo) => repo.name));
    const renderRepository: ItemRenderer<Repository> = (repo, { handleClick, handleFocus, modifiers }) => {
      if (!modifiers.matchesPredicate) return null;
      return (
        <MenuItem
          key={repo.name}
          roleStructure="listoption"
          text={repo.name}
          label={repo.area}
          active={modifiers.active}
          selected={selected.includes(repo.name)}
          onClick={handleClick}
          onFocus={handleFocus}
        />
      );
    };
    const filterRepository: ItemPredicate<Repository> = (query, repo) =>
      `${repo.name} ${repo.area}`.toLowerCase().includes(query.toLowerCase());
    return (
      <MultiSelect<Repository>
        {...args}
        items={repositories}
        itemRenderer={renderRepository}
        itemPredicate={filterRepository}
        noResults={<MenuItem disabled text="No match" roleStructure="listoption" />}
        selectedItems={repositories.filter((repo) => selected.includes(repo.name))}
        onItemSelect={(repo, event) => {
          setSelected((prev) => (prev.includes(repo.name) ? prev.filter((n) => n !== repo.name) : [...prev, repo.name]));
          args.onItemSelect(repo, event);
        }}
        onRemove={(repo, index) => {
          setSelected((prev) => prev.filter((n) => n !== repo.name));
          args.onRemove?.(repo, index);
        }}
      />
    );
  },
} satisfies Meta<typeof MultiSelect<Repository>>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = {
  args: { selectedItems: [{ name: "radar", area: "temet" }, { name: "mike", area: "temet" }] },
};

/** Open on load so the list shows in a screenshot. */
export const Open: Story = {
  decorators: [(Story) => <div style={{ height: 300 }}><Story /></div>],
  parameters: { docs: { story: { inline: false, height: "320px" } } },
  args: { selectedItems: [{ name: "radar", area: "temet" }], popoverProps: { isOpen: true, usePortal: false, minimal: true } },
};
