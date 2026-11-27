---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Grids & spacing: Overview"
source: https://m3.material.io/foundations/layout/grids-spacing/overview
also_served_at: [https://m3.material.io/foundations/layout/grids-spacing]
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [layout, spacing]
---

# Grids & spacing: Overview

> Grids and spacing organize content and actions for any layout

## Page structure

First of four tabs (Overview, Grids, Spacing, Density). "On this page": Availability & resources, What's new, after three summary bullets. Two figures: a hero of mobile and desktop UIs with grid lines, and a tablet split into 8 columns with each pane 4 columns wide. One table (Type, Resource, Status). A dated change log entry. No do / don't pairs, no token widget.

## Rules, guidance and values

### Summary bullets

- Grids give a consistent foundation and adapt across breakpoints.
- Spacing groups related information and directs attention to key actions.
- Density lets people see and compare more information in data-heavy views.
- Hero figure: Material layouts rest on a grid that adapts to every screen size.

### Availability & resources

| Type | Resource | Status |
|---|---|---|
| Design | M3 Design Kit (Figma) | Available |
| Design | Spacing system & tokens | Available |
| Implementation | Jetpack Compose: Rulers | Available |

### What's new

May 2026: how to use grids and rulers to adapt layouts across devices; expressive spacing guidelines.

Figure: a tablet with 8 columns, each pane 4 columns wide; as the screen grows, more columns allow a richer layout.

## Where Apple's guidance differs

Apple agrees on every point (apple-foundations/layout.md#layout-02, #layout-03, #layout-22).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-grids-spacing-overview-01 | Base every layout on a grid that adapts to the window width. | adopt | Grid layout item with columns filling the width. | layout |
| layout-grids-spacing-overview-02 | Use spacing to group related information and direct attention to key actions. | adopt | Gaps from `--s1..--s8`, smaller inside groups than between them. | spacing |
| layout-grids-spacing-overview-03 | Offer density for data-heavy views so people can see and compare more. | adapt | Comfortable 40 px rows (`--size-row`) and compact 32 px (`--size-row-compact`). | layout, data-table |
| layout-grids-spacing-overview-04 | As the window widens, add columns; panes span whole numbers of columns (8 columns, panes of 4). | adopt | Panes align to the column grid. | layout |
| layout-grids-spacing-overview-05 | Ship grids and spacing as a design kit and spacing tokens, implemented with rulers. | adapt | `--s1..--s8` and size tokens in `tokens-components.css` replace the Figma kit and Compose Rulers. | spacing, layout |
