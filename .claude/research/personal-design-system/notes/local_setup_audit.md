# Local setup audit: what on this machine tries to shape the look of Dawid's projects, and why it has not added up to a design system

Scope: files as they are on 2026-11-26 on omit. Session history (what Dawid said went wrong) is covered by a separate query. Sources are local files, cited as `path:line`. Nothing was changed.

## 1. Inventory: what each piece says, how big it is, and when it loads

### Takeaway
About a dozen separate pieces shape visual work. Only one is always in context: a one-line pointer that tells Claude to go and read the taste file. Most of the rest is a rule set built from rejections, and it loads only when a skill triggers, an agent is dispatched, or a file path matches. The one mechanical piece is a push gate on page code, built today (files dated 26 Nov 14:34 to 15:28).

### Cited Findings

**Global (in `~/.claude`)**

| Piece | Size | What it says | When it loads |
|---|---|---|---|
| `~/.claude/rules/review-before-showing.md` | 1 line, 86 B | "Before you make something written or visual for Dawid, read ~/.claude/taste/dawid.md." (`review-before-showing.md:1`) | Always. It has no `paths:` frontmatter. It only points to another file, so Claude still has to choose to open that file. |
| `~/.claude/taste/dawid.md` | 283 lines, 19.9 KB (about 5k tokens) | Verdicts in his own words. Sections: Facts, Writing (rejects, voice, accepted), Visual work (rejects at lines 150-222, Motion at 224-239, accepted at 241-266), Shape of the work (268-278), Failures (280-283). (`taste/dawid.md:6-15`) | Never automatically. It loads only when a session Reads it after the pointer above, or when `quality-reviewer` or `frontend-reviewer` reads it (`agents/quality-reviewer.md:13`, `agents/frontend-reviewer.md:16`). |
| `~/.claude/CLAUDE.md` | 10 lines | Nothing visual. Line 6 sends design-reaction questions to the `unit` agent. | Always |
| `~/.claude/skills/frontend-review/SKILL.md` | 137 lines, 9.2 KB | An order of work: criteria, design agent, build, `look`, read the screenshots, `frontend-reviewer`, show Dawid (`SKILL.md:14-36`). Then 11 rules taken from "77 corrections in 30 sessions" (`SKILL.md:8`, `:43-124`). | The description is always listed. The body loads when the model invokes the skill ("Load it before designing or changing anything visual", `SKILL.md:3`). It is preloaded into `frontend-reviewer` (`agents/frontend-reviewer.md:6-7`). |
| `~/.claude/skills/frontend-review/checks.js` | 226 lines, 14 KB | 18 measured checks run in the page. **block**: overflow-x, heading-hierarchy, dead-space, image-broken, image-stretched, image-cropped, phone-squeezed, pill, left-border-accent, cjk-text. **fix**: heading-consistency, narrow-on-wide, title-not-link, phone-text, phone-tap, image-blurry, image-placeholder, image-illegible (`checks.js:37-223`). It has no check on colour, palette, font choice, spacing scale or colour blindness. Its only style reads are `fontSize` and the font family used for heading consistency (`checks.js:49,64`). | Only when `look` is run |
| `~/.claude/skills/frontend-review/look.mjs` (and `~/.local/bin/look`) | 131 lines | Headless Chrome at 375, 768, 1214, 1440 and 1755 px. Saves full-page PNGs, runs checks.js, and exits 1 on any block (`look.mjs:1-10,26`). | Only when the author or `frontend-reviewer` runs it |
| `~/.claude/skills/frontend-review/gate.sh` | 33 lines | A PreToolUse hook on Bash. It refuses a `git push` whose diff touches `.css/.scss/.sass/.less/.tsx/.jsx/.svelte/.vue/.html/.astro` unless a stamp exists for a commit with identical page code (`gate.sh:1-5,17-33`). | Hook, wired in `~/.claude/settings.json` PreToolUse matcher `Bash` (third hook, timeout 20) |
| `~/.claude/skills/frontend-review/stamp` | 10 lines | Writes `.git/frontend-review/<commit>` (`stamp:1-10`) | Run by `frontend-reviewer` on PASS (`agents/frontend-reviewer.md:45-51`) |
| `~/.claude/agents/frontend-reviewer.md` | 51 lines, opus | Runs `look`, reads the slices, goes through rules 1-11, click-tests, compares the work with an existing page of the project, returns PASS/REVISE and stamps on PASS (`:14-51`) | On dispatch |
| `~/.claude/agents/quality-reviewer.md` | 81 lines, opus | Checks taste, facts and writing. Its visual questions are all negative ("Does it use a colour, glyph or element the taste file records him rejecting?", `:52-62`). It hands pages to frontend-reviewer (`:25`). | On dispatch |
| `~/.claude/agents/unit.md` | 128 lines | Stand-in for Dawid. It lists "Inconsistent with the system" as a top failure (`unit.md:96`) and judges work "consistent with the design system" (`unit.md:54`), but it holds no design system of its own. | On dispatch, or when CLAUDE.md:6 sends a design question to it |
| frontend-design plugin, `~/.claude/plugins/cache/claude-plugins-official/frontend-design/1.1.1/skills/frontend-design/SKILL.md` | 71 lines, 9.4 KB | "Approach this as the design lead at a design studio known for giving every client a distinct visual identity" (`:9`). For each brief it asks for a fresh token plan with "4–6 named hex values" plus type, layout and principles (`:47-51`). It lists AI defaults to avoid (`:38-45`). | Plugin enabled (`settings.json` enabledPlugins `frontend-design@claude-plugins-official=true`). The description is always listed; the body loads on model invocation. |
| `dataviz` skill (bundled with Claude Code, on disk only as references under `~/.claude/.cache/tmp/claude-1000/bundled-skills/2.1.332/.../dataviz/`) | palette.md 189 lines, and 9 files at 79 KB total | A "brand-neutral placeholder palette you swap for your own" (`dataviz/references/palette.md:5,12`). Default series-1 is `#257de0` and the surface is `#ffffff`/`#191919` (`palette.md:18-38`). Nobody has swapped in Dawid's values. | On skill trigger |
| `artifact-design` skill | not on disk (the harness serves it) | Could not read; see Gaps | On skill trigger, before any artifact |

No design-related rule is path-scoped in `~/.claude/rules/`. The other rules are ask-kit, chrome-profiles, model-routing and portable-scripts (`portable-scripts.md:1-7` is scoped to shell scripts).

**Hooks in `~/.claude/settings.json`**: SessionStart (herdr state), Notification and StopFailure (omarchy-notify), SessionEnd (workspace-end), PreToolUse Bash (attribution-guard, scratch-cargo-guard, frontend-review `gate.sh`). Only `gate.sh` touches visual work.

**Per-project pieces (Dawid's own repositories)**

| Project | Design file | Tokens in code | When it loads |
|---|---|---|---|
| temet.ai (`temet/temet-ai`) | `site/DESIGN.md`, 37 lines; `.claude/skills/temet-site-design/SKILL.md`; also project skills `impeccable` (87 lines) and `web-design-guidelines` (39 lines), and an agent `cms-ux-designer` | `site/preview/app/globals.css:3-22`, 16 vars; `kits/kits.css:5-20` | Skill on trigger; DESIGN.md only when Read |
| mike SPA (`temet/temet-proxy`) | `.claude/rules/visual-design-and-ui.md`, 64 lines; Storybook Foundations; `docs/frontend/STYLE_GUIDE.html`; `docs/tui/STYLE_GUIDE.md` | `frontend/src/app.css`: 926 custom properties in 3,022 lines, with the FUNK palette and `[data-design='funk']` (`app.css:2866`) | Rule auto-loads on paths `frontend/**`, `**/*.svelte`, `**/*.css`, `**/*.ts`, `**/*.rs` and others (`visual-design-and-ui.md:2-10`) |
| riski (`temet/riski`) | `docs/design-system.md`, 191 lines | `apps/web/src/app/globals.css`, 151 vars; `components/ui/tokens.ts` | Only when Read |
| dinkum | `dinkum/DESIGN.md`, 468 lines, 57 KB. It is a product spec, not a visual one; its colour mentions are about cell data (`DESIGN.md:57,94,108`) | `dinkum/style.css:2-15` | Only when Read |
| temet-cms admin | none found | `temet/temet-cms/admin/src/app.css`, 83 vars | — |
| traceroot, temet-tenet | `traceroot/.claude/skills/frontend-development-lifecycle/references/design-system.md` (125 lines) | `src/ui/src/app.css`, 110 and 52 vars | — |
| radar / gg | Ink style guide canvas (a claude.ai artifact) and project memories | `radar/ink/src/chrome/palette.ts`, `crates/*/src/palette.rs` | Memory index |
| finite | `temet/finite/frontend/design.md`, 1,042 lines, 66 KB | not checked | Only when Read |

**Project memories about visual work** (they load through each project's MEMORY.md index): `-mnt-data-projects-gg/memory/gg-design-canvas-house-style.md`, `gg-design-fonts-and-trees.md` (both copied into the radar project's memory), `-mnt-data-projects-temet-temet-proxy/memory/mike-brand-and-public-page.md`, `done-means-matches-the-design.md`, `frontend-work-goes-through-ui-designer-and-frontend-developer.md`, `-mnt-data-projects-omarchy/memory/look-before-showing-designs.md`, `herdr-sidebar-hud-design.md`, and `check-visual-work-before-showing.md` in gg and radar.

### Inferences
- The set has two kinds of guidance. One is a global critic made of the taste file, frontend-review and the two reviewers. The other is a design source per project. There is no global layer that says what to build.
- The pieces that hold the most visual content (taste file, project DESIGN.md files) load only if Claude decides to Read them.

### Gaps
- The `artifact-design` skill body is not on disk (the harness serves it), so its default palette, type and layout guidance could not be quoted. Only `dataviz` reference files exist under the bundled-skills cache.
- I did not read `finite/frontend/design.md` (66 KB), the `impeccable` skill or `web-design-guidelines` in full.

## 2. Is there a defined palette, token file, font choice, spacing scale or component library, and do the projects agree?

### Takeaway
No palette, font, type scale, spacing scale or component library belongs to Dawid across projects. Each project has its own tokens, and they disagree: eight or more different faces and at least eight different grounds. Several shipped palettes are ones the taste file now records him rejecting. Nothing reads the Omarchy theme as a palette source except the `omarchy-app` skill, which covers Qt apps only.

### Cited Findings
- **No global tokens.** I searched `~/.claude` and `/mnt/data/projects` (excluding node_modules, target, .git, worktrees and backups) for tokens.json, tokens.css, theme.css, design-tokens*, DESIGN.md, design-system*, style-guide*, brand* and palette*. Every hit sits inside one project. None lives under `~/.claude`. The only hex values in global guidance are the frontend-design plugin's examples of AI tells (`frontend-design/SKILL.md:39-43`) and dataviz's placeholder (`dataviz/references/palette.md:18-38`).
- **The taste file gives no positive tokens.** The visual "accepted" list (`taste/dawid.md:241-266`) holds: the cocoa ask-kit wordmark, which is explicitly "not a palette for other work" (`:161-162,243-245`); "colour that carries meaning" (`:246-247`); small playful touches (`:248`); temet.ai's direction as "90s anime retro-futurism ... closest to Akira's painted detail" (`:249-251`); and two entries that are themselves lists of rejections (`:253-266`). It has no hex value, typeface, size, spacing value or component.
- **Palettes per project as shipped:**
  - temet.ai main site: `--night #0c1024`, `--night-2 #161c3a`, `--red #e3262b`, `--teal #3ad8c4`, `--amber #ffb23f`, `--paper #f3efe4`. Fonts: Big Shoulders Display, Share Tech Mono, Archivo (`temet-ai/site/preview/app/globals.css:1-19`, comment: "a 1990s anime night, cel-painted").
  - temet.ai /kits/: `--k-bg #16161e`, `--k-win #1a1b26`, `--k-text #c0caf5`, `--k-focus #bb9af7`. These are Tokyo Night values (`kits/kits.css:5-14`).
  - mike SPA: FUNK palette. Neutrals are `oklch(0.15 0.014 264.1)` and similar, a blue-tinted grey (`temet-proxy/frontend/src/app.css:14-25`); `--accent-primary: var(--funk-magenta)` (`:961`). Fonts: Syne for display, JetBrains Mono for everything else, `--font-sans: var(--font-mono)` (`:99-105`). The memory gives mike's brand as "blue-black, red-orange and cream" (`mike-brand-and-public-page.md`, body line 1).
  - riski: warm paper `#f3f1ea`, ink `#1d2320`, signal orange `#c4561a`, and a dark mode on `#131612` (`riski/apps/web/src/app/globals.css:12-60`). Its design doc describes a "surveyor's sheet ... signal orange and the odds on a sand-to-field-green scale" (`riski/docs/design-system.md:10-13`).
  - dinkum: `--bg #110f0d`, `--surface #1d1915`, `--line #2f2923`, `--ink #efe6d6`, `--amber #e9a23b`, `--cream #f6ead2`, and only a mono face (`dinkum/style.css:2-13`).
  - temet-cms admin: `--bg #f3f2ee`, `--ink #1b1b1a`, `--accent #1b1b1a`, mono labels (`temet-cms/admin/src/app.css:11-39`).
  - traceroot and temet-tenet are identical to each other: `--bg #0f1117`, `--surface #161b22`, `--primary #4a9f6f`, JetBrains Mono (`traceroot/src/ui/src/app.css:65-106`; `temet-tenet/src/ui/src/app.css:11-52`).
  - nomnom: the stock shadcn slate oklch set (`mine/local/nomnom/frontend/src/app.css:6-61`).
  - radar/gg: GGMono with IBM Plex Sans on a dotted dark sheet (`-mnt-data-projects-gg/memory/gg-design-canvas-house-style.md`, body).
- **Type faces in use across Dawid's projects:** Archivo, Big Shoulders Display, Share Tech Mono, IBM Plex Mono (named in temet.ai's DESIGN.md), Syne, JetBrains Mono, GGMono, IBM Plex Sans and ui-monospace. No two projects share a display and body pair, except traceroot/tenet, which share a scaffold.
- **Spacing and radius:** each project sets its own (`--radius: 0.5rem` in mike, traceroot and tenet; `0.625rem` in nomnom). temet.ai sets `--gutter: clamp(16px, 4vw, 56px)` and `--max: 1440px` (`globals.css:20-21`). I found no shared spacing scale.
- **Component libraries:** each is per project. riski has `@/components/ui`, `motion` and `app-shell` (`riski/docs/design-system.md:21-23`); mike has Storybook Foundations (`visual-design-and-ui.md:20-24`). Nothing is shared.
- **Omarchy theme as a palette source:** the live theme is at `~/.local/state/omarchy/current/theme/colors.toml` (`~/.config/omarchy/current` does not exist). Only the Omarchy-shipped `omarchy-app` skill reads it ("Read `accent` from `~/.local/state/omarchy/current/theme/colors.toml`", `/usr/share/omarchy/default/agents/skills/omarchy-app/SKILL.md:80-83`), and only for Qt Quick apps. A grep of Dawid's projects (css, ts, tsx, js, mjs, rs, md, svelte, toml, qml) for `omarchy/current/theme` or `omarchy/themes` found no reference. The taste file argues against it: "Borrowing a terminal theme's colours does not make a page his" (`taste/dawid.md:165-166`).

### Inferences
- The projects agree on almost nothing. The only pattern that repeats is "paper and ink" for reading pages (temet.ai, riski, cms admin). Even there the papers differ (cool `#f4f6f2` in DESIGN.md, warm `#f3efe4`, `#f3f1ea`, `#f3f2ee`).
- Because every brief gets a fresh palette, every new project starts from zero and gets judged against rejections alone.

### Gaps
- I did not check whether riski's "Never hard-code a colour" (`design-system.md:21-23`) or mike's palette rules are enforced by a lint in CI. A `scripts/rule-checks/style-guide-sync.mjs` exists only in the temet-proxy worktree `mike-check-2`.
- I did not open the radar Ink style guide artifact (claude.ai) or `docs/tui/STYLE_GUIDE.md`.

## 3. When does each piece load, and what is enforced rather than advisory?

### Takeaway
Everything except `gate.sh` is advisory text that depends on Claude choosing to load or run it. The gate covers only `git push` of page-code files in a repository with an upstream. It checks layout faults, not palette or type, and it is easy to sidestep.

### Cited Findings
- **Always loaded:** `review-before-showing.md` (one line, a pointer only), the CLAUDE.md files, and the skill and plugin descriptions (frontend-review, frontend-design, dataviz, artifact-design). The taste file is not always loaded. "Rules written after each correction did not help, because the next session never loaded them" (`frontend-review/SKILL.md:10-11`).
- **Loaded when a path matches:** mike's `visual-design-and-ui.md` (`:2-10`), in temet-proxy only.
- **Loaded when the model invokes a skill:** frontend-review, frontend-design, dataviz, artifact-design and temet-site-design. Two of these can trigger on the same task and give different direction (see section 4).
- **Loaded on agent dispatch:** frontend-reviewer (with the frontend-review skill preloaded, `agents/frontend-reviewer.md:6-7`), quality-reviewer and unit.
- **Mechanically enforced:** only `gate.sh`, through the PreToolUse Bash hook in `~/.claude/settings.json`, which exits 2 to refuse (`gate.sh:28-33`). Its limits:
  - It fires only when the Bash command contains `git push` (`gate.sh:8`).
  - It passes silently when there is no upstream and no `origin/main` (`gate.sh:15-16`). Repositories with no remote and local-only work are never gated.
  - Artifacts, claude.ai designs, images, social cards and videos are never pushed with git, so they are never gated.
  - The bypass is `FRONTEND_GATE=off` (`gate.sh:5,9`).
  - The stamp is a plain script (`stamp:1-10`). Nothing technical stops the main session from running it. Only the instruction "Written only by frontend-reviewer on PASS" (`stamp:3`) does.
  - `look` exits 1 on a block (`look.mjs:6-8`), but nothing forces it to run except the reviewer's own steps.
- **What `look` can catch:** layout and hierarchy faults plus two banned motifs, pills and the left-border accent (`checks.js:216-220`). It checks nothing on colour, palette membership, font choice, the deuteranopia check that the taste file requires (`taste/dawid.md:186-187`), or motion. The skill says so: "What `look` does not catch: Taste, colour judgement, motion, whether the design fits the project" (`frontend-review/SKILL.md:126-130`).
- **A rule that forbids automated colour checks:** mike's rule says "Do not add WCAG/APCA contrast gates, per-token ratio assertions ... to agents or skills" (`temet-proxy/.claude/rules/visual-design-and-ui.md:36-38`).

### Inferences
- The colour, type and "not the generic AI look" judgements behind the most painful corrections (teal, brown, navy, Tokyo Night) are checked only by eye, by the same kind of model that made the choice.
- The setup is built for checking work after it is made. It does not stop a wrong palette from being chosen at the start.

### Gaps
- I did not test whether the gate actually fires in practice (for example on a `git push` run through a wrapper or alias).

## 4. Diagnosis: rejects without a positive spec, overlap and contradiction, length, and relying on Claude to remember

### Takeaway
The setup describes in detail what Dawid rejects and almost never what to build. It is spread over at least 12 places that contradict each other on palette, density and motifs. A plugin that tells Claude to invent a fresh identity for every brief pulls against any personal system. And it relies on Claude choosing to read files. Those four points explain why "my style" does not stick.

### Cited Findings

**a. Rejections without positive tokens**
- The taste file's own header: "what he rejects and what he accepts" (`taste/dawid.md:6`). The visual rejects run from line 150 to 222, about 19 bullets. The visual accepts run from 241 to 266, 6 bullets, and none of them is a token.
- Colour guidance is a blocklist: "no f'n teal", no red once he moves away from it (`:155-157`); no brown, and dark themes use "greys with no hue" (`:158-162`); no navy with purple, no Tokyo Night (`:163-166`); no red/green pairs (`:182-187`). It names no colour to use instead.
- frontend-review's rules are numbered by count of corrections. They are framed as failures ("No wasted space", "Not the generic AI look", "Banned: pills") (`SKILL.md:43-66`). Rule 4 says "Reuse the project's components, tokens and styling" (`:77-80`), which assumes a project already has a good system.
- quality-reviewer's visual checks are all rejection tests (`agents/quality-reviewer.md:52-62`), and it is told not to report anything "because a general style guide dislikes it" (`:79-81`).
- The positive direction that does exist is a mood, not a spec: "90s anime retro-futurism ... Akira's painted detail and depth, bold" (`taste/dawid.md:249-251`). It applies to temet.ai only.

**b. Contradictions between files**
- **temet.ai palette, three versions:**
  - frontend-review: "temet.ai is night navy, paper, red for what goes out, teal for what comes back" (`frontend-review/SKILL.md:63-64`).
  - The site's DESIGN.md: "deep ink `#171c1b`, cool paper `#f4f6f2`, signal green `#c7ed62`" with Archivo and IBM Plex Mono (`temet-ai/site/DESIGN.md:9,11`).
  - The code: navy `#0c1024`, red, teal `#3ad8c4`, amber, warm paper `#f3efe4`, with Big Shoulders, Share Tech Mono and Archivo (`globals.css:4-19`).
  - The taste file: "no f'n teal" (`taste/dawid.md:155`) and navy reads as AI-generated (`:163-166`).
- **Shipped code still in rejected palettes:**
  - `/kits/` still uses the Tokyo Night values (`kits.css:6-14`) that the taste file records him rejecting on 2026-11-21 (`taste/dawid.md:163-166`). temet.ai's DESIGN.md calls that same page the look of "his own desktop and terminal workspace" made at his request (`site/DESIGN.md:25`).
  - dinkum's `style.css:2-12` is warm brown greys with amber. That is the "shit brown" rejected on 2026-11-26 (`taste/dawid.md:158-162`).
- **Density.** Dawid: "I prefer smaller layouts and denser layouts" (`taste/dawid.md:74-75`). temet.ai DESIGN.md: "reading pages are dense" (`:8`). The frontend-design plugin lists "a broadsheet-style layout with hairline rules ... dense newspaper-like columns" among AI defaults to avoid (`frontend-design/SKILL.md:41`).
- **Motifs.** temet.ai DESIGN.md prescribes "numbered field-note labels, and the link arrow" and IBM Plex Mono for labels (`:11,13`). The plugin calls a monospace face for small data labels, a '→' after link text, and numbered markers generated-page tells (`frontend-design/SKILL.md:30,43`).
- **Identity per project versus a personal system.** The plugin: "giving every client a distinct visual identity ... make deliberate, opinionated choices about palette, typography, and layout that are specific to this brief, and take aesthetic risk" (`:9`), and it builds a new 4-6 hex palette per brief (`:47-48`). The taste file says the same: "Each project gets its own idea" (`taste/dawid.md:152-154`). Both push each project to diverge.
- **Process mismatch.** The taste file says to have "quality-reviewer pass them" for pages (`taste/dawid.md:264-265`). quality-reviewer hands pages to frontend-reviewer (`agents/quality-reviewer.md:25`).
- **Fonts.** A gg memory overrules "One font, one grid": "We can have different fonts in specific places" (`gg-design-fonts-and-trees.md`, body). mike sets `--font-sans: var(--font-mono)`, mono for everything (`app.css:101`).

**c. Spread across too many places**
- At least 12 distinct sources shape visual choices: taste file, review-before-showing rule, frontend-review skill (and checks.js), frontend-reviewer, quality-reviewer, unit, the frontend-design plugin, artifact-design, dataviz, one design doc or skill per project (temet.ai has three skills and an agent), project rules (mike), and about 8 project memories.
- "Look at it before showing him" appears in at least five places: `taste/dawid.md:262-266`, `frontend-review/SKILL.md:25-36`, and the memories `look-before-showing-designs.md` (omarchy) and `check-visual-work-before-showing.md` (gg and radar).

**d. Length and skimming**
- The taste file is 283 lines and 19.9 KB. Its visual section is mixed in with writing and facts, and every entry carries a dated quote, so the rule is buried in its back-story (for example `taste/dawid.md:188-199` is one 12-line bullet).
- frontend-review is 137 lines. The design docs of dinkum (468 lines, 57 KB) and finite (1,042 lines, 66 KB) are far too long to load in full during a visual task.
- What is always in context is short (a one-line pointer). The long material has to be fetched by choice.

**e. Relying on Claude to remember**
- The always-on rule is only "read ~/.claude/taste/dawid.md" (`review-before-showing.md:1`). No hook injects the taste file or any tokens at session start or on a frontend edit.
- frontend-review's own diagnosis says the same thing: "the next session never loaded them" (`SKILL.md:10-11`). Its fix is a push gate that runs at the end, not something that injects direction at the start.
- For artifacts, the steps run in this order: the `artifact-design` and `dataviz` skills load their own neutral defaults, a page is published, and the frontend-review gate never sees it, because there is no git push.

### Inferences
- The failure follows from the structure. The system describes a boundary of rejections and no centre of choices, and the generator fills the centre with its defaults. Each new correction adds another rejection, and the next attempt lands on a different default. Teal, then navy, then Tokyo Night, then brown fits that pattern.
- A working personal design system would need these, none of which exists today:
  - one short, always-loaded (or hook-injected) token file with named hex values for the ground, text, rules and one or two accents, separate for dark and light;
  - a type pair and a type scale;
  - a spacing and radius scale;
  - density defaults such as measure, body size and heading ratio;
  - a motion vocabulary;
  - a small component list.
  It would also need a rule for how a project may differ from it, which settles "each project gets its own idea" against "consistent". Its values could then be dropped into dataviz's `palette.md` and checked by `look`, for example with a check that colours belong to the palette and a deuteranopia check.
- The rejections are worth keeping as a lint list, but they are not a design system. Today they also live in two places (taste file and frontend-review) that drift apart, as with the temet.ai teal.

### Gaps
- I could not tell which of the three temet.ai palettes Dawid currently considers correct. That needs the session-history side or Dawid himself.
- I did not measure whether sessions actually load frontend-review or the taste file on visual tasks; that is session history, out of scope here.
- I did not read the `artifact-design` skill text, so I cannot say whether it conflicts with the taste file.
