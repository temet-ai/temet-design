---
session_id:
  - 7fecb99c-6678-42f8-99d0-0ab3594b717a
---

# Trace: the design language

The design language is every token and component class in `tokens-components.css`, the icon set in `sprite.html`, and
the decisions in `design-language/decisions.md`, which hand page-level rules to the pages that state them.

This trace lists every practice in `reference/apple-foundations/` and `reference/material-foundations/` whose
"For this system" row lands on a page whose values the design language sets: colour, typography, spacing, shape,
elevation, motion, icons, surface, text styles, divider and interaction. It has 1,034 rows. A practice that lands only
on other pages (writing, a component, a pattern, a template) is traced by that page.

Where Apple and Material differ, the row follows Apple and cites both notes. "Where" names the tokens, classes or icons
that carry the practice, or the section of `decisions.md` that hands it to a page. A "no" carries one of BRIEF.md's
allowed reasons.


## accessibility (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| accessibility-04: Let people enlarge text and icons, text by at least 200 percent. | reference/apple-foundations/accessibility.md | yes | `--type-*` and `--size-icon*` in rem; controls, rows, tabs and menu items take min-height and icon buttons min-width from the size tokens, so they grow with the text |
| accessibility-05: Custom type follows platform default and minimum sizes; on macOS default 13 pt, minimum 10 pt. | reference/apple-foundations/accessibility.md | yes | `--type-body` 13 px; smallest is `--type-caption` 12 px; decisions.md, Type |
| accessibility-06: With a thin font weight, use larger than the recommended sizes. | reference/apple-foundations/accessibility.md | yes | Lightest weight token is `--weight-text` 400; no thin or light weight exists |
| accessibility-07: Meet contrast minimums: 4.5:1 for text up to 17 pt, 3:1 for 18 pt and larger, 3:1 for bold text of any size (WCAG AA). | reference/apple-foundations/accessibility.md | yes | decisions.md, Colour: text tokens keep 4.5:1 on `--ground`; `--rule-strong` is 3:1 for control edges |
| accessibility-08: If default colours fall short, provide a higher-contrast scheme when Increase Contrast is on. | reference/apple-foundations/accessibility.md | yes | `@media (prefers-contrast: more)` block darkens greys, accent and status tokens |
| accessibility-10: Prefer system colours that have accessible variants adapting to contrast settings. | reference/apple-foundations/accessibility.md | yes | Classes use tokens only; `prefers-contrast: more` overrides `--text-muted`, `--rule`, `--accent`, status tokens |
| accessibility-11: Convey information with more than colour alone; red-green and blue-orange pairings are hard for colour-blind people; add distinct shapes or icons for function and state changes. | reference/apple-foundations/accessibility.md | yes | `.c-status` icon, word and colour; selected toggles a 2 px edge; the current top link a 2 px line; the current nav item weight and a heavy icon |
| accessibility-17: Meet minimum control sizes; on macOS default 28x28 pt, minimum 20x20 pt. | reference/apple-foundations/accessibility.md | yes | `--size-control-sm` 28 px is the smallest control; a lone checkbox, radio, switch and the token remove button get a 28 px hit area |
| accessibility-18: Space controls: about 12 pt padding around bezelled elements, about 24 pt around the visible edges of unbezelled ones. | reference/apple-foundations/accessibility.md | yes | `--s3` 12 px and `--s5` 24 px on the 4 px scale; `.row` gap `--s3` |
| accessibility-19: Use the simplest gesture for frequent interactions; avoid multifinger and multihand gestures. | reference/apple-foundations/accessibility.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| accessibility-20: Core functions reachable by more than one physical interaction; every gesture (drag, swipe) has an onscreen button alternative. | reference/apple-foundations/accessibility.md | yes | Handed to the interaction, button, menu pages (decisions.md, Hand-offs) |
| accessibility-24: Everything works with the keyboard alone; don't override system keyboard shortcuts. | reference/apple-foundations/accessibility.md | yes | `:focus-visible` ring (`--ring`, `--ring-color`) on every element; `.is-focus` on controls |
| accessibility-26: Keep actions simple and consistent; prefer familiar behaviours over custom ones. | reference/apple-foundations/accessibility.md | yes | `.c-check`, `.c-radio`, `.c-switch`, `.c-select`, `.c-input` style native inputs; decisions.md, Component classes |
| accessibility-29: No autoplaying audio or video without discoverable start and stop controls. | reference/apple-foundations/accessibility.md | yes | Handed to the motion, images pages (decisions.md, Hand-offs) |
| accessibility-30: Let people opt out of flashing lights in video. | reference/apple-foundations/accessibility.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| accessibility-31: Be cautious with fast and blinking animation; under Reduce Motion cut automatic and repetitive animation, zooming, scaling, peripheral motion; tighten springs, track gestures directly, don't animate z-depth, replace x/y/z transitions with fades, don't animate into or out of blurs. | reference/apple-foundations/accessibility.md | yes | Under reduced motion movement is instant, only colour and opacity change over `--d-state`, animations and blur stop, and the waiting bar is held still |
| accessibility-33: visionOS comfort: reduce speed and intensity of motion in the periphery; don't demand attention in different places in quick succession. (also visionOS: Prioritize comfort) | reference/apple-foundations/accessibility.md | yes | Handed to the motion page (decisions.md, Hand-offs) |

## app-icons (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| app-icons-09: Embrace simplicity: one core idea, a minimal number of shapes, a simple solid or gradient background; do not fill the whole canvas. | reference/apple-foundations/app-icons.md | yes | Handed to the icons, images pages (decisions.md, Hand-offs) |
| app-icons-11: Consider basing the design around filled, overlapping shapes (not an outline enclosing a shape); overlap plus transparency and blur gives depth. | reference/apple-foundations/app-icons.md | yes | `.c-mark` is a filled ink block with an overlapping accent square |
| app-icons-13: Prefer illustrations to photos; avoid extremely thin line weights and sharp corners in small sizes; do not replicate UI components or use app screenshots in the icon. | reference/apple-foundations/app-icons.md | yes | Handed to the icons, images pages (decisions.md, Hand-offs) |
| app-icons-27: The system scales the icon to the smaller variants (such as Settings and notifications). | reference/apple-foundations/app-icons.md | yes | Handed to the icons, images pages (decisions.md, Hand-offs) |

## branding (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| branding-02: Apply the accent colour judiciously: minimise it on controls; use it for primary actions and status-like indicators such as unread badges or the selected tab icon. | reference/apple-foundations/branding.md | yes | decisions.md, Component classes (primary button, `.c-nav a[aria-current]`, `--ring-color`); accent only on its five jobs |
| branding-03: Express brand colour in the content layer, beneath the translucent controls, rather than on the controls. | reference/apple-foundations/branding.md | yes | decisions.md, Materials: `--material-bar`, `--material-sidebar` hueless over content; content keeps colour |
| branding-04: A custom brand font must be legible at all sizes and support bold text and text scaling. | reference/apple-foundations/branding.md | yes | Handed to the accessibility page (decisions.md, Hand-offs) |
| branding-05: Use the custom font for headlines and subheadings, a legibility-tuned font for body copy and captions. | reference/apple-foundations/branding.md | yes | `--face-figure` for `--type-figure`; `--face-text` for all other roles (decisions.md, Type) |
| branding-06: Express the brand with familiar components; keep sizing, placement and behaviour familiar when customising. | reference/apple-foundations/branding.md | yes | Handed to the overview, interaction pages (decisions.md, Hand-offs) |
| branding-08: Use standard patterns consistently: UI in expected places, standard symbols for common actions, established navigation and modality conventions. | reference/apple-foundations/branding.md | yes | Handed to the overview, icons, popover-dialog pages (decisions.md, Hand-offs) |

## charting-data (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| charting-data-07: Add descriptive text (title, subtitle, annotations, a headline summary); it does not replace accessibility labels. | reference/apple-foundations/charting-data.md | yes | `.c-text-subsection` and `.c-text-caption` give chart title and subtitle; decisions.md, Type |

## color (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| color-01: Never use the same colour to mean different things; if the accent marks interactive elements, don't put it on noninteractive text. | reference/apple-foundations/color.md | yes | `a` underline in `--accent`; accent on `.c-btn.is-sel`, current nav; never body text (decisions.md, Colour) |
| color-02: Every colour works in increased contrast; custom colours supply a significantly more differentiated increased-contrast variant. | reference/apple-foundations/color.md | yes | `@media (prefers-contrast: more)` block in tokens-components.css darkens greys, accent and status |
| color-03: Test the colour scheme under bright and dim lighting and adjust for the majority of cases. | reference/apple-foundations/color.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-04: Test on different displays and colour profiles, including P3 and sRGB. | reference/apple-foundations/color.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-05: Consider how artwork and translucency affect nearby colours; colours change behind or on a translucent bar. | reference/apple-foundations/color.md | yes | Handed to the surface, images pages (decisions.md, Hand-offs) |
| color-07: Never rely on colour alone to tell objects apart, show interactivity or convey essential information; add text labels or glyph shapes. | reference/apple-foundations/color.md | yes | `.c-status`, `.c-msg` pair icon, word and colour; running icon `i-running`; chart order on lightness |
| color-08: Avoid colours that make content hard to perceive: insufficient contrast, or combinations colour-blind people can't tell apart. | reference/apple-foundations/color.md | yes | decisions.md, Colour: status and chart pairs checked under deuteranopia simulation, 4.5:1 text |
| color-09: Consider what colours mean in other cultures (red is danger in some, positive in others; Stocks shows up as green in English, red in Chinese). | reference/apple-foundations/color.md | yes | `--chart-1` to `--chart-6` run blue to orange; no red and green pair (decisions.md, Colour) |
| color-10: Don't hard-code colour values; apply colours through the system API since values change between releases. | reference/apple-foundations/color.md | yes | Classes use `var(--...)`; raw colour only inside `:root` (checks/tokens.py) |
| color-11: Colours are defined by purpose (background levels, labels, links, separators), not by appearance. | reference/apple-foundations/color.md | yes | Role-named tokens: `--surface`, `--text-muted`, `--rule`, `--accent-subtle` |
| color-12: Never redefine a semantic colour's meaning: no separator colour as text, no secondary label colour as background. | reference/apple-foundations/color.md | yes | decisions.md, Colour: Apple's roles map to one token each (`--rule` separator, `--text-muted` label) |
| color-13: Colour on a translucent material is for emphasis on a specific control, such as the primary action's background. | reference/apple-foundations/color.md | yes | decisions.md, Materials: materials hueless white; accent only on primary button fill |
| color-14: Small bars (toolbars, tab bars) keep symbols and text monochrome: darker over light content, lighter over dark content; larger elements like sidebars use a more opaque material for legibility. | reference/apple-foundations/color.md | yes | The role materials (`--material-bar`, `--material-sidebar`) take the thick step; bar text and icons stay grey; `--on-ink` on `.c-material.clear` over dark media |
| color-15: Apply colour sparingly to the material and its symbols and text; reserve it for status indicators or primary actions; colour the background of the primary action, not its label; never colour the background of multiple controls. | reference/apple-foundations/color.md | yes | Handed to the button, top-bar pages (decisions.md, Hand-offs) |
| color-16: With colourful backgrounds or rich content, keep bar labels monochrome or pick an accent with enough differentiation; with monochrome content, the brand colour works as the accent. | reference/apple-foundations/color.md | yes | Hueless greys plus `--accent` in `:root` (decisions.md, Colour) |
| color-17: Avoid overlapping similar colours in content and controls; the resting state (top of scrollable content) must stay clearly legible. | reference/apple-foundations/color.md | yes | `.c-top.scrolled` scroll-edge fade; resting bar has 1 px rule (decisions.md, Materials) |
| color-19: Use wide colour (Display P3, 16 bits per channel, PNG) where it helps, designed on a wide colour display. | reference/apple-foundations/color.md | yes | No token needs a colour outside sRGB, so every token stays an sRGB hex that P3 screens show unchanged (decisions.md, Colour) |
| color-20: Provide colour-space-specific variants when two similar P3 colours merge or P3 gradients clip on sRGB. | reference/apple-foundations/color.md | yes | No P3 colours or gradients exist, so nothing merges or clips on sRGB; chart order checked on sRGB (decisions.md, Colour) |
| color-21: Background colours form a hierarchy: primary for the overall view, secondary for grouping within it, tertiary for grouping within secondary elements. | reference/apple-foundations/color.md | yes | `--ground`, `--surface`, `--sunken`; decisions.md, Colour role mapping |
| color-22: Foreground text has primary, secondary, tertiary and quaternary label colours, plus placeholder, separator (translucent and opaque) and link roles. | reference/apple-foundations/color.md | yes | `--text`, `--text-muted`, `--text-faint`, `--rule`, link line `--accent` (decisions.md, Colour) |
| color-23: macOS dynamic colour roles cover control surface and text, unavailable control text, selected content background (emphasised in the key window, unemphasised in a non-key view), selected text and its background, find highlight, grid, header text, alternating row backgrounds, keyboard focus indicator, shadow, window background, under-page background and window frame text. | reference/apple-foundations/color.md | yes | decisions.md, Colour: roles map onto existing tokens, no token per role |
| color-24: An app accent colour customises buttons, selection highlighting and sidebar icons; a user-chosen system accent replaces it (macOS 11+, when the setting is multicolor). | reference/apple-foundations/color.md | yes | `--accent` drives `.c-btn.primary`, `.c-nav a[aria-current] .ic`, selection `.c-table tr.sel` |
| color-25: A fixed-colour sidebar icon that carries meaning keeps its colour when the accent changes. | reference/apple-foundations/color.md | yes | Handed to the colour, icons, nav-item pages (decisions.md, Hand-offs) |
| color-26: Don't use only colour to indicate focus; scaling and motion are the main cues (tvOS). (also tvOS: Avoid using only color to indicate focus) | reference/apple-foundations/color.md | yes | `--ring`, `--ring-offset`, `--ring-color`; layers never the only focus cue (decisions.md, States) |
| color-27: Prefer colour in bold text and large areas; colour in lightweight text or small areas is hard to see (visionOS). (also visionOS: Prefer using color in bold text and large areas) | reference/apple-foundations/color.md | yes | Current items take `--accent-strong` with `--weight-label-em`; links stay `--text` with accent underline |
| color-28: Use colour sparingly on glass, where what's behind shows through (visionOS). (also visionOS: Use color sparingly, especially on glass) | reference/apple-foundations/color.md | yes | decisions.md, Materials: all materials hueless white; no colour on glass |
| color-29: Choose a limited palette that coordinates with the logo (tvOS). (also tvOS: Consider choosing a limited color palette that coordinates with your app logo) | reference/apple-foundations/color.md | yes | Greys, one `--accent`, `--info` `--success` `--warning` `--danger`, `--neutral` in `:root` |
| color-31: Background colour supports content or adds information; avoid full-screen colour in long-lived views (watchOS). (also watchOS: Use background color to support existing content or supply additional information) | reference/apple-foundations/color.md | yes | `.c-surface` and page `--ground` hueless; fills only on `.c-msg`, `.c-banner`, selected rows |
| color-33: The system colour palette (red, orange, yellow, green, mint, teal, cyan, blue, indigo, purple, pink, brown) with light values as tabled; increased-contrast light values are darker (e.g. green 0,137,50, red 233,21,45). | reference/apple-foundations/color.md | yes | decisions.md, Colour: status values 4.5:1 on `--ground`, lightness-separated for deuteranopia |
| color-34: iOS system grays 1 to 6, light 142,142,147 to 242,242,247. | reference/apple-foundations/color.md | yes | Hueless greys `--ground` #F3F3F3, `--sunken` #EBEBEB, `--rule` (no blue tint) |
| color-37: Even if an app ships in a single appearance, provide light and dark colour values so text and symbols on glass can adapt: glass goes monochrome, darker over light content and lighter over dark content. | reference/apple-foundations/color.md | yes | `.c-material.clear` with `--on-ink` text and icons over dark media; over light content the material is thick with the grey text tokens |

## dark-mode (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| dark-mode-04: Test that content stays legible with Increase Contrast and Reduce Transparency on, separately and together. | reference/apple-foundations/dark-mode.md | yes | Handed to the accessibility page (decisions.md, Hand-offs) |
| dark-mode-05: Low-contrast text can be readable for people with strong vision yet illegible for many; don't rely on it. | reference/apple-foundations/dark-mode.md | yes | `--text-faint` is for placeholder and disabled only (comment in `:root`); body text `--text`, `--text-muted` |
| dark-mode-08: Use semantic colours that adapt (label, control, separator); define custom colours as named sets; avoid hard-coded colour values. | reference/apple-foundations/dark-mode.md | yes | Semantic tokens in `:root`; no raw colour in classes (checks/tokens.py) |
| dark-mode-09: Contrast ratio no lower than 4.5:1; strive for 7:1 for custom foreground and background colours, especially small text. | reference/apple-foundations/dark-mode.md | yes | decisions.md, Colour: status text keeps 4.5:1; `prefers-contrast: more` darkens muted text further |
| dark-mode-11: Use the system symbol set wherever possible; tint symbols with adaptive colours. | reference/apple-foundations/dark-mode.md | yes | `.ic` uses `stroke: currentColor` over sprite.html symbols |
| dark-mode-12: Design separate light and dark interface icons if necessary (outline on a light background, border on dark). | reference/apple-foundations/dark-mode.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| dark-mode-14: Use the system label colours, primary, secondary, tertiary and quaternary, for labels. | reference/apple-foundations/dark-mode.md | yes | Quaternary label maps to --text-faint, the lowest text level (decisions.md, Colour) |
| dark-mode-17: Add some transparency to neutral custom component backgrounds so they pick up window tint; never to coloured states. | reference/apple-foundations/dark-mode.md | yes | `--disabled-fill`, `--layer-*` are translucent; accent, status and selected fills are opaque |

## drag-and-drop (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| drag-and-drop-01: Support drag and drop throughout the app; system text components already do. | reference/apple-foundations/drag-and-drop.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| drag-and-drop-02: Offer alternative ways to do every drag-and-drop action (menu commands to copy and move). | reference/apple-foundations/drag-and-drop.md | yes | Handed to the interaction, button, menu pages (decisions.md, Hand-offs) |
| drag-and-drop-03: Within one container a drop moves; into a different container it copies; between apps always copies. Change the default only toward the least data loss. | reference/apple-foundations/drag-and-drop.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| drag-and-drop-04: Support multi-item drag when it makes sense. | reference/apple-foundations/drag-and-drop.md | yes | Handed to the data-table page (decisions.md, Hand-offs) |
| drag-and-drop-05: Let people undo a drop; confirm before an irreversible one; offer a reversal where undo is impossible. | reference/apple-foundations/drag-and-drop.md | yes | Handed to the messages, interaction pages (decisions.md, Hand-offs) |
| drag-and-drop-06: Offer several versions of dragged content from highest to lowest fidelity; the destination takes the richest it supports. | reference/apple-foundations/drag-and-drop.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| drag-and-drop-07: Consider spring loading: dragging over a button or segmented control activates it. | reference/apple-foundations/drag-and-drop.md | yes | --d-spring-load 800 ms (decisions.md, States) |
| drag-and-drop-08: Provide clear and continuous feedback during the whole drag. | reference/apple-foundations/drag-and-drop.md | yes | .is-dragging, .is-drop-over and .is-drop-line give drag and drop their looks |
| drag-and-drop-09: Display a drag image once the selection has moved about 3 points (3 px here); make it a translucent representation; keep it until the drop. | reference/apple-foundations/drag-and-drop.md | yes | --drag-threshold 3 px; .is-dragging is translucent with --layer-dragged |
| drag-and-drop-10: Modify the drag image only if it clarifies the result (expand to the dropped size, flock multiple items); never constantly and radically. | reference/apple-foundations/drag-and-drop.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| drag-and-drop-11: Show whether a destination accepts the content: insertion point or highlight only when it can, nothing or a "not allowed" image when it can't; highlight only while above it; one destination at a time. | reference/apple-foundations/drag-and-drop.md | yes | .is-drop-over: 2 px dashed --text edge and the pressed layer; .is-drop-line: 2 px --text insertion line; .is-drop-no: no-drop cursor |
| drag-and-drop-12: On an invalid or failed drop, give visual feedback: return to the source, or scale up and fade out. | reference/apple-foundations/drag-and-drop.md | yes | Handed to the motion, interaction pages (decisions.md, Hand-offs) |
| drag-and-drop-13: Scroll a destination automatically while dragging over a long scrolling container; stop once the drag leaves it. | reference/apple-foundations/drag-and-drop.md | yes | Handed to the interaction, data-table pages (decisions.md, Hand-offs) |
| drag-and-drop-14: Pick the richest version of dropped content your app accepts. | reference/apple-foundations/drag-and-drop.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| drag-and-drop-16: With a physical keyboard, check Option at drop time: Option forces a copy within one container; releasing it before the drop gives a move. | reference/apple-foundations/drag-and-drop.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| drag-and-drop-19: Keep a dropped text's font, typeface, size and attributes when both sides share the styles; otherwise apply the destination's style. | reference/apple-foundations/drag-and-drop.md | yes | Handed to the text-styles page (decisions.md, Hand-offs) |
| drag-and-drop-20: After a drop keep the content selected in the destination; remove it from the source on a move, deselect the remaining original on a copy in the same container, deselect the source when dragging to a different container. | reference/apple-foundations/drag-and-drop.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| drag-and-drop-21: macOS: consider letting people drag content out to the Finder in a format the app can reopen (a `.ics` file, a clipping for text). | reference/apple-foundations/drag-and-drop.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| drag-and-drop-22: macOS: let people drag selected content from an inactive window without activating it; a background selection looks different from an active selection. | reference/apple-foundations/drag-and-drop.md | yes | --selected-inactive grey; .is-inactive shows selections in a region without focus in grey |
| drag-and-drop-23: macOS: let people drag individual items from an inactive window without disturbing its background selection. | reference/apple-foundations/drag-and-drop.md | yes | --selected-inactive and .is-inactive for the unfocused selection look |
| drag-and-drop-24: macOS: consider a badge (small filled oval with a number) during multi-item drags; update it if only a subset can be accepted. | reference/apple-foundations/drag-and-drop.md | yes | .c-count: an ink count badge with the --cut-s cut |
| drag-and-drop-25: macOS: consider changing the pointer to show the drop result (copy, drag link, disappearing item, operation not allowed). | reference/apple-foundations/drag-and-drop.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| drag-and-drop-26: macOS: let people select and drag with a single motion unless they are selecting several items. | reference/apple-foundations/drag-and-drop.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |

## file-management (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| file-management-19: iOS and iPadOS document launcher: Provide a background that's clearly distinct from the accessories and title card (solid colour, gradient or pattern); avoid complex images or patterns that distract from foreground elements. | reference/apple-foundations/file-management.md | yes | Handed to the images page (decisions.md, Hand-offs) |
| file-management-21: iOS and iPadOS document launcher: Use animation sparingly; too much motion confuses or disorients, so keep any accessory animation gentle and repeating (breathing, swaying). | reference/apple-foundations/file-management.md | yes | `prefers-reduced-motion` block stops every animation; `--d-*` tokens keep motion short |

## icons (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| icons-01: Interface icons use streamlined shapes and touches of colour for one straightforward idea, unlike rich app icons. | reference/apple-foundations/icons.md | yes | sprite.html: single-stroke angular symbols, one idea each |
| icons-02: Icons are single-colour shapes the system can tint. | reference/apple-foundations/icons.md | yes | `.ic` strokes `currentColor`; `.ic.fill` fills `currentColor` |
| icons-03: Create a recognisable, highly simplified design using familiar metaphors directly related to the action or content. | reference/apple-foundations/icons.md | yes | sprite.html metaphors: `i-search`, `i-filter`, `i-edit`, `i-plus`, `i-close` |
| icons-04: All icons share one size, level of detail, stroke weight and perspective; adjust dimensions of visually light icons so they balance. | reference/apple-foundations/icons.md | yes | All symbols on viewBox 16 with `--stroke-icon`; `i-tri-right` and `i-tri-down` sit off the grid for balance |
| icons-05: Match icon weight to adjacent text weight unless one should be emphasised. | reference/apple-foundations/icons.md | yes | `--stroke-icon` for body weight, `--stroke-icon-heavy` on `.ic.heavy` for emphasised labels (decisions.md, Icons) |
| icons-06: Optically centre asymmetric icons, building the adjustment into the asset's padding so geometric centring works. | reference/apple-foundations/icons.md | yes | `i-tri-right` and `i-tri-down` are drawn off-centre in the viewBox; `.ic` has no per-icon nudges |
| icons-07: Provide a selected-state icon only if necessary; standard components show selection themselves (selected icon gets the accent colour). | reference/apple-foundations/icons.md | yes | `.c-nav a[aria-current] .ic` takes `--accent` and `--stroke-icon-heavy` beside the accent fill |
| icons-08: Use inclusive images: gender-neutral figures, nothing hard to recognise across cultures or languages. | reference/apple-foundations/icons.md | yes | `i-user` is an abstract angular figure with no gender cue |
| icons-09: Include text in an icon only when essential; localize characters; abstract text passages and provide a flipped version for right-to-left. | reference/apple-foundations/icons.md | yes | `.ic.dir:dir(rtl)` mirrors with `scaleX(-1)` |
| icons-10: Use a vector format (PDF or SVG) so icons scale for high-resolution displays. | reference/apple-foundations/icons.md | yes | sprite.html is SVG `<symbol>`s |
| icons-11: Give custom icons alternative text for VoiceOver. | reference/apple-foundations/icons.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| icons-12: Don't draw replicas of Apple hardware; they date quickly. | reference/apple-foundations/icons.md | yes | sprite.html has no device-replica icon |
| icons-13: Use the standard icon for each common action in the Standard icons table (Editing, Selection, Text formatting, Search, Sharing and exporting, Users and accounts, Ratings, Layer ordering, Other); actions on one row share one icon. | reference/apple-foundations/icons.md | yes | sprite.html: one angular icon per standard action (cut, copy, paste, delete, undo, redo, compose, duplicate, folder, attach, select, text formatting, find, share, print, account, like, dislike, layer order, alarm, archive, calendar) |
| icons-14: Distinguish document types with document icons (folded top-right corner). | reference/apple-foundations/icons.md | yes | i-file is a page cut at top left and bottom right with no fold; file-type icons build on it (decisions.md, Icons) |
| icons-15: Document icons: simple images, reduced palette of distinct colours, recognisable down to 16x16 px. | reference/apple-foundations/icons.md | yes | `i-file` is one colour and legible on the 16 px grid |
| icons-16: A single expressive background image can identify a document type. | reference/apple-foundations/icons.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| icons-17: Reduce complexity at small sizes: fewer, thicker lines aligned to the pixel grid at 32 px, details removed at 16 px. | reference/apple-foundations/icons.md | yes | sprite.html is drawn at 16 px only; `--stroke-icon-sm` 1.7 holds the line at 14 px |
| icons-18: Keep important content out of the top-right corner, where the fold is drawn; background fills at 1024, 512, 256, 128, 64, 32, 16 px. | reference/apple-foundations/icons.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| icons-19: A centre image is half the icon canvas (16x16 for a 32x32 icon). | reference/apple-foundations/icons.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| icons-20: Keep a margin of about 10% of the canvas; the image fills about 80% (205x205 px in 256x256), extending into the margin only for optical alignment. | reference/apple-foundations/icons.md | yes | Symbols keep paths within about 1.5 to 14.5 of the 16 viewBox, about a 10% margin |
| icons-21: Label a document icon with a short, descriptive term instead of an unfamiliar extension. | reference/apple-foundations/icons.md | yes | Handed to the icons page (decisions.md, Hand-offs) |

## images (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| images-03: Design at the lowest resolution and scale up; put vector control points on whole values so they stay on the pixel grid at 2x and 3x. | reference/apple-foundations/images.md | yes | Icon coordinates sit on quarter steps so the 1.5 stroke edges land on whole device pixels on 2x screens (decisions.md, Icons) |
| images-08: Flat icons, interface icons and flat artwork that must scale as PDF or SVG. | reference/apple-foundations/images.md | yes | sprite.html is SVG only |
| images-09: Include a colour profile with each image. | reference/apple-foundations/images.md | yes | Handed to the colour, images pages (decisions.md, Hand-offs) |
| images-11: tvOS layered images and parallax (layers, opaque background, text in foreground, safe zone, preview). (also tvOS: Use standard interface elements to display layered images; Identify logical foreground, middle, and background elements; Generally, keep text in the foreground; Keep the background layer opaque; Keep layering simple and subtle; Leave a safe zone around the foreground layers of your image; Always preview layered images) | reference/apple-foundations/images.md | yes | Handed to the images page (decisions.md, Hand-offs) |
| images-17: visionOS: **Prefer the feathered glass background effect to display text over spatial photos.** It adds contrast to make the text readable and blurs out detail behind it. | reference/apple-foundations/images.md | yes | `.c-material.clear` with `--material-blur` and `--material-dim` under text over images (decisions.md, Materials) |

## immersive-experiences (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| immersive-experiences-11: Help people engage with key moments regardless of immersion level, using cues (dimming, tinting, motion, scale, Spatial Audio); start subtle and strengthen cues only for a good reason. | reference/apple-foundations/immersive-experiences.md | yes | Handed to the elevation, motion pages (decisions.md, Hand-offs) |
| immersive-experiences-13: Be mindful of visual comfort: place 3D content within the field of view and display motion comfortably in a Full Space. | reference/apple-foundations/immersive-experiences.md | yes | Handed to the layout page (decisions.md, Hand-offs) |
| immersive-experiences-18: Design smooth, predictable transitions when changing immersion; gentle transitions people can visually track; avoid sudden, jarring ones. | reference/apple-foundations/immersive-experiences.md | yes | `--d-panel` and `--d-stage` with standard easing; under reduced motion movement is instant and only short fades remain |
| immersive-experiences-24: Minimize distracting content: avoid a lot of movement or high-contrast detail around a primary task; use the best textures in the important area and lower quality plus dimming elsewhere. | reference/apple-foundations/immersive-experiences.md | yes | Handed to the images page (decisions.md, Hand-offs) |
| immersive-experiences-26: Keep animation subtle (clouds drifting); avoid too much movement near the edges of the field of view. | reference/apple-foundations/immersive-experiences.md | yes | Handed to the motion page (decisions.md, Hand-offs) |

## inclusion (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| inclusion-11: No gender in avatars and glyphs; let people customize; depict a generic person with a nongendered figure. | reference/apple-foundations/inclusion.md | yes | `i-user` in sprite.html is a generic, nongendered head-and-shoulders figure |
| inclusion-22: Use icons with language-specific and LTR/RTL variants. | reference/apple-foundations/inclusion.md | yes | `.ic.dir:dir(rtl)` mirrors direction icons; decisions.md, Space, shape and lines |
| inclusion-23: Check that colour meanings hold in every locale. | reference/apple-foundations/inclusion.md | yes | `.c-status`, `.c-msg` and `.c-toast` pair icon, word and colour; decisions.md opening rules |

## layout (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-02: Align elements for scanning; indentation conveys subordination. | reference/apple-foundations/layout.md | yes | Handed to the layout page (decisions.md, Hand-offs) |
| layout-03: Group related items with negative space, container shapes or separator lines. | reference/apple-foundations/layout.md | yes | `.c-surface` border, `.c-divider`, `.c-sep` and `--s1..--s8` gaps group items by shape, line and space. |
| layout-05: Differentiate controls from content with a distinct material, using a scroll edge effect rather than a solid or semi-opaque fill beneath controls. | reference/apple-foundations/layout.md | yes | `--material-bar` on `.c-top`, `--material-sidebar` on `.c-navbar`; `.c-top.scrolled::after` fade; decisions.md, Materials. |
| layout-06: Extend full-window background content underneath sidebars, toolbars and tab bars. | reference/apple-foundations/layout.md | yes | .c-top.sticky keeps the bar over content that scrolls beneath its material |
| layout-16: Use layout guides for standard margins around content and to restrict text width for readability. | reference/apple-foundations/layout.md | yes | `--margin-page` and `--measure` (60ch) on `.c-text-reading`; decisions.md, Space, shape and lines. |
| layout-21: Leave padding between interactive elements so an element that grows on focus or hover doesn't overlap others. (also tvOS: Include appropriate padding between focusable elements) | reference/apple-foundations/layout.md | yes | decisions.md, States: nothing moves or resizes on a state change; hover is a layer or a shadow step. |
| layout-28: Leave enough space around controls to be identifiable and so hover effects don't obscure other content (visionOS: button centres at least 60 pt apart). (also visionOS: Include enough space around controls for them to be easy to interact with) | reference/apple-foundations/layout.md | yes | Spacing tokens `--s2`/`--s3` as `gap` between controls in `.row`; 60 pt figure not adopted. |

## live-viewing-apps (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| live-viewing-apps-08: Content footer: subtle treatment such as a darkening so text stays legible and items stay distinct from the content behind. | reference/apple-foundations/live-viewing-apps.md | yes | `--material-bar`, `--material-menu` with `--material-blur`; opaque under `prefers-reduced-transparency`; decisions.md, Materials |
| live-viewing-apps-09: Content footer: make the thumbnail of the playing content easy to identify, by badge or tinted progress bar. | reference/apple-foundations/live-viewing-apps.md | yes | `.c-nav a[aria-current]` selected state and `.c-status` with the `running` icon; no left border |
| live-viewing-apps-11: Give the content footer a simple, predictable invoke and dismiss (swipe up opens, swipe down closes). | reference/apple-foundations/live-viewing-apps.md | yes | Handed to the interaction, button pages (decisions.md, Hand-offs) |
| live-viewing-apps-13: Match audio to context: live audio continues while browsing, and stops when people leave the live tab. | reference/apple-foundations/live-viewing-apps.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |

## materials (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| materials-01: A material separates foreground (text, controls) from background content and lets background colour pass through to keep a sense of place. | reference/apple-foundations/materials.md | yes | `--material-regular` with `--material-blur` on `.c-material`; decisions.md, Materials states the purpose. |
| materials-02: Two kinds: a functional material for controls and navigation floating above content, and standard materials for differentiation inside the content layer. | reference/apple-foundations/materials.md | yes | `--material-bar/sidebar/menu` for chrome; `.c-surface`, `.c-card`, `.c-panel` solid for the content layer. |
| materials-04: Don't use the functional (glass) material in the content layer; use standard materials there, e.g. app backgrounds. | reference/apple-foundations/materials.md | yes | decisions.md, Materials: content never takes a material; cards, panels, fields and page backgrounds are solid. |
| materials-05: Exception: a transient control in content (slider, toggle) may take the glass look only while being activated. | reference/apple-foundations/materials.md | yes | Optional: `.c-switch::after` thumb is solid `--surface` in every state, which the how allows. |
| materials-06: Use glass effects sparingly; limit them to the most important functional elements so they don't distract from content. | reference/apple-foundations/materials.md | yes | decisions.md, Materials: materials only on bars, sidebars, menus, popovers, toasts; content solid. |
| materials-07: Use the clear (highly translucent) variant only over visually rich backgrounds such as photos and video. | reference/apple-foundations/materials.md | yes | `--material-clear` and `--material-dim`; `.c-material.clear`; decisions.md, Materials (images and video only). |
| materials-08: Material appearance must respond to reduce-transparency and increase-contrast settings. | reference/apple-foundations/materials.md | yes | prefers-reduced-transparency and prefers-contrast more make every material, clear included, opaque |
| materials-09: Regular variant: blur plus luminosity adjustment of what is beneath; use it when background content may hurt legibility or the component holds much text (alerts, sidebars, popovers). | reference/apple-foundations/materials.md | yes | `--material-blur` (blur, colour held down by `saturate(.8)`); `--material-sidebar` and `--material-menu` take the thick step, which serves legibility more than regular (materials-16); dialog solid |
| materials-10: Scroll edge effects blur and fade background content at the edge under a bar to aid legibility. | reference/apple-foundations/materials.md | yes | `.c-top.scrolled::after` gradient fade under the bar; decisions.md, Materials. |
| materials-11: Regular material reads darker over dark content and lighter over light content (adapts to what lies beneath). | reference/apple-foundations/materials.md | yes | Translucent `--material-*` fills track what lies beneath; decisions.md, Materials: over a dark image use `.c-material.clear`. |
| materials-12: Clear variant over bright content: add a dark dimming layer of 35% opacity; over dark content, or media controls that dim themselves, no dimming layer. | reference/apple-foundations/materials.md | yes | `.c-material.clear` draws the clear fill over `--material-dim` (35% black); over a bright image it holds icons, and text there takes the thick material (decisions.md, Materials) |
| materials-13: Use blur, vibrancy and blending modes to convey structure in the content beneath the functional layer. | reference/apple-foundations/materials.md | yes | `backdrop-filter` only through `--material-blur` and `--scrim-blur`; no `mix-blend-mode` anywhere. |
| materials-14: Choose a material by its semantic role and recommended use, not by the colour it seems to give. | reference/apple-foundations/materials.md | yes | Tokens named by role: `--material-bar`, `--material-sidebar`, `--material-menu`; decisions.md, Materials. |
| materials-15: Put vibrant (material-aware) colours on top of materials so text never goes too dark, bright, saturated or low contrast. | reference/apple-foundations/materials.md | yes | The role materials take the thick step, where `--text` and `--text-muted` keep 4.5:1 over any content (`--text-muted` 5.2:1 over black); status colours are used on them over light content (decisions.md, Materials) |
| materials-16: Thicker, more opaque materials give better contrast for text and fine detail; thinner, more translucent ones keep context visible. | reference/apple-foundations/materials.md | yes | `--material-ultrathin` .5, `thin` .66, `regular` .78, `thick` .9 with one `--material-blur`; every role that holds text uses thick |
| materials-17: Several standard materials with designated purposes, and vibrant versions of all system colours (macOS). | reference/apple-foundations/materials.md | yes | `--material-bar`, `--material-sidebar`, `--material-menu` and `--scrim`; on the thick step `--text` and `--text-muted` need no on-material variant (decisions.md, Materials) |
| materials-18: Choose when to allow vibrancy in custom views and controls; test in a variety of contexts. | reference/apple-foundations/materials.md | yes | Handed to the surface page (decisions.md, Hand-offs) |
| materials-19: Choose a background blending mode: behind window or within window. | reference/apple-foundations/materials.md | yes | `--material-blur` is `backdrop-filter`, within-window blending only by construction. |
| materials-20: Four standard thicknesses, ultraThin, thin, regular (default), thick (iOS). | reference/apple-foundations/materials.md | yes | Four steps `--material-ultrathin/thin/regular/thick`; `.c-material` defaults to `--material-regular`. |
| materials-21: Label vibrancy levels label, secondary, tertiary, quaternary, contrast falling with level; avoid quaternary on thin and ultraThin. | reference/apple-foundations/materials.md | yes | `--text`, `--text-muted`, `--text-faint` (placeholder and disabled only); decisions.md, Materials and Colour role mapping. |
| materials-22: Fill vibrancy levels fill, secondary, tertiary on all materials; one separator vibrancy for all materials. | reference/apple-foundations/materials.md | yes | `--layer-hover/pressed/focus/dragged` over any fill and `--rule` as the one separator on every material. |
| materials-23: tvOS: thinner materials for full-screen and overlay views needing a light scheme, thick for overlays needing a dark scheme. | reference/apple-foundations/materials.md | yes | decisions.md, Materials: the role materials take the thick step; thinner steps for a material that holds no text; dialogs solid |
| materials-25: Use thin material to draw attention to interactive elements and selected items, regular to separate sections like a sidebar, thick for a distinct element over a regular background. (also visionOS: If necessary, choose materials that help you create visual separations or indicate interactivity in your app) | reference/apple-foundations/materials.md | yes | `--material-sidebar` and `--material-menu` on the thick step; fields and controls on them are solid `--surface`; selection uses the accent fill, not a thinner material |
| materials-26: Three text levels on material: label for standard text, secondary for footnotes and subtitles, tertiary for inactive elements only when high legibility isn't needed. | reference/apple-foundations/materials.md | yes | `--text`, `--text-muted`, `--text-faint` as the three levels; decisions.md, Materials and Colour role mapping. |
| materials-28: Glass is an adaptive material that limits the range of background colour so a window keeps contrast for its content while getting brighter or darker with what is behind it (visionOS). | reference/apple-foundations/materials.md | yes | `--material-blur` holds the colour beneath down with saturate(.8); the thick role fill keeps `--text` and `--text-muted` at 4.5:1 over any content |

## modality (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| modality-01: Modal content prevents interaction with the parent view and requires an explicit action to dismiss; use it to deliver critical information, confirm or modify the last action, perform a distinct narrow task, or concentrate on a complex task. | reference/apple-foundations/modality.md | yes | Handed to the popover-dialog page (decisions.md, Hand-offs) |

## motion (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| motion-01: Components carry their own standard motion, and adjust it to accessibility settings and input method (subdued for pointer input). | reference/apple-foundations/motion.md | yes | `--d-*` and `--ease-*` tokens drive every c-* transition; decisions.md, Motion |
| motion-02: Add motion purposefully, supporting the experience without overshadowing it; no gratuitous or excessive animation. | reference/apple-foundations/motion.md | yes | decisions.md, Motion and Icons: four short durations; loops only while a task runs (the loading bar and the activity icon effects); no decorative animation |
| motion-03: Make motion optional; never the only way to communicate important information; supplement with other channels (haptics, audio). | reference/apple-foundations/motion.md | yes | Every animated change also changes text or an icon; under `prefers-reduced-motion` movement is instant and colour and opacity fade over `--d-state` |
| motion-04: Feedback motion is realistic and follows gestures and expectations; a view revealed from the top is dismissed the same way. | reference/apple-foundations/motion.md | yes | Handed to the motion, popover-dialog pages (decisions.md, Hand-offs) |
| motion-05: Keep feedback animations brief and precise. | reference/apple-foundations/motion.md | yes | decisions.md, Motion: `--d-state` 100 ms to `--d-stage` 350 ms, nothing longer |
| motion-06: Avoid adding motion to UI interactions that occur frequently. | reference/apple-foundations/motion.md | yes | Hover layers appear at once with no transition; only colour and border changes take `--d-state` |
| motion-07: Let people cancel motion; don't make them wait for an animation to finish before acting. | reference/apple-foundations/motion.md | yes | CSS transitions retarget mid-way; keyframes are the loading bar and the icon effects, and none blocks input |
| motion-08: Consider animated symbols where it makes sense. | reference/apple-foundations/motion.md | yes | Icon effects `.ic.appear`, `.disappear`, `.draw`, `.bounce`, `.wiggle`, `.stepping`, `.pulse`, `.breathe`, `.spin`, `.scaled` on motion tokens, stopped under reduced motion |
| motion-09: Game motion at a consistent 30 to 60 fps, good by default on each platform. | reference/apple-foundations/motion.md | yes | Every animation and the tab indicator use transform or opacity; progress no longer animates width |
| motion-10: Let people customise the visual experience to save performance or battery. | reference/apple-foundations/motion.md | yes | `@media (prefers-reduced-transparency)` and the `@supports` fallback turn materials opaque, blur off; decisions.md, Materials |
| motion-11: Avoid motion at the edges of the field of view. (also visionOS: As much as possible, avoid displaying motion at the edges of a person's field of view) | reference/apple-foundations/motion.md | yes | Handed to the nav-bar, top-bar, motion pages (decisions.md, Hand-offs) |
| motion-12: Large moving objects: raise translucency or lower contrast; keep windows fairly small. (also visionOS: Help people remain comfortable when showing the movement of large virtual objects) | reference/apple-foundations/motion.md | yes | Handed to the motion, surface, app-shell pages (decisions.md, Hand-offs) |
| motion-13: Use a fade, not a visible move, to relocate an object when the movement says nothing useful. (also visionOS: Consider using fades when you need to relocate an object) | reference/apple-foundations/motion.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| motion-14: Avoid letting people rotate a virtual world. (also visionOS: In general, avoid letting people rotate a virtual world) | reference/apple-foundations/motion.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| motion-15: Avoid sustained oscillation, especially near 0.2 Hz; keep amplitude low. (also visionOS: Avoid showing objects that oscillate in a sustained way) | reference/apple-foundations/motion.md | yes | Loops run only while a task runs (loading bar, indeterminate progress, `.ic.stepping`, `.pulse`, `.breathe`, `.spin`) at a 1200 ms cycle, far from 5 s, at low amplitude; all stop under reduced motion |
| motion-16: Animations ease in at start and out at end (watchOS built-in easing). | reference/apple-foundations/motion.md | yes | `--ease-state` standard curve is the default; `--ease-linear` only for continuous progress |
| motion-17: Contain visual movement within an area that doesn't move. (also visionOS: Consider giving people a stationary frame of reference) (page order: between motion-14 and motion-15) | reference/apple-foundations/motion.md | yes | Handed to the nav-bar, top-bar, motion pages (decisions.md, Hand-offs) |

## multitasking (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| multitasking-03: Pause attention-demanding activities on switching away; resume as if people never left. | reference/apple-foundations/multitasking.md | yes | Handed to the images page (decisions.md, Hand-offs) |
| multitasking-04: Respond smoothly to audio interruptions: pause for primary interruptions (music, podcasts, audiobooks); lower or pause for short ones (GPS prompts) and resume on end. | reference/apple-foundations/multitasking.md | yes | Handed to the images page (decisions.md, Hand-offs) |
| multitasking-08: macOS: open windows get drop shadows that layer them, plus other effects that distinguish window states (see Windows). | reference/apple-foundations/multitasking.md | yes | .is-inactive greys the selection and current item in a window or region without focus |
| multitasking-09: iPadOS: the frontmost window shows coloured window controls and a drop shadow cast on windows behind it. | reference/apple-foundations/multitasking.md | yes | .is-inactive greys the selection and current item in a window or region without focus |

## offering-help (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| offering-help-10: If there's an image or symbol people associate with the feature, consider including it in the tip, and prefer the filled variant (do: filled star; don't: unfilled). | reference/apple-foundations/offering-help.md | yes | `.ic.fill` gives the filled variant; `i-tri-right`, `i-tri-down` drawn filled |
| offering-help-11: Don't repeat in the tip the same image the tip points at in the UI; the tip is then text-only. | reference/apple-foundations/offering-help.md | yes | Handed to the popover-dialog page (decisions.md, Hand-offs) |

## playing-audio (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| playing-audio-03: Headphones: on connect sound reroutes without interruption; on disconnect playback pauses immediately. | reference/apple-foundations/playing-audio.md | yes | Handed to the images page (decisions.md, Hand-offs) |
| playing-audio-05: Permit rerouting of audio to another output device unless there is a compelling reason not to. | reference/apple-foundations/playing-audio.md | yes | Handed to the images page (decisions.md, Hand-offs) |
| playing-audio-07: Choose an audio category that fits the use of sound: mix with other audio, play in background, or stop on silent. Don't stop other apps' music if not needed. | reference/apple-foundations/playing-audio.md | yes | Handed to the images page (decisions.md, Hand-offs) |
| playing-audio-09: Respond to audio controls (Control Center, headphone buttons) only when the app is playing, in a clear audio context, or connected over Bluetooth or AirPlay; otherwise don't halt another app's audio. | reference/apple-foundations/playing-audio.md | yes | Handed to the images page (decisions.md, Hand-offs) |
| playing-audio-10: Avoid repurposing audio controls: they behave the same in every app; don't respond to controls you don't support. | reference/apple-foundations/playing-audio.md | yes | Handed to the images page (decisions.md, Hand-offs) |
| playing-audio-12: Tell other apps when temporary audio has finished so they can resume (notifyOthersOnDeactivation). | reference/apple-foundations/playing-audio.md | yes | Handed to the images page (decisions.md, Hand-offs) |
| playing-audio-14: On interruption end, decide whether to resume: resumable interruptions (a phone call) resume media playback; nonresumable ones (a new playlist) do not; a game with no explicit user choice may resume without checking. | reference/apple-foundations/playing-audio.md | yes | Handed to the images page (decisions.md, Hand-offs) |
| playing-audio-27: visionOS: Consider varying sounds that people could perceive as repetitive over time, for example by randomizing a sound file's pitch and volume during playback instead of creating different files. | reference/apple-foundations/playing-audio.md | yes | Handed to the images page (decisions.md, Hand-offs) |

## playing-haptics (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| playing-haptics-01: Use system-provided haptic patterns only for their documented meanings; otherwise use a generic or custom pattern. | reference/apple-foundations/playing-haptics.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| playing-haptics-03: Complement other feedback: visual, auditory and tactile feedback in harmony; match haptic intensity and sharpness to the animation it accompanies; sound can sync with haptics. | reference/apple-foundations/playing-haptics.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| playing-haptics-04: Avoid overusing haptics; the best haptic is one people may not notice but miss when off; user-test the balance. | reference/apple-foundations/playing-haptics.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| playing-haptics-05: In most apps prefer short haptics for discrete events; long-running haptics dilute meaning and distract. | reference/apple-foundations/playing-haptics.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| playing-haptics-10: macOS Alignment haptic (Magic Trackpad, drag or force click): when a dragged item aligns with another (drawing shape), fits a size, reaches a preferred location, or hits the start, end, minimum or maximum of a scrubber. | reference/apple-foundations/playing-haptics.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| playing-haptics-11: macOS Level change haptic: movement between discrete pressure levels, for example a video fast-forward button that speeds up as pressure increases. | reference/apple-foundations/playing-haptics.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| playing-haptics-12: macOS Generic haptic: general feedback when the other two patterns don't apply. | reference/apple-foundations/playing-haptics.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |

## playing-video (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| playing-video-09: Support the interactions people expect on any input device: Space plays or pauses on Mac and with any keyboard. | reference/apple-foundations/playing-video.md | yes | Handed to the images page (decisions.md, Hand-offs) |
| playing-video-11: Avoid mixing audio from different sources when viewers switch modes (PiP muted video plus a game's music, unmuted). | reference/apple-foundations/playing-video.md | yes | Handed to the images page (decisions.md, Hand-offs) |
| playing-video-14: Play or pause when people press Space on a connected Bluetooth keyboard. | reference/apple-foundations/playing-video.md | yes | Handed to the images page (decisions.md, Hand-offs) |
| playing-video-24: visionOS: help people stay comfortable: they choose when playback starts, a small window they can resize, they can see surroundings. (also visionOS: Help people stay comfortable when playing video in your app) | reference/apple-foundations/playing-video.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| playing-video-26: visionOS: avoid automatically starting a fully immersive video experience; people need control. | reference/apple-foundations/playing-video.md | yes | Handed to the motion page (decisions.md, Hand-offs) |

## right-to-left (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| right-to-left-01: Standard components flip automatically in RTL; build on them so little changes. | reference/apple-foundations/right-to-left.md | yes | Logical properties throughout, so components mirror under dir rtl; the cuts use physical corners, so they stay at top left and bottom right in right-to-left too (decisions.md, Space) |
| right-to-left-02: Align text to the interface direction: left in LTR, right in RTL, mirroring content; images inside are not flipped. | reference/apple-foundations/right-to-left.md | yes | `text-align: start` on `.c-table th`; decisions.md, Space, shape and lines |
| right-to-left-03: Align paragraphs (three or more lines) by their language; one- and two-line blocks follow the context direction. | reference/apple-foundations/right-to-left.md | yes | Handed to the text-styles page (decisions.md, Hand-offs) |
| right-to-left-06: Never reverse the digits of a specific number (541, phone, card numbers). | reference/apple-foundations/right-to-left.md | yes | .num isolates numbers with unicode-bidi: isolate |
| right-to-left-09: Flip controls that navigate a fixed order: back points right in RTL; next and previous flip. | reference/apple-foundations/right-to-left.md | yes | `.ic.dir:dir(rtl)` mirrors back, next and previous; `i-arrow` is the base icon |
| right-to-left-10: Preserve the direction of a control that means a real direction or points to an onscreen area. | reference/apple-foundations/right-to-left.md | yes | Only icons given `.ic.dir` mirror; all others are non-mirroring by default |
| right-to-left-11: Balance Arabic or Hebrew next to uppercased Latin by increasing the RTL font size by about 2 pt. | reference/apple-foundations/right-to-left.md | yes | [lang\|=ar], fa, ur and he raise text by --type-script-boost (2 px) |
| right-to-left-14: Provide RTL variants and declare directionality for custom icons. | reference/apple-foundations/right-to-left.md | yes | `.ic.dir` is the opt-in mirror under `dir="rtl"`; icons without it stay fixed |
| right-to-left-15: Flip icons that represent text or reading direction (left-aligned bars become right-aligned). | reference/apple-foundations/right-to-left.md | yes | `.ic.dir:dir(rtl)` flips reading-direction icons when given |
| right-to-left-16: Localize icons that display text (signature, rich text, I-beam); for concepts unrelated to reading, design an icon without text. | reference/apple-foundations/right-to-left.md | yes | The text-formatting icons draw Latin letters; a product in another script adds a variant per script (decisions.md, Icons); other concepts use icons without text |
| right-to-left-17: Flip icons that show forward or backward motion (speaker waves). | reference/apple-foundations/right-to-left.md | yes | `.ic.dir:dir(rtl)` flips forward and backward icons; `i-tri-right` is a fixed mark |
| right-to-left-18: Don't flip logos or universal marks such as the checkmark. | reference/apple-foundations/right-to-left.md | yes | `i-check` and `.c-mark` carry no `.dir`, so they never flip |
| right-to-left-19: Don't flip icons of real-world objects (clock) or right-handed tools (pencil). | reference/apple-foundations/right-to-left.md | yes | `i-clock` and `i-edit` carry no `.dir`, so they never flip |
| right-to-left-20: In complex icons consider components: keep slashes and handed tools as is; flip or move a badge that depicts UI; move a badge so the flipped icon stays balanced. | reference/apple-foundations/right-to-left.md | yes | No icon in sprite.html carries a badge; `.ic.dir` applies per icon |

## sf-symbols (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| sf-symbols-01: Symbols are used wherever interface icons appear: toolbars, tab bars, context menus and inline in text. | reference/apple-foundations/sf-symbols.md | yes | Icons in `.c-top`, `.c-nav`, `.c-mi` and inline at `--size-icon-*` |
| sf-symbols-02: Feature availability depends on version; don't rely on what older targets lack. | reference/apple-foundations/sf-symbols.md | yes | No icon rule needs new CSS; `@supports not (backdrop-filter)` gives opaque materials |
| sf-symbols-03: Don't use the symbols, or confusingly similar images, in app icons, logos or trademarked use. | reference/apple-foundations/sf-symbols.md | yes | `.c-mark` is drawn in CSS, apart from the sprite |
| sf-symbols-04: Icons have up to three layers (primary, secondary, tertiary) to support rendering modes. | reference/apple-foundations/sf-symbols.md | yes | Symbols with an enclosure draw it as layer 2 (i-frame, i-octagon) and the glyph as layer 1, coloured through --l1-c, --l2-c, --l2-o |
| sf-symbols-05: Monochrome: one colour on all layers. | reference/apple-foundations/sf-symbols.md | yes | `.ic` draws every path in `currentColor` |
| sf-symbols-06: Hierarchical: one colour with opacity by layer level (about 100%, 50%, 25% in Apple's example) for depth. | reference/apple-foundations/sf-symbols.md | yes | .ic.hier sets --l2-o to --icon-l2-opacity (50%) and --l3-o to --icon-l3-opacity (25%) on one colour |
| sf-symbols-07: Palette: one colour per layer; with two colours on three layers, secondary and tertiary share. | reference/apple-foundations/sf-symbols.md | yes | .ic.palette sets --l1-c, --l2-c, --l3-c from --icon-l1, --icon-l2, --icon-l3 |
| sf-symbols-08: Multicolor: intrinsic colours that add meaning (red for data loss). | reference/apple-foundations/sf-symbols.md | yes | `.c-msg.danger > .ic`, `.c-toast.danger > .ic` use status tokens beside a word |
| sf-symbols-09: Use system colours so icons adapt to accessibility settings. | reference/apple-foundations/sf-symbols.md | yes | Icon colour is `currentColor` from tokens, which `prefers-contrast: more` darkens |
| sf-symbols-10: Confirm the rendering mode works in every context: check legibility at each size and against each background. | reference/apple-foundations/sf-symbols.md | yes | Handed to the icons, surface pages (decisions.md, Hand-offs) |
| sf-symbols-11: Gradients from a single source colour, best at larger sizes. | reference/apple-foundations/sf-symbols.md | yes | No icon uses a gradient; `.ic` is flat stroke or fill |
| sf-symbols-12: Variable color shows a value changing over time (capacity, strength) by colouring layers as thresholds between 0 and 100% are crossed; static layers opt out. | reference/apple-foundations/sf-symbols.md | yes | i-level with stepped bars; .ic[data-level] dims the bars above the level through --lv2-o and --lv3-o |
| sf-symbols-13: Use variable color for change, not depth; use hierarchical layering for depth. | reference/apple-foundations/sf-symbols.md | yes | Handed to the colour, icons pages (decisions.md, Hand-offs) |
| sf-symbols-14: Nine weights, ultralight to black, each matching a font weight, so icon weight matches adjacent text. | reference/apple-foundations/sf-symbols.md | yes | `--stroke-icon` regular and `--stroke-icon-heavy`, matched to label weights (decisions.md, Icons) |
| sf-symbols-15: Three scales, small, medium (default) and large, defined relative to the font's cap height (small fits cap height to baseline; medium extends slightly above and below; large larger still). | reference/apple-foundations/sf-symbols.md | yes | `--size-icon-sm`, `--size-icon`, `--size-icon-lg` at 14, 16, 20 px in rem; sizes follow text via `.ic.sm`, `.ic.lg` |
| sf-symbols-16: Change scale to adjust emphasis against adjacent text without breaking the weight match. | reference/apple-foundations/sf-symbols.md | yes | `.ic.sm` and `.ic.lg` change size and rebalance stroke to keep the same line |
| sf-symbols-17: Slash variant shows an item or action is unavailable. | reference/apple-foundations/sf-symbols.md | yes | Slashed variants i-hidden and i-bell-off beside i-visible and i-bell |
| sf-symbols-18: Fill variant indicates selection and gives more emphasis. | reference/apple-foundations/sf-symbols.md | yes | The current nav and rail icon takes `--stroke-icon-heavy` with the accent fill, the angular set's emphasis for selection |
| sf-symbols-19: Outline is the default variant, resembling text; use it in toolbars, lists and beside text. | reference/apple-foundations/sf-symbols.md | yes | Sprite symbols are outline by default; `.ic.fill` is the exception |
| sf-symbols-20: Enclosed variants (circle, square, rectangle) improve legibility at small sizes. | reference/apple-foundations/sf-symbols.md | yes | Status frames `i-info`, `i-ok`, `i-wait` are cut-corner squares; `i-stop` an octagon |
| sf-symbols-21: Variants combine (slash or enclosure with outline or fill). | reference/apple-foundations/sf-symbols.md | yes | Status and clock icons use the shared i-frame and i-octagon parts, so variants combine consistently |
| sf-symbols-22: Provide language- and script-specific variants that switch with the language. | reference/apple-foundations/sf-symbols.md | yes | `.ic.dir:dir(rtl)` mirrors direction icons; Latin text-formatting icons get a variant per script, chosen by `:lang()` (decisions.md, Icons) |
| sf-symbols-23: The containing component picks outline or fill, so callers don't choose. | reference/apple-foundations/sf-symbols.md | yes | `.c-nav a[aria-current] .ic` and `.c-btn.is-sel` choose the look from state |
| sf-symbols-24: Icon animations communicate, give feedback and signal status or activity; playback can be once or repeat until a condition. | reference/apple-foundations/sf-symbols.md | yes | Icon effects on motion tokens, each for one reason: `.ic.appear`, `.disappear`, `.draw`, `.bounce`, `.wiggle` once; `.stepping`, `.pulse`, `.breathe`, `.spin` while a task runs; `.scaled` held; none under reduced motion |
| sf-symbols-25: Appear / Disappear: the icon gradually emerges or recedes. | reference/apple-foundations/sf-symbols.md | yes | .ic.appear and .ic.disappear fade on --d-small with --ease-out and --ease-in |
| sf-symbols-26: Bounce: brief elastic scale that returns, once, to show an action occurred or is needed. | reference/apple-foundations/sf-symbols.md | yes | `.ic.bounce`: one short scale to 1.1 on `--d-small` with `--ease-spatial`, when an action has happened |
| sf-symbols-27: Scale: persistent size change to draw attention to a selected item. | reference/apple-foundations/sf-symbols.md | yes | `.ic.scaled` holds a selected icon one step larger with the heavy stroke, inside its own box; never the only sign of selection |
| sf-symbols-28: Pulse: opacity varies over time on annotated layers to show ongoing activity. | reference/apple-foundations/sf-symbols.md | yes | `.ic.pulse` fades only the enclosure (layer 2, `--l2-o`) part way, on `--d-loop`, while an activity runs; still under reduced motion |
| sf-symbols-29: Variable color animation (cumulative or iterative, autoreverse, open or closed loop) for progress or ongoing activity. | reference/apple-foundations/sf-symbols.md | yes | .ic.stepping steps the --lv2-o and --lv3-o layers in turn on --d-loop for connecting or syncing |
| sf-symbols-30: Replace: down-up for a state change, up-up for forward progression, off-up to emphasise the next state or action. | reference/apple-foundations/sf-symbols.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| sf-symbols-31: Magic Replace: animate only the changing part (slash, badge) between related icons; fall back to down-up otherwise. | reference/apple-foundations/sf-symbols.md | yes | Handed to the motion, icons pages (decisions.md, Hand-offs) |
| sf-symbols-32: Wiggle: move along an axis to highlight a change or a call to action people might miss. | reference/apple-foundations/sf-symbols.md | yes | `.ic.wiggle`: one short sideways move of `--line-2` on `--d-panel`, for a change people might miss |
| sf-symbols-33: Breathe: opacity and size change together to show ongoing activity like recording. | reference/apple-foundations/sf-symbols.md | yes | `.ic.breathe`: opacity and scale loop on `--d-loop` for a live state such as recording, beside its status word |
| sf-symbols-34: Rotate: whole icon or a part rotates to show a task in progress. | reference/apple-foundations/sf-symbols.md | yes | `.ic.spin`: rotation on `--d-loop` with `--ease-linear` while a task is in progress, for an icon such as refresh |
| sf-symbols-35: Draw On / Draw Off: draw along a path to show progress or reinforce direction. | reference/apple-foundations/sf-symbols.md | yes | .ic.draw draws the strokes on with stroke-dashoffset on --d-panel |
| sf-symbols-36: Apply animations judiciously; too many overwhelm and distract. | reference/apple-foundations/sf-symbols.md | yes | decisions.md, Icons: an effect plays only for its one stated reason, never for decoration |
| sf-symbols-37: Each animation must have a clear purpose and an unambiguous reading. | reference/apple-foundations/sf-symbols.md | yes | decisions.md, Icons: each effect class has one purpose |
| sf-symbols-38: Use animations to communicate efficiently in little space. | reference/apple-foundations/sf-symbols.md | yes | decisions.md, Icons: effects replace a sentence of feedback in little space |
| sf-symbols-39: Match animations to the app's tone and brand. | reference/apple-foundations/sf-symbols.md | yes | decisions.md, Icons: effects are short and plain, on the system motion tokens |
| sf-symbols-40: Draw new icons from an existing one as a template. | reference/apple-foundations/sf-symbols.md | yes | decisions.md, Icons: a new symbol starts from an existing one on the 16 grid |
| sf-symbols-41: Don't customise symbols depicting Apple products. | reference/apple-foundations/sf-symbols.md | yes | decisions.md, Icons: third-party marks are used as supplied, never redrawn |
| sf-symbols-42: Annotate each layer with a colour or a hierarchy level. | reference/apple-foundations/sf-symbols.md | yes | Layer parts in sprite.html read --l1-c, --l2-o and --l2-c; the frame is layer 2, the glyph layer 1 |
| sf-symbols-43: Custom icons match the set in level of detail, optical weight, alignment, position and perspective; simple, recognisable, inclusive and directly related to their meaning. | reference/apple-foundations/sf-symbols.md | yes | sprite.html holds one angular set with the same detail, weight and 16 grid |
| sf-symbols-44: Use negative side margins so badged, wider icons still align horizontally; name margins by configuration. | reference/apple-foundations/sf-symbols.md | yes | .ic.badged lets a badge overflow the base icon box so stacks still align |
| sf-symbols-45: Prepare layers for animation: z-order sets variable color order; group related layers. | reference/apple-foundations/sf-symbols.md | yes | decisions.md, Icons: paths in animation order, related paths grouped |
| sf-symbols-46: Test every animation on custom icons; draw whole shapes and use an erase layer instead of cutouts. | reference/apple-foundations/sf-symbols.md | yes | decisions.md, Icons: whole shapes with a mask for gaps, not cut paths |
| sf-symbols-47: Don't bake enclosures or badges into icons; build them from shared components. | reference/apple-foundations/sf-symbols.md | yes | Enclosures are shared parts (i-frame, i-octagon) placed with use, never redrawn in each icon |
| sf-symbols-48: Give custom icons alternative text for VoiceOver. | reference/apple-foundations/sf-symbols.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| sf-symbols-49: Don't design replicas of Apple products. | reference/apple-foundations/sf-symbols.md | yes | sprite.html has no device-replica icons |

## spatial-layout (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| spatial-layout-04: People use distance, occlusion and shadow as depth cues; the system adds colour temperature, reflections and shadow to virtual content. | reference/apple-foundations/spatial-layout.md | yes | `--depth-flat`, `-card`, `-raised`, `-overlay`; decisions.md, Elevation |
| spatial-layout-05: Add small amounts of depth throughout the interface, even in standard windows, so it looks more natural. | reference/apple-foundations/spatial-layout.md | yes | Four `--depth-*` levels and `--material-*` on bars, sidebars, menus; flat where none is needed |
| spatial-layout-07: Provide visual cues that accurately communicate the depth of content; missing or conflicting cues cause visual discomfort. | reference/apple-foundations/spatial-layout.md | yes | decisions.md, Elevation table assigns each item one level; menus on raised, dialog alone on overlay |
| spatial-layout-08: Use depth to communicate hierarchy: when a sheet appears over a window, the window recedes and the sheet comes forward; people notice changes in depth. | reference/apple-foundations/spatial-layout.md | yes | `.c-dialog` on `--depth-overlay` over `.scrim-frame` with `--scrim` and `--scrim-blur` |
| spatial-layout-09: In general, avoid adding depth to text; text that appears to hover above its background is hard to read. | reference/apple-foundations/spatial-layout.md | yes | No `text-shadow` anywhere in tokens-components.css; legibility from contrast |
| spatial-layout-10: Make sure depth adds value: use it for large, important elements (tab bar, toolbar over a window), not small objects (a button's symbol); review how often different depths are used, since each change forces refocusing. | reference/apple-foundations/spatial-layout.md | yes | decisions.md, Elevation table: levels go on bars, panels, cards, dialogs; `.ic` has no shadow |
| spatial-layout-18: Include enough space around interactive components so they are easy to look at and the hover effect does not crowd other content: regular buttons with centers at least 60 points apart and 16 points or more between them; controls must not overlap other interactive elements or views. | reference/apple-foundations/spatial-layout.md | yes | decisions.md, States: nothing moves or resizes on state change; `.row` gap `--s3` |

## typography (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| typography-01: Use sizes most people read easily: macOS default 13 pt, minimum 10 pt (iOS 17/11); go larger with thin weights. | reference/apple-foundations/typography.md | yes | `--type-body` 0.8125rem (13 px), `--type-caption` 0.75rem floor; no weight under 400 |
| typography-02: Test legibility in different contexts; fix with larger size, more contrast or a legibility-tuned face. | reference/apple-foundations/typography.md | yes | Handed to the typography, accessibility pages (decisions.md, Hand-offs) |
| typography-03: Give text over busy content a visible background shape. | reference/apple-foundations/typography.md | yes | `.c-material.thick` backs text over busy or bright content; `.c-material.clear` with `--on-ink` backs text over dark media; cut corners |
| typography-04: Avoid light weights; prefer Regular, Medium, Semibold, Bold; avoid Ultralight, Thin, Light. | reference/apple-foundations/typography.md | yes | `--weight-text` 400 to `--weight-title` 700; `--weight-figure` 700; nothing below 400 |
| typography-05: Use weight, size and colour for hierarchy, and keep the hierarchy when text size changes. | reference/apple-foundations/typography.md | yes | `--type-*` tokens in rem; `.c-text-*` classes |
| typography-06: Minimise the number of typefaces, even in a customised interface. | reference/apple-foundations/typography.md | yes | `--face-text`, `--face-figure`, `--face-code` |
| typography-07: Prioritise important content when text size changes; tab titles need not grow. | reference/apple-foundations/typography.md | yes | Handed to the tabs, nav-bar pages (decisions.md, Hand-offs) |
| typography-08: System families: a sans (SF) with a mono variant, and a serif (NY) that pairs with it. | reference/apple-foundations/typography.md | yes | `--face-text` Archivo, `--face-code` Plex Mono, `--face-figure` Big Shoulders; no serif token |
| typography-10: Use variable fonts and optical sizing, so glyphs adapt to point size. | reference/apple-foundations/typography.md | yes | `--wdth-text` 100 and `--wdth-heading` 112 via `font-variation-settings`; tracking tokens tune per style |
| typography-11: Weights span Ultralight to Black; widths include Condensed and Expanded; symbols use matching weights. | reference/apple-foundations/typography.md | yes | `--stroke-icon`, `--stroke-icon-sm`, `--stroke-icon-lg`, `.ic.heavy`; decisions.md, Icons |
| typography-12: Use symbols inline with text to convey a concept; they align with text at all weights and sizes. | reference/apple-foundations/typography.md | yes | `--size-icon*` in rem; `.ic` centred in flex rows; `.c-msg .ic` offsets by `1lh` |
| typography-13: A text style defines weight, size and leading; body for multi-line reading, headline to set a heading apart; together a hierarchy that scales. | reference/apple-foundations/typography.md | yes | `.c-text-*` classes set face, size, weight, leading together from tokens |
| typography-14: Use the built-in text styles for a consistent hierarchy and text scaling. | reference/apple-foundations/typography.md | yes | decisions.md, Fixes: every font size in the class file is a `--type-*` token |
| typography-15: Modify text styles with traits: bold for another level; loose leading for wide columns and long passages; tight leading where height is constrained; never tight leading for three or more lines. | reference/apple-foundations/typography.md | yes | --leading-loose and --leading-tight with .loose and .tight on the text classes; tight is for one or two lines |
| typography-16: Don't embed system fonts; reach them through the platform. | reference/apple-foundations/typography.md | yes | The faces load from a font service with font-display swap; --face-* end in system fallbacks; no system font is embedded |
| typography-17: Tracking adjusts per point size; apply it in mockups. | reference/apple-foundations/typography.md | yes | Tracking per size in em: `--tracking-title` +0.008em, `--tracking-heading` -0.012em, `--tracking-subsection` -0.02em, `--tracking-text` 0, `--tracking-caption` +0.01em |
| typography-18: Custom fonts must be legible; follow the minimum sizes per style and weight. | reference/apple-foundations/typography.md | yes | decisions.md, Type: nothing below 12 px; `--type-caption` is the floor |
| typography-19: Custom fonts must support accessibility features such as text scaling and Bold Text. | reference/apple-foundations/typography.md | yes | `font-synthesis: none` on body; `--weight-text-em`, `--weight-label-em`; rem sizes |
| typography-21: Meaningful icons grow as text size grows. | reference/apple-foundations/typography.md | yes | `--size-icon-sm`, `--size-icon`, `--size-icon-lg` in rem |
| typography-22: Minimise truncation at large sizes; don't truncate in scrollable regions unless the rest can be opened; let labels wrap. | reference/apple-foundations/typography.md | yes | Handed to the typography, tooltip, data-table pages (decisions.md, Hand-offs) |
| typography-24: Keep the information hierarchy consistent at any font size; primary elements stay at the top. | reference/apple-foundations/typography.md | yes | Handed to the typography, layout pages (decisions.md, Hand-offs) |
| typography-25: Emphasized weights per style are medium, semibold, bold or heavy. | reference/apple-foundations/typography.md | yes | `--weight-text-em` 600, `--weight-label-em` 600, per role in `.c-text-*.em` |
| typography-26: macOS text styles: Large Title 26/32 Regular, Title 1 22/26, Title 2 17/22, Title 3 15/20, Headline 13/16 Bold, Body 13/16, Callout 12/15, Subheadline 11/14, Footnote 10/13, Caption 1 10/13, Caption 2 10/13 Medium. | reference/apple-foundations/typography.md | yes | decisions.md, Type: roles from the macOS styles in rem (26, 22, 17, 13, 12); body and label leading 1.25 as 13 on 16; headings at their emphasised weight (typography-25); tracking per size |
| typography-27: iOS default (Large) text styles: Large Title 34/41 down to Caption 2 11/13, Body 17/22. | reference/apple-foundations/typography.md | yes | `--type-reading` 16 px, `--leading-reading`, `.c-text-reading` |
| typography-28: Tracking per size: positive below 12 pt (+41/1000 em at 6 pt), 0 at 12 pt, most negative near 17 to 20 pt (-26/1000 em at 17 pt), positive again from 24 pt, 0 from 80 pt. | reference/apple-foundations/typography.md | yes | `--tracking-caption` positive at 12 px, `--tracking-subsection` and `--tracking-heading` negative at 17 and 22, `--tracking-title` positive at 26 and 32 |
| typography-29: Dynamic Type size tables (xSmall to xxxLarge, AX1 to AX5) scale every style together. | reference/apple-foundations/typography.md | yes | Every `--type-*` token is rem, one scale; decisions.md, Type |
| typography-30: macOS: SF Pro is the system font; no Dynamic Type. | reference/apple-foundations/typography.md | yes | `--face-text` Archivo as the system text face; rem sizes |
| typography-31: Use dynamic font variants to match text in standard controls: control content, label, menu, menu bar, message, palette, title bar, tool tips, user document text, user fixed-pitch text, bold system, system. | reference/apple-foundations/typography.md | yes | Roles `.c-text-label`, `-body`, `-caption`, `-code` cover control, menu, tooltip and code text |
| typography-34: Maximise the contrast between text and its container background. (also visionOS: Maximize the contrast between text and the background of its container) | reference/apple-foundations/typography.md | yes | `--text` and `--text-muted` on `--surface` and `--ground`; decisions.md, Colour |
| typography-35: Text not on a background: make it bold rather than adding shadows for contrast. (also visionOS: If you need to display text that's not on a background, consider making it bold to improve legibility) | reference/apple-foundations/typography.md | yes | No `text-shadow` in the CSS; `.c-material.clear` backing for text over images |

## undo-and-redo (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| undo-and-redo-02: Show the result of an undo or redo; if the affected area is offscreen, scroll to it or highlight it. | reference/apple-foundations/undo-and-redo.md | yes | Handed to the interaction, messages pages (decisions.md, Hand-offs) |

## workouts (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| workouts-08: Make text legible in motion: large font sizes, high-contrast colours, most important information easiest to read. | reference/apple-foundations/workouts.md | yes | `.c-text-figure` (`--face-figure`, `--type-figure` 40 px); text tokens 4.5:1 on `--ground`, decisions.md, Colour and Type |

## writing (Apple)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| writing-08: Choose a capitalization style per UI element type (title case formal, sentence case casual) and apply it everywhere. | reference/apple-foundations/writing.md | yes | Handed to the writing page (decisions.md, Hand-offs) |

## accessibility-designing-color-contrast (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| accessibility-designing-color-contrast-01: Use colour and contrast to help people see content, find the right element and understand actions. | reference/material-foundations/accessibility-designing-color-contrast.md | yes | Hueless greys plus `--accent`; decisions.md, Colour |
| accessibility-designing-color-contrast-02: Choose primary, secondary and accent colours for usability, not only mood. | reference/material-foundations/accessibility-designing-color-contrast.md | yes | `--accent` limited to five jobs (comment in :root); decisions.md, Colour |
| accessibility-designing-color-contrast-03: Measure contrast as a W3C luminance ratio (1:1 to 21:1). | reference/material-foundations/accessibility-designing-color-contrast.md | yes | Handed to the accessibility page (decisions.md, Hand-offs) |
| accessibility-designing-color-contrast-04: Small text at least 4.5:1 against its background. | reference/material-foundations/accessibility-designing-color-contrast.md | yes | decisions.md, Colour lists each text token with its contrast; `--text` and `--text-muted` keep 4.5:1 on every surface and on the thick role materials over any content |
| accessibility-designing-color-contrast-05: Large text (14 pt bold / 18 pt regular and up) and graphics at least 3:1. | reference/material-foundations/accessibility-designing-color-contrast.md, reference/apple-foundations/accessibility.md | yes | decisions.md, Colour: every text token holds 4.5:1; `--rule-strong` gives 3:1 for edges |
| accessibility-designing-color-contrast-06: Disabled states need not meet contrast requirements. | reference/material-foundations/accessibility-designing-color-contrast.md | yes | `.c-btn:disabled` uses `--disabled-text`, no hover layer and `cursor: not-allowed` |
| accessibility-designing-color-contrast-07: Clustered non-text elements (button containers in a group) need 3:1 between container and background. | reference/material-foundations/accessibility-designing-color-contrast.md | yes | `--rule-strong` is 3:1 on white for field, checkbox and secondary button edges; decisions.md, Colour |
| accessibility-designing-color-contrast-10: Provide a higher-contrast variant when the person asks for more contrast. | reference/material-foundations/accessibility-designing-color-contrast.md, reference/apple-foundations/accessibility.md | yes | `@media (prefers-contrast: more)` block |

## accessibility-designing-elements (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| accessibility-designing-elements-01: Icon-only or low-context buttons have an accessible label. | reference/material-foundations/accessibility-designing-elements.md | yes | Handed to the button, tooltip pages (decisions.md, Hand-offs) |
| accessibility-designing-elements-04: Meaningful icons (status icons) have a label. | reference/material-foundations/accessibility-designing-elements.md | yes | `.c-status` and `.c-msg` pair a visible word with the icon |
| accessibility-designing-elements-11: Icon labels describe purpose, not appearance ("Search", not "magnifying glass"). | reference/material-foundations/accessibility-designing-elements.md | yes | Handed to the shape, icons pages (decisions.md, Hand-offs) |
| accessibility-designing-elements-12: Do: name the task and input method ("Voice search"). Don't: name the object ("Microphone"). | reference/material-foundations/accessibility-designing-elements.md | yes | Handed to the writing page (decisions.md, Hand-offs) |
| accessibility-designing-elements-14: Decorative icons and images are hidden from AT. | reference/material-foundations/accessibility-designing-elements.md | yes | Handed to the icons, images pages (decisions.md, Hand-offs) |
| accessibility-designing-elements-15: Every interactive element has a role: native element first, ARIA role where HTML has none. | reference/material-foundations/accessibility-designing-elements.md | yes | `.c-check`, `.c-radio`, `.c-switch`, `.c-select`, `.c-input` style native elements |

## accessibility-designing-flow (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| accessibility-designing-flow-01: Every goal is achievable without mouse or touch, using Tab, arrows and common keys. | reference/material-foundations/accessibility-designing-flow.md | yes | Native elements plus `:focus-visible` ring on every interactive element |
| accessibility-designing-flow-04: Keep components' built-in key traversal unless a custom component needs otherwise. | reference/material-foundations/accessibility-designing-flow.md | yes | Classes style native elements, so built-in traversal stays |
| accessibility-designing-flow-13: Group related elements into one tab stop and traverse within by arrows (roving focus). | reference/material-foundations/accessibility-designing-flow.md | yes | Handed to the tabs, top-bar pages (decisions.md, Hand-offs) |

## accessibility-designing-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| accessibility-designing-overview-03: Show visible focus on controls in every state, and document the keys (Tab to focus; Space or Enter to toggle a switch). | reference/material-foundations/accessibility-designing-overview.md | yes | Handed to the switch page (decisions.md, Hand-offs) |
| accessibility-designing-overview-04: Use standard platform controls and semantic HTML so assistive technology works without extra code. | reference/material-foundations/accessibility-designing-overview.md | yes | `.c-*` classes style native `button`, `input`, `select`, `a`; decisions.md, Component classes |

## accessibility-designing-structure (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| accessibility-designing-structure-01: Mark importance with several cues together (colour, shape, text, motion), never one. | reference/material-foundations/accessibility-designing-structure.md | yes | decisions.md opening rules: status icon plus word plus colour; nav current adds weight and icon stroke |
| accessibility-designing-structure-02: Show what is available with visual feedback (labels, colours, icons). | reference/material-foundations/accessibility-designing-structure.md | yes | State layers `--layer-hover`, `-pressed`, `-focus`; decisions.md, States |
| accessibility-designing-structure-16: Headings follow content hierarchy, not visual styling. | reference/material-foundations/accessibility-designing-structure.md | yes | `.c-text-*` classes are separate from `h1` to `h3` rules; decisions.md, Type |
| accessibility-designing-structure-21: A target extends beyond the visible element (24 icon in a larger target). | reference/material-foundations/accessibility-designing-structure.md | yes | `.c-btn.icon` 32 px and `.sm` 28 px around a 16 px `.ic` |
| accessibility-designing-structure-23: Pointer targets at least 44 x 44 dp. | reference/material-foundations/accessibility-designing-structure.md, reference/apple-foundations/accessibility.md | yes | `--size-control-sm` 28, `--size-row-compact` 32, `--size-row` 40 |
| accessibility-designing-structure-24: Larger targets suit a wider range of people. | reference/material-foundations/accessibility-designing-structure.md | yes | `--size-row` 40 px is the base; `--size-row-compact` 32 px is opt-in |
| accessibility-designing-structure-25: Separate targets by 8 dp or more. | reference/material-foundations/accessibility-designing-structure.md, reference/apple-foundations/accessibility.md | yes | `--s3` 12 px and `--s5` 24 px; `.row` gap `--s3`; nothing under `--s2` |

## accessibility-overview-assistive-technology (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| accessibility-overview-assistive-technology-02: An interactive icon's target extends beyond its visible bounds. | reference/material-foundations/accessibility-overview-assistive-technology.md | yes | `.c-btn.icon.sm` is 28 px around a 16 px glyph |
| accessibility-overview-assistive-technology-03: Support linear keyboard (and directional controller) movement between selections. | reference/material-foundations/accessibility-overview-assistive-technology.md | yes | Native elements in tab order with `:focus-visible` ring |

## accessibility-writing-best-practices (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| accessibility-writing-best-practices-08: Essential information in informative images meets 4.5:1 for small text and 3:1 for large text and graphics. | reference/material-foundations/accessibility-writing-best-practices.md, reference/apple-foundations/accessibility.md | yes | decisions.md, Colour: all text tokens 4.5:1; chart series 6 only with a direct label |
| accessibility-writing-best-practices-09: Purely decorative parts of an illustration need not meet contrast. | reference/material-foundations/accessibility-writing-best-practices.md | yes | Handed to the images page (decisions.md, Hand-offs) |

## accessibility-writing-text-resizing (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| accessibility-writing-text-resizing-01: Support at least a 200% text increase. | reference/material-foundations/accessibility-writing-text-resizing.md | yes | `--type-*` tokens in rem; decisions.md, Type |
| accessibility-writing-text-resizing-02: Text and line height scale proportionally with the scale value. | reference/material-foundations/accessibility-writing-text-resizing.md | yes | `--type-*` in rem and unitless `--leading-*` tokens |
| accessibility-writing-text-resizing-03: Component padding stays at 1x when text grows. | reference/material-foundations/accessibility-writing-text-resizing.md | yes | Padding uses `--s1` to `--s8` in px, not rem |
| accessibility-writing-text-resizing-04: Spacing between elements inside a component stays at 1x. | reference/material-foundations/accessibility-writing-text-resizing.md | yes | Inner gaps use `--s*` px tokens |
| accessibility-writing-text-resizing-06: Scaled size = default size x scale (14 at 1x is 28 at 2x). | reference/material-foundations/accessibility-writing-text-resizing.md | yes | Follows from `--type-*` in rem |
| accessibility-writing-text-resizing-07: Don't resize components without text (icon buttons, checkboxes, radios, progress). | reference/material-foundations/accessibility-writing-text-resizing.md | yes | `--size-check`, `--size-progress`, `--size-control-*` in px; icon glyphs rem per decisions.md, Icons |
| accessibility-writing-text-resizing-08: Design for large type: larger text helps focus and avoids overwhelm. | reference/material-foundations/accessibility-writing-text-resizing.md | yes | `--size-row` 40 px is the default density |

## accessibility-writing-text-truncation (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| accessibility-writing-text-truncation-01: Information is always available, even when text is truncated or wrapped. | reference/material-foundations/accessibility-writing-text-truncation.md | yes | Handed to the writing, text-styles pages (decisions.md, Hand-offs) |
| accessibility-writing-text-truncation-03: Content, meaning and function are kept when people change type settings. | reference/material-foundations/accessibility-writing-text-truncation.md | yes | Handed to the accessibility page (decisions.md, Hand-offs) |
| accessibility-writing-text-truncation-04: Wrap text when it is critical or when there is space. | reference/material-foundations/accessibility-writing-text-truncation.md | yes | Handed to the text-styles page (decisions.md, Hand-offs) |

## color-advanced-adjust-existing-colors (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| color-advanced-adjust-existing-colors-01: Define your own static baseline scheme from brand input colours, deriving the standard roles from them. | reference/material-foundations/color-advanced-adjust-existing-colors.md | yes | `:root` palette: `--accent` set from magenta, hueless greys |
| color-advanced-adjust-existing-colors-02: Inputs go in the right category: primary and tertiary prominent (tertiary a hue shift); secondary, neutral variant and neutral share primary's hue with falling chroma. | reference/material-foundations/color-advanced-adjust-existing-colors.md, reference/apple-foundations/color.md | yes | One accent set; greys hueless; no secondary or tertiary hue in `:root` |
| color-advanced-adjust-existing-colors-03: If the standard roles fall short, add custom roles rather than bending existing ones. | reference/material-foundations/color-advanced-adjust-existing-colors.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-advanced-adjust-existing-colors-04: Define a custom dynamic scheme by setting hue and chroma per colour group and generating values. | reference/material-foundations/color-advanced-adjust-existing-colors.md | yes | Greys hueless, one accent hue, one hue per status, set by hand in `:root` |
| color-advanced-adjust-existing-colors-05: Role tones are chosen first for contrast; a colour's look is adjusted only without harming contrast. | reference/material-foundations/color-advanced-adjust-existing-colors.md | yes | decisions.md, Colour: status values chosen for lightness gap and 4.5:1 before look |
| color-advanced-adjust-existing-colors-06: Use colour fidelity (match the input colour's tone) when the derived tone loses the intended look; try it on and off. | reference/material-foundations/color-advanced-adjust-existing-colors.md | yes | `--accent` #B0135F is the brand tone; `--accent-subtle` and `--accent-strong` around it |
| color-advanced-adjust-existing-colors-07: After any tone change, always pair a background with its own "on" foreground. | reference/material-foundations/color-advanced-adjust-existing-colors.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-advanced-adjust-existing-colors-08: Harmonise static colours toward the primary hue, within a limit that keeps their meaning (warmer or cooler, never another colour). | reference/material-foundations/color-advanced-adjust-existing-colors.md | yes | decisions.md, Colour: status hues keep their names, checked under deuteranopia simulation |
| color-advanced-adjust-existing-colors-09: Check harmonised colours under every scheme they may meet. | reference/material-foundations/color-advanced-adjust-existing-colors.md | yes | Handed to the colour, accessibility pages (decisions.md, Hand-offs) |
| color-advanced-adjust-existing-colors-10: Never harmonise colours that must stay exactly the same, such as brand colours. | reference/material-foundations/color-advanced-adjust-existing-colors.md | yes | `--accent` unshifted; `:root` holds no third-party logo colours |

## color-advanced-apply-colors (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| color-advanced-apply-colors-01: Start from one consistent foundation scheme for the whole app. | reference/material-foundations/color-advanced-apply-colors.md | yes | The one static `:root` palette (`color-scheme: light`) |
| color-advanced-apply-colors-02: Map content-derived colour roles onto contained spaces next to content. | reference/material-foundations/color-advanced-apply-colors.md, reference/apple-foundations/color.md | yes | decisions.md, Materials: content never takes a material; chrome hueless; no content-derived roles |
| color-advanced-apply-colors-03: Let the app's structure suggest contained areas where extra colour can live. | reference/material-foundations/color-advanced-apply-colors.md | yes | Only `--chart-1` to `--chart-6` add colour; `.c-card` and `.c-panel` use greys |
| color-advanced-apply-colors-04: Use colour to add hierarchy and draw attention to the main content among many actions. | reference/material-foundations/color-advanced-apply-colors.md, reference/apple-foundations/color.md | yes | decisions.md, Fixes: accent kept to its five jobs; hierarchy from type and grey levels |
| color-advanced-apply-colors-06: Full-screen content colour to immerse users in media or purchase flows. | reference/material-foundations/color-advanced-apply-colors.md, reference/apple-foundations/color.md | yes | `--ground` page background hueless; no full-screen colour token |
| color-advanced-apply-colors-08: Limit a screen to two schemes from different source types. | reference/material-foundations/color-advanced-apply-colors.md | yes | One scheme in `:root`: greys, `--accent`, status, `--chart-*` inside charts |
| color-advanced-apply-colors-09: Never replace semantic colours (red error, green success) with other colour; keep conventional meanings. | reference/material-foundations/color-advanced-apply-colors.md | yes | `--danger`, `--success`, `--warning`, `--info` mean status only; `.c-status` pairs icon and word |
| color-advanced-apply-colors-10: Remap colour on a component only to improve function (such as contrast) or style, and colour custom components from roles. | reference/material-foundations/color-advanced-apply-colors.md | yes | decisions.md, Component classes: remaps (danger button outlined) noted; classes use role tokens |
| color-advanced-apply-colors-11: Pick a role by how the colour is used: a component background takes surface, its text and icons on-surface. | reference/material-foundations/color-advanced-apply-colors.md | yes | Backgrounds `--surface`, `--ground`, `--sunken`; text and icons `--text`, `--text-muted` |
| color-advanced-apply-colors-12: Use only pairs that meet contrast: each "on-" role is guaranteed against its partner; check any other pair. | reference/material-foundations/color-advanced-apply-colors.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-advanced-apply-colors-13: Contrast minimums 4.5:1 for small text, 3:1 for large text. | reference/material-foundations/color-advanced-apply-colors.md, reference/apple-foundations/dark-mode.md | yes | decisions.md, Colour: 4.5:1 for text, `--rule-strong` 3:1 for boundaries |
| color-advanced-apply-colors-15: Always apply roles, never static hex or raw palette values; if no role fits, define or adjust a role. | reference/material-foundations/color-advanced-apply-colors.md | yes | No raw colour outside `:root` (checks/tokens.py); classes use tokens |

## color-advanced-define-new-colors (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| color-advanced-define-new-colors-01: Extend the scheme with extra colours rather than ad-hoc values. | reference/material-foundations/color-advanced-define-new-colors.md | yes | Named tokens in `:root` (`--on-ink`, `--danger-strong` added) |
| color-advanced-define-new-colors-02: A new colour is generated from one reference colour as four roles: main, on-main, container, on-container, following the accent's conventions. | reference/material-foundations/color-advanced-define-new-colors.md | yes | `--success` and `--success-subtle`, `--danger`, `--danger-strong`, `--danger-subtle`, built like the accent set |
| color-advanced-define-new-colors-04: Semantic colours (success and the like) are static: they never change with the scheme. | reference/material-foundations/color-advanced-define-new-colors.md | yes | Status tokens fixed in `:root`; used with icon and word |
| color-advanced-define-new-colors-05: New colours must work with user-controlled contrast. | reference/material-foundations/color-advanced-define-new-colors.md, reference/apple-foundations/color.md | yes | `prefers-contrast: more` block sets text-muted, accent and status tokens |
| color-advanced-define-new-colors-06: If derived colours look wrong, toggle colour fidelity to keep the input's tone. | reference/material-foundations/color-advanced-define-new-colors.md | yes | Values by hand in `:root`; `--accent` #B0135F held at the brand tone |
| color-advanced-define-new-colors-07: Use the supplied red error colour; don't define another semantic red. | reference/material-foundations/color-advanced-define-new-colors.md | yes | `--danger` the only red; `--danger-strong` and `--danger-subtle` are its steps |
| color-advanced-define-new-colors-08: Harmonise static colours slightly toward the primary hue, without changing their meaning. | reference/material-foundations/color-advanced-define-new-colors.md | yes | decisions.md, Colour: status hues keep their names and pass deuteranopia check |
| color-advanced-define-new-colors-09: Colours tied to literal sources (brand colours, real-world signage) stay fully static and are never harmonised. | reference/material-foundations/color-advanced-define-new-colors.md | yes | `--accent` never shifted; no brand or logo colours in `:root` |
| color-advanced-define-new-colors-10: Define a custom role only when existing roles and static colours can't do the job. | reference/material-foundations/color-advanced-define-new-colors.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-advanced-define-new-colors-11: A custom role names its palette and a reference tone (for each theme). | reference/material-foundations/color-advanced-define-new-colors.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-advanced-define-new-colors-12: A custom role states its pairings: which roles it sits on or under, and any tone gap it must keep. | reference/material-foundations/color-advanced-define-new-colors.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-advanced-define-new-colors-13: Custom pairs meet contrast minimums; a graphic role needs 3:1 against its container (e.g. primary tone 50 on primary container). | reference/material-foundations/color-advanced-define-new-colors.md, reference/apple-foundations/dark-mode.md | yes | decisions.md, Colour: 3:1 for `--rule-strong`, 4.5:1 for text on `--ground` |
| color-advanced-define-new-colors-14: Generate role values in code from the role definitions (Material Color Utilities) for each condition such as contrast level. | reference/material-foundations/color-advanced-define-new-colors.md | yes | Values written in `:root` and the `prefers-contrast: more` block; no generator |

## color-advanced-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| color-advanced-overview-01: Treat colour customisation as one of three actions: apply existing roles in new places, define new colours, or adjust existing ones; choose the lightest that works. | reference/material-foundations/color-advanced-overview.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-advanced-overview-02: The scheme has a fixed set of standard roles (26+) that customisations extend rather than replace. | reference/material-foundations/color-advanced-overview.md | yes | `:root` colour tokens are the standard set (surfaces, text, accent, status) |
| color-advanced-overview-03: Semantic colours are defined as static colours that never change with the scheme. | reference/material-foundations/color-advanced-overview.md | yes | `--info`, `--success`, `--warning`, `--danger`, `--neutral` fixed in `:root` |

## color-choosing-a-scheme (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| color-choosing-a-scheme-01: Treat the colour scheme as all colours, roles and relationships together, documented as one whole. | reference/material-foundations/color-choosing-a-scheme.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-choosing-a-scheme-02: Choose a static scheme for enterprise or brand-uniform products where personalised colour adds nothing. | reference/material-foundations/color-choosing-a-scheme.md | yes | One static scheme in `:root`, `color-scheme: light`: hueless greys plus `--accent` |
| color-choosing-a-scheme-03: Even a static scheme must still meet contrast and support people who need more of it. | reference/material-foundations/color-choosing-a-scheme.md, reference/apple-foundations/color.md | yes | `@media (prefers-contrast: more)` block; decisions.md, Colour |
| color-choosing-a-scheme-04: Map roles to components first, so the mapping holds whatever the colour values become. | reference/material-foundations/color-choosing-a-scheme.md | yes | Classes read `var(--...)` tokens only, so a value change needs no class change |
| color-choosing-a-scheme-05: Check the mock-ups across a range of source colours before shipping a dynamic scheme. | reference/material-foundations/color-choosing-a-scheme.md | yes | Handed to the accessibility page (decisions.md, Hand-offs) |
| color-choosing-a-scheme-06: Use dynamic colour for personalisation, wallpaper-following colour and in-app contrast choice. | reference/material-foundations/color-choosing-a-scheme.md | yes | Static: only `prefers-contrast` and `prefers-reduced-transparency` blocks vary tokens |

## color-dynamic-choosing-a-source (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| color-dynamic-choosing-a-source-01: Choose the colour source by what matters most in the product: brand consistency, user preference or content. | reference/material-foundations/color-dynamic-choosing-a-source.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-dynamic-choosing-a-source-03: Use content-based colour only for contained elements next to the source image. | reference/material-foundations/color-dynamic-choosing-a-source.md | yes | decisions.md, Materials: content never takes a material; `.c-surface` hueless |
| color-dynamic-choosing-a-source-04: Whatever the source, the scheme it yields must be accessible. | reference/material-foundations/color-dynamic-choosing-a-source.md | yes | decisions.md, Colour: palette checked pair by pair for contrast |
| color-dynamic-choosing-a-source-05: When combining sources, start from one foundation scheme and add the second on top. | reference/material-foundations/color-dynamic-choosing-a-source.md | yes | One foundation `:root`; additions extend it (`--on-ink`, `--danger-strong`) |

## color-dynamic-content-based-source (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| color-dynamic-content-based-source-01: Take a scheme's source colour from in-app imagery by quantisation. | reference/material-foundations/color-dynamic-content-based-source.md, reference/apple-foundations/color.md | yes | decisions.md, Materials: no colour from images; `.c-material.clear` takes `--on-ink` |
| color-dynamic-content-based-source-04: Assign each role a tone of the source so contrast holds whatever the source. | reference/material-foundations/color-dynamic-content-based-source.md | yes | `--accent`, `--accent-strong`, status tokens each tuned to a contrast pair (decisions.md, Colour) |

## color-dynamic-user-generated-source (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| color-dynamic-user-generated-source-02: Pick one source colour and assign a tone of it to each colour role. | reference/material-foundations/color-dynamic-user-generated-source.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-dynamic-user-generated-source-03: Design with colour roles, not hex values; roles are chosen by emphasis, container type and relationship to other elements. | reference/material-foundations/color-dynamic-user-generated-source.md | yes | Classes use role tokens; `:root` groups neutrals, accent, status, chart |
| color-dynamic-user-generated-source-04: Generate state-layer colours with the scheme. | reference/material-foundations/color-dynamic-user-generated-source.md | yes | `--state-hover`, `--state-pressed`, `--layer-hover`, `--layer-pressed` beside the palette |
| color-dynamic-user-generated-source-05: Replace every leftover hex or off-role colour until none remain. | reference/material-foundations/color-dynamic-user-generated-source.md | yes | checks/tokens.py rejects raw colour outside `:root` |
| color-dynamic-user-generated-source-06: Test the design across a range of source colours. | reference/material-foundations/color-dynamic-user-generated-source.md | yes | Handed to the accessibility page (decisions.md, Hand-offs) |
| color-dynamic-user-generated-source-07: Ship through the platform's theming code (MDC-Android). | reference/material-foundations/color-dynamic-user-generated-source.md | yes | CSS custom properties in tokens-components.css `:root` |

## color-resources (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| color-resources-01: Generate the scheme, its contrast checks and its tokens from one tool, so design and code share the same values. | reference/material-foundations/color-resources.md | yes | `:root` of tokens-components.css is the one source; checks/tokens.py reads it |
| color-resources-02: Check contrast as part of building the scheme, not afterwards. | reference/material-foundations/color-resources.md | yes | decisions.md, Colour records contrast and deuteranopia checks on each changed colour |

## color-roles (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| color-roles-01: Every component, custom ones included, maps to colour roles. | reference/material-foundations/color-roles.md | yes | Component classes use role tokens only |
| color-roles-02: Every role is a design token shared by design and code. | reference/material-foundations/color-roles.md | yes | `:root` in tokens-components.css |
| color-roles-03: Role pairs give at least 3:1 contrast. | reference/material-foundations/color-roles.md, reference/apple-foundations/accessibility.md | yes | decisions.md, Colour: text 4.5:1 on `--ground`, `--rule-strong` 3:1 |
| color-roles-04: Surface roles are for backgrounds and large low-emphasis areas. | reference/material-foundations/color-roles.md | yes | `--ground` page, `--surface` cards, `--sunken` insets |
| color-roles-05: Container roles fill foreground elements and are never used for text or icons. | reference/material-foundations/color-roles.md | yes | `--accent-subtle`, `--danger-subtle`, `--info-subtle` used as fills (`.c-msg`, `.c-banner`) |
| color-roles-06: An "on" role is the text and icon colour for its paired fill, and only for it. | reference/material-foundations/color-roles.md | yes | `--on-accent` on `--accent`; `--accent-strong` on `--accent-subtle` (`.c-nav a[aria-current]`); `--on-ink` on `--ink` |
| color-roles-07: A "variant" role is the lower-emphasis alternative of its pair. | reference/material-foundations/color-roles.md | yes | `--text-muted` beside `--text`; `--rule` beside `--rule-strong` |
| color-roles-08: Apply colours only in their intended pairs and layering orders. | reference/material-foundations/color-roles.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-roles-09: Don't put a fill's sibling fill on it as text (primary-container text on primary; on-surface on secondary container). | reference/material-foundations/color-roles.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-roles-10: Assign accent roles by importance; be cautious changing roles for visual effect. | reference/material-foundations/color-roles.md | yes | decisions.md, Fixes: accent kept to its five jobs; link line is `--accent` |
| color-roles-11: Primary roles for the most important actions and elements (FAB, high-emphasis button, active states). | reference/material-foundations/color-roles.md | yes | `--accent` fill on primary button; current nav and `.c-table tr.sel` use accent set |
| color-roles-12: Primary: high-emphasis fill, text and icons against surface; on primary: text and icons on it. | reference/material-foundations/color-roles.md | yes | `--accent` with `--on-accent` in `:root`; `.c-btn.primary` |
| color-roles-13: Primary container: standout fill against surface for key components; on primary container for its content. | reference/material-foundations/color-roles.md | yes | `--accent-subtle` with `--accent-strong` on `.c-nav a[aria-current]`, `.c-table tr.sel` |
| color-roles-14: Secondary roles for less prominent components (tonal buttons, filter chips, selected nav icon, dismissive button). | reference/material-foundations/color-roles.md, reference/apple-foundations/color.md | yes | `.c-btn.secondary` is `--surface`, `--rule-strong` edge, `--text`; `--sunken` for tonal fills |
| color-roles-15: Tertiary roles for contrasting accents, badges, notifications, input emphasis, at the designer's discretion. | reference/material-foundations/color-roles.md, reference/apple-foundations/color.md | yes | No tertiary hue in `:root`; `--neutral` and status tokens for badges |
| color-roles-16: Error roles for error states (a wrong password in a text field). | reference/material-foundations/color-roles.md | yes | `--danger`, `--danger-subtle`, `--danger-strong`; `.c-msg.danger`, `.c-errsum` with icon and word |
| color-roles-17: Error is static: it never changes with the scheme. | reference/material-foundations/color-roles.md | yes | Status tokens fixed in `:root` |
| color-roles-18: Status colours must not rely on hue alone. | reference/material-foundations/color-roles.md, reference/apple-foundations/color.md | yes | `.c-status` pairs icon, word and colour; decisions.md, Colour lists every status pair under both simulations and says the icon and word carry them |
| color-roles-19: Surface: default background; on surface for text and icons on every surface; on surface variant for lower-emphasis text and icons. | reference/material-foundations/color-roles.md, reference/apple-foundations/color.md | yes | decisions.md, Colour mapping: `--text`, `--text-muted`, `--text-faint` |
| color-roles-20: Five surface container levels (lowest, low, default, high, highest) for hierarchy and nested containers. | reference/material-foundations/color-roles.md, reference/apple-foundations/color.md | yes | `--surface`, `--ground`, `--sunken` three levels; four `--depth-*` (decisions.md, Elevation) |
| color-roles-21: Use surface for the body and surface container for navigation. | reference/material-foundations/color-roles.md | yes | `--ground` body, `--surface` cards, `--material-sidebar` on `.c-navbar` and `.c-rail` |
| color-roles-22: Text and icons use on surface and on surface variant on every kind of surface. | reference/material-foundations/color-roles.md | yes | `--text` tokens used on `--surface`, `--ground`, `--sunken` |
| color-roles-24: Extra surface levels may join in larger layouts if applied consistently. | reference/material-foundations/color-roles.md | yes | `.c-surface` with `.sunken`, `.inverse`, `.card`, `.raised`, `.overlay` apply one set everywhere |
| color-roles-27: Inverse surface, inverse on surface and inverse primary make an element the reverse of its surroundings (snackbar). | reference/material-foundations/color-roles.md | yes | `.c-tip` on `--ink` with `--on-ink`; `.c-surface.inverse`; toasts on `--material-menu` (decisions.md, Materials) |
| color-roles-28: Outline for important boundaries such as a text field border. | reference/material-foundations/color-roles.md | yes | `--rule-strong` #8C8C8C, 3:1 on white (decisions.md, Colour) |
| color-roles-29: Outline variant for decorative elements such as dividers, and where other elements provide 4.5:1. | reference/material-foundations/color-roles.md | yes | `--rule` for dividers and card borders; `.c-divider` |
| color-roles-30: Don't use outline for dividers; use outline variant. | reference/material-foundations/color-roles.md | yes | `--rule` on `.c-divider`; `.strong` only by choice (decisions.md, Component classes) |
| color-roles-34: Add-on roles are optional; ignore them unless needed. | reference/material-foundations/color-roles.md | yes | No add-on tokens in `:root` |
| color-roles-40: Scrim is black (neutral0), shown beneath modal surfaces. | reference/material-foundations/color-roles.md | yes | `--scrim` with `--scrim-blur` behind dialogs (decisions.md, Materials) |
| color-roles-41: Shadow is black (neutral0). | reference/material-foundations/color-roles.md | yes | `--depth-card`, `--depth-raised`, `--depth-overlay` use hueless rgb(0 0 0 / alpha) |
| color-roles-42: Surface tint is the primary colour, layered for elevation. | reference/material-foundations/color-roles.md | yes | No accent tint; `--depth-*` shadows only (decisions.md, Elevation) |

## color-static-baseline (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| color-static-baseline-01: A product with a consistent, uniform brand uses a static colour scheme. | reference/material-foundations/color-static-baseline.md | yes | Static `:root`: hueless greys plus `--accent` |
| color-static-baseline-02: The scheme ships with accessible foreground and background pairings built in. | reference/material-foundations/color-static-baseline.md | yes | Handed to the colour, surface pages (decisions.md, Hand-offs) |
| color-static-baseline-04: Each colour role is a tone of a reference palette, with set tones per role (main 40, on-main 100, container 90, on-container 30 in light). | reference/material-foundations/color-static-baseline.md | yes | Accent set `--accent-subtle`, `--accent-line`, `--accent`, `--accent-strong`, `--on-accent` |
| color-static-baseline-05: Surface roles step through neutral tones: background and surface 98, containers lowest 100, low 96, default 94, high 92, highest 90, dim 87; text on surface 10. | reference/material-foundations/color-static-baseline.md | yes | `--surface`, `--ground`, `--sunken`, `--text` in `:root`; three surface steps |
| color-static-baseline-06: Outline at neutral-variant 50 for boundaries, outline-variant at 80 for subtle dividers. | reference/material-foundations/color-static-baseline.md | yes | `--rule-strong` for control edges, `--rule` for dividers, hueless |
| color-static-baseline-07: Text on surface has two levels: on-surface (tone 10) and on-surface-variant (tone 30). | reference/material-foundations/color-static-baseline.md | yes | `--text`, `--text-muted`, `--text-faint` (faint for placeholder only) |
| color-static-baseline-08: Inverse surface (tone 20) with inverse-on-surface (95) and inverse-primary (80) for elements shown against the scheme, such as snackbars. | reference/material-foundations/color-static-baseline.md | yes | `.c-tip` and `.c-surface.inverse`: `--ink` with `--on-ink` |
| color-static-baseline-09: Error is a fixed role set: error 40, on-error 100, error-container 90, on-error-container 30. | reference/material-foundations/color-static-baseline.md | yes | `--danger`, `--danger-strong`, `--danger-subtle` with icon and word |
| color-static-baseline-11: Scrim and shadow are the neutral palette at tone 0 (black). | reference/material-foundations/color-static-baseline.md | yes | `--scrim` rgb(20 20 20 / .42); hueless `--depth-*` shadows |
| color-static-baseline-12: Surface tint is the primary colour, used to tint raised surfaces. | reference/material-foundations/color-static-baseline.md | yes | Raised surfaces stay hueless; `--depth-raised` shadow only (decisions.md, Elevation) |
| color-static-baseline-13: Apply a colour role to every custom component and element, picking the role that matches its use and intent. | reference/material-foundations/color-static-baseline.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-static-baseline-14: Replace every raw hex value or off-system style with the closest role until none remain. | reference/material-foundations/color-static-baseline.md | yes | checks/tokens.py rejects raw colour outside `:root` |
| color-static-baseline-15: Generate state-layer colours along with the scheme, for interaction states. | reference/material-foundations/color-static-baseline.md | yes | `--state-hover`, `--state-pressed`, `--layer-*` defined with the palette (decisions.md, States) |
| color-static-baseline-16: Get the scheme from a single source (Theme Builder, Design Kit) rather than picking colours by hand per file. | reference/material-foundations/color-static-baseline.md | yes | `:root` of tokens-components.css is the single source |

## color-static-custom-brand (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| color-static-custom-brand-01: Build a static scheme from the product's brand colour so it looks like its brand. | reference/material-foundations/color-static-custom-brand.md | yes | `--accent` #B0135F magenta; greys hueless |
| color-static-custom-brand-02: A brand scheme is owned and maintained by the team; budget for that work. | reference/material-foundations/color-static-custom-brand.md | yes | Token comments in `:root` state each token's purpose; decisions.md records the choices |
| color-static-custom-brand-03: The brand scheme must stay accessible. | reference/material-foundations/color-static-custom-brand.md | yes | decisions.md, Colour: accent 6.8:1; `--on-accent` on `--accent` |
| color-static-custom-brand-04: Derive the whole role set (main, on, container, on-container, state layers) from the brand colour, not just one swatch. | reference/material-foundations/color-static-custom-brand.md | yes | `--accent-subtle`, `--accent-line`, `--accent`, `--accent-strong`, `--on-accent`, plus `--layer-*` |
| color-static-custom-brand-05: Optionally give secondary, tertiary, error, neutral and neutral-variant their own brand sources. | reference/material-foundations/color-static-custom-brand.md, reference/apple-foundations/branding.md | yes | One accent in `:root`; greys hueless; `--danger` the only red |
| color-static-custom-brand-06: Name the scheme's roles under one prefix so off-system colours stand out. | reference/material-foundations/color-static-custom-brand.md | yes | Role-named colour tokens in `:root`; checks/tokens.py flags the rest |
| color-static-custom-brand-07: Apply brand roles to every custom component, choosing by use and intent, and replace every leftover colour. | reference/material-foundations/color-static-custom-brand.md | yes | Classes reference tokens only |
| color-static-custom-brand-08: Keep a visual diagram of the scheme for designers to copy from. | reference/material-foundations/color-static-custom-brand.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-static-custom-brand-09: Export the scheme for each code platform (Compose, Views, Flutter, Web, JSON). | reference/material-foundations/color-static-custom-brand.md | yes | One target: CSS custom properties in `:root` |

## color-system-how-the-system-works (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| color-system-how-the-system-works-01: Every element is assigned a colour role, and every role is assigned a colour (paint-by-number). | reference/material-foundations/color-system-how-the-system-works.md | yes | Classes name role tokens; `:root` assigns each a value |
| color-system-how-the-system-works-02: Colour roles have semantic names with matching tokens. | reference/material-foundations/color-system-how-the-system-works.md | yes | `--surface`, `--text-muted`, `--accent-subtle`, `--on-accent`, `--rule` |
| color-system-how-the-system-works-03: A hand-picked static scheme is a valid scheme; the baseline itself uses a hand-picked source. | reference/material-foundations/color-system-how-the-system-works.md | yes | `--accent` #B0135F hand-picked; greys hueless in `:root` |
| color-system-how-the-system-works-04: Derive the scheme from a source colour through key colours and tonal palettes. | reference/material-foundations/color-system-how-the-system-works.md | yes | Accent ramp and grey ramp in `:root`; no secondary or tertiary key colours |
| color-system-how-the-system-works-05: Five key colours: primary, secondary, tertiary, neutral, neutral variant. | reference/material-foundations/color-system-how-the-system-works.md, reference/apple-foundations/color.md | yes | Accent and hueless neutral only in `:root` |
| color-system-how-the-system-works-06: Tonal palettes have tones 0 to 100 in tens plus 95, 98, 99; lower is darker. | reference/material-foundations/color-system-how-the-system-works.md | yes | Grey steps by role in `:root`: `--surface`, `--ground`, `--sunken`, `--rule`, `--rule-strong`, `--text-muted`, `--text` |
| color-system-how-the-system-works-07: Assign tones to roles by accessible relationship (e.g. primary tone 40, on primary tone 100). | reference/material-foundations/color-system-how-the-system-works.md | yes | `--accent` with `--on-accent`; decisions.md, Colour 6.8:1 |
| color-system-how-the-system-works-09: Custom components use roles through tokens so they follow every scheme and contrast level. | reference/material-foundations/color-system-how-the-system-works.md | yes | Classes read tokens only, so they follow the `prefers-contrast: more` block |
| color-system-how-the-system-works-10: Offer standard, medium and high contrast. | reference/material-foundations/color-system-how-the-system-works.md, reference/apple-foundations/color.md | yes | Default `:root` plus `@media (prefers-contrast: more)` |
| color-system-how-the-system-works-11: Standard contrast mixes high and low contrast elements to show hierarchy and reduce cognitive load. | reference/material-foundations/color-system-how-the-system-works.md | yes | `--text` and `--text-muted` against lighter `--rule` borders |
| color-system-how-the-system-works-12: Medium contrast gives at least 3:1 everywhere for people who need more contrast. | reference/material-foundations/color-system-how-the-system-works.md, reference/apple-foundations/accessibility.md | yes | `prefers-contrast: more` darkens `--text-muted`, `--rule`, `--rule-strong` (to #5E5E5E) |
| color-system-how-the-system-works-13: High contrast gives 7:1 on essential content, not on the containers that hold it. | reference/material-foundations/color-system-how-the-system-works.md | yes | `prefers-contrast: more` darkens text and status tokens; surface fills unchanged |
| color-system-how-the-system-works-14: Use tone (lightness) to define contrast relationships; a bigger tone gap means more contrast. | reference/material-foundations/color-system-how-the-system-works.md | yes | decisions.md, Colour: status and chart separated by lightness gap, not hue |
| color-system-how-the-system-works-15: A dark container and a light label at 3:1 (tones 50/98) is an accessible pair. | reference/material-foundations/color-system-how-the-system-works.md, reference/apple-foundations/accessibility.md | yes | decisions.md, Colour: 4.5:1 text on fills; `--on-accent` on `--accent` |
| color-system-how-the-system-works-16: For more contrast, place tones farther apart (30/98 gives 7:1). | reference/material-foundations/color-system-how-the-system-works.md | yes | `prefers-contrast: more` darkens foreground tokens, hue kept |
| color-system-how-the-system-works-17: Expect chroma to vary along a palette: some hues cannot be both bright and light. | reference/material-foundations/color-system-how-the-system-works.md | yes | `--accent-subtle`, `--danger-subtle`, `--info-subtle` kept low chroma |
| color-system-how-the-system-works-18: Describe and adjust colours in a perceptual space (hue, chroma, tone) where hue changes keep lightness. | reference/material-foundations/color-system-how-the-system-works.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| color-system-how-the-system-works-19: Don't mix colour spaces: HSL lightness is not perceived lightness. | reference/material-foundations/color-system-how-the-system-works.md | yes | Handed to the colour page (decisions.md, Hand-offs) |

## color-system-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| color-system-overview-01: Build accessible colour relationships into the system: every fill colour has a paired text and icon colour that meets contrast by design. | reference/material-foundations/color-system-overview.md, reference/apple-foundations/accessibility.md | yes | `--on-accent`, `--on-ink`, `--accent-strong` and `--danger-strong` pair each fill (decisions.md, Colour) |
| color-system-overview-02: Assign colour by role (emphasis, container type, relationship), not by hand per element, and map every component to roles. | reference/material-foundations/color-system-overview.md | yes | Classes use role tokens only |
| color-system-overview-04: Ship a static baseline scheme with a default value for every role. | reference/material-foundations/color-system-overview.md | yes | `:root` is the static scheme: greys, `--accent`, status, chart |
| color-system-overview-05: Generate the scheme dynamically from the user's wallpaper or in-app content. | reference/material-foundations/color-system-overview.md | yes | Static; accent roles all derive from `--accent` in `:root` |
| color-system-overview-06: Hold semantic colours (status) static, never changed by a dynamic source. | reference/material-foundations/color-system-overview.md | yes | `--success`, `--warning`, `--danger`, `--info` fixed in `:root` |
| color-system-overview-07: Offer three contrast levels (standard, medium, high), tokenised. | reference/material-foundations/color-system-overview.md, reference/apple-foundations/color.md | yes | One `:root` plus `@media (prefers-contrast: more)` |
| color-system-overview-08: Text and icon colours on containers may carry the hue (more colourful on-container colours) while staying accessible. | reference/material-foundations/color-system-overview.md | yes | `--accent-strong` on `--accent-subtle` (`.c-nav a[aria-current]`); `--danger-strong` on `--danger-subtle` |
| color-system-overview-09: Surface colours are tone-based roles, not tied to elevation levels. | reference/material-foundations/color-system-overview.md | yes | `--ground`, `--surface`, `--sunken` by role; `--depth-*` for elevation |
| color-system-overview-10: Default light surface sits just below white (tone 98) with a little neutral chroma (6). | reference/material-foundations/color-system-overview.md | yes | `--ground` #F3F3F3, `--surface` #FFFFFF, hueless |

## content-design-alt-text (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| content-design-alt-text-03: An image whose removal loses no information is decorative: `alt=""`, no caption. | reference/material-foundations/content-design-alt-text.md | yes | Handed to the icons, images pages (decisions.md, Hand-offs) |
| content-design-alt-text-18: Motion and GIFs whose information isn't elsewhere on screen need alt text summarising the action, like a title; don't narrate every movement. | reference/material-foundations/content-design-alt-text.md | yes | Handed to the motion, images pages (decisions.md, Hand-offs) |

## content-design-style-guide-grammar-and-punctuation (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| content-design-style-guide-grammar-and-punctuation-08: No colon at the end of headings over lists; use a colon to introduce a list inside body text. | reference/material-foundations/content-design-style-guide-grammar-and-punctuation.md | yes | Handed to the writing page (decisions.md, Hand-offs) |
| content-design-style-guide-grammar-and-punctuation-18: Emphasise with bold, not italics; italics only for a single word or phrase such as a name or title. | reference/material-foundations/content-design-style-guide-grammar-and-punctuation.md | yes | Handed to the writing page (decisions.md, Hand-offs) |
| content-design-style-guide-grammar-and-punctuation-19: No blocks of capitals; sentence case for all product text. | reference/material-foundations/content-design-style-guide-grammar-and-punctuation.md | yes | No `text-transform` or tracked caps in tokens-components.css; decisions.md opening rules |

## content-design-style-guide-ux-writing-best-practices (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| content-design-style-guide-ux-writing-best-practices-03: Use specific titles and headings that describe the topic, so people can scan. | reference/material-foundations/content-design-style-guide-ux-writing-best-practices.md | yes | Handed to the writing page (decisions.md, Hand-offs) |
| content-design-style-guide-ux-writing-best-practices-04: Sentence case for all text: titles, headings, labels, menu items, navigation, top bars, buttons; product and brand names keep their capitals. | reference/material-foundations/content-design-style-guide-ux-writing-best-practices.md | yes | Handed to the writing page (decisions.md, Hand-offs) |

## customization (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| customization-01: Keep the brand's defining colours while staying inside a systematic colour scheme. | reference/material-foundations/customization.md | yes | `--accent` steps plus hueless greys, all role tokens in `:root` |
| customization-02: Let the user's chosen colours (dynamic colour) recolour the app. | reference/material-foundations/customization.md | yes | Colours are fixed tokens in `:root`; no dynamic scheme |
| customization-03: The colour system guarantees accessible contrast, legibility and state colours for every role. | reference/material-foundations/customization.md | yes | decisions.md, Colour: status colours checked under deuteranopia and at 4.5:1 |
| customization-04: Custom (non-system) components take colour from the same scheme. | reference/material-foundations/customization.md | yes | Component classes use colour tokens only; no raw colour in a class |
| customization-05: Build a custom theme that maps to the system's roles, with a fallback scheme. | reference/material-foundations/customization.md | yes | `:root` block in tokens-components.css is the single theme |
| customization-06: Apply personal colour selectively in personal spaces (profile screens). | reference/material-foundations/customization.md | yes | One fixed palette in `:root`; no per-user colour |
| customization-07: Integrate existing brand parameters rather than starting over. | reference/material-foundations/customization.md | yes | `--accent` and `--face-*` are the brand parameters |
| customization-08: Use a tool (Theme Builder) to generate colour and type tokens and export them to code. | reference/material-foundations/customization.md | yes | Tokens hand-written in tokens-components.css, the source of truth |
| customization-10: Generate a scheme from one to three source colours. | reference/material-foundations/customization.md | yes | `--accent-subtle`, `--accent-line`, `--accent`, `--accent-strong`, `--on-accent` |
| customization-11: With one brand colour, use it as the primary source and derive complementary tones. | reference/material-foundations/customization.md | yes | Accent steps derive from `--accent` #B0135F |
| customization-12: Five colour groups: primary, secondary, tertiary, neutral, neutral variant. | reference/material-foundations/customization.md, reference/apple-foundations/branding.md | yes | One accent group plus hueless neutrals and status tokens in `:root` |
| customization-13: Each palette fills paired roles (primary, on-primary, primary container). | reference/material-foundations/customization.md | yes | `--accent`, `--on-accent`, `--accent-subtle`; `--surface`, `--sunken`, `--ground`, `--text` |
| customization-14: Map UI elements to colour roles and show the mapping on an annotated screenshot. | reference/material-foundations/customization.md | yes | Handed to the colour page (decisions.md, Hand-offs) |

## design-tokens-how-to-use-tokens (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| design-tokens-how-to-use-tokens-02: Generate tokens with a tool (Theme Builder) including light and dark palettes and a type scale. | reference/material-foundations/design-tokens-how-to-use-tokens.md | yes | Tokens hand-written, light palette and type tokens only in `:root` |

## design-tokens-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| design-tokens-overview-02: Name each token for how or where it is used, not its value. | reference/material-foundations/design-tokens-overview.md | yes | Tokens named for use: `--accent`, `--surface`, `--size-row` |
| design-tokens-overview-07: Use tokens to carry system-wide changes (high contrast, a different type scale). | reference/material-foundations/design-tokens-overview.md | yes | `@media (prefers-contrast: more)` overrides colour tokens; light theme only |
| design-tokens-overview-10: Show each token's chain (role → system → reference → value) in a token module. | reference/material-foundations/design-tokens-overview.md | yes | Handed to the colour, typography pages (decisions.md, Hand-offs) |
| design-tokens-overview-15: Reference tokens hold static values and don't change with context. | reference/material-foundations/design-tokens-overview.md | yes | Values written directly into role tokens in `:root` |
| design-tokens-overview-16: System tokens point to reference tokens, not static values, and are where theming happens. | reference/material-foundations/design-tokens-overview.md | yes | One theme; role tokens hold values directly |

## desktop-components (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| desktop-components-12: Carousels scroll with the wheel (vertical), Shift + wheel (horizontal), two-finger swipe; always with a single-pointer alternative. | reference/material-foundations/desktop-components.md | yes | Handed to the interaction, images pages (decisions.md, Hand-offs) |

## desktop-interaction (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| desktop-interaction-01: Every complex interaction has a single-click control. | reference/material-foundations/desktop-interaction.md | yes | Handed to the accessibility, interaction pages (decisions.md, Hand-offs) |
| desktop-interaction-03: Show clear hover and focus states. | reference/material-foundations/desktop-interaction.md | yes | `--layer-hover` on controls and a `:focus-visible` ring (`--ring`, `--ring-color`); decisions.md, States |
| desktop-interaction-04: On drag start apply the dragged state and raise the item's elevation. | reference/material-foundations/desktop-interaction.md | yes | .is-dragging: --layer-dragged and --depth-overlay |
| desktop-interaction-05: Make the dragged item translucent so targets show beneath. | reference/material-foundations/desktop-interaction.md | yes | .is-dragging is 85 % opaque so targets show beneath |
| desktop-interaction-06: Highlight a valid drop target with a border or insertion point while hovered. | reference/material-foundations/desktop-interaction.md | yes | `.is-drop-over` 2 px dashed `--text` edge with the pressed layer, or `.is-drop-line` 2 px `--text` insertion line; never a left border bar |
| desktop-interaction-07: Every drag has a single-click alternative (button opening a menu). | reference/material-foundations/desktop-interaction.md | yes | Handed to the interaction, button, menu pages (decisions.md, Hand-offs) |
| desktop-interaction-08: Show a prohibitive cursor over invalid drop targets. | reference/material-foundations/desktop-interaction.md | yes | .is-drop-no sets the no-drop cursor |
| desktop-interaction-09: A failed drop returns to its origin or dissolves. | reference/material-foundations/desktop-interaction.md, reference/apple-foundations/drag-and-drop.md | yes | Handed to the motion, interaction pages (decisions.md, Hand-offs) |
| desktop-interaction-10: Pointer dragging starts instantly, with no long press. | reference/material-foundations/desktop-interaction.md, reference/apple-foundations/drag-and-drop.md | yes | --drag-threshold 3 px; no hold delay (decisions.md, States) |
| desktop-interaction-11: Support zoom by keyboard, scroll and touchpad pinch. | reference/material-foundations/desktop-interaction.md | yes | Handed to the interaction, chart pages (decisions.md, Hand-offs) |
| desktop-interaction-12: Zoom-first content zooms on scroll; pan-first content zooms on Control/Cmd + scroll. | reference/material-foundations/desktop-interaction.md | yes | Handed to the interaction, chart pages (decisions.md, Hand-offs) |
| desktop-interaction-13: Give dedicated + and - zoom buttons as the single-pointer alternative. | reference/material-foundations/desktop-interaction.md | yes | Handed to the icons, interaction, chart pages (decisions.md, Hand-offs) |
| desktop-interaction-14: Zoom-first content pans by click-and-drag once zoomed. | reference/material-foundations/desktop-interaction.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| desktop-interaction-15: Pan-first content pans by vertical scroll, Shift + scroll horizontally, or two-finger swipe. | reference/material-foundations/desktop-interaction.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| desktop-interaction-16: Hide secondary actions and reveal them when needed. | reference/material-foundations/desktop-interaction.md | yes | Handed to the interaction, menu pages (decisions.md, Hand-offs) |
| desktop-interaction-18: Actions may appear on hover, but hover is never the only way to reach them. | reference/material-foundations/desktop-interaction.md | yes | .c-reveal shows hidden actions on hover and on keyboard focus within the row, always on touch |
| desktop-interaction-19: Multi-select: Ctrl/Cmd + click one by one, Shift + click range, click + drag group, Ctrl/Cmd + A all. | reference/material-foundations/desktop-interaction.md | yes | Handed to the interaction, data-table pages (decisions.md, Hand-offs) |
| desktop-interaction-20: Refresh with Ctrl/Cmd + R and a dedicated refresh button. | reference/material-foundations/desktop-interaction.md | yes | i-refresh in sprite.html (decisions.md, Icons) |

## desktop-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| desktop-overview-04: Support mouse, trackpad and physical keyboard for navigation. | reference/material-foundations/desktop-overview.md | yes | Handed to the accessibility, interaction pages (decisions.md, Hand-offs) |
| desktop-overview-07: Small elements over short distances move faster; large elements over long distances slow down or simplify. | reference/material-foundations/desktop-overview.md | yes | decisions.md, Motion: `--d-state` and `--d-small` for small elements, `--d-panel` and `--d-stage` for large |
| desktop-overview-10: Treat all input types as equal: touch, pointer and keyboard. | reference/material-foundations/desktop-overview.md | yes | `--size-control-sm` 28 px, `--size-nav-item` 28 px, `.c-choice` min 28 px; no touch-only gestures; decisions.md, Component classes |

## elevation-applying-elevation (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| elevation-applying-elevation-01: Keep the elevation system to a handful of levels and choose each use deliberately. | reference/material-foundations/elevation-applying-elevation.md | yes | `--depth-flat`, `--depth-card`, `--depth-raised`, `--depth-overlay`; decisions.md, Elevation. |
| elevation-applying-elevation-02: Resting states use the lower levels (0 to +3); the top levels (+4, +5) are only for hover and drag. | reference/material-foundations/elevation-applying-elevation.md | yes | Resting levels flat, card, overlay; hover steps up one; .is-dragging on --depth-overlay |
| elevation-applying-elevation-03: A raised surface must show its edge, its overlap with others and its distance from them. | reference/material-foundations/elevation-applying-elevation.md | yes | Edge by `--rule` border on `.c-surface`, distance by `--depth-*` size; decisions.md, Elevation. |
| elevation-applying-elevation-04: Separate surfaces by tone difference by default; use a shadow or scrim as other methods. | reference/material-foundations/elevation-applying-elevation.md | yes | `.c-surface` on `--ground`, `.c-surface.sunken`, 1 px `--rule`; shadows only on `.card`, `.raised`, `.overlay`. |
| elevation-applying-elevation-06: Edges of interactive surfaces meet accessible contrast against what lies beneath. | reference/material-foundations/elevation-applying-elevation.md | yes | Menus, popovers and toasts have a --rule-strong edge, 3:1 against what lies beneath; dialogs sit on the scrim |
| elevation-applying-elevation-07: Do: give floating elements enough contrast with the surface beneath. Don't: use colours with too little contrast. | reference/material-foundations/elevation-applying-elevation.md | yes | Handed to the elevation page (decisions.md, Hand-offs) |
| elevation-applying-elevation-08: Surface colour roles are not tied to elevation; pick them for containment. | reference/material-foundations/elevation-applying-elevation.md | yes | `--ground`, `--surface`, `--sunken` by containment, level by `--depth-*`; decisions.md, Colour role mapping and Elevation. |
| elevation-applying-elevation-09: Overlapping containment areas use different colour roles. | reference/material-foundations/elevation-applying-elevation.md | yes | `.c-surface` (`--surface`) on `--ground`, `.c-surface.sunken` (`--sunken`) inset; never the same fill. |
| elevation-applying-elevation-10: Shadow size and softness express distance: small and sharp is close, large and soft is far. | reference/material-foundations/elevation-applying-elevation.md | yes | `--depth-card` one tight layer pair, `--depth-raised` medium, `--depth-overlay` large and soft. |
| elevation-applying-elevation-11: Use shadows sparingly; fewer levels give each more power. | reference/material-foundations/elevation-applying-elevation.md | yes | decisions.md, Elevation table: flat for bars, panels, buttons, fields; shadows only on card, raised, overlay. |
| elevation-applying-elevation-12: Use a visible shadow to protect elements over a busy or patterned background where a hairline is not enough. | reference/material-foundations/elevation-applying-elevation.md | yes | `.c-material.clear` with `--material-dim`, or `.c-surface.card` with `--depth-card`, for controls over images. |
| elevation-applying-elevation-13: Let elements lift on focus, selection or interaction, and lower when a higher element appears. | reference/material-foundations/elevation-applying-elevation.md | yes | `.c-card:hover` steps `--depth-card` to `--depth-raised`; no transform; decisions.md, States. |
| elevation-applying-elevation-14: Put a scrim beneath modals and expanded navigation menus to focus them. | reference/material-foundations/elevation-applying-elevation.md | yes | `--scrim` on `.scrim-frame` behind `.c-dialog`; decisions.md, Materials and Component classes. |
| elevation-applying-elevation-15: The scrim uses the scrim colour role (black) at 32% opacity. | reference/material-foundations/elevation-applying-elevation.md, reference/apple-foundations/materials.md | yes | `--scrim` rgb(20 20 20 / .42) plus `--scrim-blur` on `.scrim-frame`; decisions.md, Materials. |

## elevation-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| elevation-overview-01: Every surface and component has an elevation value. | reference/material-foundations/elevation-overview.md | yes | decisions.md, Elevation table maps every surface to flat, card, raised or overlay; `.c-surface` variants. |
| elevation-overview-02: Elevation is a token naming a level; the platform supplies the shadow or colour. | reference/material-foundations/elevation-overview.md | yes | `--depth-*` tokens give every shadow level; the other box-shadows are 1 or 2 px inset lines (danger and toggle edges, section-head rule, radio dot, drop line), not elevation |
| elevation-overview-03: Show elevation with tonal surface colour or with shadow. | reference/material-foundations/elevation-overview.md | yes | Tone by `--ground`, `--surface`, `--sunken` plus 1 px `--rule`; shadows only on `--depth-card/raised/overlay`. |
| elevation-overview-04: Do not change a component's default elevation. | reference/material-foundations/elevation-overview.md | yes | decisions.md, Elevation table fixes each component's level; classes set it with one `--depth-*` token. |
| elevation-overview-05: Use few elevation levels. | reference/material-foundations/elevation-overview.md | yes | Four `--depth-*` levels in all; decisions.md, Elevation. |
| elevation-overview-06: Measure elevation as distance on the z-axis, in dp. | reference/material-foundations/elevation-overview.md | yes | Levels are named tokens `--depth-card`, `--depth-raised`, `--depth-overlay`, not distances. |
| elevation-overview-07: Use shadows only for protection against a busy background or to encourage interaction, not on every level by default. | reference/material-foundations/elevation-overview.md | yes | decisions.md, Elevation table: flat items carry no shadow; menus, popovers, toasts raised; hover lifts a card. |
| elevation-overview-08: Higher surfaces read as tonally different from the surface below. | reference/material-foundations/elevation-overview.md | yes | `--surface` #FFFFFF over `--ground` #F3F3F3, hueless greys, no level tint. |
| elevation-overview-09: Elevation lets surfaces move in front of and behind each other, such as content scrolling behind app bars. | reference/material-foundations/elevation-overview.md, reference/apple-foundations/materials.md | yes | .c-top.sticky with --material-bar: content scrolls behind the top bar |
| elevation-overview-10: Elevation shows spatial relationships, such as a floating action standing apart from a collection. | reference/material-foundations/elevation-overview.md | yes | decisions.md, Elevation table: menus, popovers, toasts raised and dialog overlay sit above flat content. |
| elevation-overview-11: The highest elevation takes the attention, as a dialog does. | reference/material-foundations/elevation-overview.md | yes | `.c-dialog` on `--depth-overlay` over `.scrim-frame`; decisions.md: the overlay shadow is for the dialog alone. |
| elevation-overview-12: Components change elevation in response to interaction or system events, consistently across similar elements. | reference/material-foundations/elevation-overview.md | yes | `--state-*` layers and `.c-card:hover` apply to every item of a kind; decisions.md, States. |
| elevation-overview-13: Hover raises a component by one level (FAB 3 to 4; all buttons one level). | reference/material-foundations/elevation-overview.md | yes | `.c-card:hover` steps card to raised by shadow only; buttons change by `--layer-hover`; decisions.md, States. |

## elevation-tokens (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| elevation-tokens-01: Implement elevation as level tokens; do not use a surface tint by level. | reference/material-foundations/elevation-tokens.md | yes | `--depth-flat`, `--depth-card`, `--depth-raised`, `--depth-overlay`; static greys, no tint. |
| elevation-tokens-02: Level 0 = 0 dp. | reference/material-foundations/elevation-tokens.md | yes | `--depth-flat: none`; separation by `--rule` and tone. |
| elevation-tokens-03: Level 1 = 1 dp. | reference/material-foundations/elevation-tokens.md | yes | `--depth-card`. |
| elevation-tokens-04: Level 2 = 3 dp. | reference/material-foundations/elevation-tokens.md | yes | `--depth-raised`. |
| elevation-tokens-05: Level 3 = 6 dp. | reference/material-foundations/elevation-tokens.md | yes | `--depth-overlay`. |
| elevation-tokens-06: Level 4 = 8 dp and level 5 = 12 dp, interaction states only. | reference/material-foundations/elevation-tokens.md | yes | No extra levels: hover steps up one level and .is-dragging uses --depth-overlay |
| elevation-tokens-07: Elevation says only where a component sits; hover or focus usually raises it one level. | reference/material-foundations/elevation-tokens.md | yes | `.c-card:hover` raises one level; `:focus-visible` draws `--ring` instead; decisions.md, States. |

## foundations-hub (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| foundations-hub-03: The whole card is one link to the topic's first page. | reference/material-foundations/foundations-hub.md | yes | `.c-card h4 a::after` makes the whole card one link |

## glossary (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| glossary-10: Color: Baseline scheme: The default selected tones for light and dark themes. | reference/material-foundations/glossary.md | yes | The single `:root` token set is the baseline |
| glossary-11: Color: Dynamic color: A user-generated scheme mapped onto the app's colour roles. | reference/material-foundations/glossary.md | yes | Fixed role tokens in `:root`; no user-generated scheme |
| glossary-12: Color: Extended color: Extra colours beyond key colours for custom roles (brand, semantic meaning). | reference/material-foundations/glossary.md | yes | `--accent` steps and `--info`, `--success`, `--warning`, `--danger` tokens |
| glossary-13: Color: Key color: Derivation of the source colour by hue and chroma change; basis of a tonal palette; not used in code. | reference/material-foundations/glossary.md | yes | Greys and `--accent` are the key colours in `:root` |
| glossary-14: Color: Scheme: A mapping of colour roles to tones; a dark scheme maps tones for a dark theme; a light scheme is not a light theme. | reference/material-foundations/glossary.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| glossary-15: Color: Source color: The one colour from which all five key colours are derived. | reference/material-foundations/glossary.md | yes | Tokens set directly in `:root`; no source extraction |
| glossary-16: Color: Tonal palette: A 13-tone range used to map tones to roles, giving contrast within a colour group. | reference/material-foundations/glossary.md | yes | Grey ramp `--ground` to `--text` and accent steps in `:root` |
| glossary-17: Color: Tone: Colours of one hue and chroma; informally lightness. Tone changes can mark states. | reference/material-foundations/glossary.md | yes | Status colours differ in lightness (decisions.md, Colour); state layers mark states |
| glossary-20: Contrast: Difference between colours; for accessibility, difference in tone: 40 tones guarantees WCAG ≥ 3.0, 50 tones ≥ 4.5. | reference/material-foundations/glossary.md | yes | Handed to the colour page (decisions.md, Hand-offs) |
| glossary-35: Divider: Thin line grouping content in lists and layouts. | reference/material-foundations/glossary.md | yes | `.c-divider`, `.c-divider.strong` |
| glossary-39: HCT: Hue, chroma, tone colour space: CAM16 hue and chroma with L* (CIELAB 1976) as tone. | reference/material-foundations/glossary.md | yes | Colours defined directly in `:root`, no HCT generation |

## icons-applying-icons (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| icons-applying-icons-01: Use one icon style family as the default set. | reference/material-foundations/icons-applying-icons.md | yes | sprite.html is the only icon set |
| icons-applying-icons-02: Outlined style for light, clean, dense UIs, its stroke matched to the typography. | reference/material-foundations/icons-applying-icons.md, reference/apple-foundations/sf-symbols.md | yes | `.ic` outline stroke `--stroke-icon`, matched to text (decisions.md, Icons) |
| icons-applying-icons-03: Keep some symbols filled for legibility (full-body figures, proprietary marks). | reference/material-foundations/icons-applying-icons.md | yes | `.ic.fill` draws solid shapes; `i-tri-right`, `i-tri-down` are filled |
| icons-applying-icons-05: Sharp style, straight-edged and legible at small sizes, echoing rectangular design. | reference/material-foundations/icons-applying-icons.md | yes | Angular 45-degree frames in sprite.html echo `--cut-s`, `--cut-m`, `--cut-l` |
| icons-applying-icons-06: Don't use the lightest weight at standard size; minimum 200. | reference/material-foundations/icons-applying-icons.md | yes | Lightest stroke is `--stroke-icon` 1.5 (draws the same at 14 and 20 px) |
| icons-applying-icons-07: Avoid excessive weight at standard size. | reference/material-foundations/icons-applying-icons.md | yes | `--stroke-icon-heavy` only on `.ic.heavy` and the current nav item, which has the 600 label |
| icons-applying-icons-08: Apply icon weights consistently; don't mix weights in one group. | reference/material-foundations/icons-applying-icons.md | yes | `.ic` takes one `--stroke-icon` everywhere; heavy only marks the current item |
| icons-applying-icons-09: Use fill to show state, filled for selected, unfilled otherwise. | reference/material-foundations/icons-applying-icons.md, reference/apple-foundations/sf-symbols.md | yes | `.c-nav a[aria-current] .ic` heavy stroke plus accent fill, never colour alone |
| icons-applying-icons-10: Match icon grade to text grade. | reference/material-foundations/icons-applying-icons.md | yes | `--stroke-icon-*` tokens matched to text weight; no grade axis (decisions.md, Icons) |
| icons-applying-icons-11: Grade -25 for light icons on dark backgrounds to offset visual bleed. | reference/material-foundations/icons-applying-icons.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| icons-applying-icons-12: Positive grade to emphasise an active icon. | reference/material-foundations/icons-applying-icons.md | yes | `--stroke-icon-heavy` on `.ic.heavy` and `.c-nav a[aria-current] .ic` |
| icons-applying-icons-13: Use optical sizes so stroke stays visually consistent as size changes; don't scale one vector. | reference/material-foundations/icons-applying-icons.md, reference/apple-foundations/icons.md | yes | `--stroke-icon-sm` 1.7, `--stroke-icon`, `--stroke-icon-lg` 1.2 draw the same 1.5 px line |
| icons-applying-icons-14: Use the small (20 dp) optical size for dense desktop layouts. | reference/material-foundations/icons-applying-icons.md | yes | `--size-icon-sm` 14 px |
| icons-applying-icons-15: Use large (40 to 48 dp) icons to highlight primary actions. | reference/material-foundations/icons-applying-icons.md | yes | `--size-icon-lg` 20 px is the largest; emphasis comes from `.c-btn` |
| icons-applying-icons-16: Match icon size to text size. | reference/material-foundations/icons-applying-icons.md | yes | `--size-icon-sm`, `--size-icon`, `--size-icon-lg`; `.c-status` gap `--s2` |
| icons-applying-icons-17: Match icon optical weight to text weight. | reference/material-foundations/icons-applying-icons.md | yes | `--stroke-icon` and `--stroke-icon-heavy` pair with `--weight-label` and `--weight-label-em` |
| icons-applying-icons-18: Shift the icon baseline down about 11.5% of text size; don't share the text baseline. | reference/material-foundations/icons-applying-icons.md, reference/apple-foundations/sf-symbols.md | yes | `.c-msg .ic` margin-top centres on the first line; `.c-btn`, `.c-status` use `align-items: center` |
| icons-applying-icons-19: Give abstract icons a text label, especially in navigation. | reference/material-foundations/icons-applying-icons.md | yes | Handed to the nav-bar page (decisions.md, Hand-offs) |
| icons-applying-icons-20: Use icons without labels only when meaning is unambiguous and reduced visual impact is needed. | reference/material-foundations/icons-applying-icons.md | yes | Handed to the icons, tooltip pages (decisions.md, Hand-offs) |
| icons-applying-icons-21: Simple symbols (rating stars) may stand alone at any size if identifiable. | reference/material-foundations/icons-applying-icons.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| icons-applying-icons-22: Below 20 dp, complex icons and key-action icons need a text label. | reference/material-foundations/icons-applying-icons.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| icons-applying-icons-23: Give icons enough surrounding space for legibility and interaction. | reference/material-foundations/icons-applying-icons.md | yes | `.c-btn.icon` 32 px box and `gap: var(--s2)` give space around icons |
| icons-applying-icons-24: Targets 48 dp for 24 dp icons; 40 dp for 20 dp icons with mouse and keyboard. | reference/material-foundations/icons-applying-icons.md, reference/apple-foundations/accessibility.md | yes | `--size-control-sm` 28, `--size-control` 32; `.c-btn.icon.sm` 28 px |
| icons-applying-icons-25: Test icons across age groups, cultures and languages. | reference/material-foundations/icons-applying-icons.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| icons-applying-icons-27: Consider users' tech knowledge when choosing icons. | reference/material-foundations/icons-applying-icons.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| icons-applying-icons-28: Translate icon metaphors for local markets. | reference/material-foundations/icons-applying-icons.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| icons-applying-icons-29: Consider cultural meaning of colours and symbols. | reference/material-foundations/icons-applying-icons.md | yes | `.c-status`, `.c-msg` pair icon, word and colour (decisions.md, top rules) |

## icons-designing-icons (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| icons-designing-icons-01: Simplify icons for clarity; don't be overly literal or complex. | reference/material-foundations/icons-designing-icons.md | yes | sprite.html symbols are one idea in a few strokes |
| icons-designing-icons-02: Make icons graphic and bold, from geometric consistent shapes; no delicate organic shapes. | reference/material-foundations/icons-designing-icons.md | yes | sprite.html: straight segments and 45-degree angles, stroke-only |
| icons-designing-icons-03: Keep one consistent style throughout the set; never mix styles. | reference/material-foundations/icons-designing-icons.md | yes | sprite.html is the only set |
| icons-designing-icons-04: Draw at a standard size for 100% viewing. | reference/material-foundations/icons-designing-icons.md | yes | viewBox 16 on every symbol, `--size-icon` 16 px |
| icons-designing-icons-05: Offer smaller and larger optical sizes: 20 dp for desktop and dense layouts, 40 / 48 dp beside display type. | reference/material-foundations/icons-designing-icons.md | yes | `--size-icon-sm` 14, `--size-icon` 16, `--size-icon-lg` 20; no larger icons |
| icons-designing-icons-06: Keep content in a live area with padding to the trim edge (20 in 24, 2 dp padding). | reference/material-foundations/icons-designing-icons.md, reference/apple-foundations/icons.md | yes | Symbols keep about 1 px padding inside the 16 viewBox |
| icons-designing-icons-07: Content may extend into the padding for visual weight; never past the trim area. | reference/material-foundations/icons-designing-icons.md | yes | All sprite paths and strokes stay inside the viewBox |
| icons-designing-icons-08: Design custom icons from a keyline template when the library lacks one. | reference/material-foundations/icons-designing-icons.md, reference/apple-foundations/sf-symbols.md | yes | decisions.md, Icons: a new symbol starts from an existing one on the 16 grid |
| icons-designing-icons-09: Use keyline shapes (square, circle, vertical and horizontal rectangle) to keep proportions consistent. | reference/material-foundations/icons-designing-icons.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| icons-designing-icons-10: Position icons on whole-pixel coordinates. | reference/material-foundations/icons-designing-icons.md | yes | Coordinates on quarter steps so 1.5 strokes land on whole device pixels at 2x (decisions.md, Icons) |
| icons-designing-icons-12: Don't round stroke corners on shapes 2 dp wide or less. | reference/material-foundations/icons-designing-icons.md | yes | `.ic` sets `stroke-linecap: square`, `stroke-linejoin: miter` |
| icons-designing-icons-13: Avoid overly round corners; they reduce legibility. | reference/material-foundations/icons-designing-icons.md | yes | `.ic` square caps and miter joins, no rounding |
| icons-designing-icons-14: Use consistent corner treatment across the set. | reference/material-foundations/icons-designing-icons.md | yes | `.ic` miter joins; frames use 45-degree cuts |
| icons-designing-icons-15: Use one regular stroke weight (2 dp at 24, weight 400) for all strokes. | reference/material-foundations/icons-designing-icons.md, reference/apple-foundations/sf-symbols.md | yes | `--stroke-icon` 1.5 regular and `--stroke-icon-heavy` 2 |
| icons-designing-icons-16: Weights range thin 100 to bold 700. | reference/material-foundations/icons-designing-icons.md | yes | Two strokes only: `--stroke-icon` and `--stroke-icon-heavy` |
| icons-designing-icons-17: Use squared stroke terminals (arrowheads trimmed to 45 degrees); never rounded terminals. | reference/material-foundations/icons-designing-icons.md | yes | `.ic` square linecap, miter linejoin |
| icons-designing-icons-18: Keep stroke weights consistent within an icon and across the set. | reference/material-foundations/icons-designing-icons.md | yes | `.ic` sets one stroke width for the whole symbol |
| icons-designing-icons-19: Use optical corrections (such as a thinner 1.5 dp stroke) for complex shapes, without skewing or distorting. | reference/material-foundations/icons-designing-icons.md, reference/apple-foundations/icons.md | yes | No stroke thinning exists; `.ic.sm` holds the line at 14 px |
| icons-designing-icons-20: Icons face forward; never tilted, rotated or dimensional. | reference/material-foundations/icons-designing-icons.md | yes | sprite.html symbols face forward; `.ic` applies no rotation, only `.ic.dir` mirrors |

## icons-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| icons-overview-01: Take icons from one catalogued set that can be resized and recoloured. | reference/material-foundations/icons-overview.md | yes | sprite.html with `.ic` on `currentColor` and `--size-icon-*` |
| icons-overview-02: Use a variable icon source so style can change in product. | reference/material-foundations/icons-overview.md | yes | `--stroke-icon-*` and `--size-icon-*` custom properties drive `.ic` |
| icons-overview-03: Icons offer adjustable weight, fill, optical size and grade. | reference/material-foundations/icons-overview.md | yes | `--stroke-icon`, `--stroke-icon-heavy`, `--size-icon-*`, `.ic.fill` |
| icons-overview-04: Choose one style for the product from outlined, rounded and sharp. | reference/material-foundations/icons-overview.md | yes | Angular sprite set with square caps and miter joins |
| icons-overview-05: Draw icons pixel-crisp. | reference/material-foundations/icons-overview.md | yes | Coordinates on quarter steps so 1.5 strokes land on whole device pixels at 2x (decisions.md, Icons) |

## interaction-gestures (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| interaction-gestures-01: UI elements respond to input in real time. | reference/material-foundations/interaction-gestures.md | yes | `:active` pressed layer and `--layer-dragged` apply on input with `--d-state` 100 ms; decisions.md, States |
| interaction-gestures-02: Tap to navigate and interact. | reference/material-foundations/interaction-gestures.md | yes | Targets at least `--size-control-sm` 28 px (`.c-btn.sm`, `.c-nav a`, `.c-choice`); decisions.md, Component classes |
| interaction-gestures-04: Long press for additional functions or to select. | reference/material-foundations/interaction-gestures.md | yes | Handed to the interaction, menu pages (decisions.md, Hand-offs) |
| interaction-gestures-05: Scroll and pan surfaces to move through content. | reference/material-foundations/interaction-gestures.md | yes | Native wheel and trackpad scrolling kept; `html` takes `scroll-padding-top` for the top bar |
| interaction-gestures-08: Drag to move elements and slide surfaces in and out, such as reordering a list. | reference/material-foundations/interaction-gestures.md, reference/apple-foundations/drag-and-drop.md | yes | Handed to the interaction, button, menu pages (decisions.md, Hand-offs) |
| interaction-gestures-09: Pick up and move: long press then drag to reorder. | reference/material-foundations/interaction-gestures.md, reference/apple-foundations/drag-and-drop.md | yes | Handed to the motion, interaction pages (decisions.md, Hand-offs) |
| interaction-gestures-12: Every gesture has an onscreen button alternative. | reference/material-foundations/interaction-gestures.md, reference/apple-foundations/accessibility.md | yes | Handed to the accessibility, interaction, button pages (decisions.md, Hand-offs) |

## interaction-inputs (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| interaction-inputs-01: Design for keyboard, mouse and trackpad, and support several inputs in one app. | reference/material-foundations/interaction-inputs.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| interaction-inputs-02: External inputs behave in familiar, conventional ways. | reference/material-foundations/interaction-inputs.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| interaction-inputs-03: Show a cursor whenever a mouse or trackpad is used. | reference/material-foundations/interaction-inputs.md | yes | No `cursor: none` anywhere in `tokens-components.css`; controls set `cursor` only to pointer, text, progress or not-allowed |
| interaction-inputs-04: Treat mouse clicks differently from touch events. | reference/material-foundations/interaction-inputs.md | yes | Desktop-only scope: no touch-only classes in `tokens-components.css`; mouse hover and click states are the baseline |
| interaction-inputs-05: A click gives the same pressed feedback as touch. | reference/material-foundations/interaction-inputs.md | yes | `--layer-pressed` on `:active` and `.is-pressed`, not a ripple; decisions.md, States |
| interaction-inputs-06: Secondary click (button or two-finger) opens a context menu of options for the clicked object. | reference/material-foundations/interaction-inputs.md | yes | Handed to the interaction, button, menu pages (decisions.md, Hand-offs) |
| interaction-inputs-07: Hover changes the state of interactive elements to aid discovery. | reference/material-foundations/interaction-inputs.md, reference/apple-foundations/motion.md | yes | `--layer-hover` on `.c-btn`, `.c-nav a`, `.c-top-links a`, `.c-mi`, `.c-check`, `.c-radio`, `.c-switch`, `.c-sec-head`; tabs darken their label; hover appears at once (motion-06) |
| interaction-inputs-09: Default cursor is the pointer (arrow). | reference/material-foundations/interaction-inputs.md | yes | Controls use cursor: default; only links take the pointer hand |
| interaction-inputs-10: Hand cursor for links and linked images. | reference/material-foundations/interaction-inputs.md | yes | Links are native `a` elements and keep the browser hand cursor; `.c-nav a`, `.c-top-links a` too |
| interaction-inputs-12: I-beam over text; click places the caret, double click selects a word, triple click a paragraph, click deselects. | reference/material-foundations/interaction-inputs.md | yes | No `user-select: none` or cursor override on readable text; native I-beam and selection kept |
| interaction-inputs-13: Highlight mouse text selection in a single colour, with no touch handles. | reference/material-foundations/interaction-inputs.md | yes | ::selection uses --accent-subtle with --text |
| interaction-inputs-15: With mouse, trackpad or stylus show the I-beam and a context menu even on a touch device. | reference/material-foundations/interaction-inputs.md | yes | Handed to the interaction, menu pages (decisions.md, Hand-offs) |
| interaction-inputs-21: A physical keyboard performs every virtual-keyboard action and more. | reference/material-foundations/interaction-inputs.md, reference/apple-foundations/accessibility.md | yes | Handed to the accessibility, interaction pages (decisions.md, Hand-offs) |
| interaction-inputs-24: Space (or media keys) plays and pauses media. | reference/material-foundations/interaction-inputs.md | yes | Controls are native `button` and checkbox inputs (`appearance: none` only restyles), so Space activates them |
| interaction-inputs-25: Tab focus follows a logical order, left to right, top to bottom. | reference/material-foundations/interaction-inputs.md | yes | Handed to the accessibility, interaction pages (decisions.md, Hand-offs) |
| interaction-inputs-26: Keyboard focus shows a visible ring-like focus indicator. | reference/material-foundations/interaction-inputs.md | yes | `:focus-visible { outline: var(--ring) solid var(--ring-color) }` at `--ring-offset`; accent 6.8:1; decisions.md, Space, shape and lines |
| interaction-inputs-28: Escape removes visible focus indicators and resets focus order. | reference/material-foundations/interaction-inputs.md | yes | Handed to the accessibility, interaction pages (decisions.md, Hand-offs) |

## interaction-selection (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| interaction-selection-01: Show selection through a visible change to the element (surface colour or another element). | reference/material-foundations/interaction-selection.md, reference/apple-foundations/accessibility.md | yes | Handed to the data-table page (decisions.md, Hand-offs) |
| interaction-selection-02: A whole component or only part of it can be selected. | reference/material-foundations/interaction-selection.md | yes | Handed to the interaction page (decisions.md, Hand-offs) |
| interaction-selection-03: Selection must work by pointer, keyboard and voice, not one input only. | reference/material-foundations/interaction-selection.md | yes | Handed to the accessibility, interaction, select pages (decisions.md, Hand-offs) |
| interaction-selection-04: Indicate selection with a check mark, a checkbox, a surface change, or a combination. | reference/material-foundations/interaction-selection.md, reference/apple-foundations/accessibility.md | yes | Handed to the surface, interaction, checkbox-radio pages (decisions.md, Hand-offs) |
| interaction-selection-10: Enter selection mode by long press or shortcut, add with taps, exit by deselecting all or by a toolbar action. | reference/material-foundations/interaction-selection.md | yes | Handed to the interaction, data-table pages (decisions.md, Hand-offs) |
| interaction-selection-11: Long press and drag to select in batches, unless that gesture already moves items. | reference/material-foundations/interaction-selection.md | yes | Handed to the interaction, data-table pages (decisions.md, Hand-offs) |
| interaction-selection-13: When selection is secondary, show an item's checkbox on hover, and all checkboxes once one item is selected. | reference/material-foundations/interaction-selection.md | yes | .c-reveal shows a row checkbox on hover and focus; the .w0 column keeps its slot |

## interaction-states-applying-states (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| interaction-states-applying-states-01: Enabled uses each component's default styling. | reference/material-foundations/interaction-states-applying-states.md | yes | Rest look is the base class: `.c-btn`, `.c-input`, `.c-nav a`; decisions.md, Component classes |
| interaction-states-applying-states-02: Disabled is shown by colour change and reduced elevation. | reference/material-foundations/interaction-states-applying-states.md | yes | `--disabled-text` and `--disabled-fill` (`--state-disabled` 38%) on `.c-btn:disabled`; no shadow |
| interaction-states-applying-states-03: Disabled states need not meet contrast requirements. | reference/material-foundations/interaction-states-applying-states.md, reference/apple-foundations/accessibility.md | yes | `.c-btn:disabled`, `.c-input:disabled`, `.c-switch:disabled`, `.c-mi:disabled` set `cursor: not-allowed` over `--disabled-text` |
| interaction-states-applying-states-07: Disabled components can't be focused, dragged or pressed and don't react to hover. | reference/material-foundations/interaction-states-applying-states.md | yes | `:disabled` rules set `background-image: none`, removing every state layer; `.is-off` does the same in drawings |
| interaction-states-applying-states-08: Any number of disabled items may appear in a layout. | reference/material-foundations/interaction-states-applying-states.md | yes | `:disabled` and `.is-off` apply to any control, with no limit per layout |
| interaction-states-applying-states-09: Hover is a lower-emphasis overlay on the whole component, an element within it, or a circular part. | reference/material-foundations/interaction-states-applying-states.md | yes | `--state-hover` layer is a square with `--cut-s` corners; decisions.md, Space, shape and lines; no circles |
| interaction-states-applying-states-10: Action, selection and input components take hover (buttons, cards, checkbox, chips, pickers, list items, slider, switch, text fields). | reference/material-foundations/interaction-states-applying-states.md | yes | Hover layers on `.c-btn`, `.c-check`, `.c-radio`, `.c-switch`, `.c-nav a`, `.c-mi`; `.c-card` raises its shadow; `.c-tab` darkens its label; `.c-input` darkens its edge |
| interaction-states-applying-states-11: Containers and bars (app bars, badges, dialogs, menus, nav, sheets, tabs) don't take hover as a whole; their actionable children do. | reference/material-foundations/interaction-states-applying-states.md | yes | `.c-top`, `.c-navbar`, `.c-panel` have no hover rule; `.c-top-links a`, `.c-nav a`, `.c-tab`, `.c-mi` do |
| interaction-states-applying-states-12: Hover appears and disappears with a low-emphasis fade. | reference/material-foundations/interaction-states-applying-states.md | no | Apple says otherwise; apple-foundations/motion.md: interactions that happen often change at once (motion-06), so hover layers appear with no fade |
| interaction-states-applying-states-13: Hover can combine with focus, activated, selected or pressed. | reference/material-foundations/interaction-states-applying-states.md | yes | Layers are `background-image`, so they stack over `.is-sel`, `.c-btn.primary` and `[aria-current]` fills; decisions.md, States |
| interaction-states-applying-states-14: Only one hover at a time in a layout. | reference/material-foundations/interaction-states-applying-states.md | yes | Hover is pure `:hover`; `.is-hover` exists only for drawings |
| interaction-states-applying-states-15: All interactive components take focus. | reference/material-foundations/interaction-states-applying-states.md | yes | Global `:focus-visible` ring in `tokens-components.css` covers every interactive element; decisions.md, States |
| interaction-states-applying-states-16: Focus is a higher-emphasis overlay than hover. | reference/material-foundations/interaction-states-applying-states.md | yes | `--layer-focus` 10% sits above `--layer-hover` 8%, with the ring, on every focusable class |
| interaction-states-applying-states-17: Bars, banners, dialogs, sheets and containment cards don't take focus as a whole; their actionable children do. | reference/material-foundations/interaction-states-applying-states.md | yes | Handed to the top-bar, popover-dialog pages (decisions.md, Hand-offs) |
| interaction-states-applying-states-18: A tabbed-to element shows a ring-like keyboard focus indicator. | reference/material-foundations/interaction-states-applying-states.md, reference/apple-foundations/accessibility.md | yes | `:focus-visible` outline `--ring` 3 px at `--ring-offset` 2 px; `.c-nav a.is-focus` is inset; cut shape via `corner-shape` |
| interaction-states-applying-states-19: A focused element can be acted on with the keyboard. | reference/material-foundations/interaction-states-applying-states.md | yes | Handed to the accessibility, interaction pages (decisions.md, Hand-offs) |
| interaction-states-applying-states-20: Focus can combine with hover, activated or selected. | reference/material-foundations/interaction-states-applying-states.md | yes | Focus is an outline, so it combines with hover, pressed and selected layers; decisions.md, States |
| interaction-states-applying-states-21: Only one focus at a time in a layout. | reference/material-foundations/interaction-states-applying-states.md | yes | `:focus-visible` marks one element at a time; `.is-focus` is for drawings |
| interaction-states-applying-states-22: Pressed applies to all interactive components by pointer, keyboard or voice and is high emphasis. | reference/material-foundations/interaction-states-applying-states.md | yes | `:active` and `.is-pressed` apply `--layer-pressed` (`--state-pressed` 16%); a filled primary darkens with `--layer-pressed-fill`; decisions.md, States |
| interaction-states-applying-states-23: Pressed is shown by a ripple overlay, possibly circular. | reference/material-foundations/interaction-states-applying-states.md | yes | No ripple: pressed is the flat `--layer-pressed` over the shape, `--d-state`; decisions.md, States |
| interaction-states-applying-states-24: Buttons and cards may take elevation when pressed. | reference/material-foundations/interaction-states-applying-states.md, reference/apple-foundations/layout.md | yes | `.c-card:hover` steps `--depth-card` to `--depth-raised`; nothing moves or resizes; decisions.md, States |
| interaction-states-applying-states-25: Buttons, cards, checkbox, chips, list items, text fields take pressed; app bars, badges, bottom navigation, dialogs, menus, sheets, tabs don't as a whole. | reference/material-foundations/interaction-states-applying-states.md | yes | Pressed layers on `.c-btn`, `.c-tab`, `.c-nav a`, `.c-mi`, `.c-sec-head`, links; none on `.c-top`, `.c-panel` |
| interaction-states-applying-states-26: Pressed can combine with hovered, focused, activated or selected. | reference/material-foundations/interaction-states-applying-states.md | yes | Pressed replaces hover in the same `background-image` property and stacks over selected fills |
| interaction-states-applying-states-27: Only one pressed at a time in a layout. | reference/material-foundations/interaction-states-applying-states.md | yes | `:active` is single by nature; `.is-pressed` is for drawings |
| interaction-states-applying-states-28: Dragged is low emphasis, a lower overlay on the component. | reference/material-foundations/interaction-states-applying-states.md | yes | `--state-dragged` 16% and `--layer-dragged`; decisions.md, States |
| interaction-states-applying-states-29: List items, chips and cards may take elevation while dragged. | reference/material-foundations/interaction-states-applying-states.md | yes | .is-dragging lifts the item to --depth-overlay; the slot it left stays (decisions.md, States) |
| interaction-states-applying-states-30: Cards, chips, list items, sliders can be dragged; buttons, bars, dialogs, menus and nav can't. | reference/material-foundations/interaction-states-applying-states.md, reference/apple-foundations/accessibility.md | yes | Handed to the interaction, button, menu pages (decisions.md, Hand-offs) |
| interaction-states-applying-states-32: Only one dragged item at a time in a layout. | reference/material-foundations/interaction-states-applying-states.md | yes | Handed to the layout, interaction pages (decisions.md, Hand-offs) |

## interaction-states-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| interaction-states-overview-01: Every state is shown by two visual indicators, not one. | reference/material-foundations/interaction-states-overview.md, reference/apple-foundations/accessibility.md | yes | Handed to the accessibility, interaction pages (decisions.md, Hand-offs) |
| interaction-states-overview-02: States can combine (selected plus hover, focus plus pressed) and the combination must read. | reference/material-foundations/interaction-states-overview.md | yes | State layers are `background-image` over the selected fill, so combined states stack; decisions.md, States |
| interaction-states-overview-03: Apply states the same way across all components. | reference/material-foundations/interaction-states-overview.md | yes | One set of `--state-*` and `--layer-*` tokens used by every c-* class; decisions.md, States |
| interaction-states-overview-04: The state set is enabled, disabled, hover, focused, pressed, dragged. | reference/material-foundations/interaction-states-overview.md | yes | `--state-*` tokens for hover, focus, pressed, dragged, disabled plus `.is-sel` and `[aria-pressed]`; decisions.md, States |
| interaction-states-overview-05: Enabled keeps strong contrast between container and content. | reference/material-foundations/interaction-states-overview.md | yes | `--text` on `--surface`, `--rule-strong` at 3:1; decisions.md, Colour |
| interaction-states-overview-06: Disabled reads as inoperable through low contrast grey on grey. | reference/material-foundations/interaction-states-overview.md | yes | `--disabled-text` and `--disabled-fill` grey at 38% and 12%; decisions.md, States |
| interaction-states-overview-07: Focused, hovered and pressed states keep strong container-to-content contrast. | reference/material-foundations/interaction-states-overview.md | yes | Layers at 8 to 10% over fills; text tokens keep AA; decisions.md, States and Materials |

## interaction-states-state-layers (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| interaction-states-state-layers-01: Show interaction states with a semi-transparent overlay (state layer) of fixed opacity. | reference/material-foundations/interaction-states-state-layers.md | yes | `--state-hover`, `--state-focus`, `--state-pressed`, `--state-dragged` with `--layer-*` via `color-mix()`; decisions.md, States |
| interaction-states-state-layers-02: The layer may cover the whole element or be a circular shape on part of it. | reference/material-foundations/interaction-states-state-layers.md | yes | Partial layers are square with `--cut-s`; decisions.md header: no pills or fully rounded shapes |
| interaction-states-state-layers-03: Only one state layer at a time on an element. | reference/material-foundations/interaction-states-state-layers.md | yes | Hover and pressed set the same `background-image`, so the later pressed layer replaces hover |
| interaction-states-state-layers-04: The state layer uses the content colour (the on colour; icon colour, else label colour). | reference/material-foundations/interaction-states-state-layers.md | yes | `--layer-*` use `currentColor`, the content colour of each control |
| interaction-states-state-layers-05: Stack order is container, then state layer, then content. | reference/material-foundations/interaction-states-state-layers.md | yes | The layer is a `background-image` painted under the label and icon |
| interaction-states-state-layers-06: The state layer is smaller than the interactive target (40 dp in a 48 dp target). | reference/material-foundations/interaction-states-state-layers.md | yes | `--size-control-sm` 28 px minimum; `.c-btn.icon.sm` is 28 px square and fully clickable |
| interaction-states-state-layers-07: Hover opacity 8%. | reference/material-foundations/interaction-states-state-layers.md | yes | `--state-hover: 8%` |
| interaction-states-state-layers-08: Focus opacity 10%. | reference/material-foundations/interaction-states-state-layers.md, reference/apple-foundations/color.md | yes | `--layer-focus` (10%) under the `--ring` on buttons, tabs, nav items, top links, menu items and section heads |
| button-03 (Apple: give every button a press state; none may look dead when clicked) in place of interaction-states-state-layers-09 (Material: pressed opacity 10%) | reference/components/button.md, reference/material-foundations/interaction-states-state-layers.md | yes | `--state-pressed` 16%, twice `--state-hover`, so pressed never looks like hover; a filled primary darkens with `--layer-pressed-fill` |
| interaction-states-state-layers-10: Dragged opacity 16%. | reference/material-foundations/interaction-states-state-layers.md | yes | `--state-dragged: 16%` |
| interaction-states-state-layers-11: Disabled content at 38% opacity (token `disabled-state-layer-opacity` 0.38). | reference/material-foundations/interaction-states-state-layers.md | yes | `--state-disabled: 38%` in `--disabled-text` |
| interaction-states-state-layers-12: Focus indicator ring 3 px thick, 2 px outside the element (inner variant inset 3 px). | reference/material-foundations/interaction-states-state-layers.md | yes | `--ring` 3 px, `--ring-offset` 2 px, `--ring-color` `--accent-strong`; `.c-nav a.is-focus` and menu items inset by `--ring` |

## layout-bidirectionality-rtl (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-bidirectionality-rtl-01: Support LTR and RTL layouts through mirroring. | reference/material-foundations/layout-bidirectionality-rtl.md, reference/apple-foundations/right-to-left.md | yes | Logical properties mirror every class under dir rtl; the cuts use physical corners, so they stay at top left and bottom right |
| layout-bidirectionality-rtl-03: Consider writing, voice and culturally appropriate icons as part of RTL support. | reference/material-foundations/layout-bidirectionality-rtl.md | yes | Handed to the icons, writing pages (decisions.md, Hand-offs) |
| layout-bidirectionality-rtl-06: RTL text is right-aligned and flows right to left; set both alignment and directionality. | reference/material-foundations/layout-bidirectionality-rtl.md, reference/apple-foundations/right-to-left.md | yes | `text-align: start` in `.c-table th`, `.c-mi`, `.c-sec-head`; decisions.md, Space, shape and lines: logical properties. |
| layout-bidirectionality-rtl-07: Watch text entry, cursor position, punctuation, phone numbers and URLs in RTL. | reference/material-foundations/layout-bidirectionality-rtl.md | yes | Email, URL and phone fields and .code are set direction ltr and isolated |
| layout-bidirectionality-rtl-09: Never apply LTR directionality to RTL content. | reference/material-foundations/layout-bidirectionality-rtl.md | yes | Handed to the text-styles page (decisions.md, Hand-offs) |
| layout-bidirectionality-rtl-10: Mirror directional icons such as back and forward. | reference/material-foundations/layout-bidirectionality-rtl.md, reference/apple-foundations/right-to-left.md | yes | decisions.md, Icons: arrow, tri-right, ext, undo, redo and share take .ic.dir and mirror |
| layout-bidirectionality-rtl-11: In Hebrew, timelines and media controls keep LTR. | reference/material-foundations/layout-bidirectionality-rtl.md, reference/apple-foundations/right-to-left.md | yes | Handed to the icons, chart pages (decisions.md, Hand-offs) |
| layout-bidirectionality-rtl-12: Check icon meaning across cultures. | reference/material-foundations/layout-bidirectionality-rtl.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| layout-bidirectionality-rtl-13: Mirror send icons in RTL. | reference/material-foundations/layout-bidirectionality-rtl.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| layout-bidirectionality-rtl-14: Mirror the help icon in some RTL languages (Urdu, Persian). | reference/material-foundations/layout-bidirectionality-rtl.md, reference/apple-foundations/right-to-left.md | yes | Handed to the icons page (decisions.md, Hand-offs) |
| layout-bidirectionality-rtl-18: Don't mirror clock, circular refresh or clockwise-arrow icons. | reference/material-foundations/layout-bidirectionality-rtl.md, reference/apple-foundations/right-to-left.md | yes | Mirroring is opt-in via `.ic.dir`; `i-clock` and `i-sort` never take it. |
| layout-bidirectionality-rtl-20: Badges move to the other side of their icon in RTL. | reference/material-foundations/layout-bidirectionality-rtl.md | yes | `.c-nav a .cnt` badge uses `margin-inline-start: auto`, so it moves to the other side in RTL. |

## layout-breakpoints-expanded (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-breakpoints-expanded-08: Margins 24dp leading and trailing; 24dp spacer between panes. | reference/material-foundations/layout-breakpoints-expanded.md | yes | --margin-page 24 px (--s5) |

## layout-breakpoints-large-extra-large (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-breakpoints-large-extra-large-11: Margins 24dp leading and trailing; 24dp spacer between panes. | reference/material-foundations/layout-breakpoints-large-extra-large.md | yes | --margin-page 24 px (--s5) |
| layout-breakpoints-large-extra-large-13: Watch line length for readability at large sizes. | reference/material-foundations/layout-breakpoints-large-extra-large.md, reference/apple-foundations/layout.md | yes | `--measure` 60ch caps `.c-text-reading`; decisions.md, Space, shape and lines for margin tokens. |

## layout-breakpoints-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-breakpoints-overview-15: Keep text between 40 and 60 characters per line at every breakpoint by adjusting margins and type. | reference/material-foundations/layout-breakpoints-overview.md | yes | --measure 60ch caps reading columns |

## layout-canonical-examples-list-detail (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-canonical-examples-list-detail-06: Show the selected state in the list only in two-pane layouts. | reference/material-foundations/layout-canonical-examples-list-detail.md | yes | `.c-table tr.sel` and `.c-nav a[aria-current]` use `--accent-subtle` as the selection look. |
| layout-canonical-examples-list-detail-07: Direct focus in two-pane layouts with explicit and implicit grouping. | reference/material-foundations/layout-canonical-examples-list-detail.md | yes | `.c-surface` panes or `.c-divider` with the `--gap-pane` spacer. |

## layout-canonical-examples-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-canonical-examples-overview-08: Layer a pane above content ("levitate") for focused tasks such as a basket, comments, a calendar event. | reference/material-foundations/layout-canonical-examples-overview.md | yes | `.c-dialog` on `--depth-overlay` over `.scrim-frame` (`--scrim`) for modal; `.c-pop` raised for non-modal. |

## layout-grids-spacing-density (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-grids-spacing-density-01: Default target size at least 48x48 CSS px. | reference/material-foundations/layout-grids-spacing-density.md, reference/apple-foundations/accessibility.md | yes | `--size-control-sm` 28 px is the floor, `--size-control` 32 px default. |
| layout-grids-spacing-density-04: Reach information density through layout first (margins, spacers, padding), without scaling components. | reference/material-foundations/layout-grids-spacing-density.md | yes | Density sets only `--size-row` and `--size-row-compact`; type and controls keep size; decisions.md, Space. |
| layout-grids-spacing-density-10: Each density step takes 4dp off top and bottom padding or height. | reference/material-foundations/layout-grids-spacing-density.md | yes | Two densities: .is-compact sets --size-row to --size-row-compact (32 px) |
| layout-grids-spacing-density-12: Text size does not change with density. | reference/material-foundations/layout-grids-spacing-density.md | yes | `.c-table` and `.c-line` use `--type-body` and `--type-label` in either row height. |
| layout-grids-spacing-density-17: Density settings controls keep the default target size so the change can be undone. | reference/material-foundations/layout-grids-spacing-density.md | yes | `.c-btn` is `--size-control` 32 px; only rows have a compact token, controls have none. |
| layout-grids-spacing-density-18: Don't scale layouts below 48x48dp targets by default. | reference/material-foundations/layout-grids-spacing-density.md, reference/apple-foundations/accessibility.md | yes | `--size-control-sm` 28 px is the smallest control; `.c-choice` min-height 28; `--size-row-compact` 32. |
| layout-grids-spacing-density-19: Use caution with density where targets shrink; apply it only where it improves the experience. | reference/material-foundations/layout-grids-spacing-density.md | yes | Handed to the layout page (decisions.md, Hand-offs) |
| layout-grids-spacing-density-20: Keep the target at the minimum even when the visible element (icon, short button) is smaller. | reference/material-foundations/layout-grids-spacing-density.md | yes | `.c-choice` min-height `--size-control-sm` pads 16 px check, radio, switch; `.c-btn.icon` is 32 px. |
| layout-grids-spacing-density-21: Size in density-independent units (dp; 1dp = 1 px at 160 dpi) so elements look the same size on any screen. | reference/material-foundations/layout-grids-spacing-density.md | yes | Spacing in px tokens `--s1..--s8`; type in rem `--type-*`; decisions.md, Type. |

## layout-grids-spacing-grids (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-grids-spacing-grids-06: Use a set of global alignment lines (rulers) so content and components align across the product. | reference/material-foundations/layout-grids-spacing-grids.md | yes | --align-title and --align-content on --margin-page: one alignment line |
| layout-grids-spacing-grids-11: Margins can be narrower or wider than standard to change negative space. | reference/material-foundations/layout-grids-spacing-grids.md | yes | --margin-reading 64 px for reading pages beside --margin-page |

## layout-grids-spacing-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-grids-spacing-overview-02: Use spacing to group related information and direct attention to key actions. | reference/material-foundations/layout-grids-spacing-overview.md | yes | `--s1..--s8` as `gap` in `.row`, `.c-cards`, `.c-field`: smaller inside components than between. |
| layout-grids-spacing-overview-05: Ship grids and spacing as a design kit and spacing tokens, implemented with rulers. | reference/material-foundations/layout-grids-spacing-overview.md | yes | `--s1..--s8` and `--size-*` in `tokens-components.css`; decisions.md, Space, shape and lines. |

## layout-grids-spacing-spacing (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-grids-spacing-spacing-01: Use spacing to group content, direct attention and set the product's character. | reference/material-foundations/layout-grids-spacing-spacing.md | yes | `--s1..--s8`, `--margin-page`, `--gap-pane`; decisions.md, Space, shape and lines. |
| layout-grids-spacing-spacing-02: Choose density for character: denser feels focused, more spacious feels calm. | reference/material-foundations/layout-grids-spacing-spacing.md | yes | .is-compact switches row height; spacing tokens stay |
| layout-grids-spacing-spacing-03: Spacing adapts to window width and density settings; desktop can be more generous than mobile. | reference/material-foundations/layout-grids-spacing-spacing.md | yes | .is-compact switches row height; spacing tokens stay |
| layout-grids-spacing-spacing-04: Use spacing to tie related elements together and to separate unrelated ones. | reference/material-foundations/layout-grids-spacing-spacing.md | yes | `--s2` inside `.c-btn`, `.c-nav a`; `--s4` or `--s5` between groups in `.c-cards`, `.c-tabs`. |
| layout-grids-spacing-spacing-05: Explicit grouping encloses related items with outlines, dividers or shadows, and can signal interactivity (list items between dividers, a card). | reference/material-foundations/layout-grids-spacing-spacing.md | yes | `.c-surface` 1 px border or `--depth-card`; `.c-divider`, `.c-line` and `.c-sec` borders drawn by the container. |
| layout-grids-spacing-spacing-06: Implicit grouping uses proximity and open space instead of lines. | reference/material-foundations/layout-grids-spacing-spacing.md | yes | Handed to the spacing, layout pages (decisions.md, Hand-offs) |
| layout-grids-spacing-spacing-08: Similarity: similar elements share spacing and size. | reference/material-foundations/layout-grids-spacing-spacing.md | yes | Component classes share `--s*` and `--size-control*`; decisions.md, Space, shape and lines. |
| layout-grids-spacing-spacing-12: Give the most important content prominence with generous spacing and the brightest surfaces. | reference/material-foundations/layout-grids-spacing-spacing.md | yes | `--surface` #FFFFFF on `--ground`; `--s6`/`--s7` available around key content. |
| layout-grids-spacing-spacing-14: Frame important content with generous negative space for emphasis. | reference/material-foundations/layout-grids-spacing-spacing.md | yes | `--s6`, `--s7`, `--s8` give generous negative space; decisions.md, Space, shape and lines. |

## layout-layout-overview-adaptive-design (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-layout-overview-adaptive-design-06: Design for touch, pointer and physical keyboard together. | reference/material-foundations/layout-layout-overview-adaptive-design.md | yes | `--size-control-sm` 28 px floor; `:focus-visible` ring; decisions.md, States: hover is never the only cue. |

## layout-layout-overview-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-layout-overview-overview-05: Apply consistent arrangement, sizing and spacing. | reference/material-foundations/layout-layout-overview-overview.md | yes | Layout items .c-stack, .c-row, .c-grid and .c-split set the space with --gap |
| layout-layout-overview-overview-08: Use Figma kit, spacing tokens and Compose layout APIs. | reference/material-foundations/layout-layout-overview-overview.md | yes | `tokens-components.css` tokens and layout class `.row`; decisions.md, Space, shape and lines. |
| layout-layout-overview-overview-09: Margin is the space from the window edge to content; gap is the space between elements in a container. | reference/material-foundations/layout-layout-overview-overview.md | yes | `--margin-page` for margin and `--gap-pane` plus `--s*` for gaps. |

## layout-layout-overview-parts-of-layout (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-layout-overview-parts-of-layout-04: Use the grid to apply spacing consistently. | reference/material-foundations/layout-layout-overview-parts-of-layout.md | yes | `--s1..--s8` as `gap` values. |
| layout-layout-overview-parts-of-layout-16: Implicit grouping: panes blend with the background to show relation. | reference/material-foundations/layout-layout-overview-parts-of-layout.md | yes | `--ground` under panes; `--gap-pane` spacer or `.c-divider`. |
| layout-layout-overview-parts-of-layout-17: Explicit grouping: distinct colour or outline delineates content. | reference/material-foundations/layout-layout-overview-parts-of-layout.md | yes | `.c-surface`, `.c-surface.sunken` levels or `.c-divider`; no coloured left border in any class. |
| layout-layout-overview-parts-of-layout-18: In multi-pane layouts use colour for emphasis and close spacing to group related content. | reference/material-foundations/layout-layout-overview-parts-of-layout.md | yes | Hueless greys; accent only on `.c-btn.primary`, `[aria-current]`, `.is-sel`; `.sch .r.acc` grey; decisions.md, Component classes. |

## layout-scaffold-bars (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-scaffold-bars-08: Bars float above scrolling content in a translucent material with a scroll edge effect. | reference/material-foundations/layout-scaffold-bars.md, reference/apple-foundations/materials.md | yes | .c-top.sticky with --material-bar and the .scrolled edge fade |

## layout-scaffold-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-scaffold-overview-07: Provide the scaffold as a design kit and a spacing token set, implemented with rulers. | reference/material-foundations/layout-scaffold-overview.md | yes | `tokens-components.css` (`--size-*`, `--s1..--s8`) stands in for the kit; app-shell page named in decisions.md, Space. |

## layout-scaffold-panes (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| layout-scaffold-panes-17: Selecting the drag handle also toggles between layout sizes. | reference/material-foundations/layout-scaffold-panes.md, reference/apple-foundations/accessibility.md | yes | .c-handle: 1 px divider with an --size-handle hit zone, resize cursor and focus ring |
| layout-scaffold-panes-30: On large screens floating panes are the default and their scrim is optional. | reference/material-foundations/layout-scaffold-panes.md, reference/apple-foundations/materials.md | yes | `.scrim-frame` with `--scrim` behind modal `.c-dialog`; `.c-pop` takes none; decisions.md, Materials. |

## motion-easing-and-duration-applying-easing-and-duration (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| motion-easing-and-duration-applying-easing-and-duration-01: Pair easing with duration by transition type. | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md | yes | Handed to the motion, panel pages (decisions.md, Hand-offs) |
| motion-easing-and-duration-applying-easing-and-duration-02: Emphasized 500ms for begin-and-end-on-screen transitions. | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md, reference/apple-foundations/motion.md | yes | `--ease-state` standard curve and `--d-stage` 350 ms; decisions.md, Motion |
| motion-easing-and-duration-applying-easing-and-duration-03: Emphasized decelerate 400ms for entering the screen. | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md, reference/apple-foundations/motion.md | yes | `--ease-out` `cubic-bezier(0,0,0,1)` with `--d-panel` 250 ms; decisions.md, Motion |
| motion-easing-and-duration-applying-easing-and-duration-04: Emphasized accelerate 200ms for exiting the screen. | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md | yes | `--ease-in` `cubic-bezier(.3,0,1,1)` with `--d-small` 200 ms; decisions.md, Motion |
| motion-easing-and-duration-applying-easing-and-duration-05: Standard 300ms, begin and end on screen. | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md | yes | `--ease-state: cubic-bezier(.2,0,0,1)` |
| motion-easing-and-duration-applying-easing-and-duration-06: Standard decelerate 250ms, enter the screen. | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md | yes | `--ease-out: cubic-bezier(0,0,0,1)`, `--d-panel: 250ms` |
| motion-easing-and-duration-applying-easing-and-duration-07: Standard accelerate 200ms, exit the screen. | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md | yes | `--ease-in: cubic-bezier(.3,0,1,1)`, `--d-small: 200ms` |
| motion-easing-and-duration-applying-easing-and-duration-08: Always ease; no linear motion for transitions. | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md, reference/apple-foundations/motion.md | yes | `--ease-linear` only in `.c-progress.indet` and `.c-btn.loading`; every other transition has a curve |
| motion-easing-and-duration-applying-easing-and-duration-09: Snappy take-off, soft landing. | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md | yes | `--ease-out` and `--ease-state` decelerate at the end; decisions.md, Motion |
| motion-easing-and-duration-applying-easing-and-duration-10: Use Emphasized easing for most transitions. | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md, reference/apple-foundations/motion.md | yes | Standard is the default (`--ease-state`); no emphasised curve exists; decisions.md, Motion |
| motion-easing-and-duration-applying-easing-and-duration-11: Use Standard for small, utility-focused, quick transitions and as the web fallback. | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md | yes | `--ease-state` is the standard curve on small state transitions |
| motion-easing-and-duration-applying-easing-and-duration-12: Choose easing type by how the element moves relative to the screen (on screen, entering, exiting). | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md | yes | `--ease-out` enters, `--ease-in` leaves for good, `--ease-state` on screen; decisions.md, Motion |
| motion-easing-and-duration-applying-easing-and-duration-16: Durations neither jarringly short nor so long people wait. | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md | yes | Shortest `--d-state` 100 ms, longest `--d-stage` 350 ms; no other durations |
| motion-easing-and-duration-applying-easing-and-duration-17: Don't: durations so short they become jarring. | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md | yes | No duration under `--d-state` 100 ms in `tokens-components.css` |
| motion-easing-and-duration-applying-easing-and-duration-18: Scale duration with the area the transition covers (small 200ms, large 500ms). | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md, reference/apple-foundations/motion.md | yes | `--d-small`, `--d-panel`, `--d-stage` graded by area, largest 350 ms; decisions.md, Motion |
| motion-easing-and-duration-applying-easing-and-duration-19: Exits, dismissals and collapses are shorter than entrances (e.g. 200ms vs 500ms). | reference/material-foundations/motion-easing-and-duration-applying-easing-and-duration.md | yes | Comment on the motion tokens: exits one step shorter than entrances; `--ease-in` for leaving |

## motion-easing-and-duration-tokens-specs (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| motion-easing-and-duration-tokens-specs-01: Implement easing and duration as tokens. | reference/material-foundations/motion-easing-and-duration-tokens-specs.md | yes | `--ease-*` and `--d-*` in `:root` |
| motion-easing-and-duration-tokens-specs-02: Emphasized easing for most transitions; no CSS form (use Standard as fallback). | reference/material-foundations/motion-easing-and-duration-tokens-specs.md | yes | No emphasised curve in `:root`; `--ease-state` standard is the only default |
| motion-easing-and-duration-tokens-specs-03: Emphasized decelerate: cubic-bezier(0.05, 0.7, 0.1, 1.0). | reference/material-foundations/motion-easing-and-duration-tokens-specs.md, reference/apple-foundations/motion.md | yes | `--ease-out` is `cubic-bezier(0,0,0,1)`; no emphasised decelerate curve in `:root` |
| motion-easing-and-duration-tokens-specs-04: Emphasized accelerate: cubic-bezier(0.3, 0.0, 0.8, 0.15). | reference/material-foundations/motion-easing-and-duration-tokens-specs.md | yes | `--ease-in` is `cubic-bezier(.3,0,1,1)` |
| motion-easing-and-duration-tokens-specs-05: Standard: cubic-bezier(0.2, 0.0, 0, 1.0). | reference/material-foundations/motion-easing-and-duration-tokens-specs.md | yes | `--ease-state: cubic-bezier(.2, 0, 0, 1)` |
| motion-easing-and-duration-tokens-specs-06: Standard decelerate: cubic-bezier(0, 0, 0, 1). | reference/material-foundations/motion-easing-and-duration-tokens-specs.md | yes | `--ease-out: cubic-bezier(0, 0, 0, 1)` |
| motion-easing-and-duration-tokens-specs-07: Standard accelerate: cubic-bezier(0.3, 0, 1, 1). | reference/material-foundations/motion-easing-and-duration-tokens-specs.md | yes | `--ease-in: cubic-bezier(.3, 0, 1, 1)` |
| motion-easing-and-duration-tokens-specs-08: Linear easing cubic-bezier(0, 0, 1, 1) exists (token file). | reference/material-foundations/motion-easing-and-duration-tokens-specs.md | yes | `--ease-linear: linear`, used only by loading bars |
| motion-easing-and-duration-tokens-specs-09: Legacy curves (0.4,0,0.2,1), (0.4,0,1,1), (0,0,0.2,1) exist for older products. | reference/material-foundations/motion-easing-and-duration-tokens-specs.md | yes | No legacy curve in `:root`; only the six `--ease-*` curves exist |
| motion-easing-and-duration-tokens-specs-10: Short durations 50/100/150/200ms for small utility transitions. | reference/material-foundations/motion-easing-and-duration-tokens-specs.md | yes | `--d-state` 100 ms and `--d-small` 200 ms |
| motion-easing-and-duration-tokens-specs-12: Medium durations 250/300/350/400ms for medium-area transitions. | reference/material-foundations/motion-easing-and-duration-tokens-specs.md | yes | `--d-panel` 250 ms and `--d-stage` 350 ms |
| motion-easing-and-duration-tokens-specs-13: Long durations 450 to 600ms with Emphasized for large expressive transitions (card to full screen 500ms). | reference/material-foundations/motion-easing-and-duration-tokens-specs.md, reference/apple-foundations/motion.md | yes | No duration above `--d-stage` 350 ms in `:root` |
| motion-easing-and-duration-tokens-specs-14: Extra long 700 to 1000ms, rare, for ambient transitions without input (carousel auto-advance). | reference/material-foundations/motion-easing-and-duration-tokens-specs.md, reference/apple-foundations/motion.md | yes | No ambient motion; `--d-toast` 6000 ms is a timer; decisions.md, Motion |

## motion-overview-how-it-works (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| motion-overview-how-it-works-01: Use one motion scheme for most motion in the product. | reference/material-foundations/motion-overview-how-it-works.md | yes | One set of `--d-*` and `--ease-*` in `:root`; decisions.md fixes table: no raw duration remains |
| motion-overview-how-it-works-02: Use the expressive (overshooting) scheme for most situations and hero moments. | reference/material-foundations/motion-overview-how-it-works.md, reference/apple-foundations/motion.md | no | Apple says otherwise; apple-foundations/motion.md: motion supports the work without overshadowing it (motion-02), so the system uses the standard curves only; `--ease-spatial` peaks 0.06% over |
| motion-overview-how-it-works-03: Use the standard scheme, with minimal bounce, for utilitarian products. | reference/material-foundations/motion-overview-how-it-works.md | yes | decisions.md, Motion: Material standard curves are the only scheme |
| motion-overview-how-it-works-04: Schemes can be swapped or customised without changing assigned tokens. | reference/material-foundations/motion-overview-how-it-works.md | yes | c-* classes use `var(--d-*)` and `var(--ease-*)` only; values edit in `:root` |
| motion-overview-how-it-works-05: Describe motion by stiffness, damping and initial velocity; damping 1 means no bounce. | reference/material-foundations/motion-overview-how-it-works.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| motion-overview-how-it-works-06: Reuse one spring across transitions, button effects and gestures for consistency. | reference/material-foundations/motion-overview-how-it-works.md | yes | `--ease-spatial` on `.c-tab-ind` and `.c-switch::after`, one curve for small moves |
| motion-overview-how-it-works-07: Motion must handle interruption and retargeting smoothly. | reference/material-foundations/motion-overview-how-it-works.md, reference/apple-foundations/motion.md | yes | State changes are CSS transitions; `@keyframes c-run` serves loading bars only |
| motion-overview-how-it-works-08: Two token types: spatial (position, rotation, size, corner shape) and effects (colour, opacity). | reference/material-foundations/motion-overview-how-it-works.md | yes | `--ease-spatial` and `--ease-effects` in `:root`; cuts are fixed so corner shape never animates |
| motion-overview-how-it-works-09: Spatial springs overshoot and bounce into place. | reference/material-foundations/motion-overview-how-it-works.md, reference/apple-foundations/motion.md | yes | `--ease-spatial` on the tab indicator and switch thumb; it peaks 0.06% over, so no bounce shows |
| motion-overview-how-it-works-10: Effects (colour, opacity) never overshoot. | reference/material-foundations/motion-overview-how-it-works.md | yes | `--ease-effects: cubic-bezier(.34, .8, .34, 1)`; no y above 1 |
| motion-overview-how-it-works-11: Three speeds per type: default for most, fast for small elements, slow for large ones. | reference/material-foundations/motion-overview-how-it-works.md | yes | `--d-state` and `--d-small` fast, `--d-panel` default, `--d-stage` slow; decisions.md, Motion |
| motion-overview-how-it-works-14: Slow: full-screen animations and full-screen content refresh. | reference/material-foundations/motion-overview-how-it-works.md | yes | Handed to the motion, app-shell pages (decisions.md, Hand-offs) |
| motion-overview-how-it-works-16: Custom components get motion through the same tokens. | reference/material-foundations/motion-overview-how-it-works.md | yes | Every c-* transition uses the `--d-*` and `--ease-*` tokens, none a raw value |
| motion-overview-how-it-works-17: Level 1: the preset schemes should cover all motion needs. | reference/material-foundations/motion-overview-how-it-works.md | yes | No per-component curve in `tokens-components.css`; all use `--ease-*` |
| motion-overview-how-it-works-18: Level 2 and 3: custom schemes and per-element scheme swaps (Compose MotionScheme, CompositionLocal). | reference/material-foundations/motion-overview-how-it-works.md | yes | Tokens are `:root` custom properties, so a container may override them; no rule does by default |

## motion-overview-specs (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| motion-overview-specs-01: On web, use springs when possible; otherwise curves that mimic them for animations without interruption or gestures. | reference/material-foundations/motion-overview-specs.md | yes | CSS transitions with `--ease-*` cubic-bezier curves; no JS spring library |
| motion-overview-specs-02: Spring composites combine damping and stiffness; easing, duration and path tokens are legacy. | reference/material-foundations/motion-overview-specs.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| motion-overview-specs-03: Spring token values: fast/default/slow spatial damping 0.9, stiffness 1400/700/300; fast/default/slow effects damping 1, stiffness 3800/1600/800. | reference/material-foundations/motion-overview-specs.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| motion-overview-specs-04: Standard spatial: cubic-bezier(0.27, 1.06, 0.18, 1.00) at 350 / 500 / 750ms. | reference/material-foundations/motion-overview-specs.md, reference/apple-foundations/motion.md | yes | `--ease-spatial: cubic-bezier(.27, 1.06, .18, 1)` at `--d-small`, the system's shorter duration; it peaks 0.06% over, with no visible overshoot |
| motion-overview-specs-05: Standard and expressive effects: fast cubic-bezier(0.31, 0.94, 0.34, 1.00) 150ms; default (0.34, 0.80, 0.34, 1.00) 200ms; slow (0.34, 0.88, 0.34, 1.00) 300ms. | reference/material-foundations/motion-overview-specs.md | yes | `--ease-effects: cubic-bezier(.34, .8, .34, 1)` on colour and opacity transitions |
| motion-overview-specs-06: Expressive spatial: fast (0.42, 1.67, 0.21, 0.90) 350ms; default (0.38, 1.21, 0.22, 1.00) 500ms; slow (0.39, 1.29, 0.35, 0.98) 650ms. | reference/material-foundations/motion-overview-specs.md, reference/apple-foundations/motion.md | yes | No expressive spatial curve in `:root` |
| motion-overview-specs-07: The legacy easing and duration tokens are the fallback and still drive transitions. | reference/material-foundations/motion-overview-specs.md | yes | `--ease-*` and `--d-*` drive every transition and panel; decisions.md, Motion |

## motion-transitions-applying-transitions (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| motion-transitions-applying-transitions-01: Under reduced-motion settings, use subtle fades instead of sliding or scaling. | reference/material-foundations/motion-transitions-applying-transitions.md, reference/apple-foundations/accessibility.md | yes | Under reduced motion movement is instant and colour and opacity changes keep a --d-state fade |
| motion-transitions-applying-transitions-02: Under reduced motion, disable decorative effects such as parallax and shape morphing. | reference/material-foundations/motion-transitions-applying-transitions.md | yes | Under reduced motion --material-blur and --scrim-blur turn off and scale effects stop |
| motion-transitions-applying-transitions-03: Apply the same transition type consistently across the product. | reference/material-foundations/motion-transitions-applying-transitions.md | yes | One set of motion tokens gives every component the same transition; decisions.md, Motion |
| motion-transitions-applying-transitions-05: Avoid jump cuts by default. | reference/material-foundations/motion-transitions-applying-transitions.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| motion-transitions-applying-transitions-06: Where pure efficiency matters, such as opening a menu in a productivity app, a jump cut may be preferred. | reference/material-foundations/motion-transitions-applying-transitions.md, reference/apple-foundations/motion.md | yes | Menus and table hover change instantly or on `--d-state`; `.c-mi` and `.c-table` rows have no longer transition |
| motion-transitions-applying-transitions-07: Keep a coherent spatial model; don't switch layout axis between states of one element. | reference/material-foundations/motion-transitions-applying-transitions.md | yes | Handed to the motion, layout pages (decisions.md, Hand-offs) |
| motion-transitions-applying-transitions-08: Move grouped elements along one primary axis; only hero elements persist. | reference/material-foundations/motion-transitions-applying-transitions.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| motion-transitions-applying-transitions-09: Don't animate many persistent elements independently. | reference/material-foundations/motion-transitions-applying-transitions.md | yes | `--d-stagger` 60 ms token exists for a group entering together |
| motion-transitions-applying-transitions-10: Fade old content fully out before fading new content in. | reference/material-foundations/motion-transitions-applying-transitions.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| motion-transitions-applying-transitions-11: If a cross fade is unavoidable, keep it quick and in the fastest part of the transition. | reference/material-foundations/motion-transitions-applying-transitions.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| motion-transitions-applying-transitions-13: Keep transitions simple; no bouncy springs on common transitions. | reference/material-foundations/motion-transitions-applying-transitions.md, reference/apple-foundations/motion.md | yes | decisions.md, Motion: no bouncy springs; standard curves only |
| motion-transitions-applying-transitions-14: Reserve container transform for hero moments, shallow hierarchies and seamless connections. | reference/material-foundations/motion-transitions-applying-transitions.md | yes | Handed to the motion, card pages (decisions.md, Hand-offs) |
| motion-transitions-applying-transitions-15: Don't use container transform in deep hierarchies or for frequent utility navigation. | reference/material-foundations/motion-transitions-applying-transitions.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| motion-transitions-applying-transitions-16: Use container transform, not forward and backward, for hero moments. | reference/material-foundations/motion-transitions-applying-transitions.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| motion-transitions-applying-transitions-17: Forward and backward: use the platform default. | reference/material-foundations/motion-transitions-applying-transitions.md | yes | --slide-distance (--s6) with --d-panel for forward and back slides (decisions.md, Motion) |
| motion-transitions-applying-transitions-18: Caution: container transforms need custom work and feel excessive when frequent. | reference/material-foundations/motion-transitions-applying-transitions.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| motion-transitions-applying-transitions-21: Don't use lateral for hierarchical navigation. | reference/material-foundations/motion-transitions-applying-transitions.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| motion-transitions-applying-transitions-24: Don't use enter and exit for hierarchical navigation. | reference/material-foundations/motion-transitions-applying-transitions.md | yes | Handed to the motion page (decisions.md, Hand-offs) |

## motion-transitions-transition-patterns (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| motion-transitions-transition-patterns-01: Transitions are the top priority of motion work; they show how the app works. | reference/material-foundations/motion-transitions-transition-patterns.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| motion-transitions-transition-patterns-02: Use six named patterns: container transform, forward and backward, lateral, top level, enter and exit, skeleton loaders. | reference/material-foundations/motion-transitions-transition-patterns.md | yes | Handed to the motion page (decisions.md, Hand-offs) |
| motion-transitions-transition-patterns-03: Container transform: an element grows into its detail view, with a persistent container or hero element linking start and end. | reference/material-foundations/motion-transitions-transition-patterns.md, reference/apple-foundations/motion.md | yes | Handed to the motion, card, panel pages (decisions.md, Hand-offs) |
| motion-transitions-transition-patterns-05: Forward and backward: horizontal slide plus fade between hierarchy levels. | reference/material-foundations/motion-transitions-transition-patterns.md | yes | Handed to the motion, app-shell pages (decisions.md, Hand-offs) |
| motion-transitions-transition-patterns-16: Entry location builds a coherent spatial model (notifications from top, nav drawer from left, sheets from bottom). | reference/material-foundations/motion-transitions-transition-patterns.md, reference/apple-foundations/motion.md | yes | Handed to the motion, app-shell, messages pages (decisions.md, Hand-offs) |

## shape-corner-radius-scale (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| shape-corner-radius-scale-01: Define every rectangular shape from one corner scale of tokens. | reference/material-foundations/shape-corner-radius-scale.md | yes | `--cut-s` 4, `--cut-m` 8, `--cut-l` 12 px; every `c-*` radius reads a `--cut-*` token. |
| shape-corner-radius-scale-02: Have tokens for all corners and per-corner value tokens. | reference/material-foundations/shape-corner-radius-scale.md | yes | `--cut-*` sets size; each class writes `var(--cut-m) 0 var(--cut-m) 0`, so only top left and bottom right are cut. |
| shape-corner-radius-scale-03: None = 0 dp. | reference/material-foundations/shape-corner-radius-scale.md | yes | Square where frames meet: `.c-table`, `.c-banner`, `.c-top`, `.c-navbar`, `.c-divider` carry no radius. |
| shape-corner-radius-scale-04: Extra small = 4 dp. | reference/material-foundations/shape-corner-radius-scale.md | no | Dawid's rule: cut corners; role taken by --cut-s (4 px) on chips, tags, small controls. |
| shape-corner-radius-scale-05: Small = 8 dp. | reference/material-foundations/shape-corner-radius-scale.md | no | Dawid's rule: cut corners; role taken by --cut-s (4 px) on buttons and fields; menus take --cut-m. |
| shape-corner-radius-scale-06: Medium = 12 dp. | reference/material-foundations/shape-corner-radius-scale.md | no | Dawid's rule: cut corners; role taken by --cut-m (8 px) on cards, popovers. |
| shape-corner-radius-scale-07: Large = 16 dp. | reference/material-foundations/shape-corner-radius-scale.md | no | Dawid's rule: cut corners; role taken by --cut-m (8 px) on panels and large cards. |
| shape-corner-radius-scale-08: Large increased = 20 dp. | reference/material-foundations/shape-corner-radius-scale.md | no | Dawid's rule: cut corners; role taken by --cut-l (12 px) on the largest frames. |
| shape-corner-radius-scale-09: Extra large = 28 dp. | reference/material-foundations/shape-corner-radius-scale.md | no | Dawid's rule: cut corners; role taken by --cut-l (12 px) on dialogs, `.c-dialog`. |
| shape-corner-radius-scale-10: Extra large increased = 32 dp. | reference/material-foundations/shape-corner-radius-scale.md | no | Dawid's rule: cut corners; role taken by --cut-l (12 px) on the largest frames. |
| shape-corner-radius-scale-11: Extra extra large = 48 dp. | reference/material-foundations/shape-corner-radius-scale.md | no | Dawid's rule: cut corners; role taken by --cut-l (12 px) on the largest cut, hero frames only. |
| shape-corner-radius-scale-13: Assign a scale step to each component by the shape wanted. | reference/material-foundations/shape-corner-radius-scale.md | yes | `.c-btn` `--cut-s`, `.c-card` and `.c-pop` `--cut-m`, `.c-dialog` `--cut-l`: cut follows frame size. |
| shape-corner-radius-scale-14: Shapes may be symmetric or asymmetric, from the same scale. | reference/material-foundations/shape-corner-radius-scale.md | yes | Every class writes `var(--cut-*) 0 var(--cut-*) 0`; top right and bottom left stay square. |
| shape-corner-radius-scale-15: Closely grouped items (menus, split buttons) use inner corners mapped to single-corner tokens. | reference/material-foundations/shape-corner-radius-scale.md | yes | `.c-btn-group.connected` and `.c-split-btn` cut only the outer top left and bottom right; inner corners square |
| shape-corner-radius-scale-16: Use the scale consistently; customize only for hero moments or custom components. | reference/material-foundations/shape-corner-radius-scale.md | yes | decisions.md, Space, shape and lines: cuts on the 4 px scale; classes use tokens, never a literal. |
| shape-corner-radius-scale-17: Changing a style's size changes every component mapped to it unless overridden. | reference/material-foundations/shape-corner-radius-scale.md | yes | Changing `--cut-m` in `:root` changes `.c-card`, `.c-panel`, `.c-menu`, `.c-pop`. |
| shape-corner-radius-scale-18: A component can be remapped to a different style. | reference/material-foundations/shape-corner-radius-scale.md | yes | Each class names its own `--cut-*`, changed in that one rule. |
| shape-corner-radius-scale-19: The style family can be cut instead of rounded. | reference/material-foundations/shape-corner-radius-scale.md | yes | `* { corner-shape: bevel }` cuts every frame; decisions.md, Space, shape and lines. |
| shape-corner-radius-scale-20: With cut corners, add padding so content and images are not clipped in dense components. | reference/material-foundations/shape-corner-radius-scale.md | yes | Menu item text starts --s1 + --s2 (12 px) in, past the --cut-m cut; cards and popovers pad --pad-surface |
| shape-corner-radius-scale-21: Caution: do not put large or full corners on information-dense components such as cards. | reference/material-foundations/shape-corner-radius-scale.md | yes | `.c-card` and `.c-panel` use `--cut-m`; only `.c-dialog` takes `--cut-l`. |
| shape-corner-radius-scale-23: Nested shapes must not share the same corner size; inner = outer − padding. | reference/material-foundations/shape-corner-radius-scale.md | yes | Nested frames step down: `.c-dialog` `--cut-l` holds `.c-btn` `--cut-s`; `.c-menu` `--cut-m` holds `.c-mi` `--cut-s`. |
| shape-corner-radius-scale-24: Do / don't: different radii for nested components; not the same radius. | reference/material-foundations/shape-corner-radius-scale.md | yes | Handed to the shape page (decisions.md, Hand-offs) |
| shape-corner-radius-scale-25: Use library shapes for mostly visual elements, sparingly, never on text-heavy containers. | reference/material-foundations/shape-corner-radius-scale.md | yes | `.c-surface`, `.c-card`, `.c-panel` are plain cut rectangles; no decorative shape classes exist. |

## shape-overview-principles (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| shape-overview-principles-01: Use abstract shapes thoughtfully, for emphasis and decoration only. | reference/material-foundations/shape-overview-principles.md | yes | `* { corner-shape: bevel }` and the angular `sprite.html` icons are the one shape language. |
| shape-overview-principles-03: Rectangles are fully rounded in all corners by default. | reference/material-foundations/shape-overview-principles.md | no | Dawid's rule: no pills or fully rounded shapes; containers cut by `--cut-s/m/l` at top left and bottom right. |
| shape-overview-principles-04: Individual corners can be set to make asymmetric shapes. | reference/material-foundations/shape-overview-principles.md | yes | Every `c-*` radius cuts only top left and bottom right; joined edges have no radius. |
| shape-overview-principles-06: Use shape and type together so they share visual attributes. | reference/material-foundations/shape-overview-principles.md | yes | `--face-text` Archivo and `--face-figure` Big Shoulders Display beside angular `sprite.html` frames and cut corners. |
| shape-overview-principles-07: Morph shapes to communicate interaction states, actions in progress and environmental change. | reference/material-foundations/shape-overview-principles.md | yes | States by `--layer-*`, border and fill, no morph; `.c-progress` is square with a stop mark. |
| shape-overview-principles-08: Use contrast between shapes (square against rounded, sharp shapes) to create tension and draw attention. | reference/material-foundations/shape-overview-principles.md | yes | Cut on free-standing frames, square where frames meet; `--cut-s/m/l` by frame size. |
| shape-overview-principles-09: Do not give a single shape a fixed meaning. | reference/material-foundations/shape-overview-principles.md | yes | Every frame takes the same cut; meaning comes from `sprite.html` icon, word and `.c-status` colour. |
| shape-overview-principles-10: Use abstract shapes sparingly and never at the cost of clarity; each must have a reason. | reference/material-foundations/shape-overview-principles.md | yes | decisions.md, Space, shape and lines: one cut family; no other shape tokens or classes exist. |
| shape-overview-principles-11: Caution: shapes that differ without a clear reason add clutter. | reference/material-foundations/shape-overview-principles.md | yes | One cut style by `* { corner-shape: bevel }`; no second shape in any class. |
| shape-overview-principles-12: Use shape freely in non-interactive decoration: graphics, photo cropping, avatar masks. | reference/material-foundations/shape-overview-principles.md | yes | .c-img crops images and avatars to the cut frame |
| shape-overview-principles-13: Use shape and motion on layers to give a 2.5D sense of depth. | reference/material-foundations/shape-overview-principles.md | yes | Depth only from `--depth-card/raised/overlay`; no shape motion in any class. |

## shape-shape-morph (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| shape-shape-morph-03: Morph uses the expressive (bouncy) motion scheme by default, standard when needed. | reference/material-foundations/shape-shape-morph.md | no | Apple says otherwise; apple-foundations/motion.md: no gratuitous motion (motion-02); shapes do not morph, and transitions use the standard curves |
| shape-shape-morph-04: A button group shows interaction by morphing its buttons. | reference/material-foundations/shape-shape-morph.md | yes | `.c-btn.is-sel` and `[aria-pressed="true"]` change fill and border only; no size change; decisions.md, Component classes. |

## spacing-applying-spacing (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| spacing-applying-spacing-01: Keep spacing a simple linear scale. | reference/material-foundations/spacing-applying-spacing.md | yes | `--s1..--s8`: 4, 8, 12, 16, 24, 32, 48, 64. |
| spacing-applying-spacing-02: Spacing logic lives inside each component: component padding tokens map to system tokens. | reference/material-foundations/spacing-applying-spacing.md | yes | Component classes read `--s*` in their own padding and gap, for example `.c-btn`, `.c-card`. |
| spacing-applying-spacing-03: Components may come pre-mapped to system tokens; the mapping can change for density. | reference/material-foundations/spacing-applying-spacing.md | yes | Classes are mapped to `--s*` and `--size-control*`; density only changes `--size-row` and `--size-row-compact`. |
| spacing-applying-spacing-04: Use system tokens in custom components and layouts instead of hard-coded values. | reference/material-foundations/spacing-applying-spacing.md | yes | Every class spaces with `--s1..--s8`; decisions.md, Space, shape and lines. |
| spacing-applying-spacing-05: If a needed token is missing, add one to the system. | reference/material-foundations/spacing-applying-spacing.md | yes | `--margin-page` and `--gap-pane` were added to `:root`; decisions.md says tokens live in `tokens-components.css`. |
| spacing-applying-spacing-06: Keep the same spacing when text scales to 200%. | reference/material-foundations/spacing-applying-spacing.md | yes | Spacing in px tokens, type in rem `--type-*`; `.c-nav a` uses `min-height` so rows grow. |
| spacing-applying-spacing-07: Change a component's spacing mapping once to change it product-wide (button top padding space125 → space200). | reference/material-foundations/spacing-applying-spacing.md | yes | Padding is set once in each class, for example `.c-btn.sm` `padding: 0 var(--s3)`. |
| spacing-applying-spacing-08: New space tokens follow the multiplier pattern (space225 = 18 dp). | reference/material-foundations/spacing-applying-spacing.md | yes | decisions.md: every space is a token on the 4 px scale. |
| spacing-applying-spacing-09: Tokenize shared spacing patterns (a surface content horizontal padding used by cards and sheets). | reference/material-foundations/spacing-applying-spacing.md | yes | --pad-surface on .c-surface, .c-material, .c-card, .c-pop; --pad-dialog on .c-dialog |

## spacing-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| spacing-overview-01: Apply spacing tokens to all margins, padding and gaps; no hard-coded values. | reference/material-foundations/spacing-overview.md | yes | Spacing in the classes is `--s1..--s8`; decisions.md: no raw space remains. |
| spacing-overview-02: Adapt spacing to context and density settings. | reference/material-foundations/spacing-overview.md | yes | .is-compact changes the row height only; spacing stays on --s1 to --s8 |
| spacing-overview-03: Use an 8 dp base scale, space100 = 8 dp. | reference/material-foundations/spacing-overview.md | yes | `--s1` 4 to `--s8` 64; Material 8 dp is `--s2`. |
| spacing-overview-04: Spacing is named by flow (horizontal, vertical) or position (leading, trailing, top, bottom, gap). | reference/material-foundations/spacing-overview.md | yes | `padding-inline-end`, `margin-inline-start`, `inset-inline-start` and `gap` throughout; decisions.md, Space, shape and lines. |
| spacing-overview-05: Larger components take larger padding steps (small button bottom space200 vs large space400; leading space300 vs space600). | reference/material-foundations/spacing-overview.md | yes | Larger buttons take larger padding: `.c-btn.sm` `--s3`, default `--s4`, `.lg` `--s5` (values from reference/components/button.md, button-49) |
| spacing-overview-06: Define only the recommended units; extend the scale when needed. | reference/material-foundations/spacing-overview.md | yes | New steps go in `:root` of `tokens-components.css`, as `--margin-page` and `--gap-pane` did; decisions.md. |
| spacing-overview-07: Scale values include 2, 4, 6, 8 at the small end and 48, 56, 64, 72 at the top. | reference/material-foundations/spacing-overview.md | yes | `--s1`, `--s2`, `--s7`, `--s8`; 2 px only as `--line-2` and `--ring-offset`. |
| spacing-overview-08: In components, spacing sets vertical and horizontal padding and vertical and horizontal gaps between parts. | reference/material-foundations/spacing-overview.md | yes | Each class sets padding and gap with `--s*`, for example `.c-input` `--s3`, `.c-btn` `--s2` gap. |
| spacing-overview-11: Spacing has three categories: padding, gap, margin. | reference/material-foundations/spacing-overview.md | yes | Padding and gap on `--s*`; margin on `--margin-page`; gap pane on `--gap-pane`. |
| spacing-overview-12: Leading and trailing swap in right-to-left languages. | reference/material-foundations/spacing-overview.md | yes | Logical margins and insets in every class, the dialog head and tab indicator included |
| spacing-overview-13: A component may change its margin with state while keeping padding and gaps (search 24 → 12 dp margin when focused). | reference/material-foundations/spacing-overview.md | yes | decisions.md, States: nothing moves or resizes on a state change; `.c-input` keeps its box on focus. |
| spacing-overview-15: Padding buffers content from the container edge, on any axis or edge. | reference/material-foundations/spacing-overview.md | yes | `padding` on `.c-surface`, `.c-card`, `.c-pop`, `.c-dialog` buffers content from the edge. |
| spacing-overview-16: Simple components use one horizontal and one vertical gap; complex ones name gaps by their neighbours (icon-label gap). | reference/material-foundations/spacing-overview.md | yes | `.c-btn`, `.c-nav a`, `.c-mi` use `gap: var(--s2)` between icon and label. |
| spacing-overview-17: Use padding and gaps before margins; margins only beyond the parent's padding or in layouts. | reference/material-foundations/spacing-overview.md | yes | Only .c-stack, .c-row, .c-grid and .c-split set space between items |
| spacing-overview-18: Do: set padding and gaps on the parent container. Don't: set margins on child elements. | reference/material-foundations/spacing-overview.md | yes | Handed to the spacing page (decisions.md, Hand-offs) |

## spacing-tokens (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| spacing-tokens-01: Use system spacing tokens as a linear range covering most needs. | reference/material-foundations/spacing-tokens.md | yes | `--s1..--s8` in `tokens-components.css`, plain CSS custom properties. |
| spacing-tokens-02: Base unit 8 dp (space100). | reference/material-foundations/spacing-tokens.md | yes | `--s1` 4 px base; Material 8 dp is `--s2`. |
| spacing-tokens-03: 0 (space0). | reference/material-foundations/spacing-tokens.md | yes | 0 is written as 0 in `padding: 0 var(--s4)`; no token. |
| spacing-tokens-04: 16 dp (space200). | reference/material-foundations/spacing-tokens.md | yes | `--s4` is 16 px. |
| spacing-tokens-05: 24 dp (space300). | reference/material-foundations/spacing-tokens.md | yes | `--s5` is 24 px. |
| spacing-tokens-06: 32 dp (space400). | reference/material-foundations/spacing-tokens.md | yes | `--s6` is 32 px. |
| spacing-tokens-07: 40 dp (space500). | reference/material-foundations/spacing-tokens.md | yes | No 40 step in `--s1..--s8`; `--s6` or `--s7` by context. |
| spacing-tokens-08: 48 dp (space600). | reference/material-foundations/spacing-tokens.md | yes | `--s7` is 48 px. |
| spacing-tokens-09: 56 dp (space700). | reference/material-foundations/spacing-tokens.md | yes | No 56 step; `--s7` is the nearest. |
| spacing-tokens-10: 64 dp (space800). | reference/material-foundations/spacing-tokens.md | yes | `--s8` is 64 px. |
| spacing-tokens-11: 72 dp (space900). | reference/material-foundations/spacing-tokens.md | yes | No 72 step; `--s8` is the largest. |
| spacing-tokens-12: Nested units 2 dp (0.25x) and 6 dp (0.75x). | reference/material-foundations/spacing-tokens.md | yes | No 2 or 6 step; 2 px only as `--line-2` and `--ring-offset`. |
| spacing-tokens-13: Nested units 4 dp (0.5x) and 10 dp (1.25x). | reference/material-foundations/spacing-tokens.md | yes | 4 px is `--s1`; 10 maps to `--s3` (12 px). |
| spacing-tokens-14: Define only nested units that common layouts and components use. | reference/material-foundations/spacing-tokens.md | yes | `:root` defines only `--s1..--s8`, `--margin-page`, `--gap-pane`; no nested units. |
| spacing-tokens-15: Apply adaptive and density logic on the component attribute, mapped to system tokens. | reference/material-foundations/spacing-tokens.md | yes | .is-compact sets --size-row, which .c-table td reads |
| spacing-tokens-16: Name component spacing by padding, margin, gap plus horizontal, vertical, leading, trailing, top, bottom; not "space". | reference/material-foundations/spacing-tokens.md | yes | Handed to the spacing page (decisions.md, Hand-offs) |

## styles-hub (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| styles-hub-03: Cards link to the topic's first article; whole card is the link. | reference/material-foundations/styles-hub.md | yes | `.c-card h4 a::after` makes the whole card one link |
| styles-hub-05: Describe shape as a scale from square to fully circular. | reference/material-foundations/styles-hub.md | no | Dawid's rule: cut corners; the Shape card describes `--cut-s`, `--cut-m`, `--cut-l` |
| styles-hub-06: Describe colour through dynamic, user-chosen colour. | reference/material-foundations/styles-hub.md | yes | Fixed role tokens and one `--accent` in `:root` |
| styles-hub-07: Describe the icon set by its variants (weights, styles). | reference/material-foundations/styles-hub.md | yes | One angular set in sprite.html at `--size-icon-sm`, `--size-icon`, `--size-icon-lg` |

## typography-applying-type (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| typography-applying-type-01: Organise styles into named roles that build a clear page hierarchy. | reference/material-foundations/typography-applying-type.md | yes | Ten `.c-text-*` roles; decisions.md, Type table |
| typography-applying-type-02: Reserve display styles for short, important text or numerals. | reference/material-foundations/typography-applying-type.md | yes | `.c-text-figure`, `--type-figure`, `--type-figure-sm`; `.fig b` |
| typography-applying-type-03: Use a more expressive face for display text. | reference/material-foundations/typography-applying-type.md, reference/apple-foundations/typography.md | yes | `--face-figure` Big Shoulders Display for figures only; no further faces |
| typography-applying-type-04: Set the optical size to match usage when available. | reference/material-foundations/typography-applying-type.md, reference/apple-foundations/typography.md | yes | No optical axis; `--wdth-*`, `--weight-*` and `--tracking-*` tune size |
| typography-applying-type-05: Headlines for short, high-emphasis text marking primary regions. | reference/material-foundations/typography-applying-type.md | yes | `.c-text-title`, `.c-text-display` |
| typography-applying-type-06: Keep expressive headlines readable through line height and letter spacing. | reference/material-foundations/typography-applying-type.md | yes | `--tracking-heading` on h1 to h3 and section headings, `--tracking-title` on `.c-text-title` and `.c-text-display`, `--tracking-subsection` at 17 px; `--leading-heading` 1.25 |
| typography-applying-type-07: Titles for medium-emphasis short text that divides secondary regions. | reference/material-foundations/typography-applying-type.md | yes | `.c-text-section`, `.c-text-subsection` |
| typography-applying-type-08: Use caution with expressive faces in titles. | reference/material-foundations/typography-applying-type.md | yes | `.c-text-section` and `.c-text-subsection` set `--face-text` |
| typography-applying-type-09: Body styles for longer passages, in a face readable at small sizes. | reference/material-foundations/typography-applying-type.md | yes | `--type-body` for interface text; `--type-reading` with `--measure` |
| typography-applying-type-10: Avoid expressive or decorative fonts for body text. | reference/material-foundations/typography-applying-type.md | yes | `body` and `.c-text-reading` at `--wdth-text` 100 in `--face-text` |
| typography-applying-type-11: Label styles for text inside components and very small text like captions; buttons use the large label. | reference/material-foundations/typography-applying-type.md | yes | `.c-text-label` (`--type-label`, `--weight-label`), `.c-text-caption`; `.c-btn` uses `--weight-label` |
| typography-applying-type-12: Labels must read quickly at small sizes. | reference/material-foundations/typography-applying-type.md | yes | `--type-caption` 12 px floor; decisions.md, Dawid's rules: no tracked all-caps |
| typography-applying-type-13: On the web, typeset with line height as the bounding box, padding and container measurements. | reference/material-foundations/typography-applying-type.md | yes | `--size-control*` heights, `--s1..--s8` padding, `--leading-*` tokens; no baseline offsets |
| typography-applying-type-14: Text centres vertically in its box by half-leading; position comes from box and font metrics. | reference/material-foundations/typography-applying-type.md | yes | Controls centre text with `align-items: center` in `--size-control*` boxes |
| typography-applying-type-15: Specify distances from fixed reference points such as the container edge, automated in CSS. | reference/material-foundations/typography-applying-type.md | yes | `--s1..--s8`, `--margin-page`, `--gap-pane` |
| typography-applying-type-16: Measure box height, centre with equal padding, then derive spacing (three steps). | reference/material-foundations/typography-applying-type.md | yes | Handed to the typography, spacing pages (decisions.md, Hand-offs) |
| typography-applying-type-18: Line height about 1.2 times size for title, headline and display. | reference/material-foundations/typography-applying-type.md | yes | `--leading-heading` 1.25 on heading roles |
| typography-applying-type-19: Line height about 1.5 times size for body and label. | reference/material-foundations/typography-applying-type.md, reference/apple-foundations/typography.md | no | Apple says otherwise; apple-foundations/typography.md: macOS body is 13 on 16 (typography-26), so `--leading-body` and `--leading-label` are 1.25; reading keeps 1.6 |
| typography-applying-type-20: Avoid line heights too tight (breaks flow) or too loose (lines lose cohesion). | reference/material-foundations/typography-applying-type.md | yes | Leading tokens span 1.25 to 1.6 only |
| typography-applying-type-21: Use tabular figures in tables and changing values such as clocks. | reference/material-foundations/typography-applying-type.md | yes | `.num`, `.c-table .n`, `.c-text-figure`, `.c-tab .cnt` set `tabular-nums` |
| typography-applying-type-23: Align icons with type for cohesion. | reference/material-foundations/typography-applying-type.md | yes | `--size-icon*` in rem, `--stroke-icon*`; decisions.md, Icons |
| typography-applying-type-24: Text meets sufficient contrast with its background. | reference/material-foundations/typography-applying-type.md | yes | decisions.md, Colour: text tokens keep 4.5:1 on `--ground` |
| typography-applying-type-25: 3:1 for large text, 4.5:1 for small text. | reference/material-foundations/typography-applying-type.md, reference/apple-foundations/accessibility.md | yes | decisions.md, Colour: `--text` and `--text-muted` meet 4.5:1; `--text-faint` placeholder only |
| typography-applying-type-26: Default text colour is on-surface; on-surface-variant a strong alternative. | reference/material-foundations/typography-applying-type.md | yes | `--text` default, `--text-muted` secondary, `--text-faint` placeholder and disabled |
| typography-applying-type-27: Links use the primary colour; tertiary for less prominent links. | reference/material-foundations/typography-applying-type.md | yes | `a` keeps `--text` colour with `--accent` underline, `--link-offset` |

## typography-editorial-treatments (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| typography-editorial-treatments-01: Use editorial type treatments only for standalone showcase moments, not functional layouts. | reference/material-foundations/typography-editorial-treatments.md | yes | `--face-figure` appears only in `.c-text-figure` and `.fig b` |
| typography-editorial-treatments-03: Match type treatment to the tone of the content or emotion. | reference/material-foundations/typography-editorial-treatments.md | yes | Handed to the typography page (decisions.md, Hand-offs) |
| typography-editorial-treatments-04: Let people personalise type to express their voice. | reference/material-foundations/typography-editorial-treatments.md | yes | Fixed `--face-*` and `--type-*` tokens; no user-set type |
| typography-editorial-treatments-05: Use type to express bespoke functionality (axes responding to a control). | reference/material-foundations/typography-editorial-treatments.md | yes | No axis animation in the CSS; `--face-figure` static |
| typography-editorial-treatments-06: Make similar editorial moments consistent, with tokens for each. | reference/material-foundations/typography-editorial-treatments.md | yes | `--type-figure`, `--type-figure-sm`, `--weight-figure`, `--leading-figure` |
| typography-editorial-treatments-07: Match the emotional tone of text to the task. | reference/material-foundations/typography-editorial-treatments.md | yes | Handed to the typography, writing pages (decisions.md, Hand-offs) |
| typography-editorial-treatments-08: Don't mix multiple or clashing editorial styles in one layout. | reference/material-foundations/typography-editorial-treatments.md | yes | Handed to the typography, dashboard pages (decisions.md, Hand-offs) |
| typography-editorial-treatments-09: Don't mimic personalisation theming. | reference/material-foundations/typography-editorial-treatments.md | yes | Fixed colour and type tokens in `:root`; no user theming |
| typography-editorial-treatments-10: Don't use editorial treatments in labels or just to convey information. | reference/material-foundations/typography-editorial-treatments.md | yes | `--face-figure` used only by figure classes, never by labels |
| typography-editorial-treatments-11: Use weight to match feeling; avoid very light weights for body text. | reference/material-foundations/typography-editorial-treatments.md, reference/apple-foundations/typography.md | yes | `--weight-text` 400 is the lowest weight token |
| typography-editorial-treatments-12: Avoid excessive weight at small sizes. | reference/material-foundations/typography-editorial-treatments.md | yes | `--weight-label-em` 600 is the heaviest at 12 and 13 px |
| typography-editorial-treatments-13: Use grade to change emphasis without reflowing text. | reference/material-foundations/typography-editorial-treatments.md | yes | Tabs, top-bar links and section heads keep one weight across states, so text never reflows |
| typography-editorial-treatments-14: Use negative grade in dark mode to counter apparent heaviness. | reference/material-foundations/typography-editorial-treatments.md | yes | Handed to the text-styles page (decisions.md, Hand-offs) |
| typography-editorial-treatments-15: Narrow widths fit more characters at small sizes, such as labels. | reference/material-foundations/typography-editorial-treatments.md | yes | Text and labels use `--wdth-text` 100; `--wdth-heading` only on headings |
| typography-editorial-treatments-16: Avoid wide styles where space is limited, such as a top app bar. | reference/material-foundations/typography-editorial-treatments.md | yes | .c-brand uses --wdth-text in the top bar |
| typography-editorial-treatments-17: Use an optical size that matches the type size; never a large optical size at small sizes. | reference/material-foundations/typography-editorial-treatments.md | yes | No optical axis; `--type-figure-sm` 28 px floor for `--face-figure` |

## typography-fonts (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| typography-fonts-01: Use one default text face across all components. | reference/material-foundations/typography-fonts.md | yes | `--face-text` on `body` and every component |
| typography-fonts-02: Prefer a variable font for its extra axes. | reference/material-foundations/typography-fonts.md | yes | `--wdth-text`, `--wdth-heading`, `--weight-*` drive Archivo's axes |
| typography-fonts-03: Pick a text face with wide glyph and language coverage. | reference/material-foundations/typography-fonts.md | yes | `--face-text` stack ends in `Helvetica Neue, Arial, sans-serif` |
| typography-fonts-04: Offer a serif for long comfortable reading. | reference/material-foundations/typography-fonts.md, reference/apple-foundations/typography.md | yes | No serif; `--type-reading` with `--measure` in `--face-text` |
| typography-fonts-05: Use a monospaced face for code and for vertically aligned numbers. | reference/material-foundations/typography-fonts.md | yes | `--face-code` for code; `.num` and `.c-table .n` use `tabular-nums` |
| typography-fonts-06: Provide a global fallback face for unsupported scripts. | reference/material-foundations/typography-fonts.md | yes | `--face-text` ends in `sans-serif`; Noto can be inserted before it |
| typography-fonts-07: Define the fallback order explicitly, from the brand face down to the global face. | reference/material-foundations/typography-fonts.md | yes | `--face-text`, `--face-figure`, `--face-code` stacks exactly as stated |
| typography-fonts-08: Fallback faces should keep a similar look so branding survives. | reference/material-foundations/typography-fonts.md | yes | Fallbacks `Helvetica Neue`, `Arial` are neutral grotesques |
| typography-fonts-09: Confirm with engineering that fallback is available. | reference/material-foundations/typography-fonts.md | yes | Every face token carries its full stack in `:root` |

## typography-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| typography-overview-01: Keep one type scale of named styles, each with a baseline and an emphasized variant. | reference/material-foundations/typography-overview.md, reference/apple-foundations/typography.md | yes | Ten roles; `--weight-text-em`, `--weight-label-em` set per style |
| typography-overview-02: Define type through tokens for font, line height, size, tracking and weight. | reference/material-foundations/typography-overview.md | yes | `--type-*`, `--leading-*`, `--weight-*`, `--tracking-*`, `--face-*` tokens |
| typography-overview-03: Use variable fonts for finer control of weight and width. | reference/material-foundations/typography-overview.md | yes | `--wdth-text` 100, `--wdth-heading` 112, `--weight-*` |
| typography-overview-04: Adapt line height to the language's script height (small, medium, large, extra large). | reference/material-foundations/typography-overview.md | yes | `--leading-*` are unitless tokens, so a `:lang()` rule can override them |
| typography-overview-05: Emphasized styles mark highlighted moments and give clearer hierarchy in a layout. | reference/material-foundations/typography-overview.md | yes | `.c-nav a[aria-current]`, `.c-btn.primary` and headings use the emphasised weight; tabs and toggles mark selection by line and edge |
| typography-overview-06: Name type styles by role so the style matches its use. | reference/material-foundations/typography-overview.md | yes | Role names in `.c-text-*`; decisions.md, Type table |

## typography-type-scale-tokens (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| typography-type-scale-tokens-01: Keep one type scale used across the product for consistency. | reference/material-foundations/typography-type-scale-tokens.md | yes | decisions.md, Fixes: every size is a `--type-*` token |
| typography-type-scale-tokens-02: Give every style a baseline and an emphasized variant, used together. | reference/material-foundations/typography-type-scale-tokens.md, reference/apple-foundations/typography.md | yes | `--weight-text-em`, `--weight-label-em` beside `--weight-text`, `--weight-label`; per style |
| typography-type-scale-tokens-03: Use only the styles a product needs; no product uses them all. | reference/material-foundations/typography-type-scale-tokens.md | yes | Ten roles in decisions.md, Type table |
| typography-type-scale-tokens-04: One token per style holding all its properties, plus a token per property. | reference/material-foundations/typography-type-scale-tokens.md | yes | `--type-*`, `--leading-*`, `--weight-*`, `--tracking-*` plus `.c-text-<role>` classes |
| typography-type-scale-tokens-05: display-large 57/64, 400, -0.25px takes the largest showcase numerals. | reference/material-foundations/typography-type-scale-tokens.md | yes | `--type-figure` 2.5rem with `.c-text-figure` |
| typography-type-scale-tokens-06: display-medium 45/52, 400, 0. | reference/material-foundations/typography-type-scale-tokens.md | yes | Folded into `--type-figure` |
| typography-type-scale-tokens-07: display-small 36/44, 400, 0. | reference/material-foundations/typography-type-scale-tokens.md | yes | `--type-figure-sm` 1.75rem, `.c-text-figure.sm`, `.fig b` |
| typography-type-scale-tokens-08: headline-large 32/40, 400, 0. | reference/material-foundations/typography-type-scale-tokens.md | yes | `--type-display` 2rem, `.c-text-display` |
| typography-type-scale-tokens-09: headline-medium 28/36, 400, 0. | reference/material-foundations/typography-type-scale-tokens.md, reference/apple-foundations/typography.md | yes | `--type-title` 1.625rem (26 px), `.c-text-title` |
| typography-type-scale-tokens-10: headline-small 24/32, 400, 0. | reference/material-foundations/typography-type-scale-tokens.md | yes | Folded into `--type-title` |
| typography-type-scale-tokens-11: title-large 22/28, 400, 0. | reference/material-foundations/typography-type-scale-tokens.md | yes | `--type-section` 1.375rem, `.c-text-section` |
| typography-type-scale-tokens-12: title-medium 16/24, 500, +0.15px. | reference/material-foundations/typography-type-scale-tokens.md | yes | `--type-subsection` 1.0625rem, `--weight-heading` 600, `.c-text-subsection` |
| typography-type-scale-tokens-13: title-small 14/20, 500, +0.1px. | reference/material-foundations/typography-type-scale-tokens.md | yes | `.c-text-body.em` with `--weight-text-em` 600 |
| typography-type-scale-tokens-14: body-large 16/24, 400, +0.5px for longer passages. | reference/material-foundations/typography-type-scale-tokens.md, reference/apple-foundations/typography.md | yes | `--type-reading` 1rem, `--leading-reading`, `--measure`; no positive tracking |
| typography-type-scale-tokens-15: body-medium 14/20, 400, +0.25px is the default body. | reference/material-foundations/typography-type-scale-tokens.md, reference/apple-foundations/typography.md | yes | `--type-body` 0.8125rem, `.c-text-body`, `--tracking-text` 0 |
| typography-type-scale-tokens-16: body-small 12/16, 400, +0.4px. | reference/material-foundations/typography-type-scale-tokens.md | yes | `--type-caption` 0.75rem, `--tracking-caption` +0.01em, `.c-text-caption` |
| typography-type-scale-tokens-17: label-large 14/20, 500, +0.1px for text inside components such as buttons. | reference/material-foundations/typography-type-scale-tokens.md | yes | `--type-label` 0.8125rem, `--weight-label` 500, `.c-text-label` |
| typography-type-scale-tokens-18: label-medium 12/16, 500, +0.5px. | reference/material-foundations/typography-type-scale-tokens.md | yes | `.c-text-caption.em` with `--weight-label-em` |
| typography-type-scale-tokens-19: label-small 11/16, 500, +0.5px. | reference/material-foundations/typography-type-scale-tokens.md, reference/apple-foundations/accessibility.md | yes | `--type-caption` 12 px floor; no tracked all caps |
| typography-type-scale-tokens-20: Emphasized weight steps: 400 to 500, 500 to 700; size, line height and tracking unchanged. | reference/material-foundations/typography-type-scale-tokens.md, reference/apple-foundations/typography.md | yes | `.em` classes change `font-weight` only; per-style `-em` tokens |
| typography-type-scale-tokens-21: Use emphasized styles for selection, primary actions, headlines and editorial moments. | reference/material-foundations/typography-type-scale-tokens.md | yes | `.c-btn.primary`, `.c-nav a[aria-current]`, headings and `.c-text-*.em` use the emphasised weight; tabs and toggles mark selection by edge and colour so nothing reflows |
| typography-type-scale-tokens-23: Components use baseline by default; swap the token for its emphasized twin to emphasise. | reference/material-foundations/typography-type-scale-tokens.md | yes | `.em` modifier and state selectors switch to `--weight-*-em` |
| typography-type-scale-tokens-24: Apply emphasized styles to text that already uses weight to show hierarchy. | reference/material-foundations/typography-type-scale-tokens.md | yes | Handed to the text-styles page (decisions.md, Hand-offs) |
| typography-type-scale-tokens-25: Use emphasized styles in context to mark selected states, unread messages and key interactions; weight and context may combine. | reference/material-foundations/typography-type-scale-tokens.md | yes | The current nav item combines the emphasised weight with fill and heavy icon; selected tabs, toggles and open sections combine colour with a line or edge |
| typography-type-scale-tokens-26: A brand face for large styles, a plain face for small ones. | reference/material-foundations/typography-type-scale-tokens.md | yes | `--wdth-heading` 112 on headings, `--wdth-text` 100, `--face-figure` |
| typography-type-scale-tokens-27: Replace the default face to boost brand expression. | reference/material-foundations/typography-type-scale-tokens.md | yes | Fixed `--face-text`, `--face-figure`, `--face-code` |
| typography-type-scale-tokens-28: Default to medium language height and switch by detected language. | reference/material-foundations/typography-type-scale-tokens.md | yes | [lang] rules raise the --leading-* tokens about 7 % for taller scripts |
| typography-type-scale-tokens-29: Components with vertical padding adapt to language height; fixed-height components may not. | reference/material-foundations/typography-type-scale-tokens.md | yes | Buttons, fields, tabs, menu items, nav items and rows take min-height from the size tokens, so they grow with taller scripts and larger text |
| typography-type-scale-tokens-30: Never ignore language height: it causes overlapping and broken text. | reference/material-foundations/typography-type-scale-tokens.md | yes | [lang] rules raise --leading-* for taller scripts |
| typography-type-scale-tokens-31: To customise, change faces first, then line height and letter spacing; avoid changing sizes. | reference/material-foundations/typography-type-scale-tokens.md | yes | Handed to the typography page (decisions.md, Hand-offs) |
| typography-type-scale-tokens-32: Customise baseline and emphasized styles together and keep emphasized consistent. | reference/material-foundations/typography-type-scale-tokens.md | yes | Handed to the text-styles page (decisions.md, Hand-offs) |
| typography-type-scale-tokens-33: Heavier fonts need wider letter spacing; long ascenders and descenders need different line heights. | reference/material-foundations/typography-type-scale-tokens.md | yes | Handed to the typography page (decisions.md, Hand-offs) |
| typography-type-scale-tokens-34: Build sizes on a ratio scale (Major Second 1.125) from a key body size of 14. | reference/material-foundations/typography-type-scale-tokens.md, reference/apple-foundations/typography.md | yes | decisions.md, Type: sizes 12, 13, 16, 17, 22, 26, 32, 40 from Apple's table |
| typography-type-scale-tokens-35: Make steps contrast clearly; avoid small differences between sizes. | reference/material-foundations/typography-type-scale-tokens.md | yes | Heading steps 32, 26, 22, 17 differ by 4 px or more; label and body differ by weight |
| typography-type-scale-tokens-36: Change a style's size to another step of the scale when defaults don't fit. | reference/material-foundations/typography-type-scale-tokens.md | yes | decisions.md, Fixes: sizes only from `--type-*` steps |
| typography-type-scale-tokens-37: Express web font sizes in rem (px / 16). | reference/material-foundations/typography-type-scale-tokens.md | yes | `--type-*` tokens in rem; decisions.md, Type |
| typography-type-scale-tokens-38: Express letter spacing relative to font size (tracking px / font size). | reference/material-foundations/typography-type-scale-tokens.md | yes | `--tracking-*` tokens in em |

## usability-applying-m-3-expressive (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| usability-applying-m-3-expressive-02: Make the primary action high contrast against its background. | reference/material-foundations/usability-applying-m-3-expressive.md | yes | `.c-btn.primary` accent fill on `--surface` |
| usability-applying-m-3-expressive-03: Put supporting actions and messages in lighter colours and subtle containers. | reference/material-foundations/usability-applying-m-3-expressive.md | yes | `.c-btn.quiet` and `--*-subtle` message fills on `.c-msg` |
| usability-applying-m-3-expressive-06: Use a rounded form to mark a control as touchable. | reference/material-foundations/usability-applying-m-3-expressive.md | no | Dawid's rule: cut corners; controls take `--cut-s` |
| usability-applying-m-3-expressive-08: Separate the primary action from supporting items with generous spacing. | reference/material-foundations/usability-applying-m-3-expressive.md | yes | Handed to the layout page (decisions.md, Hand-offs) |
| usability-applying-m-3-expressive-11: Drive guiding motion with spring motion tokens. | reference/material-foundations/usability-applying-m-3-expressive.md | yes | `--d-*` and `--ease-*` tokens in place of spring tokens; decisions.md, Motion |
| usability-applying-m-3-expressive-12: Make key numbers very large next to their small label, kept together. | reference/material-foundations/usability-applying-m-3-expressive.md | yes | `.fig b` and `.c-text-figure` use `--face-figure`; `.fig span` caption beside |
| usability-applying-m-3-expressive-15: Shrink size step by step to lead the eye down to the next action. | reference/material-foundations/usability-applying-m-3-expressive.md | yes | Handed to the layout page (decisions.md, Hand-offs) |
| usability-applying-m-3-expressive-16: Put key data in the strongest role, darker than everything else. | reference/material-foundations/usability-applying-m-3-expressive.md | yes | `.fig b` inherits `--text`, the darkest grey |
| usability-applying-m-3-expressive-17: Use a secondary accent to highlight progress and completion. | reference/material-foundations/usability-applying-m-3-expressive.md | yes | decisions.md, Component classes: progress is `--text`, never accent; `.c-status.success` |
| usability-applying-m-3-expressive-18: Group related metrics with equal spacing so they scan easily. | reference/material-foundations/usability-applying-m-3-expressive.md | yes | `.c-card .figs` gap `--s5` |
| usability-applying-m-3-expressive-19: Size figures to scan without dominating the screen. | reference/material-foundations/usability-applying-m-3-expressive.md | yes | `--type-figure-sm` 28 px and `--type-figure` 40 px |
| usability-applying-m-3-expressive-22: Use different colour roles for actions and for data; don't use one role for both. | reference/material-foundations/usability-applying-m-3-expressive.md | yes | `--accent` for actions only; `--chart-*` are separate from accent and status; decisions.md, Colour |
| usability-applying-m-3-expressive-24: Animate one thing at a time; don't change letter width or spacing while another element moves. | reference/material-foundations/usability-applying-m-3-expressive.md, reference/apple-foundations/motion.md | yes | Handed to the motion page (decisions.md, Hand-offs) |

## usability-overview (Material)

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| usability-overview-07: Use eye-catching contrasting colours to emphasise key actions. | reference/material-foundations/usability-overview.md, reference/apple-foundations/accessibility.md | yes | `--accent` on `.c-btn.primary` against hueless greys; no hue pairs |
| usability-overview-08: Colours always meet accessibility contrast guidance. | reference/material-foundations/usability-overview.md | yes | decisions.md, Colour: status and `--rule-strong` meet their ratios |
| usability-overview-09: Let colour roles give emphasis and contrast automatically. | reference/material-foundations/usability-overview.md | yes | Static role tokens in `:root` |
| usability-overview-10: Group related elements in subtle containers; split content with containment, spacing and headings. | reference/material-foundations/usability-overview.md | yes | `.c-surface`, `.c-panel`, `--s*` gaps, `.c-text-*` headings |
| usability-overview-11: Use motion sparingly, only for key moments. | reference/material-foundations/usability-overview.md, reference/apple-foundations/motion.md | yes | decisions.md, States: nothing moves on state change; Motion keeps durations short |
| usability-overview-12: Use a library of expressive shapes to mask imagery and fill space. | reference/material-foundations/usability-overview.md | no | Dawid's rule: cut corners; shapes are cut rectangles, `--cut-s`, `--cut-m`, `--cut-l` |
| usability-overview-13: Use shape to add emphasis, guide focus, tell containers from buttons and signal interaction. | reference/material-foundations/usability-overview.md | yes | `--cut-l` on `.c-dialog`, `--cut-m` on containers, `--cut-s` on controls |
| usability-overview-14: Morph shape to show interaction states and actions in progress. | reference/material-foundations/usability-overview.md | no | Dawid's rule: cut corners; states use `--layer-*` state layers, no morphing |
| usability-overview-16: Separate levels of information with type; largest legible text for the primary, smaller for secondary; same style for similar content. | reference/material-foundations/usability-overview.md | yes | `.c-text-*` roles by size; `--face-figure` only on `.fig b` and `.c-text-figure` |
| usability-overview-19: Make core actions recognisable and easy to reach; large buttons for frequent actions. | reference/material-foundations/usability-overview.md | yes | `.c-btn` 32 px, `.lg` 40 px; every control has at least a 28 px target, through hit areas on the small ones |
