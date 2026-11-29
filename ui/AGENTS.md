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

- `src/theme/themes/`: one file per theme the package ships (dark, light), each setting the same
  `--bp-*` and `--tm-*` keys. `src/theme/theme.css` imports them and holds the accent choices and
  the motion tokens. No selector into a Blueprint class in either.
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

Agents in the apps read this package through Storybook's component manifest (see Storybook over
MCP below), so a part is only as usable as its stories and types.

- A Blueprint component apps need goes into `src/blueprint.ts`. Wrap it in `src/temet/` only when
  a temet rule changes its props, and put the rule in the wrapper's JSDoc: that paragraph is the
  first thing an agent reads. A plain re-export shows Blueprint's own one-line description.
- Every export of `src/index.ts` must get through react-docgen-typescript: the manifest parses the
  whole file for each part, and one export that crashes the parser leaves every part with no
  props. Class components and parts typed through a custom component type go in
  `src/blueprint-wrapped.tsx` as plain functions.
- The manifest drops every prop that comes from one file in node_modules (or any .d.ts) when that
  file gives a component more than 30 props (`LARGE_NON_USER_SOURCE_THRESHOLD` in
  `@storybook/react`). It shows no error, only a part with fewer or no props. Fix it as Popover and
  Table do in `src/blueprint-wrapped.tsx`: Omit some props from Blueprint's type and declare them
  again with Blueprint's own type and doc text, until that file gives 30 or fewer.
- Every exported component gets a stories file whose `component` comes from `src/`, with typed
  props and JSDoc on each prop. A part with no story is not in the manifest; a component imported
  straight from `@blueprintjs/*` is listed without props.
- Stories import parts from `@temet-ai/design` (aliased to `src/index.ts`), so each story's code
  shows the import line an app writes. Icons come from `@blueprintjs/icons`.
- JSX children go in `render`, not in `args`: children in `args` print wrapped in parentheses.
- Sample data goes inline in the story: a story's code is shown alone, so a constant defined
  elsewhere in the file appears by name with no definition.
- A part has to work in a theme nobody has written yet: apps add their own (Themes, on the Colours
  page). Read every colour, face, size, radius and duration from a token chosen for its role
  (`--tm-surface-panel`, not `--bp-palette-dark-gray-1`, which is the text colour in Blueprint's
  light mode), and never select on a theme's class in `temet.css`. Docs give a shipped theme's
  values as that theme's, and never a count of themes.
- MDX rules are written without angle brackets ("a raw button element"): the summary line agents
  see strips them.
- Stories follow the rules in `src/docs/Rules.mdx` and use temet-work's vocabulary (issues,
  agents, machines, milestones), never placeholder text.

Check a change with `npm run typecheck`, then look at the story in Storybook at 1214, 1440 and
1755 px, and check the manifest: this prints 0 when every part parsed.

```bash
curl -s http://127.0.0.1:6106/manifests/components.json | jq '[.components[] | select(.error)] | length'
```

To see what agents see, open `http://127.0.0.1:6106/manifests/components.html`. No test files or
test runner in this package.

## Storybook over MCP

`npm run storybook` also serves this package's components, props, stories and docs pages to
coding agents, at `http://127.0.0.1:6106/mcp` (`@storybook/addon-mcp` 10.6.9, on tmcp 1.20.1).
Agents in the apps that use `@temet-ai/design` reach it through the `temet-design` plugin in
`../plugins/temet-design/`, which holds:

- a stdio MCP server, `temet-design`, with the three lookup tools (`docs-list`, `docs-show`,
  `docs-show-story`) passed through to this Storybook, and the skills `build-ui` and `review-ui`
  served over the MCP Skills extension;
- the agent `ui-builder` (Claude Code only);
- the same two skills as plugin skills, for Codex, which can't take skills over MCP.

When Storybook isn't running, the server starts it detached and waits for it. It needs the path to
this folder in `~/.config/temet-design/config.json` (`{"ui": "<checkout>/ui"}`).
`../bin/storybook-up` does the same by hand.

### Connecting from another project

Claude Code, once per machine, then in each checkout that should have it:

```bash
claude plugin marketplace add <path of a temet-design checkout>
claude plugin install temet-design@temet-design --scope local
```

Codex, once per machine (Codex plugins apply to every project):

```bash
codex plugin marketplace add <path of a temet-design checkout>
codex plugin add temet-design@temet-design
```

A running session loads the plugin only after a restart. Claude Code 2.1.332 connects with the MCP
2026-07-28 form and loads the skills as `plugin_temet-design_temet-design:build-ui`; MCP skills
don't load in `claude -p`, where the agent's own steps apply. Codex 0.172.0 connects with the
2025-06-18 handshake and reads the skills from the plugin's folder.

### What an agent gets

- `docs-list`: every component and docs page, with the id the other tools take.
- `docs-show <id>` for a component: the JSDoc above the component, the first three stories as code
  with their import line, and every prop with its type, default and JSDoc.
- `docs-show <id>` for an MDX page: the page's source, word for word.
