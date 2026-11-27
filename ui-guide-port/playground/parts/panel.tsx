import { useState } from "react";
import { Line, Panel, Section, SectionStack, Stack, StatusLabel, Button, Row } from "../../src";

const checks = <><Line label="types" end={<StatusLabel kind="success">Passed</StatusLabel>} /><Line label="lint" end={<StatusLabel kind="success">Passed</StatusLabel>} /><Line label="tests" end={<StatusLabel kind="danger">Failed</StatusLabel>} /></>;
const agents = <><Line label="planner" end={<StatusLabel kind="success">Done</StatusLabel>} /><Line label="worker 1" end={<StatusLabel kind="running">Running</StatusLabel>} /><Line label="worker 2" end={<StatusLabel kind="running">Running</StatusLabel>} /><Line label="reviewer" end={<StatusLabel kind="neutral">Waiting</StatusLabel>} /></>;
const files = <><Line label="src/sessions/sort.ts" end="+34 −8" number /><Line label="src/sessions/list.tsx" end="+12 −3" number /></>;
const sections = (open: boolean) => (
  <>
    <Section title="Checks" count="3" end={<StatusLabel kind="danger">1 failed</StatusLabel>} defaultOpen={open}>{checks}</Section>
    <Section title="Agents" count="4" end={<StatusLabel kind="running">2 running</StatusLabel>}>{agents}</Section>
    <Section title="Changed files" count="2" end="+46 −11 lines">{files}</Section>
  </>
);

export function Demo() {
  const [shown, setShown] = useState(true);
  return (
    <Row gap="s6" style={{ alignItems: "start" }}>
      <Stack gap="s3" style={{ width: "var(--size-pane)" }}>
        {shown
          ? <Panel title="temet-work" status={<StatusLabel kind="running">Running</StatusLabel>} onClose={() => setShown(false)}
              actions={<Button size="sm">Rerun tests</Button>}>{sections(true)}</Panel>
          : <Button size="sm" icon="sidebar" onClick={() => setShown(true)}>Show details</Button>}
      </Stack>
      <Stack gap="s3" style={{ width: "var(--size-pane)" }}>
        <SectionStack>{sections(false)}</SectionStack>
      </Stack>
    </Row>
  );
}
