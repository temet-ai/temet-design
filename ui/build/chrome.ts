// Headless Chrome over the DevTools protocol, with no dependency beyond Node's own WebSocket.
// The token exporter and the component measurer both read values from a real browser, so that
// var(), color-mix() and Blueprint's oklch(from ...) are resolved by the engine that renders them.
import { spawn, type ChildProcess } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CANDIDATES = [
  process.env.CHROME,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
];

/** The Chrome binary: $CHROME, or the first standard install found. */
export function findChrome(): string {
  const found = CANDIDATES.find((p) => p && existsSync(p));
  if (!found) throw new Error(`No Chrome found. Set CHROME to a Chrome or Chromium binary; tried ${CANDIDATES.filter(Boolean).join(", ")}`);
  return found;
}

type Pending = { resolve: (v: unknown) => void; reject: (e: Error) => void };

/** One page in a headless Chrome. Close it with close(). */
export class Page {
  private next = 1;
  private pending = new Map<number, Pending>();
  private listeners = new Map<string, ((params: unknown) => void)[]>();
  private proc: ChildProcess;
  private profile: string;
  private ws: WebSocket;
  private sessionId: string;
  private constructor(proc: ChildProcess, profile: string, ws: WebSocket, sessionId: string) {
    this.proc = proc;
    this.profile = profile;
    this.ws = ws;
    this.sessionId = sessionId;
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data)) as { id?: number; result?: unknown; error?: { message: string }; method?: string; params?: unknown };
      if (msg.id !== undefined) {
        const p = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) p?.reject(new Error(msg.error.message));
        else p?.resolve(msg.result);
      } else if (msg.method) {
        for (const fn of this.listeners.get(msg.method) ?? []) fn(msg.params);
      }
    });
  }

  /** Starts Chrome with a window of the given size and opens one blank page. */
  static async open(width: number, height: number): Promise<Page> {
    const profile = mkdtempSync(join(tmpdir(), "tm-chrome-"));
    const proc = spawn(
      findChrome(),
      [
        "--headless=new",
        "--hide-scrollbars",
        "--no-first-run",
        "--no-default-browser-check",
        "--allow-file-access-from-files",
        `--user-data-dir=${profile}`,
        "--remote-debugging-port=0",
        `--window-size=${width},${height}`,
        "about:blank",
      ],
      { stdio: "ignore" },
    );
    const portFile = join(profile, "DevToolsActivePort");
    const deadline = Date.now() + 20000;
    while (!existsSync(portFile) || readFileSync(portFile, "utf8").split("\n").length < 2) {
      if (Date.now() > deadline) throw new Error("Chrome did not open its DevTools port within 20 s");
      await new Promise((r) => setTimeout(r, 50));
    }
    const [port, path] = readFileSync(portFile, "utf8").trim().split("\n");
    const ws = new WebSocket(`ws://127.0.0.1:${port}${path}`);
    await new Promise<void>((resolve, reject) => {
      ws.addEventListener("open", () => resolve(), { once: true });
      ws.addEventListener("error", () => reject(new Error("could not connect to Chrome")), { once: true });
    });
    const page = new Page(proc, profile, ws, "");
    const { targetInfos } = (await page.send("Target.getTargets")) as { targetInfos: { targetId: string; type: string }[] };
    const target = targetInfos.find((t) => t.type === "page");
    if (!target) throw new Error("Chrome opened no page");
    const { sessionId } = (await page.send("Target.attachToTarget", { targetId: target.targetId, flatten: true })) as { sessionId: string };
    page.sessionId = sessionId;
    await page.send("Page.enable");
    await page.send("Runtime.enable");
    await page.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
    return page;
  }

  /** Sends one DevTools command to the page (or to the browser before a page is attached). */
  send(method: string, params: Record<string, unknown> = {}): Promise<unknown> {
    const id = this.next++;
    const msg: Record<string, unknown> = { id, method, params };
    if (this.sessionId) msg.sessionId = this.sessionId;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify(msg));
    });
  }

  /** Resolves with the next event of this name. */
  once(method: string): Promise<unknown> {
    return new Promise((resolve) => {
      const list = this.listeners.get(method) ?? [];
      const fn = (params: unknown) => {
        this.listeners.set(method, (this.listeners.get(method) ?? []).filter((f) => f !== fn));
        resolve(params);
      };
      list.push(fn);
      this.listeners.set(method, list);
    });
  }

  /** Loads a URL and waits for its load event. */
  async goto(url: string): Promise<void> {
    const loaded = this.once("Page.loadEventFired");
    await this.send("Page.navigate", { url });
    await loaded;
  }

  /** Evaluates an expression in the page, awaiting a promise, and returns its value as JSON. */
  async eval<T>(expression: string): Promise<T> {
    const r = (await this.send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })) as {
      result: { value: T };
      exceptionDetails?: { exception?: { description?: string }; text: string };
    };
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  }

  async close(): Promise<void> {
    this.ws.close();
    const exited = new Promise((r) => this.proc.once("exit", r));
    this.proc.kill();
    await Promise.race([exited, new Promise((r) => setTimeout(r, 5000))]);
    try {
      rmSync(this.profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    } catch {
      // A profile Chrome is still writing to is left in the temporary folder.
    }
  }
}
