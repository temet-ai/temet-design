---
session_id:
  - 1e090cc2-cff5-4dc8-a6d1-c298005750f3
---

# Trace: Select

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| select-01: Use a select for one value from a flat list of mutually exclusive options or | reference/components/select.md | yes | Usage: "One value from six or more fixed options" |
| select-02: Use a menu, not a select, for a list of actions | reference/components/select.md | yes | Usage: "Use something else for" ("Several values: checkboxes, or a Menu with checks"; "Actions: Menu") |
| select-03: Use a select when space is limited and not every option needs to show | reference/components/select.md | yes | Usage: "A short choice in a toolbar, such as sort order, where space is short" |
| select-04: Show two to five options as radio buttons or chips | reference/components/select.md | yes | Usage: options table ("Two to five: Radios"; "Six to fifteen: Select"); Do and don't: first pair |
| select-05: A short list uses visible radios | reference/components/select.md | yes | Usage: options table (Options and Control columns) |
| select-06: Choose a searchable select only above a stated number of options | reference/components/select.md | yes | Usage: options table ("More than fifteen: Select with a search field at the top of its list"); Variants: With search |
| select-07: Use a combo box (text field plus list) only when a custom value outside the list is allowed | reference/components/select.md | yes | Variants: Combo box ("A typed value is used without being added to the list") |
| select-08: A searchable select filters the options as the person types and still only | reference/components/select.md | yes | Variants: With search ("filters it as people type. Only a listed option can be chosen") |
| select-09: Multiple choice is not a select | reference/components/select.md | yes | Usage: "Use something else for" ("Several values: checkboxes, or a Menu with checks") |
| select-10: Show the current value in the field in full | reference/components/select.md | yes | Best practices: "Make the field as wide as its longest option"; Do and don't: second pair |
| select-11: Provide a useful default selection: the option most people need | reference/components/select.md | yes | Best practices: "Choose a sensible default" |
| select-12: Show a placeholder ("Choose a project" | reference/components/select.md | yes | Variants: No default ("A placeholder in --text-faint, only when no option is safe to choose"); Best practices: "Choose a sensible default" |
| select-13: Give people a way to predict the options before opening | reference/components/select.md | yes | Variants: Default (label above) and Toolbar (label beside, at the start) |
| select-14: A label is short, always visible, never truncated and never wraps | reference/components/select.md | yes | Anatomy: "Label, above the field, on one line" |
| select-15: Do not use Apple's trailing colon on the label | reference/components/select.md | yes | Owned by Writing ("No colon follows a label"; sentence case); linked from Best practices: "Keep option labels short and parallel" |
| select-16: Mark an optional field with "(optional)" in the label | reference/components/select.md | yes | Owned by Form ("Optional fields say (optional) after the label"); no link from this page |
| select-17: The select has one look: an outlined container | reference/components/select.md | yes | Anatomy: "Field: the text field's container"; Specs: "Field: edge, fill, corner, side padding" row |
| select-18: Height 32 px (`--size-control`) | reference/components/select.md | yes | Specs: "Height: small, default" and "Field: edge, fill, corner, side padding" rows; Sizes |
| select-19: The field's end padding is 30 px (8 + 14 + 8) for the indicator | reference/components/select.md | yes | Specs: "End padding" row (now 32 px) |
| select-20: The indicator is a pair of filled triangles | reference/components/select.md | yes | Anatomy: Mark ("a small triangle pointing up over one pointing down"); Specs: "Mark: each triangle, inset, colour" row (now 8 px by 4 px, 12 px from the end) |
| select-21: The indicator does not rotate, flip or change when the list opens | reference/components/select.md | yes | Anatomy: Mark ("It never turns"); States: intro ("The mark stays the same when the list opens") |
| select-22: Do not replace the indicator with a chevron | reference/components/select.md | no, Dawid's rule: no chevrons for expand and collapse | Anatomy: Mark (up and down triangles, never a chevron) |
| select-23: The whole field is the click target, not just the indicator | reference/components/select.md | yes | Behaviour: table row "Click the field, or Enter, Space, Up or Down arrow on it" |
| select-24: A click on the field, or Enter | reference/components/select.md | yes | Behaviour: table row "Click the field, or Enter, Space, Up or Down arrow on it" |
| select-25: The open list marks the chosen option with a check at the start of its row and | reference/components/select.md | yes | Anatomy: "Check on the chosen option"; Specs: "Check on the chosen option" and "Highlighted option" rows |
| select-26: The chosen option is in view when the list opens | reference/components/select.md | yes | Behaviour: first table row ("the chosen option highlighted and in view") |
| select-27: The list opens below the field | reference/components/select.md | yes | Anatomy: List ("under the field"); Specs: "List: gap below the field" row; Behaviour: closing paragraph (opens above when there is no room) |
| select-28: The list is at least as wide as the field | reference/components/select.md | yes | Behaviour: closing paragraph ("The list is at least as wide as the field"); Best practices: "Make the field as wide as its longest option" |
| select-29: List rows are 32 px high (`--size-menu-item`) | reference/components/select.md | yes | Specs: "Option row: height, side padding" and "Highlighted option" rows |
| select-30: The list is a raised surface: `--surface` | reference/components/select.md | yes | Specs: "List: fill, edge, corner" and "List shadow" rows (--material-menu, --cut-m now 8 px, --depth-raised) |
| select-31: A long list scrolls inside itself with a visible scrollbar | reference/components/select.md | yes | Behaviour: paragraph under the table ("A long list shows eight rows and scrolls inside itself"); Specs: "List: maximum height" row |
| select-32: Order options predictably: alphabetical for names | reference/components/select.md | yes | Best practices: "Order the options in a way people can predict" |
| select-33: Keep option labels short and parallel | reference/components/select.md | yes | Best practices: "Keep option labels short and parallel" |
| select-34: A select with a time-of-day or date value offers a date or time control | reference/components/select.md | yes | Usage: "Use something else for" ("Dates and times: a date control, with a calendar to pick from") |
| select-35: Show a picker in context, close to the field, not on another page | reference/components/select.md | yes | Anatomy: List ("a raised surface under the field"); Behaviour: first table row |
| select-36: An optional last item (Custom…) opens a way to enter a value outside the list | reference/components/select.md | yes | Variants: Combo box, closing note ("An option at the end of a fixed list, such as \"Other model…\", can open a field") |
| select-37: Type-ahead: a letter moves the mark to the next option starting with that | reference/components/select.md | yes | Behaviour: table row "Typing a letter" |
| select-38: Up and Down arrows move the mark | reference/components/select.md | yes | Behaviour: table rows "Up and Down arrows" and "Home and End" |
| select-39: Enter, or a click, chooses the marked option and closes the list | reference/components/select.md | yes | Behaviour: table row "Click an option, or Enter" |
| select-40: Escape, or a click outside, closes the list and keeps the old value | reference/components/select.md | yes | Behaviour: table row "Escape, or a click outside" (links Popover and dialog) |
| select-41: When a list opens, focus is on the chosen option | reference/components/select.md | yes | Behaviour: first table row ("with the chosen option highlighted and in view") |
| select-42: Dividers cannot take focus | reference/components/select.md | yes | Behaviour: paragraph under the table ("Dividers can set groups of options apart; focus skips them") |
| select-43: An unavailable option stays in the list | reference/components/select.md | yes | Owned by Menu (Best practices: "Show unavailable items"; Accessibility: unavailable item keeps its place and takes focus); no link from this page for it |
| select-44: The states are rest, hover, focus | reference/components/select.md | yes | States: Rest, Focus, Error, Read only, Disabled; intro ("Open shows the list"; hover from Interaction states) |
| select-45: Focus shows a 2 px `--accent` ring with 2 px offset | reference/components/select.md | yes | States: Focus; Owned by Interaction states (Focus), linked from States: intro |
| select-46: Hover darkens the border to `--text-muted` | reference/components/select.md | yes | Specs: "Field: edge, fill, corner, side padding" row; States: Disabled; hover from Interaction states |
| select-47: Error shows the danger border plus an icon | reference/components/select.md | yes | States: Error (stop icon, message and danger edge, "the same as a Text field's") |
| select-48: Error text replaces the help text in the same space so the layout does not | reference/components/select.md | yes | States: Error ("same as a Text field's"), whose Anatomy says an error takes the help text's place |
| select-49: Error text says how to fix it ("Choose a project to start") | reference/components/select.md | yes | States: Error ("No project is chosen. Choose one to start.") |
| select-50: Help text under the field is one line in `--text-muted` 12 px | reference/components/select.md | yes | Owned by Text field (Anatomy: Help text; Specs: "Help and error text" row); linked from States: "same as a Text field's" |
| select-51: The error message has `role="alert"` and the field `aria-invalid="true"` | reference/components/select.md | yes | Accessibility: "Tie an error to the field" (aria-invalid, aria-describedby, announced when it appears) |
| select-52: A native `<select>` with a `<label for>` is the default | reference/components/select.md | yes | Accessibility: "A drawn list is a listbox" (aria-haspopup, aria-expanded, role=listbox, option, aria-selected, aria-activedescendant) |
| select-53: The label is read before the role | reference/components/select.md | yes | Accessibility: "Use the native select where you can" (read with its label and value) |
| select-54: A toolbar select still has a real label element | reference/components/select.md | yes | Accessibility: "The toolbar select still has a label" |
| select-55: The check on the chosen option is paired with a bold weight and the fill | reference/components/select.md | yes | Anatomy: "Check on the chosen option"; Specs: "Marked option" row (fill and check) |
| select-56: Item and icon in the list are decorative for screen readers | reference/components/select.md | yes | Accessibility: "Give a drawn list the listbox roles" ("Icons in options are aria-hidden") |
| select-57: A form with several selects keeps one container style and does not span a large screen | reference/components/select.md | yes | Best practices: "Line up the selects of one form" (one container, a few fixed widths) |
| select-58: Material's rounded container corners | reference/components/select.md | no, Dawid's rule: cut corners |  |
| select-59: A select in a read-only state looks like a regular select | reference/components/select.md | yes | States: Read only ("look as they do on a Text field"); the Text field page has its look |
| select-60: List opens with a short fade or instantly | reference/components/select.md | yes | Owned by Motion (Menus, popovers and tooltips); no link from this page |

## Older desktop guides

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| 1987-menus-80: Pop-up menus are for values or related items, never commands | reference/apple-desktop/1987-menus.md | yes | Usage: "Use something else for" ("Actions: Menu") |
| 1987-menus-81: A pop-up is drawn as a box around the current value; never invisible | reference/apple-desktop/1987-menus.md | yes | Anatomy: Field ("holding the chosen option"); Best practices: "Make the field as wide as its longest option" |
| 1987-menus-82: Pop-up marked with a one-pixel drop shadow | reference/apple-desktop/1987-menus.md | no, superseded by the current HIG; components/select.md; 1 px border and an open marker |  |
| 1987-menus-83: The open pop-up shows the current value checked and under the pointer | reference/apple-desktop/1987-menus.md | yes | Behaviour: first table row ("with the chosen option highlighted and in view"); Anatomy: Check on the chosen option |
| 1987-menus-85: Moving outside the pop-up keeps the current value | reference/apple-desktop/1987-menus.md | yes | Behaviour: table row "Escape, or a click outside" (the value stays as it was) |
| 1987-menus-86: No hierarchical pop-ups | reference/apple-desktop/1987-menus.md | yes | Anatomy: List ("one row per option", a flat list) |
| 1987-menus-87: Pop-ups have no command-key equivalents | reference/apple-desktop/1987-menus.md | yes | Anatomy: List, part 4 (one row per option, in the field's type and with no shortcuts); Specs: Option row text |
| 1992-appendices-122: A pop-up menu has a downward triangle and a one-pixel drop shadow | reference/apple-desktop/1992-appendices.md | yes | Anatomy: Mark and Check on the chosen option; Specs: "List shadow" row |
| 1992-appendices-123: Pop-up menus choose one of several; never several at once | reference/apple-desktop/1992-appendices.md | yes | Usage: "Use something else for" ("Several values: checkboxes, or a Menu with checks") |
| 1992-appendices-124: No verbs (actions) as pop-up menu items | reference/apple-desktop/1992-appendices.md | yes | Usage: "Use something else for" ("Actions: Menu") |
| 1992-appendices-125: The pop-up uses the same font closed and open | reference/apple-desktop/1992-appendices.md | yes | Anatomy: List, part 4 (one row per option, in the field's type and with no shortcuts); Specs: Option row text |
| 1992-appendices-126: The open pop-up is never narrower than the closed one | reference/apple-desktop/1992-appendices.md | yes | Behaviour: paragraph under the table ("The list is at least as wide as the field") |
| 1992-menus-78: A pop-up menu chooses one value from mutually exclusive choices in a dialog or | reference/apple-desktop/1992-menus.md | yes | Usage: "One value from six or more fixed options" |
| 1992-menus-81: Choosing an item makes it the current value | reference/apple-desktop/1992-menus.md | yes | Behaviour: table row "Escape, or a click outside" (the value stays as it was) |
| 1992-menus-82: Use a pop-up when not all choices need to be visible | reference/apple-desktop/1992-menus.md | yes | Usage: "A short choice in a toolbar, such as sort order, where space is short" |
| 1992-menus-83: Use a pop-up for 5 to 12 items; above 12 use a scrolling list | reference/apple-desktop/1992-menus.md | yes | Usage: options table (Two to five, Six to fifteen, Sixteen to a hundred, More than a hundred) |
| 1992-menus-86: Never a hierarchical pop-up | reference/apple-desktop/1992-menus.md | yes | Anatomy: List ("one row per option", a flat list) |
| 1992-menus-88: No keyboard shortcuts on pop-up items | reference/apple-desktop/1992-menus.md | yes | Anatomy: List, part 4 (one row per option, in the field's type and with no shortcuts); Specs: Option row text |
| 1992-menus-89: One-pixel border and one-pixel drop shadow | reference/apple-desktop/1992-menus.md | no, superseded by the current HIG; apple-foundations/materials.md; 1 px border, no shadow on the field |  |
| 1992-menus-90: The indicator disappears while the list is open | reference/apple-desktop/1992-menus.md | no, superseded by the current HIG; components/select.md; the indicator never changes when the list opens (select-21) |  |
| 1992-menus-91: An exploratory press does not change the value | reference/apple-desktop/1992-menus.md | yes | Behaviour: table row "Click the field, or Enter, Space, Up or Down arrow on it" |
| 1992-menus-93: The open list checks the current value | reference/apple-desktop/1992-menus.md | yes | Anatomy: Check on the chosen option; Specs: "Check on the chosen option" row |
| 1992-menus-96: The open list is never narrower than the closed field; wider is allowed | reference/apple-desktop/1992-menus.md | yes | Behaviour: paragraph under the table ("The list is at least as wide as the field") |
| 1992-menus-97: A custom pop-up always shows its indicator | reference/apple-desktop/1992-menus.md | yes | Anatomy: Mark ("It never turns") |
| 1992-menus-100: A typed value that matches an item checks that item | reference/apple-desktop/1992-menus.md | yes | Variants: Combo box |
| 1992-menus-101: A typed value not in the list appears first | reference/apple-desktop/1992-menus.md | yes | Variants: Combo box ("A typed value is used without being added to the list") |
| 2009-controls-102: Pop-up menu for up to 12 mutually exclusive choices the user need not see all | reference/apple-desktop/2009-controls.md | yes | Usage: options table (Two to five, Six to fifteen, Sixteen to a hundred, More than a hundred) |
| 2009-controls-104: Do not use a pop-up menu for more than 12 items | reference/apple-desktop/2009-controls.md | yes | Usage: options table (Two to five, Six to fifteen, Sixteen to a hundred, More than a hundred) |
| 2009-controls-109: An open pop-up shows a checkmark beside the current value | reference/apple-desktop/2009-controls.md | yes | Anatomy: Check on the chosen option |
| 2009-controls-120: Typing matching characters highlights the item when the list opens | reference/apple-desktop/2009-controls.md | yes | Behaviour: table row "Typing a letter" |
| 2009-controls-121: User-typed items are not added to the permanent list | reference/apple-desktop/2009-controls.md | yes | Variants: Combo box ("A typed value is used without being added to the list") |
| 2009-controls-124: A combo box allows one selection only | reference/apple-desktop/2009-controls.md | yes | Variants: Combo box |
| 2009-controls-126: The list never extends past the field's right edge; long items truncate | reference/apple-desktop/2009-controls.md | no, superseded by the current HIG; components/select.md; the list is at least as wide as the field and no option is cut off (select-28) |  |
| 2009-72: A pop-up menu shows the current choice when closed and opens a list of mutually | reference/apple-desktop/2009.md | yes | Anatomy: Mark ("a small triangle pointing up over one pointing down") |
| 2014-controls-and-views-40: Pop-up menu presents mutually exclusive choices | reference/apple-desktop/2014-controls-and-views.md | yes | Anatomy: Check on the chosen option; Usage: "Actions: Menu" |
| 2014-controls-and-views-41: Exploratory press doesn't change the value | reference/apple-desktop/2014-controls-and-views.md | yes | Behaviour: table row "Escape, or a click outside" (the value stays as it was) |
| 2014-controls-and-views-42: Pop-up menu for up to 12 choices; scrolling list for more than 12 | reference/apple-desktop/2014-controls-and-views.md | yes | Usage: options table (Two to five, Six to fifteen, Sixteen to a hundred, More than a hundred) |
| 2014-controls-and-views-47: No submenus in a pop-up menu | reference/apple-desktop/2014-controls-and-views.md | yes | Anatomy: List ("one row per option", a flat list) |
| 2014-controls-and-views-48: No variable number of items in a pop-up menu | reference/apple-desktop/2014-controls-and-views.md | no, superseded by the current HIG; components/select.md; a select also holds a list that changes with the data (Usage: "such as projects") |  |
| 2014-controls-and-views-50: A command that changes the menu's own contents goes at the bottom below a | reference/apple-desktop/2014-controls-and-views.md | yes | Variants: closing note ("An option at the end of a fixed list, such as \"Other model…\""); Behaviour: dividers set groups apart |
| 2014-controls-and-views-62: Combo box for a list plus a custom entry | reference/apple-desktop/2014-controls-and-views.md | yes | Variants: Combo box |
| 2014-controls-and-views-63: Combo box: single choice, a meaningful default | reference/apple-desktop/2014-controls-and-views.md | yes | Variants: Combo box; Best practices: "Choose a sensible default"; Anatomy: Label |
| 2014-controls-and-views-64: Combo list no wider than the field; truncate long items | reference/apple-desktop/2014-controls-and-views.md | no, superseded by the current HIG; components/select.md; the list is at least as wide as the field and nothing is truncated (select-28) |  |
| g30-06-20: Use a slider for relative adjustment or live-preview control | reference/desktop-guides/gnome-3-0-controls.md | no, superseded by the current HIG; components/select.md; sliders are not part of this system's components |  |
| g30-06-51: Drop-down lists hold three to about ten items | reference/desktop-guides/gnome-3-0-controls.md | yes | Usage: options table (Two to five, Six to fifteen, Sixteen to a hundred, More than a hundred) |
| g30-06-52: A drop-down list starts no action and changes no other control's value | reference/desktop-guides/gnome-3-0-controls.md | yes | Usage: "Use something else for" ("Actions: Menu") |
| g30-06-55: No drop-down list for a multiple-selection property | reference/desktop-guides/gnome-3-0-controls.md | yes | Usage: "Several values: checkboxes, or a Menu with checks" |
| g30-06-57: Prefer radio buttons or a list | reference/desktop-guides/gnome-3-0-controls.md | yes | Usage: "One value from six or more fixed options"; "A short choice in a toolbar"; "a list that changes with the data" |
| gnc-04-54: Drop-downs suit long lists, obvious hidden contents, and tight space | reference/desktop-guides/gnome-current-patterns-controls.md | yes | Usage: options table (Two to five, Six to fifteen, Sixteen to a hundred, More than a hundred) |
| gnc-04-57: Every drop-down item has an access key unique within the window or | reference/desktop-guides/gnome-current-patterns-controls.md | no, superseded by the current HIG; components/select.md; typing a letter moves the highlight in place of access keys |  |
| jlf-10-34: Combo box: drop-down arrow, current value in a text field | reference/desktop-guides/java-2001-ch10-basic-controls.md | yes | Anatomy: Mark; Behaviour: first and sixth table rows (the field opens the list, a choice closes it) |
| jlf-10-35: Noneditable combo box (pop-up menu) | reference/desktop-guides/java-2001-ch10-basic-controls.md | yes | Variants: Default ("A label above, the chosen value in the field") |
| jlf-10-39: Maximum visible items before a scrollbar | reference/desktop-guides/java-2001-ch10-basic-controls.md | yes | Behaviour: paragraph under the table ("shows eight rows and scrolls inside itself"); Specs: "List: maximum height" row |
| nx93-01-30: A pop-up list is a button plus a list whose title changes to the chosen option | reference/desktop-guides/nextstep-1993-ch01-visual-guide.md | yes | Anatomy: Field ("holding the chosen option") |
| nx93-07-11: A pop-up list replaces a series of radio buttons | reference/desktop-guides/nextstep-1993-ch07-controls.md | yes | Usage: options table (Two to five, Six to fifteen, Sixteen to a hundred, More than a hundred) |
| nx93-07-96: Limited space or a complex window favours a pop-up list | reference/desktop-guides/nextstep-1993-ch07-controls.md | yes | Usage: "A short choice in a toolbar, such as sort order, where space is short" |
| nx93-07-97: A growing or shrinking set of choices favours a pop-up or selection list | reference/desktop-guides/nextstep-1993-ch07-controls.md | yes | Usage: "One value from a list that changes with the data, such as projects" |
| nx93-07-100: Avoid a pop-up list at the screen edge because it shifts and may change the | reference/desktop-guides/nextstep-1993-ch07-controls.md | yes | Behaviour: first table row and paragraph ("opens below the field" and above when there is no room); Specs: "List: gap below the field" row |
| o06-09-34: A dropdown arrow sits right of the filter label | reference/desktop-guides/office-2006-galleries.md | yes | Anatomy: Mark; Variants: Toolbar (label beside the field) |
| w95-07-120: Clicking selects and focuses one entry and unselects the other | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Behaviour: table row "Click an option, or Enter" |
| w95-07-122: A list of property values shows the current value highlighted | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Behaviour: first table row ("with the chosen option highlighted and in view") |
| w95-07-123: A drop-down list box shows the current value closed and the list on demand | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Usage: "A short choice in a toolbar, such as sort order, where space is short" |
| w95-07-124: The closed drop-down is a few spaces wider than the average item | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Best practices: "Make the field as wide as its longest option"; Specs: "List: maximum height" row (eight rows) |
| w95-07-125: A drop-down list opens on press of the current value or button and closes on | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Behaviour: table rows "Click the field..." and "Click an option, or Enter" |
| w95-07-127: A drop-down of mixed property values shows no value in the current | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | States: "Mixed" in the placeholder for several records that differ |
| w95-08-82: List supported file types with descriptions from registered type names | reference/desktop-guides/windows-1995-ch08-secondary-windows.md | no, superseded by the current HIG; components/select.md; the browser's own file picker sets file types |  |
| w99-08-121: Use list boxes for large or variable numbers of choices | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Usage: options table (Two to five, Six to fifteen, Sixteen to a hundred, More than a hundred) |
| w99-08-125: Timing-based matching: keys within the time-out extend the match | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Behaviour: table row "Typing a letter" |
| w99-08-130: A disabled list box shows its label and | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | States: Disabled |
| w99-08-131: List items use sentence-style capitalization and the width fits the average | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Owned by Writing (Sentence case); linked from Best practices: "Keep option labels short and parallel" |
| w99-08-136: A single-selection list box is mutually exclusive like option buttons but | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Usage: "One value from six or more fixed options" |
| w99-08-139: Choosing another entry cancels the previous selection in a single-selection | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Behaviour: table row "Click an option, or Enter" |
| w99-08-141: A list of property values shows the current value highlighted | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Behaviour: first table row ("with the chosen option highlighted and in view") |
| w99-08-142: A drop-down list shows the current value closed and the list on demand | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Usage: "A short choice in a toolbar, such as sort order, where space is short" |
| w99-08-143: A closed drop-down list is a few spaces wider than the average item | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Best practices: "Make the field as wide as its longest option"; Specs: "List: maximum height" row (eight rows) |
| w99-08-144: A drop-down list opens from the current setting or its button | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Behaviour: table rows "Click the field..." and "Click an option, or Enter" |
| w99-08-146: A drop-down list for a mixed property shows no value in the current | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | States: "Mixed" in the placeholder for several records that differ |
| w99-08-176: A drop-down combo box is a compact combo box that needs extra interaction to | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Variants: Combo box |
| w99-08-177: In a drop-down combo box, clicking the button opens the list | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Behaviour: table rows "Click the field..." and "Escape, or a click outside" |
| w99-08-179: Typing and choosing in an open drop-down combo box behave as in a combo box and | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Variants: Combo box |
| w99-14-57: A mixed drop-down list shows a blank field | reference/desktop-guides/windows-1999-ch14-visual-design.md | yes | States: "Mixed" in the placeholder for several records that differ |
