import { useState } from "react";
import { Menu, MenuButton, MenuItem, MenuSeparator, Row, Stack, Text } from "../../src";

const Sort = () => {
  const [by, setBy] = useState("Last active");
  return <>{["Name", "Last active", "Cost"].map((n) => <MenuItem key={n} checked={by === n} radio onClick={() => setBy(n)}>{n}</MenuItem>)}</>;
};

export function Demo() {
  const [show, setShow] = useState({ types: true, lint: true, tests: false });
  return (
    <Stack gap="s6">
      <Row gap="s6" style={{ alignItems: "start" }}>
        <Menu label="Actions">
          <MenuItem kbd="F2">Rename…</MenuItem>
          <MenuItem kbd="Ctrl+Alt+C">Copy path</MenuItem>
          <MenuItem>Archive</MenuItem>
          <MenuSeparator />
          <MenuItem danger>Delete…</MenuItem>
        </Menu>
        <Menu label="With icons">
          <MenuItem icon="play">Start session</MenuItem>
          <MenuItem icon="file">Open log</MenuItem>
          <MenuItem icon="sliders">Edit settings…</MenuItem>
        </Menu>
        <Menu label="Sort by"><Sort /></Menu>
        <Menu label="Show">
          {(["types", "lint", "tests"] as const).map((k) => (
            <MenuItem key={k} checked={show[k]} keepOpen onClick={() => setShow({ ...show, [k]: !show[k] })}>Show {k}</MenuItem>
          ))}
        </Menu>
        <Menu label="States">
          <MenuItem>Rename…</MenuItem>
          <MenuItem state="focus">Copy path</MenuItem>
          <MenuItem state="off">Archive</MenuItem>
        </Menu>
      </Row>
      <Text role="caption" as="p">Menu buttons: Down, Up, Home, End, letters, Escape and Tab work; Right opens the submenu.</Text>
      <Row gap="s4" style={{ alignItems: "start", minHeight: "calc(var(--s8) * 4)" }}>
        <MenuButton menuLabel="Session actions" menu={<>
          <MenuItem icon="play">Start session</MenuItem>
          <MenuItem icon="file" kbd="Ctrl+L">Open log</MenuItem>
          <MenuItem submenu={<><MenuItem>Name</MenuItem><MenuItem>Last active</MenuItem><MenuItem>Cost</MenuItem></>}>Sort sessions by</MenuItem>
          <MenuSeparator />
          <MenuItem danger>Stop</MenuItem>
        </>}>Session</MenuButton>
        <MenuButton kind="quiet" iconOnly icon="more" menuLabel="More actions" menu={<><MenuItem>Rename…</MenuItem><MenuItem>Copy path</MenuItem></>}>More actions for temet-work</MenuButton>
        <MenuButton defaultOpen kind="secondary" menu={<><MenuItem>Rename…</MenuItem><MenuItem>Copy path</MenuItem></>}>Open</MenuButton>
      </Row>
    </Stack>
  );
}
