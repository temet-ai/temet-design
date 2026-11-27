# temet-work radar screen: HeroUI v3

Built with real HeroUI components: Accordion, ListBox, Card, Chip, Meter, Table, Tabs, ToggleButtonGroup,
ToggleButton, Button, Tooltip. Open `dist/index.html` (works from `file://`). Look result: no `block`
findings at 1214, 1440, 1755. Two `fix` notes remain: "narrow-on-wide" on the middle column at 1214 and
1440 (the column is the flexible one, 482 and 708 px wide; its content does fill it).

## Fights

Fights are places where HeroUI's default broke one of Dawid's rules. Grouped by how much it took.

**Solved by the theme alone (CSS variables, no component touched): 5**
1. Accent colour. `--accent: #D41B6F`, `--accent-foreground`, plus `--accent-soft-foreground`,
   `--focus` and `--link` set to `#F77CB3` for text and focus ring. HeroUI has no single "accent on
   dark" slot: the fill and the text colour are separate variables, so three extra were set.
2. Pills. Everything is built from `--radius` with big multipliers (button `radius*3`, tabs `*3`, chip
   `*2`, card `*3`, table `*2.5`). One value, `--radius: 0.1rem`, makes buttons ~5 px and chips ~3 px.
   The Card, Table, Tabs and Chip corners all follow. This only works because every component reads it.
3. Grey surfaces. Default dark is near-neutral grey. Replaced 11 surface, border and text variables
   (`--background`, `--surface`, `--surface-secondary`, `--surface-tertiary`, `--overlay`, `--default`,
   `--segment`, `--field-background`, `--border`, `--separator`, `--muted`) with a plum tint, hue 350.
   That is 11 variables, not one: there is no "tint the greys" control.
4. Red against green. Status colours are `success` (green), `danger` (red), `warning` (amber).
   Remapped `--success` to blue, `--warning` to yellow, `--danger` to orange, and their `-soft-foreground`
   variants (7 variables). The names now lie (`color="success"` is blue); components stay usable.
5. Dark only. `class="dark" data-theme="dark"` on `<html>`; nothing else needed.

**Needed a className or CSS override on a component: 7 (items 6 to 12)**
6. Chevrons. `Accordion.Indicator` ships a rotating chevron and rotates its child 180 deg when open. Passed
   Plus / Minus (from `@gravity-ui/icons`) as children and `!rotate-0` to cancel the rotation, driven by
   my own `expandedKeys` state so the icon matches. A prop to swap the icon would remove this.
7. Cut corners. HeroUI has no cut-corner or clip option and its cards have no border in dark mode. Wrote a
   `.cut` class (clip-path polygon plus two diagonal gradients as `::before`/`::after` for the border on
   the cut) and put it on every Card. Needed `box-shadow: none` and `border` set to beat `.card`. About
   20 lines of CSS I own.
8. Selected nav item. ListBox selection draws a filled row and a check. Added an outline via
   `.nav-item[data-selected]` so the selected item reads without the check (`ListBox.ItemIndicator` left
   out, which is a prop-level choice, not a fight).
9. Selected table row. Default selection tint is neutral; added `.issue-table ... [data-selected]` rule
   (CSS override of `.table__cell`) to use `--accent-soft`.
10. Tab width. Four equal-width tabs wrapped "Pull request" at 440 px. Added `whitespace-nowrap px-2` to
    each `Tabs.Tab`.
11. Stage chips wrapped to two lines in the table. Added `whitespace-nowrap`.
12. Card.Title weight. It rendered at three weights depending on the host, which `look` flagged. Pinned
    `.card__title` weight and size in plain CSS.

**Table layout: 1**
13. Table column widths. HeroUI Table ignores widths on `Table.Column` unless a class is given and does not
    truncate; needed `w-*` on the headers, `w-full` on Title, and `max-w-0 truncate` on the Title cell.

**Build, not design: 1**
14. `vite build` emits `<script type="module" crossorigin>`, which Chrome blocks on `file://`. Wrote a
    10-line Vite plugin and set the output to `iife`. Not HeroUI's fault but needed for the brief.

Count: 14. Theme variables only: 5 (about 25 variables). Component class or CSS overrides: 7 (items 6 to 12). Table layout classes: 1. Build workaround: 1. Could not be done: none; every rule is met.

Overrides of HeroUI's own CSS (not just variables): `.card__title`, `.cut` on `.card`,
`.table__row[data-selected] .table__cell`, `.accordion__indicator` rotation (via `!rotate-0`).

## Rules where HeroUI needed nothing

- No coloured left border, no pills on Tabs after the radius change, no chevrons except the Accordion one.
- Status uses `Chip variant="tertiary"` with an icon and a word; colour comes from the remapped variables.
- Meter, Tabs (secondary variant is an underline, which suits the rule), Tooltip, Table keyboard
  selection and focus ring all worked unchanged.

## What came for free and looked good

- Table with single selection, row hover and keyboard navigation.
- Tabs secondary variant: underline in accent, no pill.
- Meter with label and value output; ToggleButtonGroup for the grouping control.
- Accordion open/close and ListBox selection with correct roles and focus ring in `#F77CB3`.
- Tooltips on the count and cost chips.

## Hand-written (no HeroUI component)

- The "Needs you" rows: a CSS grid of key, text, cost chip and Button inside a Card. HeroUI has no list of
  rows with actions; the Table did not fit (no room for a two-line cell and a button without overriding its row).
- Section headings (`h2` with a count).
- The cut-corner border (item 7) and the page layout (three flex columns).
- Icons come from `@gravity-ui/icons` (HeroUI's own docs use it); HeroUI itself ships only about 15 icons.

## Versions

react 19.3.1, @heroui/react 3.2.8, @heroui/styles 3.2.8, @gravity-ui/icons (latest, 2.x), tailwindcss 4.3.5,
@tailwindcss/vite 4.3.5, vite 8.4.0, typescript 7.0.2, node 26.13.1.
