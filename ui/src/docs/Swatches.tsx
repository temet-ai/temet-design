// Colour swatches for the Theme page. Each reads its variable's value from the page, so it shows
// what the theme sets now, including the attention colour the toolbar picked.
import { useEffect, useRef, useState } from "react";
import "./docs.css";

export interface SwatchesProps {
  /** Pairs of a CSS variable and what it is for. */
  colours: [variable: string, use: string][];
  /** How many swatches to a row; the default fills the row with as many as fit. */
  columns?: number;
}

/** A row of colour swatches, each with its variable, its value and what it is for. */
export function Swatches({ colours, columns }: SwatchesProps) {
  return (
    <div className="tm-docs-swatches sb-unstyled" style={columns ? { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` } : undefined}>
      {colours.map(([v, use]) => (
        <Swatch key={v} variable={v} use={use} />
      ))}
    </div>
  );
}

function Swatch({ variable, use }: { variable: string; use: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState("");
  useEffect(() => {
    const read = () => ref.current && setValue(getComputedStyle(ref.current).backgroundColor);
    read();
    const watch = new MutationObserver(read);
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-attention"] });
    return () => watch.disconnect();
  }, []);
  return (
    <div className="tm-docs-swatch">
      <div ref={ref} className="tm-docs-chip" style={{ background: `var(${variable})` }} />
      <code>{variable}</code>
      <span className="tm-docs-value">{toHex(value)}</span>
      <span>{use}</span>
    </div>
  );
}

/** A computed colour as hex, with its opacity when it has one: "#d41b6f at 20 %". */
function toHex(value: string) {
  let rgb: number[] | null = null;
  let alpha = 1;
  const a = value.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);
  const b = value.match(/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?/);
  if (a) {
    rgb = [a[1], a[2], a[3]].map(Number);
    alpha = a[4] === undefined ? 1 : Number(a[4]);
  } else if (b) {
    rgb = [b[1], b[2], b[3]].map((n) => Math.round(Number(n) * 255));
    alpha = b[4] === undefined ? 1 : Number(b[4]);
  }
  if (!rgb) return value;
  const hex = "#" + rgb.map((n) => n.toString(16).padStart(2, "0")).join("");
  return alpha < 1 ? `${hex} at ${Math.round(alpha * 100)} %` : hex;
}
