# React Aria Components Tailwind starter: temet-work mockup

Source: `starters/tailwind` of adobe/react-spectrum (Apache-2.0), components copied into `src/ui/`.
Dist: `dist/index.html` (opens from file://). Theme and overrides: `src/index.css`.

## Fights (15)

The starter has no accent or theme variable at all. Its brand colour is `blue-*` written into each
component, and its dark mode follows the OS. "Theme" below means one block in `src/index.css`.

Fixed in the theme (4):
1. Brand colour is hard-coded `blue-*` in about 15 components (Button, Link, Table, Tag, focus ring,
   nav). No accent token exists. Fix: remap `--color-blue-100..900` to the magenta ramp in `@theme`.
   It works, but a magenta called "blue" is a trap for the next reader.
2. Dark mode is `prefers-color-scheme`, so a light OS gets light. Fix: `@custom-variant dark` tied to
   `.dark` on `<html>`, plus `color-scheme: dark`.
3. Surfaces are pure `neutral-*` grey. Fix: remap the neutral ramp to a plum-tinted dark ramp.
4. Radii are `rounded-lg` (8 px) on buttons, tables, tooltips. Fix: set `--radius-xs..xl` to 2 to 4 px.

Needed edits to the copied source (9):
5. `rounded-full` is a fixed Tailwind utility, so the theme cannot change it. It was in Tabs (tab and
   indicator), TagGroup (tag, remove button) and Meter (track and fill). Replaced with `rounded-xs`
   in 3 files.
6. Tabs ignore the brand colour: the selected pill is white with `mix-blend-difference`. Rewrote the
   indicator as a plain `bg-blue-600` block behind the label (`isolate`, `-z-10`).
7. Chevrons for expand and collapse in Disclosure, NavigationTree (and Table, Tree, unused here).
   Swapped for Plus/Minus icons in Disclosure and NavigationTree.
8. NavigationTree marks the selected row with a coloured left-edge bar (the banned left border) and
   a hover bar. Removed the indicator element; a selected row now gets a `bg-blue-600` fill.
9. NavigationTree has its own border, `w-56`, `max-h-72` and padding. Removed so it sits in the sidebar.
10. Meter colours the bar green, orange, red by percentage and its text red: red against green
    carries the meaning. Recoloured to accent, orange, light orange, with the starter's alert icon
    and the value as a word. The track was a fixed `w-64`, now `w-full`.
11. TagGroup colour set is green, yellow, blue, gray. Replaced green and yellow with one orange.
12. Table: fixed `max-h-[320px]`, `truncate` forced on every cell, and a selection checkbox column
    by default. Removed the max height, made the cell class overridable, set `selectionBehavior="replace"`.
13. Disclosure heading is `text-lg` while its content is `text-sm` (look flagged heading
    hierarchy). Changed to `text-sm`; panel padding `px-4 py-2` to `py-1`.

Could not be done with the starter (2):
14. Cut corners: the starter has no card or panel, and `clip-path` cuts off a CSS border. Hand-wrote
    `.cut` (an outer clipped shape in the border colour, an inner one inset by the border width).
    The tables and tabs still have plain small-radius corners.
15. "Needs you" without a tinted fill: no component for it, so a hand-written `.cut` panel with an
    orange border, orange heading with an alert icon, and the starter's primary Button.

Not a fight but note: selected ToggleButton is an inverted light-grey fill, not the accent.

## Came for free and looked good
- Focus rings follow the remapped accent (`#F77CB3` on dark).
- Table (single selection, keyboard, sticky header), Tabs keyboard and ARIA, Disclosure animation,
  Meter semantics, ToggleButtonGroup, Tooltip.
- Status badges as icon + word + colour using Tag.
- The plum neutral ramp reads as dark but not grey.

## Hand-written (no starter component)
- Cut-corner panel (cards, groups, decisions, review rounds, needs-you).
- Read-only badge: TagGroup + Tag with an icon (no Badge component).
- Count box on repository rows (a bordered span).
- Page layout, three columns, section headings, definition list for the pull request.
- Tooltip on limits is used; no starter component exists for the sidebar as a whole.

## Versions
react 19.3.1, react-aria-components 1.22.1, tailwindcss 4.3.5, tailwind-variants 4.1.0 (starter pins 0.3),
tailwind-merge 3.7.1, tailwindcss-react-aria-components 2.2.0, lucide-react 1.82.0, vite 8.4.0
(Vite builds a classic deferred IIFE script via a small plugin in `vite.config.ts`, because module
scripts do not load from file://).
