---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Grids & spacing: Grids"
source: https://m3.material.io/foundations/layout/grids-spacing/grids
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [layout, spacing, app-shell, page-header, top-bar]
---

# Grids & spacing: Grids

> Grids and spacing organize content and actions for any layout

## Page structure

Second of four tabs. Three summary bullets, then "On this page": How to use grids (steps as subsections: Start with placing grid columns, Place bars & rails, Place panes) and Rulers & alignment (Bar & safety rulers, Title rulers, Content rulers, Ruler options). About 11 figures (annotated screenshots of a course app and a photo app; one ruler map with 9 numbered callouts) and 2 videos, each with a one-line caption. Links out to canonical layouts and the Compose Ruler API. No do / don't pairs, no tables, no token widget. The page gives no column counts, gutter or margin values in text beyond the figures (4 columns compact, 8 on an unfolded foldable).

## Rules, guidance and values

### Summary bullets

- Material layouts sit on a grid that adapts across breakpoints.
- Scaffold parts such as rails and panes are positioned on this grid, for consistent adaptive layouts.
- The grid's structure and spacing values can give a product's layout personality.

### Start with placing grid columns

- As the breakpoint grows, column count, column width and spacing change. Figure: columns at compact, medium/expanded, large/extra-large.
- Moving between sizes, column count may rise to show more content or controls. Figures: a course list on compact with 4 columns (fewer columns, focused layout); on an unfolded foldable with 8 columns (richer layout).

### Place bars & rails

Fill the scaffold regions nearest the edges of the usable space first: bars (navigation bar, navigation rail) and components such as toolbars and app bars. Figures: a toolbar in the bar region on compact; a leading navigation rail in the rail region on a large screen.

### Place panes

Next, fill the main region with panes of content and components according to available space and structure; see the canonical layouts for which panes suit a product. Figure: (1) primary pane, (2) supporting pane; one pane on mobile, two on a foldable.

### Rulers & alignment

Rulers are recommended global alignment lines that create consistent focal points and keep content and components aligned. (Implemented in Compose by `Ruler`.) Figure map, compact and desktop: (1) margin, (2) bar or safety region, (3) title, (4–7) content 1–4, (8) bar or safety region, (9) rail.

- Bar & safety rulers reserve space for system UI (status bar, gesture navigation) so actionable content such as app bars is not covered; they align to the edges of the usable space.
- Title ruler: aligns the screen's title, and the text, icons and other components in an app bar.
- Content rulers align and anchor key content such as headlines and carousels. The first content ruler emphasises major blocks (hero images, headlines, primary components); secondary rulers set where supplementary text or actions begin. Video: realigning primary components to a content ruler builds hierarchy and rhythm across a product.
- Ruler options: margin rulers have room to make content feel tighter or looser; the standard ruler can move left or right. A narrower or wider margin adds or removes negative space, or creates expressive moments in a content-forward product. Rulers also allow immersive layouts: a photo grid can run full width while components such as search use wider margins.

## Where Apple's guidance differs

Apple agrees on every point: align elements for scanning (apple-foundations/layout.md#layout-02), use standard margin guides (#layout-16), keep content clear of bars (#layout-17), base layout on available width, not device (#layout-13).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-grids-spacing-grids-01 | Position scaffold parts (rails, panes) on one grid. | adopt | Nav bar, main area and side pane edges land on grid lines. | layout, app-shell |
| layout-grids-spacing-grids-02 | Column count, width and spacing change with window width. | adapt | Column count steps with available width (container queries, apple-foundations/layout.md#layout-13); gutters from `--s5`/`--s6`. Compact and medium counts fall outside the desktop-only scope. | layout |
| layout-grids-spacing-grids-03 | Add columns as the window widens, to show more content or controls; fewer columns keep a narrow layout focused. | adopt | Narrower windows show less. | layout |
| layout-grids-spacing-grids-04 | Fill the regions nearest the window edges first: bars, then rails. | adopt | Order of design work for a page: top bar, nav bar, then panes. | app-shell |
| layout-grids-spacing-grids-05 | Then fill the main region with panes picked from canonical layouts. | adapt | Templates (tool-page, reading-page, dashboard) play the canonical layouts' role. | app-shell, tool-page, reading-page, dashboard |
| layout-grids-spacing-grids-06 | Use a set of global alignment lines (rulers) so content and components align across the product. | adapt | Named alignment lines as tokens: page margin, title start, content start; every page header and section aligns to them. | layout, spacing |
| layout-grids-spacing-grids-07 | Bar and safety rulers keep actionable content from being covered by system UI. | adapt | On desktop the system UI is the browser chrome; the equivalent is the top bar's height reserved with `scroll-padding-top` (apple-foundations/layout.md#layout-17). | app-shell, top-bar |
| layout-grids-spacing-grids-08 | A title ruler aligns the screen title and the app bar's text, icons and components. | adopt | Top bar title and page-header title share one start line. | top-bar, page-header |
| layout-grids-spacing-grids-09 | The first content ruler anchors major blocks (hero, headline, primary component); secondary rulers set where supporting text or actions start. | adopt | | layout, page-header |
| layout-grids-spacing-grids-10 | Realign primary content to a content ruler for hierarchy and rhythm across the product. | adopt | | layout |
| layout-grids-spacing-grids-11 | Margins can be narrower or wider than standard to change negative space. | adapt | Page margins are tokens from the scale (owned by spacing); one standard margin, with a wider reading-page variant. | spacing, reading-page |
| layout-grids-spacing-grids-12 | Media may run full width while components keep wider margins. | adopt | Images and charts may bleed to the pane edge; controls keep the page margin. | images, layout |
