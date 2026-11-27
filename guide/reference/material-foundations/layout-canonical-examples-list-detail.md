---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Canonical layout examples: List-detail"
source: https://m3.material.io/foundations/layout/canonical-examples/list-detail
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [layout, tool-page, app-shell, interaction, writing, page-header, nav-bar]
---

# Canonical layout examples

> Canonical layout examples are designs for common screen layouts across all breakpoints

## Page structure

Tab "List-detail" of the four Canonical examples tabs. Three "On this page" sections: Usage (subsection Dividing
space, with a table), Across breakpoints (Compact; Medium; Expanded, large, & extra-large), Behavior (Single vs
two-pane; Transitioning between layouts, with sub-subsections No selected list item, Selected list item,
Persistent states). Six static figures with numbered callouts and five videos with captions. One table of visible
panes by breakpoint. No do and don't pairs, no token widgets.

## Rules, guidance and values

- Many layouts split into a list view and a detail view. Uses are parent-child pairs: text message + conversation;
  file browser + open folder; musical artist + album detail; settings + category detail; email inbox + selected
  email (hero: email app at medium, callouts 1 list, 2 detail).

### Usage

- Use list-detail to reach an item's details quickly from a long list: conversations and a message; files and
  their details; albums and track information. Figure: stacked cards make the list area on the left, the detail a
  single section on the right.

#### Dividing space

- List-detail uses two panes; depending on breakpoint they show together or in separate layouts. It follows the
  same pane guidance as all one- and two-pane layouts, including foldables.

| Breakpoint (dp) | Visible panes |
|---|---|
| Compact (0–599) | 1 |
| Medium (600–839) | 1 (recommended) or 2 |
| Expanded (840+) | 2 |
| Large (1200–1599) | 2 |
| Extra-large (1600+) | 2 |

### Across breakpoints

- Compact: one pane; only list or detail is visible at a time (figure: phone portrait, closed foldable, tablet in
  split screen).
- Medium: one pane for information-dense content or deep focus; two panes to browse collections and switch items
  quickly; to maximise width for two panes, use a bottom navigation bar or a modal navigation rail (figures:
  foldable open flat, tablet portrait).
- Expanded, large and extra-large: two panes (figure: phone and tablet landscape).

### Behavior

#### Single vs two-pane

- Back button: only in the detail view of single-pane layouts.
- Selected state: only in the list of two-pane layouts.
- Visual focus: use explicit and implicit grouping to direct focus in two-pane layouts.
- Figure callouts: 1 use a selection state in two-pane layouts only; 2 use a back button in single-pane only.

#### Transitioning between layouts

- Available space changes with use (rotate, unfold, multi-window). Video: two panes become one when rotating from
  expanded to medium.
- No selected item: single pane shows the list; two-pane shows placeholder content in the detail pane. In some
  cases, such as multi-select, the most recently used pane stays visible when going to one pane. Video: if nothing
  is selected when a foldable opens, the detail pane shows an empty state.
- Selected item: going from one to two panes shows both, with the selected item's details. Going from two to one
  depends on the product: typically the detail pane shows, with an app bar; if the product supports selection
  without deep navigation (multi-select), the list can show with the item selected; consistency matters: if the
  list showed before, return to it on going back to one pane. Videos: opening a foldable with a selection shows
  that item in detail; closing it with a selection shows the detail in the single pane.

#### Persistent states

- Usually save state when moving between detail views, including read and unread. Video: detail views keep their
  scroll position when navigating to other items.

## Where Apple's guidance differs

Apple agrees: it also asks apps to save and restore context, such as scroll and selection
(apple-foundations/multitasking.md#multitasking-02).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-canonical-examples-list-detail-01 | Use list-detail for parent-child content (messages, files, artists, settings, inbox) to reach an item's details from a long list. | adopt | Split: list on the leading side, detail beside it. | layout, tool-page |
| layout-canonical-examples-list-detail-02 | Show both panes at expanded, large and extra-large. | adopt | Both panes visible at 1440 and wider; also from 840 px. | layout, tool-page |
| layout-canonical-examples-list-detail-03 | At compact show one pane, list or detail. | leave | outside the desktop-only scope: compact window class. | - |
| layout-canonical-examples-list-detail-04 | At medium, one pane for dense content, two for browsing; maximise width with a bottom bar or modal rail. | leave | outside the desktop-only scope: medium window class. | - |
| layout-canonical-examples-list-detail-05 | Show a back button in the detail view only in single-pane layouts. | adopt | No back link in the detail pane when the list is beside it. | page-header, tool-page |
| layout-canonical-examples-list-detail-06 | Show the selected state in the list only in two-pane layouts. | adopt | Selected row uses the selection look (accent as current place). | interaction, data-table |
| layout-canonical-examples-list-detail-07 | Direct focus in two-pane layouts with explicit and implicit grouping. | adopt | The two panes are separate surfaces or separated by a divider and the spacer. | layout, surface, divider |
| layout-canonical-examples-list-detail-08 | With nothing selected, a two-pane layout shows placeholder (empty-state) content in the detail pane. | adopt | Detail pane shows an empty state saying what to select. | tool-page, writing |
| layout-canonical-examples-list-detail-09 | In multi-select, keep the most recently used pane visible when going to one pane. | adapt | When a narrowing window closes the detail pane during multi-select, keep the list with its selection. | tool-page |
| layout-canonical-examples-list-detail-10 | Going from one to two panes with an item selected shows both panes with that item's details. | adopt | Widening the window opens the detail on the selected row. | tool-page |
| layout-canonical-examples-list-detail-11 | Going from two panes to one, show the detail (with an app bar) by default, or the list with the item selected for selection-only products, and return to whichever view was shown before. | adapt | When the window drops below the two-pane width, keep the view the person last used; narrower windows show less. | tool-page, app-shell |
| layout-canonical-examples-list-detail-12 | Save state between detail views (read/unread, scroll position). | adopt | Each detail view restores its scroll position and read state (apple-foundations/multitasking.md#multitasking-02). | tool-page |
