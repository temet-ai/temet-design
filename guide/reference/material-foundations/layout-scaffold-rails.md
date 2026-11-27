---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Scaffold: Rails"
source: https://m3.material.io/foundations/layout/scaffold/rails
section: Foundations
read: in full
applies_to_desktop: partly
guide_pages: [app-shell, nav-bar, layout]
---

# Scaffold: Rails

> A fundamental UI design structure that provides a standard platform for assembling key components

## Page structure

Third of four tabs. "On this page" has one section, Rails. A hero figure with no alt text, then five annotated screenshots (a photo app on mobile, desktop and XR), with numbered callouts on two of them and plain captions on the rest. One bulleted list of components. No do / don't pairs, no tables, no token widget.

## Rules, guidance and values

### Rails

- Rails are the layout level after bars: they fill the perimeter around panes, or float above them.
- Figure: rail regions highlighted. Rails sit right next to bars: (1) a toolbar above the navigation bar on mobile; (2) a navigation rail and a companion rail on the leading and trailing sides of a large window.
- On compact screens the top and bottom rail regions can hold: toolbars (frequent actions for the current page), chat inputs, FABs (primary actions), and other primary controls for one screen.
- Figure: (1) on mobile a toolbar can float in the rail region.
- On larger screens there are side rails as well as top and bottom ones. The leading side rail usually holds the navigation rail.
- Figure: at larger breakpoints the leading rail can hold an expanded navigation rail.
- The trailing side rail of a large screen can hold supporting controls or actions that change or relate to the content in a pane.
- Figure: the trailing rail can hold a vertical toolbar or other controls.
- In XR, rail components can become orbiters floating outside the content area. Figure: in full space an XR navigation rail floats outside the main content as an orbiter.

## Where Apple's guidance differs

Apple puts supplemental content in an adjacent pane rather than inside a control bar (apple-foundations/layout.md#layout-27): follow Apple, so the trailing rail holds controls only and any supporting content goes in the side pane. Otherwise Apple agrees.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-scaffold-rails-01 | Rails fill the perimeter around panes, next to the bars, or float above them. | adopt | Rail regions sit between the top bar and the panes. | app-shell |
| layout-scaffold-rails-02 | On compact screens the top and bottom rail regions hold toolbars, chat inputs, FABs and screen-level controls. | leave | outside the desktop-only scope: compact window class. | - |
| layout-scaffold-rails-03 | On larger windows the leading side rail holds navigation (navigation rail, expanded at large widths). | adapt | Leading region holds the nav bar at `--size-nav` 232 px, collapsing to the rail at `--size-rail` 56 px in narrower windows. | app-shell, nav-bar |
| layout-scaffold-rails-04 | The trailing side rail holds supporting controls or actions that act on the pane's content, such as a vertical toolbar. | adapt | Apple differs (apple-foundations/layout.md#layout-27): follow Apple: a trailing toolbar holds actions only; supporting content goes in the side pane (`--size-pane`). | app-shell, panel |
| layout-scaffold-rails-05 | In XR, rail components float outside the content as orbiters. | leave | outside the desktop-only scope: XR. | - |
