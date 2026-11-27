---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: Microsoft Windows User Experience: Chapter 8 Menus, Controls, and Toolbars
document: windows-1999
chapters:
  - Chapter 8 Menus, Controls, and Toolbars
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 161-227 (printed pages 139-205)
read: in full
---

# Chapter 8 Menus, Controls, and Toolbars (Windows 1999)

## What it covers
The chapter covers the interactive parts of a window: menus, controls, toolbars and status bars. Its sections run: Menus (menu bar and drop-down menus, common drop-down menus, shortcut menus, common shortcut menus, cascading menus, menu titles, menu items, text and shortcut keys), Controls (buttons, option buttons, check boxes, list boxes and their kinds, text fields and their kinds, other general controls such as column headings, date picker, group box, progress indicator, scroll bar, slider, tabs, ToolTips, balloon tips, WebBrowser), and Toolbars and Status Bars. The real chapter title matches the given heading. The chapter starts on PDF page 161; PDF page 228 is blank.

## Principles
- Menus make commands visible and discoverable, so people recognise them instead of remembering them.
- Each control has one appearance and operation for one kind of interaction. Do not invent your own control where a system control does the job; if you must, follow the conventions of the system controls.
- Controls tell the user when they need input and when they are activated. A control acts on release, not on press, unless it auto-repeats.
- Label every control that the user works with directly.
- Keep a path to every feature that does not depend on a toolbar or status bar; toolbars are optional and can be hidden.
- Let users configure toolbars and status bars, and remember their choices.
- Avoid hidden behaviour: menu items that change with a modifier key hide functions from most users.

## Rules and values
### Menus
- Menus list the commands available. Types: drop-down menus, shortcut menus and cascading menus.

### The Menu Bar and Drop-Down Menus
- The menu bar is a strip across the top of the window directly under the title bar (Figure 8.1: File, Edit, View, Insert, Format, Help). It holds menu titles; each title opens a drop-down menu of menu items.
- The contents depend on the application's functions and the user's context. Users may be allowed to configure the menu structure.
- A drop-down menu is a panel with items in one column. Avoid multiple columns and scrolling menus; the system supports them but they add complexity.

### Drop-Down Menu Interaction Using the Mouse
- Clicking a menu title with the primary button highlights the title and opens its menu. The menu tracks the pointer, highlighting each item under it. Clicking an item chooses its command and the system closes the menu.
- In the menu bar the user may also press the button and drag into the menu; releasing over an item chooses it and closes the menu. This is efficient but document the click method instead.
- Pressing, moving off the menu and releasing closes the menu. Moving back onto the menu before release resumes tracking. Clicking the title again or pointing at another title also closes the menu.

### Drop-Down Menu Interaction Using the Keyboard
- Alt (or F10) activates the menu bar. Pressing an alphanumeric key with Alt held, or after Alt is released, opens the menu whose access key matches (not case sensitive).
- With the bar active, Left Arrow and Right Arrow move focus to the previous or next menu title and wrap at the ends; Enter opens the menu. With a menu open, Left Arrow and Right Arrow highlight the next menu in that direction, unless the menu has several columns, in which case they move to the next column first.
- With no menu open, Alt then Up Arrow or Down Arrow in the menu bar opens a menu. In an open menu these keys move to the next item and wrap at top and bottom; in a multi-column menu they wrap into the next column first.
- Alt or F10 then Spacebar shows the window shortcut menu.
- Alt closes a drop-down menu and deactivates the menu bar. Esc closes only the current level: the first Esc closes the drop-down but leaves the title highlighted; the second Esc removes the highlight, deactivates the bar and returns focus to the content. Choosing an item also closes the menu.
- Shortcut keys assigned to commands run the command at once. You can also highlight the title of the menu holding the command, without opening the menu.

### Common Drop-Down Menus
- Not required in every application, but follow these conventions when you use them.

### The File Menu
- Holds primary operations on a file: commands such as New, Open, Save, Send To and Print. These also appear on the shortcut menu of the title bar icon.
- If you support Exit, put it at the bottom of the File menu after a separator. Exit closes all open windows and files and stops processing. If the object stays active when its window closes (a folder, a printer), use Close instead of Exit.

### The Edit Menu
- General editing commands: the transfer commands Cut, Copy and Paste, embedded and linked (OLE) object commands, and the following if supported.

| Command | Function |
|---|---|
| Undo | Reverses last action |
| Redo | Redoes the last undo action |
| Find and Replace | Searches for and substitutes text |
| Delete | Removes the current selection |

- Also put these commands on the shortcut menu of the selected object.

### The View Menu
- Commands that change the view of the data in the window, not the data: Zoom, Outline, and commands that show or hide interface elements such as Show Ruler or Show Status Bar. Also put them on the shortcut menu for the window or pane.

### Help Menu
- Commands that give access to Help. Include a Help Topics command (opens the HTML Help Viewer), or individual commands for pages such as Contents, Index and Find Topic. Other assistance commands can go here.
- To show copyright and version information, include an About application name command that shows the name, version number, copyright and other information in a dialog box or as a copyright page of the main executable's property sheet. Do not use an ellipsis on it, because no further input is needed; ellipses mean more user input is required.

### Shortcut Menus
- Support shortcut menus (also context or pop-up menus) even with a menu bar. They appear at the pointer, so no travel to a menu bar or toolbar; they hold only commands for the object and its context; they need no permanent screen space (Figure 8.2: a shortcut menu with a default item in bold, a command with an ellipsis for further input, a Send To item with a cascading submenu, Cut, Copy, Paste, Create Shortcut, Delete, Rename and Properties).
- Include only commands that apply to the selected object(s) and context, not commands grouped by function. A text selection menu can have move, copy, and access to font and paragraph properties.
- Keep length and depth (submenus) as small as possible; limit items to common, frequent actions. For many properties, offer one Properties command that opens a property sheet.
- The container of a selection usually supplies the shortcut menu; commands can come from both the object and its container (a file in a folder gets transfer commands from the folder). Embedded and linked objects follow the same rule.
- Avoid a shortcut menu as the only route to an operation. Items need not be limited to commands also found in drop-down menus; you can add frequent commands usually found in a secondary window, such as a property setting.
- Order of commands:
  - The object's primary commands first, for example Open, Play and Print.
  - Transfer commands next, in the order Cut, Copy, Paste and other specialised Paste commands.
  - Other commands the object supports (from the object or its context).
  - What's This? when supported.
  - Properties, when present, last.
  - Separators between groups.

### Shortcut Menu Interaction
- The secondary button on an object opens it. On button press, if the object under the pointer hot spot is not selected, select it. On release, show the menu to the right of and below the hot spot, adjusted so the screen edge does not clip it.
- If the pointer is over an existing selection, show the menu for that selection. If it is outside the selection but within the same selection scope, make a new selection there (usually replacing the current one in that scope) and show its menu. If it is over a non-selectable area inside the container of the items (white space between icons in a folder), show the container's shortcut menu.
- Close the menu on a primary click outside it or Esc, or on a secondary click in another window.
- You can support shortcut menus for objects selected implicitly or not selectable, such as scroll bars or status bar items. For controls, include commands for what the control represents rather than the control: a scroll bar menu has Beginning of Document, End of Document, Next Page, Previous Page. When the control stands for itself (forms or window design environment), commands may apply to the control (move, copy).
- Keyboard: Shift+F10 and the Application key (on keyboards with Windows keys). Access keys, arrow keys, Enter and Esc work as in drop-down menus. Avoid shortcut keys inside shortcut menus, for space and readability.
- When keyboard focus is on a selectable item (an item in a list view), Shift+F10 or the Application key shows the menu for the selected item(s), which may not be the focused item. With nothing selected, it shows the container menu (the usual way to reach a container's menu).
- If focus is on an object that does not support selection (a command button), it shows the menu for the object with the focus.

### Common Shortcut Menus
- Which shortcut menus you include depends on your objects and context.

### The Window Shortcut Menu
- The menu associated with a window, also called the system or Control menu. Do not confuse it with the Window drop-down menu in MDI applications. A primary window's menu has Close, Restore, Move, Size, Minimize and Maximize.
- You may add commands that apply to the window or view: Split to divide into panes; a view command such as Outline; commands that add, remove or filter elements such as Show Ruler; commands that open subordinate views in secondary windows such as Show Color Palette.
- A secondary window's menu usually has Move and Close, plus Size if resizable. Palette windows can have Always on Top (always on top of the parent window and other secondary windows).
- The user opens it by a secondary click anywhere in the title bar except the title bar icon. A secondary click on the icon shows the object menu. If you give the icon no shortcut menu, do not show the window menu there. Alt+Spacebar, or Alt then Up Arrow and Down Arrow past the first or last entry in the menu bar, also opens it. Clicking the icon with the primary button also does (compatibility; do not document).

### Icon Shortcut Menus
- A menu shown for an icon holds the operations of the object the icon represents. Show it on a secondary click, or select the icon and press Shift+F10 or the Application key.
- The container application supplies it (the system for desktop or folder icons; your application for OLE embedded or linked objects in its documents). The container fills in transfer commands and commands registered by the object type (a New command that generates a new data file).

| Application file icon command | Meaning |
|---|---|
| Open | Opens the application |
| Send To | Submenu of destinations from the system Send To folder |
| Cut | Marks the file for moving, registers it on the Clipboard |
| Copy | Marks the file for duplication, registers it on the Clipboard |
| Paste | Tries to open a file on the Clipboard with the application |
| Create Shortcut | Creates a shortcut icon to the application |
| Delete | Deletes the application file |
| Rename | Lets the user edit the file name |
| Properties | Shows the file's properties |

| Document or data file icon command | Meaning |
|---|---|
| Open | Opens the file's primary window using the registered application |
| Print | Prints on the default printer using the registered application |
| Quick View | Shows the file using the registered viewer |
| Send To | Submenu of destinations from the Send To folder |
| Cut | Marks the file for moving, registers it on the Clipboard |
| Copy | Marks the file for duplication, registers it on the Clipboard |
| Delete | Deletes the file |
| Rename | Lets the user edit the file name |
| Properties | Shows the file's properties |

- Except Open and Print, the system supplies these for icons in system containers. If your application supplies its own containers for files, supply them yourself. Open and Print need registering in the system registry. You can register more, for example Quick View and What's This?.
- The title bar icon shows the same object as the icon that is opened. Give an application icon in the title bar the same commands as the opened icon, except commands that cannot apply while the window is open, and replace Open with Close. A document icon in the title bar uses the file icon's commands, with Open replaced by Close and Save added if edits must be saved.

### Cascading Menus
- A cascading (hierarchical, child) menu is a submenu of a menu item. The cue is a triangular arrow beside the parent item's label.
- Use them for more choices without more space in the parent menu, or to show related objects. They add complexity: use sparingly, minimise levels (ideally one submenu) and avoid them for frequent, repetitive commands.
- Alternatives: a secondary window for independent settings (set several options with one invocation), or toolbar entries for common options (do not overload the toolbar, and never make a toolbar the only way to reach a feature; common features also need a menu or keyboard shortcut).
- A cascading menu opens when the pointer rests on the parent item for a short time-out, so browsing does not open it. If the pointer moves to another item after it opened, it stays open for a brief time-out, so the user can drag an item from the parent menu onto an entry in the submenu.
- With the keyboard there is no delay in opening or closing; the submenu opens immediately when its parent item is chosen.

### Menu Titles
- All drop-down and cascading menus have a title: the entry in the menu bar, or the name of the parent menu item. It stands for the whole menu and should show the purpose of all items.

### Menu Items
- Items can be text, graphics (icons) or both. Graphics-only or owner-drawn menus without keyboard access are not recommended and may be inaccessible.
- The format gives cues about the effect (Figure 8.3: command, check box item, option button item, separators, default item, cascade item).
- Group related items with a separator, a single line across the menu width. Do not use a menu item as a separator (Figure 8.4).
- Always show which items apply: disable or remove an item that does not apply. Leaving it enabled and answering with a message box is poor feedback.
- Better to disable than remove, for stability. Remove it if it is no longer or never relevant: a menu listing open files loses the item for a file that closes or is deleted.
- If all items in a menu are disabled, disable the menu title. A disabled item or title can still be browsed to or chosen: give a status bar message, balloon tip or other context help saying the command is unavailable and why. Show a status bar message when focus moves to the item.
- The system draws disabled items. If you draw your own, follow the Chapter 14 visual rules and check the colours of the current system settings.

### Types of Menu Items
- Most items act when chosen. If a command needs more information from the user, end it with an ellipsis (...). Save As has one because it is not complete until the user gives or confirms a name. Not every command that opens a window needs an ellipsis.
- Items can also switch a mode, set a state or property: choosing a tool or view item changes to that state; a property item changes the property.
- Independent settings are the menu version of check boxes (Bold and Italic can both apply). Show a check mark left of the item when the state applies (Figure 8.5).
- Interdependent settings are the menu version of option buttons (Left, Center, Right alignment; one at a time). Show an option button mark left of the chosen item (Figure 8.6).
- For two opposite states of a setting (present or absent), use a check mark when it applies: a bold selection has a check next to Bold; normal text has none. For mixed states in a selection, show no check mark.
- If the two states are not obvious opposites (Full Duplex and Empty Duplex is a bad guess), name both: Full Duplex and Half Duplex, not a check mark. Related states:
  - If the menu has room, list both states as individual interdependent items, grouped by separators, so users see both at once.
  - If there is not room, use one item whose name changes to the action after choosing; it names the state after the choice, not the current state. Where possible use the same access key for both names (D for Full Duplex and Half Duplex). Weigh the trade-offs; it is harder to find.
- Avoid items that change with a modifier key state; this hides functions from most users.
- A default menu item is the choice supported by a shortcut such as double-click or drag and drop. If an icon's default command is Open, make it the default item. If the default drag-and-drop operation is Copy, make Copy the default item on the shortcut menu for a secondary-button drag. The system shows the default item in bold.

### Menu Item Labels
- Give each item descriptive text or a graphic label. Even with a graphic, consider text too, or an option to show text instead of or with the graphic. Text gives direct keyboard access and serves more users. With graphics, verify the label is reachable by automation and accessibility utilities.

### Menu Text
- Use unique menu title text across the menu bar and unique item names within a menu. Item names may repeat in different menus for similar or related actions.
- Keep command text brief but clear; long names are hard to scan. Use single words for menu bar titles; multi-word titles or titles with spaces can read as two single-word titles. Do not make artificial compounds like Fontsize.
- Choose one character of each title or item as its access key, shown underlined for menu titles (Figure 8.7). Make access keys unique across the menu titles, since a shared key removes direct access to a menu.
- Use book title capitalization: capitalise the first letter of every word except articles, conjunctions and prepositions not at the start or end of a multi-word label. Right: New Folder, Go To, Select All, Table of Contents.
- Avoid formatting individual items with different font properties; they clutter, and underlining hides access keys. If you use special formatting, also offer the option to show system-font elements in normal text.
- Use verbs or verb and noun phrases for commands that act. Use nouns for items that stand for an object or group (Headings, Revisions).

| If the menu title is | Use | Example |
|---|---|---|
| A verb | A noun or noun phrase | Insert menu: Text, Table, Picture |
| A noun | A verb or verb phrase | Table menu: Insert Table, Select Row, Insert Column |

### Shortcut Keys in Menu Items
- If a command has a keyboard shortcut and is in a drop-down menu, show the shortcut beside the item, aligned with other shortcuts: left-aligned at the first tab position after the longest item that has a shortcut. Do not align with spaces (proportional font, changeable menu font).
- Match key names to the keycaps: Ctrl+key (not Control+key, CONTROL+key or ^+key) and Shift+key; function keys as Fn, where n is the number.
- Avoid shortcut keys on shortcut menus: they are already a shortcut form, used mostly with the mouse, and are easier to scan without them.

### Controls
- Controls are graphic objects that stand for properties or operations of other objects. Some show and edit values; others start commands. Each has its own appearance and operation. Avoid your own controls where system controls give the function; follow system conventions when you must.
- Controls give feedback on when they need input and when they are activated. With the mouse, a control shows it is selected when the button is pressed, and is not activated until release unless it auto-repeats.
- Controls respond only while the pointer hot spot is over the control. If the pointer leaves while the button is down, the control stops responding; moving back resumes. The hot zone depends on the type: for buttons and scroll bars it is the visible border; for others, such as check boxes, it includes the graphic and label.
- Label every control the user works with directly, using the capitalization style for that control. Without a built-in label, use a static text field or a ToolTip. A static text label may need a colon for screen readers.
- Define an access key for a text label for direct keyboard access; use consistent access keys for common commands.
- Controls can have shortcut menus (for transferring the value with Copy and Paste, or for context Help). The secondary click only shows the menu; it does not activate the control. The menu is defined by what the control represents, not by the control: avoid Set, Unset, Check, Uncheck. The exception is a form design or window layout context where commands apply to the control.

### Buttons
- Buttons start actions or change properties. Three kinds: command buttons, option buttons, check boxes. Toolbar, taskbar, title bar, spin box and scroll bar buttons are not exposed as button controls but generally work like command buttons.

### Command Buttons
- A command button (push button) runs an action when clicked. Usually rectangular with a text, graphic or combined label (Figure 8.8: OK and Cancel).

### Command Buttons (Interaction)
- On press, the input focus (a dotted rectangle) moves to the button and it shows the pressed state. If the pointer leaves with the button held, it returns to normal but keeps the focus rectangle; moving back makes it pressed again.
- On release with the pointer on the button, the command runs. If the pointer is off the button on release, nothing happens.
- Define access keys and shortcut keys; Tab and arrow keys navigate to or between command buttons. Spacebar activates a focused button: on press the pressed state, on release it activates. Esc before releasing Spacebar returns it to the unactivated state with focus kept.
- The effect is immediate and depends on context: in a toolbar, the action; in a dialog box it may start a transaction in the window or apply one and close the window.
- A command button may stand for an object and its default action: the taskbar button runs the object's default command on a primary click and shows the window shortcut menu on a secondary click.

### Command Buttons (Label Appearance)
- The label describes the button's action. Aim for the shortest label; one word is best. If possible use text that makes sense out of context (when a user hears only the label).
- Text labels use book-title capitalization. An ellipsis (...) shows the action needs more information. A button that expands the window to show more information ends with » (Figure 8.9: Define Custom Colors >> beside OK and Cancel).
- A button that opens a menu directly shows a triangular arrow like cascading menu titles (Figure 8.10: closed and opened menu button). It behaves like a drop-down menu: opens on click or press, supports arrow keys and drag onto the menu, highlight tracks the pointer, and the menu closes on a click on an item or outside.
- A button shows feedback on press and returns to the normal up state on release.

| Command button appearance | State |
|---|---|
| OK | Normal appearance |
| (sunken) | Pressed appearance |
| (dotted rectangle in the label) | Input focus appearance |
| (bold outline) | Default appearance |
| (greyed label) | Unavailable appearance |

- You can use a command button for a mode, tool or property value, but a toolbar button is better; it supports the states. If you use a command button, behave like toolbar buttons.

### Command Buttons (Instructional Text)
- Say click: "To continue, click Next."

### Option Buttons
- An option button (radio button) is one choice in a small set of mutually exclusive choices. Always group them in sets of two or more (Figure 8.11: Read-only, Read and write, Depends on password).
- Keep the set to a small number, typically seven or fewer, never fewer than two. More choices: use a single-selection list box or drop-down list box. For option buttons in a toolbar use the toolbar control's button support.

### Option Buttons (Interaction)
- Small circles; a set choice shows a dot in the middle; the others are empty.
- Avoid using option buttons to start an action other than setting an option or value. One exception: if choosing an option is the window's primary action, double-click may set it and run the default command of the window.
- When values are mixed for a property, show all buttons of the group in the mixed-value appearance: all without a dot (Figure 8.12: Left, Right, Center). Choosing any one then sets the group and the others stay empty.
- With the mouse: click the circle or its label. On press, focus moves to the label and the button shows its pressed state; leaving before release restores the look but keeps focus; the option is set on release over the control. Repeated clicks do not toggle; choose another value to change or restore a setting.
- Assign access keys to labels. Support Tab or arrow keys. Access keys or arrow keys move the focus to an option and select it. Tab moves to the first option of a group without setting it; Spacebar sets it; arrow keys move to and set an option in the group; Ctrl with arrow keys moves focus within the group without setting.

### Option Buttons (Label Appearance)
- Label every option button with the value or effect of the choice; show unavailable through the label appearance. Use sentence-style capitalization (first word and proper nouns). Write a phrase, not a sentence; no ending punctuation (Figure 8.13: Reconnect sessions disconnected: From any client, From previous client only).
- Use graphic labels for exclusive choices only through toolbar or command buttons.
- Write parallel labels of about equal length. For multi-line labels, align the top of the text with the option button unless context needs another orientation.
- Avoid repeating words across option labels.
- A group box can mark the group; label the options relative to the group box label (group Alignment: Left, Right, Center).
- If an option button labels the control that follows it, end the label with a colon (Figure 8.14: Maximum connections:).

### Option Buttons (Instructional Text)
- Say click: "Click Left."

### Check Boxes
- A check box is an independent or non-exclusive choice. Use it only when both states are opposites and unambiguous; otherwise use option buttons or another single-selection control. If printing to the printer is understood as the opposite of Print to file, a check box fits; if not, list both with option buttons.
- Three states: checked (value set), cleared (not set), mixed value (set for some but not all of the selection).
- A square box with a label; a check mark when set, empty when not (Figure 8.15).
- Limit the number of check boxes as with option buttons. For many choices use a multiple-selection list box or list view. For check boxes in a toolbar use the toolbar button support.

### Check Boxes (Interaction)
- Clicking the box or its label with the primary button selects it and toggles its state. On press, focus moves to it and it shows pressed. Leaving before release restores the look but keeps focus; the state changes only on release over the box or label.
- Define access keys for labels; Tab and arrow keys may navigate. In a dialog box, Spacebar toggles a focused check box.
- A property with multiple values (text partly bold) shows the mixed-value appearance (Figure 8.16). On a click or Spacebar from mixed: the first click sets it (checked, value set for all in the selection); the next toggles to cleared; a third returns to mixed (all elements keep their original values). This three-state toggling happens only for a control that stands for a mixed set of values.
- Group related check boxes; grouping does not stop any combination of on and off.
- A check box can affect other controls, for example filter a list (Figure 8.17: U.S. cities only). For a large or variable number of choices use a multiple-selection list box. Controls that depend on a check box state follow it in the tab order, especially if the check box can make them unavailable.

### Check Boxes (Label Appearance)
- Label each check box with the value or effect of the choice; the label also shows when the control is unavailable. Usually text; sentence-style capitalization, no ending punctuation. For a non-exclusive choice with only a graphic label use a toolbar or command button.
- Use a single line for easier reading; for multiple lines align the top unless context says otherwise.
- Write parallel labels of about equal length. If the label also labels the following control, end it with a colon (Figure 8.18: Create a computer account in this domain:).

### Check Boxes (Instructional Text)
- Say select and clear: "To add a component, select its check box. To remove the component, clear the check box."

### List Boxes
- A list box shows a list of choices (text, colour, icons or other graphics), and in most cases supports selecting one or more.
- Best for large numbers of choices that vary in number or content. Omit a choice that is not available (a point size not available for the current font).
- Order entries to help browsing: names alphabetical, dates chronological. With no natural order, use ascending or alphabetical (0-9, A-Z). Separate controls or menu items can change the sort or filter.

### List Boxes (Interaction)
- A click selects an item. Multiple selection depends on the box type. Scroll bars appear when the number or width of items exceeds the visible area.
- Arrow keys select and scroll. Text keys select the match on the initial character of the first word in an entry, scrolling if needed to keep the selection visible; further presses continue matching.
- Timing-based sequential matching: each key within the system time-out moves focus to the next item matching the typed characters. At the time-out, matching resets to the first character of the first word. If focus is already on a match and several entries match, it moves to the next match ("properties" then "proposal" with the P key pressed twice).
- Combo boxes and drop-down combo boxes match by the characters typed in their text box; this needs no timing but takes more space and may let users type entries not in the list.
- When the list scrolls to its start or end, disable the matching scroll arrow. If all items are visible, disable both arrows. If the box can never hold more items than fit, remove the scroll bar.
- Consider supporting Cut, Copy, Paste and drag and drop to and from the list (the list view control does this automatically).

### List Boxes (Label Appearance)
- A list box has no label of its own; add one with a static text field for a description and keyboard access. Sentence-style capitalization, ending with a colon (Figure 8.19: Select flavor:).
- Keyboard access moves focus to the list box, not to the label. When a list box is disabled, show its label as unavailable, and if possible show all entries as unavailable.
- Use sentence-style capitalization for the items. The width should fit the average entry. If not practical, one or more of: make the box wide enough that visible parts of entries can be told apart; use an ellipsis in the middle or at the end of long entries, keeping the distinguishing parts (for paths, start and end: \Sample\...\Example), and consider a ToolTip with the full name; include a horizontal scroll bar (this reduces usability: it shrinks the number of visible entries and does little if most entries need no horizontal scroll).

### List Boxes (Instructional Text)
- Put instructional text above the label, in complete sentences with ending punctuation (Figure 8.20).
- Helpful but unnecessary information is brief; place it in parentheses between the label and the colon, or without parentheses below the list box, in complete sentences with ending punctuation (Figure 8.21).
- Say select for list box items.

### Single-Selection List Boxes
- Selects one item; mutually exclusive like a group of option buttons but handles many items better.
- Make it tall enough for at least three to eight choices, by design constraints. Always include a vertical scroll bar. If all items show, disable the arrows and make the scroll box fill the shaft (Figure 8.22).
- The selected item shows the selection appearance plus the input focus.
- A click selects and sets focus; choosing another cancels the previous selection.
- Keyboard: navigation keys (arrows, Home, End, Page Up, Page Down) and text keys with timing-based matching (a matching entry scrolls to the top and is selected). The keys both navigate and select. If nothing is selected, a list navigation key selects the first matching item (Down Arrow selects the first entry, not the second).
- If the choices are property values of a selection, show and highlight the current value when displaying the list. For mixed values in a multiple selection, select no entry.

### Drop-Down List Boxes
- Selects one item; the list shows on demand. Closed, it shows the current value (Figure 8.23: closed and opened). It saves space and reduces clutter but takes more effort than a single-selection list.
- The closed width is a few spaces larger than the average item width. The open list is tall enough for three to eight items, as for single-selection lists, and wide enough to show choices and to allow dragging items onto the list.
- Interface like a menu: click the current setting or the menu button to open; choosing an item closes it.
- With focus (by access key, Tab or arrows), Up Arrow, Down Arrow, Alt+Up Arrow or Alt+Down Arrow opens the list. In the list, arrow keys and text keys navigate and select. Alt+Up, Alt+Down, a navigation key or an access key to another control closes the list and keeps any selection made. Esc closes the list and restores the previous setting.
- For a multiple selection with mixed values, show no single value in the current setting.

### Extended- and Multiple-Selection List Boxes
- For choosing more than one item. Same height and width rules as single-selection: show no fewer than three items and generally no more than eight, unless the list size varies with window size; width by average entry width.
- Extended-selection list boxes are optimised for a single item or single range with disjoint selection possible. Multiple-selection list boxes are optimised for independent selection of several disjoint entries.
- Simple multiple-selection boxes look the same as extended-selection ones, so design them as a scrollable list of check boxes (Figure 8.24: Yearly Statistics, Financial Summary, Samson Account, Lukison Review). Use owner-drawn graphics and the flat check box appearance. A list view control is a better route (more flexible and accessible).

### List View Controls
- A special extended-selection list box of items, each an icon and a label, in four views:

| View | Description |
|---|---|
| Large Icon | Each item is a full-size icon with a label below; icons can be dragged anywhere in the view |
| Small Icon | Each item is a small icon with its label to the right; icons can be dragged anywhere |
| List | Small icon with label to the right; icons in one or more sorted columns |
| Details | One line per item in columns; the leftmost column holds the icon and label; the others hold application data |

- It supports aligning, selecting and sorting icons, editing labels and drag and drop.
- Use where icons suit the objects or where items have several columns of information. Better than owner-drawn list boxes and more compatible with accessibility tools.
- With icons, offer shortcut menus on them; with several views, offer a shortcut menu and separate controls for changing view.
- Selection and navigation work as in folder windows: click selects; extended selection with mouse and keyboard including region selection; arrow keys, Page Up, Page Down, Home, End and text keys (timing-based) navigate. Ctrl+Plus (numeric keypad) fits all column widths to content.
- Optionally show graphics for state, such as check boxes next to items.

### Tree View Controls
- A list box that shows objects as an indented outline by their hierarchy, with buttons that expand and collapse (Figure 8.25: My Computer, drives and folders with + and - buttons and connecting lines).
- Optional icons with each label (different icons when expanded or collapsed), optional state graphics such as check boxes, optional lines for hierarchy, optional expand and collapse buttons.
- Keyboard: Up Arrow and Down Arrow move between items; Left Arrow and Right Arrow move along a branch. Right Arrow expands a collapsed branch. Left Arrow collapses an expanded branch, otherwise moves focus to the parent. Numeric keypad * expands the current branch and all sub-branches. Text keys navigate by timing.
- In a dialog box, if Enter or double-click runs an item's default command, the default command button must match (double-click shows Properties, so make Properties the default button while the tree has focus).

### Text Fields
- Controls to display, enter or edit a text value; some combine a text entry with other controls.
- For restricted input (numbers only) validate at once, either ignoring inappropriate characters or giving feedback such as a balloon tip, and play the system error sound for an invalid value.

### Text Fields (Label Appearance)
- Text fields have no label; add one with a static text field (Figure 8.26: Domain name:). It identifies the purpose and shows when the field is disabled. Multi-word labels use sentence-style capitalization ending with a colon.
- A text box after an option button or check box needs no label if the preceding label describes it and ends with a colon.
- Define an access key for the label that moves focus to the text field, not to the static text. Tab (and optionally arrows) can navigate to text fields.

### Text Fields (Instructional Text)
- Put instructional text above the label, in complete sentences with ending punctuation.
- Say type or enter: type when the user must type or paste, enter when there is also a Browse button or a list to choose from; select for an entry chosen by click or keyboard. For spin boxes: enter when the user can type or select; select when typing is not allowed.
- Helpful but unnecessary information is short: in parentheses between label and colon, or without parentheses below the box, in complete sentences with ending punctuation (Figure 8.27: Server path).

### Text Boxes
- A text box (edit control) is a rectangle where the user enters or edits text, single or multiple lines (Figure 8.28). The outline border is optional, usually shown in a toolbar or secondary window.
- The standard text box supports insert and delete and optional wrapping. It has no per-character font or paragraph properties; the whole control can have one font.
- It can show read-only text the user can select but not edit; the system then changes the field background to show the difference.
- Standard navigation and contiguous selection. Single-line boxes scroll horizontally; multi-line boxes can have horizontal and vertical scroll bars.
- You can limit the number of characters. Auto-exit moves focus to the next control when the last character of fixed-length input is typed (a five-character ZIP code; three 2-character date boxes). Use auto-exit sparingly; the automatic focus move surprises users. Best for extensive data entry.

### Rich-Text Boxes
- Same as a text box plus font properties per character (typeface, size, colour, bold, italic) and paragraph properties (alignment, tabs, indents, numbering), printing, and embedded and linked objects (Figure 8.29).

### Combo Boxes
- A text box with a list box: type an entry or choose one (Figure 8.30).
- Dependent: typing scrolls the list to the nearest match; choosing an item replaces the text and selects it.
- Each part follows its own conventions, except Up Arrow and Down Arrow move only in the list and Left Arrow and Right Arrow work only in the text box.

### Drop-Down Combo Boxes
- A text box with a drop-down list box; more compact than a combo box but needs extra interaction to show the list (Figure 8.31).
- Closed, like a drop-down list but the text box is interactive. Clicking the menu button opens the list; a second click, choosing an item or clicking another control closes it.
- Give it a static text label and an access key; support Tab or arrows. With focus, Up Arrow, Down Arrow, Alt+Up Arrow or Alt+Down Arrow opens the list; Alt+Up, Alt+Down or a navigation key (Tab, an access key) closes it. The selection made while open stays unless the user presses a Cancel button. Esc closes it and restores the previous setting.
- With the list open, the text and list interact as in a combo box when typing; choosing an item puts it in the text box, as with drop-down lists.

### Spin Boxes
- A text box plus an up-down pair of buttons to move through a fixed set of ascending or descending values such as times or dates (Figure 8.32).
- Clicking the text box or the buttons puts focus in the text box. The user types a value or uses the buttons; the unit of change depends on what it represents. Left-align numbers in the text box.
- Take care where button meaning is ambiguous: with dates it may be unclear whether the top button goes forward or back. Define the top button to increase by one unit and the bottom to decrease by one unit; typically wrap at either end. You may need more information on how the buttons apply.
- A static text label and access key give keyboard access (an option button or check box label also works). Tab (or optionally arrows) reach it; Up Arrow and Down Arrow change the value; sometimes the value can be typed. Put the label left of the box, or above it aligned with the left edge of the text box.
- One set of spin buttons can edit a sequence of related text boxes (hours, minutes, seconds); the buttons affect only the box with focus.

### Static Text Fields
- Present read-only information. The user cannot select the text, so avoid it for text a user may want to copy. The application can still change it to reflect a state (current folder path, status such as page number, key states, time and date) (Figure 8.33).
- Use it as a label or description for other controls, which allows access key activation of the control. Focus must move to the associated control, not to the static field. End the text with a colon: it marks a label and is used by screen-review utilities.

### Shortcut Key Input Controls
- A hot-key control: a text box where the user defines a shortcut by entering a key or key combination. Use it when users can customise shortcut keys.
- You can define invalid keys or combinations; the control accepts only valid keys. Supply a default modifier for when an invalid key is entered. It shows the valid key or combination with modifiers.
- A click sets focus. It has no label, so add a static text label and an access key; Tab reaches it.

### Other General Controls
- Controls that organise other controls and controls for special interfaces.

### Column Headings
- A header control: headings above columns of text or numbers, divided into parts (Figure 8.34: Name, Size, Type, Modified). The list view control supports it. Column width should fit the average entry.

### Column Headings (Interaction)
- A part can act like a command button, for example sort the list on a primary click and reverse the order if already sorted by that column. A secondary click can open a shortcut menu of commands for that part (Sort Ascending, Sort Descending).
- Dragging a division between parts sets column width. Optionally double-clicking a division runs a column formatting command, such as fitting the column to its largest value.
- Column headings have no keyboard access: offer another way to resize and sort, such as separate controls or commands on the shortcut menu shown by Shift+F10 or the Application key when no item is selected.

### Column Headings (Label Appearance)
- Each part can have text and a graphic. Keep text brief, book-title capitalization, no ending punctuation. Align the title with the column items: left for text, right for right-aligned numbers. A graphic-only title needs a ToolTip.
- A graphic with text can show attributes of the items; it must show the current state (a downward arrow for sort order means descending; sorting by date on U.S. configurations then puts the most recent first).

### Date-Picker
- A calendar month display for choosing a date (Figure 8.35: January, 1999 with Sun to Sat columns and a Today line). Use directly in a window or as a pop-up from a drop-down list control.

### Group Boxes
- A rectangular frame with an optional label around a set of controls (Figure 8.36). It generally processes no input. Tab or an access key on the group label can give navigation to items. If arrow keys move among controls in a group (option buttons), they move only within the group.
- Label with a noun or noun phrase, one or two words; not instructional text. Sentence-style capitalization, no ending punctuation.
- Label the contained controls relative to the group label (Alignment: Left, Right, Center).

### Progress Indicators
- A progress bar control shows the percentage of completion of a long operation: a solid or segmented rectangle that fills from left to right (Figure 8.37). It is not interactive. Static text or other information goes outside the control.
- Use it for feedback on long operations or background processes in addition to the busy pointer. It can show a background process while the pointer shows foreground activity. To decide between a message box and a status bar, assess how modal the operation is.
- Solid is the default and most common; segmented is an option.

### Property Sheet Controls
- A framework for a property sheet: it includes the common controls and accepts modeless dialog layouts to create tabbed property pages automatically.
- It also supports wizards: step-by-step guides. As a wizard it has no tabs, and OK, Cancel and Apply are replaced by Back, Next or Finish, and Cancel.

### Scroll Bars
- Horizontal or vertical scrolling controls for scrollable areas other than window frames and list boxes. Use them only for scrolling. To set values use a slider or another control, such as a spin box.
- Disable a scroll arrow at the start or end of the data, unless the structure allows scrolling beyond the data.
- Scroll bar controls can take focus but avoid that; give the scrollable area a keyboard interface that scrolls without moving focus to the bar, as for window and list box scroll bars.

### Sliders
- A trackbar: a bar for the range and an indicator for the current value (Figure 8.38). Use for values on a continuous range such as volume or brightness.

### Sliders (Interaction)
- Drag the indicator, or click in the bar hot zone to move the indicator there. Keyboard: Tab to it, an access key on the label, and arrow keys move the indicator.
- Options: vertical or horizontal; the length and height of the indicator and bar; increments; tick marks.

### Sliders (Label Appearance)
- No label of its own: use a static text field or a group box label. Put it left of the slider or above it aligned with the left edge. Sentence-style capitalization; a static text label ends with a colon (Figure 8.39).
- Add text and graphics for the scale: descriptive, parallel labels (Low and High, Soft and Loud).

### Sliders (Instructional Text)
- Say move: "Move the slider to the right."

### Tabs
- A tab control is like dividers in a file cabinet or notebook: several logical pages in the same window (Figure 8.40: Font, Alignment, Number).

### Tabs (Interaction)
- A primary click on a tab moves focus and switches to it. With focus on a tab, Left Arrow and Right Arrow move between tabs; Ctrl+Tab, Ctrl+Page Up and Ctrl+Page Down switch tabs. With several rows, Up Arrow and Down Arrow move to the tab in the next or previous row. Optionally define access keys. If there is no suitable control in the page to take focus, leave focus on the tab.

### Tabs (Label Appearance)
- Use text; the tab sizes to its label by default, or set a fixed width. Use the system font, book-title capitalization, no ending punctuation or ellipsis. Keep labels brief and similar in length; nouns usually beat verbs.
- Default is one row of tabs. Avoid multiple rows and scrolling tabs: they add complexity and make a tab harder to find. Consider splitting pages into sets with another control to switch sets, or subordinate dialog boxes. If scrolling seems right, follow the conventions in the book.
- Tabs can be at the top, left, right or bottom; top is the default and most common.

### Tabs (Instructional Text)
- Say click: "Click the Settings tab, and then select the settings you want to use."

### ToolTip Controls
- A small context window with descriptive text shown when the pointer is over a control (Figure 8.41: Cut).

### ToolTip Controls (Interaction)
- It appears after a short time-out and goes when the user clicks the control or moves off it. The system puts it at the lower right of the pointer and adjusts it to stay on screen. For text boxes it should be centred under the control (an option).

### ToolTip Controls (Label Appearance)
- For toolbar buttons: brief, usually one or two words matching the action label (Insert Object); book-title capitalization, no ending punctuation. A shortcut key is put in parentheses.
- For other elements (menu commands, scroll bar position, progress indicator): a short phrase describing the item or status, sentence-style capitalization.

### Balloon Tips
- The ToolTip control also has a balloon style: a word balloon with an icon, a title and body text (Figure 8.42). The icon is information, warning or critical; no custom icons.
- Use for taskbar notification area items, to tell of unexpected system behaviour such as going offline. Only the last posted tip is visible, so do not rely on tips for critical information.

### Balloon Tips (Interaction)
- A balloon tip appears next to its item, generally above or to the left; the system adjusts it to stay on screen. Always point the balloon tip at the item.
- A taskbar notification tip has a time-out you can set, between the system minimum and the tip maximum. Two behaviours: notification (shown, then times out; for state changes) and reminder (repeats at regular intervals, default 60 minutes; only for state changes the user might not usually notice).
- Other interface elements can use balloon tips too (not reminders). They do not replace standard ToolTips for items that give pointer feedback. Use them for non-critical information, special conditions or status that would otherwise need a message box (Figure 8.43: "You have entered an invalid character. Valid characters are 0 thru 9, *, and #.").
- Unlike a message box, a balloon tip does not take focus from the active element. Do not overuse them.
- The tip goes when clicked or on a click elsewhere. Define an icon, title and body text. ToolTips and balloon tips are mutually exclusive: a balloon tip removes a current ToolTip, and no ToolTips appear until it is dismissed.

### Balloon Tips (Text Appearance)
- The text limit is 100 characters, title and body together. The title is bold; body text uses the ToolTip style and size.
- Title: if the tip refers to an icon or image of a specific object, give the object's name in its normal capitalization and its status in sentence-style capitalization without ending punctuation; otherwise just the status text.
- Body: state the problem in one or two brief sentences, then a brief suggestion for fixing it. Sentence-style capitalization and normal punctuation.

### WebBrowser Control
- Adds browsing, document viewing and data downloading (Figure 8.44: a Help viewer in a window). It supports point-and-click links and URL navigation, keeps a history for back and forward, parses and renders HTML through Mshtml.dll with the DHTML object model, hosts ActiveX controls and scripts, and acts as an Active Document container (a Word or Excel document opens and edits in place).
- Consider it for rich presentations that react to the mouse or where scripting is easier than full Win32 code. It can be hosted anywhere in the application, handles scrolling itself and can beat a custom control.
- Avoid it as a replacement for primary interface functions: navigating between windows, showing messages, supporting menus. Use it as a supplement for data and information.

### Toolbars and Status Bars
- A toolbar is a panel of controls for quick access to commands or options (Figure 8.45). Specialised toolbars are called ribbons, tool boxes and palettes.
- A status bar is an area of a window, typically at the bottom, that shows the state of what is viewed or other context such as the keyboard state. It can hold controls but usually holds read-only information (Figure 8.46: Pg27, Sec1, 27/36, At 4.7", Ln 8, Col 16, 100%; a presentation status bar with Slide 1, New Slide..., Layout..., Template).

### Interaction with Controls in Toolbars and Status Bars
- Support the mouse and keyboard access by shortcut keys or access keys. A control without a text label makes access keys less useful; an access key already used in the primary window may not work for the toolbar (the menu bar gets the key event first).
- Toolbars and status bars are usually optional: avoid controls whose function exists nowhere else.
- Controls that set properties apply directly to the current selection (a Bold button makes the text bold at once, with no confirmation). Exception: a control that needs more input (an object selection, a dialog box); the change waits for that input.
- Always give a ToolTip to toolbar or status bar controls with no text label. The standard toolbar control supports ToolTips; a ToolTip control serves other places.
- A toolbar frame control can hold toolbars.

### Support for User Options
- Make toolbars and status bars user-configurable: show or hide them, change or rearrange their elements. Make the configuration options available from the keyboard.
- Toolbars are typically docked by default (aligned to an edge of the window or pane they serve). Consider letting users move them to another edge or show them as a floating palette window.
- To undock: a toolbar grip handle at the left end, an empty area at the right end, or both, which the user drags. Dropping inside the hot zone of an edge docks it there; otherwise redisplay it in a palette window. To re-dock, drag the window by its title bar into an edge hot zone; release docks it.
- While dragging, show feedback such as a dotted outline. In a docking hot zone, show the outline in its docked shape as a cue.
- Options: resize by dragging the border, dock several toolbars side by side, rearrange and resize.
- Preserve the current position, size and other state of the toolbar or status bar configuration and restore it when the window reopens, after checking it suits the current display.

### Toolbar Control
- Supports docking and windowing, and has a customise dialog box. You decide whether customisation is on and what can be customised. The system also supports desktop toolbars (Chapter 11).

### Toolbar Frame Control
- The rebar control manages a set of toolbars in a special area, as in Internet Explorer (Figure 8.47: a menu bar row, a toolbar band with Search, Folders and History, an Address band, a Links band).
- Each band has a single grip handle for sizing or rearranging. The pointer over the grip becomes a two-headed arrow; dragging it shows a split move pointer. A click on the grip sizes the toolbar to its maximum or minimum.
- It supports buttons, separators and owner-drawn controls. A button can run an action or set a state (reflects the current state). A split button supports a default action and a menu of related actions (the Back button also lists recent pages).
- It can show buttons hidden by a resize: a double-chevron button opens them in a shortcut menu (Figure 8.48: Print, Edit, Discuss, Customize...).
- Moving over a button, the control shows a 3-D effect around its border. With 4-bit monochrome images as well as colour, it tracks from monochrome to colour on hover, so the images distract less when the toolbar is not in use.
- A toolbar frame can replace a menu bar for more customisation, but then keep the standard keyboard interface of a conventional menu bar.

### Toolbar Buttons
- Buttons act or reflect a state, mode or property, like option buttons or check boxes. The usual behaviour is to return to the normal up state; a button that shows a state uses the option-set appearance. A tool-mode button (drawing a shape) shows the option-set appearance and the pointer changes to show the mode.
- Provide button sizes of at least two: 22 x 21 pixels and 28 x 26 pixels, including the border.
- Buttons should have a graphic. Provide images in two sizes: 16 x 16 pixels in 16 and 256 colours, and 20 x 20 pixels in 256 colours. For larger buttons on very high-resolution displays, size the button proportionally to the height of a text box so it keeps its proportion to other controls. You can stretch an image when the button is an even multiple of the basic sizes; supplying extra image sizes looks better.
- Text can appear below or to the right of the image; generally below. If the label is always shown, put it to the right (to tell apart buttons that share an image, such as links to Web pages or document files).
- Text: book-title capitalization, following menu and command button text rules; brief, one or two words.
- Default presentation: 16 x 16 colour images without labels, except buttons that should always have labels. The ToolTip shows the label on hover. Also offer a way to reconfigure the toolbar, including showing labels on all buttons. Always restore the user's button size preference.

### Status Bar Control
- The standard status bar control shows the usual status bar content and has an optional size grip for resizing the window (Chapter 7).
- When the status bar shows a size grip, hide the grip at the scroll bar junction. If the user hides the status bar, restore the size grip at the scroll bar corner.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-08-01 | Menus make commands visible so people recognise them rather than recall them. | adopt | | menu |
| w99-08-02 | A menu bar across the top under the title bar holds menu titles that open drop-down menus. | adopt | The top bar's menu row; titles are plain text buttons. | menu, top-bar |
| w99-08-03 | The menu bar contents follow the application and context; users may configure the structure. | adopt | | menu |
| w99-08-04 | A drop-down menu is one column; avoid multiple columns and scrolling menus. | adapt | One column; a menu taller than the window scrolls inside itself with a scrollbar, per Apple (reference/apple-desktop/2009-menus.md). | menu |
| w99-08-05 | Clicking a title opens its menu; the menu highlights the item under the pointer; a click chooses and closes. | adopt | | menu |
| w99-08-06 | Press, drag into the menu and release chooses an item; document the click method instead. | adopt | The system supports click and press-drag-release. | menu, interaction |
| w99-08-07 | Releasing off the menu closes it; moving back before release resumes; a second click on the title or another title closes it. | adopt | | menu |
| w99-08-08 | Alt or F10 activates the menu bar and Alt plus a letter opens the matching menu. | adapt | Show the access letter underlined only where the app uses access keys; also open menus with a shortcut and arrow keys. | menu, accessibility |
| w99-08-09 | Left and Right arrows move between menu titles with wrap-around, Enter opens, and in an open menu they move to the next menu or column. | adopt | | menu, accessibility |
| w99-08-10 | Up and Down arrows open a menu and move between items with wrap-around, wrapping into the next column first. | adopt | | menu, accessibility |
| w99-08-11 | Alt or F10 then Space opens the window shortcut menu. | leave | outside the desktop-only scope: operating-system window menu key combination. | - |
| w99-08-12 | Esc closes one menu level at a time; the second Esc deactivates the bar and returns focus to the content; choosing an item closes the menu. | adopt | | menu, accessibility |
| w99-08-13 | A shortcut key on a command runs it at once and can highlight the owning menu title without opening it. | adapt | Run the command and flash the owning title with the state-layer token; do not open the menu. | menu |
| w99-08-14 | The File menu holds New, Open, Save, Send To and Print; the same commands appear on the title bar icon's menu. | adopt | Send To becomes Share where the app has one. | menu |
| w99-08-15 | Exit sits at the bottom of the File menu after a separator; use Close where the object stays active after its window closes. | adopt | Apple puts Quit in the app menu (reference/apple-desktop/1992-standard-menus.md); keep Exit or Quit last in the first menu. | menu |
| w99-08-16 | The Edit menu holds Cut, Copy, Paste, Undo, Redo, Find and Replace, Delete, and object commands; repeat them on the object's shortcut menu. | adopt | | menu |
| w99-08-17 | The View menu holds commands that change the view, not the data (Zoom, Outline, Show Ruler, Show Status Bar), repeated on the window or pane shortcut menu. | adopt | | menu |
| w99-08-18 | The Help menu has Help Topics (or Contents, Index, Find Topic) and an About command with no ellipsis. | adopt | Ellipsis only when more input is needed. | menu |
| w99-08-19 | Support shortcut menus as well as a menu bar: they appear at the pointer, hold only commands for the object and context, and take no permanent space. | adopt | | menu |
| w99-08-20 | A shortcut menu holds commands for the selected object and its context, not commands grouped by function. | adopt | | menu |
| w99-08-21 | Keep shortcut menus short and shallow; offer one Properties command for many properties. | adopt | | menu |
| w99-08-22 | The container of a selection supplies the shortcut menu together with the object's own commands. | adopt | | menu, data-table |
| w99-08-23 | Never make a shortcut menu the only route to an operation; it may also hold frequent settings from secondary windows. | adopt | | menu, interaction |
| w99-08-24 | Order shortcut menu commands: primary commands, transfer commands (Cut, Copy, Paste), other commands, What's This?, Properties last, with separators between groups. | adopt | | menu |
| w99-08-25 | A secondary click on an object selects it if it is not selected, then opens the menu at the lower right of the hot spot, kept on screen. | adopt | | menu, interaction |
| w99-08-26 | A shortcut menu applies to the existing selection if the pointer is over it, to a new selection in the same scope otherwise, and to the container on empty space. | adopt | | menu, data-table |
| w99-08-27 | Close the shortcut menu on a primary click outside, Esc, or a secondary click in another window. | adopt | | menu |
| w99-08-28 | Shortcut menus for scroll bars, status items and controls hold commands for what they represent, not for the control. | adopt | | menu |
| w99-08-29 | Shift+F10 and the Application key open the shortcut menu for the selected item or the container; for a focused button, the button's menu. | adapt | The Menu key and Shift+F10 open the context menu for the focused row or container. | menu, accessibility |
| w99-08-30 | Avoid shortcut keys inside shortcut menus. | adopt | | menu |
| w99-08-31 | The window shortcut menu holds Close, Restore, Move, Size, Minimize, Maximize, plus view commands such as Split, Outline, Show Ruler. | leave | outside the desktop-only scope: operating-system window menu; Apple has no equivalent (reference/apple-desktop/2009-menus.md). | - |
| w99-08-32 | A secondary window's menu has Move and Close (and Size if resizable); palettes add Always on Top. | leave | outside the desktop-only scope: operating-system window menu. | - |
| w99-08-33 | A secondary click on the title bar icon shows the object menu; without one, show no window menu there. | leave | outside the desktop-only scope: operating-system window chrome. | - |
| w99-08-34 | The icon shortcut menu holds the object's operations and is supplied by its container. | adopt | | menu |
| w99-08-35 | An application file icon menu: Open, Send To, Cut, Copy, Paste, Create Shortcut, Delete, Rename, Properties. | adapt | For file-like objects: Open, Share, Cut, Copy, Paste, Duplicate, Delete, Rename, Properties. | menu |
| w99-08-36 | A document file icon menu: Open, Print, Quick View, Send To, Cut, Copy, Delete, Rename, Properties. | adapt | Open, Print, Preview, Share, Cut, Copy, Delete, Rename, Properties. | menu |
| w99-08-37 | Register Open and Print commands in the system registry; supply the container commands in your own containers. | leave | outside the desktop-only scope: system registry and shell registration. | - |
| w99-08-38 | The title bar icon's menu repeats the icon's commands with Open replaced by Close and, for documents, Save added. | leave | outside the desktop-only scope: operating-system window chrome. | - |
| w99-08-39 | A cascading menu is marked with a triangular arrow beside the parent item. | adapt | A trailing arrow glyph (right-pointing) is a submenu marker, not an expand control; Apple uses it too. | menu |
| w99-08-40 | Use cascading menus sparingly, ideally one level, never for frequent repeated commands. | adopt | | menu |
| w99-08-41 | Alternatives to cascades: a secondary window for independent settings, toolbar entries for common options; a toolbar is never the only way to a feature. | adopt | | menu, top-bar |
| w99-08-42 | A cascade opens after a short time-out on hover and stays briefly after the pointer leaves, so an item can be dragged onto it. | adopt | Open after a short delay token and close after a slightly longer one. | menu, motion |
| w99-08-43 | Keyboard opening and closing of a submenu has no delay. | adopt | | menu |
| w99-08-44 | Every drop-down and cascading menu has a title that says the purpose of all its items. | adopt | | menu |
| w99-08-45 | Menu items are text, icons or both; avoid graphics-only menus and owner-drawn menus without keyboard access. | adopt | Icons come with a text label. | menu, accessibility |
| w99-08-46 | Item formats show their effect: command, check item, option item, default item, cascade item. | adopt | | menu |
| w99-08-47 | Group related items with a single-line separator across the menu; never a menu item as a separator. | adopt | | menu, divider |
| w99-08-48 | Disable or remove an item that does not apply; do not leave it enabled and answer with a message box. | adopt | | menu |
| w99-08-49 | Prefer disabling to removing for stability; remove only when never or no longer relevant. | adopt | | menu |
| w99-08-50 | Disable the menu title when all its items are disabled. | adopt | | menu |
| w99-08-51 | A disabled item stays reachable and explains why it is unavailable, in a status message, balloon tip or help, shown on focus. | adapt | A tooltip on the disabled item states the reason; the item keeps keyboard focus. | menu, tooltip |
| w99-08-52 | Draw disabled items in the system's disabled style; check colours under system settings. | adapt | Disabled uses the disabled-content token; never colour alone. | menu, colour |
| w99-08-53 | An ellipsis on a command that needs more information before it completes; not every window-opening command needs one. | adopt | | menu, writing |
| w99-08-54 | Items can switch a mode or set a state or property: choosing a tool or view item changes to that state. | adopt | | menu |
| w99-08-55 | Independent settings use a check mark to the left of the item when the state applies. | adopt | | menu |
| w99-08-56 | Interdependent settings use an option mark to the left of the chosen item. | adopt | A dot or check in the leading column. | menu |
| w99-08-57 | For two opposite states use a check mark when the state applies; a mixed selection shows no check. | adapt | A mixed selection shows a dash mark and the word Mixed in the item hint, per Apple (reference/apple-desktop/2009-menus.md). | menu |
| w99-08-58 | When the two states are not obvious opposites, name both (Full Duplex and Half Duplex) rather than use a check. | adopt | | menu, writing |
| w99-08-59 | With room, list both states as interdependent items grouped by separators. | adopt | | menu |
| w99-08-60 | Without room, use one item whose name changes to the action after choosing, with the same access key for both names. | adapt | Prefer a single item with a state check; renaming items makes them harder to find. | menu |
| w99-08-61 | Avoid menu items whose meaning changes with a modifier key. | adopt | | menu, interaction |
| w99-08-62 | A default menu item is the choice supported by a shortcut (double-click, default drag and drop) and shows in bold. | adapt | Weight 600 with a Return hint; bold is the only mark. | menu, typography |
| w99-08-63 | Every item has a descriptive text or graphic label; graphics also get text, reachable by assistive tools. | adopt | | menu, accessibility |
| w99-08-64 | Menu titles and item names are unique within the bar and menu; names may repeat across menus for related actions. | adopt | | menu, writing |
| w99-08-65 | Keep command text brief; menu bar titles are single words, never artificial compounds. | adopt | | menu, writing |
| w99-08-66 | One character of each title or item is the access key, underlined in titles; access keys are unique across titles. | adapt | Underline the access letter only in apps that support Alt access keys; keep them unique. | menu, accessibility |
| w99-08-67 | Menu text uses book title capitalization (New Folder, Go To, Select All). | adapt | Sentence case: "New folder", "Go to", "Select all" (reference/components/menu.md, menu-08; the writing page owns the case rule). | menu, writing |
| w99-08-68 | Do not give individual items different font properties; offer normal text for system fonts if you do. | adopt | | menu, typography |
| w99-08-69 | Commands use verbs or verb and noun phrases; items for objects use nouns; a verb title takes noun items and a noun title takes verb items. | adopt | | menu, writing |
| w99-08-70 | Show shortcut keys beside items, left-aligned at the first tab stop after the longest item with a shortcut; never space-align. | adapt | Right-align shortcuts in one column at the menu's trailing edge in 12 px mono; the column is set in CSS, not spaces. | menu |
| w99-08-71 | Name keys as on keycaps: Ctrl+key, Shift+key, Fn. | adapt | Windows apps write Ctrl+S; Apple apps use symbols (reference/apple-desktop/2009-menus.md); the guide shows the key names of its platform. | menu |
| w99-08-72 | Do not put shortcut keys on shortcut menus. | adopt | | menu |
| w99-08-73 | Controls stand for properties or operations of other objects; avoid inventing controls the system already offers. | adopt | | interaction, form |
| w99-08-74 | A control shows selected on press and activates on release unless it auto-repeats. | adopt | | button, interaction |
| w99-08-75 | A control responds only while the pointer is over its hot zone; leaving cancels, returning resumes. | adopt | | button, interaction |
| w99-08-76 | Label every control the user works with directly in the control's own capitalization style; a static label may end in a colon. | adapt | A visible label above or beside the field; no trailing colon on the web, the label is tied to the field by for and id. | form, text-field |
| w99-08-77 | Define an access key on the label for direct keyboard access. | adapt | Label click focuses the field; access keys optional. | form, accessibility |
| w99-08-78 | A shortcut menu for a control copies or pastes its value and offers context help; the secondary click does not activate the control; commands name what the control represents. | adopt | | menu, form |
| w99-08-79 | Buttons start actions or change properties: command buttons, option buttons, check boxes. | adopt | | button, checkbox-radio |
| w99-08-80 | A command button is a rectangle with a text, graphic or both label that runs an action on click. | adopt | | button |
| w99-08-81 | On press the button takes focus and shows the pressed look; leaving restores the look but keeps focus; returning shows pressed again. | adapt | A pressed state layer and a 2 px focus ring token (not a dotted rectangle). | button, interaction |
| w99-08-82 | The command runs on release over the button; releasing elsewhere does nothing. | adopt | | button |
| w99-08-83 | Buttons have access and shortcut keys; Tab and arrows navigate; Space activates on release and Esc before release cancels. | adopt | | button, accessibility |
| w99-08-84 | The effect of a button is immediate and depends on context (toolbar acts; dialog applies or closes). | adopt | | button, popover-dialog |
| w99-08-85 | A button can stand for an object and its default action (taskbar button), with a menu on a secondary click. | leave | outside the desktop-only scope: taskbar. | - |
| w99-08-86 | Command button labels describe the action, one word where possible, and make sense out of context. | adopt | | button, writing |
| w99-08-87 | Command button text uses book title capitalization. | adapt | Sentence case, per reference/components/button.md (button-11). | button, writing |
| w99-08-88 | An ellipsis on a button that needs more input; a » on a button that expands the window. | adapt | Ellipsis kept; an expanding button uses the word "More options" with a toggle label, not a » glyph. | button, writing |
| w99-08-89 | A button that opens a menu shows a triangular arrow and behaves like a drop-down menu. | adapt | A trailing down caret on a menu button (a menu marker, not an expand control); the menu opens on click. | button, menu |
| w99-08-90 | Command button states: normal, pressed, input focus, default, unavailable. | adopt | Add hover as a state layer. | button, interaction |
| w99-08-91 | Use a toolbar button rather than a command button for a mode, tool or property value. | adopt | | button, top-bar |
| w99-08-92 | In instructions say click for command buttons. | adopt | | writing |
| w99-08-93 | An option button is one choice in a set of two or more mutually exclusive choices. | adopt | | checkbox-radio |
| w99-08-94 | Keep an option set to seven or fewer, never fewer than two; for more, use a list box or drop-down list. | adopt | | checkbox-radio, select |
| w99-08-95 | A set option shows a dot in the circle; the others are empty. | adopt | | checkbox-radio |
| w99-08-96 | Use an option button only to set an option; one exception is double-click that sets the value and runs the window's default command. | adapt | Single-click sets; a double-click shortcut is not used on the web. | checkbox-radio |
| w99-08-97 | For a mixed property, show every option button of the group without a dot; choosing one sets the group. | adopt | | checkbox-radio |
| w99-08-98 | An option button is chosen by a click on the circle or the label, on release; repeated clicks do not toggle it off. | adopt | | checkbox-radio |
| w99-08-99 | Give option labels access keys; Tab enters the group without setting; Space sets; arrows move and set; Ctrl+arrow moves without setting. | adapt | Tab enters at the chosen radio and arrows move and set, per reference/components/checkbox-radio.md; Ctrl+arrow focus-only is not used. | checkbox-radio, accessibility |
| w99-08-100 | Option labels name the value or effect in sentence-style capitalization, a phrase with no ending punctuation. | adopt | | checkbox-radio, writing |
| w99-08-101 | Use toolbar or command buttons for graphic-only exclusive choices. | adopt | | checkbox-radio, button |
| w99-08-102 | Write option labels parallel, of about equal length; align the top of multi-line labels with the circle. | adopt | | checkbox-radio, writing |
| w99-08-103 | Avoid repeating words across option labels. | adopt | | checkbox-radio, writing |
| w99-08-104 | A group box can mark an option group; labels are relative to the group label. | adopt | | checkbox-radio, form |
| w99-08-105 | An option label that labels the following control ends with a colon. | adapt | The following control is an inline field with its own label; no colon. | checkbox-radio, form |
| w99-08-106 | In instructions say click for option buttons. | adopt | | writing |
| w99-08-107 | A check box is an independent choice whose two states are clear opposites; otherwise use option buttons. | adopt | | checkbox-radio |
| w99-08-108 | A check box has three states: checked, cleared, mixed. | adopt | | checkbox-radio |
| w99-08-109 | A check box is a square with a label, a check mark when set, empty when not. | adopt | | checkbox-radio |
| w99-08-110 | Limit the number of check boxes; for many choices use a multiple-selection list or list view. | adopt | | checkbox-radio, data-table |
| w99-08-111 | A click on the box or label toggles it; on press it takes focus and shows pressed; the state changes on release over the control. | adopt | | checkbox-radio |
| w99-08-112 | Check boxes have access keys; Tab and arrows navigate; Space toggles. | adopt | | checkbox-radio, accessibility |
| w99-08-113 | A mixed check box cycles on click: checked, cleared, back to mixed; three-state toggling only for a mixed set of values. | adopt | | checkbox-radio |
| w99-08-114 | Group related check boxes; grouping does not limit combinations. | adopt | | checkbox-radio, form |
| w99-08-115 | A check box can filter or enable other controls; dependent controls follow it in the tab order. | adopt | | checkbox-radio, form |
| w99-08-116 | Check box labels name the value or effect, sentence-style capitalization, no ending punctuation. | adopt | | checkbox-radio, writing |
| w99-08-117 | Use a single line per check box label; align the top of multi-line labels. | adopt | | checkbox-radio |
| w99-08-118 | Write parallel check box labels; a label that labels the next control ends with a colon. | adapt | Parallel labels kept; the following field has its own label, no colon. | checkbox-radio, writing |
| w99-08-119 | In instructions say select and clear for check boxes. | adopt | | writing |
| w99-08-120 | A list box shows a list of choices (text, colour, icons) and usually supports selecting one or more. | adopt | | select, data-table |
| w99-08-121 | Use list boxes for large or variable numbers of choices; omit choices that are not available. | adopt | | select |
| w99-08-122 | Order list entries to help browsing: alphabetical for names, chronological for dates, ascending by default; offer sort and filter controls. | adopt | | select, data-table |
| w99-08-123 | A click selects an item; multiple selection depends on the box type; scroll bars appear when items exceed the area. | adopt | | select, data-table |
| w99-08-124 | Arrow keys select and scroll; text keys select the next entry matching the typed character. | adopt | | select, accessibility |
| w99-08-125 | Timing-based matching: keys within the time-out extend the match; after the time-out the match resets; repeated keys step to the next match. | adopt | | select |
| w99-08-126 | A combo box or drop-down combo box matches on the typed text instead of timing, takes more space, and may allow entries not in the list. | adopt | | select, text-field |
| w99-08-127 | Disable the matching scroll arrow at the ends of a list, both when all items show; remove the scroll bar if it can never be needed. | adapt | Show a scroll bar only when content overflows. | select, layout |
| w99-08-128 | Consider Cut, Copy, Paste and drag and drop between list boxes. | adopt | | select, interaction |
| w99-08-129 | A list box has no label of its own: add a static text label with a colon and a keyboard path to the list, not the label. | adapt | A visible label tied to the list with aria-labelledby; no trailing colon. | select, form |
| w99-08-130 | A disabled list box shows its label and, if possible, its entries as unavailable. | adopt | | select |
| w99-08-131 | List items use sentence-style capitalization and the width fits the average entry. | adopt | | select |
| w99-08-132 | Long entries: widen the box, shorten with a middle or end ellipsis keeping the distinguishing parts and add a tooltip with the full name, or add a horizontal scroll bar (the last reduces usability). | adopt | Use the ellipsis plus tooltip; avoid horizontal scrolling. | select, tooltip |
| w99-08-133 | Instructional text for a list box sits above the label in complete sentences with ending punctuation. | adopt | | form, writing |
| w99-08-134 | Extra helpful information is brief, in parentheses between label and colon or below the box, in complete sentences. | adapt | Put the hint below the field as help text, not in parentheses. | form, writing |
| w99-08-135 | In instructions say select for list items. | adopt | | writing |
| w99-08-136 | A single-selection list box is mutually exclusive like option buttons but handles many items. | adopt | | select |
| w99-08-137 | A single-selection list shows three to eight choices and always has a vertical scroll bar; it disables the arrows when everything shows. | adapt | Three to eight rows; scroll bar only on overflow. | select, layout |
| w99-08-138 | The selected item shows the selection appearance and input focus. | adapt | Selected row has a tinted fill, a check icon and a 2 px focus ring; not colour alone. | select, accessibility |
| w99-08-139 | Choosing another entry cancels the previous selection in a single-selection list. | adopt | | select |
| w99-08-140 | In a single-selection list, navigation keys (arrows, Home, End, Page Up, Page Down) and text keys both move and select; with nothing selected, Down Arrow selects the first entry. | adopt | | select, accessibility |
| w99-08-141 | A list of property values shows the current value highlighted; mixed values select nothing. | adopt | | select |
| w99-08-142 | A drop-down list shows the current value closed and the list on demand; it saves space but costs more effort than a list box. | adopt | | select |
| w99-08-143 | A closed drop-down list is a few spaces wider than the average item; the open list shows three to eight items and is wide enough for dragging items onto it. | adapt | Width fits the longest option; the open list shows up to eight rows. | select |
| w99-08-144 | A drop-down list opens from the current setting or its button; choosing an item closes it. | adopt | | select |
| w99-08-145 | With focus, Up, Down, Alt+Up or Alt+Down open the list; arrows and text keys choose; leaving closes it and keeps the choice; Esc closes and restores. | adopt | | select, accessibility |
| w99-08-146 | A drop-down list for a mixed property shows no value in the current setting. | adopt | | select |
| w99-08-147 | Extended-selection and multiple-selection list boxes show three to eight items, width by average entry. | adopt | | select, data-table |
| w99-08-148 | Extended selection suits one item or one range with disjoint selection; multiple selection suits independent picks. | adopt | | select, data-table |
| w99-08-149 | Design a multiple-selection list as a scrollable list of flat check boxes; prefer a list view. | adopt | | select, checkbox-radio |
| w99-08-150 | A list view control holds items as icon plus label in four views: Large Icon, Small Icon, List, Details. | adapt | Two views: list and details (table); icon grids are an image gallery, not a list control. | data-table, images |
| w99-08-151 | A list view supports aligning, selecting and sorting icons, label editing and drag and drop. | adopt | | data-table, interaction |
| w99-08-152 | Use a list view where icons suit the objects or for items with several columns; it beats owner-drawn lists. | adopt | | data-table |
| w99-08-153 | Give icons in a list view shortcut menus; with several views offer a view-change menu and controls. | adopt | | data-table, menu |
| w99-08-154 | List view selection works as in folder windows: click, extended selection, region selection, arrows, Page keys, Home, End, text keys; Ctrl+Plus fits all columns to content. | adapt | Click, Shift and Ctrl selection and arrow keys; a column fit command on the header menu. | data-table, accessibility |
| w99-08-155 | A list view can show state graphics such as check boxes beside items. | adopt | | data-table |
| w99-08-156 | A tree view shows objects as an indented outline with buttons to expand and collapse and optional lines. | leave | Dawid's rule: no chevrons for expand and collapse (clicking the header opens the item; also +/- boxes and disclosure triangles); the indented outline itself is kept, opened by clicking the row. | nav-item, data-table |
| w99-08-157 | A tree can show icons per item (different when expanded or collapsed) and state graphics such as check boxes. | adopt | The expanded state changes the icon, not a glyph on the side. | nav-item, icons |
| w99-08-158 | Tree keyboard: Up and Down move between items; Right expands or moves in; Left collapses or moves to the parent; numeric * expands all; text keys navigate. | adopt | | nav-item, accessibility |
| w99-08-159 | In a dialog, a tree's Enter or double-click command must match the default button. | adopt | | nav-item, popover-dialog |
| w99-08-160 | Text fields display, enter or edit a text value; some combine a text box with other controls. | adopt | | text-field |
| w99-08-161 | Validate restricted input at once, by ignoring bad characters or giving feedback, and play the system error tone. | adapt | Show an inline message beside the field; no sound. | text-field, inline-message |
| w99-08-162 | A text field has no label of its own: add a static text label, multi-word, sentence case, ending with a colon. | adapt | A visible label above the field, sentence case, no colon. | text-field, form |
| w99-08-163 | A text box after an option or check box needs no label if the preceding label describes it. | adopt | | text-field, form |
| w99-08-164 | The label's access key moves focus to the text field, not to the label; Tab (and arrows) reach text fields. | adopt | | text-field, accessibility |
| w99-08-165 | Instructional text for a text box sits above the label, in complete sentences with ending punctuation. | adapt | Instruction text sits between the label and the field as help text. | form, writing |
| w99-08-166 | Say type when the user types or pastes, enter when there is a Browse button or list, select for chosen entries. | adopt | | writing |
| w99-08-167 | Extra information is short, in parentheses between label and colon or below the box. | adapt | Help text below the field, no parentheses. | form, writing |
| w99-08-168 | A text box (edit control) is a rectangle for single or multiple lines; its outline is optional but usual in toolbars and secondary windows. | adopt | The field always has a 1 px border. | text-field |
| w99-08-169 | The standard text box inserts and deletes text with optional wrapping and one font for the control. | adopt | | text-field |
| w99-08-170 | A read-only text box is selectable but not editable and changes its background to show it. | adapt | A read-only field keeps selection, uses a flat fill and the word "Read only" in its hint; not colour alone. | text-field, accessibility |
| w99-08-171 | Single-line boxes scroll horizontally; multi-line boxes can have horizontal and vertical scroll bars. | adopt | | text-field |
| w99-08-172 | Limit input length where it fits the context; auto-exit moves focus on at a fixed length, used sparingly for heavy data entry. | adapt | Length limits kept; auto-exit not used because focus jumps surprise users. | text-field, form |
| w99-08-173 | A rich-text box adds character and paragraph formatting, printing and embedded objects. | adopt | | text-field |
| w99-08-174 | A combo box joins a text box and a list: type or choose; typing scrolls to the nearest match and choosing replaces and selects the text. | adopt | | select, text-field |
| w99-08-175 | In a combo box, Up and Down move only in the list; Left and Right work only in the text box. | adopt | | select, accessibility |
| w99-08-176 | A drop-down combo box is a compact combo box that needs extra interaction to open the list. | adopt | | select |
| w99-08-177 | In a drop-down combo box, clicking the button opens the list; a second click, a choice or another control closes it. | adopt | | select |
| w99-08-178 | A drop-down combo box has a static label and access key; Up, Down, Alt+Up and Alt+Down open the list; Alt+Up, Alt+Down or navigation keys close it; Cancel discards, Esc restores. | adopt | | select, accessibility |
| w99-08-179 | Typing and choosing in an open drop-down combo box behave as in a combo box and a drop-down list. | adopt | | select |
| w99-08-180 | A spin box is a text box with up-down buttons over a fixed ascending or descending set (times, dates). | adopt | | text-field |
| w99-08-181 | Clicking a spin box sets focus in its text box; the user types or uses the buttons; left-align numbers. | adopt | | text-field |
| w99-08-182 | Take care where the button meaning is ambiguous: the top button increases by one unit, the bottom decreases; usually wrap at the ends. | adopt | | text-field |
| w99-08-183 | A spin box gets a static label with an access key; Tab reaches it, Up and Down change the value; the label is left of or above the box, left-aligned. | adapt | Label above the field. | text-field, form |
| w99-08-184 | One set of spin buttons can edit a sequence of related boxes (hours, minutes, seconds), affecting the focused box. | adopt | | text-field |
| w99-08-185 | A static text field shows read-only information that cannot be selected; avoid it for text people may copy; the application may change it to reflect state. | adapt | Display text on the web is selectable; use plain text for status values. | text-styles, status-label |
| w99-08-186 | A static text field labels or describes another control; focus goes to the control, and the label ends with a colon. | adapt | A label element tied to the control; no colon. | form, accessibility |
| w99-08-187 | A shortcut key input control captures a key or key combination for customised shortcuts, with invalid combinations excluded and a default modifier. | adopt | | text-field, interaction |
| w99-08-188 | The key input control has a static label, an access key and Tab access. | adopt | | text-field, form |
| w99-08-189 | A column heading control sits above columns of text or numbers in parts; the width fits the average entry. | adopt | | data-table |
| w99-08-190 | A header part acts like a button: a click sorts, a second click reverses; a secondary click opens a menu (Sort Ascending, Sort Descending). | adopt | | data-table, menu |
| w99-08-191 | Dragging a header division sets the column width; double-click fits the column to its largest value. | adopt | | data-table |
| w99-08-192 | Column headings have no keyboard access, so offer another way to resize and sort (controls or a menu). | adapt | Make headers focusable buttons with Enter to sort and a menu for resizing. | data-table, accessibility |
| w99-08-193 | Header labels are brief, book-title case, no ending punctuation, aligned like the column data (right for numbers); a graphic-only title needs a ToolTip. | adapt | Sentence case; right-align number headings; icon-only headers get a tooltip. | data-table, writing |
| w99-08-194 | A sort arrow shows the current state: downward means descending (most recent date first). | adapt | The arrow plus the word "sorted ascending" or "descending" for assistive tech; never colour alone. | data-table, accessibility |
| w99-08-195 | A date-picker shows a calendar month for choosing a date, used directly or as a pop-up from a drop-down list. | adopt | | text-field, popover-dialog |
| w99-08-196 | A group box is a labelled frame around a set of controls; arrow keys inside it move only within the group. | adapt | A fieldset with a legend; a 1 px rule and a cut corner, not an etched frame. | form, panel |
| w99-08-197 | A group box label is a one or two word noun phrase in sentence case, with no ending punctuation, not instructional text. | adopt | | form, writing |
| w99-08-198 | Label the controls in a group relative to the group label. | adopt | | form, writing |
| w99-08-199 | A progress indicator shows the percentage of a long operation as a bar that fills left to right; it is not interactive. | adopt | | progress |
| w99-08-200 | Use a progress indicator for long or background work in addition to the busy pointer; choose its place by how modal the operation is. | adopt | | progress |
| w99-08-201 | Text for a progress indicator sits outside the bar. | adopt | | progress |
| w99-08-202 | The progress bar is solid by default; segmented is an option. | adapt | Solid only; the percentage and a word "Running" or "Done" accompany it. | progress, accessibility |
| w99-08-203 | A property sheet control gives the framework for tabbed property pages. | leave | outside the desktop-only scope: Win32 programming interface; the guide covers the property sheet pattern in the secondary windows chapter note. | - |
| w99-08-204 | A wizard has no tabs, and OK, Cancel and Apply are replaced by Back, Next or Finish, and Cancel. | adopt | | form, popover-dialog |
| w99-08-205 | A scroll bar control is for scrolling only; use a slider or spin box to set values. | adopt | | interaction, form |
| w99-08-206 | Disable a scroll bar control arrow at the start or end of the data unless the structure allows scrolling beyond it. | leave | outside the desktop-only scope: scroll arrow buttons are not drawn in this system. | - |
| w99-08-207 | Avoid giving scroll bar controls focus; define the keyboard interface of the scrollable area instead. | adopt | | interaction, accessibility |
| w99-08-208 | A slider adjusts a value on a continuous range such as volume or brightness. | adopt | | form, interaction |
| w99-08-209 | A slider moves by dragging the indicator or clicking the bar; Tab and the label's access key reach it; arrows move it. | adopt | | form, accessibility |
| w99-08-210 | Slider options: horizontal or vertical, size of indicator and bar, increments, tick marks. | adopt | | form |
| w99-08-211 | A slider has a label (static text or group label) left of or above it, sentence case, and range labels that are descriptive and parallel (Low and High). | adapt | Label above, range labels at the ends, current value shown as text. | form, writing |
| w99-08-212 | In instructions say move for sliders. | adopt | | writing |
| w99-08-213 | A tab control groups several logical pages in one window, like file dividers. | adopt | | tabs |
| w99-08-214 | A click on a tab switches to it; Left and Right move between tabs; Ctrl+Tab, Ctrl+Page Up and Page Down switch tabs; Up and Down move between rows. | adapt | Arrow keys and Home and End between tabs; Ctrl+Page keys optional; one row only. | tabs, accessibility |
| w99-08-215 | With no suitable control on the page, leave focus on the tab. | adopt | | tabs |
| w99-08-216 | Tabs are text labels sized to the label or a fixed width, in the system font. | adopt | | tabs |
| w99-08-217 | Tab labels use book-title case, no punctuation, brief, similar length, nouns preferred. | adapt | Sentence case per reference/components/tabs.md (tabs-08); brief nouns. | tabs, writing |
| w99-08-218 | Use one row of tabs; avoid multiple rows and scrolling tab rows; split into sets with another control or use subordinate dialogs. | adopt | | tabs |
| w99-08-219 | Tabs can sit at the top, left, right or bottom; the top is the default. | adapt | Top only, as an underline tab row (reference/components/tabs.md). | tabs |
| w99-08-220 | In instructions say click for tabs. | adopt | | writing |
| w99-08-221 | A ToolTip is a small window with descriptive text shown when the pointer is over a control. | adopt | | tooltip |
| w99-08-222 | A ToolTip appears after a short time-out and goes on click or when the pointer leaves; it sits at the lower right of the pointer, kept on screen; for text boxes it is centred under the box. | adapt | Show after the tooltip delay token below the control, kept inside the window; hide on press or Esc. | tooltip, motion |
| w99-08-223 | A toolbar button ToolTip is one or two words matching the action label, book-title case, no ending punctuation, with the shortcut in parentheses. | adapt | Sentence case; shortcut in parentheses kept. | tooltip, writing |
| w99-08-224 | ToolTips for menu commands, scroll position or progress are short phrases in sentence case. | adopt | | tooltip |
| w99-08-225 | A balloon tip is a word balloon with an icon (information, warning, critical), a title and body text; no custom icons. | adapt | An inline message or toast with icon, title and body; status always icon plus word plus colour. | inline-message, messages |
| w99-08-226 | Balloon tips notify about unexpected system behaviour in the taskbar notification area; only the last tip shows, so do not rely on them for critical information. | leave | outside the desktop-only scope: taskbar notification area. | - |
| w99-08-227 | A balloon tip appears next to its item, above or to the left, always pointing at it, kept on screen. | adapt | A message anchored below the field with a pointer; kept inside the window. | inline-message |
| w99-08-228 | A balloon tip has a time-out between the system minimum and the tip maximum. | adapt | A toast closes after a timeout token; an inline message stays until fixed. | messages, motion |
| w99-08-229 | A notification tip times out; a reminder tip repeats every 60 minutes by default, for changes users may not notice. | leave | outside the desktop-only scope: taskbar notification area behaviour. | - |
| w99-08-230 | Use a balloon tip for non-critical information, special conditions or status that would otherwise need a message box, not to replace ToolTips; it does not take focus. | adopt | Inline message instead of a modal dialog. | inline-message, messages |
| w99-08-231 | Do not overuse balloon tips. | adopt | | messages |
| w99-08-232 | A balloon tip closes on a click on it or elsewhere; ToolTips and balloon tips are mutually exclusive. | adopt | | tooltip, inline-message |
| w99-08-233 | A notification balloon tip is at most 100 characters, with the title in bold and body in ToolTip type. | adapt | Message body kept to 100 characters; title in weight 600. | inline-message, writing |
| w99-08-234 | A balloon title names the object (normal case) and its status (sentence case, no period), or just the status. | adapt | Title is the status word with its icon, such as "Offline"; the object name is the context. | inline-message, status-label |
| w99-08-235 | A balloon body states the problem in one or two brief sentences, then a brief suggestion for fixing it. | adopt | | inline-message, writing |
| w99-08-236 | The WebBrowser control adds browsing, viewing and downloading, history, HTML rendering and Active Document hosting. | leave | outside the desktop-only scope: Windows programming interface (ActiveX, Mshtml). | - |
| w99-08-237 | Use the WebBrowser control for rich or scripted presentations; avoid it for primary functions such as navigating windows, messages and menus. | leave | outside the desktop-only scope: Windows programming interface. | - |
| w99-08-238 | A toolbar is a panel of controls for quick access to commands or options (ribbons, tool boxes, palettes are specialised toolbars). | adopt | | top-bar |
| w99-08-239 | A status bar at the bottom of a window shows state and context information, usually read-only. | adopt | | app-shell |
| w99-08-240 | Toolbar and status bar controls are reachable by mouse and by shortcut keys or access keys; a control without a label weakens access keys; menu access keys take priority. | adopt | | top-bar, accessibility |
| w99-08-241 | Avoid controls on toolbars or status bars whose function is not available elsewhere. | adopt | | top-bar |
| w99-08-242 | Toolbar controls that set properties apply directly to the selection with no confirmation, unless more input is needed. | adopt | | top-bar, interaction |
| w99-08-243 | Always give a ToolTip to toolbar or status bar controls that have no text label. | adopt | | top-bar, tooltip |
| w99-08-244 | Make toolbars and status bars configurable: show or hide, change or rearrange elements, with keyboard access to these options. | adopt | | top-bar, app-shell |
| w99-08-245 | Toolbars are docked by default; consider letting users dock them elsewhere or float them as a palette. | leave | outside the desktop-only scope: dockable and floating toolbar windows; the top bar is fixed. | top-bar |
| w99-08-246 | A toolbar grip handle at the left end or an empty area at the right lets the user drag the toolbar; dropping in an edge hot zone docks it, otherwise it floats. | leave | outside the desktop-only scope: dockable and floating toolbar windows. | - |
| w99-08-247 | While dragging a toolbar, show a dotted outline, switching to the docked shape in a docking hot zone. | leave | outside the desktop-only scope: dockable toolbars. | - |
| w99-08-248 | Support resizing a toolbar by dragging its border, docking several side by side, and rearranging them. | leave | outside the desktop-only scope: dockable toolbars. | - |
| w99-08-249 | Preserve toolbar and status bar position, size and state and restore them after checking the display. | adapt | Remember which bars are shown; positions are fixed. | top-bar, app-shell |
| w99-08-250 | The toolbar control supports docking, windowing and a customise dialog the developer enables. | adapt | A "Customise toolbar" popover choosing which actions show. | top-bar, popover-dialog |
| w99-08-251 | Desktop toolbars are supported by the system. | leave | outside the desktop-only scope: operating-system desktop toolbars. | - |
| w99-08-252 | A toolbar frame (rebar) manages a set of toolbar bands, each with one grip handle for sizing and rearranging. | leave | outside the desktop-only scope: dockable toolbars and rebar bands. | - |
| w99-08-253 | The grip pointer is a two-headed arrow, and a split move pointer while dragging; a click on the grip sizes the toolbar to its maximum or minimum. | leave | outside the desktop-only scope: pointer shapes of the rebar control. | - |
| w99-08-254 | Toolbar buttons can run an action, set a state, or be split buttons with a default action and a menu (Back plus recent pages). | adopt | | button, top-bar |
| w99-08-255 | Buttons hidden by a narrow toolbar are listed in a menu opened by a double-chevron button. | adapt | An overflow button labelled "More" with a three-dot icon opens a menu of the hidden actions; no chevron glyph. | top-bar, menu |
| w99-08-256 | Toolbar buttons show a 3-D hover effect and can track from monochrome to colour images on hover. | adapt | Hover uses a state layer; icons stay monochrome. | button, motion |
| w99-08-257 | A toolbar frame can replace the menu bar for customisation if the standard keyboard interface for menu bars is kept. | adopt | | top-bar, menu |
| w99-08-258 | Toolbar buttons return to the up state after use; a state button shows the option-set look; a tool mode button also changes the pointer. | adapt | A toggle button shows a pressed state with a filled background and an aria-pressed state; the pointer changes in tool modes. | button, top-bar |
| w99-08-259 | Provide toolbar button sizes of at least 22 x 21 px and 28 x 26 px including the border. | adapt | Toolbar button size comes from a size token (icon 16 px); a larger setting uses the next token. | button, top-bar, spacing |
| w99-08-260 | Toolbar buttons carry a graphic: 16 x 16 px in 16 and 256 colours, and 20 x 20 px in 256 colours; proportional sizes on very high resolution. | adapt | 16 px and 20 px monochrome SVG icons from the sprite. | icons, top-bar |
| w99-08-261 | A toolbar button label sits below the image, or to the right if always shown (to tell apart buttons that share an image). | adopt | | button, top-bar |
| w99-08-262 | Toolbar button text is book-title case, one or two words, following menu and command button text rules. | adapt | Sentence case, one or two words. | button, writing |
| w99-08-263 | The default toolbar shows 16 x 16 px colour images without labels except for buttons that need labels; tooltips give the label; offer an option to show all labels and remember the size preference. | adopt | | top-bar, tooltip |
| w99-08-264 | The status bar control has an optional size grip for resizing the window. | leave | outside the desktop-only scope: operating-system window resizing. | - |
| w99-08-265 | A window shows the size grip in only one place; hiding the status bar restores the grip at the scroll bar corner. | leave | outside the desktop-only scope: operating-system window resizing. | - |
