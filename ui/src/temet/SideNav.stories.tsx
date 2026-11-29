import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { AppShell, Heading, SideNav, type SideNavArea, type SideNavProject } from "@temet-ai/design";

const meta = {
  title: "temet/SideNav",
  component: SideNav,
  args: { areas: [], onSelect: fn() },
  // The column as AppShell draws it: the left column's width (the rail's when collapsed), padded, on the panel surface.
  decorators: [
    (Story, { args, parameters }) =>
      parameters.layout === "fullscreen" ? (
        <Story />
      ) : (
        <div style={{ width: args.collapsed ? "var(--tm-col-rail)" : "var(--tm-col-left)", padding: args.collapsed ? "var(--tm-space-4) 0" : "var(--tm-space-4)", background: "var(--tm-surface-panel)" }}>
          <Story />
        </div>
      ),
  ],
} satisfies Meta<typeof SideNav>;
export default meta;
type Story = StoryObj<typeof meta>;

const areas: SideNavArea[] = [
  {
    id: "temet",
    name: "temet",
    projects: [
      {
        id: "radar",
        name: "radar",
        waiting: 2,
        groups: [
          {
            id: "sign-in",
            name: "sign-in",
            note: "radar 0.4",
            agents: [
              { id: "refiner-12", name: "refiner-12", on: "radar#47", detail: "Claude · omit · opus", status: "idle" },
              { id: "author-71", name: "author-71", on: "radar#44", detail: "Claude · omit · sonnet", status: "running" },
              { id: "reviewer-9", name: "reviewer-9", on: "radar#44", detail: "Codex · deus · gpt-5-codex", status: "waiting" },
            ],
          },
          { id: "unread", name: "unread counts", note: "radar 0.5", agents: [] },
        ],
      },
      {
        id: "mike",
        name: "mike",
        waiting: 1,
        groups: [{ id: "fleet", name: "fleet", note: "mike 1.2", agents: [{ id: "author-3", name: "author-3", on: "mike#310", status: "running" }] }],
      },
      { id: "ask-kit", name: "ask-kit" },
      { id: "tether", name: "tether" },
    ],
  },
  {
    id: "guild",
    name: "guild",
    projects: [
      { id: "guild-ui", name: "guild-ui", waiting: 3 },
      { id: "guild-api", name: "guild-api" },
      { id: "guild-base", name: "guild-base" },
    ],
  },
];
const loose: SideNavProject[] = [{ id: "dotfiles", name: "dotfiles" }];

/**
 * Two areas and a project in no area. radar is on screen, so its area has the hue edge and its rule
 * is full; three projects wait on the person. Under radar and mike, the groups working on them with
 * their agents; only the agents not running say their state, and author-71 is the one switched to.
 */
export const Projects: Story = {
  args: { product: "temet-work", areas, projects: loose, selected: "radar", selectedAgent: "author-71", onSelectAgent: fn(), onCollapsedChange: fn() },
};

/** A folded project says how many agents work on it. */
export const FoldedProject: Story = {
  args: { product: "temet-work", areas, selected: "radar", defaultClosed: ["radar"], onCollapsedChange: fn() },
};

/** A folded area says how many projects it holds and how many things in them wait on the person. */
export const FoldedArea: Story = {
  args: { product: "temet-work", areas, selected: "mike", defaultClosed: ["guild"], onCollapsedChange: fn() },
};

/** With no areas the projects stand alone, with no panel round them. */
export const NoAreas: Story = {
  args: {
    product: "temet-work",
    projects: [
      { id: "clacks", name: "clacks", waiting: 4 },
      { id: "watch-rota", name: "watch-rota" },
    ],
    selected: "clacks",
    onCollapsedChange: fn(),
  },
};

/** The four project colours. Without `colour` the projects take them in order down the column; the tiles' letters differ without them. */
export const Colours: Story = {
  args: {
    product: "temet-work",
    projects: ["clacks", "semaphore-hub", "tower-rota", "watch-rota"].map((name) => ({ id: name, name })),
    selected: "clacks",
  },
};

/** Collapsed: the rail, a tile per project in the same order, areas apart. The one on screen is selected; the Notifications icon marks one that waits. */
export const Rail: Story = {
  args: { areas, projects: loose, selected: "radar", collapsed: true, onCollapsedChange: fn() },
};

/**
 * In the frame: drag the column's edge to size it, or focus the edge and use the arrow keys. Dragged
 * under its narrowest width the column folds to the rail, and the rail dragged out opens it again;
 * the button at the top does both too.
 */
export const InAppShell: Story = {
  // On the docs page it draws in a frame of its own, as wide as the page.
  parameters: { layout: "fullscreen", docs: { story: { inline: false, height: "520px" } } },
  render: function Render(args) {
    const [width, setWidth] = useState<number>();
    // Under 768 px it starts as the rail, as an app would start it.
    const [collapsed, setCollapsed] = useState(() => window.matchMedia("(max-width: 767px)").matches);
    const [shown, setShown] = useState("radar");
    const project = [...areas.flatMap((a) => a.projects), ...loose].find((p) => p.id === shown);
    return (
      <AppShell
        navWidth={width}
        navCollapsed={collapsed}
        onNavWidthChange={setWidth}
        onNavCollapsedChange={setCollapsed}
        nav={
          <SideNav
            {...args}
            product="temet-work"
            areas={areas}
            projects={loose}
            selected={shown}
            onSelect={(id) => {
              setShown(id);
              args.onSelect?.(id);
            }}
            collapsed={collapsed}
            onCollapsedChange={setCollapsed}
          />
        }
      >
        <Heading level={1}>{project?.name}</Heading>
      </AppShell>
    );
  },
};
