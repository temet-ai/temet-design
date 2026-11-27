import { NavBar, NavGroup, NavItem, Rail, RailItem, RailSeparator, Row } from "../../src";

export function Demo() {
  return (
    <Row gap="s6" style={{ alignItems: "stretch" }}>
      <NavBar label="Sessions">
        <NavGroup label="Live" />
        <NavItem href="#nav-bar" icon="run" count="4" current>Running</NavItem>
        <NavItem href="#nav-bar" icon="clock" count="2">Waiting for you</NavItem>
        <NavGroup label="History" />
        <NavItem href="#nav-bar" icon="file" count="12">Today</NavItem>
        <NavItem href="#nav-bar" icon="layers" count="316">All sessions</NavItem>
      </NavBar>
      <Rail label="Sessions">
        <RailItem href="#nav-bar" icon="run" label="Running" current />
        <RailItem href="#nav-bar" icon="clock" label="Waiting for you" />
        <RailItem href="#nav-bar" icon="file" label="Today" />
        <RailItem href="#nav-bar" icon="layers" label="All sessions" />
        <RailSeparator />
        <RailItem href="#nav-bar" icon="grid" label="temet-work" />
        <RailItem href="#nav-bar" icon="grid" label="ask-kit" />
      </Rail>
    </Row>
  );
}
