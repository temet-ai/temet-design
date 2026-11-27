# temet-work mockup: Palantir Blueprint

Build: `npx vite build --base ./` -> `dist/index.html` (opens from file://; the `classic-script` plugin in `vite.config.ts` swaps the module script for a deferred classic one, IIFE bundle, no code splitting). No Tailwind: page layout is plain CSS in `src/index.css` (Blueprint is not a Tailwind system, and Tailwind's preflight would fight Blueprint's reset). Blueprint is applied with the `bp6-dark` class on `html`, `body` and the app root.

## Fights

`src/index.css` is split into labelled blocks. Block A uses only Blueprint's own `--bp-*` variables. Block C is overrides of Blueprint's CSS: selectors into `bp6-*` classes. Block B is hand-written.

### Solved with Blueprint's own variables (8 fixes, about 45 variables, no selector into Blueprint)

1. Magenta accent: `--bp-intent-primary-rest/hover/active/disabled/foreground`. Button, ProgressBar, SegmentedControl and the selected Tree row follow it with no other change.
2. Accent leaks: Blueprint components that read the palette, not the intent (focus ring, tab underline, links), only turned magenta after `--bp-palette-blue-1..6` were remapped to a magenta ramp. So the accent needs two layers of variables, not one.
3. Accent as text on dark (`#F77CB3`): `--bp-typography-color-primary-rest/hover/active`. Blueprint redefines these inside `.bp6-dark`, so they have to be set after its CSS.
4. Green success -> blue: Blueprint's success intent reads `--bp-palette-green-*`; I remapped `green-1..6` to its blue values. The `success` intent now means blue everywhere (Tag, text colour, layer tint).
5. Red danger -> orange: `--bp-palette-red-1..6` remapped to orange, plus `--bp-typography-color-danger-*` and `--bp-intent-danger-foreground`. Warning and danger are now the same orange. Failed, Blocked and Open are told apart from waiting only by icon and word.
6. Plum surfaces instead of blue-grey: `--bp-palette-black` and `dark-gray-1..5`. The dark surface variables (`--bp-surface-background-color-default-*`) are hard-coded hex in Blueprint's first `.bp6-dark` block, so they needed explicit values too.
7. Small corners: `--bp-surface-border-radius` 4px -> 2px. No pills was free: `Tag` is not round unless `round` is set.
8. Tint colours of the intent layers (`--bp-surface-layer-color-*`) matched to the new palette.

### Needed overrides of Blueprint's CSS (6 overrides)

1. Tree caret (banned chevron). `TreeNode` hard-codes `<ChevronRightIcon className="bp6-tree-node-caret">` with no prop to change it. Fix: `.nav-tree .bp6-tree-node-caret { display: none }`, a plus/minus icon passed through the node's own `icon` prop, and my own `onNodeClick` handler that toggles the area (clicking the row, not the caret). This works but the whole label row is the toggle, and the hidden caret is still in the DOM with its "Expand group" title. `Collapse` has no caret of its own (the chevron comes from whatever button you write); `Section collapsible` and `MenuItem` submenus do use a chevron, so I avoided them.
2. Card inside the cut-corner frame: `box-shadow: none !important` (Card and Section draw their border as a box-shadow, which the clip-path would cut off without following the diagonal).
3. Outlined warning Button: in the dark theme its text and border stay white, so the attention colour (orange) never reached the Overturn buttons. Fixed with a `.bp6-button.bp6-outlined.bp6-intent-warning` rule. No variable controls this.
4. Selected table row: HTMLTable has no selected-row style, so `tr.sel` is mine.
5. Section header title size and min-height (default title is larger than my 13 px table text; headings must not be smaller or louder than what is under them).
6. Small layout adjustments to Blueprint classes: ProgressBar height, tree row height and indent, table cell padding and font size, `bp6-tag` no-wrap and no-shrink, tab panel margin.

### Could not be done with Blueprint

- Cut corners at top left and bottom right: no support. `.cut` wrapper (padding 1px, border colour as background, `clip-path` polygon, the child clipped with a 7.41 px cut so the diagonal border is 1 px wide) is hand-written and wraps Blueprint's Section and Card.
- "Needs you" without a tinted fill: Callout is tinted by design, so I did not use it. The panel is a Card with an orange cut-corner border and an orange title; rows are hand-laid-out. The cost tags (`high to undo`) inside it are minimal Tags with intent `warning`, which carry a faint orange tint on the tag itself (small, behind the label only). If that counts as the banned tint, those tags need an override.
- Red/green: done only by remapping success and danger; Blueprint still ships the `intent` names, so a future developer writing `intent="danger"` gets orange, not red.

## What came for free and looked good

Tree (selected row, count tag on the right, indent, row hover), Tabs (underline follows the accent), SegmentedControl, ProgressBar, HTMLTable (compact, interactive hover), Section with title, subtitle and right element, Tag with icon, Button sizes, the icon set (outlined 16 px icons, named imports so only used ones are bundled), dark theme density.

## Hand-written (no Blueprint component)

Cut-corner frame; Needs you rows; the sidebar agent rows (role, runtime · model · machine, status); Overturn footer rows; decision and plan blocks (definition lists); review points; milestone grouping logic. Tooltip is used only on the count tags.

## Behaviour and open items

- Works: tabs switch (Decisions is the default and Review rounds sit below the tabs; on the Review tab the lower panel is hidden to avoid showing it twice), area labels open and close, issue rows select (the right column is static radar#44 data because data.ts has only one issue), group by Milestone/Stage/Group.
- Other repositories in the tree do nothing when clicked: data.ts has no data for them.
- At 1440 x 900 the left column scrolls inside (the last Codex limit is below the fold).
- `look` at 1214/1440 reports one `fix` finding, `narrow-on-wide` on the middle column (content 716 px of 1440). That is the three-column layout, not an empty column; 1755 has no findings; no `block` findings.
- Selected-row highlight is a magenta wash with an inset top and bottom line (not a left border).

## Components temet-work would want later that Blueprint has

`Omnibar` and `Select`/`Suggest` (`@blueprintjs/select`) for a command palette and project search; `HotkeysProvider`/`useHotkeys` with a built-in hotkeys help dialog; `ContextMenu` for right-click on issues and agents; `PanelStack` (`PanelStack2`) for drilling into an issue; `@blueprintjs/table` (`Table2`) with virtualised rows for long issue lists; also `OverflowList`, `Toaster`, `Drawer`, `Dialog`, `Popover`, `ResizeSensor`, `EditableText`, `TagInput`. I did not check which of these HeroUI, Untitled UI and React Aria have.

## Versions

- @blueprintjs/core@6.23.3
- @blueprintjs/icons@6.17.0
- @tailwindcss/vite@4.3.5 (installed, unused)
- @types/react-dom@19.3.0
- @types/react@19.3.3
- @vitejs/plugin-react@6.3.0
- react-dom@19.3.1
- react@19.3.1
- typescript@7.0.2
- vite@8.4.0
