---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# Data table: reference note

Guide page: `data-table` (patterns). A data table shows many items of one kind as rows, with one column per field, so they can be compared, sorted, selected and acted on: row checkboxes, a menu of row actions, bulk actions, sorting by column header and status labels in cells.

Material 3 has no data table page, so its side of this note rests on its lists pages. Apple's counterparts are lists and tables, outline views and column views, with context menus (row actions), searching (filtering), drag and drop (reordering and moving rows) and undo and redo (undoing bulk actions) for behaviour.

## Sources read

| Source | Page | URL |
|---|---|---|
| Apple | Lists and tables | https://developer.apple.com/design/human-interface-guidelines/lists-and-tables |
| Apple | Outline views | https://developer.apple.com/design/human-interface-guidelines/outline-views |
| Apple | Column views | https://developer.apple.com/design/human-interface-guidelines/column-views |
| Apple | Context menus | https://developer.apple.com/design/human-interface-guidelines/context-menus |
| Apple | Searching | https://developer.apple.com/design/human-interface-guidelines/searching |
| Apple | Drag and drop | https://developer.apple.com/design/human-interface-guidelines/drag-and-drop |
| Apple | Undo and redo | https://developer.apple.com/design/human-interface-guidelines/undo-and-redo |
| Apple | Charting data (only its "not every dataset needs a chart" line; see chart.md for the rest of this page) | https://developer.apple.com/design/human-interface-guidelines/charting-data |
| Material 3 | Lists: overview | https://m3.material.io/components/lists/overview |
| Material 3 | Lists: specs | https://m3.material.io/components/lists/specs |
| Material 3 | Lists: guidelines | https://m3.material.io/components/lists/guidelines |
| Material 3 | Lists: accessibility | https://m3.material.io/components/lists/accessibility |
| Material 3 | Data tables: not on the site | https://m3.material.io/components/data-tables/overview returns the site's generic landing page, not a component page |

## Apple

### Lists and tables (https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)

- What: data in one or more columns of rows. Can show groups or hierarchies; supports selecting, adding, deleting, reordering. Mail on macOS puts a table inside a split view. Productivity apps use a multicolumn table with each attribute in its own sortable column.
- Best practices:
  - **Prefer displaying text in a list or table.** The row format makes text easy to scan and read. Items that vary widely in size, or many images, belong in a collection instead.
  - **Let people edit a table when it makes sense.** People like to reorder even when they cannot add or remove. (iOS/iPadOS need an edit mode before selecting.)
  - **Provide appropriate feedback when people select a list item.** A table that navigates a hierarchy keeps the selected row highlighted to show the path; a table of options highlights briefly, then shows a mark (a checkmark) that the item is selected.
- Content:
  - **Keep item text succinct so row content is comfortable to read.** Less truncation and wrapping. Long items: list titles only and show content in a detail view.
  - **Consider ways to preserve readability of text that might otherwise get clipped or truncated.** When the table is narrow or resizable, an ellipsis in the middle keeps both start and end of the text.
  - **Use descriptive column headings in a multicolumn table.** Nouns or short noun phrases, title-style capitalisation, no ending punctuation. A single-column table without a heading needs a label or header for context.
- Style:
  - **Choose a table or list style that coordinates with your data and platform.** iOS grouped style (headers, footers, extra space); watchOS elliptical; macOS bordered style with alternating row backgrounds for large tables.
  - **Choose a row style that fits the information you need to display**, e.g. a small leading image and a brief label.
- macOS (in full):
  - **When it provides value, let people click a column heading to sort the table by that column.** Clicking the already sorted column re-sorts in the opposite direction.
  - **Let people resize columns.** Widths vary; resizing helps people concentrate or reveal clipped data.
  - **Consider using alternating row colours in a multicolumn table.** Helps track values across columns in a wide table.
  - **Use an outline view instead of a table view to present hierarchical data.** It looks like a table with disclosure triangles for nested levels.
- iOS, iPadOS, visionOS: info button only for more information, disclosure indicator (a chevron) to drill into a row; no alphabet index beside trailing controls (they collide).
- tvOS: focused rows grow and round their corners; check images beside them.
- watchOS: limit row count, show the most relevant items and a way to see more; keep detail views short for vertical paging.

### Outline views (https://developer.apple.com/design/human-interface-guidelines/outline-views)

- What: hierarchical data in a scrolling list of cells in columns and rows. One primary column holds the hierarchy (parents and children); other columns show attributes (size, date modified). Parents have disclosure triangles. Finder list view. Often on the leading side of a split view with related content on the other side. macOS only.
- **Use a table instead of an outline view to present data that is not hierarchical.**
- **Expose data hierarchy in the first column only.**
- **Use descriptive column headings to provide context.** Nouns, title-style capitals, no punctuation, no trailing colon. Always give headings in a multi-column view; a single-column view without one needs a label.
- **Consider letting people click column headings to sort.** Ascending or descending; secondary sorts may happen behind the scenes. Sorting the primary column sorts within each level. Clicking the sorted heading again reverses.
- **Let people resize columns** to reveal data wider than the column.
- **Make it easy for people to expand or collapse nested containers.** Clicking a triangle expands that folder only; Option-click expands all its subfolders.
- **Retain people's expansion choices** and show them again next time.
- **Consider using alternating row colours in multi-column outline views.**
- **Let people edit data if it makes sense.** Single click on a cell edits it; double click can do something else (open the file). Reordering, adding and removing rows can be offered.
- **Consider using a centred ellipsis to truncate cell text instead of clipping it.**
- **Consider offering a search field to help people find values quickly in a lengthy outline view**; windows built around one usually put it in the toolbar.

### Column views (https://developer.apple.com/design/human-interface-guidelines/column-views)

- What: a browser; one vertical column per level of a hierarchy; parents marked with a triangle; selecting a parent shows its children in the next column. macOS only.
- Use when the hierarchy is deep, people move back and forth between levels often, and the sorting of a table is not needed.
- **Show the root level in the first column.**
- **Consider showing information about the selected item when it has no nested items** (Finder: preview, dates, type, size).
- **Let people resize columns**, especially when names are too long for the default width.

### Context menus (https://developer.apple.com/design/human-interface-guidelines/context-menus)

- What: commands directly related to an item, without clutter. Hidden by default, so people may not know it is there. Opened on macOS by Control-click or secondary click.
- **Prioritise relevancy.** Not for advanced or rare items; the commands people most likely need here.
- **Aim for a small number of items.** Long menus are hard to scan and scroll.
- **Support context menus consistently throughout the app.** Otherwise people do not know where they work.
- **Always make context menu items available in the main interface too** (toolbar, menu bar).
- **If you need submenus, keep them to one level** and give them a title that predicts the contents.
- **Hide unavailable items, don't dim them.** (macOS exception: Cut, Copy, Paste may show as unavailable.)
- **Place the most frequently used items where people meet them first**, nearest the pointer; reverse the order if the menu opens above.
- **Show keyboard shortcuts in the main menus, not in context menus.**
- **Follow best practices for separators**; no more than about three groups.
- **(iOS, iPadOS, visionOS) Warn about items that destroy data**: put Delete or Remove at the end and mark them destructive (red text).
- Content: a context menu seldom has a title; each item has a short label saying what it does. **Include a title only if it clarifies the effect**, e.g. the count of selected messages the command will affect. **Represent item actions with familiar icons**, the same everywhere.
- iOS/iPadOS: context menu or edit menu, not both; iPadOS context menu can create objects; previews of content, animated, clipping path matches the preview.
- macOS: also called a contextual menu (no further rules).
- visionOS: context menu instead of a panel for frequent functions; keep its height under the window's.

### Searching (https://developer.apple.com/design/human-interface-guidelines/searching)

- People expect a search field; personalise with recent searches, suggestions, completions, corrections. People like to scope or filter results by attributes (date, size, type) with scope bars and tokens.
- **If search is important, give it a primary position** (toolbar).
- **Aim to make the app's content searchable through a single location.** Distinct sections may also offer a local search that filters the current view.
- **Clearly display the current scope of a search**: descriptive placeholder, scope bar or title.
- **Provide suggestions to make searching easier**: recent searches before typing, predictions while typing.
- **Take privacy into consideration before displaying search history**, and give a way to clear it.
- Systemwide search (Spotlight indexing and metadata, file importer, Spotlight from inside the app, system open and save views, Quick Look generator): system-level, not a table rule.

### Drag and drop (https://developer.apple.com/design/human-interface-guidelines/drag-and-drop)

- What: move or copy a selection from a source to a destination. Same container moves, different container copies, between apps always copies. On a Mac: pointer, Full Keyboard Access, VoiceOver, touch display.
- Best practices:
  - **Support drag and drop throughout the app as much as possible**; people try it everywhere.
  - **Offer alternative ways to do drag-and-drop actions**, e.g. menu commands to copy and move.
  - **Decide when a drag results in a move or a copy**; prefer the default least likely to frustrate or lose data.
  - **Support multi-item drag when it makes sense.**
  - **Prefer letting people undo a drag-and-drop operation**; ask for confirmation before one that cannot be undone; or give a way to reverse it.
  - **Consider offering several versions of dragged content, richest first** (e.g. a chart object, then an image of it).
  - **Consider spring loading**: dragging over a button or segment activates it.
- Feedback:
  - **Show a drag image once the pointer has moved about 3 points**, translucent, kept until the drop.
  - **Modify the drag image if it helps predict the result**; flocking groups several items; avoid constant radical changes.
  - **Show whether a destination accepts the content**: insertion point or highlight only when it can, nothing or a "not allowed" image when it cannot; only while over it; one destination at a time.
  - **On an invalid drop or a failed drop, give visual feedback**: item returns to its source, or scales up and fades.
- Accepting drops:
  - **Scroll the destination when needed** while dragging inside a long scrolling container; stop when the drag leaves.
  - **Pick the richest version you can accept.**
  - **Extract only the relevant part of dropped content.**
  - **Check for the Option key at drop time**: Option forces a copy in the same container.
  - **Show progress when dropped content needs time to transfer**; in lists and tables, a placeholder at the drop location.
  - **Show that a task began when a drop starts one**, and its progress.
  - **Apply appropriate styling to dropped text.**
  - **After a drop, keep the content selected in the destination**; deselect in the source as needed.
- macOS (in full): **let people drag content into the Finder** in a format the app can reopen (a clipping for text); **let people drag from an inactive window without activating it** (background selection); **drag an unselected item from an inactive window without changing its selection**; **consider a badge with the count during multi-item drags**, updated when only some can be accepted (Apple's badge is a small filled oval); **change the pointer to show the result** (copy, drag link, disappearing item, not allowed); **let people select and drag in one motion**.
- iOS/iPadOS: several simultaneous drags with flocking. visionOS: dropping into empty space opens the app.

### Undo and redo (https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)

- People try undo repeatedly until something changes, and may not remember what it targets; help them predict and see the result.
- **Help people predict the result**: label the menu item with the action, e.g. "Undo Typing".
- **Show the result of an undo or redo**, e.g. scroll to the restored content when it is off screen.
- **Let people undo multiple times**, back to opening or saving.
- **Consider letting people revert several changes at once** (a batch of related actions, or all since saving).
- **Provide undo and redo buttons only when necessary**; standard symbols, in a toolbar.
- macOS (in full): **put Undo and Redo at the top of the Edit menu and support Command-Z and Shift-Command-Z.**
- iOS/iPadOS: do not redefine undo gestures; alert titles "Undo " plus a word or two.

### Charting data (https://developer.apple.com/design/human-interface-guidelines/charting-data)

- Only this bears on the table: when data only needs to be provided, not explained or analysed, offer it as a list or table people can scroll, search and sort instead of a chart. See chart.md for the rest of this page.

## Material 3

No data table page exists; everything below is from lists. Page layout: overview (bulleted summary, hero figure, resources, what changed); specs (variants, configurations with numbered figures, tokens, numbered anatomy, colour roles, states figures, measurements, a baseline spec table); guidelines (usage, anatomy, adaptive design, behaviour, with do / don't / caution figures); accessibility (use cases, colour, interaction, focus, a keyboard table, labelling tables per platform).

### Lists: overview (https://m3.material.io/components/lists/overview)

- Use lists to help people find a specific item and act on it; order items logically (alphabetical, numerical); keep items short and easy to scan; show icons, text and actions in a consistent format; standard or segmented style.
- Height is set by the tallest element: 56, 72 or 88 dp. Elements are middle-aligned; at 88 dp or more, or three or more lines, top-aligned.
- Expressive update: segmented style, highlighted selection, slots.

### Lists: specs (https://m3.material.io/components/lists/specs)

- Variants: expressive (segmented, round corners, recommended) and baseline (square corners, standard colours).
- Styles standard and segmented are visual only.
- Selection modes, one at a time: single-action (whole item one target), multi-action (primary plus secondary actions), single-select, multi-select. Interactions: expand; swipe (Android Views only).
- Anatomy (container and label text required): 1 container, 2 overline, 3 label text, 4 trailing text, 5 supporting text, 6 trailing icon, 7 divider, 8 leading avatar, 9 leading icon, 10 leading media.
- Slots: leading, content, trailing; leading and trailing narrower than content; content in the middle and widest. Leading: avatar, icon, image, thumbnail, checkbox, radio, switch, badge. Content: label, supporting text, badge, icon, inline label; avoid long lines. Trailing: icon, icon button, trailing text, selection control. Slot accessibility: follow list structure and interaction, standard padding, targets at least 48x48 dp, no interactive elements that make the item hard to navigate. Caution: reserve slots for uses that keep the list accessible.
- Do: one selection interaction per item. Don't: several (a check in the leading slot and a bookmark in the trailing slot).
- Colour roles (expressive): 1 surface, 2 on surface variant, 3 on surface, 4–6 on surface variant, 7 outline variant, 8 primary container, 9 on primary container, 10 on surface variant. Baseline: surface, on surface, on surface variant x3, outline variant, primary container, on primary container, on surface variant.
- States, default and selected: enabled, disabled, hovered, focused, pressed, dragged.
- Measurements: icon button height fills the item height. Shape morphing: unselected 4 dp inner / 16 dp outer radius, selected 16 dp all round.
- Baseline layout table: label centred, top at 88 dp+; label left padding 16; leading element centred (top at 88+), left padding 16; leading icon top-aligned, top padding 8 (12 at 88+); trailing element centred (top at 88+), left padding 16, right padding 24; 0 padding above and below divider; targets 48; divider full width 100% or inset 16 left / 24 right. One-, two- and three-line layouts.
- Configurations: leading avatar, image, video, icon, text only, each with or without a trailing checkbox; leading checkbox or radio with trailing text; trailing switch.

### Lists: guidelines (https://m3.material.io/components/lists/guidelines)

- Usage: vertical groups optimised for reading; items may carry several actions (selection, icon buttons, overflow menus). Clear visual hierarchy makes lists easy to scan. Use for communicating or selecting discrete items.
- Place supporting visuals and primary text in the same position in every item; don't vary element positions. Figure: visuals aligned, primary text aligned.
- Label only, or label with supporting text; both may wrap or truncate.
- Anatomy: 1 container, 2 label, 3 supporting text, 4 trailing text, 5 trailing icon, 6 trailing selection control, 7 leading avatar container, 8 leading avatar text, 9 leading icon, 10 leading media. Item size from its tallest element. Image items may tint the container from the image.
- Keep label text brief; supporting text one to three lines, truncated by screen size.
- Leading icon is a cue related to the label; trailing icon shows status or an action (Show more).
- Do: visuals at the leading edge. Caution: visuals in the centre of a row make it hard to scan.
- Avatars circular for people; square images for other content.
- Primary action takes more space; align content by importance (more distinguishing first).
- Trailing text for meta-information: price, count, date.
- Selection controls at the leading or trailing end: checkboxes for multiple, switches for on/off, radios for one.
- Gaps for contained lists; dividers only for uncontained or complex lists needing stronger separation (Do: segmented gaps; Caution: limit dividers).
- Adaptive: avoid long lines; adjust margins (Do); multi-column (Do); 40–60 characters ideal, up to 120 on large screens with more line height; Don't scale components without adjusting text length. Compact: edge to edge, item opens a detail page; expanded: list and detail side by side (list-detail view); swap to cards or carousels; reveal more content when wider; less at compact.
- Behaviour: selected state covers the whole item and its control. Single-select: radios, no multi-actions, no nested actions, no checkboxes. Multi-select: checkboxes or switches, no nested actions, no radios. Single-action: whole item one action, no persistent selected state. Multi-action: primary action fills leading and content; supplementary actions (bookmark, menu) trailing. Non-interactive: for scanning only.
- Expand and collapse: folder-like, container transform. Swipe (Android): primary action last, full swipe triggers it; give an alternative such as a more icon.

### Lists: accessibility (https://m3.material.io/components/lists/accessibility)

- People can navigate to and select an item with assistive technology.
- Indicate selection with more than colour: checkbox or radio, leading or trailing icon, or a non-colour style such as underline. Figure: two cues, a leading check and a fill.
- Hover state shows an item is interactive; selected shows fill plus checked box.
- Keyboard: Tab to the list focuses the first item, or the selected item if there is one; arrows move within; Space or Enter acts. Multi-action: Tab focuses the first action; Down/Right to the next action or first action of the next item; Up/Left to the previous, from an item's first action to the last action of the previous item. Table: Tab moves to the first item, last item or out; arrows wrap at the ends; Space or Enter selects an unselected item.
- Swipe needs alternatives (tap, double tap, long press).
- Labels: an item's accessibility label is its label text plus supporting text. Web: container label describes the selection type, role list box, items role option, state selected or not. Non-selectable list: label read with no role. Android specifics per platform.

## Where they agree

- Text-first rows that are short and easy to scan; truncate rather than overgrow.
- Selection must be shown by more than a fill: a checkmark or checkbox (Apple's option tables, Material's two-cue rule).
- Items laid out the same way in every row; columns or slots aligned.
- Row actions sit at the trailing end or in a menu; secondary actions stay out of the primary area.
- Lists and details side by side on a wide window (Apple's split view, Material's list-detail).
- Keyboard reach for every row and action.

## Where they differ

- Columns and sorting: Apple has multicolumn tables with clickable headings that sort and re-sort in reverse, resizable columns, alternating rows; Material lists have no columns or sorting. This system follows Apple.
- Separation: Apple's macOS style uses alternating row backgrounds; Material uses gaps for contained lists and dividers only when needed. This system follows Apple as a choice, with 1 px rules between rows as the default.
- Heights: Material sets 56, 72, 88 dp by content; Apple gives no number. This system takes its row heights from layout density (40 and 32 px).
- Corners: Material expressive items round and morph on selection; Apple says nothing. Neither is taken: cut corners, nothing morphs.
- Keyboard: Material spells out Tab, arrow and Space or Enter keys, with wrap at the ends; Apple's table pages give no keys. No conflict, so Material's keys are adopted.
- Expand and collapse: Apple uses disclosure triangles; Material expands the item when it is pressed. This system follows Material's form here because Dawid's rule bans the triangle.

## Source rules, word for word

Every rule on the source pages this note carries, in the source's own words: each Apple paragraph that opens with a bold rule, and each Material do, don't and caution caption. After each, the rows of the "For this system" table that decide it. `check.py --live` reads the pages again and fails a rule that is missing here or has no row.

### Lists and tables (https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)

Best practices:

- **Prefer displaying text in a list or table.** → 01
- **Let people edit a table when it makes sense.** → 04,22
- **Provide appropriate feedback when people select a list item.** → 05,06

Content:

- **Keep item text succinct so row content is comfortable to read.** → 07
- **Consider ways to preserve readability of text that might otherwise get clipped or truncated.** → 08
- **Use descriptive column headings in a multicolumn table.** → 09,10

Style:

- **Choose a table or list style that coordinates with your data and platform.** → 11
- **Choose a row style that fits the information you need to display.** → 12

Platform considerations > iOS, iPadOS, visionOS:

- **Use an info button only to reveal more information about a row’s content.** → 90
- **Avoid adding an index to a table that displays controls — like disclosure indicators — in the trailing ends of its rows.** → 90

Platform considerations > macOS:

- **When it provides value, let people click a column heading to sort a table view based on that column** → 13
- **Let people resize columns.** → 16
- **Consider using alternating row colors in a multicolumn table.** → 11
- **Use an outline view instead of a table view to present hierarchical data.** → 17

Platform considerations > tvOS:

- **Confirm that images near a table still look good as each row highlights and slightly increases in size when it becomes focused.** → 90

Platform considerations > watchOS:

- **When possible, limit the number of rows.** → 90
- **Constrain the length of detail views if you want to support vertical page-based navigation.** → 90

### Outline views (https://developer.apple.com/design/human-interface-guidelines/outline-views)

Best practices:

- **Use a table instead of an outline view to present data that’s not hierarchical.** → 17
- **Expose data hierarchy in the first column only.** → 18
- **Use descriptive column headings to provide context.** → 09,10
- **Consider letting people click column headings to sort an outline view.** → 13
- **Let people resize columns.** → 16
- **Make it easy for people to expand or collapse nested containers.** → 20
- **Retain people’s expansion choices.** → 21
- **Consider using alternating row colors in multi-column outline views.** → 11
- **Let people edit data if it makes sense in your app.** → 22
- **Consider using a centered ellipsis to truncate cell text instead of clipping it.** → 08
- **Consider offering a search field to help people find values quickly in a lengthy outline view.** → 23

### Column views (https://developer.apple.com/design/human-interface-guidelines/column-views)

Best practices:

- **Show the root level of your data hierarchy in the first column.** → 24
- **Consider showing information about the selected item when there are no nested items to display.** → 25
- **Let people resize columns.** → 25

### Context menus (https://developer.apple.com/design/human-interface-guidelines/context-menus)

Best practices:

- **Prioritize relevancy when choosing items to include in a context menu.** → 26
- **Aim for a small number of menu items.** → 27
- **Support context menus consistently throughout your app.** → 28
- **Always make context menu items available in the main interface, too.** → 29
- **If you need to use submenus to manage a menu’s complexity, keep them to one level.** → 30
- **Hide unavailable menu items, don’t dim them.** → 31
- **Aim to place the most frequently used menu items where people are likely to encounter them first.** → 32
- **Show keyboard shortcuts in your app’s main menus, not in context menus.** → 33
- **Follow best practices for using separators.** → 27
- **In iOS, iPadOS, and visionOS, warn people about context menu items that can destroy data.** → 93

Content:

- **Include a title in a context menu only if doing so clarifies the menu’s effect.** → 35
- **Represent menu item actions with familiar icons.** → 36

Platform considerations > iOS, iPadOS:

- **Provide either a context menu or an edit menu for an item, but not both.** → 91
- **In iPadOS, consider using a context menu to let people create a new object in your app.** → 91
- **Prefer a graphical preview that clarifies the target of a context menu’s commands.** → 91
- **Ensure that your preview looks good as it animates.** → 91

Platform considerations > visionOS:

- **Consider using a context menu instead of a panel or inspector window to present frequently used functionality.** → 91
- **In general, avoid letting a context menu’s height exceed the height of the window.** → 91

### Drag and drop (https://developer.apple.com/design/human-interface-guidelines/drag-and-drop)

Best practices:

- **As much as possible, support drag and drop throughout your app.** → 43
- **Offer alternative ways to accomplish drag-and-drop actions.** → 44
- **Determine when dragging and dropping content within your app results in a move or a copy.** → 45
- **Support multi-item drag and drop when it makes sense.** → 46
- **Prefer letting people undo a drag-and-drop operation.** → 47
- **Consider offering multiple versions of dragged content, ordered from highest to lowest fidelity.** → 48
- **Consider supporting spring loading.** → 49

Providing feedback:

- **Display a drag image as soon as people drag a selection about three points.** → 50
- **If it adds clarity, modify the drag image to help people predict the result of a drag-and-drop operation.** → 51
- **Show people whether a destination can accept dragged content.** → 52
- **When people drop an item on an invalid destination, or when dropping fails, provide visual feedback.** → 53

Accepting drops:

- **Scroll the contents of a destination when necessary.** → 54
- **When there’s a choice, pick the richest version of dropped content your app can accept.** → 48
- **Extract only the relevant portion of dropped content if necessary.** → 94
- **When a physical keyboard is attached, check for the Option key at drop time.** → 57
- **Provide feedback when dropped content needs time to transfer.** → 55
- **Provide feedback when dropped content initiates a task or action.** → 55
- **Apply appropriate styling to dropped text.** → 95
- **After a drop, maintain the content’s selection state in the destination, updating it in the source as needed.** → 56

Platform considerations > iOS, iPadOS:

- **Let people perform multiple simultaneous drag activities.** → 92

Platform considerations > macOS:

- **Consider letting people drag content from your app into the Finder.** → 60
- **Let people drag selected content from an inactive window without first making the window active.** → 59
- **When possible, let people drag individual items from an inactive window without affecting an existing background selection.** → 59
- **Consider displaying a badge during multi-item drag operations.** → 46
- **Consider changing the pointer appearance to indicate what will happen when people drop content.** → 58
- **As much as possible, let people select and drag content with a single motion.** → 59

Platform considerations > visionOS:

- **When possible, launch your app to handle content that people drop into empty space.** → 92

### Lists: guidelines (https://m3.material.io/components/lists/guidelines)

- Do: Place supporting visuals, like thumbnails, at the leading edge of a row to improve scannability → 75
- Caution: Avoid placing visuals in the center of a row because it makes the list difficult to scan → 75
- Do: Use **segmented gaps** and filled list items to define a list group → 78
- Caution: Limit the use of **dividers** to uncontained lists → 78
- Do: Adjust margins to create a more comfortable line length for reading → 82
- Do: A multi-column layout can help break up content when needed → 82
- Don't: Don’t scale components without adjusting other affected areas of the screen, such as text length. This can result in line lengths that make reading difficult. → 82

### Lists: specs (https://m3.material.io/components/lists/specs)

- Caution: Reserve the use of slots for use cases that maintain the list’s accessibility and functionality → 96
- Do: Use only one selection interaction per list item → 69
- Don't: Don't use multiple selection interactions in one item → 69

## Page sections

Source page format: Material's lists pages are split into tabs: overview (summary bullets and a hero figure), specs (variants, configurations, a numbered anatomy figure, colour roles, state figures, a measurement table), guidelines (usage, anatomy, adaptive design and behaviour, with do, don't and caution figures) and accessibility (colour, focus, a keyboard table, labelling tables). Apple's pages run abstract, best practices, content, style and platform considerations, with macOS carrying sorting, column resizing and alternating rows. The guide page copies Material's order of sections and numbered anatomy, and takes its rules from Apple's best practices and macOS sections.

| Guide section | Rows |
|---|---|
| Usage | 01-03, 24 |
| Anatomy | 10, 12, 13, 15, 26, 69, 76, 77 |
| Variants | 11, 17-19, 24, 25, 65, 70 |
| States | 05, 71, 79, 80 |
| Behaviour | 04, 13-16, 21-23, 37-64, 72, 73, 94, 95 |
| Best practices | 01, 06-12, 26-36, 74-78, 82, 83, 93, 96 |
| Do and don't | 06, 08, 13, 15, 34, 46, 69, 75 |
| Specs | 65-68, 78 |
| Accessibility | 06, 85-89 |
| Left out | 20, 81, 84, 90-92 |

### Anatomy

1. **Header row**: column names, nouns with no ending punctuation, over a strong line. Source: Apple's descriptive column headings (lists and tables, outline views).
2. **Sorted column**: full text colour and the sort mark showing direction. Source: Apple's macOS click-to-sort rule.
3. **Row checkbox**: the one selection control per row, at the row start. Source: Material's leading checkbox configuration and anatomy part 6 (selection control) of the guidelines figure.
4. **Row**: one item; the selected row takes the accent subtle fill as well as the checked box. Source: Material's container (part 1) and its two-cue selection figure.
5. **Number column**: right aligned, tabular figures; meta-information such as count, cost, date. Source: Material's trailing text (part 4).
6. **Row actions**: a quiet icon button that opens the row's menu, also opened by right-click. Source: Apple's context menus; Material's trailing icon (part 5) and multi-action list.
7. **Status cell**: a status label (icon, word, colour) in a cell. Source: Material's trailing icon used for status. Not drawn yet.
8. **Table bar**: the filter field and, while rows are selected, the count and bulk actions. Source: Apple's search field in the toolbar (outline views, searching). Not drawn yet.

### Do and don't

1. **Do:** a selected row with a checked checkbox and the accent subtle fill. **Don't:** a selected row shown by the fill alone. Source: Material's "use two visual cues" figure; rows 06, 71.
2. **Do:** one checkbox at the row start. **Don't:** a row with a checkbox at the start and a second toggle (a bookmark) at the end. Source: Material's do/don't on one selection interaction per item; row 69.
3. **Do:** a long path truncated in the middle, "temet-work/…/pages_patterns.py". **Don't:** the same path clipped at the end so every row reads "temet-work/design/gu…". Source: Apple's centred ellipsis rule; row 08.
4. **Do:** the sorted column's header in full text colour with the sort mark. **Don't:** a sorted table with no mark in any header. Source: Apple's click-to-sort rule; rows 13, 15.
5. **Do:** icons in the first column, aligned down the table. **Don't:** an icon placed in the middle of the row, between name and cost. Source: Material's caution on visuals in the centre of a row; row 75.
6. **Do:** a row menu with Delete session last, set apart by a rule, in danger text with its icon. **Don't:** Delete session first in the menu among ordinary commands. Source: Apple's destructive items at the end; row 34.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| data-table-01 | Use a table to show many text items of one kind; use a card grid when items vary widely in size or are mostly images | adopt | Usage section; cards for things opened by name | data-table |
| data-table-02 | Put each attribute of the items in its own column | adopt | One column per field | data-table |
| data-table-03 | Offer a table rather than a chart when data only needs to be looked up, scanned, searched and sorted | adopt | Usage "don't use" links to chart | data-table |
| data-table-04 | Let people reorder rows when it makes sense, even if they cannot add or remove | adopt | Behaviour: drag a row, or Move up and Move down in its menu | data-table |
| data-table-05 | A table used to navigate keeps the opened row highlighted | adopt | Selected row keeps accent subtle fill; states from interaction | interaction |
| data-table-06 | Show selection with a checkmark or checkbox as well as a fill, never colour alone | adopt | Row checkbox checked plus accent subtle fill | accessibility |
| data-table-07 | Keep cell text short; put long content in a detail view | adopt | Long text opens in the side pane | data-table |
| data-table-08 | Truncate long names with an ellipsis, in the middle where start and end both identify the item | adopt | Paths and ids truncate in the middle; full text in a tooltip | data-table |
| data-table-09 | Column headings are nouns or short noun phrases with no ending punctuation or colon | adapt | Sentence case, not title case | writing |
| data-table-10 | Always give a multicolumn table headings; a single-column table without one needs a label | adopt | Header row; table title above when there is one column | data-table |
| data-table-11 | Choose the table style for the data: plain rows with rules; alternating row fill for very wide tables | adapt | 1 px rules between rows by default; a wide table may use the sunken fill on alternate rows | divider |
| data-table-12 | Pick one row layout and use it in every row: same columns, same positions | adopt | Columns fixed per table | data-table |
| data-table-13 | Click a column heading to sort by it; click again to reverse | adopt | Header button; first click high to low, next low to high | data-table |
| data-table-14 | Sort only where it gives value; one column sorted at a time, opening on the most used | adopt | Behaviour: sorting | data-table |
| data-table-15 | Show which column is sorted and in which direction | adopt | Full text colour and the sort mark in the header | data-table |
| data-table-16 | Let people resize columns | adopt | Drag the header's right edge; double-click fits content | data-table |
| data-table-17 | Use an outline (tree) table for hierarchical data, a plain table otherwise | adapt | Nested rows indent under a parent; clicking the parent row's name opens it, no triangle | data-table |
| data-table-18 | Show hierarchy in the first column only | adopt | Indent only in the name column | data-table |
| data-table-19 | Sorting a tree table sorts within each level | adopt | Children keep their parent | data-table |
| data-table-20 | Expand and collapse a parent with a disclosure triangle; Option-click expands all below | leave | Dawid's rule: no chevrons for expand and collapse; clicking the parent opens it, Alt-click opens all below | data-table |
| data-table-21 | Remember which parents people expanded and show them that way next time | adopt | Expansion kept per table | data-table |
| data-table-22 | Editable cells: single click edits, double click opens the item | adapt | Rename from the row menu or F2; double click opens the item | data-table |
| data-table-23 | Offer a search field that filters a long table, in the bar above it | adopt | Filter field in the table's bar; it filters the rows in view | data-table |
| data-table-24 | Use a column view (one column per level) for deep hierarchies people move through often without sorting | adopt | Mentioned as the alternative in Usage; root level in the first column | data-table |
| data-table-25 | In a column view, show details of a selected item that has no children; let columns be resized | adopt | Side pane shows the item's details | data-table |
| data-table-26 | Put each row's actions in a menu opened from the row, holding only the commands relevant to that item | adopt | Quiet icon button at the row end opens a menu; right-click opens the same menu | data-table |
| data-table-27 | Keep a row menu short: few items, at most about three groups with separators | adopt | Menu groups split by a 1 px rule | menu |
| data-table-28 | Offer row menus on every table, consistently | adopt | Every table with row actions has the same menu button and right-click | data-table |
| data-table-29 | Every row-menu command also exists in the main interface | adopt | Bulk bar and top bar carry the same actions | data-table |
| data-table-30 | Keep submenus to one level, with a title that predicts the contents | adopt | Row menu has no more than one submenu level | menu |
| data-table-31 | Hide unavailable commands in a row menu instead of dimming them | adopt | Row menus list only what applies to that row | menu |
| data-table-32 | Put the most used commands first, nearest the pointer | adopt | Open, then the common actions, destructive last | menu |
| data-table-33 | Show keyboard shortcuts in main menus, not row menus | adopt | Row menu items carry no shortcut text | menu |
| data-table-34 | Put destructive commands last and mark them | adopt | Last group, danger text with the delete icon | menu |
| data-table-35 | Give a row menu a title only when it clarifies the effect, such as the count of rows affected | adopt | Bulk menu titled "2 sessions selected" | data-table |
| data-table-36 | Use the same familiar icons for the same actions everywhere | adopt | Icons from the set | icons |
| data-table-37 | Give the search or filter a primary place when it matters | adopt | Filter field first in the table's bar | data-table |
| data-table-38 | Keep one place to search the whole app; a table may add a local filter | adopt | Top bar search; table filter for its rows | data-table |
| data-table-39 | Show what the filter is searching | adopt | Placeholder "Filter sessions"; active filters shown as removable tokens | data-table |
| data-table-40 | Let people narrow by attributes (date, size, type) | adopt | Filter menus per column field | data-table |
| data-table-41 | Suggest recent filters and completions | adopt | Recent filters listed when the field opens | data-table |
| data-table-42 | Let people clear search history and consider privacy before showing it | adopt | "Clear recent filters" in the list | data-table |
| data-table-43 | Support drag and drop of rows where people expect it | adopt | Rows drag to reorder or onto a target | data-table |
| data-table-44 | Give a menu or keyboard alternative for every drag | adopt | Move up, Move down, Move to in the row menu | data-table |
| data-table-45 | Same table moves, another container copies; choose the default least likely to lose data | adopt | Behaviour: drag | data-table |
| data-table-46 | Allow dragging several selected rows at once, with a count shown | adapt | Drag image shows a count tag with cut corners, not an oval badge | data-table |
| data-table-47 | Let people undo a drop; confirm a drop that cannot be undone | adopt | Undo in the toast after a move | data-table |
| data-table-48 | Offer the richest version of dragged content first | adopt | Rows drag as data, then as text | data-table |
| data-table-49 | Activate a target when content is held over it (spring loading) | adopt | Holding rows over a nav item opens it | data-table |
| data-table-50 | Show a translucent drag image after about 3 px of movement, until the drop | adopt | Drag image at level 3 | elevation |
| data-table-51 | Change the drag image only when it helps predict the result, never constantly | adopt | Count updates only | data-table |
| data-table-52 | Show where a drop will land and whether it is allowed, only while over the target, one target at a time | adopt | Insertion line in the accent between rows; not-allowed pointer elsewhere | data-table |
| data-table-53 | On a failed drop, return the item to its source visibly | adopt | Drag image moves back; durations from motion | motion |
| data-table-54 | Scroll the table while dragging near its edge, stop once the drag leaves | adopt | Auto-scroll at top and bottom edges | data-table |
| data-table-55 | Show progress and a placeholder row while dropped content transfers, and when a drop starts a task | adopt | Placeholder row with progress | motion |
| data-table-56 | Keep dropped rows selected in the destination; deselect in the source | adopt | Behaviour: drag | data-table |
| data-table-57 | Option (Alt) held at drop time turns a move into a copy | adopt | Alt held copies | data-table |
| data-table-58 | Change the pointer to show copy, link or not allowed | adopt | Copy and not-allowed cursors | data-table |
| data-table-59 | Select and drag a row in one motion; drag from an inactive window without activating it or losing its selection | adopt | Pressing an unselected row and dragging drags that row | data-table |
| data-table-60 | Let people drag rows out of the app in a format it can open again | adopt | Rows drop as a CSV file | data-table |
| data-table-61 | Make bulk actions undoable and say what Undo will reverse | adopt | Toast "Stopped 2 sessions" with "Undo stop" | data-table |
| data-table-62 | Show the result of an undo, scrolling to restored rows | adopt | Restored rows scroll into view, selected | data-table |
| data-table-63 | Allow many undos, and undoing a batch of related changes at once | adopt | A bulk action is one undo step | data-table |
| data-table-64 | Undo and Redo in the Edit menu with Ctrl+Z and Ctrl+Shift+Z; dedicated buttons only when necessary | adapt | Ctrl in place of Command; no undo buttons on the table | data-table |
| data-table-65 | Show row height from the tallest content, at fixed steps | adapt | Fixed rows: comfortable 40 px, compact 32 px | layout |
| data-table-66 | Middle-align cell content; top-align in tall multi-line rows | adopt | Cells centred; wrapped rows top-aligned | data-table |
| data-table-67 | Cell padding: 16 at the start, 24 at the end | adapt | --s4 at both row ends, --s3 between cells | spacing |
| data-table-68 | Targets inside rows are at least 48 dp | adapt | 28 px minimum target | interaction |
| data-table-69 | Only one selection control per row | adopt | Checkbox at the row start only | data-table |
| data-table-70 | Use checkboxes for multi-select, radios for single select, switches for on/off; one selection mode per table | adopt | Data table uses checkboxes; a single-select table uses radios | data-table |
| data-table-71 | The selected state covers the whole row and its control | adopt | Row fill plus checked box | data-table |
| data-table-72 | The header checkbox selects or clears all and shows a dash when some are selected | adopt | Behaviour: selecting | data-table |
| data-table-73 | Show the count and the bulk actions while rows are selected, named with the count | adopt | Bar above the table: "Stop 2 sessions" | data-table |
| data-table-74 | Primary action area of a row takes most of the space; secondary actions at the trailing end | adopt | Name opens the item; menu button last | data-table |
| data-table-75 | Put leading visuals at the start of the row, never in the middle | adopt | Icons only in the first column | data-table |
| data-table-76 | Trailing text for meta-information: price, count, date | adopt | Numbers right-aligned in tabular figures | typography |
| data-table-77 | A trailing icon can show status | adapt | Status cells use the status label | status-label |
| data-table-78 | Use dividers between rows only where stronger separation is needed; gaps for contained lists | adapt | Rows are separated by 1 px rules; no gaps between rows | divider |
| data-table-79 | Hover shows a row is interactive | adopt | Ground fill on hover | interaction |
| data-table-80 | States: enabled, disabled, hovered, focused, pressed, dragged, plain and selected | adopt | Dragged row has the drag image; rest from interaction | interaction |
| data-table-81 | Rounded item corners that morph when selected | leave | Dawid's rule: cut corners; the table frame takes the cut, rows stay square | shape |
| data-table-82 | Avoid long lines: keep cell text within a readable length; wider windows show more columns | adopt | Text columns capped at --measure; narrower windows hide low-priority columns | layout |
| data-table-83 | On a wide window show the table and the selected item's detail side by side | adopt | Side pane next to the table | app-shell |
| data-table-84 | Swipe a row to reveal actions | leave | outside the desktop-only scope; touch gesture | data-table |
| data-table-85 | Tab reaches the table at the first row, or the selected row if any; arrows move between rows | adopt | Keyboard section | accessibility |
| data-table-86 | Within a row, arrows move between its actions; Space or Enter activates | adopt | Left and right move between cells' controls | accessibility |
| data-table-87 | Arrow keys wrap from last row to first | adopt | Down on the last row goes to the first | accessibility |
| data-table-88 | A row's accessible name is its main text plus its supporting text | adopt | Name column text plus status word | accessibility |
| data-table-89 | The table's accessible label says what can be selected; rows announce selected or not | adopt | aria-label on the table, aria-selected on rows | accessibility |
| data-table-90 | List and table guidance for iOS, iPadOS, visionOS, tvOS and watchOS: info buttons, indexes, focus enlargement of rows, limiting rows | leave | outside the desktop-only scope; touch, TV and watch table behaviour | data-table |
| data-table-91 | Context menu guidance for iOS, iPadOS and visionOS: edit menu or context menu, previews, new objects from a menu, menu height | leave | outside the desktop-only scope; touch and spatial menus | menu |
| data-table-92 | Drag and drop guidance for iOS, iPadOS and visionOS: simultaneous drags, dropping into empty space | leave | outside the desktop-only scope; touch and spatial drag | data-table |
| data-table-93 | Warn people about row-menu commands that destroy data | adapt | A destructive command can be undone from the toast; one that cannot asks for confirmation in a dialog first | data-table |
| data-table-94 | Take only the relevant part of dropped content | adopt | A dropped file list or text adds only the rows it names, not the whole payload | data-table |
| data-table-95 | Style dropped text to match its destination | adopt | Dropped text takes the cell's type, not the source's | data-table |
| data-table-96 | Use a row's leading and trailing slots only for what keeps the row accessible and usable | adopt | Leading slot: checkbox or icon; trailing slot: number, status or the row menu button | data-table |
