import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { AppShell, Heading, SideNav, type SideNavArea, type SideNavPlace, type SideNavProject } from "@temet-ai/design";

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
              { id: "refiner-12", name: "refiner-12", on: "radar#47", detail: "Claude · omit · opus", status: "idle", since: "2m" },
              { id: "author-71", name: "author-71", on: "radar#44", detail: "Claude · omit · sonnet", status: "running", since: "14m" },
              { id: "reviewer-9", name: "reviewer-9", on: "radar#44", detail: "Codex · deus · gpt-5-codex", status: "waiting", since: "3m" },
              { id: "investigator-4", name: "investigator-4", on: "radar#41", detail: "Claude · mac · sonnet", status: "blocked", since: "1h" },
            ],
          },
          { id: "unread", name: "unread counts", note: "radar 0.5", agents: [] },
        ],
      },
      {
        id: "mike",
        name: "mike",
        waiting: 1,
        groups: [{ id: "fleet", name: "fleet", note: "mike 1.2", agents: [{ id: "author-3", name: "author-3", on: "mike#310", status: "running", since: "<1m" }, { id: "reviewer-8", name: "reviewer-8", on: "mike#305", status: "passed", since: "6m" }] }],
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

/** Holds the areas and the projects in no area as an app would, and moves and adds them as the person asks. */
function useProjects(startAreas: SideNavArea[], startLoose: SideNavProject[]) {
  const [state, setState] = useState({ areas: startAreas, projects: startLoose });
  const onMoveProject = (id: string, to: SideNavPlace) =>
    setState(({ areas: was, projects: wasLoose }) => {
      const moved = [...was.flatMap((a) => a.projects), ...wasLoose].find((q) => q.id === id);
      if (!moved) return { areas: was, projects: wasLoose };
      const without = (list: SideNavProject[]) => list.filter((q) => q.id !== id);
      const into = (list: SideNavProject[]) => {
        const at = to.before ? list.findIndex((q) => q.id === to.before) : -1;
        return at < 0 ? [...list, moved] : [...list.slice(0, at), moved, ...list.slice(at)];
      };
      const areasNow = was.map((a) => ({ ...a, projects: without(a.projects) }));
      return to.area
        ? { areas: areasNow.map((a) => (a.id === to.area ? { ...a, projects: into(a.projects) } : a)), projects: without(wasLoose) }
        : { areas: areasNow, projects: into(without(wasLoose)) };
    });
  const onMoveArea = (id: string, before?: string) =>
    setState(({ areas: was, projects: wasLoose }) => {
      const moved = was.find((a) => a.id === id);
      if (!moved) return { areas: was, projects: wasLoose };
      const rest = was.filter((a) => a.id !== id);
      const at = before ? rest.findIndex((a) => a.id === before) : -1;
      return { areas: at < 0 ? [...rest, moved] : [...rest.slice(0, at), moved, ...rest.slice(at)], projects: wasLoose };
    });
  const onAddProject = (area?: string) =>
    setState(({ areas: was, projects: wasLoose }) => {
      const taken = new Set([...was.flatMap((a) => a.projects), ...wasLoose].map((q) => q.id));
      let n = 1;
      while (taken.has(`new-project-${n}`)) n += 1;
      const added = { id: `new-project-${n}`, name: `new-project-${n}` };
      return area ? { areas: was.map((a) => (a.id === area ? { ...a, projects: [...a.projects, added] } : a)), projects: wasLoose } : { areas: was, projects: [...wasLoose, added] };
    });
  return { ...state, onMoveProject, onAddProject, onMoveArea };
}

/**
 * Two areas and a project in no area. radar is on screen, so its area has the moving hue edge and
 * its rule is full; three projects wait on the person. Under radar and mike, the groups working on
 * them with their agents, each with how long it has been in its state and its mark; author-71 is
 * the one switched to. Add a project with the button beside Projects or on a card, drag a heading
 * onto another heading or card to move it, and drag a card by its head to reorder the areas.
 */
export const Projects: Story = {
  args: { product: "temet-work", selected: "radar", selectedAgent: "author-71", onSelectAgent: fn(), onCollapsedChange: fn(), onProjectSettings: fn() },
  render: function Render(args) {
    const projects = useProjects(areas, loose);
    return <SideNav {...args} {...projects} />;
  },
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

/** The five project colours. Without `colour` the projects take them in order down the column; the tiles' letters differ without them. */
export const Colours: Story = {
  args: {
    product: "temet-work",
    projects: ["clacks", "semaphore-hub", "tower-rota", "watch-rota", "grand-trunk"].map((name) => ({ id: name, name })),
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
    const projects = useProjects(areas, loose);
    const project = [...projects.areas.flatMap((a) => a.projects), ...projects.projects].find((p) => p.id === shown);
    return (
      <AppShell
        navWidth={width}
        navCollapsed={collapsed}
        onNavWidthChange={setWidth}
        onNavCollapsedChange={setCollapsed}
        nav={
          <SideNav
            {...args}
            {...projects}
            product="temet-work"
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
