import { Row, StatusLabel } from "../../src";

export function Demo() {
  return (
    <Row gap="s5">
      <StatusLabel kind="running">Running</StatusLabel><StatusLabel kind="success">Passed</StatusLabel><StatusLabel kind="warning">2 warnings</StatusLabel>
      <StatusLabel kind="danger">3 failed</StatusLabel><StatusLabel kind="neutral">Queued</StatusLabel><StatusLabel kind="info">Updated</StatusLabel>
    </Row>
  );
}
