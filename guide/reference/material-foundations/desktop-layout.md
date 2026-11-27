---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Design for desktop: Layout"
source: https://m3.material.io/foundations/desktop/layout
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [layout, app-shell, nav-bar, reading-page]
---

# Design for desktop

> Create desktop experiences with adaptive layouts and multiple inputs

## Page structure

Tab Layout of the four desktop tabs. "On this page": one entry, Adaptive desktop layouts, with an intro
paragraph and three H3 subsections (Use adaptive pane layouts; Consider navigation & usability; Adapt
components), each a short paragraph or bulleted list, a "More on ..." link and one figure with a one-line
caption. Three figures (mobile app capped and centred on desktop; desktop app with expanded rail and a
"Lessons in this course" supporting pane; clock app's navigation bar becoming a rail on a tablet). No
do / don't pairs, no tables, no token widgets. Breakpoint terms carry inline definitions.

## Rules, guidance and values

### Adaptive desktop layouts
- Desktop apps usually open at medium or large breakpoints and can expand to extra-large. The quality bar is
  higher: larger windows and an expectation of more density. Make good use of the space.
- Breakpoints quoted: medium 600–839 dp (tablet or foldable portrait); large 1200–1599 dp (desktop);
  extra-large 1600 dp and wider (ultra-wide monitors).

### Use adaptive pane layouts
- Consider multi-column or multi-pane layouts at medium, large and extra-large to show more at once.
- If keeping a single pane on desktop, cap and centre the content width so it doesn't look like a stretched
  phone UI. Caption: cap and centre content in single-pane layouts.

### Consider navigation & usability
- Start with Material canonical layouts to adapt mobile layouts to the space: Feed (long scrolling pages of
  content), List-detail (select and open an item, like chat or email), Supporting pane (extra tools or
  supporting information). Caption: add columns or panes for faster navigation and richer workflows.

### Adapt components
- Components adapt layout across breakpoints to use space and support mouse and keyboard. Example: at medium
  and larger, the navigation bar becomes a navigation rail, giving content more vertical space. Caption: a
  mobile navigation bar adapts to a rail in larger windows.

## Where Apple's guidance differs

Apple agrees: centre content with a max width at large sizes (apple-foundations/layout.md#layout-25), base
layout on available space not device (layout-13), show supplemental content in an adjacent pane (layout-27),
swap a tab bar for a sidebar as space grows (layout-15).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| desktop-layout-01 | Meet a higher quality bar on desktop: use the space well and offer more density. | adopt | | layout |
| desktop-layout-02 | Use breakpoints: medium 600–839, large 1200–1599, extra-large 1600+. | adapt | Desktop only: design at 1440 (Material's large); check a narrow desktop window and a ≥1600 window; compact and medium classes are not designed for. | layout |
| desktop-layout-03 | Use multi-column or multi-pane layouts to show more at once. | adopt | Split layout item; app shell main area plus side pane. | layout, app-shell |
| desktop-layout-04 | In a single-pane layout, cap and centre the content width. | adopt | Reading pages cap at `--measure` (68ch) and centre; tool pages cap with a max width. | layout, reading-page |
| desktop-layout-05 | Start from canonical layouts: feed, list-detail, supporting pane. | adapt | Templates tool-page (list-detail, supporting pane), reading-page (feed-like long read), dashboard. | tool-page, reading-page, dashboard |
| desktop-layout-06 | Add columns or panes for faster navigation and richer workflows. | adopt | | app-shell, panel |
| desktop-layout-07 | Components adapt their layout to the space and to mouse and keyboard. | adopt | | layout |
| desktop-layout-08 | Use a side navigation (rail), not a bottom navigation bar, at medium widths and wider. | adapt | The nav bar is a vertical side bar (`--size-nav` 232 px, rail `--size-rail` 56 px); no bottom bar exists. | nav-bar, app-shell |
