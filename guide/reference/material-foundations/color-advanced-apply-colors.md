---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Advanced customizations: Apply colors
source: https://m3.material.io/styles/color/advanced/apply-colors
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [colour, accessibility, images]
---

# Advanced customizations: Apply colors

> Apply, define, or adjust colors to create a fine-tuned, unique color experience

## Page structure

Second of four tabs. "On this page": Combine multiple color schemes; Map or remap colors on UI elements. Each section follows a fixed shape: one-line statement, an annotated figure with numbered caption, then **Why**, **How** and **Best practices** subheadings (Map adds a **Design** sub-subheading of Figma steps). The first section's best practices are bold-led bullets followed by three captioned example figures (each caption repeats a bullet). No do / don't pairs, tables or token widgets.

## Rules, guidance and values

### Combine multiple color schemes

- Use several schemes in one experience, e.g. baseline plus a dynamic content-based scheme.
- Figure: a smart-home screen; (1) media controls in a teal content-based scheme from the album art; (2) the rest in a red user-generated scheme from the wallpaper.
- Why: in content-rich moments such as a media player, local colour from the content can enhance the experience.
- How: start from a baseline or user-generated scheme as the consistent foundation; on top, map content-based roles to contained spaces to emphasise content (music app colour from an album).
- Best practices:
  - Consider where content sits and where its colour helps; the app's structure suggests contained areas for it.
  - Build hierarchy and direct attention: where many kinds of information and action share a screen, content colour adds hierarchy and draws attention to content. Figure: a red-themed photo screen whose editing controls take a teal scheme from the photo.
  - Link and associate content: in lists of repeated items, content colour associates related elements, such as a list item and its action. Figure: an activity feed where each card takes a scheme from its image (yellow cassette, green plant).
  - Immerse users: full-screen content colour can orient people in a content-driven experience such as media controls or a purchase flow. Figure: a podcast player coloured entirely from its teal album art.
  - Pair content colour with its source: keep the source visible on screens that use its colour; avoid content colour where the content is not visible.
  - Limit colour source types: at most two schemes from different source types per screen; more causes confusion and visual disarray (e.g. baseline or user-generated plus one kind of on-screen content).
  - Don't replace semantic colours: take care where a semantic or conventional colour meaning matters; a red error message or green positive action should not be replaced by content colour, as it may interfere with understanding.

### Map or remap colors on UI elements

- Change a component's default mapping, or map colours onto custom components. Figure: a custom volume slider with the primary role linked to its mute button.
- Why: to colour a custom component, or to improve a Material component's function (such as contrast) or style.
- How: choose a role by how the colour is used and how well the role supports the design. Design (Figma): select the element, open each colour's Style picker, search the theme name, choose the matching role (e.g. a component background becomes **surface**, its text or icons **on surface**), **Use style**, repeat for every colour.
- Best practices:
  - Use roles that meet Material's contrast requirements for the component. Any "on-" role is guaranteed sufficient contrast with its matching role; other pairs may fail the 4.5:1 (small text) and 3:1 (large text) requirements.
  - With a dynamic scheme, test the component under different themes (light and dark; red, yellow, green, blue).
  - Always apply roles, never static values or tonal-palette values; those break with light and dark themes, contrast control and other features. If no role fits, define new colours or adjust existing ones.

## Where Apple's guidance differs

- Contrast: Apple sets 4.5:1 for text up to 17 pt and 3:1 at 18 pt or bold (apple-foundations/accessibility.md#accessibility-07), and asks to strive for 7:1 for custom pairs, especially small text (apple-foundations/dark-mode.md#dark-mode-09). Follow Apple: 4.5:1 minimum, 7:1 target for small text.
- Content colour in controls: Apple keeps controls monochrome or in the accent next to rich content and uses colour sparingly (apple-foundations/color.md#color-15, color.md#color-16). Follow Apple over Material's content-coloured controls and full-screen content colour.
- Apple agrees on not changing semantic colour meaning (apple-foundations/color.md#color-01, color.md#color-12).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| color-advanced-apply-colors-01 | Start from one consistent foundation scheme for the whole app. | adopt | The static `:root` palette. | colour |
| color-advanced-apply-colors-02 | Map content-derived colour roles onto contained spaces next to content. | adapt | Apple differs (apple-foundations/color.md#color-16): follow Apple: no content-derived roles; content keeps its own colour inside its frame, chrome stays greys and magenta. | colour, images |
| color-advanced-apply-colors-03 | Let the app's structure suggest contained areas where extra colour can live. | adapt | The only extra colour areas are content: charts (`--chart-1..6`) and images; panels and cards stay hueless. | colour, chart, card |
| color-advanced-apply-colors-04 | Use colour to add hierarchy and draw attention to the main content among many actions. | adapt | Apple differs (apple-foundations/color.md#color-15): follow Apple: the magenta accent marks the one primary action, current place and selection; hierarchy otherwise comes from type and grey levels. | colour, button |
| color-advanced-apply-colors-05 | In lists of repeated items, use colour to associate an item with its action. | adapt | Association comes from layout and grouping in the same row or card; colour is not used per item. | data-table, card |
| color-advanced-apply-colors-06 | Full-screen content colour to immerse users in media or purchase flows. | adapt | Apple differs (apple-foundations/color.md#color-31): follow Apple: no full-screen colour; surfaces stay hueless. | colour, surface |
| color-advanced-apply-colors-07 | Keep a colour's source visible wherever that colour is used. | adapt | Colour that stands for something (a chart series) always sits beside its legend or direct label. | chart |
| color-advanced-apply-colors-08 | Limit a screen to two schemes from different source types. | adapt | One scheme per screen, always: greys, one accent, status colours, chart colours inside charts. | colour |
| color-advanced-apply-colors-09 | Never replace semantic colours (red error, green success) with other colour; keep conventional meanings. | adopt | Status tokens mean status only and are never restyled; status is always icon plus word plus colour. | colour, status-label, inline-message |
| color-advanced-apply-colors-10 | Remap colour on a component only to improve function (such as contrast) or style, and colour custom components from roles. | adopt | Custom `c-*` classes pick role tokens; a remap is noted on the component page. | colour |
| color-advanced-apply-colors-11 | Pick a role by how the colour is used: a component background takes surface, its text and icons on-surface. | adapt | Backgrounds take `--surface` / `--ground` / `--sunken`; text and icons `--text` / `--text-muted`. | colour, surface |
| color-advanced-apply-colors-12 | Use only pairs that meet contrast: each "on-" role is guaranteed against its partner; check any other pair. | adapt | Pairs stated on the colour page (`--on-accent` on `--accent`, `--text` on surfaces) and checked by the guide's contrast check. | colour, accessibility |
| color-advanced-apply-colors-13 | Contrast minimums 4.5:1 for small text, 3:1 for large text. | adapt | Apple differs (apple-foundations/dark-mode.md#dark-mode-09): follow Apple: 4.5:1 minimum (3:1 at 18 px+ or bold and for icons), 7:1 target for small text. | accessibility, colour |
| color-advanced-apply-colors-14 | Test component colour under each theme and colour scheme it may meet. | adapt | One theme: test under `prefers-contrast: more` and the red-green colour-blind simulation. | accessibility |
| color-advanced-apply-colors-15 | Always apply roles, never static hex or raw palette values; if no role fits, define or adjust a role. | adopt | No raw colour outside `:root` (BRIEF rule, checked); a missing role is added to `:root`. | colour |
