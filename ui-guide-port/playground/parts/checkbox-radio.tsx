import { useState } from "react";
import { Checkbox, Choice, Radio, RadioGroup, Row, Stack } from "../../src";

export function Demo() {
  const [agents, setAgents] = useState({ planner: true, "worker 1": false, reviewer: true });
  const on = Object.values(agents).filter(Boolean).length;
  const all = on === 3, some = on > 0 && !all;
  return (
    <Stack gap="s6">
      <Row gap="s8" style={{ alignItems: "flex-start" }}>
        <fieldset style={{ border: 0, margin: 0, padding: 0, display: "grid", justifyItems: "start" }}>
          <legend style={{ fontSize: "var(--type-label)", fontWeight: "var(--weight-label)", padding: "0 0 var(--s1)" }}>Checks to run</legend>
          <Choice label="Types"><Checkbox defaultChecked /></Choice>
          <Choice label="Lint"><Checkbox defaultChecked /></Choice>
          <Choice label="Tests"><Checkbox /></Choice>
        </fieldset>
        <RadioGroup legend="Model for worker 1" name="m1" defaultValue="sonnet" options={[{ value: "haiku", label: "haiku" }, { value: "sonnet", label: "sonnet" }, { value: "opus", label: "opus" }]} />
        <fieldset style={{ border: 0, margin: 0, padding: 0, display: "grid", justifyItems: "start" }}>
          <legend style={{ fontSize: "var(--type-label)", fontWeight: "var(--weight-label)", padding: "0 0 var(--s1)" }}>Agents to stop</legend>
          <Choice label="All"><Checkbox checked={all} indeterminate={some} onChange={() => setAgents({ planner: !all, "worker 1": !all, reviewer: !all })} /></Choice>
          {(Object.keys(agents) as (keyof typeof agents)[]).map((k) => (
            <Choice key={k} label={k} style={{ marginInlineStart: "var(--s5)" }}><Checkbox checked={agents[k]} onChange={() => setAgents({ ...agents, [k]: !agents[k] })} /></Choice>
          ))}
        </fieldset>
      </Row>
      <Row gap="s6">
        <Choice label="Off"><Checkbox /></Choice><Choice label="On"><Checkbox defaultChecked /></Choice>
        <Choice label="Mixed"><Checkbox indeterminate /></Choice><Choice label="Focus"><Checkbox state="focus" /></Choice>
        <Choice label="Disabled" disabled><Checkbox disabled /></Choice><Choice label="Disabled on" disabled><Checkbox disabled defaultChecked /></Choice>
        <Choice label="Radio off"><Radio name="s" /></Choice><Choice label="Radio on"><Radio name="s" defaultChecked /></Choice>
      </Row>
      <RadioGroup legend="Checks to run" name="err" error="Choose at least one check." options={[{ value: "a", label: "Types" }, { value: "b", label: "Lint" }]} />
    </Stack>
  );
}
