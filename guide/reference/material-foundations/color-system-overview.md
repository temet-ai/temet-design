---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Color system: Overview"
source: https://m3.material.io/styles/color/system/overview
also_served_at: [https://m3.material.io/styles/color/system]
section: Styles
read: in full
applies_to_desktop: partly
guide_pages: [colour, accessibility]
---

# Color system: Overview

> Create accessible, personal color schemes communicating your product's hierarchy, state, and brand

## Page structure

Two tabs: Overview (this note) and How the system works. "On this page": Resources, What's new. The tab opens
with an unheaded bulleted list of what the system includes, each item with an inline definition and a "More
on..." link, then a "Learn how the system works" link, an explainer video with transcript, three captioned
diagrams (baseline scheme, dynamic scheme, a semantic colour held static), a short "This provides" list and a
second video. Resources is a three-column table (Type, Link, Status). What's new is a dated changelog, newest
first, each entry an H3 with one paragraph and one or more captioned figures (before/after comparisons, three
contrast-level screenshots). No do / don't pairs, no token widgets.

## Rules, guidance and values

### What the system includes

- A built-in set of accessible colour relationships: a dark surface colour is paired by algorithm with a light
  label colour so the UI meets contrast requirements automatically.
- 26+ colour roles, assigned to elements by emphasis, container type and relationship to other elements, and
  mapped to Material Components, so contrast and usage hold in any scheme.
- Built-in dark theme colours (a low-light UI of mostly dark surfaces).
- A static baseline scheme: the default static scheme, with default colours for every role in light and dark.
- Dynamic colour: one colour taken from the user's wallpaper (user-generated) or from in-app content such as an
  album or book cover (content-based) produces an accessible scheme.

Video transcript, in short: colour expresses brand and style, semantic colours carry meaning, and contrast
supports visual accessibility. Older systems had designers hand-pick every colour; Material 3 generates schemes
by algorithm from dynamic inputs.

Figures: (1) primary, on primary, primary container, on primary container in the baseline light scheme,
caption "The baseline color scheme doesn't dynamically change"; (2) an input colour producing four roles,
"A dynamic color scheme changes the UI's colors based on different inputs, like a wallpaper"; (3) an orange
input producing a static orange scheme for a car-heating control, "Specific colors, such as semantic colors,
can be set to not dynamically change".

Products with dynamic colour get: a personalised UI, accessible contrast, user-controlled contrast and an
automatic dark theme.

### Resources

| Type | Link | Status |
|---|---|---|
| Design | Design Kit (Figma) | Available |
| Implementation | Android Views (MDC-Android) | Available |
| Implementation | Jetpack Compose | Available |
| Implementation | Flutter (dynamic_color) | Available |
| Tools | Material Theme Builder (Figma plugin) | Available |

### What's new

- **May 2025, Three levels of contrast.** Roles support standard, medium and high contrast so people can pick
  what suits their vision; the contrast levels are tokenised. Figures: an email app at each level.
- **August 2024, More colourful text and icons.** In light theme, on primary container, on secondary container,
  on tertiary container and on error container were made more colourful while keeping accessible contrast.
  Affected: badges, buttons (buttons, extended FAB, FAB, icon buttons, segmented buttons), chips, lists, menus,
  navigation bar, navigation drawer, navigation rail, switches, toolbars.
- **Oct 2023, Reorganised guidelines.** Same system; new How the system works, Advanced customisations and
  Color resources sections.
- **Feb 2023, Tone-based surface colours.** Tone-based surface roles replace the old +1 to +5 elevation
  surfaces; they are not tied to elevation and support user-controlled contrast. Technical changes to align
  with Android SysUI: default light surface moved from tone 99 to tone 98; neutral palette chroma raised from 4
  to 6; dark theme surfaces slightly darkened.
- **Feb 2023, Additional accent colours.** Fixed colours for primary, secondary and tertiary keep the same value
  in light and dark themes (unlike containers, which change tone, and static colours, which do not change at
  all).

## Where Apple's guidance differs

- Material's colour pairs promise 3:1 as the floor (colour roles page); Apple asks 4.5:1 for text up to 17 pt
  and strives for 7:1 for small text (apple-foundations/accessibility.md#accessibility-07,
  apple-foundations/dark-mode.md#dark-mode-09). Follow Apple.
- Material offers user-selected contrast levels inside the app; Apple follows the system Increase Contrast
  setting with a higher-contrast variant of each colour (apple-foundations/color.md#color-02,
  apple-foundations/accessibility.md#accessibility-08). Follow Apple: `prefers-contrast: more`.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| color-system-overview-01 | Build accessible colour relationships into the system: every fill colour has a paired text and icon colour that meets contrast by design. | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-07): follow Apple: every fill token has an `--on-*` or text token pair checked at 4.5:1 for text (7:1 target for small text), 3:1 for icons and boundaries. | colour, accessibility |
| color-system-overview-02 | Assign colour by role (emphasis, container type, relationship), not by hand per element, and map every component to roles. | adopt | Components use role tokens (`--surface`, `--text`, `--accent`, `--rule` ...) only, never raw hex. | colour |
| color-system-overview-03 | Provide built-in dark theme colours for every role. | leave | dark theme only: the system is light only. | - |
| color-system-overview-04 | Ship a static baseline scheme with a default value for every role. | adapt | The `:root` block of `tokens-components.css` is the system's one static scheme: hueless greys, magenta accent, four status colours. | colour |
| color-system-overview-05 | Generate the scheme dynamically from the user's wallpaper or in-app content. | adapt | Static colour only; the brand look is fixed. The intent (one source decides all roles) is kept: all accent roles derive from `--accent`. | colour |
| color-system-overview-06 | Hold semantic colours (status) static, never changed by a dynamic source. | adopt | Status tokens `--success`, `--warning`, `--danger`, `--info` are fixed and mean status only. | colour, status-label |
| color-system-overview-07 | Offer three contrast levels (standard, medium, high), tokenised. | adapt | Apple differs (apple-foundations/color.md#color-02): follow Apple: one default scheme plus a `@media (prefers-contrast: more)` override of each token; no in-app contrast picker. | colour, accessibility |
| color-system-overview-08 | Text and icon colours on containers may carry the hue (more colourful on-container colours) while staying accessible. | adopt | `--accent-strong` on `--accent-subtle` (8.2:1) and `--danger-strong` on `--danger-subtle` (6.7:1) already do this. | colour |
| color-system-overview-09 | Surface colours are tone-based roles, not tied to elevation levels. | adopt | Grey surface tokens (`--ground`, `--surface`, `--sunken`) are chosen by role; depth comes from the four elevation shadows, not from tinting. | colour, surface, elevation |
| color-system-overview-10 | Default light surface sits just below white (tone 98) with a little neutral chroma (6). | adapt | Hueless greys: chroma 0, no tint. Page ground `--ground` #F3F3F3, raised `--surface` #FFFFFF. | colour |
| color-system-overview-11 | Fixed accent colours that keep one value across light and dark. | leave | dark theme only: with one theme every colour is already fixed. | - |
| color-system-overview-12 | Give designers and developers a design kit, implementation libraries and a theme tool. | adapt | The guide itself and `tokens-components.css` are the kit; no Figma file or Theme Builder. | overview |
