# ui: @temet-ai/design

Palantir Blueprint 6 in the temet theme, a thin layer of temet parts, and the Storybook that
documents both. React 19, TypeScript 5.9, Vite 8, Storybook 10.6.9. This package replaces the
hand port of the guide's CSS, which is kept in `../ui-guide-port/`.

## Commands

```bash
npm run storybook        # http://127.0.0.1:6106 (exact port; also serves /mcp, see below)
npm run build-storybook  # static copy in storybook-static/
npm run build            # dist/: index.js, theme.css, .d.ts
npm run typecheck
```

TypeScript stays at 5.9: Storybook's react-docgen-typescript needs TypeScript's JS API, which
TypeScript 7 does not have.

## Layout

- `src/theme/theme.css`: Blueprint's `--bp-*` variables and temet's `--tm-*` tokens. No selector
  into a Blueprint class.
- `src/theme/blueprint-overrides.css`: every rule that changes Blueprint's own CSS. Each says why
  and which Blueprint rule it beats; on a Blueprint upgrade, check each beaten selector still
  exists in `node_modules/@blueprintjs/*/lib/css/`.
- `src/theme/temet.css`: temet's own `tm-*` classes.
- `build/tokenise-blueprint.ts`: a Vite plugin that rewrites the palette colours Blueprint writes
  into its CSS as literals into its palette variables, so the theme reaches them. It reads the
  palette from Blueprint's own CSS.
- `src/blueprint.ts`: Blueprint's components, re-exported unchanged.
- `src/blueprint-wrapped.tsx`: Blueprint parts that react-docgen-typescript cannot read as
  exported (class components, custom component types), each in a plain function with
  Blueprint's own props. A part that leaves a manifest error goes here.
- `src/temet/`: the parts temet adds or changes (StatusTag, Tag, Section, CutPanel,
  PlusMinusTree, Disclosure, TableRow, AttentionButton, AttentionText). Plain data such as the
  status map lives in `.ts` files: the docgen plugin writes `displayName` onto exported objects in
  `.tsx` files.
- `src/motion/motion.ts`: every movement temet's parts make, from the `--tm-d-*` and `--tm-ease-*`
  tokens; carried over from the guide port.
- `src/stories/blueprint/`: one stories file per Blueprint component apps use.
- `src/docs/`: the MDX pages (Using the package, Rules, Colours, Motion) and their helpers.
- `src/pages/radar/`: temet-work's radar screen as a page story, with its sample data.

## Adding a part or a story

- A Blueprint component apps need goes into `src/blueprint.ts`. Wrap it in `src/temet/` only when
  a temet rule changes its props, and put the rule in the wrapper's JSDoc.
- Every exported component gets a stories file whose `component` comes from `src/`, with typed
  props and JSDoc on each prop.
- Stories follow the rules in `src/docs/Rules.mdx` and use temet-work's vocabulary (issues,
  agents, machines, milestones), never placeholder text.

Check a change with `npm run typecheck`, then look at the story in Storybook at 1214, 1440 and
1755 px. No test files or test runner in this package.

## Storybook over MCP

`npm run storybook` also serves this package's components, props, stories and docs pages to
coding agents, at `http://127.0.0.1:6106/mcp` (`@storybook/addon-mcp` 10.6.9, on tmcp 1.20.1). Agents in the apps that use `@temet-ai/design` look parts up there before they write
markup.

### Connecting from another project

Claude Code: add the server to the project's `.mcp.json`, from the project's root:

```bash
claude mcp add --transport http --scope project temet-design http://127.0.0.1:6106/mcp --header "X-MCP-Toolsets: docs"
```

`--header` must come after the URL, or it takes the server's name as a header. Each person
approves a project server once, in an interactive `claude` session.

Codex: add it to `~/.codex/config.toml`:

```toml
[mcp_servers.temet-design]
url = "http://127.0.0.1:6106/mcp"
http_headers = { "X-MCP-Toolsets" = "docs" }
```

The header limits the server to its three lookup tools, `docs-list`, `docs-show` and
`docs-show-story`, and to the instructions for them. Without it the server also offers the
story-writing and preview tools, which are for work in this folder.

Claude Code 2.1.332 connects with the MCP 2026-07-28 form (no session); Codex 0.172.0 uses the
older initialize handshake.

When Storybook is not running, the session starts without the server and its tools, and the
agent carries on without them; start it with `cd ui && npm run storybook`.

### What an agent gets

- `docs-list`: every component and docs page, with the id the other tools take.
- `docs-show <id>` for a component: the JSDoc above the component, the first three stories as code
  with their import line, and every prop with its type, default and JSDoc.
- `docs-show <id>` for an MDX page: the page's source, word for word.

### What a part needs to appear

- A stories file whose `component` is imported from `src/` (`src/blueprint.ts` or `src/temet/`).
  A part with no story is not in the manifest. A component imported straight from `@blueprintjs/*`
  is listed without props ("Component files in node_modules are not supported").
- Its temet rule in the JSDoc above the component: that paragraph is the first thing an agent
  reads. A plain re-export shows Blueprint's own one-line description.
- Stories import parts from `@temet-ai/design` (aliased to `src/index.ts`), so each snippet's
  import line is the one an app writes. A story that imports from `./Section` or `../blueprint`
  puts those relative imports in the snippet too.
- JSX children in `render`, not in `args`. Children in `args` print wrapped in parentheses:
  `<CutPanel>(<>…</>)</CutPanel>`.
- Sample data inline in the story. A snippet shows only the story's own code, so a constant
  defined elsewhere in the file appears by name with no definition.
- Rules in MDX prose written without angle brackets ("a raw button element"): the summary line in
  `docs-list` strips them.

- Every export of `src/index.ts` must get through react-docgen-typescript, because the manifest
  reads the whole file for each part. One export that crashes the parser leaves every part with
  no props. Blueprint's class `Popover` did, so it is exported as a function wrapper.

To see what agents see, open `http://127.0.0.1:6106/manifests/components.html`, or read
`http://127.0.0.1:6106/manifests/components.json`. After adding a part, this prints 0 when every
part parsed:

```bash
curl -s http://127.0.0.1:6106/manifests/components.json | jq '[.components[] | select(.error)] | length'
```
