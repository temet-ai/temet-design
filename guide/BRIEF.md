# Writing pages for the design system guide

## What this is

The guide is Dawid's personal design system for desktop apps and sites, designed at 1440 px, dark theme. Its format
follows Material 3 (m3.material.io) and Apple's Human Interface Guidelines. Each topic has its own page: a short lede,
the item drawn large, then sections such as usage, anatomy with numbered parts, variants, states, best practices,
do and don't pairs, specs and accessibility. In Dawid's words, it is "a comprehensive and easy guide that we can use".

It is one HTML file built by `python3 -I build.py` from page modules. Read these before writing anything:
- `kit.py`: the helpers. Every page is one `page(...)` call made of `sec(...)` sections.
- `ia.py`: the page list. Use its ids, sections, groups and titles exactly.
- `pages_foundations.py` (Colour), `pages_components.py` (Button) and `pages_start.py`: the finished examples.
  Match their structure, tone and density.
- `tokens-components.css`: every token and every existing component class (`c-btn`, `c-input`, `c-check`, `c-radio`,
  `c-switch`, `c-tabs`, `c-status`, `c-card`, `c-nav`, `c-menu`, `c-mi`, `c-tip`, `c-pop`, `c-dialog`, `c-msg`,
  `c-toast`, `c-banner`, `c-errsum`, `c-panel`, `c-sec`, `c-table`, `c-top`, `c-navbar`, `c-rail`...).
- `site.css`: the guide's own layout classes (`stage`, `dd`, `anat`, `vars`, `specs`, `tbl`...).
- `sprite.html`: the icon ids, used as `icon("name")`.
- `design-language/first-review.md`: findings from the visual review of the first draft. Its "Writers" section
  applies to every page.
- `reference/`: notes on Apple's Human Interface Guidelines and Material 3, read in full. Before writing or
  refining a page, read its notes:
  - foundations and building blocks: the pages on the same topic in `reference/apple-foundations/` and
    `reference/material-foundations/`;
  - components: `reference/components/<id>.md`;
  - patterns and templates: `reference/patterns/<id>.md`;
  - every page, for its topic: `reference/apple-desktop/` and `reference/desktop-guides/`, the older desktop guides.
    Where they differ from the notes above, the current Apple notes win.

  Take what their "For this system" sections recommend, so each page is as complete as its counterparts there:
  usage, anatomy, behaviour, best practices, do and don't, measurements, accessibility. The guide's own text never
  names either source.

The system's choices are already made. Use them; don't invent new ones:
- Hueless greys, a magenta accent, and status colours that always come with an icon and a word.
- Cut corners at top left and bottom right; nothing is rounded.
- Archivo for text, Big Shoulders Display for figures, IBM Plex Mono for code.
- A 4 px spacing scale; four elevation levels; one angular icon set.

## What Dawid has said about this guide (each is a hard rule)

- "it's not a history lesson. it's a set of rules and guides and styling for a system". Write no history, dates,
  attributions or quotes, and never say where a rule came from.
- "a design system guide that has a narration and exploration of another design is failing in its one job". Never
  mention another design system (Material, Apple, Carbon, FUNK...), even as a link or an example target.
- "the rules need to be concise and consistent". Each rule is stated once, on the page that owns it (see the table
  below). Other pages link to it with `link("page-id")` and do not restate it.
- "each item comes from a base item. they are built up and we are not going to create a sprawl. each part needs to be
  defined. what does a top bar look like... and how does it function". Every page says how its item looks, what it is
  made of (`built_from`, lower layers only; build.py refuses anything else) and how it behaves.
- Desktop only, 1440 px. Nothing about phones.

## Who owns which rule

When a rule below is relevant to your page, link to its owning page instead of restating it.

| Page | Owns |
|---|---|
| principles | the system's design principles |
| layout | the window and its four regions (top bar, nav bar, main area, side pane) and what each holds; the same regions on every screen; areas inside a region; build-up order (region, area, its border, its rows); Stack, Row, Grid, Split; only layout items set space; columns fill the width and end level; narrower windows show less; density (comfortable 40 px rows, compact 32 px) |
| navigation | sections, pages, views and items, one list of places per level; the current place marked once at each level; links go to places, buttons act; the path goes up and the browser's Back goes back (no Back button); an address for every page and view; a page comes back as it was left; what stays still when the page changes |
| opening-closing | what opens and closes sections, the side pane, menus, popovers and dialogs, where each appears and what the page does meanwhile; a click outside closes what holds no changed input, and a dialog with changed input asks first; focus on open and its return on close; one menu, popover or dialog at a time |
| colour | roles; the accent's five uses (primary action, current place, selection, focus ring, link line); status colours mean status only; chart order |
| typography | faces and their jobs; size tokens; weights; width axis (100 text, 112 headings); tabular figures |
| spacing | the scale (--s1..--s8); gaps inside and between groups and sections; page margins |
| shape | cut corners (where, sizes --cut-s/m/l); square where two frames meet; 1 px borders; nothing rounded |
| elevation | the four levels, their shadow tokens, which items sit on each level; the scrim |
| motion | durations and easing tokens; build-up and expand timing; waiting shows progress; what does not animate; reduced motion; stagger, tooltip delay and toast time tokens |
| icons | the set and how it is drawn; sizes (16 beside 13 px text and larger, 14 beside 12 px captions and in status labels, 20 in the top bar); 8 px icon-to-text gap; colour = text colour; an icon that acts has a label |
| writing | strings are labels, data or instructions; familiar action labels omit the item already identified by context; each label, caption and help line adds information; errors say what happened and what to do; empty states; numbers as numerals with units; dates and times; sentence case |
| accessibility | keyboard reach and order, visible focus, names for controls, colour never alone, screen-reader announcements |
| surface | background, border, cut, level and padding; variants surface, sunken, inverse; items get background, border and shadow only from a surface |
| text-styles | the named roles (figure, display, page title, section, subsection, body, reading, label, caption, code) and their tokens; heading order; line length (--measure) |
| divider | 1 px rule; strong under table headers; a container draws the lines between its members |
| interaction | the states and their looks (rest, hover, focus, pressed, selected, disabled); minimum target 28 px; whole visible shape clickable; nothing moves on a state change |
| button | button variants, sizes, loading; one primary per area; primary last |
| status-label | a status is an icon, a word and a colour; one icon per status |
| app-shell | the widths of the regions (top bar, nav bar, main area, side pane); what scrolls; region order = keyboard order; the skip link |
| popover-dialog | popover, dialog and alert dialog parts and placement; how a dialog with changed input asks before it closes |

## Every page

- A **lede**: one or two sentences saying what the item is and what it is for. No selling, no "This page...".
- A **hero**: the item drawn, real and working where it can be, on its stage. A **thumb**: a small drawing for the
  overview card, which is about 250×130 px.
- **Sections, in this order where they apply.**
  - Components and patterns: usage (with `usage()`), anatomy (with `anat()` and numbered parts), variants, sizes,
    states (only what differs from Interaction states), behaviour, best practices (`bp()`), do and don't (`dd()`,
    at least two pairs), specs (`specs()`, every measurement as a token with its value), accessibility (`bp()`).
  - Foundations and building blocks: topic sections, best practices, do and don't, tokens or specs.
  - Principles: a topic section for each principle, do and don't.
  - Templates: what the page is for, its regions drawn as a diagram, the variants it picks (density, text style,
    side pane on or off), best practices, do and don't. Templates name choices and link to the owning page; they
    restate no values.
- **Best practices**: a bold imperative lead sentence, then one or two sentences on why or how.
- **Do and don't**: each side is a real drawing built from the system's classes, with a one-sentence caption saying
  what is right or wrong in it. Use 'caution' for a pair where both are allowed but one is better.
- **Specs**: every height, width, padding, gap, corner, colour, type and duration, as token plus value. See
  "Specs and tok()" below.
- **Action labels use the context.** An item's menu uses Rename, Duplicate, Copy, Paste and Delete as appropriate.
  Do not repeat the item's name or type in each command. Under Sessions, use Start; beside "2 selected", use Archive.
  Add an object when it distinguishes operations or targets, such as Copy link and Copy path. Accessible names may
  identify the item when repeated controls need disambiguation; keep the visible label at the start.
- **Remove redundant copy.** Read each heading, label, subtitle, caption and help line with its neighbours. Each adds
  information needed for the task. Remove a subtitle that paraphrases its title, an instruction that repeats the
  button beside it, and a closing sentence that repeats the paragraph. Use plain instructions without slogans,
  rhetorical contrasts or narration. The Writing page owns these rules; other pages link to it.
- **Example text inside drawings** follows the writing rules. Errors say what happened and what to do ("Enter a number in dollars, for example 40."). Numbers are numerals with units ("4 agents", "+340 −85 lines"). Accessible names are specific
  ("More actions for temet-work"). Data comes from Dawid's world: mike sessions and fleets, the projects temet-work,
  temet-proxy, ask-kit, riski, herdr and gg, agents named planner, worker 1 and reviewer, checks named types, lint and
  tests.
- **Never draw**: pills or fully rounded shapes, a coloured left border as a highlight, chevrons for expand and
  collapse (clicking the header opens the item), decorative glyphs or dots, tracked all-caps labels, cyan, emoji as
  decoration, or text that explains the page to the reader.

## What the structure check looks for

- Every page: a lede and a hero. Every page but the overview: a thumb. Every page but the overview and Principles: `bp()`.
- Components and patterns: `usage()`, `anat()` whose `data-n` marks run 1 to the number of names, two or more
  `dd()`, `specs()`, and a section with id `access`.
- Foundations and building blocks: at least one topic section (one with no `bp()`, `dd()` or `specs()`), `dd()`, and a
  `specs()` table of the page's tokens.
- Principles: a lede, a hero, a topic section for each principle and `dd()`; no `bp()` and no `specs()`.
- Templates: sections with ids `purpose`, `regions` and `choices`, a region diagram (class `tpl`) and `dd()`.

## Specs and tok()

Never type a measurement, colour or duration into a specs table: the build reads it from the `:root` blocks.

- A row without a value shows the values of the tokens in its token cell:
  `specs([("Icon to label", "--s2")])` shows `8 px`.
- Several tokens in one cell: `("Height: small, default", "--size-control-sm, --size-control")` shows `28, 32 px`.
- A value with words: `("Corner", "--cut-s", f"{tok('--cut-s')} cut, top left and bottom right")`.
- A sum, with a space on each side of the operator:
  `("End padding", "--s2 + --size-icon-sm", tok("--s2 + --size-icon-sm"))`.
- `tok()` also works in any other page text: `p(f"Rows are {tok('--size-row')} high.")`.
- Weights, line heights and widths have tokens too; add a missing one to your `.extra.css` under `:root`, with a
  comment, and list it in your report.
- build.py stops on a token no `:root` block defines.
- Don't define your own function or variable named `tok`, `specs` or any other kit.py name: it replaces the helper in
  your module. Rename one that does.

## Trace

Each page has a trace of every practice in its reference notes: `trace/<area>/<id>.md`.

- Areas: `foundations`, `blocks`, `components`, `patterns`, `templates`. The overview's is `trace/templates/overview.md`, and Principles' is
  `trace/templates/principles.md` (Get started pages file their traces under templates).
- The design language's is `trace/design-language/tokens.md`.
- One table, with exactly these columns, one row per practice:

```
| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| One primary button per area | reference/components/button.md | yes | Best practices, first item |
| Capsule-shaped buttons | reference/components/button.md | no | Dawid's rule: cut corners |
```

- Source note: the path of one or more notes that exist under `reference/`. A component, pattern or template trace
  cites its own `reference/<area>/<id>.md` where that note exists.
- Followed: `yes`, with the place on the page in the last column; or `no`, with one of the reasons below, which may be
  followed by `;` and a detail. `no, Dawid's rule: cut corners` in the Followed column also works.
- Write `\|` for a pipe inside a cell.
- Where Apple and Material differ, Apple is followed: write one row for Apple's practice and cite both notes.

The only reasons for `no`:

- `outside the desktop-only scope`
- `dark theme only` (the system has one theme, dark: a practice for a light theme or for switching themes does not apply)
- `Dawid's rule: cut corners` (in place of rounded corners)
- `Dawid's rule: no pills or fully rounded shapes`
- `Dawid's rule: no coloured left border as a highlight`
- `Dawid's rule: no chevrons for expand and collapse`
- `Dawid's rule: no cyan`
- `Dawid's rule: status always icon plus word plus colour`
- `Dawid's rule: no tracked all-caps labels`
- `superseded by the current HIG; <note>`, naming the current note, such as `apple-foundations/materials.md`
- `Apple says otherwise; <note>`, naming the Apple note

## Mechanics

- Write only your own files (named in your task). Don't edit kit.py, build.py, router.js, ia.py, site.css,
  tokens-components.css, sprite.html or another writer's file. If you need a change there, put it in your report.
- New CSS goes in your own `<name>.extra.css`, using tokens only: no raw colour, px size or duration outside `:root`.
- No selector in a `.extra.css` names a `c-*` class. Style your own wrapper or `x-` class; for a change to a
  component, write the class and the change in your report.
- New behaviour goes in your own `<name>.extra.js`.
  Every movement is written once, in `motion.js` (`window.MOTION`: `section`, `grow`, `unfold`, `fold`, `show`, `hide`,
  `pane`, `edge`, `collapse`, `buildUp`, `arrive`, `change`, `swap`). A working component and a Motion demo call these;
  neither writes its own `animate()` for a movement the system defines. A new kind of movement goes into motion.js and
  onto the Motion page together.
  A motion specimen plays by itself: draw it with `demo(name, title, html)` in pages_foundations.py and register
  `DEMOS[name] = { run(demo, R) → length in ms, rest(demo) }` in foundations.extra.js. It plays when it scrolls into
  view, rests in its finished state, plays again, and keeps the height of its finished state so nothing below moves.
  Its head holds Pause and Real speed / Slow motion. Never make a reader press a button to see motion.
  `window.SETOPEN(sectionEl, open)` opens and closes a `.c-sec` section stack. Tabs (`.c-tabs` with `.c-tab`,
  `aria-controls` and `.c-tab-ind`) already work.
- `window.D("--d-small")` is a duration token in ms for a movement or a wait; under reduced motion movements are 0.
- `window.FADE("--d-small")` is the duration for a change of colour or opacity alone: `--d-state` under reduced motion.
- Drawings are pictures: give the controls in them `tabindex="-1"` (the constant `T` in pages_components.py), except
  where the drawing demonstrates working behaviour.
- `link("id")` writes a link to any page in ia.py, with that page's title as its text. Use `link("id", "text")` for
  other text. Pages not yet written exist as stubs, so links to them build.
- A date with a year is allowed only as example data, marked: `date_example("26 Nov 2026")`.
- Python strings hold HTML: watch the quotes, and keep apostrophes inside double-quoted strings.

## Checks before you report

Run from `design/guide/`.

1. `python3 -I build.py` passes. It prints how many pages are still unwritten; yours must not be among them.
2. `python3 -I checks/run.py <your ids>` passes, for example `python3 -I checks/run.py button link`. An area name
   (`components`) or your CSS file (`components.extra.css`) works too. `--all` lists every warning.
3. `look "file://$PWD/guide.html#<id>" --widths 1440 --out "$PWD/look-<you>"` for each of your pages (several URLs in
   one call). Fix every `block` finding.
4. Read every screenshot of your pages, top to bottom. Cut tall ones into slices with
   `magick x.png -crop x1700 +repage s-%d.png`. Check:
   - every drawing renders on its stage, with nothing clipped or overlapping;
   - the anatomy numbers sit next to their parts;
   - each do and don't pair shows the difference its caption names;
   - the page reads as part of the same system as Button and Colour.
5. `slop-lint guide.html` and fix the findings that fall in your own text.

What `checks/run.py` does with no ids:

- It checks structure, tokens, text and traces; its exit status is the verdict.
- A finding on a page is a warning until the page's trace file exists, then it fails.
- A finding in a `.extra.css` is a warning until every page of its area has a trace, then it fails.
- A finding in tokens-components.css is a warning until `trace/design-language/tokens.md` exists, then it fails.
- `--strict` fails on every warning; the finished guide passes `python3 -I checks/run.py --strict`.
- Text fails on another design system's name, a date with a year, Dawid's name or words, and credit phrases.

Report: the pages you wrote, any token or kit change you need, anything you could not draw, and what you checked.
