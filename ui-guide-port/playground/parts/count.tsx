import { Count, Row, Text } from "../../src";

export function Demo() {
  return (
    <Row gap="s5">
      <Row gap="s2"><Text role="label">Dragging</Text><Count n={3} /></Row>
      <Row gap="s2"><Text role="label">Failed</Text><Count n={128} /></Row>
    </Row>
  );
}
