import { useState } from "react";
import { Banner, Button, InlineMessage, Row, Stack, Toast, ToastRegion } from "../../src";

export function Demo() {
  const [toast, setToast] = useState<{ id: number; kind: "success" | "danger"; text: string; action?: string } | null>(null);
  const show = (kind: "success" | "danger", text: string, action?: string) => setToast({ id: Date.now(), kind, text, action });
  return (
    <Stack gap="s5">
      <Row gap="s2">
        <Button onClick={() => show("success", "Fleet docker-kit started with 2 workers.")}>Start (auto)</Button>
        <Button onClick={() => show("success", "Fleet docker-kit paused.", "Undo")}>Pause (action)</Button>
        <Button onClick={() => show("danger", "Could not restart worker 2.", "Open log")}>Restart (danger)</Button>
      </Row>
      <Stack gap="s2">
        <Banner kind="info" action="Reload">A new version of mike is ready.</Banner>
        <Banner kind="warning" action="Budget settings">Fleet ds-guide has used $36 of its $40 budget.</Banner>
        <Banner kind="danger" action="Retry">mike cannot reach the proxy. Showing the last data it had.</Banner>
      </Stack>
      <InlineMessage kind="info">The callout is the inline message component.</InlineMessage>
      <ToastRegion>
        {toast && <Toast key={toast.id} kind={toast.kind} action={toast.action} onClose={() => setToast((t) => (t?.id === toast.id ? null : t))}>{toast.text}</Toast>}
      </ToastRegion>
    </Stack>
  );
}
