import { Field, Grid, Row, Select, Stack } from "../../src";

const models = [{ value: "haiku" }, { value: "sonnet" }, { value: "opus" }];
const w = { width: "calc(var(--s8) * 4 + var(--s5))" };

export function Demo() {
  return (
    <Stack gap="s6">
      <Grid cols={3} gap="s6" style={{ alignItems: "start" }}>
        <Field label="Model for worker 1" className="" ><Select options={models} defaultValue="sonnet" /></Field>
        <Field label="Model for reviewer" ><Select options={models} defaultValue="sonnet" defaultOpen /></Field>
        <Field label="Project" error="Choose one to continue."><Select options={models} invalid /></Field>
      </Grid>
      <Grid cols={3} gap="s6" style={{ alignItems: "start", marginTop: "calc(var(--size-menu-item) * 3 + var(--s4))" }}>
        <Field label="Model"><Select options={models} defaultValue="sonnet" state="focus" /></Field>
        <Field label="Model"><Select options={models} defaultValue="sonnet" disabled /></Field>
        <Row gap="s2" style={{ alignItems: "center" }}>
          <span className="c-label" id="sort-l">Sort by</span>
          <div style={w}><Select size="sm" aria-labelledby="sort-l" options={[{ value: "recent", label: "Last active" }, { value: "name", label: "Name" }]} defaultValue="recent" /></div>
        </Row>
      </Grid>
    </Stack>
  );
}
