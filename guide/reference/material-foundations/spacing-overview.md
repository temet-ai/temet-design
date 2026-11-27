---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Spacing: Overview
source: https://m3.material.io/styles/spacing/overview
also_served_at: [https://m3.material.io/styles/spacing]
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [spacing, layout, button, text-field]
---

# Spacing: Overview

> Spacing is the distance around and between component and layout elements

## Page structure

First of three tabs (Overview, Applying spacing, Tokens). "On this page": Availability & resources; Spacing units (sub-headings Component layouts; Page layouts); Parts of spacing (sub-headings Padding; Gaps; Margins). A five-bullet summary follows the list. Figures: annotated spec drawings (button paddings by token, scale bar, numbered callouts on a mobile layout and components, search spacing default and focused, padding / gap / margin examples); one Do / Don't pair of button drawings, each captioned "Do" / "Don't" plus a sentence. One resources table.

## Rules, guidance and values

### Summary

- Apply spacing tokens to margins, padding and gaps of components, elements and layouts.
- Adapt spacing to context, such as mobile against desktop, or density settings.
- The system is on an 8 dp scale: space100 = 8 dp.
- Spacing applies to the flow (horizontal, vertical) or relative to the element (leading, trailing, top, bottom, gap).
- Figure: small and large buttons: bottom padding space200 and space400; leading padding space300 and space600. Caption: spacing adapts to component size, layout, form factor and context.

### Availability & resources

Android Views unavailable; Jetpack Compose available; Web unavailable.

### Spacing units

Units follow the 8 dp scale. Material defines only the most recommended values; the system may be extended with more units and patterns. Scale figure shows 2, 4, 6, 8 at the low end and 48, 56, 64, 72 at the top; units are multipliers of the 8 dp base, space100.

#### Component layouts

Units define padding and gaps between a component's parts (text, icons, controls). Concepts: 1 vertical padding (top and bottom); 2 vertical gap; 3 horizontal padding (leading and trailing); 4 horizontal gap.

#### Page layouts

Units standardize page composition. Layouts use panes, spacers (the space between two panes; holds a drag handle when panes resize) and margins for structure, and padding and gaps to organize content inside panes. Concepts: 1 margin; 2 top padding; 3 horizontal padding (leading and trailing); 4 spacer (gap); 5 vertical gap.

### Parts of spacing

Three categories: padding (inside an element), gap (between elements in a grid or container), margin (outside an element). Positions: vertical, top, bottom, horizontal, leading, trailing. Leading and trailing swap in right-to-left languages. Example, search: 8 dp vertical padding, 8 dp horizontal gaps, 24 dp horizontal margins (12 dp when focused; padding and gaps stay the same).

#### Padding

Space inside an element: a buffer from container edge to content. Horizontal, vertical, or a single edge (leading, trailing, top, bottom).

#### Gaps

Space between elements; horizontal gaps between side-by-side elements, vertical gaps between stacked ones. Simple components with equal gaps use one horizontal and one vertical gap. Complex components with many gaps name them by the elements on each side, e.g. icon-label gap.

#### Margins

Space outside an element: buffer to the parent container or screen edge. Use padding and gaps before margins: Material rarely uses margins in components; use margins only for spacing beyond the parent's padding, or in layouts. Do: "Define padding and gaps on the parent container to organize all elements inside". Don't: "Avoid defining margins on child elements as they usually aren't uniform, and require more tokens".

## Where Apple's guidance differs

Apple agrees on every point: logical leading and trailing sides for right-to-left (apple-foundations/layout.md#layout-01), grouping by negative space (apple-foundations/layout.md#layout-03), standard margins via layout guides (apple-foundations/layout.md#layout-16).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| spacing-overview-01 | Apply spacing tokens to all margins, padding and gaps; no hard-coded values. | adapt | Every space is --s1..--s8. | spacing |
| spacing-overview-02 | Adapt spacing to context and density settings. | adapt | One desktop frame (1440 px); density comfortable (40 px rows) and compact (32 px rows) change vertical padding only. | spacing, layout |
| spacing-overview-03 | Use an 8 dp base scale, space100 = 8 dp. | adapt | 4 px scale: --s1 4, --s2 8, --s3 12, --s4 16, --s5 24, --s6 32, --s7 48, --s8 64. Material 8 dp (space100) → --s2. | spacing |
| spacing-overview-04 | Spacing is named by flow (horizontal, vertical) or position (leading, trailing, top, bottom, gap). | adopt | CSS logical properties: padding-inline, padding-block, padding-inline-start, gap. | spacing |
| spacing-overview-05 | Larger components take larger padding steps (small button bottom space200 vs large space400; leading space300 vs space600). | adapt | Control sizes set padding: --size-control-sm / --size-control / --size-control-lg take inline padding --s2 / --s3 / --s4. | spacing, button |
| spacing-overview-06 | Define only the recommended units; extend the scale when needed. | adopt | New steps are added to the scale on the spacing page, not inline. | spacing |
| spacing-overview-07 | Scale values include 2, 4, 6, 8 at the small end and 48, 56, 64, 72 at the top. | adapt | 4 → --s1, 8 → --s2, 48 → --s7, 64 → --s8; 2, 6, 56, 72 have no step (2 px only as a border or focus offset). | spacing |
| spacing-overview-08 | In components, spacing sets vertical and horizontal padding and vertical and horizontal gaps between parts. | adopt | Each component spec names its padding and gap tokens. | spacing, button, text-field |
| spacing-overview-09 | In page layouts, panes, spacers and margins structure the page; padding and gaps organize content in panes. | adopt | App shell: page margin, pane spacer and pane padding are tokens on the layout page. | layout, app-shell |
| spacing-overview-10 | A spacer between resizable panes holds a drag handle. | adopt | Resizable split panes show a handle in the spacer. | layout, panel |
| spacing-overview-11 | Spacing has three categories: padding, gap, margin. | adopt | | spacing |
| spacing-overview-12 | Leading and trailing swap in right-to-left languages. | adopt | Logical properties only; no left / right in spacing. | spacing, layout |
| spacing-overview-13 | A component may change its margin with state while keeping padding and gaps (search 24 → 12 dp margin when focused). | adapt | Spacing does not change on a state change (nothing moves); search keeps its margins. | text-field, interaction |
| spacing-overview-14 | Search spacing: 8 dp vertical padding, 8 dp horizontal gaps, 24 dp horizontal margin. | adapt | Search field: --s2 block padding, --s2 gaps; placement margin set by its parent layout (--s5). | text-field |
| spacing-overview-15 | Padding buffers content from the container edge, on any axis or edge. | adopt | | spacing, surface |
| spacing-overview-16 | Simple components use one horizontal and one vertical gap; complex ones name gaps by their neighbours (icon-label gap). | adopt | E.g. icon-label gap --s2 in buttons and nav items. | spacing, button, nav-item |
| spacing-overview-17 | Use padding and gaps before margins; margins only beyond the parent's padding or in layouts. | adopt | Only layout items (Stack, Row, Grid, Split) set space; components do not set outer margins. | spacing, layout |
| spacing-overview-18 | Do: set padding and gaps on the parent container. Don't: set margins on child elements. | adopt | Shown as a do / don't pair on the spacing page. | spacing |
