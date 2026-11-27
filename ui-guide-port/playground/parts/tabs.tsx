import { Stack, Tab, TabPanel, Tabs } from "../../src";

export function Demo() {
  return (
    <Stack gap="s6" style={{ maxWidth: "var(--size-dialog)" }}>
      <Tabs label="Session 41" defaultValue="overview">
        <Tab value="overview">Overview</Tab>
        <Tab value="agents" count={4}>Agents</Tab>
        <Tab value="checks" count={3}>Checks</Tab>
        <Tab value="log">Log</Tab>
        <TabPanel value="overview">Project temet-work, started 26 Nov, 14:05.</TabPanel>
        <TabPanel value="agents">Four agents.</TabPanel>
        <TabPanel value="checks">Three checks.</TabPanel>
        <TabPanel value="log">No log yet.</TabPanel>
      </Tabs>
      <Tabs label="States" defaultValue="a">
        <Tab value="a">Chosen</Tab>
        <Tab value="b" state="hover">Hover</Tab>
        <Tab value="c" state="focus">Focus</Tab>
        <Tab value="d" state="pressed">Pressed</Tab>
      </Tabs>
    </Stack>
  );
}
