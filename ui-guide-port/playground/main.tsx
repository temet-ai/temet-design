// Lists every part's playground entry by layer. A part adds itself in playground/parts/<id>.tsx and one line in PARTS.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../src/foundations/css/base.css";
import { Text } from "../src";
import { PARTS, type Part } from "./parts";

const LAYERS = ["foundations", "blocks", "components", "patterns", "templates"] as const;

function Entry({ part }: { part: Part }) {
  return (
    <section id={part.id} style={{ display: "grid", gap: "var(--s4)", padding: "var(--s6) 0", borderTop: "var(--line) solid var(--rule)" }}>
      <Text role="subsection" as="h2">{part.title}</Text>
      <part.Demo />
    </section>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <main style={{ maxWidth: "var(--size-content-max)", margin: "0 auto", padding: "var(--s6)" }}>
      <Text role="title" as="h1">Parts</Text>
      {LAYERS.map((layer) => (
        <div key={layer} id={layer}>
          <Text role="section" as="h2" style={{ marginTop: "var(--s7)" }}>{layer[0].toUpperCase() + layer.slice(1)}</Text>
          {PARTS.filter((p) => p.layer === layer).map((p) => <Entry key={p.id} part={p} />)}
        </div>
      ))}
    </main>
  </StrictMode>,
);
