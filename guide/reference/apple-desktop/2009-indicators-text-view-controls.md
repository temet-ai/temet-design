---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Apple Human Interface Guidelines (2009): Indicators, text, view and grouping controls"
document: "Apple Human Interface Guidelines (2009)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/Apple%20Human%20Interface%20Guidelines%20%282009%29.pdf
pdf_pages: "310-346"
printed_pages: "310-346"
chapters: [Controls]
read: in full
guide_pages: [progress, status-label, top-bar, motion, popover-dialog, writing, text-field, accessibility, icons, dashboard, colour, chart, text-styles, data-table, interaction, select, form, layout, spacing, menu, shape, divider, panel, app-shell, nav-item, page-header, tabs, surface, switch]
---

# Apple Human Interface Guidelines (2009): Indicators, text, view and grouping controls

## Chapter structure

The second half of chapter 15, "Controls": Indicators (progress bars, asynchronous indicator, level indicators), Text
Controls (static text, text input, token and search fields, scrolling lists), View Controls (disclosure triangles and
buttons, list, column, split and tab views) and Grouping Controls (separators, group boxes). Each control has Usage,
Contents and Labeling, Specifications and Implementation sub-sections. Figures are Leopard screenshots, including
state strips (text field states, token states, capacity ranges) and layout diagrams with spacing callouts (inset and
edge-to-edge tab views). PDF 346 is blank. The book has no separate scroll-view section here; scrolling lists stand in.

## Rules

### Controls

#### Indicators

- Indicators show the status of something; users mostly do not interact with them. Body only.

##### Progress Indicators

- Inform users about lengthy operations. Often in a dialog describing the process.
- If the process can be interrupted, the dialog has a Cancel button and supports Esc. If interrupting may cause side
  effects, the button says Stop instead of Cancel.
- Put progress indicators in consistent locations so users check a familiar place (Mail: far right of the To field).
- Three types: determinate bar, indeterminate bar, asynchronous indicator.

##### Determinate Progress Bars

- Use when the full length is known and you can say how much is done (file conversion).
- Progress must track time accurately: 90 percent in 5 seconds then 5 minutes for the last 10 percent makes users
  think something is wrong.
- The fill moves left to right and must fill completely before the bar is dismissed; you set minimum and maximum.
- An optional label (complete or partial sentence) gives context, in sentence-style capitalization.
- Regular and small sizes; height fixed, length yours; active and inactive appearances.

##### Indeterminate Progress Bars

- Use when duration cannot be determined (dial-up connection). If the duration becomes known, switch to a
  determinate bar.
- Works best in a dialog or window focused on the process; for a process tied to part of a window or a control, or
  where space is limited, use the asynchronous indicator.
- Shows a spinning striped cylinder. Optional sentence-case label, which may end with an ellipsis to stress that
  work is ongoing.
- Regular and small; height fixed, length yours.

##### Asynchronous Progress Indicators

- Shows that processing is happening, with no end estimate (Mail address lookup).
- Use where space is very constrained, in a text field or near a control; good for background events (fetching mail).
- Do not use it for operations that may become determinate: the determinate bar is a different shape and much
  larger. Use an indeterminate bar, which is the same shape and size.
- A label may be unnecessary; if used, a brief sentence in sentence case, optionally ending in an ellipsis.
- Regular, small and mini sizes.

##### Level Indicators

- Graphical level or amount; can change colour to warn as values reach critical levels. Styles: capacity, rating,
  relevancy.

##### Capacity Indicators

- For things with finite capacity (storage, battery). Continuous: a translucent track with a coloured bar. Discrete:
  a row of separate rectangular segments, as many as the maximum value.
- Use for amounts with well-defined minimum and maximum; good in dialogs and preferences users view briefly.
- Discrete rounds to the nearest integer; segments are fully filled or empty and stretch to fit the length, so it
  suits coarser values.
- Default fill green; at the warning value yellow; at the critical value red. Critical above warning warns near the
  maximum (storage); critical below warning warns near the minimum (battery).
- Tick marks only on the continuous style (discrete segments already give scale). If discrete segments get very
  small, use continuous. Label at least the first and last ticks.
- Regular size only; bar or segment 16 px high; width yours; segment count fixed when stretched. Tick labels in the
  label font, 3 px below the ticks.

##### Rating Indicators

- A number of stars for a rating; most useful in a list or table with many items. Can be editable, or driven by
  criteria the user sets.
- Stars by default, or a custom image. No partial stars (rounds to whole); stars are not stretched and have no space
  added between them.

##### Relevance Indicators

- Shows relevance of items such as search results; most useful in a list or table, where relevance is compared.

#### Text Controls

- Controls that show or accept text; body only, except the search field, which may go in a toolbar.

##### Static Text Fields

- Informational text not meant to be edited. Two states: active and dimmed.
- When it helps the user, static text should be selectable: an error message, a serial number or an IP address
  should be copyable.
- System, small system or mini system font to suit the layout.

##### Text Input Fields

- Editable text area; active or disabled; supports keyboard focus and password entry.
- For a field combined with a menu or list use a combo box; never build one from a field and a menu.
- Perform edit checks on input (digits only: alert if other characters are typed). Check when the user clicks outside
  the field or presses Return, Enter or Tab.
- Text in the system font for the size; a field can hold tokens.
- Give a field an introductory label, generally title-style capitalization.
- Regular 22 px, small 19 px, mini 15 px high; length yours. Make the length fit the average expected input; give
  every text field in a window the same length.
- States shown: normal with text, focused with insertion point, with selection.
- Label font proportional to size; colon to field 8 px (regular), 6 px (small), 5 px (mini); keep the gap consistent.
- Leave enough space that each field clearly belongs to its label; side-by-side fields need plenty of space before the
  next label. Usually stacked like a form: at least 10 px (regular), 8 px (small), 8 px (mini) between fields.

##### Token Fields

- Turns typed text into a token (Mail address field). Text completion runs after a delay you set; a comma or Return
  makes the token.
- A token is draggable and may show a disclosure triangle revealing a contextual menu with details and actions (edit,
  add to Address Book).
- Fits inside text fields; token heights 16 px (regular), 14 px (small), 11 px (mini); length from content.

##### Search Fields

- A text field with rounded ends for search terms.
- Supports keyboard focus; if search is important, provide Command-Option-F to reach the field without the mouse.
- Search may start as the user types, or on Return or Enter.
- Magnifying glass at the left; an optional stop or clear icon, appropriate when the user must click or press a key to
  start, especially for searches longer than a second or two; then consider a progress indicator.
- A search field menu must not show recent searches, for privacy. It may choose search type or scope, but consider a
  scope bar instead.
- No introductory label needed; in a toolbar supply the label "Search".
- Regular 22 px, small 19 px high; length yours.

##### Scrolling Lists

- A list with scroll bars. Scroll without selecting; click to select; Shift-click for a contiguous range;
  Command-click for a discontinuous selection; arrow keys move; typing the first few characters selects.
- Use for an arbitrarily large number of choices. Not directly editable, but you can let users supply items.
- Do not use for a limited range: users cannot see all choices at once; use a pop-up menu.
- If an item is too long, put the ellipsis in the middle, keeping beginning and end (version numbers at the end).
- Background white, or white striped with blue when many similar items appear.
- Give it an introductory label in the regular system font; items in the view font (12-point Lucida Grande).
- Show only whole lines of text (never cut a line); scroll by one item.

#### View Controls

- Change how information is presented; some hide extra information until the user asks. Body only.

##### Disclosure Triangles

- Disclose information or functionality associated with the primary information (details in an authentication
  dialog).
- Two uses: a dialog with a minimal and an expanded state; subordinate items in a hierarchical list.
- Not for extra choices of one control such as a pop-up menu; use a disclosure button.
- Closed (pointing right) by default; a click points it down and shows the content.
- In dialogs, label what is disclosed; ideally the label changes ("Show advanced settings", "Hide advanced
  settings").
- One size, 13 x 13 px.

##### Disclosure Buttons

- Expands a dialog or panel to offer more choices for a specific selection control (Save dialog's location pop-up
  expands to the full file browser).
- Use for options tied to a specific list of choices; for content of a window or section, or hierarchy, use a
  disclosure triangle.
- No label, because it is tied to a control. Closed points down; when clicked the window expands and it points up.
- Align it with the control it affects and keep it close enough to show the relationship.

##### List Views

- Ordered records in a table; users resize, rearrange and sometimes add or remove attribute columns. The leftmost
  column holds every object, including nested ones; revealing children lengthens the list; other columns keep their
  headings and order.
- Use to show items with attributes; without attributes use a scrolling list.
- Sort by the selected column heading. Secondary sorts may run behind the scenes, but only one column shows as
  selected. Clicking the selected heading again reverses the sort.
- Items may be editable as the app needs (Finder: only the Name column).
- Disclosure triangles in one column only. Column headers are nouns or short noun phrases for an attribute.
- Icons may appear when they are integral to the items; otherwise use an attributes column described in text.

##### Column Views

- Browse a hierarchy: clicking an item reveals its children in the column to the right; each column shows only
  descendants of the selection to its left; a leaf can show details on the right.
- Columns are usually resizable; a vertical scroll bar per column and a horizontal one along the bottom.
- Use when there is only one way to sort, or for a deep hierarchy users move up and down often (file system).
- Root level in the leftmost column; focus moves right as users select.
- No disclosure triangles; the arrow at the right of an item only says it has children; click anywhere on the row.
- No column headings: a column is a level, not an attribute. Show the current position at a glance, for example the
  parent's name as the window title.

##### Split Views

- Two or more views with a splitter between each pair (five views, four splitters) that the user drags to resize.
- Standard splitter is "zero-width", actually 1 px; the pointer changes to a resize pointer over it. A 9 px thick
  splitter with a dimple exists but is rarely used.
- One split view does not mix vertical and horizontal subviews; a window may hold several split views.
- The whole splitter is a hot zone; for 1 px splitters it includes 2 px on each side.
- Dragging a thick splitter to the edge hides the subview but the splitter stays visible. A 1 px splitter disappears,
  so set minimum and maximum subview sizes, or provide a button that reopens a fully hidden subview.

##### Tab Views

- A multi-pane format; the tab control is centred across the top of the content area; click a tab to see its pane.
- Two to about six tabs, depending on window size. Each tab is attached to one pane; controls in a pane affect only
  that pane.
- Edge-to-edge (sides and bottom meet the window edges) when the tabs manage the whole body; inset with a margin when
  some controls affect the whole window (those go below the tab view).
- No multiple rows of tabs. Too many tabs: a pop-up menu switching a group box is acceptable but not recommended;
  a segmented control is another alternative.
- Each tab has a label describing its pane: nouns or very short noun phrases, sometimes a verb; title-style
  capitalization.
- Panes hold standard body controls, icons and static text.
- Tab heights: regular 20 px, small 17 px, mini 15 px. Labels centred with equal margins: regular system font, 12 px
  each side; small 10 px; mini 8 px.
- Top of the tab view 12 or 14 px below the title bar or toolbar. Inset: 20 px (16 px acceptable) from window sides
  and bottom. Controls below: 12 px below the tab view and 20 px above the window bottom. Edge to edge: at least 20 px
  between content and tab-view edges. Side margins equal.
- A pop-up menu atop a group box is centred along its top.
- Figure 15-85 (inset tab panes) prints the callouts "Spaces should be equal on both sides." (either side of the tab control) and "Margins should be equal on the sides and bottom"; Figure 15-86 (edge to edge) prints the same two plus "Recommended spacing for content area" around the pane's content; neither prints a number. Figure 15-76 (disclosure triangle) prints only "A closed disclosure triangle" and "An open disclosure triangle".

#### Grouping Controls

- Separate logical collections of controls: separators and group boxes. Body only.

##### Separators

- A thin vertical or horizontal line; lightweight, for subgroups of related controls.
- Not the toolbar separator item.
- Avoid stretching a separator across the whole window; it seems to slice the window into unrelated parts. For
  completely unrelated categories use tab panes.
- An optional label in title-style capitalization; the line sits at the base of the label text.
- One thickness; length yours. Label font matches the controls (system, small, mini); label 2 px from the start of
  the separator.
- At least 10 px from other controls; both ends equally far from the window edges; all separators of one orientation
  the same length.

##### Group Boxes

- Heavier than a separator; a more pronounced split of content (Exposé preferences).
- Use for logical groups, including inside tab panes.
- Avoid nesting: it wastes space and boundaries blur; use separators or white space inside a box. Balance roughly
  equal numbers of controls across boxes.
- Untitled or titled with text, a checkbox or a pop-up menu. A checkbox title makes the contents active only when
  checked.
- Titles in sentence-style capitalization, small system font by default.
- No standard sizes. At least 20 px from the box edge to the window edge.

## What still holds

- Waiting always shows progress, in a consistent place; determinate when the end is known, and progress tracks time
  honestly. A bar fills completely before it goes.
- Cancel for interruptible work, Stop when interrupting leaves side effects; Esc cancels.
- A small inline spinner for work tied to a control; a bar for work that may become measurable.
- Make error text, IDs and addresses selectable.
- Validate a field when focus leaves it or on Return, not on every keystroke; equal field widths in a form.
- Search: a keyboard shortcut to reach it; no recent-search history in its menu; a clear button.
- Lists: Shift-click range, Command-click toggle, arrow keys, type-ahead; truncate in the middle when ends matter;
  show whole rows only.
- Tables: sort by one visible column; click again to reverse; headers are noun attributes.
- Split views: generous hit zone on a 1 px splitter; never let users lose a hidden pane.
- Tabs: two to about six, one row, each attached to its pane; controls in a pane affect only it.
- Grouping: prefer white space and separators over boxes; never nest boxes.
- Not taken: Aqua bars and cylinders, blue-striped lists, rounded search fields, disclosure triangles (this system
  opens by clicking the header), green-yellow-red level colours on their own, Lucida Grande, title-style
  capitalization, the period's pixel sizes.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2009-indicators-text-view-controls-01 | Indicators show status; users mostly do not interact with them. | adopt | | progress, status-label |
| 2009-indicators-text-view-controls-02 | Indicators belong in the window body, not the frame. | adapt | Progress shows in the region doing the work; the top bar shows only global activity. | progress, top-bar |
| 2009-indicators-text-view-controls-03 | Progress indicators inform users of lengthy operations. | adopt | Waiting shows progress. | progress, motion |
| 2009-indicators-text-view-controls-04 | An interruptible process has a Cancel button and supports Esc. | adopt | | progress, popover-dialog |
| 2009-indicators-text-view-controls-05 | If interrupting has side effects, label the button Stop, not Cancel. | adopt | | writing, progress |
| 2009-indicators-text-view-controls-06 | Put progress indicators in consistent locations. | adopt | | progress |
| 2009-indicators-text-view-controls-07 | Three types: determinate bar, indeterminate bar, asynchronous spinner. | adopt | | progress |
| 2009-indicators-text-view-controls-08 | Use a determinate bar when the total is known. | adopt | | progress |
| 2009-indicators-text-view-controls-09 | Progress must track time accurately (no 90 percent in 5 s then 5 min). | adopt | | progress |
| 2009-indicators-text-view-controls-10 | The fill moves left to right and fills completely before the bar is dismissed. | adopt | | progress, motion |
| 2009-indicators-text-view-controls-11 | An optional sentence-case label gives the bar context. | adopt | | progress, writing |
| 2009-indicators-text-view-controls-12 | Bar height fixed per size; length set by layout; regular and small. | adapt | One bar height token; width fills its container. | progress |
| 2009-indicators-text-view-controls-13 | Bars have separate active and inactive-window appearances. | leave | outside the desktop-only scope; no inactive-window state is drawn. | progress |
| 2009-indicators-text-view-controls-14 | Use an indeterminate bar when duration is unknown; switch to determinate once it is known. | adopt | | progress |
| 2009-indicators-text-view-controls-15 | Indeterminate bars suit a dialog focused on the process; for part of a window or tight space use the spinner. | adopt | | progress |
| 2009-indicators-text-view-controls-16 | Indeterminate bar is a spinning striped cylinder. | leave | superseded by the current HIG: reference/components/progress.md; a plain moving segment, still under reduced motion. | progress, motion |
| 2009-indicators-text-view-controls-17 | A progress label may end with an ellipsis to show work is ongoing. | adopt | "Importing files…". | writing, progress |
| 2009-indicators-text-view-controls-18 | Use the spinner where space is very constrained, in a field or near a control, and for background events. | adopt | | progress, text-field |
| 2009-indicators-text-view-controls-19 | Do not use the spinner for work that may become determinate; use an indeterminate bar of the same shape. | adopt | | progress |
| 2009-indicators-text-view-controls-20 | A spinner label may be omitted; if present, a brief sentence-case sentence. | adapt | A spinner without visible text still has an accessible name. | progress, accessibility |
| 2009-indicators-text-view-controls-21 | Spinner in regular, small and mini sizes. | adapt | Spinner sizes follow the icon sizes (14, 16, 20 px). | progress, icons |
| 2009-indicators-text-view-controls-22 | Level indicators can change colour as values reach warning and critical levels. | adapt | The level changes colour and also shows an icon and a word (Warning, Critical) beside the value. | status-label, progress |
| 2009-indicators-text-view-controls-23 | Capacity indicator for amounts with defined minimum and maximum, good in dialogs viewed briefly. | adopt | Meter variant of progress. | progress, dashboard |
| 2009-indicators-text-view-controls-24 | Continuous capacity is a track with a fill; discrete is a row of equal segments, fully filled or empty. | adopt | | progress |
| 2009-indicators-text-view-controls-25 | Discrete segments stretch to fit; use continuous if segments get very small. | adopt | | progress |
| 2009-indicators-text-view-controls-26 | Fill green by default, yellow at warning, red at critical, alone as the signal. | leave | Dawid's rule: status always icon plus word plus colour; green-yellow-red alone fails red-green colour blindness. | status-label, colour |
| 2009-indicators-text-view-controls-27 | Set which end is critical: near the maximum (storage) or near the minimum (battery). | adopt | | progress |
| 2009-indicators-text-view-controls-28 | Tick marks only on continuous capacity indicators; label at least the first and last. | adopt | | progress, chart |
| 2009-indicators-text-view-controls-29 | Capacity bar 16 px high; tick labels in label font 3 px below the ticks. | adapt | Meter height from the progress token; tick labels in the caption style, --s1 below. | progress, text-styles |
| 2009-indicators-text-view-controls-30 | Rating indicator shows whole stars, most useful in lists and tables; may be editable. | adapt | Ratings show as a number with a unit in a table column; no star widgets. | data-table, writing |
| 2009-indicators-text-view-controls-31 | Stars are not stretched and have no space added between them. | leave | outside the desktop-only scope; the system draws no star ratings. | data-table |
| 2009-indicators-text-view-controls-32 | Relevance indicator for search results, most useful compared across a list. | adapt | Relevance as a short bar or numeral in a results column. | data-table |
| 2009-indicators-text-view-controls-33 | Text controls belong in the body; only the search field may go in a toolbar. | adopt | Search is the one input in the top bar. | top-bar, text-field |
| 2009-indicators-text-view-controls-34 | Static text has active and dimmed states. | adapt | Text uses the primary and secondary text colours; disabled text uses the disabled token. | text-styles, interaction |
| 2009-indicators-text-view-controls-35 | Static text should be selectable when useful: error messages, serial numbers, IP addresses. | adopt | Never block selection on data and error text. | writing, accessibility |
| 2009-indicators-text-view-controls-36 | Static text in system, small or mini system font to suit the layout. | adapt | The named text styles. | text-styles |
| 2009-indicators-text-view-controls-37 | A text field is active or disabled, supports keyboard focus and password entry. | adopt | | text-field |
| 2009-indicators-text-view-controls-38 | For a field with a list of choices use a combo box; do not assemble one from a field and a menu. | adopt | | select, text-field |
| 2009-indicators-text-view-controls-39 | Check input; alert on invalid characters (digits only). | adapt | Show an inline error under the field, not an alert. | form, text-field |
| 2009-indicators-text-view-controls-40 | Validate when the user leaves the field or presses Return, Enter or Tab. | adopt | | form |
| 2009-indicators-text-view-controls-41 | Field text in the system font for its size; a field can hold tokens. | adapt | Body text style inside fields. | text-field, text-styles |
| 2009-indicators-text-view-controls-42 | Give a text field an introductory label. | adopt | Every field has a visible label. | form, accessibility |
| 2009-indicators-text-view-controls-43 | Text field labels in title-style capitalization. | leave | superseded by the current HIG: reference/apple-foundations/writing.md; sentence case. | writing |
| 2009-indicators-text-view-controls-44 | Text field heights 22, 19, 15 px. | adapt | Field height from the density: 40 px comfortable, 32 px compact. | text-field, layout |
| 2009-indicators-text-view-controls-45 | Field length fits the average expected input. | adopt | | text-field, form |
| 2009-indicators-text-view-controls-46 | All text fields in a window share one length. | adapt | Fields in one form column share one width; short-input fields may be narrower in their own row. | form |
| 2009-indicators-text-view-controls-47 | Field states: normal, focused with insertion point, with selection. | adopt | Plus error and disabled. | text-field, interaction |
| 2009-indicators-text-view-controls-48 | Label colon to field 8, 6, 5 px; keep the gap consistent. | adapt | Label above the field with --s1 gap; no colon. | form, spacing |
| 2009-indicators-text-view-controls-49 | Leave space so each field clearly belongs to its label; generous space before the next label in a row. | adopt | | form, layout |
| 2009-indicators-text-view-controls-50 | Stacked fields at least 10, 8, 8 px apart. | adapt | Form field gap from the spacing scale (--s4). | form, spacing |
| 2009-indicators-text-view-controls-51 | Token field turns typed text into a token on comma or Return; completion after a set delay. | adopt | | text-field |
| 2009-indicators-text-view-controls-52 | Tokens are draggable and may offer a menu of details and actions. | adapt | Tokens have a remove control and an optional menu; no disclosure triangle. | text-field, menu |
| 2009-indicators-text-view-controls-53 | Token heights 16, 14, 11 px, inside the field. | adapt | Token height a step below the field height. | text-field |
| 2009-indicators-text-view-controls-54 | Search field with rounded ends. | leave | Dawid's rule: no pills or fully rounded shapes; search field uses the field's cut corner. | shape, text-field |
| 2009-indicators-text-view-controls-55 | Provide Command-Option-F to reach the search field when search matters. | adapt | A shortcut focuses search (the platform's Find key); shown in its tooltip. | accessibility, top-bar |
| 2009-indicators-text-view-controls-56 | Search starts as the user types, or on Return or Enter, as the app suits. | adopt | | text-field |
| 2009-indicators-text-view-controls-57 | Magnifying glass at the left; a clear or stop icon; a progress indicator for long searches. | adopt | | text-field, progress |
| 2009-indicators-text-view-controls-58 | Do not show recent searches in a search field menu, for privacy. | adopt | | text-field |
| 2009-indicators-text-view-controls-59 | Prefer a scope bar to a search field menu for choosing search scope. | adopt | Scope choice in a filter row. | data-table |
| 2009-indicators-text-view-controls-60 | A search field needs no introductory label; in a toolbar label it "Search". | adapt | Placeholder "Search" plus accessible name. | text-field, accessibility |
| 2009-indicators-text-view-controls-61 | Search field heights 22, 19 px. | adapt | Same height tokens as text fields. | text-field |
| 2009-indicators-text-view-controls-62 | Lists: click to select, Shift-click range, Command-click discontinuous, arrows move, typing selects. | adopt | | data-table, accessibility |
| 2009-indicators-text-view-controls-63 | Use a scrolling list for an arbitrarily large number of choices; not for a limited range. | adopt | | data-table, select |
| 2009-indicators-text-view-controls-64 | Truncate a long item with an ellipsis in the middle, keeping start and end. | adopt | For file names and IDs. | data-table, writing |
| 2009-indicators-text-view-controls-65 | White or blue-striped list backgrounds. | leave | superseded by the current HIG: reference/patterns/data-table.md; rows divided by 1 px rules, no stripes. | data-table, divider |
| 2009-indicators-text-view-controls-66 | Give a list an introductory label; items in the view font. | adapt | Section label above; rows in body text style. | text-styles |
| 2009-indicators-text-view-controls-67 | Show only whole lines; scroll one item at a time. | adapt | A list's height is a whole number of rows; native scroll speed. | data-table, layout |
| 2009-indicators-text-view-controls-68 | View controls belong in the window body. | adopt | | layout |
| 2009-indicators-text-view-controls-69 | Disclose extra information in a dialog with a minimal and an expanded state, or children in a hierarchical list. | adapt | Expandable sections open by clicking their header. | panel, data-table |
| 2009-indicators-text-view-controls-70 | Disclosure triangle, pointing right when closed and down when open. | leave | Dawid's rule: no chevrons for expand and collapse; the header row itself opens the item. | panel, icons |
| 2009-indicators-text-view-controls-71 | Content starts closed by default. | adopt | Advanced sections start closed. | panel |
| 2009-indicators-text-view-controls-72 | Label what is disclosed; the label may change ("Show advanced settings" / "Hide advanced settings"). | adopt | The header names the section; aria-expanded gives the state. | writing, accessibility |
| 2009-indicators-text-view-controls-73 | Triangle size 13 x 13 px. | leave | Dawid's rule: no chevrons for expand and collapse. | icons |
| 2009-indicators-text-view-controls-74 | A disclosure button expands a dialog to give more choices for one control. | adapt | A "More options" button under the control expands the dialog. | popover-dialog, form |
| 2009-indicators-text-view-controls-75 | Disclosure button: no label, points down closed and up open. | leave | Dawid's rule: no chevrons for expand and collapse; and an unlabelled control fails the label rule. | icons |
| 2009-indicators-text-view-controls-76 | Align a disclosure control with the control it affects, close enough to show the tie. | adopt | | form, layout |
| 2009-indicators-text-view-controls-77 | List view: records in a table; users resize and reorder attribute columns. | adopt | | data-table |
| 2009-indicators-text-view-controls-78 | Revealing children lengthens the list; columns keep their headings and order. | adopt | | data-table |
| 2009-indicators-text-view-controls-79 | Use a list view for items with attributes; without attributes use a plain list. | adopt | | data-table |
| 2009-indicators-text-view-controls-80 | Sort by the selected column heading; only one column shows as selected. | adopt | | data-table |
| 2009-indicators-text-view-controls-81 | Clicking the selected heading reverses the sort. | adopt | | data-table |
| 2009-indicators-text-view-controls-82 | Make only the columns that need it editable. | adopt | | data-table |
| 2009-indicators-text-view-controls-83 | Hierarchy controls in one column only. | adopt | The first column carries the indent. | data-table |
| 2009-indicators-text-view-controls-84 | Column headers are nouns or short noun phrases for an attribute. | adopt | | data-table, writing |
| 2009-indicators-text-view-controls-85 | Icons in rows only when integral to the item; describe attributes in a text column. | adopt | | data-table, icons |
| 2009-indicators-text-view-controls-86 | Column view: each column shows children of the selection to its left; a leaf can show details. | adapt | Use a list and detail split for hierarchies. | app-shell, layout |
| 2009-indicators-text-view-controls-87 | Use a column view for one sort order or a deep hierarchy users move through often. | adapt | Same as 86. | layout |
| 2009-indicators-text-view-controls-88 | Root at the left; focus moves right as users select. | adopt | | layout, accessibility |
| 2009-indicators-text-view-controls-89 | An item's has-children arrow is only an indicator; clicking anywhere on the row opens it. | adapt | Whole row clickable; a trailing count or arrow icon for has-children is allowed, not for expand. | interaction, nav-item |
| 2009-indicators-text-view-controls-90 | Column view columns have no headings; show the current position, such as the parent's name as title. | adopt | Page header shows the current place. | page-header |
| 2009-indicators-text-view-controls-91 | Split view: a splitter between each pair of views; users drag to resize. | adopt | Split layout item. | layout, app-shell |
| 2009-indicators-text-view-controls-92 | Splitter is 1 px; the pointer becomes a resize pointer over it. | adopt | A 1 px divider with col-resize or row-resize cursor. | divider, layout |
| 2009-indicators-text-view-controls-93 | 9 px thick splitter with a dimple. | leave | superseded by the current HIG: reference/patterns/app-shell.md; the 1 px divider only. | divider |
| 2009-indicators-text-view-controls-94 | One split view does not mix vertical and horizontal subviews; a window may have several. | adopt | Nest Splits for mixed directions. | layout |
| 2009-indicators-text-view-controls-95 | The whole splitter is a hot zone, 2 px each side of a 1 px splitter. | adapt | Hit zone at least 8 px wide around the 1 px line. | interaction, layout |
| 2009-indicators-text-view-controls-96 | Set minimum and maximum pane sizes, or give a button to reopen a pane hidden by dragging. | adopt | | app-shell, layout |
| 2009-indicators-text-view-controls-97 | Tab view: tabs centred across the top of the content area. | adapt | Tabs left-aligned at the top of their region. | tabs |
| 2009-indicators-text-view-controls-98 | Two to about six tabs. | adopt | | tabs |
| 2009-indicators-text-view-controls-99 | Each tab is attached to its pane; controls in a pane affect only that pane. | adopt | | tabs |
| 2009-indicators-text-view-controls-100 | Edge-to-edge tabs when they manage the whole body; inset when some controls affect the whole window. | adopt | Global controls sit outside the tab region. | tabs, layout |
| 2009-indicators-text-view-controls-101 | No multiple rows of tabs. | adopt | Overflow goes to a menu. | tabs |
| 2009-indicators-text-view-controls-102 | Too many tabs: a pop-up menu switching panes is acceptable but not recommended; or a segmented control. | adopt | | tabs, select |
| 2009-indicators-text-view-controls-103 | Tab labels are nouns or very short noun phrases, sometimes a verb. | adopt | | tabs, writing |
| 2009-indicators-text-view-controls-104 | Tab labels in title-style capitalization. | leave | superseded by the current HIG: reference/apple-foundations/writing.md; sentence case. | writing |
| 2009-indicators-text-view-controls-105 | Tab heights 20, 17, 15 px; labels centred with 12, 10, 8 px each side. | adapt | Tab height from density; --s3 padding each side. | tabs, spacing |
| 2009-indicators-text-view-controls-106 | Tab view 12 or 14 px below the toolbar; inset 20 px (16 acceptable) from window sides and bottom. | adapt | Page margins from the spacing page. | spacing, layout |
| 2009-indicators-text-view-controls-107 | Controls below a tab view: 12 px below it and 20 px above the window bottom. | adapt | --s3 gap and the page margin. | spacing |
| 2009-indicators-text-view-controls-108 | Edge-to-edge tabs: at least 20 px from content to edges; side margins equal. | adopt | --s5 inside padding, equal on both sides. | spacing, tabs |
| 2009-indicators-text-view-controls-109 | Tab view look (rounded bezel tabs). | leave | superseded by the current HIG: reference/components/tabs.md; underline tabs. | tabs |
| 2009-indicators-text-view-controls-110 | A pop-up atop a group box is centred along its top. | leave | superseded by the current HIG: reference/components/tabs.md; pane switching uses tabs or a segmented control. | tabs |
| 2009-indicators-text-view-controls-111 | Use grouping controls when a window has more than one logical collection. | adopt | | panel, layout |
| 2009-indicators-text-view-controls-112 | A separator is a thin line that splits controls into subgroups. | adopt | 1 px rule. | divider |
| 2009-indicators-text-view-controls-113 | Do not stretch a separator across the whole window; for unrelated categories use tabs. | adopt | | divider, tabs |
| 2009-indicators-text-view-controls-114 | A separator may have a label; the line sits at the base of the label text. | adapt | A section heading above a rule. | divider, text-styles |
| 2009-indicators-text-view-controls-115 | Separator labels in title-style capitalization. | leave | superseded by the current HIG: reference/apple-foundations/writing.md; sentence case. | writing |
| 2009-indicators-text-view-controls-116 | Separator label font matches the controls; 2 px from the separator's start. | adapt | Label in the section style, aligned to the rule's start. | text-styles |
| 2009-indicators-text-view-controls-117 | Separators at least 10 px from other controls; ends equally far from window edges; same-orientation separators the same length. | adapt | --s3 around rules; rules span their container. | divider, spacing |
| 2009-indicators-text-view-controls-118 | Group box gives a heavier split than a separator, also inside tab panes. | adapt | A surface (panel) with a border. | surface, panel |
| 2009-indicators-text-view-controls-119 | Avoid nesting group boxes; use separators or white space inside. | adopt | Never nest surfaces of the same kind. | surface, panel |
| 2009-indicators-text-view-controls-120 | Balance roughly equal numbers of controls across group boxes. | adopt | | panel, layout |
| 2009-indicators-text-view-controls-121 | Group box may be titled with text, a checkbox or a pop-up menu; a checkbox title enables the contents. | adapt | Titled with text; a switch in the panel header may enable its contents. | panel, switch |
| 2009-indicators-text-view-controls-122 | Group box titles in sentence-style capitalization, small system font by default. | adapt | Sentence case in the section text style. | writing, text-styles |
| 2009-indicators-text-view-controls-123 | At least 20 px from a group box edge to the window edge. | adapt | Page margin from the spacing page. | spacing |
