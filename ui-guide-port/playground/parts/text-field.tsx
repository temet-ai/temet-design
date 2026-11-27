import { useState } from "react";
import { Field, Help, Input, InlineEdit, Search, Stack, Row, Grid, Surface, Token } from "../../src";

const usd = (v: string) => (/^\d+(\.\d+)?$/.test(v) ? undefined : "Enter a number in dollars, for example 40.");

export function Demo() {
  const [q, setQ] = useState("ask-router");
  const [names, setNames] = useState(["planner", "worker 1", "reviewer"]);
  const [budget, setBudget] = useState("40");
  return (
    <Stack gap="s6">
      <Grid cols={2} gap="s6" style={{ maxWidth: "calc(var(--s8) * 10 + var(--s6))" }}>
        <Field label="Project name" help="Lower case, with hyphens between words."><Input defaultValue="temet-work" /></Field>
        <Field label="Budget" error="Enter a number in dollars, for example 40."><Input defaultValue="forty" /></Field>
      </Grid>
      <Grid cols={3} gap="s5">
        <Field label="Budget"><Input placeholder="for example, 40" /></Field>
        <Field label="Budget"><Input defaultValue="40" /></Field>
        <Field label="Budget"><Input defaultValue="40" state="focus" /></Field>
        <Field label="Branch" opt><Input defaultValue="feature/ask-router" /></Field>
        <Field label="Project (read only)"><Input defaultValue="temet-work" readOnly /></Field>
        <Field label="Budget"><Input defaultValue="40" disabled /></Field>
      </Grid>
      <Grid cols={3} gap="s5">
        <Field label="Notes for reviewer"><textarea className="c-input" defaultValue="Check the router changes against the ask-kit tests." /></Field>
        <Field><Search value={q} onChange={(e) => setQ(e.target.value)} onClear={() => setQ("")} /></Field>
        <Field><Search size="sm" placeholder="Filter rows" /></Field>
      </Grid>
      <Field label="Agents" help="Comma or Enter makes a token." className="x-tok" >
        {(p) => (
          <div className="c-input tokens">
            {names.map((n) => <Token key={n} onRemove={() => setNames(names.filter((x) => x !== n))}>{n}</Token>)}
            <input {...p} aria-label="Add an agent" style={{ flex: 1, minWidth: "var(--s8)", border: 0, outline: 0, background: "none", font: "inherit", color: "inherit", padding: "0 var(--s1)" }} />
          </div>
        )}
      </Field>
      <Row gap="s3"><Token>planner</Token><Token sel>worker 1</Token></Row>
      <Surface style={{ maxWidth: "calc(var(--s8) * 5)" }}>
        <Stack gap="s3">
          <Help>Session 41</Help>
          <InlineEdit name="Session name" value="Review the ask-kit router" onSave={() => {}} />
          <InlineEdit name="Budget" value={budget} format={(v) => `$${v} per day`} validate={usd} onSave={setBudget} />
        </Stack>
      </Surface>
    </Stack>
  );
}
