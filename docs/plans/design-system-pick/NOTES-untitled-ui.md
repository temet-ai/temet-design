# Untitled UI React: temet-work radar screen

Components were copied from a clone of github.com/untitleduico/react (the free, MIT set) into `src/components`, as Untitled UI intends. The `untitledui init` CLI was not used because it is interactive. Only free components are used; nothing I wanted was Pro-only (no free equivalent was missing: the group-by control uses Tabs `button-border`, the area label is hand-written, see below).

## Fights (11 places the defaults broke a rule)

By how they were fixed: 4 theme tokens, 3 call-site props, 1 className override, 2 edits to copied source, 1 could not use the component.

1. **Brand colour is violet** (`--color-brand-*`). Theme token: replaced the 11-step scale in `styles/theme.css` with a magenta scale; 600 = `#D41B6F`, 400 = `#F77CB3`. Easy, but you must write the whole scale by hand.
2. **In dark mode brand text and icons turn neutral, not brand.** `.dark-mode` maps `text-brand-*`, `fg-brand-*_alt` to neutral-300/400, and the focus ring to brand-500. Theme token: re-pointed 8 semantic tokens to brand-300/400 so `#F77CB3` is the accent text and ring. Needed knowing the semantic token names; the dark block is ~250 lines.
3. **Dark surfaces are pure Tailwind grey** (`neutral-*`). Theme token: overrode the neutral scale with a plum-tinted one, so every surface follows. One block.
4. **Radii are 8 to 16 px** (`rounded-lg/xl`, `rounded-[10px]` in tabs). Theme token: lowered `--radius-md..3xl` to 3-6 px. This fixes buttons, table cards, tooltips, progress. The hard-coded `rounded-[10px]`/`rounded-xl` in the `button-border` tab list is not a token and stays at 10-12 px (the Milestone/Stage/Group control).
5. **Badges default to pills.** `Badge` and `BadgeWithIcon` default `type="pill-color"`. Prop: pass `type="color"` at every call (wrapped once in `ui/status.tsx`). But three components embed pills themselves and ignore any prop: the nav item counter (`NavItemBase` renders `type="pill-color"` for string badges; worked around by passing my own badge element), `Tab`'s `badge` (hard-coded `pill-color`; avoided by not using tab badges) and `TableCard.Header` badge (hard-coded `modern`; passed my own element). Avatars and progress remain `rounded-full` in source; unused.
6. **Collapsible nav has a chevron.** `NavItemBase type="collapsible"` renders `ChevronDown` in source, and it sits inside a `<details>` that `NavList` drives. Could not use it: the area label is hand-written (button + Plus/Minus icon, `aria-expanded`).
7. **Table row selection draws a checkbox.** Single selection defaults to `selectionBehavior="toggle"`, which shows the checkbox column. Prop: `selectionBehavior="replace"`.
8. **Table card has `rounded-xl`, ring and shadow, which a clip-path would cut off.** className override on `TableCard.Root` (`rounded-none shadow-none ring-0`) inside my own cut-corner wrapper.
9. **Column headings are `text-xs`, smaller than the cells (`text-sm`).** Edited copied source in `table.tsx` (`TableHead` label, `text-xs` to `text-sm`); not overridable by prop.
10. **Table cell padding (`px-5`) is too wide for the compact Needs you rows.** className overrides with `!` (`px-3!`) on every head and cell, because `Table.Row` and `Table.Cell` take size but not padding.
11. **Table pulls in a large dependency chain.** Table needs Dropdown, Checkbox, Avatar, Tooltip, and Dropdown needs Radio, Toggle, Input, Form. That is 8 component folders copied for one table, and several of their files do not compile without more packages (`react-hook-form`, `input-otp`). They are tree-shaken out, so the screen builds, but I left the files in `src/components`. Edit-the-copy fix possible, not done.

Also not fought but worth knowing:
- **No cut corners in the system.** Hand-written `Cut` (two nested `clip-path` polygons so the border follows the cut). Every panel and card goes through it; the system's own `ring-1` borders cannot be used with a clip-path.
- **Status colours.** Badge colours are a fixed list of named hues; I used `blue`, `orange`, `brand` and `gray` and never `success`/`error`. The default for pass/fail in the system is green/red, so any component with a built-in status (e.g. `Button color="primary-destructive"`) is off limits. I did not need it.
- **Tabs: `underline` selected indicator is neutral in dark mode** (`border-fg-brand-primary_alt`, which dark mode maps to neutral), so the tab accent is white, not magenta. Left as is.
- **The tooltip is dark** and the same colour as the surface; readable, not themed.
- Tabs allow one panel, so Decisions is the default tab and Review rounds sit below it. When the Review tab is chosen the rounds show in the panel instead of below it, so they never appear twice.

## Came for free and looked good

- The dark mode itself: `class="dark-mode"` on `<html>`, every semantic token (text, border, fg, bg) is swapped.
- Table with selectable rows, sticky-style header, hover and keyboard focus (React Aria).
- Tabs (keyboard handling, `underline` type), Button (primary magenta with its skeuomorphic inner border looked right once the brand scale changed), Tooltip, ProgressBar with a right-hand percent.
- Nav item layout (icon, label, counter, selected state).
- BadgeWithIcon with `type="color"`: small rectangular badges with icon and word.

## Hand-written (no component in the free set)

- `src/ui/cut.tsx`: cut-corner container.
- `src/ui/status.tsx`: maps status, stage and undo cost to icon + word + colour (a thin wrapper over `BadgeWithIcon`).
- Area label button (open/close).
- Agent group cards, machine slots and limits lists (composed from ProgressBar, Tooltip, StatusBadge).
- Plan checks, pull request facts, review rounds and decision cards (plain markup in `Cut`; the free set has no description list or card component).

## Versions

react 19.3.1, react-aria-components 1.22.1, tailwindcss 4.3.5, @tailwindcss/vite 4.3.5, @untitledui/icons 0.0.23, vite 8.4.0, tailwind-merge, tailwindcss-react-aria-components 2.2.0. Components copied from untitleduico/react `main` (shallow clone, package version 0.0.0).

Build note: `vite.config.ts` has a small plugin that turns `type="module" crossorigin` into `defer` in `index.html` so it opens from `file://` (Chrome blocks module scripts there).

`look` reports `narrow-on-wide` on the middle column at 1214/1440; that is the three-column layout, not dead space.
