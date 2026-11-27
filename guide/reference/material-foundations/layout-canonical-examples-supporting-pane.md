---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Canonical layout examples: Supporting pane"
source: https://m3.material.io/foundations/layout/canonical-examples/supporting-pane
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [layout, app-shell, panel, tool-page, reading-page]
---

# Canonical layout examples

> Canonical layout examples are designs for common screen layouts across all breakpoints

## Page structure

Tab "Supporting pane" of the four Canonical examples tabs. Three "On this page" sections: Usage, Dividing space
(with a table), Across breakpoints (Compact, Medium, Expanded). An intro with a list of use cases and a hero
figure. Six figures, all layout illustrations with captions. No do and don't pairs, no token widgets.

## Rules, guidance and values

- The supporting pane layout splits content into a primary area (main content, most of the space) and a secondary
  area (supporting content). Uses: productivity; document editing and commenting; content and media browsing.
  Hero: video app with "up next" in the secondary area.

### Usage

- Use it when the secondary content is only meaningful in relation to the primary content.
- For parent-child content use list-detail instead.
- Figure: supporting pane of vertically stacked cards; caption: supporting panes give contextual information for
  the primary area.

### Dividing space

- The window is divided between a focus pane and a supporting pane, which appears below or beside the focus pane
  depending on breakpoint (figure: cards of a supporting pane scrolling horizontally along the bottom).

| Supporting pane placement | Pane width | Breakpoint |
|---|---|---|
| Below | Flexible | Compact or medium |
| Leading or trailing | Fixed (360 dp) | Expanded |

### Across breakpoints

- Compact: below the focus pane; a bottom sheet can keep focus on the primary pane while giving access to
  supporting information.
- Medium: below the focus pane (figure: three cards across the bottom of a tablet).
- Expanded: on the leading or trailing side of the focus pane (figure: supporting pane to the right on two
  screens).

## Where Apple's guidance differs

Apple agrees: supplemental content goes in an adjacent window or pane (apple-foundations/layout.md#layout-27).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-canonical-examples-supporting-pane-01 | Use a supporting pane for secondary content that only means something in relation to the primary content (productivity, editing and commenting, media browsing). | adopt | The side pane holds context for the main area: details, comments, related items. | app-shell, panel, tool-page |
| layout-canonical-examples-supporting-pane-02 | Use list-detail, not a supporting pane, for parent-child content. | adopt | | layout, tool-page |
| layout-canonical-examples-supporting-pane-03 | The primary area takes most of the space. | adopt | Main area is flexible; side pane is fixed width. | app-shell |
| layout-canonical-examples-supporting-pane-04 | At compact and medium place the supporting pane below the focus pane, at flexible width, or in a bottom sheet. | leave | outside the desktop-only scope: compact and medium window classes. | - |
| layout-canonical-examples-supporting-pane-05 | At expanded place the supporting pane on the leading or trailing side at a fixed 360dp. | adapt | Side pane on the trailing side; 360 px (`--size-pane`) for 840–1199 px windows and 412 px from 1200 px (layout-breakpoints-large-extra-large-06). | app-shell, panel |
