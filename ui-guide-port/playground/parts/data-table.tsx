import { Button, DataTable, MenuItem, MenuSeparator, StatusLabel, Stack, type Column, type StatusKind } from "../../src";

type Session = { project: string; task: string; status: [StatusKind, string]; cost: number; when: string };
const DATA: Session[] = [
  { project: "temet-work", task: "Fix the session sort order", status: ["running", "Running"], cost: 12.4, when: "13:25" },
  { project: "herdr", task: "Route links by profile", status: ["danger", "Checks failed"], cost: 7.1, when: "Yesterday" },
  { project: "temet-proxy", task: "Cache token counts", status: ["neutral", "Paused"], cost: 5.36, when: "Yesterday" },
  { project: "ask-kit", task: "Add the docker kit", status: ["warning", "Waiting for you"], cost: 3.85, when: "12:02" },
  { project: "gg", task: "Rename the fleet seats", status: ["success", "Done"], cost: 1.2, when: "Mon 23 Nov" },
  { project: "riski", task: "Score the best day", status: ["success", "Done"], cost: 0.92, when: "09:40" },
];
const COLS: Column<Session>[] = [
  { key: "project", header: "Project", sortable: true, render: (r) => <b style={{ fontWeight: 600 }}>{r.project}</b> },
  { key: "task", header: "Task" },
  { key: "status", header: "Status", render: (r) => <StatusLabel kind={r.status[0]}>{r.status[1]}</StatusLabel>, sortable: true, sortValue: (r) => r.status[1] },
  { key: "cost", header: "Cost", numeric: true, sortable: true, render: (r) => `$${r.cost.toFixed(2)}` },
  { key: "when", header: "Last active", className: "muted" },
];
const actions = () => (
  <>
    <MenuItem icon="arrow">Open</MenuItem>
    <MenuItem icon="edit">Rename</MenuItem>
    <MenuSeparator />
    <MenuItem icon="close" danger>Stop</MenuItem>
  </>
);

export function Demo() {
  return (
    <Stack gap="s6">
      <DataTable label="Sessions" columns={COLS} rows={DATA} rowKey={(r) => r.project} rowLabel={(r) => r.project} selectable
        defaultSelected={["temet-work", "herdr"]} defaultSort={{ key: "cost", direction: "descending" }} rowActions={actions}
        selectAllLabel="Select all sessions" summary="6 sessions" toolbar={<Button size="sm" icon="filter">Filter</Button>}
        selectionActions={<Button size="sm" aria-label="Stop selected sessions">Stop</Button>} />
      <DataTable label="Sessions, sticky header" columns={COLS.slice(0, 4)} rows={DATA} rowKey={(r) => r.project} rowLabel={(r) => r.project} stickyHeader maxHeight="calc(var(--size-row) * 4)" />
      <DataTable label="Empty sessions" columns={COLS.slice(0, 3)} rows={[]} rowKey={(r) => r.project} rowLabel={(r) => r.project} summary="0 sessions"
        empty={<><b>No sessions yet</b><span>Sessions appear here when a fleet starts.</span></>} />
      <DataTable label="Loading sessions" columns={COLS.slice(0, 3)} rows={[]} rowKey={(r) => r.project} rowLabel={(r) => r.project} loading />
    </Stack>
  );
}
