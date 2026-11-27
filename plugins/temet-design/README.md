# temet-design plugin

A plugin for Claude Code and Codex that lets coding agents build UI from `@temet-ai/design` instead of
writing their own markup. It holds:

| Part | Claude Code | Codex |
|---|---|---|
| MCP server `temet-design` (`server/temet-design-mcp.mjs`, stdio): `docs-list`, `docs-show`, `docs-show-story` from the design system's Storybook | yes | yes |
| Skills `build-ui` and `review-ui` (`mcp-skills/`) | over the MCP Skills extension | as plugin skills |
| Agent `ui-builder` (`agents/`) | yes | no: Codex plugins carry no agents |

The server passes the tool calls to the Storybook in `ui/` (`@storybook/addon-mcp`, at
`http://127.0.0.1:6106/mcp`). When that Storybook isn't running, the server starts it detached
and waits for it, if `~/.config/temet-design/config.json` names the `ui/` folder:

```json
{ "ui": "/path/to/temet-design/ui" }
```

`TEMET_DESIGN_UI`, `TEMET_DESIGN_STORYBOOK` (default `http://127.0.0.1:6106`) and
`TEMET_DESIGN_TOOLSETS` (default `docs`) override the file.

## Install

```bash
claude plugin marketplace add /path/to/temet-design
claude plugin install temet-design@temet-design --scope local   # in each checkout that builds UI

codex plugin marketplace add /path/to/temet-design
codex plugin add temet-design@temet-design
```

## Change the server

The server's source is `server/src/server.mjs`. `server/temet-design-mcp.mjs` is its bundle, which
the plugin runs without `node_modules`. Rebuild it after a change, then reinstall the plugin
(Claude Code and Codex both run a cached copy):

```bash
cd server && npm install && npm run build
```

`server/src/storybook-snapshot.json` is the tool list and instructions the server offers while
Storybook is still starting. Take a new one when addon-mcp's tools change.
