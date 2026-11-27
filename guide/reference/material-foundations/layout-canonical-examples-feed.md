---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Canonical layout examples: Feed"
source: https://m3.material.io/foundations/layout/canonical-examples/feed
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [layout, card, dashboard]
---

# Canonical layout examples

> Canonical layout examples are designs for common screen layouts across all breakpoints

## Page structure

Tab "Feed" of the four Canonical examples tabs. Three "On this page" sections: Usage, Dividing space, Across
breakpoints (subsections Compact; Medium; Expanded, large, & extra-large). An intro paragraph and a hero figure
(education app). Seven figures, all app-layout illustrations with captions; one carries numbered callouts. A "More
on adaptive design for cards" link. No do and don't pairs, no tables, no token widgets.

## Rules, guidance and values

- A feed uses a grid composition for quick browsing and discovery; key uses are news, photos and social media.
  Hero caption: feeds help people browse and discover content.

### Usage

- Use a feed to show different content through cards and lists.
- Feeds suit almost any display size since grids adapt from one to many columns (figure: two columns on mobile,
  four on a tablet; caption: feeds can change the number of columns across breakpoints).

### Dividing space

- A feed allows content of varying proportions and sizes (figure: medium window, two panes, one with two columns of
  small cards, one with a large card; caption: feeds can mix small and large cards).
- Use size and position to set relationships between items.
- Items reflow when available space changes, e.g. rotating or unfolding, entering multi-window mode.
- The order of items is set by their position.
- Figure: a prominent lead article image in a two-pane news feed; caption: feed items can change size to group
  content.

### Across breakpoints

- Compact: stack vertically like a list of cards, each filling the pane width (figure: compact and expanded
  callouts).
- Medium: components can have different widths and split across columns (figure: four equal-width columns).
- Expanded, large and extra-large: different widths, multiple columns; the number of columns should usually
  increase at expanded. Caption: column width can increase at larger breakpoints.

## Where Apple's guidance differs

Apple agrees: grids keep one consistent spacing (apple-foundations/layout.md#layout-22) and titled rows get extra
space above (apple-foundations/layout.md#layout-23).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-canonical-examples-feed-01 | Use a feed (grid of cards or lists) for quick browsing and discovery of a lot of content. | adopt | Card Grid on dashboards and overview pages. | layout, dashboard, card |
| layout-canonical-examples-feed-02 | Change the number of grid columns with the window width. | adopt | Grid uses auto-fill columns with a minimum card width; columns fill the width and end level. | layout |
| layout-canonical-examples-feed-03 | Allow items of varying size and proportion (small and large cards) in one feed. | adopt | Grid items may span 2 columns. | layout, card |
| layout-canonical-examples-feed-04 | Use size and position to show relationships between items; a lead item can grow to group content. | adopt | The lead card spans more columns; related cards sit together. | layout, dashboard |
| layout-canonical-examples-feed-05 | Reflow items when available space changes. | adopt | | layout |
| layout-canonical-examples-feed-06 | Item order follows position (reading order equals visual order). | adopt | DOM order equals visual order; no CSS reordering that breaks keyboard order. | layout, accessibility |
| layout-canonical-examples-feed-07 | At compact, stack cards vertically at full pane width. | leave | outside the desktop-only scope: compact window class. | - |
| layout-canonical-examples-feed-08 | At medium, split the feed across several columns of differing widths. | leave | outside the desktop-only scope: medium window class. | - |
| layout-canonical-examples-feed-09 | At expanded and above, increase the number of columns and let columns widen. | adopt | More columns at 1440 and at 1600+; gaps stay a fixed spacing token (apple-foundations/layout.md#layout-22). | layout, dashboard |
