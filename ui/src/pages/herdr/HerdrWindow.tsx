// Herdr's window in layout main-plus, rebuilt from docs/plans/herdr-raster/BRIEF.md: the sidebar
// (brand, Raster, footer), the tab bar, the pane with its header, and the status bar.
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Tooltip } from "@temet-ai/design";
import { Raster } from "./Raster";
import { FileGlyph, Glyph, ProgramIcon } from "./icons";
import { machines as defaultMachines, shown as defaultShown, type Agent, type Machine } from "./data";
import herdrMark from "./icons/herdr.svg";
import "./herdr.css";

export interface HerdrWindowProps {
  /** The machines in the sidebar. */
  machines?: Machine[];
  /** The space shown, by project id. */
  shown?: string;
  /** The focused agent, by id; its pane fills the work column. */
  focused?: string;
  /** Sidebar width in px; under 160 Raster becomes a rail. */
  sidebarWidth?: number;
}

function Tip({ text, children }: { text: string; children: React.ReactNode }) {
  return (
    <Tooltip content={text} placement="bottom" popoverClassName="hd-tooltip" portalClassName="hd-theme" hoverOpenDelay={400}>
      {children}
    </Tooltip>
  );
}

function Usage({ label, program, windows }: { label: string; program: "claude" | "codex"; windows: [string, number, string][] }) {
  return (
    <span className="hd-usage">
      <ProgramIcon program={program} size={13} />
      <span style={{ color: "var(--hd-fg)" }}>{label}</span>
      {windows.map(([w, pct, resets]) => (
        <Tip key={w} text={`${label} ${w}: resets ${resets}`}>
          <span className="hd-meter">
            {w}
            <span className={`hd-bar${pct >= 80 ? " is-high" : pct >= 50 ? " is-mid" : ""}`}>
              <i style={{ width: `${pct}%` }} />
            </span>
            <b>{pct}%</b>
          </span>
        </Tip>
      ))}
    </span>
  );
}

const findAgent = (ms: Machine[], id: string) => {
  for (const m of ms)
    for (const p of m.projects.flatMap((x) => [x, ...(x.worktrees ?? [])]))
      for (const t of p.tabs) {
        const a = t.agents.find((x) => x.id === id);
        if (a) return { agent: a, tab: t, project: p, machine: m };
      }
  return null;
};

/**
 * The pane's header. When it is too narrow for everything, it drops parts in Herdr's order (cost,
 * the folder's parent path, context, model) and last cuts the session id to 8 characters, so the
 * folder's own name and the session name stay whole.
 */
function PaneHead({ agent, folder, parent, sessionId }: { agent: Agent; folder: string; parent: string; sessionId: string }) {
  const head = useRef<HTMLDivElement>(null);
  const [drop, setDrop] = useState(0);
  const [copied, setCopied] = useState(false);
  useLayoutEffect(() => {
    const el = head.current;
    if (!el) return;
    const cut = (sel: string) => {
      const x = el.querySelector<HTMLElement>(sel);
      return !!x && x.scrollWidth > x.clientWidth + 1;
    };
    // Try each step on the element itself, the first that fits wins; then render it.
    const fit = () => {
      const all = [1, 2, 3, 4, 5].map((i) => `hd-drop-${i}`);
      let n = 0;
      for (; n <= 5; n++) {
        el.classList.remove(...all);
        el.classList.add(...all.slice(0, n));
        if (el.scrollWidth <= el.clientWidth + 1 && !cut(".hd-path") && !cut(".hd-session")) break;
      }
      setDrop(Math.min(n, 5));
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(el);
    void document.fonts.ready.then(fit);
    return () => watch.disconnect();
  }, []);
  const steps = Array.from({ length: drop }, (_, i) => `hd-drop-${i + 1}`).join(" ");
  return (
    <div ref={head} className={`hd-pane-head ${steps}`}>
      <span className="hd-path">
        <span className="hd-path-parent">{parent}</span>
        <b>{folder}</b>
      </span>
      <span className="hd-branch-chip">
        <Glyph name="branch" size={13} /> main
      </span>
      <span className="hd-session">{agent.title}</span>
      <span className="hd-pane-tools">
        <span className="hd-model">Opus 5.5</span>
        <span className="hd-meter">
          ctx
          <span className="hd-bar">
            <i style={{ width: "35%" }} />
          </span>
          <b>35%</b>
        </span>
        <span className="hd-cost">$14.46</span>
        <span className="hd-session-id">
          <span className="hd-sid-full">{sessionId}</span>
          <span className="hd-sid-short">{sessionId.slice(0, 8)}</span>
          <Tip text={copied ? "Copied" : "Copy the session id"}>
            <button
              type="button"
              className="hd-btn"
              aria-label="Copy the session id"
              style={copied ? ({ color: "var(--hd-ansi2)" } as CSSProperties) : undefined}
              onClick={() => {
                void navigator.clipboard?.writeText(sessionId).catch(() => undefined);
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1500);
              }}
            >
              <FileGlyph name={copied ? "check" : "save"} size={13} />
            </button>
          </Tip>
        </span>
        <Tip text="Split right (Ctrl+Space V)">
          <button type="button" className="hd-btn hd-pane-btn" aria-label="Split right">
            <FileGlyph name="splitRight" size={14} />
          </button>
        </Tip>
        <Tip text="Split down (Ctrl+Space S)">
          <button type="button" className="hd-btn hd-pane-btn" aria-label="Split down">
            <FileGlyph name="splitDown" size={14} />
          </button>
        </Tip>
        <Tip text="Maximise (Ctrl+Shift+Z, Ctrl+Space F)">
          <button type="button" className="hd-btn hd-pane-btn" aria-label="Maximise">
            <FileGlyph name="zoom" size={14} />
          </button>
        </Tip>
        <Tip text="Close (Ctrl+Space X)">
          <button type="button" className="hd-btn hd-pane-btn" aria-label="Close">
            <FileGlyph name="close" size={14} />
          </button>
        </Tip>
      </span>
    </div>
  );
}

/** The pane's conversation for the temet-design and omarchy agents. */
function StorybookTranscript() {
  return (
    <>
      <p className="is-dim">Ran npm run build-storybook</p>
      <p>
        ● The static build completes in 10 s. Popover and Table now keep all 45 props in the component manifest, and no part reports an
        error.
      </p>
      <p className="is-note">
        <span className="is-link">mail from storybook-mcp:</span> Herdr's styling and Raster's parts are for you; the brief is in
        docs/plans/herdr-raster
      </p>
      <p className="is-dim">Read docs/plans/herdr-raster/BRIEF.md, RECIPE.md and 2 screenshots</p>
      <p>
        ● The brief covers Herdr's graphite theme with the lavender accent and pink done, the main-plus layout, and Raster item by item with
        its clicks, drags and keys.
      </p>
      <p>
        <span className="is-prompt">❯ build the Raster sidebar into the Storybook, next to the radar page</span>
      </p>
      <p>● I'll read the brief and the recipe first, then the live mod for the exact sizes.</p>
      <p className="is-dim">Read 3 files, searched for 4 patterns</p>
      <p>
        ● Raster is one list: a card per machine, a heading per project, a row per agent and terminal. The recipe gives every size, so the
        React version follows it number for number: 268 px wide, 31 px header, 24 px rows, 18 px tiles.
      </p>
      <p className="is-dim">Wrote ui/src/pages/herdr/data.ts (190 lines)</p>
      <p className="is-dim">Wrote ui/src/pages/herdr/Raster.tsx (420 lines)</p>
      <p className="is-tight is-dim">Edited ui/src/pages/herdr/herdr.css</p>
      <p className="is-tight is-del">{"-  .hd-rail-piece.is-mid { top: 0; bottom: 0; border-left-width: 2px; }"}</p>
      <p className="is-add">{"+  .hd-rail-piece.is-mid { top: 0; bottom: 0; width: 2px; background: var(--c); }"}</p>
      <p className="is-dim">Ran npx tsc --noEmit -p .</p>
      <p className="is-note">
        <span className="is-link">checked:</span> Alt+Down walks author, reviewer, refiner, the two terminals, then radar-51's arbiter, and
        wraps
      </p>
      <p>
        ● The keyboard walk follows the list as drawn: a folded project is one stop, a folded machine is skipped. Alt+Left gives the list
        the keyboard and its lavender right edge shows.
      </p>
      <p className="is-dim">Ran look on 3 stories at 1214, 1440 and 1755 px</p>
      <p>● Next: the tab-mate bracket, then the rail under 160 px.</p>
      <p className="is-dim">* Sautéed for 6m 10s · done 2:31 PM</p>
      <p>
        <span className="is-prompt">❯ </span>
      </p>
    </>
  );
}

/** The pane's conversation for the temet-work agents. */
function KeyringTranscript() {
  return (
    <>
      <p>
        <span className="is-prompt">❯ radar#44: store the Slack user token so it outlives a restart</span>
      </p>
      <p>● I'll read the plan's checks and the sign-in code first.</p>
      <p className="is-dim">Read 4 files, searched for 3 patterns</p>
      <p>
        ● sign_in() writes the token to ~/.config/radar/token in plain text. The plan's first check wants it in the system keyring: Secret
        Service on Linux, Keychain on macOS.
      </p>
      <p className="is-dim">Ran cargo add keyring -p radar-slack</p>
      <p className="is-dim">Edited crates/radar-slack/src/sign_in.rs</p>
      <p className="is-tight is-del">{'-    fs::write(config_dir.join("token"), &token)?;'}</p>
      <p className="is-add">{'+    keyring::Entry::new("radar", &workspace)?.set_password(&token)?;'}</p>
      <p className="is-dim">Ran cargo nextest run -p radar-slack sign_in</p>
      <p className="is-note">
        <span className="is-link">passed:</span> 6 tests in radar-slack, 1.8 s
      </p>
      <p>
        ● The arbiter decided to refuse storing when the keyring is locked, rather than fall back to a file. I'm making sign_in() return
        that error instead of Ok(()), which is the open point in round 2.
      </p>
      <p className="is-dim">Edited crates/radar-slack/src/sign_in.rs</p>
      <p className="is-tight is-del">{"-    let _ = entry.set_password(&token);"}</p>
      <p className="is-add">{"+    entry.set_password(&token).map_err(SignInError::KeyringLocked)?;"}</p>
      <p className="is-dim">Ran cargo nextest run -p radar-slack</p>
      <p className="is-note">
        <span className="is-link">passed:</span> 8 tests in radar-slack, 2.1 s
      </p>
      <p>● Pushed radar-44-keyring-token. Round 2's open point is answered; the reviewer takes it from here.</p>
      <p className="is-dim">* Sautéed for 14m 2s · done 2:44 PM</p>
      <p>
        <span className="is-prompt">❯ </span>
      </p>
    </>
  );
}

/** Herdr with Raster in its sidebar, as on Dawid's machine. */
export function HerdrWindow({
  machines = defaultMachines,
  shown = defaultShown.project,
  focused = defaultShown.focused,
  sidebarWidth = 268,
}: HerdrWindowProps) {
  const [row, setRow] = useState(focused);
  const found = findAgent(machines, row) ?? findAgent(machines, focused)!;
  const tabs = found.project.tabs;
  const agent: Agent = found.agent;
  const parts = agent.cwd.split("/");
  const last = parts.pop();
  const sessionId = "a80c8db6-9c88-4165-a4af-e3e04f59b6ee";
  const working = machines.flatMap((m) => m.projects.flatMap((p) => p.tabs.flatMap((t) => t.agents)));

  return (
    <div className="hd-theme hd-window">
      <aside className={`hd-sidebar${sidebarWidth < 160 ? " is-narrow" : ""}`} style={{ width: sidebarWidth }}>
        {sidebarWidth >= 160 && (
          <div className="hd-brand">
            <span className="hd-brand-mark" aria-hidden style={{ backgroundImage: `url("${herdrMark}")` }} />
            <span style={{ flex: 1 }}>Herdr</span>
            <Tip text="Search (Ctrl+K)">
              <button type="button" className="hd-btn" aria-label="Search">
                <Glyph name="search" size={15} />
              </button>
            </Tip>
            <Tip text="Collapse the sidebar">
              <button type="button" className="hd-btn" aria-label="Collapse the sidebar">
                <Glyph name="sidebar" size={15} />
              </button>
            </Tip>
          </div>
        )}
        <div className="hd-sidebar-body">
          <Raster
            machines={machines}
            shown={shown}
            focused={focused}
            width={sidebarWidth}
            onFocus={(id) => findAgent(machines, id) && setRow(id)}
          />
        </div>
        {sidebarWidth >= 160 && (
          <div className="hd-footer">
            <button type="button" className="hd-btn">
              <FileGlyph name="settings" size={15} />
              Settings
            </button>
            <button type="button" className="hd-btn">
              <Glyph name="plus" size={15} />
              Add machine
            </button>
          </div>
        )}
      </aside>

      <section className="hd-work" aria-label="Work">
        <div className="hd-tabbar">
          <div aria-label="Tabs" role="group" style={{ display: "flex", gap: 4 }}>
            {tabs.map((t) => {
              const on = t.agents.some((a) => a.id === agent.id);
              const busy = t.agents.some((a) => a.status === "working");
              return (
                <span key={t.id} className={`hd-tab${on ? " is-on" : ""}`}>
                  <button
                    type="button"
                    className="hd-btn hd-tab-pick"
                    aria-current={on ? "true" : undefined}
                    aria-label={`Tab ${t.number}`}
                    onClick={() => setRow(t.agents[0].id)}
                  >
                    <ProgramIcon program={t.agents[0].program} size={14} />
                    {t.number}
                  </button>
                  {on ? (
                    <button type="button" className="hd-btn hd-close" aria-label={`Close tab ${t.number}`}>
                      <Glyph name="x" size={11} />
                    </button>
                  ) : busy ? (
                    <Glyph name="spinner" className="hd-spinner" size={12} label="Working" />
                  ) : null}
                </span>
              );
            })}
          </div>
          <div className="hd-tabbar-end">
            <Tip text="New tab (Ctrl+T)">
              <button type="button" className="hd-btn hd-tool" aria-label="New tab">
                <Glyph name="plus" size={14} />
              </button>
            </Tip>
            <button type="button" className="hd-btn hd-tool">
              <Glyph name="file" size={14} /> Files
            </button>
            <button type="button" className="hd-btn hd-tool">
              <Glyph name="compare" size={14} /> Changes
            </button>
            <button type="button" className="hd-btn hd-tool">
              <Glyph name="branch" size={14} /> Git
            </button>
            <button type="button" className="hd-btn hd-tool">
              <Glyph name="layers" size={14} /> Blueprint
            </button>
            <button type="button" className="hd-btn hd-tool">
              <Glyph name="branch" size={14} /> Octo Git
            </button>
          </div>
        </div>

        <div className="hd-paneframe">
          <div className="hd-pane is-focused">
            <PaneHead key={agent.id} agent={agent} folder={last ?? ""} parent={`${parts.join("/")}/`} sessionId={sessionId} />
            <div className="hd-transcript">
              {found.project.id.startsWith("temet-work") ? <KeyringTranscript /> : <StorybookTranscript />}
            </div>
          </div>
        </div>

        <footer className="hd-statusbar">
          <span>
            <Glyph name="monitor" size={13} /> This computer
          </span>
          <span>
            <Glyph name="branch" size={13} /> main
          </span>
          <span>
            <span className="is-working">●</span> {working.length} agents ·{" "}
            <span className="is-working">{working.filter((a) => a.status === "working").length} working</span>
          </span>
          <span className="hd-status-end">
            <Usage
              label="Claude"
              program="claude"
              windows={[
                ["5h", 31, "14:20"],
                ["7d", 85, "Mon 09:00"],
              ]}
            />
            <Usage label="Codex" program="codex" windows={[["7d", 64, "Tue 11:00"]]} />
            <span className="hd-status-machine">omit</span>
            <span className="hd-status-hint">Ctrl Shift P commands</span>
          </span>
        </footer>
      </section>
    </div>
  );
}
