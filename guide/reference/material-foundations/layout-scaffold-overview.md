---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Scaffold: Overview"
source: https://m3.material.io/foundations/layout/scaffold/overview
also_served_at: [https://m3.material.io/foundations/layout/scaffold]
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [app-shell, layout, top-bar, nav-bar, panel]
---

# Scaffold: Overview

> A fundamental UI design structure that provides a standard platform for assembling key components

## Page structure

First of four tabs (Overview, Bars, Rails, Panes). "On this page" lists one section, Availability & resources, ahead of three summary bullets. One table (Availability & resources: Type, Resource, Status). One diagram figure: mobile and desktop layouts side by side with four numbered callouts (1 safety region, 2 bar, 3 pane, 4 rail). No do / don't pairs, no token widget. Ends with previous / next links (Layout overview; Scaffold: Bars).

## Rules, guidance and values

### Summary bullets

- The layout scaffold structures every piece of an adaptive layout into three kinds of region: bars, rails and panes.
- Bars frame the page and help people navigate through a product.
- Rails form the perimeter space around panes, holding things like navigation and toolbars.
- Panes hold the product's primary content and adapt to breakpoints (formerly window size classes) and other conditions. A pane is a layout container housing other components inside one app; it can be fixed, flexible, floating or semi-permanent.

### Availability & resources

| Type | Resource | Status |
|---|---|---|
| Design | M3 Design Kit (Figma) | Available |
| Design | Spacing system & tokens | Available |
| Implementation | Jetpack Compose: Rulers | Available |

(Material's own tooling: Figma kit and Compose's `Ruler` API.)

### Figure: parts of a scaffold

Mobile and desktop drawn with the same four parts: (1) safety region, the system-UI band at the screen edges; (2) bar, along the top or bottom; (3) pane, the content container; (4) rail, the strip between bar and pane (on desktop, the leading and trailing sides).

## Where Apple's guidance differs

Apple agrees on every point. Apple's layout note also frames the window as content with controls and navigation layered around it (apple-foundations/layout.md#layout-05, #layout-27) and puts supplemental content in an adjacent pane, as Material's panes do.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-scaffold-overview-01 | Structure every screen into three kinds of region: bars, rails and panes. | adapt | The app shell names its regions in these terms: top bar (bar), nav bar and rail (rail region, `--size-nav` 232 px, `--size-rail` 56 px), main area and side pane (panes, `--size-pane` 360 px). | app-shell, layout |
| layout-scaffold-overview-02 | Bars frame the page and carry navigation through the product. | adopt | The top bar (`--size-top-bar` 48 px) frames the page with product title and global actions. | app-shell, top-bar |
| layout-scaffold-overview-03 | Rails take the perimeter space around panes and hold navigation and toolbars. | adopt | Leading side holds the nav bar or collapsed rail; a trailing toolbar, if any, sits on the trailing side. | app-shell, nav-bar |
| layout-scaffold-overview-04 | Panes hold the primary content and adapt to the available width. | adopt | Main area and side pane are Split items that respond to window width. | app-shell, layout |
| layout-scaffold-overview-05 | A pane is one of fixed, flexible, floating or semi-permanent. | adopt | The side pane is fixed (`--size-pane`), the main area flexible; floating panes are popovers and dialogs. | app-shell, panel, popover-dialog |
| layout-scaffold-overview-06 | Keep a safety region at the window edges free of primary content. | leave | outside the desktop-only scope: phone system-UI bands (status bar, gesture bar); desktop browsers own no part of the page. | - |
| layout-scaffold-overview-07 | Provide the scaffold as a design kit and a spacing token set, implemented with rulers. | adapt | The token file `tokens-components.css` (sizes and `--s1..--s8`) and the app-shell page stand in for the Figma kit and Compose Rulers. | app-shell, spacing |
