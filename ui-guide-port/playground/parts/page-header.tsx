import { Button, Meta, PageHeader, Stack, StatusLabel, Surface, Tab, Tabs } from "../../src";

const WIN = { border: "var(--line) solid var(--rule)", background: "var(--ground)" };

export function Demo() {
  return (
    <Stack gap="s5">
      <div style={WIN}>
        <PageHeader
          path={[{ label: "Sessions" }]} pathCurrent="temet-work" title="Fix the session sort order" status={<StatusLabel kind="running">Running</StatusLabel>}
          meta={<><Meta label="Started">13:25</Meta><Meta label="Agents">4</Meta></>}
          actions={<><Button>Pause</Button><Button kind="primary">Open in terminal</Button></>}
          tabs={<Tabs label="Session views" defaultValue="overview"><Tab value="overview">Overview</Tab><Tab value="turns" count={48}>Turns</Tab><Tab value="files" count={12}>Changed files</Tab></Tabs>} />
      </div>
      <div style={WIN}>
        <PageHeader title="Sessions" meta={<span>316 total, 4 running</span>} actions={<Button kind="primary" icon="plus">Start</Button>} />
      </div>
      <Surface style={{ padding: 0 }}>
        <PageHeader path={[{ label: "Sessions" }]} pathCurrent="ask-kit" title="Add the docker kit" status={<StatusLabel kind="warning">Waiting for you</StatusLabel>} />
      </Surface>
    </Stack>
  );
}
