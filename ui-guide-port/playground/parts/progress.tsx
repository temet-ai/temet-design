import { useState } from "react";
import { Button, Progress, ProgressBlock, Row, Stack } from "../../src";

export function Demo() {
  const [done, setDone] = useState(1240);
  return (
    <Stack gap="s5" style={{ maxWidth: "var(--size-dialog)" }}>
      <ProgressBlock label="Indexing sessions" count={`${done.toLocaleString()} of 2,000`} longest="2,000 of 2,000" value={done} total={2000}
        valueText={`${done.toLocaleString()} of 2,000 sessions`}
        action={<Button kind="quiet" size="sm" onClick={() => setDone((d) => Math.min(2000, d + 400))}>Advance</Button>} />
      <ProgressBlock label="Starting fleet ds-guide" />
      <ProgressBlock label="Running checks on worker 2" count="3 of 4" bar={false}>Tests</ProgressBlock>
      <ProgressBlock label="Fleet ds-guide budget" count="$36 of $40" role="meter" value={36} total={40} valueText="$36 of $40" />
      <Row gap="s3"><Progress value={0.62} label="Fraction" /></Row>
      <Progress sm label="Searching" />
    </Stack>
  );
}
