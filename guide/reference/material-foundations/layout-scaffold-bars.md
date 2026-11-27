---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Scaffold: Bars"
source: https://m3.material.io/foundations/layout/scaffold/bars
section: Foundations
read: in full
applies_to_desktop: partly
guide_pages: [app-shell, top-bar, nav-bar]
---

# Scaffold: Bars

> A fundamental UI design structure that provides a standard platform for assembling key components

## Page structure

Second of four tabs (Overview, Bars, Rails, Panes). "On this page" has one section, Bars, with one subsection, Safety region. A hero figure with no alt text, then four figures, each an annotated screenshot of a photo app with one numbered callout (the first has two). No do / don't pairs, no tables, no token widget. Previous / next links at the foot.

## Rules, guidance and values

### Bars

- Bars frame the screen and help people navigate. They usually hold an app bar (page navigation and information at the top) or a bottom navigation bar (switching views on smaller devices).
- A bar can span one pane or the full width of the window.
- Figure: navigation bar on mobile and app bar on desktop. (1) On mobile a navigation bar takes the bottom bar region. (2) On the web an app bar takes the top bar region.
- App bars sit at the top of the screen, giving a title and 1–2 essential actions such as search or back.
- Figure: photo app with the app bar below the safety region, above a photo grid. (1) The app bar sits at the top, outside the safety region.
- Navigation bars switch between 3–5 primary views at compact (under 600dp, phone portrait) and medium (600–839dp, tablet or foldable portrait) breakpoints.
- Figure: photo app with a navigation bar below the grid. (1) The navigation bar sits at the bottom, above the safety region.

### Safety region

- Bars are placed next to the safety regions, which hold system UI.
- The safety region should not hold primary content.
- Figure: (1) on compact devices the safety regions at the top and bottom edges protect system UI.

## Where Apple's guidance differs

Apple's layout note keeps primary controls off the bottom edge of a desktop window (apple-foundations/layout.md#layout-18): follow Apple, so on desktop the bar region used is the top one. Apple also has bars float over content in a translucent material with a scroll edge effect (apple-foundations/materials.md#materials-03, #materials-10), which Material's page does not cover; follow Apple for the bar's look.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-scaffold-bars-01 | Bars frame the screen and hold the product's top-level navigation and page information. | adopt | The top bar frames every page. | app-shell, top-bar |
| layout-scaffold-bars-02 | A bar can span one pane or the full window width. | adopt | The top bar spans the full window; a pane may have its own header bar spanning only that pane. | app-shell, top-bar, panel |
| layout-scaffold-bars-03 | On desktop and the web the bar sits in the top region, as an app bar. | adopt | Apple agrees (apple-foundations/layout.md#layout-18): no bottom bar on desktop. | top-bar, app-shell |
| layout-scaffold-bars-04 | The app bar gives a title and 1–2 essential actions such as search or back. | adapt | Top bar shows product name and current place plus at most two global actions (search, account); more go in an overflow menu. Height `--size-top-bar` 48 px. | top-bar |
| layout-scaffold-bars-05 | The app bar sits outside the safety region at the top. | leave | outside the desktop-only scope: phone safety region. | - |
| layout-scaffold-bars-06 | Bottom navigation bar switches 3–5 primary views at compact and medium widths. | leave | outside the desktop-only scope: compact and medium window classes. | - |
| layout-scaffold-bars-07 | Place bars next to the safety regions; keep primary content out of the safety region. | leave | outside the desktop-only scope: phone system-UI bands. | - |
| layout-scaffold-bars-08 | Bars float above scrolling content in a translucent material with a scroll edge effect. | adapt | Apple differs (apple-foundations/materials.md#materials-03): follow Apple: sticky top bar on the chrome material with a scroll-edge fade beneath. | top-bar, surface |
