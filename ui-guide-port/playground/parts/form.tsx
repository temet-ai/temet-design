import { useState } from "react";
import { Checkbox, Choice, Field, Form, Input, Radio, Select, Surface, type FormError } from "../../src";

export function Demo() {
  const [name, setName] = useState(""), [budget, setBudget] = useState("forty"), [errors, setErrors] = useState<FormError[]>([]), [sending, setSending] = useState(false);
  const check = (): FormError[] => [
    ...(/^[a-z0-9-]{3,40}$/i.test(name) ? [] : [{ field: "pf-name", message: "Name: use 3–40 letters, numbers or hyphens." }]),
    ...(/^\d+(\.\d+)?$/.test(budget) ? [] : [{ field: "pf-budget", message: "Budget: enter a number in dollars, for example 40." }]),
  ];
  const err = (id: string) => errors.find((e) => e.field === id) && (id === "pf-name" ? "Use 3–40 letters, numbers or hyphens." : "Enter a number, for example 40.");
  return (
    <Surface style={{ width: "min(100%, calc(var(--size-form) + 2 * var(--pad-surface)))" }}>
      <Form title="Start a fleet" submitLabel="Start" sending={sending} errors={errors} onCancel={() => setErrors([])}
        onSubmit={() => { const found = check(); setErrors(found); if (!found.length) { setSending(true); setTimeout(() => setSending(false), 1500); } }}>
        <Field id="pf-name" label="Name" error={err("pf-name")}><Input value={name} onChange={(e) => setName(e.target.value)} /></Field>
        <Field id="pf-proj" label="Project"><Select options={[{ value: "ask-kit", label: "ask-kit" }, { value: "temet-work", label: "temet-work" }, { value: "riski", label: "riski" }]} /></Field>
        <Field id="pf-budget" label="Budget in dollars" help="The fleet stops when it has spent this much." error={err("pf-budget")}><Input className="short" value={budget} onChange={(e) => setBudget(e.target.value)} /></Field>
        <fieldset><legend className="c-label">Workers</legend>
          <div className="c-row" style={{ gap: "var(--s4)" }}>{[1, 2, 4].map((n) => <Choice key={n} label={String(n)}><Radio name="pf-w" defaultChecked={n === 2} /></Choice>)}</div>
        </fieldset>
        <Choice label={<>Mail me when the fleet needs an answer <span className="muted">(optional)</span></>}><Checkbox defaultChecked /></Choice>
      </Form>
    </Surface>
  );
}
