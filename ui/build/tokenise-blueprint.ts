// Blueprint 6 compiles many of its colours into its CSS as literal hex and rgba values (the
// focus outline, links, tooltips, toasts, the tree's selected row, the table's selection, the
// date picker: about 170 rules). Remapping the --bp-palette-* variables does not reach those,
// so this Vite plugin rewrites each literal that equals a palette colour into that palette
// variable, in Blueprint's own CSS files only. The theme's remapped ramps then reach every rule.
//
// The palette is read from Blueprint's own :root block, so the map follows Blueprint on upgrade.
// Only the ramps theme.css remaps are rewritten; white and the other hues stay literal.
// The plugin changes no rule's selector or property: blueprint-overrides.css holds those.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import type { Plugin } from "vite";

const RAMPS = /^(black|dark-gray-\d|gray-\d|light-gray-\d|blue-\d|green-\d|orange-\d|red-\d)$/;

function readPalette(): Map<string, string> {
  const require = createRequire(import.meta.url);
  const css = readFileSync(require.resolve("@blueprintjs/core/lib/css/blueprint.css"), "utf8");
  const root = /:root\s*\{([^}]*)\}/.exec(css)?.[1] ?? "";
  const byRgb = new Map<string, string>();
  for (const [, name, hex] of root.matchAll(/--bp-palette-([\w-]+)\s*:\s*#([0-9a-fA-F]{6})\b/g)) {
    if (!RAMPS.test(name)) continue;
    const n = parseInt(hex, 16);
    byRgb.set(`${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`, `--bp-palette-${name}`);
  }
  if (byRgb.size < 30) throw new Error(`tokenise-blueprint: read only ${byRgb.size} palette colours from Blueprint's CSS`);
  return byRgb;
}

function rewriteValue(value: string, palette: Map<string, string>): string {
  const swap = (r: number, g: number, b: number, alpha: string | undefined, literal: string) => {
    const name = palette.get(`${r},${g},${b}`);
    if (!name) return literal;
    return alpha === undefined ? `var(${name})` : `rgb(from var(${name}) r g b / ${alpha})`;
  };
  return value
    .replace(/#([0-9a-fA-F]{6})([0-9a-fA-F]{2})?\b/g, (lit, hex: string, a?: string) => {
      const n = parseInt(hex, 16);
      return swap((n >> 16) & 255, (n >> 8) & 255, n & 255, a === undefined ? undefined : String(+(parseInt(a, 16) / 255).toFixed(3)), lit);
    })
    .replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+%?))?\s*\)/g, (lit, r, g, b, a?: string) =>
      swap(+r, +g, +b, a, lit));
}

/** Rewrites the palette literals in one CSS file. Custom-property definitions of the palette itself are left alone. */
export function tokeniseCss(css: string, palette = readPalette()): string {
  return css.replace(/([{;]\s*)([-\w]+)(\s*:\s*)([^;{}]*)/g, (all, lead: string, prop: string, colon: string, value: string) =>
    prop.startsWith("--bp-palette-") ? all : lead + prop + colon + rewriteValue(value, palette));
}

export function tokeniseBlueprint(): Plugin {
  let palette: Map<string, string> | undefined;
  return {
    name: "temet:tokenise-blueprint",
    enforce: "pre",
    transform(code, id) {
      if (!/[\\/]@blueprintjs[\\/][^\\/]+[\\/]lib[\\/]css[\\/][^\\/?]+\.css(\?|$)/.test(id)) return null;
      palette ??= readPalette();
      return { code: tokeniseCss(code, palette), map: null };
    },
  };
}
