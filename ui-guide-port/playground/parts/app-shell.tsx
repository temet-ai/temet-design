import { AppShell, Button, Line, NavBar, NavGroup, NavItem, PageHeader, Rail, RailItem, Section, StatusLabel, Stack, Text, TopBar, useAppShell } from "../../src";

const WINDOW = { height: "calc(var(--s8) * 6)", border: "var(--line) solid var(--rule)", overflow: "hidden" } as const;
const LINKS = [{ label: "Sessions", current: true }, { label: "Fleets" }, { label: "Knowledge" }];
const ROWS = ["Fix the session sort order", "Route links by profile", "Add the docker kit"];

const Nav = () => (
  <NavBar label="Sessions">
    <NavGroup label="Live" />
    <NavItem href="#app-shell" icon="run" count="4">Running</NavItem>
    <NavItem href="#app-shell" icon="clock" count="2">Waiting for you</NavItem>
    <NavGroup label="History" />
    <NavItem href="#app-shell" icon="file" count="12">Today</NavItem>
    <NavItem href="#app-shell" icon="layers" count="316" current>All sessions</NavItem>
  </NavBar>
);

const Pane = () => {
  const { setPaneOpen } = useAppShell();
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--s2)", padding: "var(--s2) var(--s2) var(--s2) var(--s4)", borderBottom: "var(--line) solid var(--rule)" }}>
        <b>temet-work</b><StatusLabel kind="running">Running</StatusLabel>
        <Button kind="quiet" size="sm" icon="close" iconOnly style={{ marginInlineStart: "auto" }} onClick={() => setPaneOpen(false)}>Close details of temet-work</Button>
      </div>
      <Section title="Checks" count={3} end="1 failed" defaultOpen><Line label="types" end="Passed" /><Line label="lint" end="2 warnings" /><Line label="tests" end="3 failed" /></Section>
      <Section title="Agents" count={4} end="2 running"><Line label="planner" end="Running" /></Section>
    </>
  );
};

const Main = () => {
  const { paneOpen, setPaneOpen } = useAppShell();
  return (
    <>
      <PageHeader title="All sessions" meta={<span>316 sessions, 4 running</span>}
        actions={<Button kind="primary" size="sm" icon="plus">Start</Button>} />
      <Stack gap="s2" style={{ padding: "var(--s4)" }}>
        {ROWS.map((r) => <Line key={r} label={<a href="#app-shell" onClick={(e) => { e.preventDefault(); setPaneOpen(true); }}>{r}</a>} />)}
        {!paneOpen && <Button size="sm" onClick={() => setPaneOpen(true)}>Show details</Button>}
      </Stack>
    </>
  );
};

export function Demo() {
  return (
    <Stack gap="s5">
      <Text role="caption" as="p">Full, with the side pane open (click Close, or a row, to see it slide; F6 moves between regions)</Text>
      <div style={WINDOW}><AppShell top={<TopBar links={LINKS} />} nav={<Nav />} pane={<Pane />} paneLabel="Details of temet-work" defaultPaneOpen><Main /></AppShell></div>
      <Text role="caption" as="p">Without the side pane</Text>
      <div style={WINDOW}><AppShell top={<TopBar links={LINKS} />} nav={<Nav />} pane={<Pane />}><Main /></AppShell></div>
      <Text role="caption" as="p">With the rail</Text>
      <div style={WINDOW}>
        <AppShell top={<TopBar links={LINKS} />} pane={<Pane />} defaultPaneOpen
          nav={<Rail label="Sessions"><RailItem href="#app-shell" icon="run" label="Running" /><RailItem href="#app-shell" icon="clock" label="Waiting for you" /><RailItem href="#app-shell" icon="layers" label="All sessions" current /></Rail>}>
          <Main />
        </AppShell>
      </div>
    </Stack>
  );
}
