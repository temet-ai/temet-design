# FUNK components in the mike SPA: how they are defined and built

Repo: /mnt/data/projects/temet/temet-proxy (abbreviated `R/`). Read-only inventory. Dated 2026-11-26.
Paths are relative to R/. `FE` = `frontend/src`. `C` = `FE/lib/components`.

## 0. Provenance legend and sources

- [EXPORT] = `docs/frontend/STYLE_GUIDE.html` ("FUNK — System Gallery", a bundled design export, committed by Dawid 2026-11-06), rendered to text in `docs/frontend/style-guide/guide.txt` (guide.txt:3 "Made by scripts/style-guide-render ... Do not edit by hand"). Closest thing to Dawid's own design decisions. It has no "operator" wording.
- [FOUND] = Storybook `C/__foundations__/*.stories.svelte`. `.claude/rules/visual-design-and-ui.md:22-24` says "Foundations and `frontend/src/app.css` define the implemented design... Foundations wins disagreements" over the export.
- [OPERATOR] = text that says "operator" or "standing orders". Written by sessions as a record of Dawid's corrections. I found NO verbatim Dawid quote anywhere in these files; every "operator" statement is a session's paraphrase (origin sessions not traced).
- [SESSION] = rules written by sessions (rules files, CONVENTIONS.md, catalogue, story prose, "source: patterns.md:200" style notes).
- Generated index: `docs/frontend/style-guide/components.md` (generated, "Do not edit by hand", components.md:6) by `scripts/component-index`.

Operator-marked lines (all [OPERATOR]):
- `.claude/rules/visual-design-and-ui.md:25-26` "Uncovered choices go to the operator or `ui-designer`."
- `.claude/rules/frontend-development.md:34` "additional variants require an operator request naming them."
- `.claude/agents/frontend-developer.md:21-29` heading "Operator standing orders for this UI" (6 bullets, quoted in the parts below).
- `.claude/agents/ui-designer.md:32` "Check it against the operator's standing orders: inspection content never clipped...; session identity once, in the header; related panels in one card with a hairline divider; no caret or Show/Hide chrome (the header toggles); no decorative dots, pills or accent stripes; no pulsing or breathing motion; Lucide icons only; nothing repeated that a badge or label already shows."
- `.claude/agents/ui-designer.md:46` "A gap is a decision for the operator; name it."
- `docs/frontend/COMPONENT_CATALOGUE.md:410` one dated operator decision (WorkerAccuracyPanel removed 2026-09-28).

## 1. How the system is organised (read this first)

Three layers in the code, two in the docs:

1. Tokens and global classes: `FE/app.css` (3022 lines). Palette and scale tokens at app.css:894-1025 (`--funk-cyan/-magenta`, `--signal-active|live|complete|error|info|warn` at :955-960, type scale `--text-xs..2xl` :964-969, `--text-micro/caption/label` :1017-1019, `--edge-sm 7 / md 11 / lg 18` :988-990, `--r-tol 2px`, `--hairline 1px`, `--control-h 32px`, `--control-h-lg 40px` :991-994, `--track-machine .08em` :973). 5 themes (`FE/lib/themes.ts`: forge, glacier, void, phosphor, crimson) switch tokens.
2. Global component classes in `@layer components` (app.css:1549+): `.edge`, `.edge-4`, `.edge-select`, `.edge-cyan|magenta|green|red|blue|yellow`, `.mech-group`, `.band-hd`, `.band-hd-wrap`, `.band-hd--static|--top`, `.band-hd__meta`, `.band-body`, `.page-strip*`, `.machine`, plus unlayered `.card-surface` (:1048), `.badge-nx*` (:1066), `.mini-btn` (:2668), `.topbar` (:2619), `.panel-hd`, `.panel-subhd`.
3. Two component tiers (`docs/frontend/CONVENTIONS.md:22-27`, [SESSION]): "Primitive `src/lib/components/ui/<name>/` — Generic, headless, reusable"; "Domain `src/lib/components/<area>/` — composites that import primitives". "Domain components compose primitives and never re-implement one" (CONVENTIONS.md:32). Primitives "import only bits-ui, $lib/utils, svelte/elements, tailwind-variants, @lucide/svelte. No stores... no hardcoded copy" (CONVENTIONS.md:29-30).

In practice there is a de-facto third tier: `C/shared/` (Badge, Tooltip, PageIntro, StatusPill, OverviewBand, LoadErrorBanner, empty states, HelpHint, DisclosureMarker ...) and `C/detail/SectionCard.svelte`, which are generic UI primitives by role but live outside `ui/`. `components.md` points at them as the implementation of Badge, Tooltip, StatusIndicator, Empty list, Panel, Page title.

### Base layer (primitives other things are built from)

| Base item | Where | What it gives |
|---|---|---|
| augmented-ui (npm `augmented-ui`) | imported `FE/routes/+layout.svelte:9`; used via `data-augmented-ui="tl-clip br-clip border"` | Corner-cut clip + 1px border. Used by Button, Tabs trigger, Dialog, Sheet, Popover, Tooltip, Badge, SectionCard, nav items. |
| `.edge` / `.edge-4` (app.css:1550, :1586) | hand-written clip-path frame; Field, Select use it as the frame (`<span class="edge fld__frame">` field.svelte:~52) | FUNK "Frame". components.md:72 "Use the global class `edge` in app.css; add `edge-4` for four corners, and put the content in a child element." |
| bits-ui 2.21.0 | Tabs, Dialog, Popover, Tooltip, Slider, Separator (headless behaviour) | CONVENTIONS.md:89-90 "Overlays and form controls wrap bits-ui — one file per part... Do not hand-roll a dialog, popover, select or tooltip." |
| tailwind-variants `tv()` | only `ui/button/button.svelte` (buttonVariants) and `shared/Badge.variants.ts` | variant sets |
| `ui/elevation.css` | `data-elevation="flat|card|raised|overlay"` | 4 depth roles (see 8) |
| `ui/motion.css` + `ui/motion.ts` | `data-motion="press|select|hover|show|disclose|disclose-cut|disclose-marker|enter|arrive|wait|wait-spin|wait-march"` | all timing/easing; tokens `--dur-1 120ms, --dur-2 240ms, --dur-3 480ms` (guide.txt:202-204) |
| `$lib/utils` `cn()`, `WithElementRef` | everywhere | class merge, ref typing |
| `.machine` class (app.css:1847) | uppercase + tracked label in `--font-machine` (= Syne, app.css:104) | the "machine label" voice (guide.txt:55) |

There is NO base "Surface", "Stack", "Text", "Heading", "Card" or "Icon" primitive. Surfaces are a token pair (`--surface-card`, `--edge-surface`) plus the classes above.

## 2. The 47 `ui/` files (18 component families, 11 of them one-per-part bits-ui wrappers)

`ls C/ui`: button, checkbox, data-table, dialog, field, popover, radio-group, select, separator, share-bar, sheet, slider, status-mark, switch, tabs, tooltip, plus `elevation.css`, `motion.css`, `motion.ts`. "47" = the non-story `.svelte` files:

| Family (files) | What it is | Props / variants that set appearance |
|---|---|---|
| button (1) | Button, link-button (`href` renders `<a>`, external gets `rel`), IconButton = `size="icon"` | `variant`: default (magenta "steering" fill + magenta glow), outline, ghost, destructive (red); `size`: default h-8, sm h-7, icon size-8. Non-ghost gets augmented-ui `tr-clip bl-clip`. Text is `font-machine text-xs semibold uppercase`. button.svelte:13-31 |
| checkbox (1) | labelled checkbox | `checked`, `label` |
| switch (1) | toggle | `checked`, `onCheckedChange` |
| radio-group (2 + context.ts) | RadioGroup + Item (title, description, extra children) | `name`, `value`, `description` |
| slider (1) | bits-ui Slider | min/max/step |
| select (1) | native `<select>` inside `.edge` frame + caret | `options`, `label`, `hint`, `error` |
| field (1) | text input / textarea in `.edge` frame; label is `.machine` | `label`, `hint`, `multiline`, `rows`, `error` (error line always reserves space, field.svelte:19-22) |
| tabs (4: root, list, trigger, content) | bits-ui Tabs | no variants; horizontal underline list (`border-b`), trigger has `tl-clip` cut, active = cyan text + tinted bg + cyan cut border (tabs-trigger.svelte:19) |
| dialog (10: root, trigger, portal, overlay, content, header, title, description, footer, close) | modal | content `showCloseButton`, `scrollBody`, `bodyClass`; `tl-clip br-clip`, gradient info-blue border; layer `overlay` |
| sheet (9) | right-edge drawer, max 420px | `showCloseButton`; `tl-clip bl-clip`; layer `overlay` |
| popover (6) | anchored panel w-80 | `sideOffset 6`, `align start`; `tl-clip br-clip`; layer `raised` |
| tooltip (6: provider, root, trigger, portal, content, ...) | hover hint max 280px | `side`, `align`; `tl-clip br-clip`, `--edge: 5px`; layer `raised` |
| separator (1) | 1px rule | orientation. NO importers outside ui (0 hits) |
| data-table (4: table, row, cell, group-row) | semantic `<table>` with `columns: DataTableColumn[]` (key, align, header tooltip) | `label` (aria), columns |
| status-mark (1) | glyph + text status, no pill | `tone`: success, danger, warning, info, strong, quiet; `icon`, `label`, `size`, `spin` |
| share-bar (1) | 8px / 12px segmented proportion bar | `segments[{value,tone: live|info|active|warn}]`, `size: row|split` |

Importer counts (files outside stories): Button 95, Tabs 13, Dialog 13, Select 12, Popover 8, Switch 8, Field 7, RadioGroup 7, DataTable 6, Tooltip(ui) 5, StatusMark 5, Sheet 3, ShareBar 3, Checkbox 2, Slider 2, Separator 0. (`C/shared/Tooltip.svelte` wraps `ui/tooltip` and is what pages actually import.)

NOT in `ui/` although FUNK or the rules name them: Toast (components.md:230-231 "**No component yet.** Build the primitive under `frontend/src/lib/components/ui/`"), menu / dropdown (no component; app.css:1056 still lists `[data-slot='dropdown-content']`), card/panel, heading/text, badge, skeleton/spinner, empty state, banner, icon, chart.

## 3. Scripts and docs that index components

- `scripts/component-index` (node): has a hand-kept `PATTERNS` table `[section, pattern name, component path, import line]` (e.g. `["Core","Button","ui/button/button.svelte",...]`, script lines ~30-100). It reads each component's props and story and writes `docs/frontend/style-guide/components.md`. Modes: no arg = write; `--check` = exit 1 if stale; `<word>` = print matching entries. A pattern with no component prints "No component yet" so a session builds a primitive rather than hand-rolls (script header lines 1-10).
- `scripts/story-shot <word>` and `--shot`: lists / screenshots stories (components.md:14-20).
- `docs/frontend/COMPONENT_CATALOGUE.md` (578 lines, [SESSION], 2026-09-08/10-08): every component-name family (Badge, Band, Banner, Card, Drawer, Header, Indicator, List, Marker, Panel, Popover, Row, Section, Strip, Table) with a "canonical" member and a one-line reason for each non-canonical member. 179 member lines. Its own admission (lines 13-20): a recurring "pending review against SectionCard (unit B4)" placeholder for deferred consolidation. "the gate fails on a member missing from this list" (line ~30).
- `docs/frontend/CONVENTIONS.md` (136 lines): code conventions only; "carries no color values, no token names and no shape rules" (line 18-19).

## 4. Part by part

### 4.1 Top bar

- FUNK: no top-bar rule in guide.txt or any Foundations story. Only implied by Edge contract / Voice.
- Implementation: `C/shell/TopBar.svelte` (299 lines), mounted first in `FE/routes/+layout.svelte:228` inside `.shell` (`grid-template-rows: 44px 1fr`, app.css:~1860). Container class `.topbar` is global CSS (app.css:2619: height 44px, `--surface-sidebar`, sticky, z-index 50, padding 0 16px 0 14px).
- Contents: `MobileNavigation` (ui Sheet + ui Button ghost icon), a "Search  Ctrl K" trigger that opens `CommandPalette` (ui/dialog), proxy and upstream address chips each wrapped in `shared/Tooltip`, `StatusIndicators` (shell; ui/popover + Tooltip), pause/refresh/theme/help buttons, theme picker = `ui/popover` containing raw `<input type="radio">` rows.
- Built from: ui/popover, ui/sheet, ui/button (mobile only), shared/Tooltip, lucide icons, tokens. The five action buttons are NOT `ui/Button`; they are `class="mini-btn"` raw `<button>` (TopBar.svelte, app.css:2668-2686: `font: 10px`, `border-radius: 4px`, border 1px).
- Sprawl: mini-btn font 10px and radius 4px contradict the stated scale (Brand.stories.svelte:108 bans `text-[9px]/[10px]/[11px]` "Bypasses type scale", `--r-tol: 2px`). Theme picker re-implements a radio list (`.theme-item`, ~60 lines scoped CSS) beside `ui/radio-group`. `.live-indicator .dot` (app.css:2650-2655) is a decorative dot against [OPERATOR] "No decorative dots, pills or left accent stripes" (frontend-developer.md:27).
- Base layer: none specific; chrome sits on `--surface-sidebar`.

### 4.2 Navigation bar

- FUNK: none for navigation. Closest are "base / dim / border triples" signals (guide.txt:25) and the tab rule (see 4.4).
- Implementation: left column, not a top nav. `FE/routes/+layout.svelte:236-258`: `.app` grid (`--sessions-w` 260px default, user-resizable) holds `DestinationNav` or, collapsed, a `.col-stub` button ("Navigate"). `C/shell/DestinationNav.svelte` (585 lines): `<nav class="dn col">`, 4 groups (`overview|levers|insight|system`, status colours via `--acc`), `.dn-group` uses augmented-ui `tl-clip`/`bl-clip`; each item is a raw `<a class="dn-item" data-augmented-ui="br-clip border">` wrapped in `shared/Tooltip placement="right"`; 36+ typed routes in the file; `aria-current` for active. Mobile: `MobileNavigation.svelte` (32 lines) = `ui/sheet` + the same `DestinationNav showCollapse={false}`.
- Built from: shared/Tooltip, lucide icons, augmented-ui, group-accent tokens. No ui/ nav primitive; no Tabs.
- Sprawl: the nav list (routes + labels + hints) is hard-coded in the component (copy in a "primitive-looking" shell file). Collapse stub and foot button are raw buttons.

### 4.3 Page shell and page header

- FUNK: guide.txt "Section stack" gap discipline (guide.txt:264-273): "identity header — no frame at all / overview band — flush against it at 0 / MARGIN-BLOCK 16px / mechanism group — one framed instrument / ... the header is bare chrome · a run butts at ZERO · only a self-contained instrument floats clear". [OPERATOR] "Session identity appears once, in the page header." (frontend-developer.md:24).
- Shell: `FE/routes/+layout.svelte` = skip-link, `.shell` > TopBar, `ConnectionBanner` (sticky live-status banner, shell/), `.app` grid (nav slot + `<main id="main-content" class="route-content">`), plus `HelpDrawer`, `CommandPalette`, optional `EvictionOverlay`. Context stores are created here (sessions, detail, mailbox, comms, collapse, filter rules, flow).
- Page header: `C/shared/PageIntro.svelte` (125 lines; props title, description or children, actions snippet, learnMoreHref, `level` h1|h2 default h2). Title = `--font-display` (Syne) at `--text-2xl` 28px, `text-wrap: balance`; lede = `--text-md` `--text-2` max 75ch. Used by ~29 files. Settings pages use `C/settings/SettingsPage.svelte` (title, lede snippet, loadErrors, wide) which renders PageIntro level h1. Detail pages use a different header: `C/detail/DetailHeader.svelte` (catalogue.md:266 "page-level identity bar for the request detail page"), and sessions use `shell/SessionOverview*`.
- Under the header: `shared/OverviewBand.svelte` (props `label`, `facts[]`, children note) and ALSO app.css `.page-strip` (:1737-1815) with the same look (cyan-dim 100deg gradient, hairline block borders, Syne 20px numbers). See sprawl.
- Rule for copy [SESSION] (frontend-development.md:22-24): "a lede is one or two sentences; a setting description is one sentence, at most thirty words... put detail in HelpHint, Tooltip or help pages."
- Sprawl: two implementations of the overview/count strip (OverviewBand.svelte vs `.page-strip` class; `grep page-strip` 3 files; OverviewBand 2 files). Three header components (PageIntro, DetailHeader, SettingsPage's wrapper) plus catalogue "Strip" family (MetricsStrip, PulseStrip, ...). A route's `<style>` is meant to hold layout only (frontend-development.md:20-21).
- Base layer: none (no Page/Stack primitive). The 4px grid `--space-1..8` (guide.txt:278-288: 4,8,12,16,24,32,48,64) is the only layout primitive.

### 4.4 Tabs

- FUNK: guide.txt:81 "Core: Button · IconButton · Tabs · Frame" (picture only, labels REQUESTS 1,204 / LOG 88 / CONFIG). Brand.stories.svelte:108 banned row: "Active tab: fill + text + underline — 3 stacked signals = flat color block — Use: Underline dominant + text only (no fill)". [SESSION]
- Implementation: `ui/tabs` (tabs, tabs-list, tabs-trigger, tabs-content; bits-ui). 13 importers (e.g. routes/steering, proposals, skills, labelling).
- Built from: bits-ui Tabs, augmented-ui `tl-clip`, tokens `--interactive-active-fg|bg|border`, `data-motion="select"`.
- Conflict: the implementation has all three signals (text colour + background fill `--interactive-active-bg` + cut border) at `ui/tabs/tabs-trigger.svelte:19` and `:29-31`, against the Brand rule above. Underline is only the list's `border-b`.
- Sprawl: tabs hand-rolled with `role="tablist"`/`role="tab"` in `C/detail/BodyViewer.svelte:105-128` and `C/filter/FilterWorkbench.svelte:702-706` (`.wb-lens-tabs`); more `aria-selected` lookalikes in ImprovementStrip, WorkbenchProjectPicker, CommandPalette, FilesChangedCard, routes steering/[id] and labelling/accuracy.

### 4.5 Headings and text styles

- FUNK faces (guide.txt:46-59): "JETBRAINS MONO — BODY, DATA, DEFAULT"; "SYNE — DISPLAY"; "SYNE — BRAND WORDMARK, HERO MARKS ONLY"; "SYNE — MACHINE LABELS, UPPERCASE AND TRACKED" (SECTION HEADER, ACTIVE ROUTE).
- Voice (guide.txt:64-75, Voice.stories.svelte:6-17): NEVER "Oops! Something went wrong 😢", "About 3k tokens used", "N/A"; ALWAYS "WRITE FAILED — ERR 507", "2,847 tokens", "—". Terse and machine.
- Foundations Typography (Typography.stories.svelte:28, :70-71, [SESSION]): mono "Use for all numbers, timestamps, HTTP status, JSON, metrics, latency"; Syne "section titles, KPI category labels, column headers, large numeric KPI values. Never for body text or data values." Sizes in the story are inline `style=` (Syne 22px/15px/30px). Type tokens: `--text-micro 9, caption 10, label 11 / xs 11, sm 12, md 13, lg 15, xl 20, 2xl 28`. Tracking `--track-machine .08em`, `--track-display .01em`.
- Contradictions / drift to flag: guide.txt:53 restricts Syne to "brand wordmark, hero marks only" but the same guide lists "display" and "machine labels", `--font-machine` resolves to Syne (app.css:104), PageIntro, band headers, buttons and field labels all use it. Typography story says "Font Families — All 5" while the guide documents 2; `+layout.svelte:2-7` imports 4 font packages (jetbrains, jetbrains italic, syne, inter, geist-mono; `--font-mono-alt` is currently `var(--font-mono)`, app.css:102).
- Implementation: no Heading/Text component. Headings are raw `<h1..h3>` with classes: `.pi-title` in PageIntro (scoped CSS), `.panel-hd` (app.css:~2710, uppercase tracked Syne) for panel titles, `.machine` utility, `.panel-subhd` for table headers, `.band-hd__meta`. Tailwind utilities `text-label uppercase tracking-kpi text-[var(--text-3)]` repeated throughout the Foundations stories.
- Sprawl: 237 distinct scoped CSS class definitions named `*chip*|*pill*|*badge*|*tag*` across components; heading styles re-declared per component (`.pi-title`, `.dsc-description`, `.overview-facts dd`, `.page-strip__num` all repeat the Syne 20px numeric style).

### 4.6 Buttons and links

- FUNK: Core (guide.txt:81-92): "click any — idle → loading (real % fill) → complete / failed; shape never changes". Labels OPEN LINK, FLUSH BUFFER, PURGE 0X4A2F, DETACH, LOCKED; glyph buttons ▸ ↺ + × −. Forms/Voice: uppercase machine labels.
- Implementation: `ui/button/button.svelte` (buttonVariants via `tailwind-variants`). One file renders `<button>`, internal `<a>`, or external `<a rel=...>`; CONVENTIONS.md:76 "Never ship a parallel ButtonLink". `data-motion="hover press"`. Focus ring `ring-[var(--ring)]`. Disabled: `opacity-50`.
- The guide's idle → loading → complete → failed progress states are NOT in Button (no `loading`/`progress` prop). The `ButtonStates` story in States.stories.svelte:10-62 draws Idle/Focus/Disabled/Ghost with raw `<button class="bg-primary ...">`, not the component.
- Links: no Link component. Inline links are raw `<a>` styled per context (`.pi-learn-more` cyan underline in PageIntro, `.page-strip__sub a`); `shared/LinkChipRow` for chip links.
- Special buttons: `shared/CopyIconButton`, `shared/PinToggle`, `shared/DisclosureMarker` (rotating marker; guide.txt:258 "One disclosure marker, and it ROTATES").
- Base layer: buttonVariants + augmented-ui `tr-clip bl-clip`.
- Sprawl (largest in the repo): 165 non-story files contain a raw `<button>` (407 hits), 94 import ui Button. 46 distinct scoped `.*-btn` / `.*-button` class definitions in 29 files: `se-btn` (26 uses), `gf-btn` (8), `gf-radio-btn` (11), `ir-icon-btn` (12), `fdb-btn`, `smi-section-btn`, `se-save-btn`, `pr-toolbar-btn`, `mini-btn`, `fk-btn` (Foundations galleries' own button), `wbl-retry-btn`, `psp-seg-btn`, `pe-btn`, `fpm-btn`, `esc-link-btn`, `eg-corner-btn`. Rule broken: frontend-development.md:18 "Reuse the listed component instead of a raw control."

### 4.7 Cards

- FUNK: none named "Card". Surfaces section = "Panel · Dialog" (guide.txt:169-170). Edge contract (guide.txt:211-224): "clip and padding share one variable"; VIOLATION "padding hardcoded — text falls inside the cut · translucent label"; CONTRACT "pad = calc(edge + 4px) · opaque chip token". Elevation roles (Elevation.stories.svelte:17-42): flat, card (`--surface-card` + `--shadow-sm`: "SectionCard · .card-surface"), raised (`--surface-2` + `--shadow-md`: "hovered card · Popover · Tooltip"), overlay (`--surface-3` + `--shadow-lg`: "Dialog · Sheet"). Borders.stories.svelte:121-127 [SESSION]: "Tier 1 — .card-surface (inset top highlight, ONLY allowed shadow for simple cards)"; "Tier 2 applies ONLY to .reminders and .you turn-stream containers"; :172 "shadow-md / shadow-lg ... BANNED"; :193-197 "glass morphism (banned)... RIGHT — opaque surface". [OPERATOR] "Related panels share one card with a hairline divider, not stacked bordered boxes." (frontend-developer.md:25).
- Implementation: no `ui/card`. Canonical = `C/detail/SectionCard.svelte` (200 lines; title, titleIcon, collapsible + sectionKey, bordered, accent info|danger|teal, headerActions, titleTooltip, description). Built from augmented-ui `tl-clip br-clip border`, `data-elevation="card"`, `DisclosureMarker`, `disclose` transition, `shared/Tooltip`, `.panel-hd`. Used by 38 files. `.card-surface` global class (app.css:1048: 1px border, `border-radius: 8px`, inset shine + `--shadow-sm`) used in 1 production file but dominates Foundations stories (`States`, `Borders`, `Typography`, `Brand`).
- Conflict: `.card-surface` (rounded 8px, plain border) vs SectionCard / `.edge` (cut corners). The Foundations stories draw cards with the rounded `.card-surface`, while the app draws clipped frames, and the guide shows only clipped frames.
- Sprawl: catalogue "Card" family (catalogue.md:183+): ToolCallCard, TurnCard, DiagnosticsCard, WorkerCard ..., each "keep: shaped differently" except one in progress; the "Panel" family has 3 canonical contenders (ProjectDetailPanel, ProjectSessionsPanel, ProjectEmbeddingPanel) with frame-drop props echoing each other. Notes that `data-elevation` shadow has to hang on a wrapper (`.dsc-elev`) because clip-path eats it (Elevation.stories.svelte:203).

### 4.8 Panels and section stacks

- FUNK Section stack (guide.txt:227-273; mirrored Section Stack story, SectionStack.stories.svelte:141-170, all [SESSION]-worded but exported with the guide): "A stack of sections is ONE framed object. Each section is a band inside it." / "The group owns the seam: > * + * — never :nth-child" / "Members draw NO frame of their own." / "The group sets --edge-pad: 0; bands own their padding." / "Every band leads with the same header row. A header that labels rather than toggles is a div, never a button" / "A band's tooltip is a SIBLING of the toggle, never nested inside it." / "One disclosure marker, and it ROTATES... Swapping the triangle for a second glyph is banned." / "Never restate the band classes in scoped component CSS. Scoped rules are unlayered and out-specify @layer components." Corners: `--edge-br: 0`, `--edge-tl: 0` on interior seams; "the pair shares one frame via margin-left: -1px" (guide.txt:260-263). Panels (guide.txt:171-195): header ▸ + machine label + meta; "expansion is real height — grid-template-rows 0fr → 1fr, never an opacity fade".
- Implementation: global classes, no component. `.edge.mech-group` frames the stack (app.css:1690: `--edge: var(--edge-sm); --edge-pad: 0; > * + * { border-top: hairline }`), `.band-hd-wrap`, `.band-hd`, `.band-hd__meta`, `.band-body`. Used in ~29 files (band-hd) and ~28 (mech-group), with `DisclosureMarker` (42 files). components.md:402 "Use the global classes `band-hd` and `band-body` in app.css."
- [OPERATOR] related: "Collapsible sections have no caret, chevron or Show/Hide button: clicking the header toggles. Heavy sections start collapsed and remember the choice in `localStorage`." (frontend-developer.md:26). This sits uneasily with the guide, which does draw a ▸ marker on every band (guide.txt:232 and :258 rotating marker). Possibly "no caret" means no separate Show/Hide button; SectionCard keeps `DisclosureMarker`.
- Two parallel panel patterns: (a) `.edge.mech-group` + `.band-hd` stack; (b) `SectionCard` (own clip, own padding `calc(var(--edge) + 4px)`, own header `.panel-hd` + own toggle button). SectionCard restates frame logic in scoped CSS (`.dsc-card`), which the guide forbids for bands. Also `HousekeepingFold`, `SessionAnalysisBand`, `AgentsSteerersBand`, `WorkflowRunBand` (all `shell/`) and "Section" family (`SettingsSection`) each carry own header rows.
- Base layer: `.edge` + `.mech-group` + `.band-*` + `DisclosureMarker` + `data-elevation`. That is the clearest base layer in the system.

### 4.9 Popouts

**Menus**: no menu component. `C/shell/TimelineCommandBar.svelte:223` hand-rolls `role="menu" class="cb__tool-menu" data-elevation="raised"` with zero ui/ imports. Stale selector `[data-slot='dropdown-content']` in app.css:1056. Command palette = `shell/CommandPalette.svelte` (1024 lines) in `ui/dialog`.

**Popovers**: `ui/popover` (6 files), bits-ui, raised layer, `tl-clip br-clip`, gradient info-blue border, w-80. 8 importers: TopBar theme picker, StatusIndicators, `settings/ModelPickerPopover`, `filter/AddRulePopover`, `filter/WorkbenchProjectPicker`, HelpHint, `eval/EvalDecisionBar`, ... Catalogue "Popover" canonical: ModelPickerPopover.

**Tooltips**: `ui/tooltip` wrapped by `shared/Tooltip.svelte` (props `text` or `slug`, `placement`, `delay` 120ms, `child` snippet; slug pulls `helpFor(slug).short` and a learn-more link to `/help/glossary#slug`). `ui/tooltip` direct importers: 5 files; Tooltip wrapper used throughout. [OPERATOR] "Explanatory copy goes in a tooltip on the section title (HelpHint or Tooltip), not a persistent helper line." (frontend-developer.md:28). Guide shows "hover: trace / hover: buffer" (guide.txt:140-141).

**Dialogs**: `ui/dialog` (10 files), overlay layer, `tl-clip br-clip`, close = ui Button ghost icon. 13 importers (Wright dialogs, ProjectSettingsDialog, Knowledge dialogs, JudgeConfigurationEdit, RequestDrawer, CommandPalette, SessionPreviewModal, ...). guide.txt:195 sample "PURGE 0X4A2F".
- Sprawl: `shared/PageTour.svelte:221` raw `role="dialog"`; `projects/ProjectKnowledgePanel.svelte:197` raw `<div class="pk-drawer" role="dialog" aria-modal="true">` ("Project knowledge source", imports only ui/button). Both against CONVENTIONS.md:90 "Do not hand-roll a dialog".

**Drawers**: `ui/sheet` (9 files), right edge max 420px. 3 importers: HelpDrawer (`!max-w-[440px]`), MobileNavigation, one more. `shell/RequestDrawer.svelte` is a "drawer" built on ui/dialog (catalogue.md:256-262), and `ProjectKnowledgePanel.pk-drawer` is a third.

**Toasts**: none. components.md:228-231 "No component yet"; "Patterns with no component: Toast" (components.md:704). guide.txt:142-143 shows "REPORT OK / REPORT ERROR" as the toast sample.

Shared overlay rule: dialog/sheet "casts no shadow, because its content is clipped and positioned fixed, so the surface step is the whole of its depth" (Elevation.stories.svelte, dialog demo text ~line 247-250); popover/tooltip get their shadow from the bits-ui wrapper (elevation.css:38-41). Mix: popover/tooltip use `--shadow-md`; app.css:1056-1064 sets `box-shadow: none` on all `[data-slot=*-content]`.

### 4.10 Inputs and form fields

- FUNK Forms (guide.txt:105-121): "Input · Select · Checkbox · Radio · Switch"; SESSION ID `0x`, PORT, PROTOCOL wss/https/raw, "persist session / raw frames / locked / tail — on".
- Implementation: `ui/field` (input + textarea, label `.machine`, hint, `error` slot that reserves a line), `ui/select` (native select in `.edge`), `ui/checkbox`, `ui/radio-group`(+item), `ui/switch`, `ui/slider`; also `shared/SearchField.svelte` (components.md:120) and `shared/ListOrderSelect`. Field and Select share the `.edge` frame, so the cut corner and `--edge-pad` contract (guide.txt:216-219) are inherited, not re-declared.
- Settings composition [SESSION]: frontend-development.md:21 "Compose settings with `SettingsPage`, `SettingsSection` and `SettingRow`." (`C/settings/`).
- Sprawl: raw `<input>` in 39 files (86 hits), `<select>` 14 files (25), `<textarea>` 13 (22), `type="checkbox"` 4 files, `type="radio"` 5 files (16 hits, e.g. TopBar theme picker, `gf-radio-btn` rows), `role="switch"` in 1 non-ui file (components.md:704 "1 file still writes its own switch."). Importers of the ui versions: Select 12, Field 7, RadioGroup 7, Switch 8, Checkbox 2, Slider 2.

### 4.11 Tables and lists

- FUNK: Data (guide.txt:148-164) shows only Trace (`feed — held`) and Readout (THROUGHPUT 350 tok/s, TOKENS 184,203 +312 since 14:00, LATENCY P95 412 ms, ERRORS 7). No table spec. States.stories.svelte:64-121 "RowStates" [SESSION]: default / `hover:bg-muted/50` / active `bg-[var(--surface-2)]` / error `bg-[var(--status-danger-bg)]` ("WRONG — raw :hover in custom CSS... RIGHT — hover: utility prefix", :244-258).
- Implementation: `ui/data-table` (DataTable, DataTableRow, DataTableCell, DataTableGroupRow; `columns` with tooltip + alignment; header uses `.panel-subhd`). 6 importers (`code-findings/*Table`, `cache-breaks/CacheBreakTable`, `settings/knowledge/KnowledgeKindsTable`, ...). Lists: no List component; catalogue "List" canonical `eval/LabelHistoryList`; "Row" canonical `settings/SettingRow`; session lists via `sessions/SessionRow`, `ProjectSessionGroup`, `SessionTableHead`.
- Sprawl: raw `<table>` in 17 non-story files (CostBreakdown, HeadersTable [catalogue canonical Table!], CallerTable, CorrectionTrend, SessionReconcilePanel, TimeSpentPanel, WorkerAccuracyPanel, ModelTable, ModelUsageTable, SkillEvidence, JudgeConfigurations, routes diagnostics/memory, labelling accuracy/[runId], help guides, analysis, prompts/volatile-lines). The catalogue's canonical "Table" (`detail/HeadersTable`) is not built on the ui primitive. [OPERATOR] "Inspection content is never clipped: no line-clamp, truncate, text-ellipsis, clipping overflow-hidden, .slice/.substring on display strings, or 'show more' toggles." (frontend-developer.md:23). Counter-evidence: `line-clamp|truncate|text-ellipsis` in 9 files and `text-overflow` in 14 (not all are inspection content).

### 4.12 Status labels

- FUNK Feedback (guide.txt:127-143): "StatusIndicator · Badge · Toast · Tooltip"; "lifecycle 2/8 — recolor transition, no decorative pulse"; sample ACTIVE / STREAMING / 200 OK / ERR 507 / 3s ago / DEGRADED / —. Signals (guide.txt:11-25): "six colors · one meaning each": CYAN active/nav, MAGENTA live/primary, GREEN complete, RED error, BLUE info/focus, YELLOW warning only; "base / dim / border triples · one meaning each · the wire never gets a seventh". [OPERATOR] "State shows through the semantic border token, an icon, or badge text." and "No decorative dots, pills or left accent stripes." (frontend-developer.md:27). [SESSION] TUI rule: "Render row status as a glyph plus text, not a pill or badge." (visual-design-and-ui.md:59-60).
- Implementation: three overlapping components:
  - `shared/Badge.svelte` + `Badge.variants.ts`: ONE component, 20 variants: pill-complete/-pending/-streaming/-error/-unknown, chip-active/-muted/-warning/-error/-analyzed, tag-default/-group/-block/-green/-blue/-amber, identity, identity-active. Clipped variants get `tl-clip br-clip`. Maps to global classes `.status-pill*`, `.badge-nx badge-*`, `.tag*`, `.class-chip*`.
  - `shared/StatusPill.svelte` = Badge `pill-*` variant + `StreamingIndicator` (own `@keyframes` orbit rings) + Tooltip. components.md:207 maps it to FUNK "StatusIndicator".
  - `ui/status-mark` = glyph + text, 6 tones, no pill. components.md:310 "Status text".
  - Also `shell/StatusIndicators.svelte`, `ValidationStatusIndicator`, `SessionEndChip`, `WakeStateChip`, `TurnVerdictChips`, and thin Badge wrappers (`skills/SkillStateBadge`, `message-view/Tag`, `prompts/ClassChip`, `PromptKindBadge`) listed in catalogue.md:34-76.
- Sprawl: guide says "StatusIndicator"; the code has Badge (pill, chip, tag, identity), StatusPill, StatusMark, StreamingIndicator and 237 scoped `*chip|pill|badge|tag*` classes. The catalogue (Badge section, "Raw badge class users, pending unit B2b", catalogue.md:76) lists raw `.badge-nx` users still to convert; `badge-nx` appears in 33 files vs `<Badge` in 37. The "status as text not pill" rule is TUI-only; SPA still ships pills.

### 4.13 Empty, loading and error states

- FUNK: none in guide.txt (Voice only: "WRITE FAILED — ERR 507", "—" for null). Foundations States.stories.svelte (Loading :123-156, Empty :158-193, Error :195-233) [SESSION]: loading = "Skeleton — animate-pulse" and 16px spinner `animate-spin`; empty = circled lucide icon + title + hint + "View setup guide"; error = page banner (`status-danger-*` tokens, `role="alert"`) + inline field error.
- Conflicts: the Loading story demonstrates `animate-pulse` while [OPERATOR] frontend-developer.md:29 says "No pulsing, breathing or throbbing animation anywhere" and CONVENTIONS.md:97-99 "never oscillate opacity or scale, which is the pulse this codebase does not ship". Production code has 0 `animate-pulse`/skeleton uses. The Empty story draws a raw `<svg>` circle and button; the real components differ.
- Implementation: errors = `shared/LoadErrorBanner.svelte` (title, detail, hint, onRetry, backHref, docsHref; the most reused component, 34 importers per catalogue, 68 files mention it); empty = `shared/EmptyStateOnboarding.svelte` (headline, body, command, confirmation, actions; 13 files) and `shared/FilteredEmptyState.svelte` (icon, filtered?, empty/filtered text, onClearFilters; 14 files); connection state = `shell/ConnectionBanner` (uses `Loader2` spinner) and home `CapabilityBanner`; loading = lucide `Loader2` spin, `shared/StreamingIndicator` (orbit), `shared/PendingIndicator` story, `data-motion="wait wait-spin|wait-march"` in ui/motion.css. No Skeleton component.
- Base layer: `status-*` token triples + `role="alert"` (99 files, 148 hits) + `role="status"` (60 files, 80 hits) written inline.
- Sprawl: `role="alert"` is hand-written in 99 files instead of via LoadErrorBanner. 22 files declare their own `@keyframes` (comms/CommsThreadList, CommsTranscript, routes agents/fleet/prompts/steering[id], StreamingIndicator, SteererFleet ...) against CONVENTIONS.md:95-96 "Do not write a `transition`, an `animation` or a `@keyframes` in a component"; 88 files write `transition:` in scoped CSS.

### 4.14 Graphics and icons

- Rule [SESSION]: CONVENTIONS.md:105-107 "Icons are `@lucide/svelte`, never Unicode glyphs... Import named icons individually." frontend-developer.md:18 "Lucide icons, never emoji or Unicode glyphs (an em-dash for a null value is the one exception)". [OPERATOR] standing orders list "Lucide icons only" (ui-designer.md:32). Voice forbids emoji (guide.txt:67).
- Counter-note: the guide's own samples use glyphs (▸ ↺ × − ■ ▾, guide.txt:88-92, 113, 117); the guide's rotating disclosure marker (guide.txt:258) is implemented by `shared/DisclosureMarker`.
- Implementation: lucide used in 196 non-story files; no Icon wrapper (components take `Component<{size, class, aria-hidden}>` props, e.g. `FilteredEmptyState`, `StatusMark`, `DestinationNav` NavItem). Raw `<svg>` in 11 files. Brand wordmark `FUNK 0x4A2F` Syne (guide.txt:53). No raw hex in svelte production files (0 hits; token-only rule holds).
- Graph graphics: `@xyflow/svelte` + `d3-force` for the embedding graph (`C/graph/*`) and fleet canvas (`lib/fleet/FleetCanvas`, `FleetCanvasNode`); outcome colours in `graph/outcomeColors.ts`.

### 4.15 Charts

- FUNK: none beyond Data/Readout (guide.txt:148-164). No chart style, axis or legend rule in the guide or Foundations.
- Implementation: no chart library in package.json (no d3 charts, echarts, etc.). Charts are hand-built: `C/live/Sparkline.svelte`, `live/ResourceGauges.svelte`, `live/ThroughputKpis.svelte`, `live/HealthStrip.svelte`, `ui/share-bar` (segmented proportion bar, tone `live|info|active|warn` from the six signals), `shared/InstrumentReadout.svelte` (label + value + `accentToken`), `shared/LegendFilter.svelte`, `detail/CostBreakdown`, `improvement/CorrectionTrend`. `.instrument` / `.instrument-tick` classes (app.css:1837-1846) give tabular numerals and a 2px accent tick.
- Base layer: the six `--signal-*` tokens and `.instrument*` helpers; `ui/share-bar` is the only chart-like primitive in `ui/`.
- Sprawl: each chart re-implements its own SVG/CSS (Sparkline, gauges, KPI cards, trend); "Readout" has `InstrumentReadout` (4 files) while `.page-strip__num`, `.overview-facts dd` and `ThroughputKpis` repeat the same label+number layout.

## 5. Elevation, motion and tokens summary (for the guide's "foundations" part)

- Elevation (Elevation.stories.svelte:17-42, elevation.css): flat / card (`--surface-card`, `--shadow-sm`) / raised (`--surface-2`, `--shadow-md`: hovered card, Popover, Tooltip) / overlay (`--surface-3`, `--shadow-lg`: Dialog, Sheet). Applied by `data-elevation`. A hovered collapsible card steps up (`data-elevation-raise`, elevation.css:21-25).
- Motion (guide.txt:200-206): "every animation is a state change · gated on prefers-reduced-motion globally"; durations 120 / 240 / 480ms (`snap`, `snap`, `io`). `ui/motion.css` is the only place for timing (CONVENTIONS.md:92-99, [SESSION]).
- Spacing (guide.txt:278-288): 4px grid steps 4,8,12,16,24,32,48,64; "controls 32px, large 40px · hairline 1px".
- Edge contract (guide.txt:211-224): `--edge-sm 7px / md 11px / lg 18px`; padding = `calc(var(--edge) + var(--space-1))`; `.edge` is the frame primitive; `.edge-4` four-corner variant; `.edge-<colour>` signal tints.

## 6. Sprawl summary (concrete, with paths)

1. Raw controls vs `ui/` (rule: frontend-development.md:18): 165 files raw `<button>` vs 94 using ui Button; 46 scoped `*-btn` classes (`se-btn`, `gf-btn`, `gf-radio-btn`, `ir-icon-btn`, `mini-btn`, `fk-btn`...); 17 raw `<table>`; 39 raw `<input>`, 14 `<select>`, 13 `<textarea>`.
2. Duplicate components for one job:
   - Overview/count strip: `C/shared/OverviewBand.svelte` and `.page-strip` in `FE/app.css:1737-1815`, same visual. Also MetricsStrip / PulseStrip (catalogue Strip family).
   - Panel: `.edge.mech-group` + `.band-hd` stack (global CSS) vs `C/detail/SectionCard.svelte` (own CSS) vs 3 Panel-family contenders (`projects/ProjectDetailPanel`, `ProjectSessionsPanel`, `graph/ProjectEmbeddingPanel`).
   - Status label: `shared/Badge` (20 variants) vs `shared/StatusPill` vs `ui/status-mark` vs `shell/StatusIndicators`, `SessionEndChip`, `WakeStateChip`, `TurnVerdictChips`, `prompts/ClassChip`, `skills/SkillStateBadge`, `message-view/Tag`, plus 237 scoped chip/pill/badge/tag classes and 33 files using raw `.badge-nx`.
   - Drawers: `ui/sheet` (HelpDrawer), `shell/RequestDrawer` (on ui/dialog), `projects/ProjectKnowledgePanel` `.pk-drawer` (raw).
   - Page header: `shared/PageIntro`, `detail/DetailHeader`, `settings/SettingsPage`.
   - Tabs: `ui/tabs` (13) vs hand-rolled in `detail/BodyViewer.svelte:105`, `filter/FilterWorkbench.svelte:702` and 6 `aria-selected` lookalikes.
   - Tooltip: `ui/tooltip` (5 direct) vs `shared/Tooltip` wrapper vs `title=` attribute (DestinationNav col-stub, `+layout.svelte:~247`).
3. One-off variants: Badge's 20-variant set; Button's magenta "steering" default fill (button.svelte:20 uses `--status-steering-*`) although the guide gives Button no colour; `.edge-<colour>` x6; SectionCard `accent` info|danger|teal (teal is not one of the six signals; guide.txt:25 "the wire never gets a seventh").
4. Outside ui/ but a primitive in role: `shared/Tooltip`, `shared/Badge`, `shared/PageIntro`, `shared/DisclosureMarker`, `shared/SearchField`, `shared/LoadErrorBanner`, `shared/*EmptyState*`, `detail/SectionCard`, `shared/InstrumentReadout`, `shared/StatusPill`. CONVENTIONS.md's "two tiers, no third" is not how the tree is organised. `ui/share-bar` and `ui/status-mark` are the newest additions and sit in `ui/` correctly.
5. Rules not followed by code: 22 files write their own `@keyframes`, 88 write scoped `transition:` (CONVENTIONS.md:95-96); `.mini-btn` 10px text and 4px radius (Brand.stories.svelte:108 bans 10px literals); `routes/+layout.svelte:2-7` imports Inter and Geist Mono as well as the guide's JetBrains Mono and Syne; hand-rolled dialogs (PageTour, ProjectKnowledgePanel); a hand-rolled menu (TimelineCommandBar); 9 files use `line-clamp|truncate|text-ellipsis` against the "never clip" order.
6. Docs that disagree:
   - Faces: guide.txt:53 restricts Syne to wordmark/hero marks; Typography story and the code use it for section titles, KPIs, button and field labels.
   - Tabs: Brand.stories.svelte:108 "Underline dominant + text only (no fill)" vs `ui/tabs/tabs-trigger.svelte:19` (fill + text + cut border).
   - Loading: States story `animate-pulse` vs "no pulsing" orders.
   - Cards: States/Borders/Typography stories use rounded `.card-surface`, while the guide and app use clipped `.edge`/augmented frames.
   - Collapse: operator "no caret" (frontend-developer.md:26) vs guide's rotating ▸ marker (guide.txt:258).
   - `components.md` maps FUNK "StatusIndicator" to `shared/StatusPill` and "Panel" to `detail/SectionCard`; the section-stack bands (guide's real "Panel") map to no component.
   - `components.md` has duplicate section headings (Feedback x3, Data x2, Layout x2); it is generated with a flat table, no grouping.
7. Foundations galleries themselves are the main raw-HTML users (`States`, `Borders`, `Brand`, `Typography` stories use raw `<button>`, `<table>`, `<input>`, Tailwind utilities, inline `style=`), exempt by rule (CONVENTIONS.md:115; frontend-development.md:33-34), and use `fk-*` scoped classes (`fk-btn`, `fk-plate`, `fk-rule`) that exist only in the galleries.

## 7. Open points to settle when writing the guide

- Which of the two panel patterns is the FUNK "Panel" (band stack or SectionCard).
- Whether "no caret" in the operator order means "no separate Show/Hide button" (guide keeps the rotating marker).
- Whether Tabs active state follows Brand.stories.svelte:108 or the shipped fill.
- Whether Button's magenta default is a FUNK decision or an implementation choice (the guide gives Button labels but no fill rule).
- Missing in FUNK entirely: top bar, navigation, page header, headings spec, links, cards, menus, toasts, table styling, empty/loading/error states, charts. Only the six-signal colour rule and the edge/section-stack contracts are firmly written.
