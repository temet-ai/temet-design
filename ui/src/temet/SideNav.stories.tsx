import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { Box, Console, Database, Desktop, GitBranch, GitRepo, Help, Layout, Link, Search, User } from "@blueprintjs/icons";
import {
  AppShell, Button, CutPanel, GroupList, Heading, ListRow, MeterList, PageHeader, SegmentedControl, SideNav, StageTag, TopBar,
} from "@temet-ai/design";

const meta = {
  title: "temet/SideNav",
  component: SideNav,
  args: { areas: [], onSelect: fn() },
} satisfies Meta<typeof SideNav>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Areas and their projects; radar is on screen, and three projects wait on the person. */
export const Projects: Story = {
  decorators: [(Story) => <div style={{ maxWidth: 260 }}><Story /></div>],
  render: (args) => (
    <SideNav
      {...args}
      selected="radar"
      areas={[
        {
          id: "temet",
          name: "temet",
          projects: [
            { id: "radar", name: "radar", icon: <Console />, waiting: 2 },
            { id: "mike", name: "mike", icon: <Database />, waiting: 1 },
            { id: "ask-kit", name: "ask-kit", icon: <Search /> },
            { id: "tether", name: "tether", icon: <Link /> },
          ],
        },
        {
          id: "guild",
          name: "guild",
          projects: [
            { id: "guild-ui", name: "guild-ui", icon: <Layout />, waiting: 1 },
            { id: "guild-api", name: "guild-api", icon: <Desktop /> },
            { id: "guild-base", name: "guild-base", icon: <Box /> },
          ],
        },
      ]}
    />
  ),
};

/** One area starts closed. */
export const ClosedArea: Story = {
  decorators: [(Story) => <div style={{ maxWidth: 260 }}><Story /></div>],
  render: (args) => (
    <SideNav
      {...args}
      selected="mike"
      defaultClosed={["guild"]}
      areas={[
        {
          id: "temet",
          name: "temet",
          projects: [
            { id: "radar", name: "radar", icon: <Console /> },
            { id: "mike", name: "mike", icon: <Database />, waiting: 12 },
          ],
        },
        { id: "guild", name: "guild", projects: [{ id: "guild-ui", name: "guild-ui", icon: <Layout /> }] },
      ]}
    />
  ),
};

/** The whole screen frame: the left column with groups, machines and limits, the top bar and the page head. */
export const InAppShell: Story = {
  parameters: { layout: "fullscreen" },
  render: (args) => (
    <AppShell
      navLabel="Projects, agents and machines"
      top={
        <TopBar
          product="temet-work"
          search={{ label: "Search issues in every project" }}
          end={
            <>
              <Button size="small" variant="minimal" icon={<Help />} aria-label="Help" />
              <Button size="small" variant="minimal" icon={<User />} aria-label="Account" />
            </>
          }
        />
      }
      nav={
        <SideNav
          {...args}
          selected="radar"
          areas={[
            {
              id: "temet",
              name: "temet",
              projects: [
                { id: "radar", name: "radar", icon: <Console />, waiting: 2 },
                { id: "mike", name: "mike", icon: <Database />, waiting: 1 },
                { id: "tether", name: "tether", icon: <Link /> },
              ],
            },
            { id: "guild", name: "guild", projects: [{ id: "guild-ui", name: "guild-ui", icon: <Layout />, waiting: 1 }] },
          ]}
        >
          <GroupList
            groups={[
              {
                id: "sign-in",
                name: "radar sign-in",
                note: "radar 0.4",
                agents: [
                  { id: "a1", role: "refiner", where: "omit · opus", status: "idle" },
                  { id: "a2", role: "author", where: "omit · sonnet", status: "running" },
                  { id: "a3", role: "reviewer", where: "deus · gpt-5-codex", status: "waiting" },
                ],
              },
              {
                id: "checkout",
                name: "guild checkout",
                note: "guild Q1",
                agents: [{ id: "a6", role: "reviewer", where: "mac · opus", status: "failed" }],
              },
            ]}
          />
          <MeterList
            title="Machines"
            meters={[
              { id: "omit", label: "omit", value: 3 / 4, reading: "3 / 4 slots" },
              { id: "deus", label: "deus", value: 1 / 2, reading: "1 / 2 slots" },
              { id: "mac", label: "mac", value: 1, reading: "2 / 2 slots" },
            ]}
          />
          <MeterList
            title="Limits"
            meters={[
              { id: "claude-5h", label: "Claude 5 h", value: 0.62, reading: "62%", note: "resets 14:20" },
              { id: "claude-7d", label: "Claude 7 d", value: 0.41, reading: "41%", note: "resets Mon 09:00" },
              { id: "codex-5h", label: "Codex 5 h", value: 0.18, reading: "18%", note: "resets 15:05" },
            ]}
          />
        </SideNav>
      }
    >
      <PageHeader
        title="radar"
        facts={[
          { icon: <Link />, label: "Issues", value: "GitHub temet-ai/radar" },
          { icon: <GitBranch />, label: "Code", value: "github.com/temet-ai/radar" },
        ]}
        actionsLabel="Group by"
        actions={
          <SegmentedControl
            size="small"
            intent="primary"
            defaultValue="milestone"
            options={[
              { label: "Milestone", value: "milestone" },
              { label: "Stage", value: "stage" },
              { label: "Group", value: "group" },
            ]}
          />
        }
      />
      <CutPanel padded>
        <Heading note="2 issues">radar 0.4</Heading>
        <ListRow strong title="radar#44 Signing in from radar stores a user token that outlives a restart" meta="reviewer · 4 min ago" end={<StageTag stage="in review" />} />
        <ListRow strong title="radar#51 Slack channel list pages past 1,000 channels" meta="arbiter · 11 min ago" end={<StageTag stage="with arbiter" />} />
      </CutPanel>
    </AppShell>
  ),
};

/** A project in no area sits at the top level, as in a setup with one project and no areas. */
export const NoAreas: Story = {
  args: { projects: [{ id: "clacks", name: "clacks", icon: <GitRepo />, waiting: 33 }], selected: "clacks" },
};
