import { Help, Stack, Row, Surface, Switch } from "../../src";

const row = (title: string, help: string, on: boolean) => (
  <label style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--s4)", padding: "var(--s3) var(--pad-surface)" }}>
    <span style={{ display: "grid" }}><b>{title}</b><Help>{help}</Help></span>
    <Switch aria-label={title} defaultChecked={on} />
  </label>
);

export function Demo() {
  return (
    <Stack gap="s6">
      <Surface style={{ padding: 0, maxWidth: "calc(var(--s8) * 6)" }}>
        {row("Record every session", "Requests and responses.", true)}
        {row("Desktop notifications", "When a fleet needs an answer.", true)}
        {row("Compact rows", "Rows in tables and lists.", false)}
      </Surface>
      <Row gap="s6">
        <Switch label="Compact rows" /><Switch label="Compact rows" defaultChecked /><Switch label="Compact rows" state="focus" />
        <Switch label="Disabled off" disabled /><Switch label="Disabled on" disabled defaultChecked />
      </Row>
    </Stack>
  );
}
