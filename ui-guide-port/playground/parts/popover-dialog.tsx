import { useState } from "react";
import { AlertDialog, Button, Choice, Checkbox, Dialog, Field, Input, Popover, Row, Stack } from "../../src";

export function Demo() {
  const [dialog, setDialog] = useState(false), [alert, setAlert] = useState(false), [name, setName] = useState("docker-kit");
  return (
    <Stack gap="s6">
      <Row gap="s5" style={{ alignItems: "start" }}>
        <Popover trigger={<Button size="sm" icon="filter">Filter</Button>} label="Filter sessions" title="Status"
          actions={(close) => <><Button kind="quiet" size="sm" onClick={close}>Clear</Button><Button kind="primary" size="sm" onClick={close}>Apply</Button></>}>
          <Stack gap="s2">
            <Choice label="Running"><Checkbox defaultChecked /></Choice>
            <Choice label="Waiting for you"><Checkbox defaultChecked /></Choice>
            <Choice label="Done"><Checkbox /></Choice>
          </Stack>
        </Popover>
        <Button onClick={() => setDialog(true)}>Rename fleet</Button>
        <Button kind="danger" onClick={() => setAlert(true)}>Delete temet-work</Button>
      </Row>
      <Dialog open={dialog} onOpenChange={setDialog} title="Rename fleet"
        discard={{ title: "Discard the new fleet name?", message: "The fleet keeps the name docker-kit.", onDiscard: () => setName("docker-kit") }}
        actions={<><Button kind="quiet" onClick={() => setDialog(false)}>Cancel</Button><Button kind="primary" onClick={() => setDialog(false)}>Rename</Button></>}>
        <Field label="Name"><Input value={name} onChange={(e) => setName(e.target.value)} /></Field>
      </Dialog>
      <AlertDialog open={alert} onOpenChange={setAlert} title="Delete temet-work?" confirmLabel="Delete" onConfirm={() => {}}>
        <p>Its 48 turns and 12 changed files are removed from mike. This cannot be undone.</p>
      </AlertDialog>
    </Stack>
  );
}
