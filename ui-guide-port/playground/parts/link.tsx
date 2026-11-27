import { Link, Row, Stack } from "../../src";

export function Demo() {
  return (
    <Stack gap="s4">
      <p style={{ maxWidth: "var(--size-content-max)" }}>
        Fleet ds-guide finished 14 of 16 tasks. The other 2 are waiting for <Link href="#link">reviewer</Link>, and their notes are in the <Link href="#link">review log</Link>.
      </p>
      <Row gap="s5">
        <Link href="#link" standalone>View all 32 sessions</Link>
        <Link href="https://example.com" standalone external>ask-kit on GitHub</Link>
      </Row>
    </Stack>
  );
}
