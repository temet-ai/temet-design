---
session_id:
  - 7fecb99c-6678-42f8-99d0-0ab3594b717a
  - 5e9c4247-70f3-4b75-b960-300403671dbd
---

# Design language: decisions for page writers

These notes are for the agents who write the guide's pages. They say what the design language in
`tokens-components.css` and `sprite.html` now holds, where each choice comes from in `reference/`, and what each page
must change to match. The guide's own text never names the sources; these notes do, so a writer can check a value.

Where Apple and Material differ, the design language follows Apple. Dawid's rules hold over both: cut corners at top
left and bottom right, status always icon plus word plus colour, no cyan, no pills, no coloured left border as a
highlight, no chevrons for expand and collapse, no tracked all-caps labels. The guide is drawn at 1440 px first ("1440
only first. then we iterate", 2026-11-26) and has one theme, dark (2026-11-27). An earlier session wrote "light theme"
into this list as his rule; he never asked for it, and he builds dark apps.

Read every value with `tok()`. Several pages type values by hand today (`#BF360C`, "5 px cut", "180 ms", "14 px"); each
of those is now wrong.

## Colour

The values were measured with WCAG contrast and with deuteranopia and protanopia simulation (Machado 2009 at full
severity, CIE76, the smaller of the two results), the same method as the review skill's `cvd.py`.

- **Greys have no hue, and a surface that sits higher is lighter.** Ground `#171717`, surface `#212121`, sunken
  `#111111`, rule `#363636`, rule strong `#767676` (3.5:1 on the surface, the non-text minimum for control edges),
  text faint `#949494` (5.3:1), text muted `#ADADAD` (7.1:1), text `#EDEDED` (13.7:1). The hueless grey was a
  session's choice, not Dawid's rule: he turned down a navy and lavender dark theme as looking "like any Ai generated
  site" and greys with a brown tint as "the shit brown colour" (taste file, Visual work), and on 2026-11-27 said "I dont
  like dark grey... dark themes sure, but not exclusive gray... i never said thats my preference". The ground is open
  to change. Source: color-roles-28, color-roles-32; accessibility-designing-color-contrast-07.
- **No tinted fill over the dark ground.** The selected fill (`--accent-subtle`, `#383838`) and every status fill
  (`--info-subtle` and the rest, `#2B2B2B`) are grey. The accent goes on a selected item's text and edge; a status
  colour goes on its icon, its word and a 1 px edge (`.c-msg`, `.c-errsum`, the banner's lower rule). This follows his
  rule that an attention colour goes on labels, borders and buttons, never as a tinted fill over a dark ground.
  A selected table row has the grey fill and a 1 px `--accent` line above and below it; in a region without focus it
  keeps only the `--selected-inactive` grey. The current nav and rail icon and a menu's check mark take
  `--accent-strong`, since `--accent` on the selected fill is 2.3:1.
- **Height shows as a lighter surface.** A shadow barely shows on the dark ground, so `--surface-raised` `#262626`
  and `--surface-overlay` `#2B2B2B` sit above `--surface`, and raised items and dialogs also take a `--rule-strong`
  edge. The steps stay small because success text must keep 4.5:1 on a dialog (4.5:1 on `#2B2B2B`; on `#333333` it
  would be 4.0:1).
- **The accent keeps its magenta hue in two steps.** `--accent` `#D41B6F` fills the primary button (white label
  5.0:1) and draws switches, radios and toggle edges (3.2:1 on the surface). `--accent-strong` `#F77CB3` is the accent
  as text and the focus ring (6.5:1 on the surface, 4.7:1 on the selected fill). `--accent-line` `#9E2E66` is a
  decorative edge only.
- **Success is the darkest status and danger the lightest; colour alone still cannot tell them apart for Dawid.**
  Success `#64A04F` (L* 60), warning `#E0A030` (L* 70), danger `#FFA39C` (L* 76), info `#5C9EE8` (L* 64); each is
  5.1:1 or more on the surface. Under simulation:

  | Pair | Light theme | Dark theme |
  |---|---|---|
  | danger, warning | 21 | 42 |
  | danger, success | 17 | 22 |
  | warning, success | 18 | 24 |
  | success, accent | 20 | 25 |
  | accent, info | 26 | 39 |
  | accent, neutral | 6 | 21 |
  | danger, neutral | not measured | 12 |
  | info, success; info, warning; info, danger | 66 or more | 53 or more |

  Danger against neutral is the closest pair. They never mean the same thing alone: both mark a status by icon and
  word. The icon and the word tell every status apart, and the colour only adds to them (color-07, color-08,
  color-33, accessibility-11, color-roles-18).
  In a selected row (`#383838`) success and info fall to 3.7:1 and 4.2:1, so a status word there takes
  `--success-strong` `#7DB866` (5.0:1) or `--info-strong` `#6AA8EE` (4.7:1). A success that light everywhere would sit
  beside danger in lightness for a red-green colour-blind reader (15 apart under simulation), so it is kept to the
  selected fill.
  Danger is the lightest status, which a deuteranope sees as the palest of the three. So danger carries more weight
  than colour: a 2 px edge on danger messages, the error summary, a field in error and a don't panel, against 1 px for
  the others.
- **The switch's off track is dark:** `--sunken` with a 1 px `--rule-strong` edge and a `--text-muted` thumb; on, the
  track is `--accent` and the thumb `--ink`. Under deuteranopia the accent and a mid grey are 9.7 apart, so on and off
  differ in lightness and edge as well as hue.
- **Success is a green, never teal.** The old `#00775A` read as teal, which Dawid has turned down.
- **Chart order** is built on lightness and the blue to orange axis: light blue `#86B8F2`, orange `#E08F1F`, mid blue
  `#3D78CC`, near white `#E6E6E6`, grey `#8C8C8C`, dark orange `#9C5A0E`. No pair is closer than 27 under either
  simulation (chart 1 against chart 3, and chart 2 against chart 6). The accent and the status colours are not in it.
  Series 6 is 3.0:1 on the surface and less on lighter greys, so it is used only with a direct label, for "the rest".
  Source: first-review.md, Colour; apple-foundations/charting-data.md; accessibility.md accessibility-12.
- **The link line is `--accent`** (3.6:1 on the ground), 1 px, 2 px on hover, where the text turns `--accent-strong`.
  `--accent-line` stays a decorative accent edge (a selected toggle's border uses `--accent`). Source: R3's link note,
  link-11 and link-45.
- **`--ink` is the one light surface**, `#E6E6E6`, with `--on-ink` `#171717` on it (14.3:1): tooltips, counts, the
  anatomy number marks and the mark. Text and icons on clear material over media take `--text`. White is never typed
  outside `:root`.
- **A filled button darkens when pressed:** `--layer-pressed-fill` is black at `--state-pressed`, since a light layer
  on the accent would lighten it.
- **More contrast:** under `prefers-contrast: more` the muted greys, the lines, the accent's text and line colours and
  the status colours lighten, and materials turn opaque. The accent fill stays, because a lighter fill would drop its
  white label under 4.5:1. Source: color-02, accessibility-08, accessibility-designing-color-contrast-10.
- Apple's colour roles map onto the existing tokens, with no token per role: label `--text`, secondary label
  `--text-muted`, placeholder and disabled `--text-faint`, separator `--rule`, control edge `--rule-strong`, window
  background `--ground`, control and text background `--surface`, under-page and inset `--sunken`, selected content
  `--accent-subtle`, control accent `--accent`, keyboard focus `--ring-color`, shadow the hueless `--depth-*`. Source:
  color-23, color-21, color-22. Apple's quaternary label is `--text-faint` too (dark-mode-14).
- `--danger-strong` `#FFC4BF` is danger text on the danger fill (9.3:1): the error summary heading and a link inside a
  danger message or banner (color-roles-06).
- Disabled has one look everywhere: content in `--disabled-text` (`--text` at 38%) on `--disabled-fill` (`--text` at
  12%), with a `--rule` edge where the item has one; disabled text is exempt from contrast and is never the only
  sign that an item is off (interaction-states-state-layers-11, interaction-states-applying-states-02).
- `--selected-inactive` `#2E2E2E` is a selection in a region that does not have focus (color-23, drag-and-drop-22).
- Shadows are deeper on the dark ground (`--depth-*` at 25 to 60% black); the lighter surface and its edge carry
  most of the lift. The scrim is black at 60%.
- Wide colour: no token needs a colour outside sRGB, so every token stays an sRGB hex, which a P3 screen shows unchanged;
  with no P3 colours or gradients, nothing merges or clips on sRGB (color-19, color-20).

## Materials

Materials are translucent, blurred surfaces for what floats over content. Source: apple-foundations/materials.md.

- Four thicknesses by opacity: `--material-ultrathin`, `--material-thin`, `--material-regular`, `--material-thick`, all
  a hueless grey a step above the surface (`#262626`) with `--material-blur`: a 20 px blur that also holds the colour beneath down (`saturate(.8)`), so an
  accent under a menu never shows through as a pink haze (materials-28). `--material-clear` is only for controls over
  images and video, with `--material-dim` behind it on bright images (materials-07, materials-12).
- By role: `--material-bar` (thin) for the top bar, `--material-sidebar` (regular) for the nav bar and rail,
  `--material-menu` (thick) for menus, popovers and toasts, which hold text (materials-14, materials-16, materials-17).
- Content never takes a material: cards, panels, fields and page backgrounds are solid (materials-04).
- A dialog is solid `--surface`; its scrim is the material: `--scrim` dimming plus `--scrim-blur` (materials-27). A
  translucent dialog over a dark scrim turned grey, so the translucency sits in the backdrop instead.
- Under `prefers-reduced-transparency`, `prefers-contrast: more`, or without `backdrop-filter`, every material is opaque
  `#262626`, the clear material turns to `--surface`, and the blur is off (materials-08).
- Classes: `.c-material` with `.ultrathin`, `.thin`, `.thick`, `.clear`; it is the surface page's to show.
- The role materials (`--material-bar`, `--material-sidebar`, `--material-menu`) all take the thick step (90%),
  so `--text` and `--text-muted` keep 4.5:1 on them over any content, white included: `--text-muted` is 5.3:1 over
  white. Status colours, the accent text and `--text-faint` hold 4.5:1 on them only over dark content (over white,
  `--text-faint` is 3.9:1 and success 3.8:1), which is what menus, popovers and toasts sit over in a dark app; over
  bright media, use `.c-material.clear`. The thinner steps stay in the scale for a material that holds no text, such as a
  full-window view over content (materials-15, -16, -21, -23, -28).
- Over dark media, use `.c-material.clear`: the clear fill over `--material-dim`, with `--text` text and icons
  (materials-12, color-37). Over a bright image the clear material holds icons only, since white text there would be
  about 2:1; text over a bright image takes `.c-material.thick` with the grey text tokens.
- Menus, popovers and toasts take a `--rule-strong` edge (3:1), so the floating edge reads against any content
  (elevation-applying-elevation-06).
- `.c-top.sticky` keeps the top bar over content that scrolls beneath it (layout-06, elevation-overview-09).
- `.c-top.scrolled` draws the scroll-edge fade under the top bar when content has scrolled beneath it (materials-10,
  layout-05). At rest the bar has only its 1 px rule.

## Type

The scale starts from Apple's macOS text styles, 1 pt to 1 px, in rem (apple-foundations/typography.md typography-01,
typography-26; material-foundations/typography-type-scale-tokens.md -34, -37).

| Role | Token | Size | Weight, emphasised | Leading |
|---|---|---|---|---|
| figure | `--type-figure`, `--type-figure-sm` | 40, 28 | `--weight-figure` 700 | `--leading-figure` 1 |
| display | `--type-display` | 32 | `--weight-title` 700 | `--leading-heading` 1.25 |
| page title | `--type-title` | 26 | 700 | 1.25 |
| section | `--type-section` | 22 | 700 | 1.25 |
| subsection | `--type-subsection` | 17 | `--weight-heading` 600 | 1.25 |
| reading | `--type-reading` | 16 | `--weight-text` 400, `--weight-text-em` 600 | `--leading-reading` 1.6 |
| body | `--type-body` | 13 | 400, 600 | `--leading-body` 1.25 |
| label | `--type-label` | 13 | `--weight-label` 500, `--weight-label-em` 600 | `--leading-label` 1.25 |
| caption | `--type-caption` | 12 | 400, 500 | `--leading-caption` 1.4 |
| code | `--face-code` at `--type-caption` | 12 | 400 | `--leading-caption` 1.4 |

- Body is 13 px, the macOS default; nothing is below 12. Headings use the width axis at `--wdth-heading` (112), text
  at `--wdth-text` (100). Tracking follows Apple's per-size table, checked by eye on Archivo: `--tracking-title`
  (+0.008em) at 26 and 32 px, `--tracking-heading` (-0.012em) at 22, `--tracking-subsection` (-0.02em) at 17,
  `--tracking-text` (0) for body and label, `--tracking-caption` (+0.01em) at 12 (typography-17, -26, -28).
- Interface text sits at `--leading-body` 1.25, as macOS sets 13 on 16; long reading opens to
  `--leading-reading` 1.6 (typography-26, typography-applying-type-19).
- Classes `.c-text-figure`, `-display`, `-title`, `-section`, `-subsection`, `-body`, `-reading`, `-label`, `-caption`,
  `-code` apply a role in one go; `.em` switches to the emphasised weight. The text-styles page shows them.
- `--leading-loose` (1.75) and `--leading-tight` (1.15), applied with `.loose` and `.tight` on a `.c-text-*` element;
  tight is for one or two lines only (typography-15).
- Taller scripts (Arabic, Persian, Urdu, Hindi, Thai, Vietnamese) get leading about 7% higher, and Arabic, Persian,
  Urdu and Hebrew run `--type-script-boost` (2 px) larger, through `[lang|=…]` rules (typography-type-scale-tokens-28,
  right-to-left-11).
- Tabs, top-bar links and section heads keep one weight in every state, so selecting one never reflows the text
  (typography-editorial-treatments-13). The current nav item still takes the emphasised weight: it fills its own row,
  so nothing beside it moves.
- `.c-brand` sets the product name at `--wdth-text`; the wide axis is for headings, not the top bar
  (typography-editorial-treatments-16).
- `font-synthesis: none` on the body, so bold is always the real weight (typography-19).
- The faces are unchanged. IBM Plex Mono stays the code face; first-review.md asked to consider it, and BRIEF.md fixes
  the three faces.

## Space, shape and lines

- Spacing keeps `--s1` to `--s8`. New: `--margin-page` 24 px, `--margin-reading` 64 px, `--gap-pane` 24 px,
  `--align-title` and `--align-content` (one alignment line, on `--margin-page`), `--pad-surface` 16 px and
  `--pad-dialog` 24 px (layout-breakpoints-expanded-08, layout-grids-spacing-grids-06, -11,
  spacing-applying-spacing-09).
- Layout items `.c-stack`, `.c-row`, `.c-grid` (`--cols`) and `.c-split` set the space between things with `--gap`;
  components set none (spacing-overview-17). `.c-split` is a main area and a `--size-pane` side pane that meet at one
  1 px line, with a `.c-handle` between them; `.c-split.apart` is two separate surfaces on the ground, `--gap-pane`
  apart; separate surfaces do not resize. A resizable side pane is held between `--size-pane-min` (280 px) and
  `--size-pane-max` (480 px): set `--pane-w` on the `.c-split` as the handle moves. `.c-grid.fill` fits as many
  columns as `--col-min` (240 px) allows. `.c-divider.vertical` is a 1 px rule between groups side by side.
- Compact density changes rows and section heads only; controls keep their height, since density comes from layout
  before components are scaled (layout-grids-spacing-density-04, the current note, over the 2009 desktop rows).
- Density: `.is-compact` on a region sets `--size-row` to `--size-row-compact` (32 px); comfortable is the default
  (layout-grids-spacing-density-10).
- `.c-handle` is a resizable pane's 1 px divider with an 8 px (`--size-handle`) hit zone, a resize cursor and the focus
  ring (layout-scaffold-panes-17).
- `.c-col-handle` in a table header cell is the column's resize edge, with the same 8 px hit zone (2009-user-input,
  2014-drag-keyboard-pointers in reference/apple-desktop/).
- `.c-img` crops an image or avatar to the cut frame; `.c-img.sm` to the small cut (shape-overview-principles-12).
- `--measure` is 60ch (layout-breakpoints-overview-15).
- **Cuts are on the 4 px scale:** `--cut-s` 4, `--cut-m` 8, `--cut-l` 12 (were 5, 9, 14). The checkbox now has the
  controls' cut (first-review.md, Tokens). A radio is cut at all four corners, an octagon, so it reads apart from a
  checkbox without a circle; Dawid is asked whether that fits his rule (operator note).
- `--line` 1 px and `--line-2` 2 px are the two line widths; `--ring` 3 px, `--ring-offset` 2 px, `--ring-color`
  `--accent-strong` make the focus ring (interaction-states-state-layers-12).
- Classes use logical properties (`margin-inline-start`, `text-align: start`), so they mirror under `dir="rtl"`;
  `.ic.dir` mirrors a direction icon (right-to-left.md; layout-bidirectionality-rtl.md). The cuts use physical corners, so
  they stay at top left and bottom right in right-to-left too; Dawid is asked whether that is what he wants (operator
  note). Numbers isolate (`.num`), and
  email, URL, phone and code read left to right (rtl-07). Pseudo-elements take the cut too (`*::before, *::after`),
  so a switch thumb is cut, never rounded.

## Elevation

Four levels: `--depth-flat`, `--depth-card`, `--depth-raised`, `--depth-overlay`; shadows are hueless
(material-foundations/elevation-*.md).

| Level | Items |
|---|---|
| flat | top bar, nav bar, rail, panel, buttons, tabs, table, fields |
| card | card at rest, switch thumb |
| raised | card on hover, menu, popover, tooltip, toast |
| overlay, while dragged | an item being dragged (`.is-dragging`) |
| overlay | dialog, over the scrim |

Menus and popovers sit on raised, Material's level 2 for menus (elevation-tokens-10): the overlay shadow is for the
dialog alone, and on a menu it spreads past the drawing stages as a grey smudge. Panels are flat, as docked panels are
(elevation-tokens-14).

## Motion

Material's standard curves, at Apple's brevity (material-foundations/motion-easing-and-duration-*.md;
apple-foundations/motion.md motion-05).

- Durations: `--d-state` 100 ms, `--d-small` 200 ms, `--d-panel` 250 ms, `--d-stage` 350 ms (was 180, 260, 360).
  New: `--d-tooltip-hide` 1500 ms, `--d-loop` 1200 ms for the loading bar.
- Curves: `--ease-state` standard, `--ease-out` standard decelerate `(0, 0, 0, 1)` for entering, `--ease-in` standard
  accelerate `(.3, 0, 1, 1)` for leaving for good, `--ease-effects` for colour and opacity, `--ease-spatial` for a
  small move (the tab indicator, the switch thumb), `--ease-linear` for continuous progress only.
- `--slide-distance` (`--s6`) with `--d-panel` is a forward or back slide inside the content area
  (motion-transitions-applying-transitions-17).
- Under reduced motion movement is instant: only colour and opacity change, over `--d-state`. Animations stop, blur
  turns off, and the loading bar and indeterminate progress become a still, full-length faint bar.
- Only transform and opacity animate. Progress jumps to its new value, and the tab indicator moves by transform
  (motion-09).

## States

States are Material's state layers: the content colour laid over the container (interaction-states-state-layers.md).

- Pressed is 16%, twice hover, where Material gives 10%: at 8% against 10% hover and pressed look the same, and Apple
  asks that a press never look dead (button-03). A filled primary darkens when pressed (`--layer-pressed-fill`,
  black at 16%), since a light layer would lighten the accent.
- `--state-hover` 8%, `--state-focus` 10%, `--state-pressed` 16%, `--state-dragged` 16%, `--state-disabled` 38% for
  content and `--state-disabled-fill` 12% for the container.
- `--layer-hover`, `--layer-pressed`, `--layer-focus`, `--layer-dragged` are the layers themselves; a class draws one
  with `background-image: linear-gradient(var(--layer-hover), var(--layer-hover))`, over any fill.
- Focus is always the ring, with the `--layer-focus` layer under it on buttons, tabs, nav items, top-bar links, menu
  items and section heads; a layer is never the only focus cue (color-26, interaction-states-state-layers-08).
- Hover layers appear at once, with no fade: hover happens constantly, and Apple keeps frequent changes instant
  (motion-06).
- Nothing moves or resizes on a state change. A clickable card's shadow steps up one level on hover and its border turns
  `--rule-strong`; a press lays the pressed layer over the whole card; the title link keeps the text colour, since the
  card, not the word, is what is hovered and pressed. `.c-card.is-hover`, `.is-pressed` and `.is-focus` draw those
  states in a specimen.
- Controls use the default arrow cursor; only links take the pointer hand (interaction-inputs-09). Selected text uses
  `--accent-subtle` (`::selection`).
- Drag and drop: a drag starts after `--drag-threshold` (3 px) with no hold. `.is-dragging` is 85% opaque with
  `--layer-dragged` on `--depth-overlay`, and its slot stays in place until the drop. `.is-drop-over` draws a 2 px
  dashed `--text` edge and the pressed layer on a target, `.is-drop-line` a 2 px `--text` insertion line (a drop
  target is not one of the accent's five jobs), and `.is-drop-no` the no-drop cursor. Hovering a
  target opens it after `--d-spring-load` (800 ms). `.c-count` is the count badge of a dragged group.
- Selection in a table is never the fill alone: a selectable row shows its checked `.c-check` in the `.w0` column, so a
  selected row reads apart from a hovered one without colour (handed to the data-table page).
- `.is-inactive` on a region without focus shows its selection and current item in `--selected-inactive` grey.
- `.c-reveal` hides an action until its row is hovered or holds focus; on a touch screen it always shows.
- `--fill-pressed` and `--sunken` stay as tokens; component classes no longer use them for hover and pressed.

## Icons

- Strokes are tokens: `--stroke-icon` 1.5 at 16 px, `--stroke-icon-sm` 1.7 at 14 px and `--stroke-icon-lg` 1.2 at 20 px
  draw the same 1.5 px line at each size; `--stroke-icon-heavy` 2 is the selected or emphasised stroke (`.ic.heavy`)
  (icons-applying-icons-13, sf-symbols notes).
- Icon sizes are in rem: 14, 16, 20 px at the default text size.
- New icons: `running` (status frame with a play mark), `minus`, `tri-right` (submenu mark), `tri-down` (menu button
  mark), `sidebar` (collapse the nav bar), `refresh`, and one per standard action (icons-13): `cut`, `copy`, `paste`,
  `delete`, `undo`, `redo`, `compose`, `duplicate`, `folder`, `attach`, `select`, `superscript`, `subscript`, `bold`,
  `italic`, `underline`, `align-left`, `align-center`, `justify`, `align-right`, `find`, `share`, `print`, `account`,
  `like`, `dislike`, `bring-front`, `send-back` (three squares), `bring-forward`, `send-backward` (two squares; the square that
  moves is filled, and a square behind shows only the L the front one leaves), `alarm`,
  `archive`, `calendar`; and
  `visible` and `hidden`, `bell` and `bell-off` (slashed variants), and `level` (stepped bars). Existing icons cover
  check (Done), close, more, plus, search, filter, edit (Rename) and user. `select` is a check in the octagon, Apple's
  circled check in the angular set; `ok` (the success status) is a check in the cut frame. The text-formatting icons
  draw Latin letters; a product in another script adds a variant per script, chosen by `:lang()` (sf-symbols-22). The two triangles are fixed marks and never
  rotate. The Icons board must list every icon in `sprite.html`, `play` included.
- Running is a status of its own: the `running` icon, its word and `--info`. Info keeps the `info` icon for a fact or
  an info message.
- `file` is a page cut at top left and bottom right, with no fold (icons-14). A file-type icon is `file` with a centre
  glyph half its size and a short word, never an extension in capitals.
- Shared parts: the status icons place one `i-frame` and the stop and clock icons one `i-octagon`, so enclosures stay
  identical (sf-symbols-21, -47). The enclosure is layer 2, the glyph layer 1.
- Layers: inside a symbol, layer 2 reads `--l2-o` and `--l2-c`, layer 1 `--l1-c`. `.ic.hier` fades layer 2 to
  `--icon-l2-opacity` (50%); `.ic.palette` colours the layers from `--icon-l1`, `--icon-l2`, `--icon-l3`.
  `.ic[data-level="0" to "2"]` dims the bars of `level` above the level, all three at 0 (sf-symbols-04, -06, -07, -12).
- Effects (sf-symbols-24 to -35), each for one reason, never for decoration, and none under reduced motion:
  - once: `.ic.appear` and `.disappear` when an icon is swapped; `.draw` to draw a slash on; `.bounce` when an action
    has happened; `.wiggle` for a change people might miss;
  - while a task runs, at a 1.2 s cycle and low amplitude (motion-15): `.stepping` steps the bars of `level` while it
    connects; `.pulse` fades only the enclosure part way; `.breathe` for a live state such as recording, beside its
    status word; `.spin` for a task in progress, such as `refresh` while it refreshes;
  - held: `.scaled` keeps a selected icon one step larger inside its own box, always with the heavy stroke, never the
    only sign of selection.
  A page uses one only where its reason applies; waiting for a result still shows progress with a bar (sf-symbols-36
  to -39).
- Drawing a new symbol: start from an existing one on the 16 grid; one stroke; square caps and miter joins; paths in
  the order they would animate, related paths grouped; whole shapes, with a mask where a gap is needed; coordinates on
  quarter steps, so the 1.5 stroke's edges land on whole device pixels on a 2x screen. Third-party marks are used as
  supplied, never redrawn (sf-symbols-40, -41, -45, -46; icons-designing-icons-10).
- Direction icons take `.ic.dir` and mirror in right-to-left text: `arrow`, `tri-right`, `ext`, `undo`, `redo`,
  `share` (layout-bidirectionality-rtl-10).
- `.ic.badged` lets a badge overflow the icon's box, so badged and plain icons align (sf-symbols-44).

## Component classes

- **Button.** States are layers. A selected toggle (`.is-sel`, `[aria-pressed="true"]`) has a 2 px `--accent` edge
  as well as the fill, so it is told from an unselected one without hue. Primary takes the emphasised label weight. A small button's label is 12 px
  (`--type-caption`), so small and default differ in type as well as height. **Danger is a surface button with a
  `--danger` edge and label**, the way Apple marks a destructive action; it no longer looks like the primary button
  in another hue (first-review.md, Colour; R3's button-18). Its edge is 2 px (a 1 px border and a 1 px inset line, so
  its size matches the other buttons) and its label takes the emphasised weight, so a red-green colour-blind reader
  tells it from the secondary button by edge and weight as well as hue. The primary and the Return key stay on the safe choice.
  New: `.is-sel` and `[aria-pressed="true"]` for a selected toggle (fill, edge and text change; the weight does not,
  so neighbours never move); `.is-off` for disabled in drawings.
- **Top bar.** `--material-bar`; the current link has the accent fill, strong text and a straight 2 px `--accent` line
  along its bottom that stops where the cut starts, the tab indicator's mark, so it is told from a hovered link without colour and without a weight change
  that would move its neighbours (first-review.md, Colour). The mark drops `--brand-mark-offset` (0.25em) so its top
  meets the product name's cap height.
- **Nav bar and rail.** `--material-sidebar`. The current item adds the heavy icon stroke to its fill and weight; in
  the rail, where there is no label, the heavier icon is the mark that is not colour. Nav items use `min-height`.
- **Menu, popover, toast.** `--material-menu`, raised. A focused menu item shows the ring inset, with the focus layer. **Dialog** solid, overlay, on `.scrim-frame` with the blurred
  scrim.
- **Select.** The up and down mark is drawn with tokens and never rotates.
- **Checkbox.** The tick and the dash are masks in `--on-accent`; the box has the controls' cut; `.err`,
  `:indeterminate`, `.is-mixed`, `:disabled` and `.is-focus` are in the class.
- **Switch** is 36 by 20 px with a 16 px thumb on the card level; the thumb moves on `--ease-spatial`.
- **Status label** gap is 8 px, the icon-to-text gap the Icons page owns.
- **Controls grow with their text.** Buttons, fields, tabs, menu items, nav items, top-bar links, rail items, tokens,
  section heads and rows take `min-height` from the size tokens, and icon buttons `min-width`, so at 200% text nothing
  clips (accessibility-04, typography-type-scale-tokens-29).
- **Read only:** `.c-input[readonly]` and `.is-readonly` have no fill, a `--rule` edge, `--text` value and no hover.
- **Tab focus:** the ring is drawn round the label with `--s2` room at the sides, clear of the indicator.
- **Toast:** `--size-toast` 440 px and an `--s2` gap throughout, the icon-to-text gap the Icons page owns.
- **Choice** rows are at least 28 px, and a lone checkbox or radio has a 28 px hit area round its 16 px box.
- **Tabs, nav items, links, menu items, section heads** have a pressed layer.
- **Section stack.** Every head is weight 600; the open head has a 1 px `--rule-strong` rule under it, and its body
  shows below. No fill, no weight change and no chevron marks it (first-review.md, Section stack).
- **Progress** is in the system now (`.c-prog`, `.c-prog-head`, `.c-progress`, `.c-progress-fill`): a `--text` bar on a
  `--rule` track that ends in a 4 px square stop mark; never the accent (first-review.md, Colour).
- **Schematics** (`.sch .r.acc`) mark the main region with grey, never the accent.
- **Split button** `.c-split-btn`; **button group** `.c-btn-group` (one size, `--s2` apart, never wraps);
  **connected group** `.c-btn-group.connected` (shared 1 px edges, every segment as wide as the widest, only the outer
  corners cut, the selected button raised so its edge shows); an open menu trigger (`[aria-expanded="true"]`) shows the pressed
  layer; `button.c-nav-group` is a collapsible nav group header; `.c-token` and `.c-input.tokens` are the token
  field; `.c-progress.sm` is a 2 px running line with no stop mark.
- New base classes: `.c-surface` (`.sunken`, `.inverse`, `.card`, `.raised`, `.overlay`), `.c-material`, `.c-divider`
  (`.strong`), `.c-text-*`.

## What each page file must now delete

These tokens are defined in `tokens-components.css`; a page's own `:root` copy overrides the system value, so delete it:

- foundations.extra.css: `--weight-*`, `--wdth-*`, `--leading-*`, `--line`, `--ring`, `--ring-offset`, `--stroke-icon`
  (its `--weight-title` 650 and `--ring` 2px now differ from the system).
- components.extra.css: `--link-offset`, `--size-check`, `--cut-xs` (now `--cut-s`), `--radio-ring`, `--size-switch-*`,
  `--cut-thumb`, `--size-indicator` (now `--line-2`), `--gap-list`, `--pad-msg-y`, `--size-progress`, `--d-run` (now
  `--d-loop`), `--size-textarea`, `--on-ink`.
- patterns.extra.css: `--size-toast`, `--size-col-check` (now 40), `--size-col-acts`, `--size-mark`, `--gap-nav`.

These `c-*` rules in page files are now in the system and must be deleted there: components.extra.css lines on
`.c-menu[hidden]`, `.c-mi`, `.c-input.sm`, `textarea.c-input`, `.c-input.is-hover`, `.c-check` (mixed, disabled, focus),
`.c-choice.is-disabled`, `.c-select.x-ph` (now `.c-select.is-placeholder`), `.c-switch:disabled`, `.c-tab.is-hover`,
`.c-nav a.is-*`, `.c-prog*`, `.c-progress*`, `.c-tip` colour; foundations.extra.css `.c-btn.secondary.is-sel`,
`.c-nav a.is-*`; patterns.extra.css `.c-card .c-status`, `.c-card p`, `.c-card .c-btn`, `.c-sec-head`, `.c-line .c-status`,
`.c-line .n`, `.c-table th.n`, `.c-brand.on-ink`, `.c-mark.on-ink`, `.c-pop .lbl`, `.c-pop .acts`, `.c-dialog .head`,
`.c-dialog p`, `.c-toast` children, `.c-msg span`, `.c-banner.warning`, `.c-banner.danger`, `.c-errsum a`,
`.c-card:has(...)` focus.

Three page hooks take system names: `.c-prog-head .x-val` is `.c-prog-head .val`, `.c-select.x-ph` is
`.c-select.is-placeholder`, `.c-mi .ic.x-on` is `.c-mi .ic.on`.

## Apple's desktop guides (reference/apple-desktop/)

The spacing and control rows in the 2009 and 2014 notes agree with the token scale, so no token changed for them: 8 px
between controls and toolbar items (`--s2`; 2009-controls-19, 2009-layout-13), 12 px around a divider and between
groups (`--s3`; 2009-layout-11), dialog and alert margins (`--s5`; 2009-layout-12, 2009-layout-29), panel padding
(`--s4`; 2009-layout-20), a dependent control indented `--s5` (2009-layout-08), a 1 px splitter with a hit zone of at
least 8 px (2009-indicators-text-view-controls-92, -95), fixed control heights from the size tokens (2009-controls-03),
and dimmed, unhighlighted unavailable menu items (`.c-mi:disabled`; 2009-menus-14). Where they differ from the current
notes, the current notes win.

## What each page must change

- **Colour:** read every swatch value with `tok()`; the new status and chart values; the Status section's sentence.
  about success looking like the accent is no longer true; show `--on-ink`, `--danger-strong` and `--ink` on the board.
- **Typography:** the new scale and the weight, leading and tracking tokens; rem sizes shown as px.
- **Shape:** cuts 4, 8, 12 px.
- **Elevation:** the four levels and the table above; dialogs alone on overlay.
- **Motion:** new durations and curves; `--ease-spatial`, `--ease-effects`, `--d-tooltip-hide`, `--d-loop`.
- **Icons:** the stroke tokens; every new icon and `play` on the board; status `running` uses `running`.
- **Surface:** the materials, `.c-surface`, `.c-material`.
- **Text styles:** the `.c-text-*` classes.
- **Interaction:** state layers and their strengths in place of solid hover and pressed fills.
- **Button:** danger is outlined, not filled, with a 2 px edge and the emphasised label; the role table; a danger button.
  never takes Return. Draw a danger button with its icon (`delete`) where the drawing allows.
- **Status label, cards, demos:** a running thing uses the `running` icon.
- **Top bar, nav bar:** the current-item marks above; the bars are materials.
- **Popover and dialog:** popover on `--material-menu`, raised; dialog solid on the blurred scrim; its cut is 12 px.
- **Panel and section stack:** the open-head signal above.
- **Progress:** the stop mark and the reduced-motion look.

## Hand-offs

These practices from the foundation notes are rules a page states, a drawing it shows or a check it runs. The design
language gives them their tokens and classes; the page named here states or shows each one. The rows are in the
page's own reference notes, and the design-language trace lists each with its page.

- **colour:** color-03, color-04, color-25, color-advanced-adjust-existing-colors-03, color-advanced-adjust-existing-colors-07, color-advanced-adjust-existing-colors-09, color-advanced-apply-colors-12, color-advanced-define-new-colors-10, color-advanced-define-new-colors-11, color-advanced-define-new-colors-12, color-advanced-overview-01, color-choosing-a-scheme-01, color-dynamic-choosing-a-source-01, color-dynamic-user-generated-source-02, color-roles-08, color-roles-09, color-static-baseline-02, color-static-baseline-13, color-static-custom-brand-08, color-system-how-the-system-works-18, color-system-how-the-system-works-19, customization-14, design-tokens-overview-10, glossary-14, glossary-20, images-09, sf-symbols-13.
- **typography:** design-tokens-overview-10, typography-02, typography-22, typography-24, typography-applying-type-16, typography-editorial-treatments-03, typography-editorial-treatments-07, typography-editorial-treatments-08, typography-type-scale-tokens-31, typography-type-scale-tokens-33.
- **spacing:** layout-grids-spacing-spacing-06, spacing-overview-18, spacing-tokens-16, typography-applying-type-16.
- **shape:** accessibility-designing-elements-11, shape-corner-radius-scale-24.
- **elevation:** elevation-applying-elevation-07, immersive-experiences-11.
- **motion:** accessibility-29, accessibility-30, accessibility-33, content-design-alt-text-18, desktop-interaction-09, drag-and-drop-12, immersive-experiences-11, immersive-experiences-26, interaction-gestures-09, motion-04, motion-11, motion-12, motion-13, motion-14, motion-17, motion-easing-and-duration-applying-easing-and-duration-01, motion-overview-how-it-works-05, motion-overview-how-it-works-14, motion-overview-specs-02, motion-overview-specs-03, motion-transitions-applying-transitions-05, motion-transitions-applying-transitions-07, motion-transitions-applying-transitions-08, motion-transitions-applying-transitions-10, motion-transitions-applying-transitions-11, motion-transitions-applying-transitions-14, motion-transitions-applying-transitions-15, motion-transitions-applying-transitions-16, motion-transitions-applying-transitions-18, motion-transitions-applying-transitions-21, motion-transitions-applying-transitions-24, motion-transitions-transition-patterns-01, motion-transitions-transition-patterns-02, motion-transitions-transition-patterns-03, motion-transitions-transition-patterns-05, motion-transitions-transition-patterns-16, playing-haptics-03, playing-video-24, playing-video-26, sf-symbols-31, usability-applying-m-3-expressive-24.
- **icons:** accessibility-designing-elements-11, accessibility-designing-elements-14, app-icons-09, app-icons-13, app-icons-27, branding-08, color-25, content-design-alt-text-03, dark-mode-12, desktop-interaction-13, icons-11, icons-16, icons-18, icons-19, icons-21, icons-applying-icons-11, icons-applying-icons-20, icons-applying-icons-21, icons-applying-icons-22, icons-applying-icons-25, icons-applying-icons-27, icons-applying-icons-28, icons-designing-icons-09, layout-bidirectionality-rtl-03, layout-bidirectionality-rtl-11, layout-bidirectionality-rtl-12, layout-bidirectionality-rtl-13, layout-bidirectionality-rtl-14, sf-symbols-10, sf-symbols-13, sf-symbols-30, sf-symbols-31, sf-symbols-48.
- **writing:** accessibility-designing-elements-12, accessibility-writing-text-truncation-01, content-design-style-guide-grammar-and-punctuation-08, content-design-style-guide-grammar-and-punctuation-18, content-design-style-guide-ux-writing-best-practices-03, content-design-style-guide-ux-writing-best-practices-04, layout-bidirectionality-rtl-03, typography-editorial-treatments-07, writing-08.
- **accessibility:** accessibility-designing-color-contrast-03, accessibility-writing-text-truncation-03, branding-04, color-advanced-adjust-existing-colors-09, color-choosing-a-scheme-05, color-dynamic-user-generated-source-06, dark-mode-04, desktop-interaction-01, desktop-overview-04, interaction-gestures-12, interaction-inputs-21, interaction-inputs-25, interaction-inputs-28, interaction-selection-03, interaction-states-applying-states-19, interaction-states-overview-01, typography-02.
- **surface:** color-05, color-static-baseline-02, interaction-selection-04, materials-18, motion-12, sf-symbols-10.
- **text-styles:** accessibility-writing-text-truncation-01, accessibility-writing-text-truncation-04, drag-and-drop-19, layout-bidirectionality-rtl-09, right-to-left-03, typography-editorial-treatments-14, typography-type-scale-tokens-24, typography-type-scale-tokens-32.
- **layout:** immersive-experiences-13, interaction-states-applying-states-32, layout-02, layout-grids-spacing-density-19, layout-grids-spacing-spacing-06, motion-transitions-applying-transitions-07, typography-24, typography-type-scale-tokens-29, usability-applying-m-3-expressive-08, usability-applying-m-3-expressive-15.
- **interaction:** accessibility-19, accessibility-20, branding-06, desktop-components-12, desktop-interaction-01, desktop-interaction-07, desktop-interaction-09, desktop-interaction-11, desktop-interaction-12, desktop-interaction-13, desktop-interaction-14, desktop-interaction-15, desktop-interaction-16, desktop-interaction-19, desktop-overview-04, drag-and-drop-01, drag-and-drop-02, drag-and-drop-03, drag-and-drop-05, drag-and-drop-06, drag-and-drop-10, drag-and-drop-12, drag-and-drop-13, drag-and-drop-14, drag-and-drop-16, drag-and-drop-20, drag-and-drop-21, drag-and-drop-25, drag-and-drop-26, interaction-gestures-04, interaction-gestures-08, interaction-gestures-09, interaction-gestures-12, interaction-inputs-01, interaction-inputs-02, interaction-inputs-06, interaction-inputs-15, interaction-inputs-21, interaction-inputs-25, interaction-inputs-28, interaction-selection-02, interaction-selection-03, interaction-selection-04, interaction-selection-10, interaction-selection-11, interaction-states-applying-states-19, interaction-states-applying-states-30, interaction-states-applying-states-32, interaction-states-overview-01, live-viewing-apps-11, live-viewing-apps-13, playing-haptics-01, playing-haptics-04, playing-haptics-05, playing-haptics-10, playing-haptics-11, playing-haptics-12, typography-type-scale-tokens-29, undo-and-redo-02.
- **button:** accessibility-20, accessibility-designing-elements-01, color-15, desktop-interaction-07, drag-and-drop-02, interaction-gestures-08, interaction-gestures-12, interaction-inputs-06, interaction-states-applying-states-30, live-viewing-apps-11.
- **menu:** accessibility-20, desktop-interaction-07, desktop-interaction-16, drag-and-drop-02, interaction-gestures-04, interaction-gestures-08, interaction-inputs-06, interaction-inputs-15, interaction-states-applying-states-30.
- **checkbox-radio:** interaction-selection-04.
- **select:** interaction-selection-03.
- **switch:** accessibility-designing-overview-03.
- **tabs:** accessibility-designing-flow-13, typography-07.
- **nav-item:** color-25.
- **tooltip:** accessibility-designing-elements-01, icons-applying-icons-20, typography-22.
- **top-bar:** accessibility-designing-flow-13, color-15, interaction-states-applying-states-17, motion-11, motion-17.
- **nav-bar:** icons-applying-icons-19, motion-11, motion-17, typography-07.
- **app-shell:** motion-12, motion-overview-how-it-works-14, motion-transitions-transition-patterns-05, motion-transitions-transition-patterns-16.
- **card:** motion-transitions-applying-transitions-14, motion-transitions-transition-patterns-03.
- **panel:** motion-easing-and-duration-applying-easing-and-duration-01, motion-transitions-transition-patterns-03.
- **data-table:** desktop-interaction-19, drag-and-drop-04, drag-and-drop-13, interaction-selection-01, interaction-selection-10, interaction-selection-11, typography-22.
- **chart:** desktop-interaction-11, desktop-interaction-12, desktop-interaction-13, layout-bidirectionality-rtl-11.
- **images:** accessibility-29, accessibility-designing-elements-14, accessibility-writing-best-practices-09, app-icons-09, app-icons-13, app-icons-27, color-05, content-design-alt-text-03, content-design-alt-text-18, desktop-components-12, file-management-19, images-09, images-11, immersive-experiences-24, multitasking-03, multitasking-04, playing-audio-03, playing-audio-05, playing-audio-07, playing-audio-09, playing-audio-10, playing-audio-12, playing-audio-14, playing-audio-27, playing-video-09, playing-video-11, playing-video-14.
- **popover-dialog:** branding-08, interaction-states-applying-states-17, modality-01, motion-04, offering-help-11.
- **messages:** drag-and-drop-05, motion-transitions-transition-patterns-16, undo-and-redo-02.
- **overview:** branding-06, branding-08.
- **dashboard:** typography-editorial-treatments-08.

## Fixes for first-review.md (T1 findings)

| Finding | Fix |
|---|---|
| Chart 3, 4 and 5 merge under deuteranopia | New chart order on lightness and blue to orange; accent and status colours removed from it |
| Warning and danger look the same | Danger darkened to L* 30, warning at L* 46: deuteranopia ΔE 2 → 21 |
| Danger button reads like primary | Danger is an outlined surface button with a 2 px danger edge and the emphasised label, so it differs from primary by fill and from secondary by edge and weight, not by hue alone |
| Accent outside its five jobs | Schematic main region and progress bar are grey in the system classes; the spacing page's bars are T3's to change |
| Top bar current looks like hover | Current link has the accent fill, strong text and a 2 px accent line along its bottom; hover is a grey layer |
| Rail current by colour alone | Current rail icon takes the heavy stroke as well as the fill |
| Likeness to Carbon | Materials on the bars, sidebars, menus and popovers; Apple's type scale; hairline-and-shadow depth. The code face stays (BRIEF.md) |
| Running uses the info icon | New `running` icon |
| Play icon missing from the board; `--danger-strong`, `--ink` not on the Colour board | Handed to T3 above |
| Font sizes off the scale | Every size in the class file is a type token |
| Spaces off the 4 px scale | Every space is a token on the 4 px scale; 2 px exists only as `--line-2` and the ring offset |
| Durations not tokens | `--d-loop` for the loading bar; no raw duration remains |
| White typed as `#fff` | `--on-ink`, `--on-accent` |
| Checkbox cut differs from controls | Both use `--cut-s` |
