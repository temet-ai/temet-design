// temet-design-mcp: a stdio MCP server for the temet design system.
//
// It offers Storybook's documentation tools (docs-list, docs-show, docs-show-story), passed through
// to the Storybook dev server in ui/ (@storybook/addon-mcp), and serves temet's skills over the MCP
// Skills extension. When Storybook is not running it starts it, detached, and waits for it.
//
//   node temet-design-mcp.mjs                  the MCP server, on stdin and stdout
//   node temet-design-mcp.mjs start-storybook  start Storybook if it is down, and wait until it answers
//
// Settings, from the environment or ~/.config/temet-design/config.json ({"ui": "...", "storybook": "..."}):
//   TEMET_DESIGN_UI         the ui/ folder of a temet-design checkout; needed only to start Storybook
//   TEMET_DESIGN_STORYBOOK  Storybook's address, default http://127.0.0.1:6106
//   TEMET_DESIGN_TOOLSETS   addon-mcp toolsets to pass through, default "docs" (also: dev, test)

import { McpServer, SUPPORTED_PROTOCOL_VERSIONS, fromJsonSchema } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { loadSkills } from "@modelcontextprotocol/server/ext/skills/node";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import snapshot from "./storybook-snapshot.json" with { type: "json" };

const VERSION = "0.1.1";
const pluginRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const config = readConfig();
const STORYBOOK = (process.env.TEMET_DESIGN_STORYBOOK || config.storybook || "http://127.0.0.1:6106").replace(/\/$/, "");
const UI = process.env.TEMET_DESIGN_UI || config.ui || "";
const TOOLSETS = process.env.TEMET_DESIGN_TOOLSETS || config.toolsets || "docs";
const STATE = path.join(process.env.XDG_STATE_HOME || path.join(os.homedir(), ".local", "state"), "temet-design");
const START_WAIT_MS = 120_000;

function readConfig() {
  try {
    const file = path.join(process.env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "temet-design", "config.json");
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return {};
  }
}

const log = (...a) => process.stderr.write(`[temet-design-mcp] ${a.join(" ")}\n`);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// One stateless MCP 2026-07-28 request to Storybook's /mcp.
async function storybook(method, params = {}, timeoutMs = 60_000) {
  const headers = {
    "content-type": "application/json",
    accept: "application/json, text/event-stream",
    "mcp-protocol-version": "2026-07-28",
    "mcp-method": method,
    "x-mcp-toolsets": TOOLSETS,
  };
  if (method === "tools/call") headers["mcp-name"] = params.name;
  const body = {
    jsonrpc: "2.0",
    id: 1,
    method,
    params: {
      ...params,
      _meta: {
        "io.modelcontextprotocol/protocolVersion": "2026-07-28",
        "io.modelcontextprotocol/clientCapabilities": {},
        "io.modelcontextprotocol/clientInfo": { name: "temet-design-mcp", version: VERSION },
      },
    },
  };
  const res = await fetch(`${STORYBOOK}/mcp`, { method: "POST", headers, body: JSON.stringify(body), signal: AbortSignal.timeout(timeoutMs) });
  const text = await res.text();
  const line = text.split("\n").find((l) => l.startsWith("data: "));
  const msg = JSON.parse(line ? line.slice(6) : text);
  if (msg.error) throw new Error(`Storybook answered ${method} with ${msg.error.code}: ${msg.error.message}`);
  return msg.result;
}

async function storybookUp() {
  try {
    await storybook("server/discover", {}, 3_000);
    return true;
  } catch {
    return false;
  }
}

// Starts Storybook detached when it is down, then waits for it. Two sessions starting at once share
// one start: the second sees the lock and waits.
async function ensureStorybook() {
  if (await storybookUp()) return;
  if (!UI) {
    throw new Error(
      `The temet design system's Storybook is not running at ${STORYBOOK}. Start it with \`npm run storybook\` in the ui/ folder of a temet-design checkout, or set "ui" in ~/.config/temet-design/config.json so this server starts it.`,
    );
  }
  fs.mkdirSync(STATE, { recursive: true });
  const lock = path.join(STATE, "storybook-start.lock");
  let starter = false;
  try {
    const age = Date.now() - fs.statSync(lock).mtimeMs;
    if (age > START_WAIT_MS) fs.rmSync(lock);
  } catch {}
  try {
    fs.writeFileSync(lock, String(process.pid), { flag: "wx" });
    starter = true;
  } catch {}
  if (starter) {
    const out = fs.openSync(path.join(STATE, "storybook.log"), "a");
    log(`starting Storybook in ${UI}`);
    const child = spawn("npm", ["run", "storybook", "--", "--ci"], { cwd: UI, detached: true, stdio: ["ignore", out, out] });
    child.unref();
  }
  const until = Date.now() + START_WAIT_MS;
  while (Date.now() < until) {
    await sleep(1_500);
    if (await storybookUp()) {
      if (starter) fs.rmSync(lock, { force: true });
      return;
    }
  }
  if (starter) fs.rmSync(lock, { force: true });
  throw new Error(`Storybook did not answer at ${STORYBOOK} within ${START_WAIT_MS / 1000} s. Its log: ${path.join(STATE, "storybook.log")}`);
}

const TEMET_INSTRUCTIONS = `

## temet

These tools document @temet-ai/design, the temet design system (Blueprint 6 in the temet theme, plus temet's own parts). In an app that uses it, build every screen from its parts: import them from "@temet-ai/design" (icons from "@blueprintjs/icons"), and never write a raw button, input, select, textarea or table element. Read the "Rules" docs entry before building a screen. The build-ui skill holds the workflow; review-ui checks a change against it.`;

async function main() {
  if (process.argv[2] === "start-storybook") {
    await ensureStorybook();
    console.log(`Storybook answers at ${STORYBOOK}/mcp`);
    return;
  }

  let tools = snapshot.tools;
  let instructions = snapshot.instructions;
  if (await storybookUp()) {
    try {
      tools = (await storybook("tools/list")).tools;
      instructions = (await storybook("server/discover")).instructions ?? instructions;
    } catch (e) {
      log(`using the built-in tool list: ${e.message}`);
    }
  } else if (UI) {
    // Start it now, so the first tool call does not wait for the whole start.
    ensureStorybook().catch((e) => log(e.message));
  }

  const skills = await loadSkills(path.join(pluginRoot, "mcp-skills"));

  // serveStdio picks the protocol from the connection's first message: server/discover for
  // 2026-07-28, initialize for the older revisions. It builds one server for that connection.
  const makeServer = () => {
    const mcp = new McpServer(
      { name: "temet-design", title: "temet design system", version: VERSION },
      {
        instructions: (instructions + TEMET_INSTRUCTIONS).slice(0, 2040),
        supportedProtocolVersions: ["2026-07-28", ...SUPPORTED_PROTOCOL_VERSIONS],
      },
    );
    for (const tool of tools) {
      mcp.registerTool(
        tool.name,
        {
          title: tool.title,
          description: tool.description,
          inputSchema: fromJsonSchema(tool.inputSchema ?? { type: "object", properties: {} }),
          annotations: { readOnlyHint: true, ...(tool.annotations ?? {}) },
        },
        async (args) => {
          try {
            await ensureStorybook();
            const result = await storybook("tools/call", { name: tool.name, arguments: args ?? {} });
            return { content: result.content ?? [], ...(result.isError ? { isError: true } : {}) };
          } catch (e) {
            return { content: [{ type: "text", text: e.message }], isError: true };
          }
        },
      );
    }
    skills.attach(mcp);
    return mcp;
  };

  serveStdio(makeServer);
  log(`ready: ${tools.length} tools, ${skills.entries.length} skills, Storybook ${STORYBOOK}, toolsets ${TOOLSETS}`);
}

main().catch((e) => {
  log(e.stack ?? String(e));
  process.exit(1);
});
