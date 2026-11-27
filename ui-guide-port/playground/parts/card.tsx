import { Card, Cards, StatusLabel, Stack, Text } from "../../src";

export function Demo() {
  return (
    <Stack gap="s5">
      <Cards>
        <Card title="temet-work" href="#card" status={<StatusLabel kind="running">Running</StatusLabel>} figures={[{ value: "4", label: "agents" }, { value: "$12.40", label: "spent today" }]}>Fix the sort order in the session list.</Card>
        <Card title="ask-kit" href="#card" status={<StatusLabel kind="warning">Waiting for you</StatusLabel>} figures={[{ value: "2", label: "agents" }, { value: "$3.85", label: "spent today" }]}>Add the docker kit. The reviewer asked which compose file to read first.</Card>
        <Card title="herdr" href="#card" status={<StatusLabel kind="danger">Checks failed</StatusLabel>} figures={[{ value: "3", label: "agents" }, { value: "$7.10", label: "spent today" }]}>Route browser links by profile.</Card>
        <Card title="riski" href="#card" status={<StatusLabel kind="success">Done</StatusLabel>}>Score the best day per hour.</Card>
      </Cards>
      <Text role="caption">States</Text>
      <Cards style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
        <Card title="Rest" href="#card" status={<StatusLabel kind="success">Done</StatusLabel>}>Score the best day per hour.</Card>
        <Card title="Hover" href="#card" state="hover" status={<StatusLabel kind="success">Done</StatusLabel>}>Score the best day per hour.</Card>
        <Card title="Focus" href="#card" state="focus" status={<StatusLabel kind="success">Done</StatusLabel>}>Score the best day per hour.</Card>
      </Cards>
    </Stack>
  );
}
