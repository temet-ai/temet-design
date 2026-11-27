---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Layout overview: Overview"
source: https://m3.material.io/foundations/layout/layout-overview/overview
also_served_at: [https://m3.material.io/foundations/layout/layout-overview, https://m3.material.io/foundations/layout/understanding-layout/overview]
section: Foundations
read: in full
applies_to_desktop: partly
guide_pages: [layout, app-shell, spacing]
---

# Layout overview: Overview

> Layout is the visual and strategic arrangement of elements on a screen

## Page structure

First of three tabs: Overview, Parts of layout, Adaptive design. "On this page": Availability & resources, What's new, Layout terms. Opens with six summary bullets and one numbered anatomy figure (seven elements of layout). Availability & resources is a three-column table (Type, Resource, Status). What's new has a dated changelog (May 2026) and one captioned figure. Layout terms is a bold-term glossary list. No do / don't pairs, no tokens.

## Rules, guidance and values

Summary bullets:
- Use layout to organise every element on a screen, signal hierarchy and draw attention to key actions.
- Adapt layouts to compact, medium, expanded, large and extra-large breakpoints (formerly window size classes).
- Build from an established canonical layout example.
- Design for bidirectionality, LTR and RTL.
- Apply consistent arrangement, sizing and spacing for a functional structure.
- Material layout guidance is implemented on Android and applies to web.

Anatomy figure, seven elements: 1 column, 2 fold, 3 margin, 4 bar, 5 drag handle, 6 pane, 7 rail.

### Availability & resources

Design: M3 Design Kit (Figma), available; Spacing system & tokens, available. Implementation: Jetpack Compose canonical layouts, Compose Rulers, Android Views (MDC-Android) canonical layouts, Compose Navigation3; all available. (Material tooling, recorded as such.)

### What's new

New layouts should use the layout scaffold, start from a canonical example, and scale across breakpoints. May 2026: layout scaffold introduced for adaptive layouts; new adaptive guidelines for mobile, desktop and spatial; canonical examples updated; spacing system. Naming: window size classes renamed breakpoints; responsive layout renamed adaptive design. Figure: the scaffold lets layouts adapt across screen sizes (compact and expanded).

### Layout terms

- Adaptive design: techniques letting an interface respond to user preferences, device type, state and breakpoints.
- Bars: frame the page for navigation; usually hold the app bar and bottom navigation bar.
- Bidirectionality: a writing system showing text and content right to left.
- Breakpoints: opinionated window sizes where layout changes to fit space, device conventions and ergonomics.
- Column: one or more vertical blocks of content within a pane.
- Drag handle: the component that resizes panes.
- Fold: flexible screen area or hinge separating two displays on foldables.
- Gap: space between components or elements within a container.
- Margin: space between the screen edge and any element inside.
- Multi-window mode: several apps share the screen.
- Pane: a layout container holding components within one app; fixed, flexible, floating or semi-permanent.
- Rails: perimeter space around panes holding navigation rails, toolbars and pane controls.
- RTL language: languages read right to left (Arabic, Hebrew, Farsi), over 2 billion people.
- Rulers: global alignment lines that organise building blocks.
- Safety region: zones reserved for system UI outside the app, such as status or gesture bar.
- Scaffold: a basic structure for assembling key screen components.
- Spacer: space between two panes on a foldable.

## Where Apple's guidance differs

Apple agrees on every point. Apple's layout-08 and layout-09 (apple-foundations/layout.md) also ask layouts to adapt to window size and respect margins.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-layout-overview-overview-01 | Use layout to organise all elements, signal hierarchy and draw attention to key actions. | adopt | | layout |
| layout-layout-overview-overview-02 | Adapt layouts across compact, medium, expanded, large and extra-large breakpoints. | adapt | Desktop only, designed at 1440: the app shell reflows between the narrowest supported desktop window and very wide ones; compact and medium phone classes are out of scope. | layout, app-shell |
| layout-layout-overview-overview-03 | Start from an established canonical layout. | adapt | Start each screen from a template: tool-page, reading-page or dashboard. | layout, tool-page, reading-page, dashboard |
| layout-layout-overview-overview-04 | Design for bidirectionality (LTR and RTL). | adopt | See layout-bidirectionality-rtl. | layout |
| layout-layout-overview-overview-05 | Apply consistent arrangement, sizing and spacing. | adapt | Layout items (Stack, Row, Grid, Split) on the `--s1..--s8` 4 px scale; only layout items set space. | layout, spacing |
| layout-layout-overview-overview-06 | Name layout's parts: column, fold, margin, bar, drag handle, pane, rail. | adapt | The system's regions are top bar, nav bar, main area and side pane, with margin and gap tokens; fold is left (foldables, out of scope). | app-shell, layout |
| layout-layout-overview-overview-07 | Build layouts with the layout scaffold. | adapt | The app-shell grid (`c-top`, `c-navbar`, main, `c-panel`) is the scaffold. | app-shell |
| layout-layout-overview-overview-08 | Use Figma kit, spacing tokens and Compose layout APIs. | adapt | The token file `tokens-components.css` and the guide's layout classes replace them. | layout, spacing |
| layout-layout-overview-overview-09 | Margin is the space from the window edge to content; gap is the space between elements in a container. | adopt | Separate `--margin-*` and gap tokens. | layout, spacing |
| layout-layout-overview-overview-10 | Panes may be fixed, flexible, floating or semi-permanent. | adapt | Main area flexible, nav bar fixed, side pane fixed width and closable, popovers floating. | app-shell, panel |
| layout-layout-overview-overview-11 | Rulers are global alignment lines shared across the layout. | adapt | One content-edge alignment shared by top bar, page header and main columns. | layout, app-shell |
| layout-layout-overview-overview-12 | Keep content out of safety regions reserved for system UI. | adopt | See apple-foundations/layout.md#layout-17. | app-shell |
| layout-layout-overview-overview-13 | Account for folds, spacers and multi-window on foldables. | leave | outside the desktop-only scope: foldable devices. | - |
