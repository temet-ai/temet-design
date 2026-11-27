// The theme's faces and type sizes, drawn in the faces themselves, for the Type page.
import "./docs.css";

const sizes: [token: string, use: string, sample: string, face: string, weight: number][] = [
  ["--tm-text-page", "Page title", "radar", "--tm-font-text", 600],
  ["--tm-text-pane", "Pane title", "Signing in from radar stores a user token that outlives a restart", "--tm-font-text", 600],
  ["--tm-text-section", "Section title", "radar 0.4", "--tm-font-text", 600],
  ["--tm-text-body", "Body and controls", "Refuse to store the token when the keyring is locked", "--tm-font-text", 400],
  ["--tm-text-small", "Secondary text", "arbiter · Claude · 10:52", "--tm-font-text", 400],
  ["--tm-text-code", "Code", "cargo nextest run -p radar-slack sign_in", "--tm-font-code", 400],
];

/** The type scale: each size token with its use and a sample in the theme's face. */
export function TypeScale() {
  return (
    <div className="tm-docs-type sb-unstyled">
      {sizes.map(([token, use, sample, face, weight]) => (
        <div key={token} className="tm-docs-type-row">
          <code>{token}</code>
          <span>{use}</span>
          <span style={{ fontFamily: `var(${face})`, fontSize: `var(${token})`, fontWeight: weight }}>{sample}</span>
        </div>
      ))}
    </div>
  );
}

const faces: [token: string, name: string, use: string, sample: string][] = [
  ["--tm-font-text", "Archivo", "Text and controls, with a width axis for headings", "Needs you · Overturn before merge"],
  ["--tm-font-figure", "Big Shoulders Display", "Figures: counts and totals that lead a panel", "7 / 12 · 62 %"],
  ["--tm-font-code", "IBM Plex Mono", "Code, keys, branches and session ids", "radar#44 · a3f9c2e"],
];

/** The theme's three faces, each drawn in itself. */
export function Faces() {
  return (
    <div className="tm-docs-faces sb-unstyled">
      {faces.map(([token, name, use, sample]) => (
        <div key={token} className="tm-docs-face">
          <span style={{ fontFamily: `var(${token})`, fontSize: 24, fontWeight: token === "--tm-font-figure" ? 700 : 500 }}>{sample}</span>
          <strong>{name}</strong>
          <code>{token}</code>
          <span>{use}</span>
        </div>
      ))}
    </div>
  );
}
