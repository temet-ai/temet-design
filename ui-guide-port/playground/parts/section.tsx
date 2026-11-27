import { Line, Section, StatusLabel, Surface } from "../../src";

export function Demo() {
  return (
    <Surface style={{ padding: 0, maxWidth: "var(--size-dialog)" }}>
      <Section title="Checks" count={3} end={<StatusLabel kind="danger">1 failed</StatusLabel>} defaultOpen>
        <Line label="types" end={<StatusLabel kind="success">Passed</StatusLabel>} />
        <Line label="lint" end={<StatusLabel kind="warning">2 warnings</StatusLabel>} />
        <Line label="tests" end={<StatusLabel kind="danger">3 failed</StatusLabel>} />
      </Section>
      <Section title="Agents" count={4} end="2 running">
        <Line label="planner" end={<StatusLabel kind="success">Done</StatusLabel>} />
        <Line label="worker 1" end={<StatusLabel kind="running">Running</StatusLabel>} />
      </Section>
    </Surface>
  );
}
