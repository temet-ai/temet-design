// Colour swatches for the Theme page. Each reads its variable's value from the page, so it shows
// what the theme sets now, including the attention colour the toolbar picked.
import { useEffect, useRef, useState } from "react";
import "./docs.css";

export interface SwatchesProps {
  /** Pairs of a CSS variable and what it is for. */
  colours: [variable: string, use: string][];
}

/** A row of colour swatches, each with its variable, its value and what it is for. */
export function Swatches({ colours }: SwatchesProps) {
  return (
    <div className="tm-docs-swatches sb-unstyled">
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

function toHex(rgb: string) {
  const m = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);
  if (!m) return rgb;
  const hex = "#" + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, "0")).join("");
  return m[4] !== undefined && m[4] !== "1" ? `${hex} at ${Math.round(Number(m[4]) * 100)} %` : hex;
}
