---
session_id:
  - 2ba43e37-a9cc-4242-bd5d-8429f50a52ed
---

# How Dawid's Herdr looks and works, for the temet design Storybook

From the omarchy session (2ba43e37), 2026-11-27. Everything below was read from the live
machine today: `~/.config/herdr-app/`, the Raster repo, and a `herdr-app shot` of the window.

## Read these first

| What | Path |
|---|---|
| Whole window now | `SCRATCH/herdr-now.png` (1686×1368, zoom 1.1) |
| Sidebar crop | `SCRATCH/sidebar.png` |
| Raster spec: every size, colour token, state and behaviour | `/mnt/data/projects/forge/herdr-raster/RECIPE.md` |
| Raster for users (what it does, how it differs from Herdr's sidebar) | `/mnt/data/projects/forge/herdr-raster/README.md` |
| Raster code, live copy (the one running) | `~/.config/herdr-app/mods/raster/main.js` |
| Repo preview with demo data | `/mnt/data/projects/forge/herdr-raster/preview.png` |
| The rest of the window: header, tab bar, status bar | `~/.config/herdr-app/mods/{pane-plus,tabs-plus,status-plus}/main.js` |
| Layout (the block tree, sizes, props) | `~/.config/herdr-app/layouts/main-plus.json` |
| Why each customisation exists, with dates | `/mnt/data/projects/omarchy/apps/herdr/README.md` |

`SCRATCH` = `/home/unit/.claude/.cache/tmp/claude-1000/-mnt-data-projects-omarchy/2ba43e37-a9cc-4242-bd5d-8429f50a52ed/scratchpad`.
It is cleared on reboot; copy the two PNGs into your repo if you keep them.

RECIPE.md is accurate for the live mod with one exception: the "NEEDS YOU" text taken from
shared `fleet.live` was removed on 2026-11-22 along with the fleet tooling. Leave it out.
The "Needs you" pill from Herdr's own agent state stays.

## Colours

Herdr's `graphite` theme, with five overrides from `~/.config/herdr-app/settings.json`
(marked *). These are the values the mods get from `theme()`:

| Token | Value | Used for |
|---|---|---|
| `chrome` | `#101114` | sidebar, tab bar, status bar background |
| `canvas` | `#131518` | window background |
| `background` / `surface` | `#17191d` | terminal and panel |
| `raised` | `#2c2e31` | buttons, peeked sub-agent fill |
| `popover` | `#25272b` | menus |
| `foreground` | `#eeeeef` | shown or focused text |
| `muted` | `#98999b` | everything not shown or focused |
| `dim` | `#696a6d` | labels, times, "Spaces" header |
| `border` | `#ffffff18` | card and pane borders, dividers |
| `input` | `#ffffff24` | sub-agent tree lines |
| `hover` | `#ffffff0e` | hover on rows, headings, buttons |
| `selected` | `#ffffff17` | the shown space's rail cell |
| `accent` * | `#b79cff` | lavender: keyboard-focus edge, drop line, branch, model chip |
| `accent_foreground` * | `#17191d` | text on accent |
| `ring` * | `#b79cff` | focus ring |
| `selection` * | `#3a3352` | text selection |
| `working` | `#e5c07b` | spinner |
| `blocked` | `#f0705f` | "Needs you" pill, login and errors |
| `done` * | `#f08cc8` | done dot |
| `idle` | `#696a6d` | idle ring |
| `ansi1`…`ansi6` | `#dc8c95 #a6bd91 #d8be87 #96b2d7 #b5a2ce #8cbdc3` | git ahead (`ansi2`), behind (`ansi1`), connected dot (`ansi2`), path blue (`ansi4`) |

Project colours do not use the theme's ANSI values. Raster draws each space in one of six
fixed colours, the least used one going to a new space:
`#22a99a #e3814f #5b8def #8b7cf6 #3fae6a #d9649a`. The machine colours are in RECIPE.md
under "Machine kinds" (Omarchy uses `accent`, Raspberry Pi `#d6336c`, macOS `#b4bcc6`,
container `#2496ed`).

Dawid hates cyan. Don't add any; the teal `#22a99a` above is Raster's and is as far as it goes.

## The window (layout `main-plus`)

Left to right, top to bottom, sizes in px before zoom:

- **Sidebar**, 268 wide (min 44), on `chrome`:
  - Brand row, 46: the Herdr mark and name, then search and collapse icons (shipped
    `workspace-chrome` mod).
  - **Raster**, all the remaining height (min 90). Below.
  - Footer, 69: "Settings" and "+ Add machine" (shipped `workspace-chrome`, footer mode).
- **Work column**:
  - **Tab bar**, 42 (`tabs-plus`): tab chips, each with the agent's program icon, the tab
    number and its state (spinner, or × to close on the shown tab); then on the right
    `+`, and buttons Files, Changes, Git, Blueprint, Octo Git, each an icon and a word.
  - **Pane**, with a 1px `border` frame and a **header** 30 tall (`pane-plus`), always
    shown. Left: the folder in `ansi4` blue (parent path softened, last folder bold, one
    size up), the branch with a branch icon in lavender, Claude's session name. Right: the
    model as a lavender chip, context as a short bar (green, yellow from 50%, red from 80%)
    with the %, cost, then set apart the session id in `foreground` at 75% with a save-disk
    copy icon (a green check for 1.5 s after copying), then split right, split down,
    maximise, close. Hover on each button names it and its keys ("Maximise (Ctrl+Shift+Z,
    Ctrl+Space F)"). When narrow it drops, in order: program name, cost, parent path,
    context, model; the session id is never dropped, only cut to 8 characters.
  - Right panel, 368 (min 280), a stack: Files, Changes, Git Changes, Blueprint. Closed in
    the screenshot.
  - **Status bar**, 28 (`status-plus`): left "This computer", branch, "● 6 agents · 3
    working"; right Claude and Codex usage, each as short bars per window (5h, 7d) with
    the % (reset time on hover), then the machine name and "Ctrl Shift P commands".

## Raster, item by item

The sidebar list. RECIPE.md has the exact numbers; this is the shape and what each part does.

**Header.** "Spaces" in `dim` 11.5px, a **+** on the right (new space).

**Machine card** (one per machine; with one computer there are no cards). Radius 10, 1px
border in the machine's colour, filled with it at about 4%.
- Header row: an icon tile in the machine's colour (Omarchy mark, Apple, Raspberry Pi,
  Docker…), the name, then **+** (new space on that machine), a 6px dot (green connected,
  grey away) and a fold chevron.
- Click the header: fold the card. Drag the header onto another card: top half puts it
  above, bottom half below, a 2px lavender line shows where. The order is kept.
- The card of the machine you are looking at has a **rainbow edge** instead of the border,
  sliding slowly (16 s there and back, linear). It is the only decoration that moves apart
  from spinners.
- Away machine: name in `muted` and the reason ("unreachable", "asleep"). Needs a login:
  "needs a login: run" in `blocked`, then `hc machine login <name>` and a **Copy** button.
  Rebuilt: "rebuilt ·" and **Connect** ("Connecting…", then the error in `blocked`).
- No spaces: a "+ New space there" row in `dim`.

**Project heading** (one per checkout; several spaces in one checkout share it).
- An 18px tile: the repo's logo, else the space's first letter in white bold on the
  project colour. Name in capitals, monospace 11px semibold, `foreground` when shown,
  `muted` otherwise.
- A 1.5px rule in the project colour runs from the name to the right edge. On the shown
  project it is full colour and runs into the card frame; on others it is at 45% and stops
  short.
- At the rule's end: the branch (only when it isn't main/master, or there's work to push or
  pull: green ahead, red behind, no counts) and the fold chevron. With no branch it is all
  one line.
- Click: show that space. Chevron: fold; a folded project shows its terminal count and its
  most urgent state. Right-click: Herdr's space menu. Drag onto another heading on the same
  machine: move the space.
- A worktree sits under its checkout's heading, its tile replaced by a branch icon, 22px in;
  its agents step in as far.

**Agent row** (under its project).
- Program icon, then what it is doing: the tab's name if someone named the tab and it is
  the tab's only agent, else the agent's own title, else Claude's session name (from
  `statusDir`), else the program. A folder and " · " lead when it works outside the
  space's folder. It wraps rather than truncates.
- Right: time in its state in monospace 10px `dim` (`<1m`, `14m`, `3h`, `2d`; restarts on
  each state change, kept across restarts), then the status mark:
  - working: a 12px spinner in `working`, one turn per 0.9 s
  - needs you: a pill, "Needs you", 10.5px semibold `blocked` on `blocked` at 15%
  - done: a 7px `done` dot
  - idle: a 7px ring in `idle`
- Focused row: a flat tint of the project colour (alpha `2b`), 2.5px past the row on each
  side; as a card's last row it fills to the card's rounded bottom.
- Click: focus its pane. Hover: tooltip with folder, program, machine and tab.

**Tab-mates.** Agents sharing a tab are joined by a 2px bracket in the project colour in
the left gutter, starting at the tab's name ("TAB 1" in monospace 9.5px uppercase when not
named) and ending in a rounded corner at the last agent. It breathes between 50% and 100%
every 2.6 s while any of them works. Click the tab's name to rename it in place (Enter or
click away keeps, Escape drops, empty restores the number).

**Sub-agent row.** Under its agent with rounded tree elbows in `input`; 13px icon, name in
`muted`; click opens a peek (row goes `foreground` on `raised`). Never shows done; an error
shows as needs you.

**Terminal row.** Shells, editors and servers after the agents, icon and title in `muted`
(`foreground` when focused).

**Keyboard.** Alt+↑/↓ walk one agent or terminal at a time down the list as drawn, across
projects and machines, skipping folded ones, wrapping at the ends. Alt+← from a pane puts
the keyboard in the sidebar: a 2px lavender right edge shows it, ↑/↓ walk, Enter, → or Esc
go back to the pane.

**Rail.** Under 160px wide the list becomes a column of 32×26 numbered cells per space,
with a coloured `●` when something in it is done or needs you.

## What Dawid has said about this kind of work

- Short labels: one plain word where it will do ("History", not a phrase listing contents).
- No prose on a page or artboard narrating how a screen behaves. Show each state as a real
  screen; use stories, not captions, for "what happens when".
- Never a bare number with no label or icon.
- Compact rows: one line per row unless a second line carries something new (a differing
  branch, pending push or pull).
- Actions as icon buttons with tooltips, not text buttons on their own row.
- His full taste file is `~/.claude/taste/dawid.md`; read it before showing him anything.

## Suggested stories

One per state, with temet-work's vocabulary (machines omit, mac, infra, deus, ha; projects
temet-work, temet-design, omarchy, ask-kit; agents with real-sounding titles):

- Sidebar, one computer (no cards) and several machines (cards, rainbow on the shown one)
- Agent row in each state: working, needs you, done, idle; focused; wrapping title
- Tab-mates with bracket, working and resting
- Project heading: logo and letter tiles, shown and not shown, branch ahead, behind, none,
  folded with count, worktree under its checkout
- Machine card: connected, away, needs a login, rebuilt, no spaces, folded
- Keyboard focus on the list
- Rail under 160px
- The whole window as a page story, next to `src/pages/radar/`
