import { useState } from "react";
import { ErrorSummary, InlineMessage, Stack } from "../../src";

export function Demo() {
  const [shown, setShown] = useState(true);
  return (
    <Stack gap="s4" style={{ maxWidth: "var(--size-dialog)" }}>
      <InlineMessage kind="danger" action="Test log">Tests failed on worker 2. Fix the failures and rerun.</InlineMessage>
      <InlineMessage kind="warning" action="Budget settings">Fleet ds-guide has used $36 of its $40 budget. Raise the budget or stop a worker.</InlineMessage>
      <InlineMessage kind="info">Reviewer starts when all 4 workers are done.</InlineMessage>
      <InlineMessage kind="success" action="Merge request 812">All 4 checks passed on temet-proxy.</InlineMessage>
      {shown && <InlineMessage kind="success" onClose={() => setShown(false)}>Fleet ds-guide finished all 16 tasks.</InlineMessage>}
      <ErrorSummary title="Fix 2 fields" items={[
        { text: "Budget: enter an amount in dollars, for example 40.", href: "#inline-message" },
        { text: "Project: choose temet-work, ask-kit or riski.", href: "#inline-message" }]} />
    </Stack>
  );
}
