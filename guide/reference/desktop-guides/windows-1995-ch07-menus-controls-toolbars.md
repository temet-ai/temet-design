---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "The Windows Interface Guidelines for Software Design (1995): Chapter 7 Menus, Controls, and Toolbars"
document: windows-1995
chapters:
  - "Chapter 7 Menus, Controls, and Toolbars"
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 143-200 (printed pages 121-178)
read: in full
---

# Chapter 7 Menus, Controls, and Toolbars (Windows 1995)

## What it covers
The chapter describes the interactive parts used to carry out commands and set values, and how to use them. Sections in
order: Menus (menu bar and drop-down menus, their interaction, common drop-down menus, pop-up menus, their interaction and
common pop-up menus, cascading menus, menu titles, menu items, types of items, labels, shortcut keys), Controls (buttons,
list boxes, text fields, other general controls, pen-specific controls), and Toolbars and Status Bars (interaction,
user options, controls, common toolbar buttons). The real chapter title is "Menus, Controls, and Toolbars".

## Principles
- Menus make commands visible, so users recognise a command instead of recalling its name and syntax.
- Components give a consistent structure and set of conventions; a custom control must follow the conventions of the system controls.
- Every control shows when it has the input focus and when it is activated.
- A control that changes a property applies the change at once to the current selection, with no confirmation, unless it needs more input.
- Disable what does not apply instead of letting the user choose it and then showing a message.
- Use each standard image and control only for its standard meaning, so users transfer what they learned from product to product.
- Keep menus, toolbars and status bars configurable, and never put in them a function that is not available elsewhere.

## Rules and values
### Menus
- Menus list the commands available to the user. They leverage recognition over recollection.
- Types: drop-down menus, pop-up menus, cascading menus.

### The Menu Bar and Drop-down Menus
- A menu bar is a special area across the top of a window directly below the title bar (Figure 7.1: Document window with File, Edit, View, Insert, Format, Help). It holds menu titles, each opening a drop-down menu of menu items (choices).
- The content of the menu bar and its menus follows the application's function and the user's context.
- You may let users configure the menu structure, including hiding the menu bar. If you do, supplement the interface with pop-up menus, handles and toolbars so the functions remain reachable.
- A drop-down menu is a panel with items in one column. The system supports several columns; avoid them because they make browsing harder.

### Drop-down Menu Interaction
- Mouse: point at the menu title and press or click button 1. The title is highlighted and the menu opens. A pen tap on the title does the same.
- Press and drag: the user can drag over the items; each is highlighted as the pointer moves. Releasing over an item chooses its command and removes the menu. Releasing off the menu cancels it. Moving back onto the menu before release resumes tracking.
- Click open: the menu stays open until the next click. Clicking an item, or dragging and releasing over an item, chooses it and removes the menu. Clicking the same title again cancels the menu; clicking another title cancels it and opens the other.
- Keyboard: ALT activates the menu bar. An alphanumeric key pressed with ALT, or after ALT is released, opens the drop-down whose title access key matches (not case sensitive). A further alphanumeric key chooses the item with the matching access character.
- With ALT pressed and no menu chosen, LEFT ARROW and RIGHT ARROW highlight the previous or next title and wrap at the ends. ENTER opens the highlighted title's menu.
- With a menu open, LEFT ARROW and RIGHT ARROW move to the next drop-down in that direction. If the menu has several columns they move to the next column first, then to the next menu.
- UP ARROW and DOWN ARROW in the menu bar open a menu if none is open. In an open menu they move to the next item and wrap at top and bottom; in a multi-column menu they wrap to the next column first.
- ALT cancels an open menu and deactivates the menu bar. ESC cancels only the current level: the first ESC closes the drop-down and leaves the title highlighted; the second ESC removes the highlight, deactivates the menu bar and returns focus to the window content.
- You can assign shortcut keys to commands in drop-down menus. Pressing one carries out the command at once. Optionally highlight the menu title, but do not show the drop-down.

### Common Drop-down Menus
- These menus are not required in every application. Apply these guidelines when you include them.

### The File Menu
- The File menu holds the primary operations on a file: commands such as Open, Save, Send To and Print. They are often also on the pop-up menu of the title bar icon.
- If you support Exit, put it at the bottom of the File menu after a separator. Exit closes open windows and files and stops further processing.
- If the object stays active when its window closes (a folder or printer), include Close instead of Exit.

### The Edit Menu
- Put general editing commands on the Edit menu: Cut, Copy, Paste, OLE object commands, and these if supported. Include them on this menu and on the pop-up menu of the selected object.

| Command | Function |
|---|---|
| Undo | Reverses last action. |
| Repeat | Repeats last action. |
| Find and Replace | Searches for and substitutes text. |
| Delete | Removes the current selection. |
| Duplicate | Creates a copy of the current selection. |

### The View Menu
- Put commands that change the user's view of the data in the window on the View menu, such as Zoom or Outline, and commands that control the display of interface elements, such as Show Ruler.
- Also put these commands on the pop-up menu of the window or pane.

### The Window Menu
- Use the Window menu in MDI applications for commands that manage windows in the MDI workspace. Also include them on the pop-up menu of the parent MDI window.

### The Help Menu
- The Help menu gives access to Help. Include a Help Topics command, which opens the Help Topics browser. Alternatively give commands for individual pages of the browser, such as Contents, Index, Find Topic. Other user assistance commands may go here.
- If you give copyright and version information, include an "About application name" command on the Help menu. It shows a window with the application name, version number, copyright and other informational properties, as a dialog box or as a copyright page of the property sheet of the main executable file.
- Do not use an ellipsis on the About command, because the window needs no further parameters.

### Pop-up Menus
- Support pop-up menus even if you include a menu bar. They give efficient access to an object's operations (Figure 7.2: a pop-up with Sharing..., Send To, Cut, Copy, Paste, Create Shortcut, Delete, Rename, Properties).
- They appear at the pointer, so the user need not move to the menu bar or toolbar. They hold commands specific to the object or its context, so fewer commands must be browsed. They take no screen space until asked for.
- A pop-up menu should hold only commands that apply to the selected object or objects and their context, not commands grouped by function. For a text selection: move and copy commands, access to font properties and the paragraph properties.
- Keep it as small as possible, with common, frequent actions. One Properties command that leads to a property sheet is better than listing individual properties.
- The container or composition typically supplies the pop-up menu for a selection. Commands may come from both the object and its container (a file in a folder gets transfer commands from the folder). OLE objects follow the same conventions.
- Avoid a pop-up menu as the only way to an operation. Its items need not be limited to commands also found in drop-down menus.
- Order of commands: the object's primary commands first (Open, Play, Print), then transfer commands, then other commands the object supports (from the object or its context), then What's This? when supported.
- Order transfer commands as Cut, Copy, Paste, then specialized Paste commands.
- Put Properties, when present, as the last command.

### Pop-Up Menu Interaction
- Mouse: click the object with button 2. The down transition selects the object. On the up transition show the menu to the right of and below the pointer hot spot, adjusted so it is not clipped by the screen edge.
- If the pointer is over an existing selection, show the menu for that selection. If it is outside the selection but in the same selection scope, make a new selection (usually replacing the current one) at the button-down point and show the menu for it.
- Dismiss the menu by clicking outside it with button 1, or with ESC.
- You may support pop-up menus for objects that are implicitly selected or cannot be selected directly, such as scroll bars or status bar items. For a control, include commands for the object the control represents, not for the control itself. A scroll bar represents a view of a document: Beginning of Document, End of Document, Next Page, Previous Page. Only in a forms or window design context may the commands apply to the control (move, copy).
- Pen: tapping an action handle in a pen-enabled control shows the pop-up menu (Figure 7.3: a text field menu with Undo, Delete, Select All, Insert Keystrokes, Keyboard..., Choices...). Barrel-tapping or the pop-up menu gesture equals a button 2 click.
- Keyboard: SHIFT+F10 and the Application key (keyboards with the Windows keys) open it. Access keys, arrow keys, ENTER and ESC work as in drop-down menus. The system sends WM_CONTEXTMENU for the system-defined key.
- Avoid shortcut keys in pop-up menus, for space and visual efficiency.

### Common Pop-up Menus
- Which pop-up menus an application has depends on its objects and context.

### The Window Pop-up Menu
- The window pop-up menu belongs to a window. It is not the Window drop-down menu of MDI. It replaces the Windows 3.1 Control (System) menu. A typical primary window has Close, Restore, Move, Size, Minimize, Maximize.
- You can add commands that apply to the window or its view: Split (for panes), view commands such as Outline, commands that add, remove or filter elements such as Show Ruler, and commands that open subordinate views in secondary windows, such as Show Color Palette.
- A secondary window also has a pop-up menu, usually only Move and Close, or just Move. Palette windows may add Always on Top, which keeps the palette above its parent window and the parent's secondary windows.
- Show it by clicking button 2 anywhere in the title bar area except the title bar icon. Button 2 on the title bar icon shows the object's menu. If you do not provide a menu for the title bar icon, do not show the window menu on a button 2 click there either.
- The system also shows it on a button 1 click on the icon, for compatibility; do not document that as the primary method. Document only button 2 or the pen equivalent (barrel-tap or pop-up gesture).
- ALT+SPACEBAR also shows it. It can also be reached by pressing ALT and arrowing past the first or last menu bar entry. In MDI, the child window's menu is reached the same way or by ALT+HYPHEN.

### Icon Pop-up Menus
- Pop-up menus for icons include the operations of the objects the icons represent, opened the standard way (button 2).
- The container application supplies an icon's menu: the system does so for icons in standard folders and on the desktop; your application supplies it for OLE embedded or linked objects placed in its documents.
- The container fills the menu with commands it supplies for its content (transfer commands) and those registered by the object's type; for example an application can register a New command.
- The pop-up menu for an application file (for example the WordPad executable) holds the commands in Table 7.1.

| Command | Meaning |
|---|---|
| Open | Opens the application file. |
| Send To | Shows a submenu of destinations the file can be sent to, based on the system's Send To folder. |
| Cut | Marks the file for moving (registers it on the Clipboard). |
| Copy | Marks the file for duplication (registers it on the Clipboard). |
| Paste | Tries to open the file on the Clipboard with the application. |
| Create Shortcut | Creates a shortcut icon of the file. |
| Delete | Deletes the file. |
| Rename | Lets the user edit the file name. |
| Properties | Shows the file's properties. |

- A document or data file icon typically has the commands in Table 7.2.

| Command | Meaning |
|---|---|
| Open | Opens the file's primary window. |
| Print | Prints the file on the current default printer. |
| Quick View | Shows the file with a special viewing tool window. |
| Send To | Shows a submenu of destinations, based on the system's Send To folder. |
| Cut | Marks the file for moving (registers it on the Clipboard). |
| Copy | Marks the file for duplication (registers it on the Clipboard). |
| Delete | Deletes the file. |
| Rename | Lets the user edit the file name. |
| Properties | Shows the file's properties. |

- Except Open and Print, the system supplies these for icons in system containers (desktop, folders). If your application supplies its own file containers, you supply them.
- For Open and Print to appear, register them in the system registry. You may register more or replacement commands, such as Quick View (content without running the application) and What's This? (descriptive information for your file types).
- The title bar icon is the same object as the icon the user opens, so its pop-up menu has the same commands as the opened icon unless a command cannot apply while the window is open, with Open replaced by Close.
- For a document or data file icon in the title bar use the file icon's commands, replacing Open with Close and adding Save if edits need explicit saving.
- For an MDI application, supply a pop-up menu for the parent window's application icon following the application title bar icon conventions, and consider the commands in Table 7.3. Also give the child window's title bar icon a suitable menu, the same as for non-MDI data files.

| Command | Meaning |
|---|---|
| New | Creates a new data file or shows a list of data file types the application supports. |
| Save All | Saves all data files open in the MDI workspace and the state of the MDI window. |
| Find | Shows a window to specify criteria to locate a data file. |

### Cascading Menus
- A cascading (hierarchical, child) menu is a submenu of a menu item. Its cue is a triangular arrow next to the parent item's label.
- Use them to offer more choices without taking space in the parent menu, or to show hierarchically related objects.
- They add complexity: more navigation and coordination through direction changes. Use them sparingly, keep levels to a minimum, ideally a single submenu, and avoid them for frequent, repetitive commands.
- As an alternative, put the choices in a secondary window, especially independent settings, so the user can set several options in one invocation. Many common options can also be toolbar entries.
- A cascading menu appears after a short time-out, so it does not open while the user is browsing past the item. Once shown, if the pointer moves to another item in the parent menu, it is removed after a short time-out, which lets the user drag from the parent into the cascading menu.

### Menu Titles
- All drop-down and cascading menus have a title: for drop-downs the entry in the menu bar, for cascading menus the name of the parent item. A title stands for the whole menu and should say as clearly as possible what all its items are for.
- Use single words for menu bar titles. Multiple words or titles with spaces may look like two one-word titles. Avoid uncommon compound words such as Fontsize.
- Give each title one access key, shown as an underlined character (Figure 7.4: access keys in File, Edit, View, Insert, Format, Help).
- Define a unique access key for each menu title. A duplicate may remove direct access to a menu.

### Menu Items
- Items can be text, graphics such as icons, or both. Their format gives cues about their effect (Figure 7.5: a command, a check box item with check mark, option button items, a default item, an unavailable item, a cascade item with arrow, a selected item, and a dialog item ending in an ellipsis).
- Group related items with a separator: a single line across the width of the menu. Avoid using a menu item as a group separator (Figure 7.6: a "Style" item between Bold, Italic and Outline, Shadow is wrong).
- Always show which items can be applied. If an item does not apply in a context, disable or remove it. Leaving it enabled and showing a message box after the user chooses it is a poor method.
- In general disable rather than remove, which keeps the interface stable. Remove it if it is no longer or never relevant, for example a menu listing open files when one is closed or deleted.
- If all items in a menu are disabled, disable its title. A disabled item or title can still be browsed and chosen; with status bar messages, you can say the command is unavailable and why.
- The system draws disabled items in a standard way. If you draw your own, follow the visual design guidelines for the unavailable appearance.

### Types of Menu Items
- Many items act as soon as chosen. If a command needs more information to complete, follow it with an ellipsis (...). It means the command is incomplete and a dialog box usually follows. Example: Save As, because it is not complete until the user gives or confirms a file name.
- Not every command that opens a dialog or secondary window gets an ellipsis. Properties has none, because the properties window needs nothing further to fulfil the command. Do not use an ellipsis for a command that may show a message box.
- Items can also switch a mode or set a state or property instead of starting a process: choosing an item from a list of tools or views changes to it; choosing a property value item changes the property.
- State items are independent (the menu equivalent of check boxes: Bold and Italic, each changed without affecting the other; show a check mark at the left when the state applies) or interdependent (the menu equivalent of option buttons: Left, Center, Right; choosing one resets the property; put an option button mark at the left of the chosen item).
- When one item shows two obvious opposite states (presence or absence of a property), use a check mark when it applies: Bold shows a mark when the selection is bold and none otherwise. For a selection with mixed values, show it without the mark.
- If the two states are not obvious opposites (Full Duplex versus Half Duplex, not Empty Duplex), use a pair of alternating item names:
  - If there is room, show both alternatives as individual interdependent items, so both are visible; you may group them with separators.
  - If there is not room, use one item whose name changes to the alternative action after choosing it. The name then states the state after choosing, not the current state. Where possible use the same access key, for example D for Full Duplex and Half Duplex.
- Avoid items that change with the state of a modifier key; they hide functionality from most users.
- A default item reflects a choice also supported by a shortcut technique such as double-click or drag and drop. If Open is the default command for an icon, it is the default item. If Copy is the default drag and drop operation, show Copy as the default item in the pop-up menu from a non-default (button 2) drag. The system shows the default item's label in bold.

### Menu Item Labels
- Give each item descriptive text or a graphic label. Even with a graphic, consider adding text, which gives more direct keyboard access and serves a wider range of users.
- Use unique item names within a menu. A name can repeat in different menus for similar or different actions.
- Use one or more words, brief and succinct. Long names are harder to scan.
- Define unique access keys for each item in a menu, for direct keyboard access. Same guidelines as menu titles, except the access key can be a number at the start of the name (useful for varying items such as file names). Where possible define consistent access keys for common commands.
- Use book title capitalization: in English capitalize the first letter of every word except articles, conjunctions and prepositions that are not at the beginning or end of a multi-word name. Examples: New Folder, Go To, Select All, Table of Contents.
- Avoid formatting individual item names with different text properties; it clutters and confuses. An underlined whole entry would hide the access key underline.

### Shortcut Keys in Menu Items
- If a command has a keyboard shortcut, show it in the drop-down menu next to the item, aligned with other shortcuts. Left align at the first tab position after the longest item that has a shortcut. Do not align with spaces; they may not display correctly in the proportional menu font or when the menu font changes.
- Match key names to those on the keycap. Show CTRL and SHIFT combinations as Ctrl+key and Shift+key (not Control+A, CONTROL+A or ^+key). Show function keys as Fn, where n is the number.
- Avoid shortcut keys in pop-up menus. They are already a shortcut form of interaction, usually used with the mouse, and without them the menu is easier to scan.

### Controls
- Controls are graphic objects that represent the properties or operations of other objects. Some display and edit values; others start a command.
- Each control has its own appearance and operation. The system supports custom controls; follow the system controls' conventions when you define one.
- Controls show when they have the input focus and when they are activated. With the mouse, a control shows selection on the down transition and acts only when the button is released, unless it auto-repeats.
- Controls respond only while the pointer hot spot is over them. If the pointer leaves while the button is held, the control stops responding; it responds again on return. The hot zone depends on the control: the visible border for buttons, the graphic and label for check boxes, an area around the control for scroll bars.
- Always label a control the user interacts with directly. If it has no label, give one with a static text field or a tooltip control. Define an access key for text labels for direct keyboard access, and use consistent access keys for common commands.
- You may add a pop-up menu to a control, for example to transfer the value it represents or reach context help. Button 2 shows only the menu; it does not trigger the control's action.
- A control's pop-up menu is about what the control represents, not the control. Avoid commands such as Set, Unset, Check, Uncheck. The exception is forms design or window layout, where commands may apply to the control.

### Buttons
- Buttons start actions or change properties. Three basic types: command buttons, option buttons, check boxes.

### Command Buttons
- A command button (push button) is a control, usually rectangular, with a label of text, a graphic, or both (Figure 7.7: default, text and graphic buttons).
- Chosen with button 1 (pen tap), it carries out its command. Pressing moves focus to it and shows the pressed appearance. If the pointer leaves while the button is held, it returns to its original state; returning restores the pressed state. Releasing on the button starts the command; releasing elsewhere does nothing.
- Define access keys and shortcut keys. TAB and arrow keys can move between buttons. SPACEBAR activates a button that has focus.
- The effect is immediate for its context. In a toolbar, a click does the action. In a secondary window it may start a transaction in the window or apply a transaction and close the window.
- The label states the action. Text labels use the capitalization defined for menus. Show a disabled button's label as unavailable.
- Add an ellipsis (...) as a cue for buttons whose command needs more information. As with menu items it means more information is needed, not that a window appears. A button that may show a message box does not get an ellipsis.
- An unfold button is a command button that enlarges a secondary window to show more options. Include a pair of greater-than characters (>>) in its label.
- A command button can stand for an object and its default action (taskbar buttons stand for an object's primary window and the Restore command): button 1 runs the default command, button 2 shows the object's pop-up menu.
- A command button can show a mode or property value like an option button or check box. For a state, show it in the option-set appearance.

| Appearance | Button state |
|---|---|
| (drawing) | Normal appearance |
| (drawing) | Pressed appearance |
| (drawing) | Option-set appearance |
| (drawing) | Unavailable appearance |
| (drawing) | Option-set, unavailable appearance |
| (drawing) | Mixed-value appearance |
| (drawing) | Input focus appearance |

- Command buttons can set tool modes (drawing or forms design tools). Label them for the tool's use. When chosen, show the option-set appearance and change the pointer to show the mode.
- A menu button is a command button that shows a pop-up menu. It is not a system control; build it from standard components. It looks like a command button with a triangular arrow in its label, like the one on cascading menu titles (Figure 7.8: a menu button with a menu of Command, Check Box, Option Button, Default Item, Cascade Item, Dialog Box...).
- A menu button works like a drop-down menu: pressing shows the menu and the user can drag into it. Use highlighting to track the pointer. After a click the menu stays and works like any menu; clicking an item runs the command, clicking outside or on the button removes the menu.
- While pressed, show the pressed appearance. After release, while the menu is shown, show the option-set appearance. Otherwise it looks like a normal command button (a disabled one is unavailable).

### Option Buttons
- An option button (radio button) is one choice in a limited set of mutually exclusive choices. Only one in a group can be set. Always group them in sets of two or more (Figure 7.9: Read-only, Read and write, Depends on password).
- It is a small circle; a set choice has a dot in the middle, an unset one is empty.
- Avoid using an option button to start an action other than setting its value. The one exception: double-clicking an option button may set the value and carry out the window's default command, if choosing an option is the primary action of the window.
- For a selection with mixed values, show all buttons of the group in the mixed-value appearance: all without a dot (Figure 7.10: Left, Right, Center, all empty). Choosing any button makes it the group's setting: the dot appears in it and the rest stay empty.
- Limit option buttons to small sets, typically seven or fewer, never fewer than two. For more, use a single selection list box or a drop-down list box.
- Each option button has a text label. For graphic labels on a group of exclusive choices, use command buttons. Multi-line labels use top alignment unless the context needs otherwise.
- The label states the value or effect of the choice and shows when the choice is unavailable. Use sentence capitalization: capitalize only the first letter of the first word, unless a word is normally capitalized.
- A group box can define the group; labels may be relative to the group box label (group "Alignment", buttons Left, Right, Center).
- Mouse: click button 1 (pen tap) on the circle or the label. Pressing moves focus to the label and shows the pressed appearance. If the pointer leaves before release, the button returns to its original state. The option is set only when released over the control. Releasing outside leaves the setting unchanged. Repeated clicks on the same button do not toggle it; the user must choose another choice to change it.
- Assign access keys to option button labels. TAB or arrow keys can navigate and choose. Access keys or arrow keys set an option and move focus to it.

### Check Boxes
- A check box is an on or off option, typically independent and non-exclusive. Use check boxes only when both states are clearly opposite and unambiguous; otherwise use option buttons or another single selection control.
- A check box is a square box with a label; a check mark when set, empty when not (Figure 7.11: "Include empty directories", "Warn if a directory not found").
- The label is usually text. For a non-exclusive choice with a graphic label, use a command button. Use one line of text for the label; if more, use top alignment unless context needs otherwise.
- The label states the value or effect and shows when the control is unavailable. Use sentence capitalization for multi-word labels.
- Group related check boxes. Grouping does not stop any combination. One check box's state may affect other controls, for example filtering a list. For many choices, or a varying number, use a multiple selection list box.
- Mouse: click button 1 (pen tap) on the box or its label toggles it. Pressing moves focus and shows the pressed appearance. If the pointer leaves, the appearance returns to its original state. The setting changes only on release over the box or label.
- Assign access keys for labels. TAB and arrow keys can navigate. In a dialog box SPACEBAR toggles a focused check box.
- For a multiple selection with differing values of a property (partly bold text), show the mixed-value appearance (Figure 7.12: mixed-value check box).
- Choosing a mixed check box sets the value and places a check mark (all elements will get the value when applied). A second click unchecks (the value will not be set). A third click returns to the mixed state; applying then leaves every element with its original value. The three-state toggle happens only when the control stands for mixed values.

### List Boxes
- A list box shows a list of choices (text, colour, icons or other graphics) and, mostly, supports selecting one or more items.
- List boxes suit large numbers of choices that vary in number or content. Omit a choice that is not available (a point size not available for the selected font).
- Order entries sensibly: alphabetize names, put dates in chronological order. With no natural order use ascending or alphabetical order, such as 0-9 or A-Z.
- A list box has no label of its own. Add one with a static text field, in sentence capitalization for multiple words, and make sure keyboard access moves focus to the list box and not the static label.
- When disabled, show its label as unavailable. If possible show all entries as unavailable too, so it is clear the control is disabled.
- Width: enough to show the average entry. If not practical, do one or more of: make it wide enough to tell entries apart; shorten long entries with an ellipsis (...) in the middle or at the end, keeping what distinguishes them, such as `\Sample\...\Example` for paths; add a horizontal scroll bar (this reduces the visible entries, and if few entries need it, the bar handles the rare case).
- Clicking an item selects it. Multiple selection support depends on the list box type. Scroll bars appear when items exceed the visible area.
- Arrow keys select and scroll. Text keys select by matching: the list navigates to and selects the matching item, scrolling to keep it visible; later presses continue matching. Some boxes match sequentially on timing: each key matches the next character if pressed within the system time-out; after the time-out matching restarts with the first character. Combo boxes and drop-down combo boxes match on the characters typed in their text box; these need no timing but take more space and may allow entries not in the list.
- At the start or end of data disable the matching scroll arrow. If all items are visible disable both. If a list never exceeds its visible size you may remove the scroll bar.
- Consider supporting command (Cut, Copy, Paste) and direct manipulation (drag and drop) transfers for a list box, for example a list of movable icons or values. The list view control supports this automatically.
- List boxes are classed by how they show a list and by the selection they support.

### Single Selection List Boxes
- A single selection list box selects only one item; it is the mutually exclusive choice like option buttons, but it handles many items better.
- Make it tall enough to show at least three to eight choices, depending on design constraints (Figure 7.13: Butter Pecan, Chocolate Chip, Fudge Swirl, Pistachio, Raspberry). Always include a vertical scroll bar. If all items are visible, disable the arrows and enlarge the box to fill the shaft.
- The selected item is highlighted with the selection appearance.
- Click button 1 (pen tap) selects an entry and sets the focus to it; any other selected item is unselected. The scroll bar follows the scroll bar interaction.
- Keyboard: arrow keys, HOME, END, PAGE UP, PAGE DOWN, and text keys (timing-based matching: the matching entry scrolls to the top and is selected). These keys both navigate and select. If nothing is selected, a navigation key selects the first item for that key: DOWN ARROW selects the first entry, not the second.
- If the items are values of a property of a selection, show the current value visible and highlighted when the list is shown. With mixed values for a multiple selection, no entry is selected.

### Drop-down List Boxes
- A drop-down list box selects one item, but the list shows on demand. Closed, it shows the current value (Figure 7.14: closed and opened).
- It saves space and clutter but needs more interaction than a single selection list box.
- Make the closed box a few spaces wider than the average item. The open list is tall enough for three to eight items, like a single selection list box, and wide enough to show the choices and to let the user drag directly into it.
- Its interface is like a menu: press on the current setting or the menu button to show the list. Choosing an item closes the list automatically.
- Navigating to it by access key, TAB or arrows: UP ARROW, DOWN ARROW, ALT+UP ARROW or ALT+DOWN ARROW show the list. Arrow keys or text keys navigate and select. ALT+UP ARROW, ALT+DOWN ARROW, a navigation key or an access key to another control closes the list. When the list closes, keep the selection made while it was open. ESC also closes it.
- If the choices are values of a property of a multiple selection and the values are mixed, show no value in the current setting.

### Extended and Multiple Selection List Boxes
- Some contexts need more than one item: extended selection list boxes and multiple selection list boxes.
- Same height and width conventions as single selection: at least three items, generally no more than eight, unless the list varies with window size; width from the average entry.
- Extended selection list boxes support conventional navigation and contiguous and disjoint selection: they suit one item or one range, with disjoint selection possible.
- When the user must pick several disjoint entries and extended selection is too cumbersome, use a multiple selection list box, optimized for independent selection. Because a simple multiple selection list looks the same as an extended one, consider drawing it as a scrollable list of check boxes (Figure 7.15: Yearly Statistics, Financial Summary, Samson Account, Lukison Review, each with a check box). This needs your own graphics (owner-drawn list box style). It tells the user the interface differs from the list box, and separates keyboard navigation from the state of a choice. Use the flat appearance style for the nested check boxes. A list view control can also be used.

### List View Controls
- A list view control is a special extended selection list box of items, each with an icon and a label, in four views.

| View | Description |
|---|---|
| Icon | Each item is a full-size icon with its label below. The user can drag icons anywhere in the view. |
| Small Icon | Each item is a small icon with its label to the right. The user can drag icons anywhere in the view. |
| List | Each item is a small icon with its label to the right, in a columnar, sorted layout. |
| Report | Each item is a line in a multicolumn format; the leftmost column has the icon and label, the other columns hold information supplied by the application. |

- It supports alignment, selection, sorting of icons, editing of icon labels, and drag and drop.
- Use it where showing objects as icons is appropriate, and give pop-up menus to the icons in its views, for a consistent paradigm.
- Selection and navigation work as in folder windows: clicking selects an icon; extended selection techniques, including region selection, give contiguous or disjoint selections. Arrow keys and text keys (time-out matching) navigate and select.
- Optionally the control can show graphics for state, such as check boxes next to items.

### Tree View Controls
- A tree view control is a list box that shows objects as an indented outline of their logical hierarchy, with buttons to expand and collapse it (Figure 7.16: Desktop, My Computer, floppy drives, a hard disk and nested folders, with outline buttons and hierarchy lines). Use it for the relationship of containers or other hierarchical elements.
- Optionally show icons with each item's label, with different icons for expanded and collapsed. Optionally show a graphic such as a check box for state.
- The control can draw lines for the hierarchy and expand and collapse buttons. Include these, though optional, because they make the outline easier to read.
- Keyboard: UP ARROW and DOWN ARROW move between items; LEFT ARROW and RIGHT ARROW move along a branch; RIGHT ARROW can also expand a collapsed branch. Text keys navigate and select with time-out matching.
- In a dialog box, if ENTER or double-click runs the default command for an item, the dialog's default command button must match. For example if double-clicking shows the item's properties, make a Properties button the default button while the tree view has focus.

### Text Fields
- Several controls show, enter or edit text; some combine a text entry field with other controls.
- Text fields have no label of their own. Add one with a static text field to identify the purpose and to show when the field is disabled. Use sentence capitalization for multi-word labels. Define access keys for the label; keyboard access moves focus to the text field, not the static text. TAB (and optionally arrow keys) also navigates.
- For a restricted set of values (numbers only), validate input immediately, by ignoring inappropriate characters, or by giving feedback that the value is invalid, or both.

### Text Boxes
- A text box (edit control) is a rectangular control to enter or edit text, single or multiple lines (Figure 7.17). The border is optional, though normally included in a toolbar or secondary window.
- It supports basic input and editing (insert, delete, optional wrapping). It does not support individual font or paragraph properties, but the whole control can have one font.
- It can show read-only text that is not editable but selectable. The system changes the field background colour to show the difference.
- It supports navigation and contiguous selection. Single-line boxes scroll horizontally; multi-line boxes have horizontal and vertical scroll bars.
- You can limit the number of characters. You can support auto-exit for fixed-length input: when the last character is typed, focus moves to the next control (a five-character box for a zip code, three two-character boxes for a date). Use auto-exit sparingly; the focus shift can surprise users. Best for extensive data entry.

### Rich-Text Boxes
- A rich-text box has the basic text editing of a text box plus font properties (typeface, size, colour, bold, italic) per character and paragraph properties (alignment, tabs, indents, numbering). It supports printing its content and embedding OLE objects (Figure 7.18).

### Combo Boxes
- A combo box combines a text box with a list box: the user types an entry or picks one from the list (Figure 7.19: Boxes, with None, Bins, Cans, Cabinets).
- The two are dependent: as text is typed the list scrolls to the nearest match; choosing a list item replaces the text box content and selects the text.
- Each component keeps its own conventions, except UP ARROW and DOWN ARROW move only in the list box and LEFT ARROW and RIGHT ARROW work only in the text box.

### Drop-down Combo Boxes
- A drop-down combo box combines a text box with a drop-down list box. It is more compact than a regular combo box but needs extra interaction to show the list (Figure 7.20).
- Closed, it is like a drop-down list except the text box is interactive. Clicking the menu button opens the list. Clicking the button again, choosing an item, or clicking another control closes it.
- Give it a static text label and an access key. TAB or arrow keys can navigate. With focus, UP ARROW, DOWN ARROW, ALT+UP ARROW or ALT+DOWN ARROW show the list.
- With focus, a navigation key such as TAB, an access key, or ALT+UP ARROW or ALT+DOWN ARROW to another control closes the list. When the list closes keep the selection made while open, unless the user presses a Cancel command button. ESC also closes it.
- With the list shown, the dependency of text box and list is as in a standard combo box when text is typed. Choosing an item works as in drop-down lists: the item becomes the text box entry.

### Spin Boxes
- A spin box is a text box that accepts a limited set of discrete ordered values forming a circular loop, combined with an up-down control of two buttons (Figure 7.21).
- Clicking the text box or the buttons sets focus to the text box. The user types a value or uses the buttons to increment or decrement it. The unit of change depends on what the control represents.
- Take care where the buttons' meaning could be ambiguous, such as dates (does the top button give the next or the previous date?). Define the top button to increase the value by one unit and the bottom to decrease it by one. Typically wrap around at the ends. You may need extra information to say how the buttons apply.
- Add a static text label with an access key. TAB (optionally arrows) gives access. With focus, UP ARROW and DOWN ARROW change the value.
- One set of spin buttons can edit a sequence of related text boxes (hours, minutes, seconds); the buttons affect only the box with focus.

### Static Text Fields
- A static text field shows read-only text that cannot be selected, though the application can change it to reflect state. Uses: the current directory path, status information such as page number, key states, time and date (Figure 7.22).
- It can label or describe other controls, which allows access-key activation of the associated control. Make sure focus goes to the associated control, not the static field.
- End the label text with a colon. It shows that the text is a label for a control and is used by screen review utilities.

### Shortcut Key Input Controls
- A shortcut key input control (hot key control) is a text box for entering a key or key combination to assign a shortcut. Use it when you let users customize shortcut keys, because shortcuts carry out a command directly for common or frequent actions.
- You can define invalid keys or combinations, and supply a default modifier used when the user enters an invalid key. The control shows the valid key or combination with its modifiers.
- Clicking it sets focus. It has no label of its own: supply a static text label with an access key. TAB gives keyboard access.

### Other General Controls
- The system supports controls that organize other controls and controls for special interfaces.

### Group Boxes
- A group box is a rectangular frame with an optional label around a set of controls (Figure 7.23). It does not process input; users can reach the items with TAB or an access key on the group label.
- Control labels can be relative to the group label (Alignment: Left, Right, Center). Use sentence capitalization for multi-word labels.

### Column Headings
- A column heading (header) control shows a heading above columns of text or numbers, in two or more parts (Figure 7.24: Name, Size, Type, Modified over a file list). The list view control supports it.
- Each part's label can have text and a graphic, such as the sort direction. Align titles left, right or centered.
- Each part can act as a command button, for example to sort the list by clicking a part. A button 2 click on a part can show a pop-up menu with commands such as Sort Ascending and Sort Descending.
- Dragging the divisions between parts sets column widths. Optionally a double-click on a division runs a column formatting command, such as sizing the column to its largest value.

### Tabs
- A tab control is like a divider in a file cabinet or notebook (Figure 7.25: Font, Alignment, Number). It defines multiple logical pages or sections in one window.
- Tab labels can be text, graphics or both. The control usually sizes the tab to its label, but you can fix the width. Use the system font for labels and the capitalization of menus and command buttons (book title capitalization in English). Graphic-only tabs need tooltips.
- By default one row of tabs. Multiple rows or scrolling tabs are supported but avoid them, since they make tabs harder to read and reach. Consider splitting the pages into sets and moving between sets with another control. If tab scrolling seems right, follow this guide's conventions.
- Clicking a tab with button 1 moves focus to it and switches to it. With focus on a tab, LEFT ARROW and RIGHT ARROW move between tabs. CTRL+TAB also switches. Optionally define access keys for moving between tabs.
- When the user switches pages with the tab, you can put focus on a specific control on the page. If there is no suitable control or field, leave focus on the tab.

### Property Sheet Controls
- A property sheet control is the framework for a property sheet: it provides the common controls and accepts modeless dialog layouts to create tabbed property pages.
- It also supports wizards (step-by-step guidance). Used as a wizard it has no tabs, and OK, Cancel and Apply are replaced with Back, Next or Finish, and Cancel.

### Scroll Bars
- Scroll bar controls create scrollable areas other than the window frame or list box, where they come automatically. Use them only for scrolling. For setting or adjusting values use a slider or another control such as a spin box.
- Disable a scroll arrow when the information is scrolled to the beginning or end of the data, unless the structure allows scrolling beyond the data (see Chapter 6).
- A scroll bar control can take focus, but avoid this. Make the scrollable area scroll from the keyboard without moving focus to a scroll bar, like window and list box scroll bars.

### Sliders
- Use a slider to set or adjust a value on a continuous range, such as volume or brightness. A slider (trackbar) has a bar that defines the range and an indicator that shows and changes the value (Figure 7.26).
- It has no label of its own; add a static text label. You can add text and graphics to help read the scale and range.
- Options: vertical or horizontal; length and height of the indicator and bar; increments; tick marks.
- The user drags the indicator, or clicks the bar's hot zone to move the indicator there. For the keyboard support TAB and an access key on the static label; with focus, arrow keys move the indicator in their direction.

### Progress Indicators
- A progress indicator (progress bar) shows the percentage of completion of a lengthy operation. A rectangular bar fills from left to right (Figure 7.27).
- It only displays information, so it is normally non-interactive. Add static text or other information to explain it, placed outside the control.
- Use it as feedback for long operations or background processes, in addition to changing the pointer. It gives more visual feedback. It can show a background process while the pointer reflects interactivity for foreground work. Decide whether to put it in a message box or a status bar by how modal the operation is.

### Tooltip Controls
- A tooltip is a small pop-up window with descriptive text shown when the pointer moves over a control (Figure 7.28: "Cut"). It appears after a short time-out and is removed when the user clicks the control or moves the pointer off it.
- The system shows it at the lower right of the pointer, adjusted to stay on screen. For text boxes, show it centred under the control; the control has an option for this.

### Wells
- A well is a field like a group of option buttons for choosing graphic values such as a colour, pattern or image (Figure 7.29: a colour well). The system does not provide it; the guide describes its purpose and interaction for consistency.
- Use wells for two or more choices, grouped in a logical arrangement. When interactive use the same border pattern as a check box or text box. Show the set value with a special selection border around the edge of the control.
- Interaction follows option buttons: a click sets the value to that well. Give a group box or static text label with an access key, support TAB to reach the group, and use arrow keys to move between values.

### Pen-Specific Controls
- When a pen device is installed, single-line text boxes and combo boxes automatically show a writing tool button (Chapter 5). The system also gives special pen controls.

### Boxed Edit Controls
- A boxed edit control is a discrete area for entering characters, like a writing tool window without some of its buttons (Figure 7.30: single line, with comb boxes and a correction list of "clear", "Clear", "clean", "Clean", "(Blank)"; Figure 7.31: multiple lines).
- Single and multiple line versions exist. They give a pen selection handle for selecting text and an action handle for operations on a selection, and easy correction by overwriting and picking alternatives.

### Ink Edit Controls
- An ink edit control is a drawing area for creating and editing lines of ink. No recognition happens (Figure 7.32).
- Options: grid, scroll bars, frame border. Tap selects a stroke; lasso-tap selects one or several. After selection an action handle appears; tapping it shows a pop-up menu with Undo, Cut, Copy, Paste, Delete, Use Eraser, Resize, What's This?, Properties. Properties opens a property sheet for stroke width and colour.
- Consider adding controls for special functions, such as an Eraser button (Figure 7.33). Make it a spring-loaded mode: while the button is chosen the pen erases while pressed to the screen; as soon as it lifts, the pen draws again.

### Toolbars and Status Bars
- Toolbars and status bars manage sets of controls, as menu bars do. A toolbar is a panel holding controls for quick access to specific commands or options (Figure 7.34: a tool box, a ruler, a ribbon and a tool bar). Specialized toolbars are called ribbons, tool boxes and palettes.
- A status bar is an area in a window, typically at the bottom, that shows the state of what is viewed in the window, or other context such as keyboard state (Figure 7.35: examples with R1C1, Pg 27 Sec 1 27/36 At 4.7" Ln 8 Col 16 100%, and a slide status with New Slide..., Layout..., Template... buttons). It can show descriptive messages about a selected menu or toolbar button. It may contain controls but typically holds read-only or non-interactive information.

### Interaction with Controls in Toolbars and Status Bars
- Mouse and pen use the normal interaction of the controls. For keyboard access use shortcut keys or access keys. A control with no text label makes access keys less effective. If an access key is already used in the primary window (for example by the menu bar), the menu bar gets the key event.
- Controls that reflect properties apply the change directly to the current selection; a Bold button makes the text bold at once with no confirmation. The exception is a control that needs more input (such as choosing an object or values in a dialog box), where the effect waits for that input.
- Always give a tooltip to toolbar and status bar controls that have no text label. The toolbar control supports tooltips and there is a tooltip control for other contexts.

### Support for User Options
- Make toolbars and status bars user configurable: show or hide them, and change or rearrange their elements.
- Provide toolbar buttons in at least two sizes: 24 by 22 pixels and 32 by 30 pixels. Fit graphic labels by designing the images no larger than 16 by 16 and 24 by 24 pixels respectively. Let the user change sizes through a property sheet for the toolbar (or status bar).
- Consider letting the user move toolbars. They are typically docked by default, aligned to the edge of the window or pane they apply to; make them movable so the user can dock them at another edge or show them as a palette window.
- To undock, the user must be able to click anywhere in the blank area of the toolbar and drag it. If the new place is in the hot zone of an edge, dock it there on release. If not, show it in a palette window. To redock, the user drags the palette by its title bar until the pointer is in a hot zone; dock it on release.
- While dragging give visual feedback such as a dotted outline. When the pointer enters a dockable hot zone, show the outline in its docked shape as a cue. You can also support resizing by dragging the border and docking several toolbars side by side, rearranging them as needed.
- With configuration options, avoid including controls whose function is not available elsewhere. Always keep the toolbar and status bar position, size and other state, and restore them when the window reopens.

### Toolbar and Status Bar Controls
- The system has toolbar and status bar controls. The toolbar control supports docking, windowing and a customization dialog box; you decide whether and what users can customize. The system also supports desktop toolbars (Chapter 10).
- The standard status bar control can include a size grip. When it is shown, hide the size grip at the junction of the scroll bars; if the user hides the status bar, restore the grip at the scroll bar corner.

### Common Toolbar Buttons
- Table 7.5 gives images, in 16x16 and 24x24 sizes, for common functions. Use these images only for the function described. Consistent use lets users transfer learning from product to product; using one for a different function can confuse them. When designing your own buttons, follow the conventions of the standard system controls.

| Function |
|---|
| New |
| Open |
| Save |
| Print |
| Print Preview |
| Undo |
| Redo |
| Cut |
| Copy |
| Paste |
| Delete |
| Find |
| Replace (OCR unclear, PDF page 199: text reads "ace") |
| Properties |
| Bold |
| Italic |
| Underline |
| What's This? (context-sensitive Help mode) |
| Show Help Topics |
| Open parent folder |
| View as large icons |
| View as small icons |
| View as list |
| View as details |
| Region selection tool |
| Writing tool (pen) |
| Eraser tool (pen) |

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-07-01 | Menus make commands visible so users recognise them instead of recalling names. | adopt | | menu |
| w95-07-02 | A menu bar sits directly below the title bar, with one-word menu titles that open drop-down menus. | adapt | The app's top bar can carry a menu bar of one-word titles; titles open on click, not on a held press. | menu, top-bar |
| w95-07-03 | Menu content follows the application's function and the user's context. | adopt | | menu |
| w95-07-04 | If the menu bar can be hidden, supplement it with pop-up menus, handles and toolbars so functions stay reachable. | adopt | Every menu bar command is also reachable from a context menu or a toolbar. | menu, top-bar |
| w95-07-05 | A drop-down menu is one column; avoid multi-column menus. | adopt | | menu |
| w95-07-06 | Click a menu title to open the menu and keep it open until the next click; clicking the title again closes it; clicking another title switches. | adopt | | menu |
| w95-07-07 | Press, drag over items and release to choose; release off the menu cancels, and moving back resumes. | leave | outside the desktop-only scope: native press-drag-release tracking belongs to the operating system's menus; web menus open on click. | - |
| w95-07-08 | Keyboard: ALT activates the menu bar; ALT plus a letter opens the matching menu; a further letter chooses the matching item. | adapt | Access keys as underlined letters are left; the menu bar takes focus with a single key and opens with ENTER, arrow keys move between titles. | menu, accessibility |
| w95-07-09 | LEFT and RIGHT ARROW move between menu titles and wrap at the ends; ENTER, UP or DOWN ARROW opens the menu; arrows wrap inside an open menu. | adopt | | menu, accessibility |
| w95-07-10 | ALT cancels a menu and deactivates the bar; ESC cancels one level at a time and the second ESC returns focus to the content. | adapt | ESC closes the open menu and returns focus to its trigger; a second ESC closes a menu bar's focus mode. | menu, accessibility |
| w95-07-11 | Shortcut keys on menu commands run the command at once, without showing the menu. | adopt | | menu, interaction |
| w95-07-12 | The File menu holds the primary file operations such as Open, Save, Send To and Print. | adopt | | menu |
| w95-07-13 | Exit goes at the bottom of the File menu after a separator; use Close instead for objects that stay active. | adapt | Apple's File menu has Close and no Exit; use Close, and Quit only in the app menu if the app has one. | menu |
| w95-07-14 | The Edit menu holds Cut, Copy, Paste, Undo, Repeat, Find and Replace, Delete, Duplicate and OLE commands, also on the object's pop-up menu. | adapt | Order and names follow Apple's Edit menu (Undo, Redo, Cut, Copy, Paste, Delete, Select All, Find); Duplicate moves to File; OLE is left. | menu |
| w95-07-15 | The View menu holds commands that change the view, not the data (Zoom, Outline, Show Ruler), also on the window or pane pop-up menu. | adopt | | menu |
| w95-07-16 | The Window menu manages windows inside an MDI workspace. | leave | outside the desktop-only scope: MDI window management is not part of this system. | - |
| w95-07-17 | The Help menu has a Help Topics command, or Contents, Index and Find Topic, and other user assistance commands. | adopt | One Help menu with a search field and a link to the guide. | menu, top-bar |
| w95-07-18 | An "About application name" command shows name, version and copyright, with no ellipsis. | adopt | | menu, popover-dialog |
| w95-07-19 | Support pop-up menus even with a menu bar; they hold only commands for the selected object and its context. | adopt | A context menu opens on a secondary click. | menu |
| w95-07-20 | Keep a pop-up menu short, with common frequent actions; prefer one Properties command to listing properties. | adopt | | menu |
| w95-07-21 | The container and the object together supply the pop-up menu commands. | adopt | | menu |
| w95-07-22 | Avoid making a pop-up menu the only way to an operation. | adopt | Every context menu action is also reachable from a visible control or the menu bar. | menu |
| w95-07-23 | Pop-up menu order: primary commands, transfer commands (Cut, Copy, Paste, special Paste), other commands, What's This?, and Properties last. | adapt | Primary actions first, then Cut, Copy, Paste, then the rest, with Delete last and set apart in the danger colour; Apple hides unavailable items here. | menu |
| w95-07-24 | Show the pop-up menu on button 2 release at the lower right of the pointer, shifted to avoid clipping. | adapt | Open at the pointer; flip left or up when there is no room at the page edge. | menu |
| w95-07-25 | A secondary click over a selection shows the menu for the selection; outside it but in the same scope, make a new selection and show its menu. | adopt | | menu, data-table, interaction |
| w95-07-26 | Dismiss a pop-up menu with a click outside or ESC. | adopt | | menu |
| w95-07-27 | Pop-up menus on implicit or unselectable objects such as scroll bars list commands for what the control represents, not the control. | adapt | A context menu on a control lists actions on its object; no Set or Check commands. | menu |
| w95-07-28 | Pen action handle and barrel-tap open a pop-up menu. | leave | outside the desktop-only scope: pen input. | - |
| w95-07-29 | SHIFT+F10 and the Application key open a pop-up menu from the keyboard; arrows, access keys, ENTER and ESC work as in drop-down menus. | adopt | | menu, accessibility |
| w95-07-30 | Avoid shortcut keys in pop-up menus. | adopt | Show shortcuts in the menu bar menus, not in context menus (matches Apple). | menu |
| w95-07-31 | The window pop-up menu (Close, Restore, Move, Size, Minimize, Maximize, plus view commands) replaces the Control menu; secondary windows have only Move and Close; palettes may add Always on Top. | leave | outside the desktop-only scope: the window menu belongs to the operating system. | - |
| w95-07-32 | Button 2 on the title bar shows the window menu, on the title bar icon the object's menu; do not show the window menu on the icon if the icon has no menu. | leave | outside the desktop-only scope: operating-system window chrome. | - |
| w95-07-33 | ALT+SPACEBAR, ALT plus arrow past the menu bar end, and ALT+HYPHEN open window menus. | leave | outside the desktop-only scope: operating-system window menu keys. | - |
| w95-07-34 | An icon's pop-up menu is supplied by its container: system containers by the system, embedded objects by the application. | leave | outside the desktop-only scope: operating-system shell and OLE container behaviour. | - |
| w95-07-35 | Application file icon menu: Open, Send To, Cut, Copy, Paste, Create Shortcut, Delete, Rename, Properties. | leave | outside the desktop-only scope: Windows shell file icons. | - |
| w95-07-36 | Document file icon menu: Open, Print, Quick View, Send To, Cut, Copy, Delete, Rename, Properties. | adapt | A file row's context menu starts with Open, then Cut, Copy, Delete, Rename, with Properties or Details last; Quick View and Send To are left. | menu, data-table |
| w95-07-37 | Open and Print appear only if registered in the system registry; Quick View and What's This? may be registered. | leave | outside the desktop-only scope: registry entries. | - |
| w95-07-38 | The title bar icon menu repeats the file icon's commands with Close in place of Open, and Save added if saving is explicit. | leave | outside the desktop-only scope: operating-system title bar icon menu. | - |
| w95-07-39 | MDI parent icon menu: New, Save All, Find. | leave | outside the desktop-only scope: MDI. | - |
| w95-07-40 | A cascading menu is marked by a triangular arrow beside the parent item. | adapt | A trailing arrow icon on the parent item; not a chevron for expand and collapse, but a submenu cue as Apple has. | menu, icons |
| w95-07-41 | Use cascading menus sparingly, one level, never for frequent repeated commands. | adopt | One level only; consider a new menu above about five items (Apple). | menu |
| w95-07-42 | Offer choices in a secondary window instead of a submenu when settings are independent; common options can be toolbar entries. | adopt | | menu, popover-dialog |
| w95-07-43 | A cascading menu opens after a short time-out and closes after a short time-out when the pointer moves to another item, so the user can move diagonally into it. | adapt | Open on hover with a delay token or on ARROW RIGHT, and keep a safe triangle path to the submenu. | menu, motion |
| w95-07-44 | A menu title names the whole menu and says what all its items are for. | adopt | | menu |
| w95-07-45 | Use single-word menu bar titles and avoid uncommon compounds such as Fontsize. | adopt | | menu |
| w95-07-46 | Each menu title has one access key, shown as an underlined letter, unique across titles. | adapt | Reach menu titles by focus and arrow keys and by shortcuts; underlined access letters are not drawn (the Apple notes define none). | menu, accessibility |
| w95-07-47 | Items can be text, icons or both; the format shows what the item does (command, check, option, default, unavailable, cascade, selected, dialog). | adapt | Each kind has a distinct look: check mark, filled dot, bold default, dimmed unavailable, trailing arrow, trailing ellipsis. | menu |
| w95-07-48 | Group related items with a single full-width separator line; never use an item as a separator. | adopt | A 1 px divider token line across the menu. | menu, divider |
| w95-07-49 | Disable or remove an item that does not apply; do not leave it enabled and then show a message. | adopt | | menu, messages |
| w95-07-50 | Prefer disabling over removing, for stability; remove when an item is no longer or never relevant. | adapt | Disable in the menu bar menus and remove in context menus, as Apple does. | menu |
| w95-07-51 | If all items in a menu are disabled, disable its title. | leave | Apple says otherwise: reference/components/menu.md: if all items are unavailable, the menu itself stays available so people can open it and see what it holds. | - |
| w95-07-52 | A disabled item can still be browsed; a status bar message can say why it is unavailable. | adapt | A disabled item gets a tooltip that says why. | menu, tooltip |
| w95-07-53 | Show the unavailable look in the standard way. | adopt | Disabled text uses the disabled token and is paired with a visible state, not colour alone. | menu, accessibility |
| w95-07-54 | A command that needs more information ends with an ellipsis (...); Save As is the example. | adopt | Use the single ellipsis character. | menu, button, writing |
| w95-07-55 | No ellipsis on Properties, About, or a command that may show a message box. | adopt | | menu, writing |
| w95-07-56 | Menu items may switch a mode or set a property instead of starting a process. | adopt | | menu |
| w95-07-57 | Independent settings in a menu are check items with a check mark at the left when on. | adopt | A 16 px check in the accent colour at the leading edge. | menu, checkbox-radio |
| w95-07-58 | Interdependent settings are option items with an option mark at the left of the chosen one. | adapt | The chosen item of an exclusive group shows the same leading check as Apple; grouped by separators. | menu, checkbox-radio |
| w95-07-59 | For obvious opposite states use one item with a check mark; with mixed selection values show no mark. | adapt | Show a dash for mixed values (Apple's mixed state). | menu, checkbox-radio |
| w95-07-60 | For states that are not obvious opposites, use a pair of names (Full Duplex and Half Duplex); show both as interdependent items if there is room, else one item that names the action after choosing. | adopt | Prefer a changing label that names the action (Show Map, Hide Map), as Apple does. | menu, writing |
| w95-07-61 | Avoid menu items that change with a modifier key. | adapt | Apple allows Option alternates; hidden alternates stay off in this system. | menu, interaction |
| w95-07-62 | A default menu item is the choice also reachable by double-click or drag and drop, drawn in bold. | adapt | Bold weight for the default item in a context menu on an item that has a double-click action. | menu, typography |
| w95-07-63 | Give each item descriptive text, even with a graphic, for keyboard access and wider users. | adopt | Icons are never the only label in a menu. | menu, icons, accessibility |
| w95-07-64 | Item names are unique within a menu, brief, in one word or more. | adopt | | menu, writing |
| w95-07-65 | Each item has a unique access key (letter or leading number), with consistent keys for common commands. | adapt | Type-ahead on the first letters and standard shortcuts replace underlined access keys; common commands keep the same shortcut everywhere. | menu, interaction |
| w95-07-66 | Menu item names use book title capitalization (New Folder, Go To, Select All, Table of Contents). | adapt | Sentence case, per the guide's writing page; Apple uses title case, this system chooses sentence case. | menu, writing |
| w95-07-67 | Do not format single items with different text properties. | adopt | Items share one text style; only the default item is bold. | menu, typography |
| w95-07-68 | Show a shortcut in the drop-down menu, aligned left at the first tab stop after the longest shortcut item; align with a tab, not spaces. | adapt | Shortcuts sit at the trailing edge of the row in a fixed-width face, right aligned in one column. | menu |
| w95-07-69 | Write key names as on the keycap: Ctrl+A, Shift+A, F1; not Control+A or ^A. | adapt | Use the key labels of the platform the user sees; spelled Ctrl+key, Shift+key and Fn. | menu, writing |
| w95-07-70 | Controls represent properties or operations of other objects; custom controls follow the conventions of the system controls. | adopt | | interaction |
| w95-07-71 | A control shows when it has input focus and when it is activated; it acts on release, not on press. | adapt | A 2 px focus ring token and a pressed state; the action runs on release (click). | button, interaction, accessibility |
| w95-07-72 | A control responds only while the pointer is over it; leaving while pressed cancels, returning resumes. | adopt | | button, interaction |
| w95-07-73 | The hot zone depends on the control: border for a button, graphic plus label for a check box. | adopt | The whole row, label included, is the hit target for check boxes and radios. | checkbox-radio, button |
| w95-07-74 | Always label a control the user works with directly; use static text or a tooltip when there is no visible label. | adopt | | form, tooltip, accessibility |
| w95-07-75 | Define an access key for control labels. | adapt | Keyboard access by focus order and shortcuts; labels are not underlined. | form, accessibility |
| w95-07-76 | A control can have a pop-up menu for its value or help, and button 2 shows only the menu. | adapt | A context menu on a control acts on what it represents (copy value, help); a secondary click never triggers the control. | menu |
| w95-07-77 | A control's pop-up menu avoids Set, Unset, Check and Uncheck; commands apply to what the control represents. | adopt | | menu |
| w95-07-78 | Buttons start actions or change properties; the three types are command button, option button and check box. | adopt | | button, checkbox-radio |
| w95-07-79 | A command button carries out its command on release over it; pressing shows the pressed state and moves focus; leaving while pressed resets it; releasing elsewhere does nothing. | adopt | | button |
| w95-07-80 | Command buttons have access and shortcut keys; TAB and arrows move between buttons; SPACEBAR activates the focused button. | adapt | TAB moves focus; SPACE and ENTER activate; access keys left. | button, accessibility |
| w95-07-81 | A button's effect is immediate for its context: a toolbar button acts; a dialog button may start a transaction or apply and close. | adopt | | button, popover-dialog |
| w95-07-82 | A button label names the action, in menu capitalization, and shows the unavailable look when disabled. | adapt | Verb label in sentence case; disabled uses the disabled token plus the native disabled state. | button, writing |
| w95-07-83 | A button whose command needs more information ends with an ellipsis; a button that may show a message box does not. | adopt | | button, writing |
| w95-07-84 | An unfold button enlarges a secondary window to show more options and has ">>" in its label. | leave | Dawid's rule: no chevrons for expand and collapse: reveal extra options with a text button such as "More options"; the ">>" mark is a chevron. | - |
| w95-07-85 | A command button can stand for an object and its default action; button 1 runs the default, button 2 opens the object's menu. | adapt | An object button runs its default action; a secondary click opens its context menu. | button, menu |
| w95-07-86 | A button that shows a state uses the option-set appearance; its states are normal, pressed, option-set, unavailable, option-set unavailable, mixed-value and input focus. | adapt | Toggle button states: rest, hover, pressed, selected, selected disabled, mixed, disabled, focus; selected is shown with a fill and an icon, never colour alone. | button, accessibility |
| w95-07-87 | A tool-mode button shows the option-set state and the pointer changes to show the mode. | adopt | A selected tool button plus a changed cursor. | button, interaction |
| w95-07-88 | A menu button is a command button with a triangular arrow that shows a pop-up menu; it shows the pressed look while pressed and the option-set look while the menu is open. | adapt | A pull-down button with a trailing arrow icon; it keeps the selected look while the menu is open. | button, menu |
| w95-07-89 | A menu button supports press-drag-release into its menu and click to open; clicking outside or on the button closes it. | adapt | Click to open, click outside or ESC to close; press-drag is left. | button, menu |
| w95-07-90 | An option button is one choice in a group of two or more mutually exclusive choices. | adopt | | checkbox-radio |
| w95-07-91 | An option button is a small circle with a dot when set, empty when not. | adapt | A circle with a filled inner dot, in the accent colour, with the label alongside. | checkbox-radio |
| w95-07-92 | Option buttons start no action other than setting a value; double-click may also set and run the window's default command if choosing is the primary action. | adopt | A radio never submits on its own. | checkbox-radio |
| w95-07-93 | For mixed values in a selection, show all buttons of the group in a mixed look with no dot; choosing one makes it the setting. | adopt | | checkbox-radio |
| w95-07-94 | Limit option buttons to about seven, never fewer than two; for more use a list box or drop-down. | adapt | Two to five radios (Apple); above about five use a select. | checkbox-radio, select |
| w95-07-95 | An option button has a text label; use command buttons for graphic-labelled exclusive choices; multi-line labels are top aligned. | adopt | A segmented control or icon button group for graphic choices. | checkbox-radio, button |
| w95-07-96 | Option and check box labels state the value or effect, in sentence capitalization, and show when unavailable. | adopt | | checkbox-radio, writing |
| w95-07-97 | A group box can define an option group, and option labels can read relative to its label. | adapt | A group label above or beside the group, not a box frame; labels read relative to it. | checkbox-radio, form |
| w95-07-98 | An option button acts on release over the circle or label; pressing moves focus; leaving resets; releasing outside changes nothing; repeated clicks do not toggle. | adopt | | checkbox-radio |
| w95-07-99 | Option buttons have access keys; TAB or arrows navigate and choose, and an arrow both sets and focuses. | adapt | TAB enters the group, arrows move and set; access keys left. | checkbox-radio, accessibility |
| w95-07-100 | A check box is for independent on or off choices with clearly opposite states; use another control otherwise. | adopt | | checkbox-radio |
| w95-07-101 | A check box is a square with a check mark when set and empty when not. | adapt | A square box with a cut corner, never rounded; a check mark when on, a dash when mixed. | checkbox-radio, shape |
| w95-07-102 | A check box has a one-line text label; use a command button for a graphic label; multi-line labels are top aligned. | adopt | | checkbox-radio |
| w95-07-103 | Group related check boxes; any combination is allowed; one may affect other controls such as a list filter. | adopt | | checkbox-radio, form |
| w95-07-104 | For many or varying choices use a multiple selection list box instead of check boxes. | adopt | | checkbox-radio, data-table |
| w95-07-105 | A check box toggles on release over the box or label; pressing shows pressed and moves focus; leaving resets. | adopt | | checkbox-radio |
| w95-07-106 | Check boxes have access keys; TAB and arrows navigate; SPACEBAR toggles a focused check box. | adapt | TAB moves focus, SPACE toggles; access keys left. | checkbox-radio, accessibility |
| w95-07-107 | Show a mixed-value check box when a selection has differing values; clicking cycles checked, unchecked, mixed, and only when the control stands for mixed values. | adopt | Mixed shown with a dash. | checkbox-radio |
| w95-07-108 | A list box shows many choices and usually allows selecting one or more; omit unavailable choices. | adopt | | select, data-table |
| w95-07-109 | Order list entries sensibly: alphabetic for names, chronological for dates, ascending otherwise. | adopt | | data-table, select |
| w95-07-110 | A list box has no label; add a static text label in sentence case that moves focus to the list. | adopt | A visible label tied to the list by the `for` and `aria-labelledby` association. | form, accessibility |
| w95-07-111 | A disabled list box shows its label and all entries as unavailable. | adopt | | select, accessibility |
| w95-07-112 | List box width fits the average entry; for long entries widen, shorten with a middle or end ellipsis, or add a horizontal scroll bar. | adapt | Truncate with an end ellipsis plus a tooltip; middle ellipsis for paths; avoid horizontal scroll. | select, data-table, tooltip |
| w95-07-113 | Clicking an item selects it; scroll bars appear when items exceed the visible area. | adopt | | select, data-table |
| w95-07-114 | Arrow keys select and scroll; text keys match entries, sequentially within the system time-out. | adopt | Type-ahead with a short reset time-out token. | select, menu, interaction |
| w95-07-115 | Combo boxes match on the text typed, without a timing rule, at the cost of space and allowing entries not in the list. | adopt | | select, text-field |
| w95-07-116 | Disable the scroll arrow at the start or end of data; disable both when all items show; remove the bar if never needed. | adopt | Native scroll bars; no bar when content fits. | layout, select |
| w95-07-117 | Support command (Cut, Copy, Paste) and drag and drop transfers for lists whose items can be moved or copied. | adopt | | data-table, interaction |
| w95-07-118 | A single selection list box is tall enough for at least three to eight choices and always has a vertical scroll bar; when all items show, disable the arrows and fill the shaft. | adapt | Show three to eight rows in a list; the scroll bar appears only when needed. | select, data-table |
| w95-07-119 | The selected item in a single selection list is highlighted in the selection look. | adopt | A selection fill token plus a check or bold marker, never colour alone. | select, data-table, accessibility |
| w95-07-120 | Clicking selects and focuses one entry and unselects the other; the scroll bar scrolls the list. | adopt | | select |
| w95-07-121 | Single selection list keys: arrows, HOME, END, PAGE UP, PAGE DOWN and text keys navigate and select; with nothing selected, DOWN ARROW selects the first entry. | adopt | | select, interaction |
| w95-07-122 | A list of property values shows the current value highlighted; with mixed values nothing is selected. | adopt | | select |
| w95-07-123 | A drop-down list box shows the current value closed and the list on demand; it saves space but costs interaction. | adopt | | select |
| w95-07-124 | The closed drop-down is a few spaces wider than the average item; the open list shows three to eight items and is wide enough to drag into. | adapt | Width fits the longest item, with the list at least as wide as the control; three to eight visible rows. | select |
| w95-07-125 | A drop-down list opens on press of the current value or button and closes on choosing an item. | adopt | | select |
| w95-07-126 | UP or DOWN ARROW, ALT+UP or ALT+DOWN open the drop-down; arrows and text keys select; ALT+arrow, a navigation key, an access key or ESC close it keeping the selection. | adopt | ESC closes and reverts; Enter or choosing keeps the value. | select, accessibility |
| w95-07-127 | A drop-down of mixed property values shows no value in the current setting. | adapt | Show a "Mixed" placeholder. | select |
| w95-07-128 | Extended and multiple selection list boxes show three to eight items (more if the list grows with the window) and take their width from the average entry. | adapt | A multi-select list or table shows 3 to 8 rows at the row-height token before it scrolls, and takes its width from its content within the layout columns. | select, data-table |
| w95-07-129 | Extended selection supports one item or one range plus disjoint picks; multiple selection suits independent picks. | adopt | Shift-click for a range and Ctrl-click for disjoint picks. | data-table, interaction |
| w95-07-130 | Draw a multiple selection list box as a scrollable list of check boxes, with flat check boxes, so it looks different from an extended selection list. | adopt | A checklist of rows with check boxes. | checkbox-radio, data-table |
| w95-07-131 | A list view control shows items as an icon and a label in four views: Icon, Small Icon, List, Report. | adapt | Offer list (rows) and grid (icons) views of the same data table. | data-table, images |
| w95-07-132 | A list view supports icon alignment, selection, sorting, label editing and drag and drop. | adopt | | data-table, interaction |
| w95-07-133 | Use list views for objects that read as icons and give them pop-up menus. | adopt | | data-table, menu |
| w95-07-134 | List view selection works as in folder windows: click, region selection, contiguous and disjoint selection, arrow and text keys. | adopt | | data-table, interaction |
| w95-07-135 | A list view can show state graphics such as check boxes next to items. | adopt | | data-table, checkbox-radio |
| w95-07-136 | A tree view shows a hierarchy as an indented outline with expand and collapse buttons. | adapt | An indented outline; a click on the row opens or closes it, with no +/- button. | nav-item, data-table |
| w95-07-137 | Tree items can have icons, with different icons expanded and collapsed, and state graphics. | adapt | Icon per item type; the open and closed folder icon pair; check boxes for state. | nav-item, icons |
| w95-07-138 | Draw hierarchy lines and expand and collapse buttons in a tree because they make the outline easier to read. | leave | Dawid's rule: no chevrons for expand and collapse: the row click opens it, and indent shows depth; +/- boxes are left. | - |
| w95-07-139 | Tree keys: UP and DOWN move between items; LEFT and RIGHT move along a branch; RIGHT expands; text keys match with timing. | adopt | | nav-item, accessibility |
| w95-07-140 | In a dialog with a tree or list, the default button must match the double-click or ENTER action. | adopt | | popover-dialog, data-table |
| w95-07-141 | Text fields have no label of their own; add a static text label in sentence case, which moves focus to the field. | adopt | A visible label above the field, tied by the `for` attribute. | text-field, form |
| w95-07-142 | Validate restricted input immediately by ignoring bad characters, showing the value is invalid, or both. | adapt | Show an inline error with icon plus word on blur or as typed; do not silently drop keystrokes. | text-field, inline-message, form |
| w95-07-143 | A text box edits single or multiple lines; the border is optional but normal in a toolbar or secondary window. | adapt | A 1 px bordered box for text fields; multi-line is a text area. | text-field |
| w95-07-144 | A standard text box has insert and delete, optional wrap, one font for the whole control. | adopt | | text-field |
| w95-07-145 | A read-only text box is selectable and shows a different background. | adopt | A read-only field uses the sunken fill and keeps its text selectable. | text-field |
| w95-07-146 | Text boxes support navigation and selection; a single line scrolls horizontally; multiple lines scroll in both directions. | adopt | | text-field |
| w95-07-147 | Limit the number of characters accepted where it suits the context. | adopt | A max length with a visible count. | text-field, form |
| w95-07-148 | Auto-exit moves focus when the last character of fixed-length input is typed; use sparingly. | adapt | Only for segmented codes (verification code), never to skip ahead in ordinary forms. | text-field, form |
| w95-07-149 | A rich-text box adds font and paragraph formatting per character, printing and OLE embedding. | leave | outside the desktop-only scope: OLE embedding and print support are programming interfaces; formatted text editing is out of the component set. | - |
| w95-07-150 | A combo box combines a text box and a list; typing scrolls to the nearest match and choosing replaces the text and selects it. | adopt | | select, text-field |
| w95-07-151 | In a combo box UP and DOWN ARROW move only in the list; LEFT and RIGHT work only in the text box. | adopt | | select, text-field |
| w95-07-152 | A drop-down combo box is a compact combo box whose list opens from a button; the button toggles the list; choosing or clicking elsewhere closes it. | adopt | | select, text-field |
| w95-07-153 | A drop-down combo box has a static text label and access key; UP, DOWN, ALT+UP, ALT+DOWN open it; navigating away closes it keeping the selection unless Cancel is pressed; ESC closes it. | adapt | Label above; arrows open it; ESC closes and reverts; access key left. | select, text-field |
| w95-07-154 | A spin box is a text box with an up-down button pair for discrete ordered values. | adapt | A stepper beside a number field; the up button adds one unit. | text-field |
| w95-07-155 | In a spin box, clicking sets focus to the text box; the user may type or step by the unit the control defines. | adopt | | text-field |
| w95-07-156 | The top button of a spin box increases by one unit and the bottom decreases; wrap around at the ends; explain ambiguous cases like dates. | adapt | Up adds, down subtracts; no wrap-around for numbers; use a date picker for dates. | text-field |
| w95-07-157 | A spin box has a label and access key; TAB reaches it; UP and DOWN ARROW change the value. | adapt | A number field with step buttons: it has a visible label, Tab reaches it, and Up and Down arrows step the value; no access-key letter (see w95-04-15). | text-field |
| w95-07-158 | One set of spin buttons can step several related text boxes (hours, minutes, seconds), affecting the focused one only. | adopt | | text-field |
| w95-07-159 | A static text field shows read-only, unselectable text, such as path, page number, key states, time and date; the application can update it. | adapt | Status text in a status bar; keep it selectable on the web where it helps copying. | text-styles, status-label |
| w95-07-160 | Static text can label other controls and pass focus to the associated control. | adopt | | form, text-field |
| w95-07-161 | End a control label with a colon. | adapt | Apple style ends with a colon; this system uses sentence-case labels with no colon, as the form page defines. | form, writing |
| w95-07-162 | A shortcut key input control captures a key combination for custom shortcuts, with invalid keys excluded and a default modifier. | adapt | A key-capture field that shows the combination as key caps and rejects reserved keys. | text-field, interaction |
| w95-07-163 | A shortcut key input control has a static label and access key, and TAB reaches it. | adopt | | text-field |
| w95-07-164 | A group box is a labelled rectangular frame around a set of controls; it takes no input. | adapt | A labelled fieldset group in a panel with a divider or heading; no frame box with a cut label. | form, panel |
| w95-07-165 | Option labels in a group box read relative to the group label; sentence case. | adopt | | form, checkbox-radio |
| w95-07-166 | A column heading control shows headings above columns, divided into parts, with text and a sort direction graphic, aligned left, right or centred. | adapt | Sortable headers with text plus an arrow icon; numbers right aligned, text left aligned. | data-table |
| w95-07-167 | Heading parts can act as buttons for sorting; button 2 on a part shows a menu such as Sort Ascending and Sort Descending. | adopt | | data-table, menu |
| w95-07-168 | Dragging the division between heading parts sets column widths; double-clicking a division may auto-size the column. | adopt | | data-table |
| w95-07-169 | A tab control divides one window into logical pages. | adopt | | tabs |
| w95-07-170 | Tab labels can be text, graphics or both; sized to the label or fixed width; system font; menu capitalization; graphic-only tabs need tooltips. | adapt | Sentence case; text labels preferred; an icon-only tab has a tooltip and an accessible name. | tabs, tooltip, writing |
| w95-07-171 | Use one row of tabs; avoid multiple rows or scrolling tabs; consider sets of pages instead. | adopt | | tabs |
| w95-07-172 | Clicking a tab switches to it and moves focus; LEFT and RIGHT ARROW move between tabs; CTRL+TAB switches. | adopt | | tabs, accessibility |
| w95-07-173 | On a page switch, focus may go to a control on the page, otherwise it stays on the tab. | adopt | Focus stays on the tab; ARROW keys move between tabs and TAB enters the panel. | tabs, accessibility |
| w95-07-174 | A property sheet control gives tabbed property pages and can become a wizard with Back, Next or Finish and Cancel in place of OK, Cancel and Apply. | adapt | A settings panel with tabs and OK, Cancel, Apply; wizard steps show a step count and Back, Next and Finish. | tabs, popover-dialog, form |
| w95-07-175 | Use scroll bar controls only to scroll; use a slider or spin box to set values. | adopt | | form, layout |
| w95-07-176 | A scroll bar control disables its arrows at the data limits unless the structure goes further. | adopt | | layout |
| w95-07-177 | Avoid giving a scroll bar control the input focus; make the scrollable area scroll by keyboard itself. | adopt | | layout, accessibility |
| w95-07-178 | Use a slider for a continuous value such as volume or brightness; it has a bar and an indicator that shows and changes the value. | adopt | | form |
| w95-07-179 | A slider has a static label, optional scale text, and options for orientation, size, increments and tick marks. | adopt | | form |
| w95-07-180 | Drag the slider indicator or click the bar to jump; TAB reaches it; arrow keys move it. | adopt | | form, accessibility |
| w95-07-181 | A progress indicator shows percent complete as a bar filling left to right for lengthy operations. | adopt | | progress |
| w95-07-182 | A progress indicator is non-interactive; explanatory text goes outside the control. | adopt | | progress |
| w95-07-183 | Use progress as feedback for long operations or background processes in addition to the pointer; choose message box or status bar by how modal the operation is. | adapt | A bar in a dialog for modal work and in the status bar for background work; with a percentage in words as well as the fill. | progress, messages |
| w95-07-184 | A tooltip is a small pop-up with descriptive text shown after a short time-out over a control. | adopt | | tooltip |
| w95-07-185 | A tooltip is removed when the user clicks the control or moves the pointer off. | adopt | | tooltip |
| w95-07-186 | Show a tooltip at the lower right of the pointer, kept on screen; for text boxes, centred under the control. | adapt | Below the control, flipping above where there is no room (the system's tooltip rule). | tooltip |
| w95-07-187 | A well is a field for choosing graphic values (colour, pattern, image) grouped like option buttons, with a selection border on the set value. | adapt | A swatch group in which the chosen swatch carries a check and a 2 px border; each swatch has a name. | checkbox-radio, colour |
| w95-07-188 | Wells work like option buttons: a click sets the value; a group label with access key; TAB reaches the group; arrows move between values. | adopt | | checkbox-radio, accessibility |
| w95-07-189 | Pen controls: a writing tool button in text boxes and combo boxes. | leave | outside the desktop-only scope: pen input. | - |
| w95-07-190 | Boxed edit controls give a discrete character entry area with selection and action handles and correction by overwriting. | leave | outside the desktop-only scope: pen handwriting input. | - |
| w95-07-191 | Ink edit controls draw ink with optional grid, scroll bars and border, tap and lasso selection, and an action handle menu. | leave | outside the desktop-only scope: pen input. | - |
| w95-07-192 | An Eraser button works as a spring-loaded mode that reverts when the pen lifts. | leave | outside the desktop-only scope: pen input. | - |
| w95-07-193 | A toolbar is a panel of controls for quick access to specific commands; variants are ribbons, tool boxes and palettes. | adopt | A toolbar row in the top bar or a panel. | top-bar, panel |
| w95-07-194 | A status bar at the bottom of a window shows the state of what is viewed and context such as key states, plus menu or toolbar button descriptions; it is mostly read-only. | adopt | A status bar below the content with read-only text. | app-shell, status-label |
| w95-07-195 | Toolbar controls are reached by mouse, shortcut keys or access keys; unlabelled controls reduce access key use; the menu bar gets a key if it already uses it. | adapt | Toolbar buttons are in the tab order; shortcuts are global; access keys left. | top-bar, interaction |
| w95-07-196 | Property controls in a toolbar apply to the current selection at once, unless they need further input. | adopt | | top-bar, button |
| w95-07-197 | Give every unlabelled toolbar or status bar control a tooltip. | adopt | | tooltip, top-bar |
| w95-07-198 | Make toolbars and status bars user configurable: show or hide them, change or rearrange elements. | adapt | Show or hide the toolbar and status bar; rearranging is left. | top-bar, app-shell |
| w95-07-199 | Provide toolbar buttons in at least two sizes, 24 by 22 and 32 by 30 pixels, holding images up to 16 by 16 and 24 by 24 pixels, with a property sheet to switch. | adapt | One toolbar button height token at 1440 px with a 16 px icon; a size choice is left. | button, icons, spacing |
| w95-07-200 | Toolbars are docked by default at the edge of their window or pane and movable to another edge or into a palette window. | leave | outside the desktop-only scope: dockable and floating toolbars. | - |
| w95-07-201 | To undock, drag from the blank area of the toolbar; dock on release inside an edge hot zone, otherwise show a palette window; redock by dragging the palette title bar. | leave | outside the desktop-only scope: dockable toolbars. | - |
| w95-07-202 | While dragging a toolbar show a dotted outline, switching to the docked shape in a hot zone; allow resizing and docking several side by side. | leave | outside the desktop-only scope: dockable toolbars. | - |
| w95-07-203 | In configurable bars, put no control whose function is not available elsewhere, and keep position, size and state for the next opening. | adopt | Every toolbar action also exists as a menu command; remember toolbar state. | top-bar, interaction |
| w95-07-204 | The system toolbar and status bar controls provide docking, a customization dialog, and desktop toolbars. | leave | outside the desktop-only scope: system controls and desktop toolbar programming interfaces. | - |
| w95-07-205 | A status bar may include a size grip; hide the scroll bar corner grip while it shows and restore it when the status bar is hidden. | leave | outside the desktop-only scope: the resize grip is window-frame behaviour. | - |
| w95-07-206 | Use the standard toolbar button images only for their stated function, so users transfer learning; follow system control conventions for new ones. | adopt | A fixed icon set from the icons page; each icon keeps one meaning. | icons, button |
| w95-07-207 | Standard toolbar images exist for New, Open, Save, Print, Print Preview, Undo, Redo, Cut, Copy, Paste, Delete, Find, Replace, Properties, Bold, Italic, Underline, What's This?, Show Help Topics, Open parent folder, View as large icons, small icons, list, details, Region selection and the pen Writing and Eraser tools. | adapt | The system icon set covers the common functions; View as list and grid are used; What's This?, pen tools and region selection are left. | icons, top-bar |
