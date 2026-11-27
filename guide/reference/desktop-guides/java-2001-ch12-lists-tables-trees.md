---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Java Look and Feel Design Guidelines, second edition: Selectable Lists, Tables, and Tree Components"
document: java-2001
chapters:
  - "Selectable Lists, Tables, and Tree Components"
source: https://aresluna.org/ui-style-guides/Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html
pages: 3
read: in full
---

# Selectable Lists, Tables, and Tree Components (Java L&F 2001)

## What it covers
Chapter 12 describes three ways to present related data for comparison or selection: the selectable list (one column, selection feeds a later action), the table (rows and columns of cells) and the tree (an expandable outline). Sections in order: Selectable Lists (with associated tables and text fields), Tables (appearance, scrolling, column reordering and resizing, row sorting, selection models), Tree Components (lines, graphics, editing).

## Principles
- Give users as much selection flexibility as makes sense; enable ranges and multiple ranges where you can.
- Cell colour shows whether a cell is editable, selected and focused; the grey for non-editable cells is a recommended practice, not a default.
- A sort order shown to users must be removed from view if it stops being true.

## Rules and values
### 12: Selectable Lists, Tables, and Tree Components
- A selectable list is a one-column arrangement of items; selected items are designated for a later action, usually in an associated component such as a table or text field. Tables and trees organise related data for comparison. A table is a two-dimensional arrangement of data; a tree is an outline of hierarchical relationships. Figure 184: selectable list, table, tree.

### Selectable Lists
- One-column collections where selected items are designated for a later action; command buttons can act on the selection. A new selection deselects the previous one, as for most objects including text. (List boxes, also JList, make persistent choices.)
- Single item, single range or multiple ranges can be selected (see Selection Models for List Components).
- Provide as much selection flexibility as makes sense.

### Selectable Lists and Associated Tables
- Suited to picking a few items from a long list so details show in a table. Select an item in the list on the left (left-to-right locales) and press Add: the item leaves the list and appears, with detail, in the table on the right. The most recently moved item appears selected in the table (Figure 185).

### Selectable Lists and Associated Text Fields
- Typical in file choosers: selecting a file shows it in an editable text field (Figure 186). When focus moves to the text field, the item stays selected in the list but its highlight is removed (Figure 187).
- Note: double-clicking a selectable list item typically activates the dialog's default command; it must be programmed, the JFC does not do it.
- Apart from selection behaviour, selectable lists are the same as list boxes.
- Put a selectable list in a scroll pane when it has too many items to show at once.
- Always display a whole number of lines in scrolling lists.

### Tables
- A table organises information in rows and columns; each field is a "cell". By default a cell holds a text field; it can hold graphics or other components (checkbox, combo box). The cell with keyboard focus has an inner border in the primary 1 colour.
- Figure 188: employee records in a scroll pane; cell 377 is selected, focused and not editable; users can change an employee's project but not names or ID.
- Cell background depends on whether it is selected, whether it is editable, and the table's background colour. Table 10:

| Type of cell | Background colour |
|---|---|
| Unselected cell (editable) | The table's background, white by default |
| Unselected cell (noneditable) | Secondary 3, grey in the default scheme |
| Selected, editable, with keyboard focus | White; inner border in primary 1 shows focus |
| Selected, noneditable, with keyboard focus | Primary 3 (light blue in the default theme); inner border primary 1 |
| Any other selected cell | Primary 3 (light blue in the default theme) |

- Users can select a cell and edit its contents if its component supports editing (a text field: type, cut, copy, paste; see Editable Text Fields). Tab advances to the next cell and selects its contents. Keyboard: Table 27.
- The grey background of noneditable cells is not default JFC behaviour but a recommended practice; specify the colour explicitly.

### Table Appearance
- Options: show horizontal and vertical lines defining cells (Figure 188); set horizontal and vertical padding around cell content; set column widths.
- When resizing a table vertically, always display a whole number of rows.

### Table Scrolling
- Put the table in a scroll pane. A table has column headers only when it is in a scroll pane (see Scroll Panes).

### Column Reordering
- Users can rearrange columns by dragging a column header left or right; the whole column moves; releasing places it (Figure 189: Last Name dragged right; selected column here, an unselected one can also be dragged).

### Column Resizing
- Users drag a header border right to widen and left to narrow. Decide whether resizing changes the whole table width or adjusts other columns to keep the width. Table 11 (numbers are relative widths; the original shows the east resize pointer):

| Option | Behaviour |
|---|---|
| Resize next | Resizes the columns on either side of the border moved: one grows, the other shrinks |
| Resize subsequent (default) | Resizes the column whose border moved and all columns to its right |
| Resize last | Resizes the column whose border moved and the last (rightmost) column |
| Resize all | Resizes all other columns, distributing the remaining space proportionately |
| Resize off | Resizes the column whose border moved and makes the table wider or narrower; the only option that changes overall table width |

- Use Resize Next or Resize Off to avoid unexpected results.

### Row Sorting
- Users can sort rows by clicking column headers. Suited to email (sort by date, sender, subject). The header of the sorting column (From) is shown in bold (Figure 190).
- Put the header text of the column that determines sort order in bold; remove the indicator if something invalidates the order.
- If the application has a menu bar, also offer sorting as menu items (for example "Sort by Sender" in View), which makes sorting available from the keyboard.
- Row sorting is not part of the table component; the JFC has sample code (The Java Tutorial).

### Selection Models for Tables
- Decide which objects users can select: cells, rows or columns. The JFC offers 24 models, not all distinct. Nine recommended: no selection; single cell; single range of cells; single row; single range of rows; multiple ranges of rows; single column; single range of columns; multiple ranges of columns.

### No Selection
- Selection is off; clicking a cell selects nothing.

### SIngle Cell
- Click selects a cell; it gets keyboard focus (inner border); previous selection deselected. Figure 191: cell 377 selected and focused, not editable (primary 3 background).

### Range of Cells
- Select one cell or a rectangular range. Click sets the focus and the anchor; Shift-click on another cell extends; dragging also selects a range. Figure 192: click Sophia, Shift-click 1273 (Sophia is noneditable, blue).
- The selection always runs from the anchor cell to the Shift-clicked cell; Shift-clicking inside the selection shrinks it (Shift-click Stewart reduces it to four cells: Sophia, Amann, Samuel, Stewart).

### Single Row
- Click any cell to select its whole row; the clicked cell gets focus (inner border); previous selection deselected. Figure 193: cell 811 clicked, not editable.

### Single Range of Rows
- Select a row or a range. Click any cell: it gets focus and is the anchor. Shift-click on a new row extends; dragging also selects. Figure 194: click Krakatoa, Shift-click FireDog in Mary Dole's row (Amann cell editable, white).
- Selection runs from the anchor row to the Shift-clicked row; Shift-clicking inside the selection shrinks it (Shift-click Butler leaves the Krakatoa and Butler rows).

### Multiple Ranges of Rows
- Select a row, a range or several ranges ("discontinuous", "discontiguous", "disjoint"). Click a cell to select its row; Shift-click extends. Control-click a cell in a row starts another range: that cell gets focus and is the new anchor; the row toggles. If the row was not selected it becomes selected and a later Shift-click selects all rows from the anchor to the clicked row. If it was within a selection it is deselected and a later Shift-click deselects the rows from the anchor to the clicked row.
- Control-drag through a range also selects another range.
- Figure 195: first range Winter to Amann by Shift-click; second range Control-click Mary, Shift-click Roscoe; Mary cell has focus, noneditable.
- Suited to email message headers (select several to delete, move, forward; Figure 190).

### Single Column
- Click any cell to select its column; focus inner border; previous selection deselected. Figure 196: Krakatoa in the Project column, white (editable).

### Single Range of Columns
- Select a column or a range; click any cell (focus and anchor), Shift-click extends, dragging selects. Figure 197: click 1273, Shift-click Amann (1273 noneditable). The selection runs from the anchor column to the Shift-clicked column; Shift-click inside it shrinks it.

### Multiple Ranges of Columns
- Same toggling as for rows: Control-click starts a new range with focus and anchor; unselected column becomes selected and a Shift-click selects anchor to clicked column; a column in a selection is deselected and a Shift-click deselects anchor to clicked column. Control-drag selects or deselects another range.
- Figure 198: click Peter, Shift-click Amann, Control-click Krakatoa (focused, editable, white).
- Give users as much selection flexibility as makes sense; enable range or multiple-range selection if you can.

### Tree Components
- A tree shows hierarchical data as an indented outline users expand and collapse (file system folders and files, a help table of contents).
- It has nodes. The top-level node from which all branch is the root node. Nodes that can have subnodes are containers; all others are leaves. Default icons: folder for a container, file for a leaf. Each node has text.
- A turner sits next to each container: points right when collapsed, down when expanded. Figure 199: Projects, Fire station, First floor, Landscaping are expanded containers; other containers collapsed; Landscaping is a container without subnodes; Communications, Garage, Shop are leaves; graphics shown are the JFC defaults.
- Click a right-pointing turner to expand (it rotates down); click a down-pointing turner to collapse. Keyboard: Table 33.
- In most trees show the second level of the hierarchy as the highest level; do not show the root node (the outline is easier to use). rootVisible set to false hides the root.
- Show turners for all containers, including the highest level, as a reminder they can be expanded and collapsed. showsRootHandles set to true shows them for top-level containers.

### Lines in Tree Components
- Three options: no lines; lines separating top-level nodes (Figure 199); lines showing hierarchy (Figure 200).
- If the tree has three or more levels use lines to show the hierarchy.
- JTree.lineStyle: None, Horizontal (top-level lines), Angled (hierarchy lines).

### Graphics in Tree Components
- Own graphics can replace the container and leaf icons (clients and servers in a network; Figure 200 uses a custom music graphic for leaves); separate graphics for expanded and collapsed containers are possible.

### Editing in Tree Components
- Node text can be editable with the same commands as text fields (Editable Text Fields). Start editing by: click, pause, click, and wait 1200 milliseconds; triple-click; or F2 on a selected node. editable set to true enables editing of all nodes.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| jlf-12-01 | Three data components: selectable list, table, tree. | adopt | | data-table, nav-item |
| jlf-12-02 | Selectable list: selection is designated for a later action by a button; a new selection deselects the old one. | adopt | | data-table, select |
| jlf-12-03 | Offer single item, single range and multiple ranges, as much flexibility as makes sense. | adopt | | data-table, interaction |
| jlf-12-04 | List of long items with Add moves a chosen item into a detail table, selecting the last moved item. | adopt | | data-table, form |
| jlf-12-05 | File chooser list mirrors the selection in an editable text field; when focus moves to the field the list keeps the item selected but removes the highlight. | adapt | Selected row loses its strong fill and keeps a quieter inactive-selection tint when the list is not focused, as in macOS. | data-table, text-field |
| jlf-12-06 | Double-click in a list activates the dialog's default command. | adopt | | data-table, interaction |
| jlf-12-07 | Scrolling lists show a whole number of lines; selectable list in a scroll pane when long. | adopt | | data-table |
| jlf-12-08 | Table: rows and columns of cells; a cell can hold text, a graphic, a checkbox or a combo box; the focused cell has an inner border. | adopt | | data-table |
| jlf-12-09 | Cell background by state: unselected editable white; unselected noneditable grey; selected editable with focus white; selected noneditable and any other selected cell light blue; focus border in the primary colour. | adapt | Background tokens: surface for editable, a muted-surface token for read-only, a selection token for selected; focus drawn as a 2 px focus-ring token; selection is never conveyed by colour alone (add a leading check or bold). | data-table, colour |
| jlf-12-10 | Grey background for noneditable cells is a recommended practice that must be set explicitly. | adopt | | data-table |
| jlf-12-11 | Editing in a cell uses text-field commands; Tab advances to the next cell and selects its contents. | adopt | | data-table, text-field |
| jlf-12-12 | Table appearance options: horizontal and vertical grid lines, cell padding, column widths. | adapt | Horizontal row dividers only by default; padding from spacing tokens; vertical lines optional. | data-table, divider, spacing |
| jlf-12-13 | A resized table shows a whole number of rows. | adopt | | data-table |
| jlf-12-14 | Column headers appear only when the table is in a scroll pane (header stays while rows scroll). | adopt | Sticky header. | data-table |
| jlf-12-15 | Drag a column header to reorder columns; the whole column moves. | adopt | | data-table, interaction |
| jlf-12-16 | Drag a header border to resize a column. | adopt | | data-table, interaction |
| jlf-12-17 | Resize modes: next, subsequent (default), last, all, off; use Resize Next or Resize Off. | adopt | Resize Next as the guide's behaviour; Resize Off when the table scrolls horizontally. | data-table |
| jlf-12-18 | Click a header to sort rows. | adopt | | data-table |
| jlf-12-19 | Show the sort column by bold header text; remove the indicator when the order is invalidated. | adapt | A sort arrow in the header plus bold text (icon plus word, not colour); removed when the order no longer holds. | data-table, icons |
| jlf-12-20 | Also offer sorting as menu items (View: Sort by Sender) so it works from the keyboard. | adopt | | data-table, menu, accessibility |
| jlf-12-21 | Nine recommended table selection models: none, cell, cell range, row, row range, multiple row ranges, column, column range, multiple column ranges. | adapt | Rows are the default selection unit; cell and column selection only where the data asks for it. | data-table |
| jlf-12-22 | Click sets focus and anchor; Shift-click extends or shrinks a range from the anchor; dragging selects a range. | adopt | | data-table, interaction |
| jlf-12-23 | Control-click starts another range and toggles the row or column; subsequent Shift-click selects or deselects from the anchor; Control-drag selects another range. | adapt | Command-click on macOS, Ctrl-click elsewhere. | data-table, interaction |
| jlf-12-24 | Multiple row ranges suit email header lists (delete, move, forward several). | adopt | | data-table |
| jlf-12-25 | Tree: indented outline of nodes, root, containers and leaves, default folder and file icons, text on each node. | adopt | | nav-item, data-table |
| jlf-12-26 | A turner next to each container: right when collapsed, down when expanded; click it to expand or collapse. | leave | Dawid's rule: no chevrons for expand and collapse: clicking the row opens or closes the container; no turner, +/- box or disclosure triangle | - |
| jlf-12-27 | Show turners on all containers including the top level. | leave | Dawid's rule: no chevrons for expand and collapse: the container row itself is the control; open state shown by the folder icon and word state | - |
| jlf-12-28 | Start the tree at the second level and hide the root node. | adopt | | nav-item |
| jlf-12-29 | Lines: none, top-level separators, or hierarchy lines; use hierarchy lines when the tree has three or more levels. | adapt | Indentation by a spacing token and thin guide lines for three or more levels. | nav-item, divider |
| jlf-12-30 | Custom node icons, with separate icons for expanded and collapsed containers. | adopt | | nav-item, icons |
| jlf-12-31 | Edit a node's text by click-pause-click (1200 ms), triple-click, or F2 on a selected node, with text-field editing commands. | adapt | F2 or Return (macOS) to rename; click-pause-click keeps a 1200 ms delay token. | nav-item, interaction |
| jlf-12-32 | JList, JTable and JTree properties (rootVisible, showsRootHandles, JTree.lineStyle, editable). | leave | outside the desktop-only scope: Swing programming interface | - |
