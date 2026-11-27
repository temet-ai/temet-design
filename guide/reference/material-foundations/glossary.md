---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Material A-Z (Glossary)
source: https://m3.material.io/foundations/glossary
section: Foundations
read: in full
applies_to_desktop: partly
guide_pages: [overview, colour, layout, writing]
---

# Material A-Z

> Get to know the key terms and concepts behind Material, from A to Z

## Page structure

One section, "Glossary", with one H3 per term in alphabetical order (Progress indicator sits before Orbiter, out
of order), each a one- or two-sentence definition and often a "Learn more about ..." link. Colour terms are
prefixed "Color:" and token terms "Design tokens:". No figures, tables, do / don't pairs or tokens.

## Rules, guidance and values

The page's only practice is to use these terms consistently and with these meanings. Notable values:
a tonal palette has 13 tones; a tone difference of 40 guarantees WCAG contrast ≥ 3.0 and 50 guarantees ≥ 4.5;
tone in code is `Tone.of(hex).get(tone)` or `Tone.of(hue, chroma).get(tone)`; Material versions M1 2014
(archived at material.io/archive/guidelines), M2 2018, M3 2021; a light scheme is not a light theme. Every
term and its definition is kept in the table below.

## Where Apple's guidance differs

No Apple counterpart on this topic.

## For this system

Row 01 is the practice; rows 02 onward keep each term with its definition and say what this system calls it.

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| glossary-01 | Use one term per concept, consistently, across guide and product. | adopt | Each guide page uses the system's term (noted below where it differs from Material's). | writing, overview |
| glossary-02 | Adaptive design: Interface changes with known user, device or environment conditions; covers layout and component adaptation. | adapt | Desktop-only at 1440 px: adaptation limited to density (comfortable, compact) and window width within desktop. | layout |
| glossary-03 | App bar: Component with information and actions at the top of a screen. | adapt | Called top bar here. | top-bar |
| glossary-04 | Banner: Component with a prominent message and optional related actions. | adapt | Called inline message here. | inline-message |
| glossary-05 | Button: Component that starts an action (send, share, like). | adopt |  | button |
| glossary-06 | Bottom sheet: Supplementary content anchored to the bottom of the screen. | leave | outside the desktop-only scope: phone surface. | - |
| glossary-07 | Card: Content and actions about one subject. | adopt |  | card |
| glossary-08 | Checkbox: Select one or more items from a set; can turn an option on or off. | adopt |  | checkbox-radio |
| glossary-09 | Chip: Enter information, select, filter or trigger actions; several together in one area. | adapt | Filter and input chips as cut-corner tags (no pills). | button, select |
| glossary-10 | Color: Baseline scheme: The default selected tones for light and dark themes. | adapt | The system's one light token set is its baseline. | colour |
| glossary-11 | Color: Dynamic color: A user-generated scheme mapped onto the app's colour roles. | adapt | Static colour: roles are fixed tokens, not user-generated. | colour |
| glossary-12 | Color: Extended color: Extra colours beyond key colours for custom roles (brand, semantic meaning). | adapt | Magenta accent and status colours are the extended set. | colour |
| glossary-13 | Color: Key color: Derivation of the source colour by hue and chroma change; basis of a tonal palette; not used in code. | adapt | Greys and magenta are the key colours. | colour |
| glossary-14 | Color: Scheme: A mapping of colour roles to tones; a dark scheme maps tones for a dark theme; a light scheme is not a light theme. | adopt | Use scheme for role-to-value mapping, theme for the whole style set. | colour |
| glossary-15 | Color: Source color: The one colour from which all five key colours are derived. | adapt | No source extraction; tokens set directly. | colour |
| glossary-16 | Color: Tonal palette: A 13-tone range used to map tones to roles, giving contrast within a colour group. | adapt | Grey ramp and accent ramp in tokens-components.css. | colour |
| glossary-17 | Color: Tone: Colours of one hue and chroma; informally lightness. Tone changes can mark states. | adopt |  | colour, interaction |
| glossary-18 | Color: User-generated schemes: Colours taken from the user's wallpaper or Android presets. | leave | outside the desktop-only scope: Android wallpaper colour. | - |
| glossary-19 | Condition: A signal deciding when and how an adaptive layout or component adapts. | adapt | Density setting and width breakpoints within desktop. | layout |
| glossary-20 | Contrast: Difference between colours; for accessibility, difference in tone: 40 tones guarantees WCAG ≥ 3.0, 50 tones ≥ 4.5. | adopt | Contrast checked as WCAG ratios on every token pair. | colour, accessibility |
| glossary-21 | Customization: A change reflecting an app's, OEM's or user's preferences and brand, per element or global as a theme. | adopt |  | overview |
| glossary-22 | Dark theme: A low-light UI with mostly dark surfaces. | leave | dark theme only: the system is light only. | - |
| glossary-23 | Data table: Sets of data across rows and columns. | adopt |  | data-table |
| glossary-24 | Date picker: Select a date or range of dates. | adopt |  | text-field, select |
| glossary-25 | Design attribute: The style aspect a token or value applies to, such as colour or font. | adopt |  | overview |
| glossary-26 | Design guidelines: Long-form written and illustrated usage and behaviour docs, mainly by example. | adopt | The guide's pages. | overview |
| glossary-27 | Design specs: Annotated designs giving the values and parameters of a component's coded capabilities. | adopt | Spec sections on component pages. | overview |
| glossary-28 | Design System Package (DSP): Adobe's open folder format for sharing design system information across tools. | adapt | Not used; tokens-components.css is the shared source. | overview |
| glossary-29 | Design tokens: A small reusable design decision, named in place of a static value. | adopt | CSS custom properties. | overview |
| glossary-30 | Design tokens: Context: Conditions in which tokens point to non-default values (dark theme, dense layout). | adapt | Density (compact) is the only context. | layout |
| glossary-31 | Design tokens: Role: Short form of a system token name (Secondary container color; Headline 1). | adopt |  | overview |
| glossary-32 | Design tokens: Types: Reference tokens (all values, md.ref.palette.secondary200), system tokens (roles, md.sys.color.secondary-container), component tokens (attributes of a component element). | adapt | Same three tiers as CSS custom property prefixes in tokens-components.css. | overview |
| glossary-33 | Design tokens: Value: The information defining a design attribute, in a token or hard-coded. | adopt |  | overview |
| glossary-34 | Dialog: Important prompts in a flow: require action, inform, or help finish a task. | adopt |  | popover-dialog |
| glossary-35 | Divider: Thin line grouping content in lists and layouts. | adopt |  | divider |
| glossary-36 | Element: The part of a component a token applies to (container, label text). | adopt | Anatomy names on component pages. | overview |
| glossary-37 | Extended FAB: Wider FAB with a text label for primary actions. | leave | outside the desktop-only scope: mobile floating action. | - |
| glossary-38 | Floating action button (FAB): The most important action on a screen, within reach. | leave | outside the desktop-only scope: mobile floating action. | - |
| glossary-39 | HCT: Hue, chroma, tone colour space: CAM16 hue and chroma with L* (CIELAB 1976) as tone. | adapt | Not used for generation; colours defined directly. | colour |
| glossary-40 | Image list: Collection of images in an organised grid. | adopt |  | images |
| glossary-41 | Libraries: Developer libraries: Android and Jetpack Compose, Flutter and Web in progress. | adapt | CSS classes `c-*` are this system's library. | overview |
| glossary-42 | List: Continuous vertical indexes of text or images. | adopt |  | menu, data-table |
| glossary-43 | Material Components: Open-source UI elements implementing Material on Android, Flutter and web. | adapt | Equivalent: the `c-*` component classes. | overview |
| glossary-44 | Material Design: Google's system of guidelines, components and tools; M1 2014, M2 2018 (Theming, Components), M3 2021 (Material You, dynamic colour). | adopt | Cited as a source on the overview. | overview |
| glossary-45 | Material Theming: Systematic customisation of Material to a brand; a theme combines several styles (a scheme is one style group). | adopt |  | overview |
| glossary-46 | Menu: List of choices on a temporary surface. | adopt |  | menu |
| glossary-47 | Mode: Binary system setting (focus, airplane, battery saver). | adopt |  | overview |
| glossary-48 | Navigation bar: Persistent way to switch between primary destinations. | adopt |  | nav-bar |
| glossary-49 | Navigation drawer: Ergonomic access to destinations. | adapt | The side nav-bar of the app shell. | nav-bar, app-shell |
| glossary-50 | Navigation rail: Primary destinations on tablet and desktop. | adapt | Folded into nav-bar. | nav-bar |
| glossary-51 | Progress indicator: Unspecified wait time or the length of a process. | adopt |  | progress |
| glossary-52 | Orbiter: Floating UI controlling content in spatial panels. | leave | outside the desktop-only scope: XR. | - |
| glossary-53 | Pane: Building block of a layout grouping content and actions. | adopt |  | layout, panel |
| glossary-54 | Radio button: Select one option from a set. | adopt |  | checkbox-radio |
| glossary-55 | Role: Short nickname for a token's purpose, also called a slot (On surface; Body 1). | adopt |  | overview |
| glossary-56 | Side sheet: Supplementary content anchored to the left or right edge. | adapt | Called panel here. | panel |
| glossary-57 | Slider: Select from a range of values. | adopt |  | form |
| glossary-58 | Snackbar: Brief messages about app processes at the bottom of the screen. | adapt | Called toast, under messages. | messages |
| glossary-59 | Spatial: Placement of UI in space through XR. | leave | outside the desktop-only scope: XR. | - |
| glossary-60 | Style: Customisable properties defining an aspect of appearance (colour, typography, shape). | adopt |  | overview |
| glossary-61 | Switch: Toggles one item on or off. | adopt |  | switch |
| glossary-62 | Tab: Organises content across screens, data sets and interactions. | adopt |  | tabs |
| glossary-63 | Text field: Enter and edit text. | adopt |  | text-field |
| glossary-64 | Theme: A set of styles (colour, elevation, type) applied globally for consistent appearance. | adopt | One light theme. | overview |
| glossary-65 | Time picker: Select a specific time. | adopt |  | text-field |
| glossary-66 | Toolbar: Navigation and key actions at the bottom of mobile screens. | leave | outside the desktop-only scope: mobile bottom toolbar. | - |
| glossary-67 | Tooltip: Informative text on hover, focus or tap of an element. | adopt |  | tooltip |
| glossary-68 | XR: Extended reality: UI in VR or passthrough. | leave | outside the desktop-only scope: XR. | - |
