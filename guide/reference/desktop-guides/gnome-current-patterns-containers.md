---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "GNOME Human Interface Guidelines: Patterns (patterns)"
document: gnome-current
chapters:
  - Patterns (patterns)
  - Containers (patterns/containers)
  - Windows (patterns/containers/windows)
  - Header Bars (patterns/containers/header-bars)
  - Popovers (patterns/containers/popovers)
  - Utility Panes (patterns/containers/utility-panes)
  - Boxed Lists (patterns/containers/boxed-lists)
  - Grid Views (patterns/containers/grid-views)
  - List & Column Views (patterns/containers/list-column-views)
  - Selection & Edit Modes (patterns/containers/selection-mode)
source: https://developer.gnome.org/hig/
pages: 10
read: in full
---

# Patterns (patterns) (GNOME HIG (current))

## What it covers
Patterns are the elements a design is built from; a pattern is often one widget but can be several used together. They fall into four categories: containers, navigation, feedback, controls. This note covers the Patterns index and the Containers category: windows, header bars, popovers, utility panes, boxed lists, grid views, list and column views, selection and edit modes.

## Principles
- Windows and containers should be small, simple and relevant to their content (popovers low in complexity, secondary windows limited and simple).
- Header bar controls follow the current view or mode.
- Lists are semantically organised and limit controls per row.

## Rules and values
### Patterns (patterns)
- Patterns are the elements from which an overall design is constructed; some are common to all apps, some used selectively. A pattern often matches one widget or API but can be several widgets used together.
- Four categories: Containers, Navigation, Controls, Feedback.

### Containers (patterns/containers)
- Containers are the main UI building blocks: primary containers such as windows and header bars, and layout frameworks (boxed lists, grid views, list views).
- Pages: Windows, Headerbars, Popovers, Utility Panes, Boxed Lists, Grid Views, List & Column Views, Selection & Edit Modes.

### Windows (patterns/containers/windows)
#### Intro
- Windows are the main containers for app UI. Figure: application window, light and dark.
#### Primary Windows
- Primary windows host the main functionality and are shown at launch.
- Primary windows must be independent: closing one does not close another.
- An app may be limited to one primary window, or allow several at once (common in viewers and editors).
- All primary windows must be resizable.
- Default size suits the content: windows showing large content (documents, videos) are big enough to view and edit without resizing; windows with limited UI default smaller to avoid large blank space.
#### Secondary Windows
- Secondary windows hold supplemental controls or information; About and Preferences windows are examples.
- A secondary window always belongs to a primary window, so closing the primary closes it.
- They can hold app-wide information and preferences, or information and options for one content item (a document Properties window).
- Typically they are modal to the parent primary window so windows stay grouped. Unusual non-modal case: they provide functionality equivalent to the primary window (an email app popping a message out into its own window).
- Avoid stacking secondary windows.
- In general a secondary window is not bigger than its parent and has limited, simple content.
#### General Guidelines
- Windows follow the standard Ctrl+W to close; modal windows also close on Esc.
- Apps that restore a view or content item on restart also restore the previous window size.
- Further sizing guidance is in Scaling & Adaptiveness.
#### API Reference
- Libadwaita AdwApplicationWindow, AdwAboutWindow, AdwPreferencesWindow; GTK 4 GtkApplicationWindow.

### Header Bars (patterns/containers/header-bars)
#### Intro
- A header bar spans the top of a window, lets the window be dragged, hosts window management features and app controls. Figure: header bar, light and dark.
- It often includes: buttons for main actions (new, add, open, back) at the start (left in left-to-right locales); a window heading in the centre (sometimes replaced by a view switcher); menus, typically at the end.
#### Guidelines
- Arrange controls by three alignment points: left, centre, right.
- Only a small number of controls, so the primary functionality is clear and the window can narrow.
- Content should update with view or mode changes so controls match the current context.
- Always leave some blank space in the header bar so it can be dragged.
- All primary window header bar controls have tooltips.
#### Button Style
- Header bar buttons appear without visible background or border where possible. This applies automatically to icon-only buttons, icon-and-label buttons and split buttons. Figure: header bar buttons.
- Not adjusted automatically: label-only buttons, suggested and destructive styles, linked style. Avoid these in primary window header bars (complex, inconsistent look): add icons to label-only buttons and use spacing instead of linked buttons. These rules do not apply to action dialogs, which keep label-only buttons.
#### Button Grouping
- Group buttons to show a functional relationship (back and forward in a browser).
- Group by spacing between sets of buttons (separators with the spacer style class); recommended over linked buttons, which keep their background in a header bar.
- Split buttons (a button plus a connected dropdown) also group while staying consistent.
#### API Reference
- Libadwaita AdwHeaderBar; GTK 4 GtkHeaderBar.

### Popovers (patterns/containers/popovers)
#### Intro
- A popover is a container overlaid on a window, opened and closed by the button it is attached to. Contents: a list of openable items, view option controls, a palette of tools. Figure: popover.
#### Guidelines
- Do not mix many control types in one popover; group controls of a type together.
- Give a heading when the purpose of the content is ambiguous.
- Close or Done buttons are not usually needed.
- Popovers are small (rule of thumb: not more than a third of the parent window) and low in complexity.
- Esc closes an open popover.
#### API Reference
- GTK 4 GtkPopover.

### Utility Panes (patterns/containers/utility-panes)
#### Intro
- A utility pane is a vertical panel on one side of a window; like a sidebar but with a different role and behaviour. Figure: utility pane at wide size.
#### When to Use
- Use it for additional controls, locations or information alongside the main view: tools palette, browser history, spell checking results, document metadata. Content must be relevant to the main view.
- Popovers are an alternative to consider.
#### Guidelines
- Left or right side: follow the window's visual and functional hierarchy. Left if the pane affects the main view; right if subordinate to it.
- Permanent or transient; transient panes toggle by the user or appear when a feature is in use.
- Unlike sidebars, utility panes do not intersect the header bar.
- For adaptive scaling the pane overlaps the main view when width is short (a flap widget).
- If visibility is toggleable, assign F9 as the shortcut.
#### API Reference
- Libadwaita AdwOverlaySplitView.

### Boxed Lists (patterns/containers/boxed-lists)
#### Intro
- Boxed lists hold controls and information: app preferences, a short list of recent documents in a picker. Suited to relatively small static lists; use list views for large or dynamic lists. Figure: boxed list.
#### Guidelines
- Organise lists semantically, as menus (same guidelines). Several lists in a view act as sections; each may have a heading.
- Rows can be informational, hold controls, or link to another view (these end with a go-next-symbolic arrow at the end).
- A row with controls generally has one, at most two. With a control, clicking the row background triggers it. Controls are focusable; the row itself is not, so keyboard focus moves directly between controls and prior and next rows.
- Rows with multiple text elements differentiate them by size, weight and colour.
- Icons in rows are typically symbolic (lower visual footprint).
- Lists have a minimum and maximum width for adaptive scaling.
#### Predefined List Rows
- Switch row: title, subtitle, switch.
- Action row: title, subtitle, a control.
- Combo row: drop-down list, one option selected.
- Entry row: text entry and editing.
- Spin row: an editable number with plus and minus buttons.
- Property row: property name and value.
- Expander row: expands to reveal more rows below.
- Rows can be the basis of custom designs. Figures: each row type, light and dark.
#### Editable Lists
- Add a row with an add button at the top of the list, or an add button row at the end.
- Put a remove button at the end of each row.
- If order must change: drag handles at the start of rows; replace the end remove button with a button menu with "move up", "move down", "remove" (move items are required for accessibility).
#### Adding Buttons
- Actions with lists (add, delete, clear, reset) use pill buttons or button rows.
- Pill buttons: a single action that needs attention or separation from content above. Otherwise button rows; also when the button is part of the list (adding an item).
- Button rows have a title, a start icon and an end icon. Figure: button rows.
- Button row labels follow the button guidance, including ellipses; if the row opens a new view, replace the ellipsis with a trailing rightwards arrow.
#### API Reference
- Libadwaita .boxed-list; GTK 4 GtkListBox.

### Grid Views (patterns/containers/grid-views)
#### Intro
- A grid of images: a document browser of thumbnails, a background chooser.
#### Guidelines
- Each item has a unique thumbnail where possible.
- Order by usefulness; most recently added is often best.
- Style suits the content: minimise distraction so content shines; outline each cell when images are irregular or inconsistent.
- A list view option can show the same collection with extra metadata (creation date, authorship).
- Test grids in resizable windows at the expected sizes and resolutions; often give a maximum width to prevent overly long rows.
#### API Reference
- GTK 4 GtkGridView.

### List & Column Views (patterns/containers/list-column-views)
#### Intro
- List views are an alternative to boxed lists for very large and dynamic lists. Column views are list views with multiple columns and sortable headers. Rows can hold text, images and controls. They share the grid view data model, so can offer an alternative view of grid content.
#### General Guidelines
- Keep rows simple and regular, one or two elements each.
- Multiple text elements differ in size and weight.
- Icons are symbolic.
- Default order is the most useful for users.
- Minimum and maximum width for adaptive scaling.
#### Column View Sorting
- Show an up or down arrow in the sorting column's header.

| Order | Arrow direction | Example |
|---|---|---|
| Natural | Down | Alphabetical, smallest number first, earliest date first, checked items first |
| Reverse | Up | Reverse alphabetical, largest number first, most recent date first, unchecked items first |

- Clicking an unsorted header sorts in natural order (down arrow). Clicking a header sorted in natural order re-sorts in reverse (up arrow).
#### API Reference
- GTK 4 GtkListView, GtkColumnView.

### Selection & Edit Modes (patterns/containers/selection-mode)
#### Intro
- Both modes work on a collection view (content grid, list, or sidebar list) to change several items. Selection mode selects many items and acts on them in one operation. In edit mode actions show inline with each item. Both are alternative ways to interact and must be activated.
#### Selection Mode
- Use for large collections where several items need handling at once (archive emails, add photos to an album). Not warranted merely because items have different actions; worthwhile when intensive content management is common; otherwise act per item (context menu).
- Only when at least three actions apply to a selection. With fewer, show one action permanently, or use edit mode.
#### Selection Mode Guidelines
- In normal mode show a check box over each item on hover; clicking selects. Secondary click or touchscreen long press also selects.
- With one or more items selected, selection mode is active.
- While active: clicking anywhere on an item toggles selection; the header bar shows a cancel button and a heading with the number selected; an action bar at the bottom shows the actions for the selection.
#### Edit Mode
- For a distinct editing task on the whole collection that is separate from the primary interaction (a playlist: playback is primary, editing is separate).
- If editing is the primary interaction, show editing controls by default.
- Use only with a small number of actions per item, typically two or three, that fit overlaid on or beside items.
- Entered with a dedicated edit button; a "done" button leaves it.
#### API Reference
- GTK 4 GtkActionBar; Libadwaita .selection-mode style class.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| gnc-02-01 | Primary windows are independent: closing one does not close another. | leave | outside the desktop-only scope: operating-system window management; the guide draws one window | - |
| gnc-02-02 | Primary windows are resizable; default size fits the content. | adapt | Fixed 1440px app shell; the content decides panel heights, not window size | app-shell |
| gnc-02-03 | Secondary windows belong to a primary window (closed with it), hold supplemental controls, are modal, simple, not larger than the parent. | adapt | Show as a modal dialog over the page, closed when the page closes | popover-dialog |
| gnc-02-04 | Avoid stacking secondary windows. | adopt | | popover-dialog |
| gnc-02-05 | Ctrl+W closes a window; Esc closes a modal window. | adapt | Esc closes a dialog; Command+W is Apple's close, shown beside Ctrl+W | popover-dialog, interaction |
| gnc-02-06 | Restore the previous window size on restart. | leave | outside the desktop-only scope: operating-system window state | - |
| gnc-02-07 | Header bar: main action buttons at the start, heading in the centre (or a view switcher), menus at the end. | adapt | Apple says otherwise: reference/patterns/top-bar.md: the top bar carries title and actions per the system's own order; keep the three alignment points | top-bar, page-header |
| gnc-02-08 | Header bar holds few controls and always leaves blank space for dragging. | adapt | Few controls kept; the drag area is an operating-system window concern and is dropped | top-bar |
| gnc-02-09 | Header bar controls change with the view or mode. | adopt | | top-bar, page-header |
| gnc-02-10 | Primary window header bar controls all have tooltips. | adopt | | tooltip, top-bar |
| gnc-02-11 | Header bar buttons have no visible background or border (icon-only, icon and label, split buttons). | adapt | Quiet button variant with no fill and a hover fill from tokens | button, top-bar |
| gnc-02-12 | Avoid label-only, suggested, destructive and linked buttons in a primary header bar; add icons or spacing. | adapt | Same quiet variant; destructive and primary buttons stay in the page or dialog body | button, top-bar |
| gnc-02-13 | Group related header buttons with spacing, not linked buttons; split buttons also group. | adopt | | button, top-bar |
| gnc-02-14 | A popover opens from the button it is attached to, closes by that button. | adopt | | popover-dialog |
| gnc-02-15 | Group like controls in a popover; do not mix many types; head it if its purpose is ambiguous. | adopt | | popover-dialog |
| gnc-02-16 | No Close or Done button in a popover. | adopt | | popover-dialog |
| gnc-02-17 | Popovers small (at most a third of the window) and low in complexity. | adopt | | popover-dialog |
| gnc-02-18 | Esc closes an open popover. | adopt | | popover-dialog, interaction |
| gnc-02-19 | A utility pane shows tools, history, spell check or metadata alongside the main view; popovers are an alternative. | adopt | | panel |
| gnc-02-20 | Utility pane on the left if it affects the main view, on the right if subordinate. | adopt | | panel, layout |
| gnc-02-21 | Utility panes are permanent or transient (toggled or shown when a feature is in use). | adopt | | panel |
| gnc-02-22 | Utility panes do not intersect the header bar. | adopt | | panel, top-bar |
| gnc-02-23 | A utility pane overlaps the main view when width is short. | leave | outside the desktop-only scope: widths other than 1440 | - |
| gnc-02-24 | F9 toggles a toggleable utility pane. | adopt | | panel, interaction |
| gnc-02-25 | Boxed lists suit small static lists of controls and information; large or dynamic lists use list views. | adapt | Use a data table for long lists; a card list for short ones | data-table, card |
| gnc-02-26 | Organise boxed lists semantically as menus; several lists are sections, each with a heading. | adopt | | data-table, layout |
| gnc-02-27 | A row linking to another view ends with a go-next arrow. | adapt | Mark a row that opens another view with an arrow at its end, drawn as an arrow glyph from the sprite rather than a chevron | nav-item |
| gnc-02-28 | A row holds at most one or two controls; clicking the row background triggers the control; row not focusable, controls are. | adapt | Same one-to-two limit; the whole row is the hit target and the focus ring sits on the control | data-table, interaction |
| gnc-02-29 | Differentiate several text elements in a row by size, weight and colour. | adopt | | data-table, text-styles |
| gnc-02-30 | Icons in rows are symbolic (small visual footprint). | adopt | | icons, data-table |
| gnc-02-31 | Lists have a minimum and maximum width. | adopt | | layout, data-table |
| gnc-02-32 | Predefined rows: switch, action, combo, entry, spin, property and expander rows. | adapt | Build as table rows with the switch, select, text-field components; expander rows are not used | data-table, form |
| gnc-02-33 | Expander rows reveal more rows below. | leave | Dawid's rule: no chevrons for expand and collapse: clicking the row header opens it, with no chevron | - |
| gnc-02-34 | Add a row with an add button above the list or an add button row at the end. | adopt | | data-table, button |
| gnc-02-35 | A remove button at the end of each row. | adopt | | data-table, button |
| gnc-02-36 | Reorderable lists: drag handles at the start; replace the remove button with a menu of "move up", "move down", "remove" (required for accessibility). | adopt | | data-table, menu |
| gnc-02-37 | List actions (add, delete, clear, reset) use a pill button for one separated action, otherwise a button row. | adapt | Button row; pill buttons are not drawn | button, data-table |
| gnc-02-38 | Pill buttons for a single action needing attention. | leave | Dawid's rule: no pills or fully rounded shapes: use a standard button with cut corners | - |
| gnc-02-39 | Button row labels follow button guidance, ellipsis included; a row opening a new view ends with a trailing arrow instead of an ellipsis. | adopt | | button, writing |
| gnc-02-40 | Grid items each have a unique thumbnail. | adopt | | images |
| gnc-02-41 | Grid order by usefulness, often most recently added. | adopt | | images, layout |
| gnc-02-42 | Grid styling minimises distraction; outline cells when images are irregular. | adopt | | images, card |
| gnc-02-43 | Offer a list view of the same collection to show metadata. | adopt | | images, data-table |
| gnc-02-44 | Test grids across window sizes; give grids a maximum width. | adapt | Maximum width only; fixed 1440px page | layout, images |
| gnc-02-45 | List and column views for very large or dynamic content; rows hold text, images, controls. | adopt | | data-table |
| gnc-02-46 | Rows simple and regular, one or two elements each; multiple text elements differ in size and weight; symbolic icons; most useful default order. | adopt | | data-table |
| gnc-02-47 | List and column views have minimum and maximum widths. | adopt | | data-table, layout |
| gnc-02-48 | Column sorting: arrow in the sorted header; down = natural order, up = reverse; first click natural, second click reverse. | adopt | | data-table |
| gnc-02-49 | Selection mode for large collections when at least three actions apply to a selection; else a permanent action or edit mode. | adopt | | data-table, interaction |
| gnc-02-50 | Show a check box over each item on hover to start selecting. | adapt | GNOME's own rule is not to rely on hover, so the check box is always visible in table rows | data-table, checkbox-radio |
| gnc-02-51 | Long press on a touchscreen selects an item. | leave | outside the desktop-only scope: touchscreen long press | - |
| gnc-02-52 | While selecting: clicking an item toggles it; header bar shows cancel and a count in the heading; an action bar at the bottom shows actions. | adopt | | data-table, top-bar |
| gnc-02-53 | Edit mode for a separate whole-collection editing task with two or three actions per item; entered by an edit button, left by "done". | adopt | | data-table, button |
| gnc-02-54 | If editing is the primary interaction, show editing controls by default instead of an edit mode. | adopt | | data-table, interaction |
