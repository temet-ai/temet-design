# Tokens, components and enforcement: turning a personal style into a closed set an agent cannot drift from

Notes current to 26 Nov 2026. Items marked [own knowledge] come from the researcher's background knowledge of the tools and were not re-verified against a fetched page this session. Treat them as leads to check.

## 1. Token formats and structure (DTCG, Style Dictionary, CSS vars, Tailwind v4 @theme, tiers)

### Takeaway
DTCG 2025.10 is the stable JSON source format (`.tokens.json`, `$value`/`$type`, `{alias}` references). Style Dictionary v5 or Terrazzo builds it into CSS variables and a Tailwind v4 `@theme` block, and `--color-*: initial` / `--*: initial` removes Tailwind's defaults so only your tokens exist as utilities. A semantic tier on top of primitives is what keeps agents from reaching for `red-500`.

### Cited Findings
- DTCG published its first stable spec, version 2025.10, on 28 Oct 2025, in three modules: Format, Color and Resolver (themes and modes). It is a Community Group report, not a W3C Standard or on the Standards Track. Later versions will supersede it. — [W3C DTCG announcement](https://w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/); [Format 2025.10](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/); [Resolver 2025.10](https://www.w3.org/community/reports/design-tokens/CG-FINAL-resolver-20251028/)
- Format rules: `$value` marks a token. `$type` may be inherited from the parent group, and tools must not infer it from the value. Optional properties are `$description`, `$extensions` (reverse-domain keys, which tools must preserve) and `$deprecated`. Aliases use `"{color.brand}"`, and JSON Pointer `$ref` can reach into sub-properties. Groups are objects without `$value`; `$root` gives a group a base value and `$extends` inherits another group. Types: color, dimension, fontFamily, fontWeight, duration, cubicBezier, number, plus the composites strokeStyle, border, transition, shadow, gradient and typography. Files use `.tokens` or `.tokens.json` and the media type `application/design-tokens+json`. Colours are objects such as `{"colorSpace":"srgb","components":[0,0.4,0.8],"hex":"#0066cc"}`. — [Format module 2025.10](https://www.designtokens.org/tr/2025.10/format/)
- Style Dictionary v5 reportedly adopted DTCG 2025.10 as its base format (third-party claim). It reads `$type` for DTCG tokens, and custom formats are registered with `registerFormat({ name, format: ({dictionary, options}) => ... })`. Helpers such as `fileHeader` and `formattedVariables` come from `style-dictionary/utils`. v3 material uses the older `formatter` key. — [uncinq STYLE-DICTIONARY notes](https://raw.githubusercontent.com/uncinq/design-tokens/HEAD/docs/STYLE-DICTIONARY.md); [SD 5.0.1 font-face example](https://app.unpkg.com/style-dictionary@5.0.1/files/examples/advanced/font-face-rules/sd.config.js); [SD format helpers README](https://unpkg.com/style-dictionary@5.0.1/examples/advanced/format-helpers/README.md)
- Tailwind v4 removes defaults per namespace or globally:
  ```css
  @import "tailwindcss";
  @theme {
    --*: initial;            /* or just --color-*: initial; */
    --spacing: 4px;
    --font-body: Inter, sans-serif;
    --color-lagoon: oklch(0.72 0.11 221.19);
  }
  ```
  After a namespace is reset, "all of the default utilities that use that namespace (like `bg-red-500`) will be removed". `@theme inline` is for variables that reference other variables, and `@theme static` emits every variable, used or not. Namespaces: `--color-*`, `--font-*`, `--text-*`, `--spacing-*`, `--radius-*`, `--shadow-*`, `--breakpoint-*`, `--container-*`, `--ease-*`, `--animate-*`, `--font-weight-*`, `--tracking-*`, `--leading-*` and others. — [Tailwind docs: Theme variables](https://tailwindcss.com/docs/theme)
- Practitioner advice: keep a semantic layer (for example `--color-border-error`, primary action) over reference colours, because "agents will pick raw reference values like red.500 if semantic tokens are not enforced". Enforce colour first and add spacing, typography, radius and shadow later. When spacing was enforced too early, agents invented token names that did not exist. — [Builder.io, 15 Jun 2026](https://www.builder.io/blog/how-to-make-ai-agents-follow-your-design-system)
- Terrazzo (the successor to Cobalt UI) parses and validates DTCG and ships token lint rules: `a11y/min-contrast` (WCAG 2.2 on declared token pairs: AA 4.5:1 and 3:1 by default, AAA 7:1 and 4.5:1), `a11y/min-font-size`, `core/consistent-naming` (for example kebab-case at error severity), `core/colorspace` and `core/descriptions`. — [Terrazzo linting docs](https://terrazzo.app/docs/linting/); [a11y-min-contrast source](https://app.unpkg.com/@terrazzo/parser@0.8.1/files/src/lint/plugin-core/rules/a11y-min-contrast.ts)

### Inferences
- Suggested layout:
  ```
  tokens/primitive.tokens.json   (color.gray.50..950, space.1..12, radius.*)
  tokens/semantic.tokens.json    (color.bg.surface, color.fg.muted, color.border.error → {color.red.600})
  tokens/component.tokens.json   (button.bg.primary → {color.action.primary}), kept small
  tokens/resolver.json           (light/dark modes, DTCG Resolver)
  build/tokens.css               (:root vars)
  build/theme.css                (@theme { --*: initial; semantic tokens only })
  ```
  Expose only the semantic tier as Tailwind utilities, for example `--color-surface` and `--color-fg-muted`. Primitives stay as plain `:root` variables or are left out of the output altogether, so the agent cannot write `bg-gray-500`.
- Agents follow the tier best when it is small and every name states its purpose (`fg-muted`, not `gray-600`). This is inferred from the Builder.io advice. No controlled study was found.

### Gaps
- I did not verify the Style Dictionary v5 release notes or DTCG Resolver support on styledictionary.com directly.
- I found no empirical comparison of which naming scheme agents follow best.

## 2. DESIGN.md and agent-readable design specs

### Takeaway
Google Labs open-sourced DESIGN.md (alpha, Apache-2.0) on 21 Apr 2026. It is YAML front-matter tokens (DTCG-style) plus fixed `##` prose sections, and the `@google/design.md` CLI has `lint`, `diff` and `export` (to Tailwind and DTCG). It improves consistency but does not enforce it.

### Cited Findings
- Front-matter keys: `version`, `name`, `description`, `omitted`, `colors`, `typography`, `rounded`, `spacing`, `motion` and `components` (a component maps to `backgroundColor`, `textColor`, `rounded`, `padding`). References look like `{colors.primary}`. Sections must come in this order: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion & Micro-interaction, Voice & Content Strategy, Components, Do's and Don'ts. Unknown sections are kept, and duplicate sections are an error. In the spec's words: "The tokens are the normative values. The prose provides context for how to apply them." — [google-labs-code/design.md](https://github.com/google-labs-code/design.md)
- The 11 lint rules are `broken-ref`, `missing-primary`, `contrast-ratio`, `orphaned-tokens`, `token-summary`, `missing-sections`, `missing-typography`, `section-order`, `unknown-key`, `token-like-ignored` and `omitted-rules`. `lint` exits 1 on errors and `diff <before> <after>` exits 1 on regressions. `export --format json-tailwind|css-tailwind|dtcg`. — [google-labs-code/design.md](https://github.com/google-labs-code/design.md)
- Google announced it on 21 Apr 2026 as a companion to AGENTS.md. — [Google blog](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/); [The Decoder](https://the-decoder.com/googles-open-source-design-md-gives-ai-agents-a-prompt-ready-blueprint-for-brand-consistent-design/)
- One enterprise practitioner found a single design.md insufficient and added an approved-component layer plus a linter that fails the build on off-system colours. Atelier builds on design.md and exposes lint and token-conformance checks over MCP; its benchmark is single-developer only. — [DEV: tokens as AI guardrails](https://dev.to/davekurian/design-tokens-as-ai-guardrails-keeping-ai-generated-screens-on-brand-59n9); [atelier-oss/atelier](https://github.com/atelier-oss/atelier)
- Builder.io advises shrinking the agent rules file to a short map (which component folder, which example to copy, which deprecated component maps to which replacement), backed by compiled examples in an `examples/` directory that CI tests. — [Builder.io](https://www.builder.io/blog/how-to-make-ai-agents-follow-your-design-system)

### Inferences
- Use DESIGN.md as the human- and agent-readable view. Generate its front matter from the DTCG source, or the reverse, so there is only one source of truth, and run `design.md lint` in CI. The prose sections (Do's and Don'ts) carry taste that tokens cannot express.

### Gaps
- The spec is alpha. I did not confirm field-level stability or whether DTCG export round-trips without loss.

## 3. Component approach: owned primitives, a personal registry, Storybook MCP

### Takeaway
Own a small set of shadcn-style components, built on Radix or Base UI, in a personal shadcn registry. Install it into every project with a namespace (`@me/button`). Catalogue it in Storybook with `@storybook/addon-mcp`, so the agent lists and reads the real component APIs instead of writing ad-hoc markup.

### Cited Findings
- Registry structure: a root `registry.json` holds `name`, `homepage` and `items[]`. Each item has `name`, `type`, `title`, `description`, `files[{path,type}]`, `registryDependencies` and `dependencies`. `pnpm dlx shadcn@latest build` writes `public/r/*.json`. To install: `shadcn add https://host/r/button.json`, or add a namespace in `components.json`:
  ```json
  { "registries": { "@me": "https://me.example/r/{name}.json" } }
  ```
  — [shadcn registry: getting started](https://ui.shadcn.com/docs/registry/getting-started)
- Item types: `registry:base` ("entire design systems"), `registry:style`, `registry:theme`, `ui`, `component`, `block`, `page`, `file`, `font`, `lib`, `hook` and `item`. `cssVars` takes `theme`, `light` and `dark` keys. `css` can add `@layer base|components`, `@utility`, `@keyframes` and `@plugin`. — [shadcn registry-item.json](https://ui.shadcn.com/docs/registry/registry-item-json)
- Storybook MCP: install with `npx storybook add @storybook/addon-mcp`. The server runs at `http://localhost:6006/mcp`. Its tools are `docs-list`, `docs-show`, `docs-show-story`, `get-storybook-story-instructions`, `stories-find-by-component`, `stories-preview`, `stories-changed`, `review-create` and `test-run`. The docs tools need `features: { componentsManifest: true }` in `.storybook/main.ts`. The docs toolset works with React frameworks, angular-vite and vue3-vite; the dev and test tools work with any framework. The feature is in preview and "the API may change". The suggested CLAUDE.md text tells the agent to run `docs-list`, then `docs-show`, to "use only properties that are documented or shown in example stories", and to run `test-run` to check the work. — [Storybook MCP overview](https://storybook.js.org/docs/ai/mcp/overview); [Storybook blog](https://storybook.js.org/blog/storybook-mcp-for-react/)
- Make invalid props unrepresentable with discriminated unions, and ban legacy imports with ESLint `no-restricted-imports`, whose message points to the right folder. — [Builder.io](https://www.builder.io/blog/how-to-make-ai-agents-follow-your-design-system)

### Inferences
- One `registry:base` item (tokens CSS, fonts, `cn` util, 10 to 20 primitives) lets a single `shadcn add @me/base` bootstrap any new web project.
- Pair it with an ESLint `no-restricted-syntax` rule that bans raw `<button>`, `<input>` and `<select>` JSX outside `components/ui/`. [own knowledge]

### Gaps
- I did not verify shadcn's `extends` or "replace everything" semantics for a custom `registry:base`.

## 4. Enforcement tooling

### Takeaway
Lint errors are the rule the agent "cannot skim past". Stack them: stylelint strict values on colour properties; better-tailwindcss `no-unknown-classes` (which works because the defaults were removed) and `no-restricted-classes` to ban `[...]` arbitrary values; bans on suppression comments; Playwright or Chromatic screenshots; and token contrast linting. Put them all behind one verify command the agent must run.

### Cited Findings
- Builder.io argues that agents run linters in a loop and treat error messages as repair instructions, so the message should name the expected token. — [Builder.io](https://www.builder.io/blog/how-to-make-ai-agents-follow-your-design-system)
- stylelint-declaration-strict-value accepts `var(--x)` by default and rejects literal values on the matched properties. Example:
  ```json
  { "plugins": ["stylelint-declaration-strict-value"],
    "rules": { "scale-unlimited/declaration-strict-value": [
      ["/color$/", "fill", "stroke", "box-shadow", "border-radius", "font-size"],
      { "ignoreValues": ["currentColor", "transparent", "inherit"] } ] } }
  ```
  `ignoreKeywords` is deprecated in favour of `ignoreValues`. — [npm](https://npmjs.com/package/stylelint-declaration-strict-value); [README 1.11.1](https://unpkg.com/stylelint-declaration-strict-value@1.11.1/README.md). An alternative is [stylelint-declaration-use-variable](https://www.npmjs.com/package/stylelint-declaration-use-variable). Mozilla maintains a `use-design-tokens` and `no-base-design-tokens` stylelint rule pair, which is a good model for "semantic only, no primitives". — [Mozilla docs](https://firefox-source-docs.mozilla.org/code-quality/lint/linters/stylelint-plugin-mozilla/rules/use-design-tokens.html)
- eslint-plugin-better-tailwindcss (supports Tailwind v4; recent versions also support Oxlint): `no-unknown-classes` flags classes not defined in your Tailwind config. `no-restricted-classes` takes `restrict` (regexes) and `selectors`. The documented arbitrary-value ban is `{ "restrict": ["\\[([^\\[\\]]*?)\\](?!:)"] }`. — [no-restricted-classes doc](https://raw.githubusercontent.com/schoero/eslint-plugin-better-tailwindcss/HEAD/docs/rules/no-restricted-classes.md); [no-unknown-classes doc](https://raw.githubusercontent.com/schoero/eslint-plugin-better-tailwindcss/HEAD/docs/rules/no-unknown-classes.md). The older eslint-plugin-tailwindcss (francoismassart) has `no-arbitrary-value` and `no-custom-classname`, but its v4 support has lagged [own knowledge]. — [npm](https://npmjs.com/eslint-plugin-tailwindcss)
- Anti-gaming: lint against `eslint-disable` and `as any` in changed files, and flag deleted or weakened tests for human review. Brownfield repos run strict rules only on changed files (lint-staged), or keep a separate agent ESLint config that raises warnings to errors. Use one command, for example `npm run test:verify-ui` = tsc + ESLint (agent config) + stylelint + headless Storybook interaction tests. — [Builder.io](https://www.builder.io/blog/how-to-make-ai-agents-follow-your-design-system)
- Contrast: Terrazzo `a11y/min-contrast` on token pairs, and the DESIGN.md `contrast-ratio` rule. — [Terrazzo](https://terrazzo.app/docs/linting/); [design.md](https://github.com/google-labs-code/design.md)
- Visual regression [own knowledge]: in Playwright, `await expect(page).toHaveScreenshot('dash.png', { maxDiffPixelRatio: 0.01 })`, baselines refreshed with `--update-snapshots`, run in a pinned Docker image so fonts match. Chromatic snapshots every Storybook story in CI. Storybook's `test-run` MCP tool lets the agent run the tests itself. — [Storybook MCP](https://storybook.js.org/docs/ai/mcp/overview)

### Inferences
- A Claude Code PostToolUse or Stop hook that runs the verify command and returns the failures would close the loop mechanically. This is outside this note's sources; another researcher covers hooks.
- `--*: initial` plus `no-unknown-classes` plus the arbitrary-value ban together make "off-token Tailwind" impossible to write without a lint error.

### Gaps
- I did not fetch the TypeScript-typed token patterns (for example generating a `Token` union type with Style Dictionary's `typescript/es6-declarations` format) [own knowledge].
- I found no source measuring how often agents comply with each layer.

## 5. Exporting the same tokens to non-web targets

### Takeaway
Keep DTCG JSON as the one source, and write a Style Dictionary or Terrazzo custom format for each target: CSS/Tailwind, a TS module, a Rust `consts.rs`, a QML `Theme.qml` singleton, and terminal themes (Ink colour map, ANSI or Alacritty/kitty TOML).

### Cited Findings
- Style Dictionary's `registerFormat` with a `format({dictionary, options})` function and the `style-dictionary/utils` helpers is the extension point for arbitrary file outputs. — [SD 5.0.1 examples](https://app.unpkg.com/style-dictionary@5.0.1/files/examples/advanced/custom-transforms/build.js); [format helpers](https://unpkg.com/style-dictionary@5.0.1/examples/advanced/format-helpers/README.md)
- DTCG colour values carry `colorSpace`, `components` and an optional `hex`, which gives non-CSS targets an exact sRGB value. — [Format 2025.10](https://www.designtokens.org/tr/2025.10/format/)

### Inferences
- Sketch [own knowledge, not run]:
  ```js
  StyleDictionary.registerFormat({ name: 'rust/consts', format: ({dictionary}) =>
    dictionary.allTokens.filter(t => t.$type==='color').map(t =>
      `pub const ${t.name.toUpperCase()}: Rgb = Rgb(0x${t.$value.hex.slice(1)});`).join('\n') });
  StyleDictionary.registerFormat({ name: 'qml/singleton', format: ({dictionary}) =>
    `pragma Singleton\nimport QtQuick\nQtObject {\n${dictionary.allTokens.map(t =>
      `  readonly property ${t.$type==='color'?'color':'real'} ${t.name}: ${JSON.stringify(t.$value.hex ?? t.$value)}`).join('\n')}\n}` });
  ```
  Use one `platforms` entry per target (`css`, `ts`, `rust`, `qml`, `terminal`), with `transforms` such as `name/camel` for QML and TS and `name/constant` for Rust. Terminal UIs need a mapping from semantic tokens to 16 or 256 ANSI colours as a fallback, which belongs in `$extensions` (for example `"com.me.ansi": 4`).
- Only the semantic tier should be exported to every platform. Each target then has the same closed vocabulary (`fgMuted`, `FG_MUTED`, `--color-fg-muted`).

### Gaps
- I found no maintained off-the-shelf Style Dictionary formats for QML, Rust or terminal themes; they likely have to be written by hand. Non-web enforcement (a clippy lint or a grep check banning raw `Color::Rgb(` outside the generated module) was not researched.
