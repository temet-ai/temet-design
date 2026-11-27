import { Stack, Text, TopBar, TopLink, TopLinks } from "../../src";

const LINKS = [{ label: "Sessions", current: true }, { label: "Fleets" }, { label: "Knowledge" }, { label: "Settings" }];

export function Demo() {
  return (
    <Stack gap="s5">
      <TopBar links={LINKS} search={{}} />
      <TopBar links={LINKS.slice(0, 3)} />
      <Text role="caption" as="p">Scrolled (shadow under the bar)</Text>
      <TopBar links={LINKS.slice(0, 3)} sticky scrolled />
      <Text role="caption" as="p">Link states: rest, hover, current</Text>
      <TopLinks><TopLink href="#top-bar">Fleets</TopLink><TopLink href="#top-bar" state="hover">Fleets</TopLink><TopLink href="#top-bar" current>Sessions</TopLink></TopLinks>
    </Stack>
  );
}
