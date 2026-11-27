---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Java Look and Feel Design Guidelines, second edition: Backmatter"
document: java-2001
chapters:
  - "Backmatter"
  - "Keyboard Shortcuts, Mnemonics, and Other Keyboard Operations"
  - "Graphics Repository"
  - "Localization Word Lists"
  - "Switching Look and Feel Designs"
source: https://aresluna.org/ui-style-guides/Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html
pages: 36
read: in full
---

# Backmatter, Appendixes A to D (Java L&F 2001)

## What it covers
Part IV lists the backmatter. Appendix A gives the common keyboard shortcuts (Table 12), common menu mnemonics (Table 13) and 21 component keyboard tables (Tables 14 to 33), reproduced in full below. Appendix B is a repository of toolbar and menu graphics with their names, tool tips, shortcuts and mnemonics (the graphics themselves are images and are not in the text). Appendix C is a nine-language translation word list (its scope is noted below). Appendix D says why not to let users switch look and feel and how to present the choice if you must.

## Principles
- Every mouse action has a keyboard operation; navigation, activation and selection are separate ideas.
- Use the same shortcut for the same command, keep shortcuts unique within an application, and reserve the key sequences even where not yet implemented.
- Attach shortcuts to simple, constantly used features (Ctrl-X for Cut).
- 16 x 16 pixel graphics for menu items, 24 x 24 pixel graphics for toolbar buttons.
- A look and feel is more than component appearance: layout and terminology are part of it, so do not offer runtime switching without careful consideration.

## Rules and values
### Part IV: Backmatter
- Lists the parts of the backmatter: Appendix A (Keyboard Shortcuts, Mnemonics, and Other Keyboard Operations), Appendix B (Graphics Repository), Appendix C (Localization Word Lists), Appendix D (Switching Look and Feel Designs), Glossary.

### A: Keyboard Shortcuts, Mnemonics, and Other Keyboard Operations
- The appendix lists common shortcuts and mnemonics alphabetically and summarises JFC keyboard navigation, activation and selection in tables arranged alphabetically by component. Left column: the key operation; right column: the action.
- Navigating: move input focus from one component to another. Activating: operate the component. Selecting: choose one or more objects (text, icons) for a later action.
- Navigation keys:
  - Tab: moves focus to the next component or the first member of the next group (the upper-left component in left-to-right reading order).
  - Ctrl-Tab: same as Tab, when the current component accepts a tab (text fields, tables, text areas, tabbed panes).
  - Shift-Tab: moves focus to the previous component or last component of the previous group, exactly reversing Tab.
  - Ctrl-Shift-Tab: the same as Shift-Tab, working when the current component accepts tabs.
  - Arrow keys: move focus between members of a group (menu items, tabs in a tabbed pane, characters in a text component).
- Several operations for one action are separated by commas (Home and Ctrl-Home both move to the start of a list).
- Provide multiple operations that allow for differences between operating environments if the application runs on several.
- Some operations may be incomplete or not implemented; reserve the key sequences for future versions of the JFC and Java 2 platform.
- Arrow keys ignore the component orientation feature: the right arrow always moves right, whatever the locale's writing direction.

### Common Keyboard Shortcuts
- Table 12 lists shortcuts used and available; an application may reuse a shortcut if it does not provide, and will not add, the function. Table 8 (in the source's menu chapter) arranges them by menu.

| Sequence | Equivalent |
|---|---|
| Ctrl-A | Select All (Edit menu) |
| Ctrl-B | Bold (Format menu) |
| Ctrl-C | Copy (Edit menu) |
| Ctrl-E | Align Center (Format menu) |
| Ctrl-F | Find (Edit menu) |
| Ctrl-G | Find Again (Edit menu) |
| Ctrl-H | Replace (Edit menu) |
| Ctrl-I | Italic (Format menu) |
| Ctrl-L | Align Left (Format menu) |
| Ctrl-N | New (File menu) |
| Ctrl-O | Open (File menu) |
| Ctrl-P | Print (File menu) |
| Ctrl-R | Align Right (Format menu) |
| Ctrl-S | Save (File menu) |
| Ctrl-U | Underline (Format menu) |
| Ctrl-V | Paste (Edit menu) |
| Ctrl-W | Close (File menu) |
| Ctrl-X | Cut (Edit menu) |
| Ctrl-Y | Redo (Edit menu) |
| Ctrl-Z | Undo (Edit menu) |
| Delete | Delete (Edit menu) |
| F1 | Help |
| F5 | Refresh |
| Shift-F1 | Contextual help |

### Common Mnemonics
- Table 13: alphabetical list of common mnemonics for items in the common menus; use it to see which are taken and which are free. Table 9 orders them by menu.

| Letter | Menu items |
|---|---|
| A | Select All (Edit), Save As (File), About Application (Help) |
| B | Bold (Format) |
| C | Copy (Edit), Close (File), Align Center (Format), Contents (Help) |
| D | Delete (Edit), Details (View) |
| E | Edit menu |
| F | File menu, Find (Edit), Filter (View) |
| G | Large Icons (View) |
| H | Help menu |
| I | Index (Help), Italic (Format) |
| L | Align Left (Format), List (View) |
| M | Small Icons (View) |
| N | Find Again (Edit), New (File) |
| O | Open (File), Zoom Out (View) |
| P | Paste (Edit), Print (File) |
| R | Format menu, Redo (Edit), Align Right (Format), Refresh (View) |
| S | Save (File), Search (Help), Sort By (View) |
| T | Cut (Edit), Tutorial (Help) |
| U | Undo (Edit), Page Setup (File), Underline (Format) |
| V | View menu |
| X | Exit (File) |
| Z | Zoom In (View) |

### Backing Windows and Internal Windows
- Table 14, keyboard operations for backing windows and internal windows:

| Keyboard operation | Action |
|---|---|
| Ctrl-F4 | Closes the internal window that has keyboard focus |
| Ctrl-F7 | Moves the internal window (switches to internal window mode, then arrow keys move it) |
| Ctrl-F8 | Resizes the internal window (switches to internal window mode, then arrow keys resize it) |
| Ctrl-F9 | Minimizes the internal window |
| Ctrl-Esc, Ctrl-Tab, Shift-Esc, Shift-Tab | Navigates first between open internal windows, then among minimized ones (Control and Shift work with Escape as with Tab) |
| Ctrl-F5, Enter, Return | Opens the minimized internal window that has keyboard focus |
| Ctrl-F6, Ctrl-Shift-F6 | Navigates among associated internal windows on the backing window and between an internal window and an associated secondary window |
| Ctrl-spacebar | Displays the contextual menu in MDI |

### Checkboxes
- Table 15: Spacebar switches the checkbox setting.

### Combo Boxes
- Table 16:

| Keyboard operation | Action |
|---|---|
| Spacebar, down arrow, Alt-down arrow | Posts the associated list |
| Up arrow, down arrow | With the list posted, moves the highlight up or down, selecting the highlighted item |
| Enter, Return, spacebar | Closes the list, keeping the latest selection |
| Escape | Closes the list, returning to the prior selection |

### Command Buttons
- Table 17:

| Keyboard operation | Action |
|---|---|
| Spacebar | Activates the command button with keyboard focus |
| Enter, Return | Activates the default button (no focus required) |
| Escape | Activates the Cancel button (no focus required) |

### HTML Editor Kits
- HTML editor kits use the sequences of Table 28 plus Table 18:

| Keyboard operation | Action |
|---|---|
| Tab, Ctrl-Tab, Shift-Tab, Ctrl-Shift-Tab | Navigates to links and other focusable elements |
| Enter, Return, spacebar | Activates a link |

### List Components
- Table 19 assumes multiple selection in list boxes and selectable lists:

| Keyboard operation | Action |
|---|---|
| Up arrow | Moves focus up one row or line and selects the item |
| Down arrow | Moves focus down one row or line and selects the item |
| Page Up | Moves focus up one information pane minus one line, selecting the first line in the pane |
| Page Down | Moves focus down one information pane minus one line, selecting the last line in the pane |
| Home, Ctrl-Home | Moves focus to the beginning of the list |
| End, Ctrl-End | Moves focus to the end of the list |
| Ctrl-A, Ctrl-/ | Selects all items |
| Ctrl-\ | Deselects all items |
| Spacebar | Makes a selection and deselects any previous selection |
| Ctrl-spacebar | Switches the selection without affecting previous selections |
| Shift-spacebar | Extends the selection |
| Shift-down arrow | Extends the selection down one item |
| Shift-up arrow | Extends the selection up one item |
| Shift-Home | Extends the selection to the beginning of the list |
| Shift-End | Extends the selection to the end of the list |
| Shift-PgUp | Extends the selection up one information pane |
| Shift-PgDn | Extends the selection down one information pane |

### Menus
- Table 20 applies to menu bars, drop-down menus, submenus, contextual menus, menu items, radio button menu items and checkbox menu items. In the Java 2 SDK contextual menus cannot be posted from the keyboard.

| Keyboard operation | Action |
|---|---|
| F10 | Moves focus to the menu bar and posts the first menu |
| Shift-F10 | Displays the contextual menu |
| Right arrow and left arrow | Navigates right or left among menu-bar titles, posting the current menu; right arrow displays submenus; left arrow goes back from a submenu to the higher-level menu |
| Up arrow | Navigates within menus, displaying submenus |
| Down arrow | Navigates within menus, moving to the next item without displaying a submenu |
| Enter, Return, spacebar | Activates the menu item, dismisses the menu and returns to the last window item that had focus |
| Escape | Dismisses the menu without action and returns focus to the last component that had it; in a submenu, dismisses the submenu and returns to the higher-level drop-down or contextual menu |

### Radio Buttons
- Table 21: Spacebar turns on the radio button.

### Scrollbars
- Users operate scrollbars from the keyboard when focus is anywhere in the scroll pane; with nested scroll panes the innermost scrollbar is operated. Table 22:

| Keyboard operation | Action |
|---|---|
| Up arrow | Moves the information pane up one line |
| Down arrow | Moves the information pane down one line |
| Page Up | Moves up one information pane minus one line |
| Page Down | Moves down one information pane minus one line |
| Ctrl-Home | Moves to the beginning of the data |
| Ctrl-End | Moves to the end of the data |
| Ctrl-PgDn | Moves right one information pane minus one column |
| Ctrl-PgUp | Moves left one information pane minus one line or column |

### Secondary Windows and Utility Windows
- Table 23 applies to dialog boxes, alert boxes and utility windows. Keyboard navigation support for the JDialogPane component is not fully operational in the Java 2 SDK; the Escape action must be programmed.

| Keyboard operation | Action |
|---|---|
| Alt-F6 | Navigates into a secondary window; from a secondary window, to the associated higher-level window |
| Escape | Activates the Cancel button (no focus needed) |
| Enter, Return | Activates the default command button (no focus needed) |

### Sliders
- Table 24 (vertical or horizontal sliders):

| Keyboard operation | Action |
|---|---|
| Arrow keys | Change the slider value |
| Home | Moves to the leading-edge value (left edge or bottom in left-to-right order) |
| End | Moves to the trailing-edge value (right edge or top) |
| Page Up, Ctrl-PgUp | Jumps towards the right or top (about 20% of the scale) |
| Page Down, Ctrl-PgDn | Jumps towards the left or bottom (about 20% of the scale) |

### Split Panes
- Table 25. After users enter a split pane, Tab cycles focus to the components within it.

| Keyboard operation | Action |
|---|---|
| Tab, F6 | Navigates between split panes and gives focus to the last element that had focus |
| F8 | Gives focus to the splitter bar |
| Arrow keys, Home, End | Change the splitter bar location |

### Tabbed Panes
- Table 26. When a tabbed pane first gets focus, the focus goes to a tab, not a content pane.

| Keyboard operation | Action |
|---|---|
| Arrow keys | Navigate through tabs |
| Ctrl-down arrow | Moves from a tab to its content pane |
| Ctrl-up arrow | Moves from a content pane to its tab |
| Ctrl-PgDn | Moves to the next content pane (changing the tab) |
| Ctrl-PgUp | Moves to the previous content pane (changing the tab) |

### Tables
- Table 27:

| Keyboard operation | Action |
|---|---|
| Enter (or Return) | Deselects the current selection and moves focus down one cell |
| Shift-Enter (or Shift-Return) | Deselects and moves focus up one cell |
| Tab | Deselects and moves focus right one cell |
| Shift-Tab | Deselects and moves focus left one cell |
| Down arrow | Deselects and moves focus down one cell |
| Up arrow | Deselects and moves focus up one cell |
| Page Down | Deselects, scrolls down one information pane and selects the last visible cell in the current column |
| Page Up | Deselects, scrolls up one information pane and gives focus to the first visible cell in the current column |
| Ctrl-PgUp | Deselects, scrolls left one information pane and gives focus to the first visible cell in the current row |
| Ctrl-PgDn | Deselects, scrolls right one information pane and selects the last visible cell in the current row |
| Home | Moves focus and pane to the first cell in the current row |
| End | Moves focus and pane to the last cell in the current row |
| Ctrl-Home | Moves focus and pane to the first cell in the current column |
| Ctrl-End | Moves focus and pane to the last cell in the current column |
| F2 | Enables editing in a cell |
| Escape | Resets the cell to its state before editing |
| Ctrl-A | Selects the entire table |
| Shift-down arrow | Extends the selection down one row |
| Shift-up arrow | Extends the selection up one row |
| Shift-left arrow | Extends the selection left one column |
| Shift-right arrow | Extends the selection right one column |
| Shift-Home | Extends the selection to the beginning of the row |
| Shift-End | Extends the selection to the end of the row |
| Ctrl-up arrow | Navigates up one row without affecting the selection |
| Ctrl-down arrow | Navigates down one row without affecting the selection |
| Ctrl-Shift-up arrow | Navigates up one row and selects the new item without deselecting current selections |
| Ctrl-Shift-down arrow | Navigates down one row and selects the new item without deselecting current selections |
| Ctrl-Shift-Home | Extends the selection to the beginning of the column |
| Ctrl-Shift-End | Extends the selection to the end of the column |
| Shift-PgDn | Extends the selection down one information pane |
| Shift-PgUp | Extends the selection up one information pane |
| Ctrl-Shift-PgDn | Extends the selection right one information pane |
| Ctrl-Shift-PgUp | Extends the selection left one information pane |

### Text Areas and Default and Styled Text Editor Kits
- Table 28:

| Keyboard operation | Action |
|---|---|
| Up arrow | Moves the insertion point up one line |
| Down arrow | Moves the insertion point down one line |
| Left arrow | Moves the insertion point left one component or character |
| Right arrow | Moves the insertion point right one component or character |
| Page Up | Moves up one information pane |
| Page Down | Moves down one information pane |
| Ctrl-PgUp | Moves left one information pane |
| Ctrl-PgDn | Moves right one information pane |
| Home | Moves to the beginning of the line |
| End | Moves to the end of the row or line |
| Ctrl-Home | Moves to the beginning of the data |
| Ctrl-End | Moves to the end of the data |
| Ctrl-left arrow | Moves to the beginning of the previous word |
| Ctrl-right arrow | Moves to the beginning of the next word |
| Ctrl-A, Ctrl-/ | Selects all |
| Ctrl-\ | Deselects all |
| Shift-up arrow | Extends the selection up one line |
| Shift-down arrow | Extends the selection down one line |
| Shift-left arrow | Extends the selection left one character |
| Shift-right arrow | Extends the selection right one character |
| Shift-PgUp | Extends the selection up one information pane |
| Shift-PgDn | Extends the selection down one information pane |
| Ctrl-Shift-PgUp | Extends the selection left one information pane |
| Ctrl-Shift-PgDn | Extends the selection right one information pane |
| Shift-Home | Extends the selection to the beginning of the line |
| Shift-End | Extends the selection to the end of the line |
| Ctrl-Shift-Home | Extends the selection to the beginning of the data |
| Ctrl-Shift-End | Extends the selection to the end of the data |
| Ctrl-Shift-right arrow | Extends the selection to the next word |
| Ctrl-Shift-left arrow | Extends the selection to the previous word |

### Text Fields
- Table 29:

| Keyboard operation | Action |
|---|---|
| Right arrow | Moves the insertion point one character right |
| Left arrow | Moves the insertion point one character left |
| Ctrl-right arrow | Moves to the beginning of the next word |
| Ctrl-left arrow | Moves to the beginning of the current word, or if already there, to the beginning of the previous word |
| Home | Moves to the beginning of the field |
| End | Moves to the end of the field |
| Shift-Home | Extends the selection to the beginning of the line |
| Shift-End | Extends the selection to the end of the line |
| Shift-left arrow | Extends the selection one character left |
| Shift-right arrow | Extends the selection one character right |
| Ctrl-Shift-left arrow | Extends the selection to the previous word |
| Ctrl-Shift-right arrow | Extends the selection to the next word |
| Ctrl-A | Selects all characters in the field |

### Toggle Buttons
- Table 30: Spacebar switches the button on or off.

### Tool Tips
- Table 31:

| Keyboard operation | Action |
|---|---|
| Ctrl-F1 | Displays or dismisses the tool tip |
| Escape | Dismisses the tool tip |

### Toolbars
- Table 32:

| Keyboard operation | Action |
|---|---|
| Arrow keys | Navigate within the toolbar |
| Spacebar | Activates the toolbar button |

### Tree Components
- Table 33:

| Keyboard operation | Action |
|---|---|
| Right arrow | Expands the current node |
| Left arrow | Collapses the current node |
| Up arrow | Moves the selection up one node |
| Down arrow | Moves the selection down one node |
| Home | Moves the selection to the first node |
| End | Moves the selection to the last node |
| Page Up | Scrolls up one information pane |
| Page Down | Scrolls down one information pane |
| Ctrl-PgUp | Moves left one information pane if not everything is visible horizontally |
| Ctrl-PgDn | Moves right one information pane if not everything is visible horizontally |
| Ctrl-A, Ctrl-/ | Selects all nodes |
| Ctrl-\ | Deselects all |
| Shift-up arrow | Extends the selection up |
| Shift-down arrow | Extends the selection down |
| Shift-Home | Extends the selection to the beginning of the tree |
| Shift-End | Extends the selection to the end of the tree |
| Shift-PgUp | Extends the selection up one information pane |
| Shift-PgDn | Extends the selection down one information pane |
| Ctrl-Shift-PgDn | Extends the selection right one information pane |
| Ctrl-Shift-PgUp | Extends the selection left one information pane |

### B: Graphics Repository
- Toolbar button and menu item graphics designed for Java look and feel applications, from the Java Look and Feel Graphics Repository (companion CD-ROM). As a general rule use 16 x 16 pixel graphics for menu items and 24 x 24 pixel graphics for toolbar buttons.
- Six groups: General, Navigation, Text, Tables, Media, Development tools.
- Each entry gives: small and large graphics (16 x 16 and 24 x 24); a description of the concept (usable, modified, in a status bar); a name (menu item or button text; variables in curly braces such as {Object Name} should be filled with the runtime value if available); a tool tip (brief phrase near the pointer; variables likewise); a keyboard shortcut (usually a modifier and a character key; attach to simple, constantly used features such as Ctrl-X for Cut; unique within the application; see Table 8); mnemonics (letters to underline in order of preference; choose among them for consistency); the file name (.../toolbarButtonGraphics/groupName/NameSize.gif); other notes.
- File layout: all graphics sit in the toolbarButtonGraphics folder of the Java Archive, in a groupName subfolder (two Stop graphics exist: media transport and general).
- Provide both graphics and text in a toolbar where appropriate (novice, occasional and low-vision users); if both are shown, let users choose text only, graphics only, or both.
- The information can be used to create Swing actions.
- Entry notes: Add and New graphics carry an indicator in the lower-right corner of the document graphic (plus symbol for Add, twinkle for New); the Stop feature should be available only when there is an activity to halt; Preferences, Properties and Page Setup use properties indicators (page setup properties: printer selection, orientation, size); Find In works within an object (a document) while Search works across objects (several documents in a folder); Cut, Copy, Delete and Remove cross-refer (Delete versus Remove versus Cut); Help provides browsing, search and reading with more options than contextual help but may need tangential activity; About refers to Designing About Boxes; Down To and Up are for vertically oriented objects and Forward To and Back To for horizontally oriented ones; alignment, justification and type-style graphics are for text only (use the generic Align and Justify graphics for other objects); Pause resumes where it left off; media transport graphics are only for media transport or other temporal events; Volume is only for audio media.
- The tables below list every entry by name.

### General Graphics

**Adding Objects**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Add | Add {Object Name} |  | A, D |
| New | New {Object Name} | Ctrl-N | N, W |
| Open | Open {Object Name} | Ctrl-O | O, P, N |

**Saving Edits or Checkpoints**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Save | Save | Ctrl-S | S, V |
| Save All | Save All |  | A, S, V, L |
| Save As | Save As |  | A, S, V |

**Stopping a Task**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Stop | Stop {Action or Process} |  | S, T, P |

**Updating the Screen Display**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Refresh | Refresh {Object Name} |  | R, F, S, H |

**Changing Magnification Levels**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Zoom | Zoom |  | Z, M |
| Zoom In | Zoom In |  | I, Z, N, M |
| Zoom Out | Zoom Out |  | O, Z, T, M |

**Specifying Preferences and**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Preferences | Preferences |  | P, R, F |
| Properties | Properties |  | P, R, T, S |

**Printing**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Page Setup | Page Setup |  | G, S, P |
| Print | Print | Ctrl-P | P, R, N |
| Print Preview | Print Preview |  | R, P, V, W |

**Displaying and Retrieving Previously**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Bookmarks | Bookmarks |  | B, K, M, R |
| History | History |  | H, S, T, Y |

**Creating and Sending Electronic Mail**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Compose Mail | Compose Mail |  | M, L, C |
| Send Mail | Send Mail |  | S, M, L, N |

**Aligning Objects**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Align Bottom | Align Bottom {Object Name} |  | B, T, M |
| Align Center | Align Center {Object Name} | Ctrl-E | C, N, T, R |
| Align Left | Align Left {Object Name} | Ctrl-L | L, F, T |
| Align Right | Align Right {Object Name} | Ctrl-R | R, G, H, T |
| Align Top | Align Top {Object Name} |  | T, P |

**Justifying Objects**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Horizontally Justify | Horizontally Justify {Object Name} |  | H, R, Z |
| Vertically Justify | Vertically Justify {Object Name} |  | V, R, T |

**Searching**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Find In | Find In {Scope} | Ctrl-F | F, N, D |
| Find Again | Find Again {Object Name} | Ctrl-G | A, G, N |
| Replace | Replace | Ctrl-H | R, P, L, C |
| Search | Search {Object Name} {in Scope} |  | S, R, C, H |

**Editing Objects and Data**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Copy | Copy | Ctrl-C | C, P, Y |
| Cut | Cut | Ctrl-X | T, C |
| Delete | Delete | Delete | D, L, T |
| Remove | Remove |  | R, M, V |
| Paste | Paste | Ctrl-V | P, S, T |
| Edit | Edit |  | E, D, T |
| Undo | Undo {Action} | Ctrl-Z | U, N, D |
| Redo | Redo {Action} | Ctrl-Y | R, D |

**Importing and Exporting Objects**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Import | Import |  | I, M, P, T |
| Export | Export |  | X, E, P, T |

**Providing Help and Information**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Help | Help | F1 | H, L, P |
| Contextual Help | Contextual Help | Shift-F1 | C, T, X, H |
| Information | Information |  | I, N, F, O |
| About | About {Application Name} |  | A, B, T |
| Tip of the Day | Tip of the Day |  | T, D, P |

### Navigation

**Vertical Traversal**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Down To | Down to {Location} | Alt-down arrow | D, W, N |
| Up | Up to {Location} | Alt-up arrow | U, P |

**Horizontal Traversal**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Back To | Back to {Location} | Alt-left arrow | B, C, K |
| Forward To | Forward to {Location} | Alt-right arrow | F, R, W, D |

**Returning to an Initial Location**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Home To | Home To {Location} | Home | H, M, O |

### Table Graphics

**Column Operations**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Delete Column | Delete Column |  | C, D, L, T |
| Insert Column After | Insert Column After |  | C, I, A |
| Insert Column Before | Insert Column Before |  | C, I, B |

**Row Operations**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Delete Row | Delete Row |  | R, D, W, L |
| Insert Row After | Insert Row After |  | R, I, A |
| Insert Row Before | Insert Row Before |  | R, I, B |

### Text

**Text Alignment and Justification**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Align Center | Align Center | Ctrl-E | C, N, T, R |
| Justify | Justify |  | J, S, T, F |
| Align Left | Align Left | Ctrl-L | L, F, T |
| Align Right | Align Right | Ctrl-R | R, G, H, T |

**Type Style Graphics**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Bold | Bold | Ctrl-B | B, L, D |
| Italic | Italic | Ctrl-I | I, T, L, C |
| Normal | Normal |  | N, R, M, L |
| Underline | Underline | Ctrl-U | U, N, D, R |

### Media

**Creating a Movie**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Movie | Movie |  | M, V, O |

**Moving Through Time-Based Media**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Fast Forward | Fast Forward |  | F, S, T |
| Pause | Pause |  | P, S, A |
| Play | Play |  | P, L, Y |
| Rewind | Rewind |  | R, W, N, D |
| Step Back | Step Back |  | B, C, K, S |
| Step Forward | Step Forward |  | F, R, W, D |
| Stop | Stop |  | S, T, P |
| Volume | Volume |  | V, L, M |

### Graphics for Development Tools

**Creating and Deploying Applications and Applets**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Applet | Applet |  | A, P, L, T |
| Application | Application |  | A, P, L, N |
| J2EE Application | J2EE Application |  | E, A, P, L, C |
| J2EE Application Client | J2EE Application Client |  | C, L, N, T |
| Add J2EE Application Client | Add J2EE Application Client |  | C, L, N, T, A |
| J2EE Server | J2EE Server |  | S, R, V |
| Deploy Application | Deploy Application |  | D, P, L, Y, A |

**Creating and Adding Beans and Enterprise Beans**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Bean | Bean |  | B, N, E |
| Add Bean | Add Bean |  | B, N, D |
| Enterprise JavaBean | Enterprise JavaBean (tool tip: Enterprise Bean) |  | E, J, B, N, T, P |

**Creating Hosts and Servers**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| Host | Host |  | H, S, T |
| Server | Server |  | S, R, V |

**Creating and Adding Java Archive Files**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| JAR | Java Archive |  | J, R, A |
| Enterprise JavaBean JAR | Enterprise JavaBean JAR |  | E, J, B, N, T, P |
| Add JAR | Add Java Archive |  | J, R, A, D |

**Creating and Adding Web Archive Files and Web Components**

| Graphic | Name (menu item or button text) | Shortcut | Mnemonic (in order of preference) |
|---|---|---|---|
| WAR | J2EE Web Archive |  | W, R, A |
| Add WAR | Add J2EE Web Archive |  | W, B, R, C |
| Web Component | Web Component |  | W, B, C, M |
| Add Web Component | Add J2EE Web Component |  | W, B, C, A, D |


### C: Localization Word Lists
- 346 numbered English terms and phrases found when using or developing standard Java applications with the Java look and feel, translated into French, German, Spanish, Italian, Swedish (Table 34, European languages) and Japanese, Simplified Chinese, Traditional Chinese, Korean (Tables 35 to 38, one table per Asian language).
- Conventions: terms for menu names, menu items or button text are in boldface; parenthetical English explanations are not necessarily translated; synonyms are separated by commas in some languages.
- The Asian-language columns are empty in the text of the source pages (the characters were not carried over); only the numbered English terms are readable in Tables 35 to 38. The European table is readable in full.
- Alphabetical coverage runs from "About {Application} (item in Help menu)" to "zooming panes". Representative rows of Table 34 (English, French, German, Spanish, Italian, Swedish):

| No. | English | French | German | Spanish | Italian | Swedish |
|---|---|---|---|---|---|---|
| 1 | About {Application} (item in Help menu) | A propos de l'application | Anwendungsinfo | Acerca de (la aplicación) | Informazioni sull'applicazione | Om prognamn |
| 7 | alert boxes | boîtes d'alerte | Warnfelder | cuadros de diálogo de alerta | finestre di avviso | varningsrutor |
| 49 | command buttons | boutons de commande | Befehlsschaltflächen | botones de comando | pulsanti di comando | kommandoknapp |
| 61 | Copy (item in Edit menu) | Copier | Kopieren | Copiar | Copia | Kopiera |
| 157 | keyboard focus | zone d'entrée clavier | Tastaturfokus | orientación del teclado | immissione da tastiera | tangentbordsaktiverat |
| 169 | Log In (button in login splash screen) | Connexion | Anmelden | Iniciar sesión | Login | Logga in |
| 253 | Reset (button) | Restaurer | Zurücksetzen | Restablecer | Reimposta | Återställ |
| 265 | scroll arrows | flèches de défilement | Bildlaufpfeile | flechas de desplazamiento | frecce di scorrimento | rullningspilar |
| 325 | Underline (item in Format menu) | Souligner | Unterstreichen | Subrayar | Sottolinea | Understruken |

### D: Switching Look and Feel Designs
- Developers may want users to switch the appearance of components. The appendix explains the pitfalls and, if switching is needed, how to present it. Switching is intended as a design-time feature, not a runtime feature.

### Pitfalls of User-Controlled Switching
- The pluggable look and feel mechanism lets users select the look and feel, but this is misleading: much of an application's feel is its general design, layout and terminology.
- It is usually unwise to let end users swap look and feel designs while working. Swapping changes component appearance only; layout and vocabulary stay (menu titles do not change).
- The JFC has no special provisions for switching on the fly; there is no guarantee an interface designed properly for one look and feel migrates cleanly to another.
- Successful switching needs infrastructure that understands each platform's design, layout and nomenclature; a Microsoft Windows, Mac OS or CDE application is more than its components' appearance.
- Do not enable user-controlled look and feel switching without careful consideration.
- Figure 201: a CDE-style file chooser built from Swing components. Figure 202: a component-level switch to the Macintosh look and feel, which does not produce a Macintosh file chooser. Figure 203: the correct transformation, following Macintosh style (it needs a higher-level understanding of the platform's design principles).
- A specific application could provide correct layout and nomenclature for each look and feel it supports, at significant cost.
- For more than one target platform, consider a cross-platform look and feel such as the Java look and feel.

### Guidelines for Switching Look and Feel Designs
- If you must switch, follow these guidelines.

### How to Present the Choice
- Put the choice of look and feel inside the application's preferences dialog box.
- List the application's default look and feel first; if the default is the Java look and feel, follow it with the look and feel of the platform the application most likely runs on. Make these radio button menu items, because only one main look and feel can be active at a time.

### Nomenclature
- Always write "Java look and feel", not "Java" or "Metal" (Metal is the package name for the Java look and feel).

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| jlf-ap-01 | Provide a keyboard operation for every mouse action; separate navigating, activating and selecting. | adopt | | accessibility, interaction |
| jlf-ap-02 | Tab moves to the next component or the first member of the next group (upper-left in reading order); Shift-Tab reverses exactly. | adopt | | accessibility, interaction |
| jlf-ap-03 | Ctrl-Tab and Ctrl-Shift-Tab move focus out of components that accept a tab (text fields, tables, text areas, tabbed panes). | adopt | | accessibility, text-field |
| jlf-ap-04 | Arrow keys move focus within a group (menu items, tabs, characters), independent of locale direction. | adopt | | accessibility, interaction |
| jlf-ap-05 | List several key operations for one action where environments differ; reserve key sequences for later features. | adopt | | accessibility |
| jlf-ap-06 | Common shortcut table (Ctrl-A, B, C, E, F, G, H, I, L, N, O, P, R, S, U, V, W, X, Y, Z, Delete, F1, F5, Shift-F1); free ones may be reused only if the function is never added. | adapt | Same keys with Command in place of Ctrl on macOS; Redo Command-Shift-Z per reference/apple-desktop/2014-menus.md; Quit not Exit. | menu, accessibility |
| jlf-ap-07 | Common mnemonic table by letter for common menu items; do not duplicate mnemonics. | adapt | Underlined access letters shown only where the platform uses them; the table is a collision check for any access letter drawn. | menu, accessibility |
| jlf-ap-08 | Backing and internal window keys (Ctrl-F4, F5, F6, F7, F8, F9, Ctrl-Esc, Ctrl-spacebar). | leave | outside the desktop-only scope: MDI internal windows are not drawn | - |
| jlf-ap-09 | Checkbox: spacebar toggles; toggle button: spacebar switches; radio: spacebar turns on. | adopt | | checkbox-radio, button, accessibility |
| jlf-ap-10 | Combo box: space, Down, Alt-Down post the list; Up and Down move and select; Enter, Return or space close keeping the choice; Escape closes returning to the prior choice. | adopt | | select, accessibility |
| jlf-ap-11 | Buttons: space activates the focused button; Enter activates the default and Escape the Cancel button without focus. | adopt | | button, popover-dialog |
| jlf-ap-12 | Dialog: Escape is Cancel, Enter is default, Alt-F6 moves to the associated window. | adapt | Escape and Enter as stated; Alt-F6 window cycling is left to the platform. | popover-dialog |
| jlf-ap-13 | HTML pane: Tab keys move to links; Enter, Return or space activate. | adopt | | link, accessibility |
| jlf-ap-14 | List keys: arrows move and select, Page keys move one pane minus one line, Home and End, Ctrl-A or Ctrl-/ selects all, Ctrl-\ deselects all, space selects, Ctrl-space toggles, Shift-space and Shift-arrows extend. | adapt | Command in place of Ctrl on macOS. | data-table, select, accessibility |
| jlf-ap-15 | Menu keys: F10 menu bar, Shift-F10 contextual menu, left and right between titles and submenus, up and down within menus, Enter, Return or space activate, Escape dismisses (submenu back one level). | adapt | Shift-F10 and the context-menu key open the contextual menu (not available in the source toolkit); Escape closes one level. | menu, accessibility |
| jlf-ap-16 | Scrollbar keys: arrows scroll one line, Page one pane minus one line, Ctrl-Home and Ctrl-End, Ctrl-PgUp and Ctrl-PgDn horizontally; the innermost scroll pane responds. | adopt | | interaction, accessibility |
| jlf-ap-17 | Slider keys: arrows change value, Home and End reach the extremes, Page keys jump about 20% of the scale. | adopt | 20% jump as the page step. | form, accessibility |
| jlf-ap-18 | Split pane keys: Tab or F6 between panes, F8 to the splitter bar, arrows, Home and End move it. | adopt | | panel, accessibility |
| jlf-ap-19 | Tabbed pane keys: focus starts on a tab; arrows move through tabs; Ctrl-Down enters the content, Ctrl-Up returns to the tab; Ctrl-PgDn and Ctrl-PgUp change tab. | adopt | | tabs, accessibility |
| jlf-ap-20 | Table keys: Enter, Tab and arrows move focus and deselect; Page, Home, End and Ctrl variants jump; F2 edits a cell; Escape cancels the edit; Ctrl-A selects all; Shift and Ctrl-Shift extend by row, column or pane; Ctrl-arrows move without changing the selection. | adapt | Command in place of Ctrl on macOS; Return moves down a row on commit. | data-table, accessibility |
| jlf-ap-21 | Text area and text field keys: arrows, Ctrl-arrows by word, Home and End, Ctrl-Home and Ctrl-End, Page keys, select-all and Shift variants for extension. | adapt | The platform's own word and line movement keys on macOS (the Apple note's text layer drops modifier glyphs, so the exact keys are not quoted here). | text-field, accessibility |
| jlf-ap-22 | Tool tip keys: Ctrl-F1 shows or hides the tip, Escape dismisses it. | adopt | Tips also show on keyboard focus. | tooltip, accessibility |
| jlf-ap-23 | Toolbar keys: arrows navigate, space activates. | adopt | | top-bar, accessibility |
| jlf-ap-24 | Tree keys: Right expands, Left collapses, Up and Down move, Home and End, Page keys, select-all and Shift extension. | adopt | Keys are kept; the expand control is the row itself with no turner. | nav-item, accessibility |
| jlf-ap-25 | Graphics repository: 16 x 16 pixel graphics for menu items and 24 x 24 pixel graphics for toolbar buttons. | adopt | Two icon size tokens, 16 px and 24 px. | icons, menu, top-bar |
| jlf-ap-26 | Each toolbar or menu graphic has a name, a tool tip, an optional shortcut and ordered mnemonic choices; names carry runtime variables ({Object Name}) when known. | adopt | | icons, tooltip, menu, writing |
| jlf-ap-27 | Shortcuts go only on simple, constantly used features and are unique in the application. | adopt | | menu, accessibility |
| jlf-ap-28 | Offer text only, graphics only, or both on toolbar buttons. | adapt | Icon plus label by default; compact icon-only density as the option. | top-bar, button |
| jlf-ap-29 | Standard graphic names and tool tips: Add, New, Open, Save, Save All, Save As, Stop, Refresh, Zoom, Zoom In, Zoom Out, Preferences, Properties, Page Setup, Print, Print Preview, Bookmarks, History, Compose Mail, Send Mail, align and justify, Find In, Find Again, Replace, Search, Copy, Cut, Delete, Remove, Paste, Edit, Undo, Redo, Import, Export, Help, Contextual Help, Information, About, Tip of the Day. | adopt | Verb names reused as the guide's icon and command names. | icons, writing |
| jlf-ap-30 | Navigation graphics by orientation: Up and Down To for vertical objects, Back To and Forward To for horizontal ones, Home To. | adopt | | icons |
| jlf-ap-31 | Table, text and media graphics: insert and delete row and column; align, justify, bold, italic, normal, underline; transport controls (fast forward, pause, play, rewind, step, stop, volume) used only for temporal media and audio. | adopt | | icons, data-table |
| jlf-ap-32 | Development-tool graphics (applet, bean, J2EE, JAR, WAR, host, server). | leave | outside the desktop-only scope: Java enterprise development tooling icons, not part of a UI design system | - |
| jlf-ap-33 | Stop is available only while there is an activity to halt. | adopt | | button, progress |
| jlf-ap-34 | Localisation word list in nine languages. | leave | outside the desktop-only scope: translation word list for Java toolkit terms; the guide is English only | - |
| jlf-ap-35 | Do not offer runtime look and feel switching; layout and terminology are part of the feel. | adopt | | principles |
| jlf-ap-36 | If a choice is needed, put it in preferences, default first, as radio items. | adapt | The guide offers one theme (light); no switcher is drawn. If one is added it is a radio group in settings, default first. | form, checkbox-radio |
| jlf-ap-37 | Name the design "Java look and feel", never "Java" or "Metal". | leave | outside the desktop-only scope: product naming for the Java look and feel | - |
