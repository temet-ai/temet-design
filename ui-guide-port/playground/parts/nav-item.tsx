import { Nav, NavGroup, NavItem, Row, Surface } from "../../src";

export function Demo() {
  return (
    <Row gap="s6" style={{ alignItems: "start" }}>
      <Surface style={{ width: "calc(var(--s8) * 4)" }}>
        <Nav label="temet-work">
          <NavGroup label="Work" />
          <NavItem href="#nav-item" icon="run" count="12" current>Sessions</NavItem>
          <NavItem href="#nav-item" icon="layers">Fleets</NavItem>
          <NavItem href="#nav-item" icon="grid">Projects</NavItem>
          <NavGroup label="Knowledge" collapsible>
            <NavItem href="#nav-item" icon="book">Lessons</NavItem>
            <NavItem href="#nav-item" icon="clock">History</NavItem>
          </NavGroup>
          <NavGroup label="Settings" collapsible defaultOpen={false}>
            <NavItem href="#nav-item" icon="sliders">Preferences</NavItem>
          </NavGroup>
        </Nav>
      </Surface>
      <Nav label="States" style={{ width: "calc(var(--s8) * 3)" }}>
        <NavItem icon="run">Rest</NavItem>
        <NavItem icon="run" state="hover">Hover</NavItem>
        <NavItem icon="run" state="focus">Focus</NavItem>
        <NavItem icon="run" state="pressed">Pressed</NavItem>
        <NavItem icon="run" state="off">Unavailable</NavItem>
        <NavItem icon="run" current>Current</NavItem>
      </Nav>
    </Row>
  );
}
