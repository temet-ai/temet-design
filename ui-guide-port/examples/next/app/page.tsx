// A server component page: Button and StatusLabel render on the server; Section is a client part ("use client").
import { Button, Line, Row, Section, Stack, StatusLabel, Surface, Text } from "@temet-ai/design";

export default function Page() {
  return (
    <main style={{ padding: "var(--s6)" }}>
      <Stack gap="s4">
        <Text role="title" as="h1">Sessions</Text>
        <Row gap="s3"><Button kind="primary" icon="plus">Start session</Button><Button>Rename</Button><StatusLabel kind="running">Running</StatusLabel></Row>
        <Surface style={{ padding: 0, maxWidth: "var(--size-dialog)" }}>
          <Section title="Checks" count={3} defaultOpen>
            <Line label="types" end={<StatusLabel kind="success">Passed</StatusLabel>} />
            <Line label="tests" end={<StatusLabel kind="danger">3 failed</StatusLabel>} />
          </Section>
        </Surface>
      </Stack>
    </main>
  );
}
