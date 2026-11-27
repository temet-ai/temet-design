import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { MenuItem, Suggest, type ItemPredicate, type ItemRenderer } from "@temet-ai/design";

interface Agent {
  role: "refiner" | "author" | "reviewer" | "arbiter";
  runtime: "Claude" | "Codex";
  machine: "omit" | "deus" | "mac";
}

const meta = {
  title: "Blueprint/Suggest",
  component: Suggest,
  args: {
    items: [],
    itemRenderer: () => null,
    inputValueRenderer: () => "",
    onItemSelect: fn(),
    openOnKeyDown: true,
    popoverProps: { minimal: true },
    inputProps: { placeholder: "Reassign to an agent" },
  },
  render: (args) => {
    const agents: Agent[] = [
      { role: "refiner", runtime: "Claude", machine: "omit" },
      { role: "author", runtime: "Claude", machine: "omit" },
      { role: "reviewer", runtime: "Codex", machine: "deus" },
      { role: "arbiter", runtime: "Claude", machine: "omit" },
      { role: "author", runtime: "Claude", machine: "mac" },
      { role: "reviewer", runtime: "Claude", machine: "mac" },
    ];
    const name = (agent: Agent) => `${agent.role} · ${agent.runtime}`;
    const renderAgent: ItemRenderer<Agent> = (agent, { handleClick, handleFocus, modifiers }) => {
      if (!modifiers.matchesPredicate) return null;
      return (
        <MenuItem
          key={name(agent) + agent.machine}
          roleStructure="listoption"
          text={name(agent)}
          label={agent.machine}
          active={modifiers.active}
          onClick={handleClick}
          onFocus={handleFocus}
        />
      );
    };
    const filterAgent: ItemPredicate<Agent> = (query, agent) =>
      `${name(agent)} ${agent.machine}`.toLowerCase().includes(query.toLowerCase());
    return (
      <Suggest<Agent>
        {...args}
        items={agents}
        itemRenderer={renderAgent}
        itemPredicate={filterAgent}
        inputValueRenderer={name}
        noResults={<MenuItem disabled text="No match" roleStructure="listoption" />}
        defaultSelectedItem={args.defaultSelectedItem ? agents[2] : undefined}
      />
    );
  },
  decorators: [(Story) => <div style={{ width: 300 }}><Story /></div>],
} satisfies Meta<typeof Suggest<Agent>>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Starts with reviewer · Codex selected. */
export const Selected: Story = { args: { defaultSelectedItem: {} as Agent } };

/** Open on load so the list shows in a screenshot. */
export const Open: Story = {
  args: { popoverProps: { isOpen: true, usePortal: false, minimal: true } },
  decorators: [(Story) => <div style={{ height: 260 }}><Story /></div>],
  parameters: { docs: { story: { inline: false, height: "280px" } } },
};

export const Disabled: Story = { args: { disabled: true } };
