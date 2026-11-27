---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: NeXTSTEP User Interface Guidelines: Chapter 6: Menus
document: nextstep-1993
chapters:
  - "Chapter 6: Menus"
source: https://aresluna.org/ui-style-guides/NeXT/NeXTSTEP%20User%20Interface%20Guidelines%20(1993).pdf
pages: PDF pages 113-146 (printed pages 99-132)
read: in full
---

# Chapter 6: Menus (NeXTSTEP 1993)

## What it covers
Menus are the point of entry for every function of an application. The chapter covers how menus work (the main menu, bringing it to the cursor, submenus, attaching, tearing off, removing, commands), how to implement menus (hierarchy, command names, panel-opening commands, disabling invalid commands, graphical devices), and the standard menus and commands (Main, Info, Document, Edit, Paste As, Spelling, Link, Find, Format, Font, Text, Windows, Services, Tools).

## Principles
- Menus give a point of entry for all functionality, obscure and common alike.
- Use the menu hierarchy to arrange commands in distinct, functionally identifiable menus; a well-defined set aids finding commands and understanding the application's structure.
- Standard menus, as far as possible, are among the easiest and best ways to ensure consistency between applications.
- Keep the hierarchy shallow.
- Commands shared by most applications should be arranged similarly in similar menus.
- Show state with controls in panels or with directly manipulable objects, not with arbitrary graphics in menus.

## Rules and values
### Menus (chapter opening)
- All visible menus of an application disappear when the user starts working in another application and reappear on return. Menus that were not on screen do not reappear.
- Menus are in two of the frontmost window tiers: above everything except attention panels and spring-loaded windows such as pop-up lists.
- Menus cannot be miniaturised; they are small and easily retrieved.
- Menus are hierarchical: choosing a command in one menu can produce another menu.
- Applications should use the hierarchy to arrange commands in distinct, functionally identifiable menus.

### How Menus Work
- Figure 6.1: a main menu (MyApp) with commands Info, Document, Edit, Services, Hide (h), Quit (q); the Services submenu with Define in Webster, Mail, Open in Workspace; labels: menu command, submenu symbol on commands that bring up a submenu, a disabled command, keyboard alternative shown on the right.
- Choose a command by pressing the mouse button anywhere in the menu's content area and releasing on the command. This can be a click, or a drag through the menu from command to command. Each command under the cursor while the button is down is highlighted.
- The user can often use a keyboard alternative: a character plus the Command key. Command-p is the standard alternative for Print. Details are in Chapter 3.

### The Main Menu
- Every application has at least one menu, the main menu. If it has only one, that menu holds all commands. Otherwise all other menus are submenus of another menu, and the main menu reaches all of them.
- The main menu is at the top of the hierarchy: it has no close button and always stays on screen while the application is active.
- By default the main menu appears in the upper left corner of the screen at startup. The user can drag it elsewhere, or set a default for all applications (except those whose main menus have been moved) in the Preferences application.

### Bringing the Main Menu to the Cursor
- If the user enables a mouse button in Preferences, pressing it (except over an application icon) shows a copy of the active application's main menu under the cursor. The copy stays until the button is released.
- The cursor starts directly over the main menu's title bar; the user drags down into the menu and its submenus to choose. On release the copy and its submenus disappear.
- See "Left and Right Orientation" in Chapter 3.

### Submenus
- The main menu is the only menu that is not a submenu; every other menu is a submenu of its supermenu.
- A submenu is tied to one command in its supermenu. It becomes visible and attaches when the user chooses that command.
- The user can drag from the controlling command into the submenu to choose. While the button is down the submenu stays visible and the controlling command stays highlighted; after the button goes up and the command runs, the submenu disappears.
- Programming note: the Application Kit handles all of this, including showing and hiding menus and commands (you specify when a command is disabled), tearing off submenus, associating commands with menus, making the keyboard alternative work, and detecting choices. Interface Builder gives access to it.

### Keeping a Submenu Attached
- The easiest way to attach a submenu is to click its controlling command. The user can also drag to the controlling command and release over it. The controlling command stays highlighted while the submenu is attached.
- A supermenu and its attached submenu act as one window: moving or closing the supermenu moves or closes the submenu. An attached submenu has no close button of its own. A submenu attached to the main menu is in the main menu's window tier.
- An attached submenu can have its own attached submenu. Figure: MyApp menu with Services attached, Services with Mail attached; moving the main menu moves all three.

### Tearing Off an Attached Submenu
- The user tears off an attached submenu by dragging it away from its supermenu. It then lives independently and gets, for the first time, its own close button, which marks it as torn off. Submenus attached to it move with it and stay attached.
- Figure: main menu and a detached Services menu with a close button and its own attached Mail submenu.
- The idea: bring up a submenu, tear it off and move it where it should stay. A torn-off submenu stays where the user puts it. To reattach it, the user must close it and choose its controlling command again.
- Pressing the mouse over the controlling command of a torn-off submenu shows a copy of the submenu temporarily next to its supermenu.

### Removing a Submenu from the Screen
- With the application active, an attached submenu goes away: by choosing its controlling command again; by choosing any other command in the supermenu; or by removing its supermenu from the screen (closing a torn-off supermenu removes its attached submenu).
- A torn-off submenu is removed by clicking its close button.

### Commands
- All commands use the targeted-action paradigm. Some need a selection (Copy, Paste, Miniaturize Window); others (Hide, Quit, Info) have the target built in.
- A chosen command, clicked or run by keyboard alternative, is highlighted. Keyboard alternatives can also run commands in menus that are off screen; then the menu's controlling command (or the supermenu's controlling command, if the supermenu is not visible) is highlighted, so the user gets immediate visual feedback that the alternative ran the command.
- Commands that control submenus only attach the submenu. They are marked with the submenu symbol.
- Commands that put things on screen: some bring up a standard window (New in the Document menu; Console in the Workspace Manager Tools menu); some put an attention panel up to clarify or complete the command (Save As asks for a file name); others bring up a panel that stands on its own, either informational (Help) or a control panel (Font, Find), similar to a submenu in opening a range of options.
- A command stays highlighted as long as its submenu is attached, or as long as its attention panel is on screen. It does not stay highlighted if it brings up a panel that is not an attention panel.
- A disabled command has dark gray text (not black) on the usual light gray background, is completely inoperative and does not highlight in response to user actions.

### Implementing Menus
- The Application Kit provides much of the interface; you decide the menu hierarchy, command names, when each command is valid, and keyboard alternatives.
- A command that is not valid should be disabled (see below). Chapter 3 lists the standard and recommended keyboard alternatives.

### Designing the Menu Hierarchy
- Start from the standard menus, especially the main menu.
- Keep the hierarchy as shallow as possible: a menu should generally be no more than two steps from the main menu; one step is better, as long as menus do not become too long or confusing.
- Figure: hierarchies of depth one and two (App, One, Two, ...).
- A menu should never have fewer than two commands, unless it grows and shrinks dynamically and happens to shrink below two. A menu with one item gets that item bumped up a level to replace the command that brings up the menu (see the Info menu).
- A menu can have as many submenus as it has commands, though only one can be attached at a time.
- A menu should appear only once in the hierarchy; it must not be the submenu of two menus.

### Choosing Command Names
- Names are short: one word if possible, otherwise a short phrase.
- Avoid abbreviations, especially non-standard or little-used ones.
- Applications in a language follow the same capitalisation rules. In English, commands are capitalised as in a title: first and last words and major words between begin with capitals.
- Each command name is unique; no two commands, even in different menus, share a name.

### Commands that Perform Actions
- The first word of an action command should be a verb, so it reads as a short imperative: Hide, Open, Save As, Revert to Saved.
- A command whose result depends on state changes its name so it always says what it will do, most clearly by changing the verb:

| First state | Second state | Notes |
|---|---|---|
| Show Ruler | Hide Ruler | |
| Show Grid | Hide Grid | |
| Use Grid | Ignore Grid | Do not use Grid On and Grid Off |
| Bold | Unbold | Bold is treated as a verb in this command |

- Avoid two commands in place of one renamed command, for example a Show Ruler followed by a Hide Ruler where one is always disabled.

### Commands that Bring Up Panels
- With one exception, a command that always brings up a panel has three dots right after its name, for example "Preferences...".
- The exception is a warning panel, such as the one shown when reverting to a saved version. The user could finish the action without the warning, so implying a useful panel is inaccurate; also, new users tend to open every panel by choosing every dotted command, and commands dangerous enough to need warnings should not be encouraged. The Workspace Manager Log Out command has no dots though it always brings up a warning panel.
- Do not put three dots after commands that only bring up a standard window (New Viewer in the Workspace Manager, New in the Document menu).
- Use three periods, not the ellipsis character, for the dots.
- If the command performs an action and the panel only helps complete it, name the command for the action and name the panel after the command. Save, Save As and Save To are action commands that bring up the Save panel.
- If the purpose is to bring up the panel, name the command after the panel, usually a noun phrase: Preferences, Spelling.
- A panel command should not normally have Panel in its name, since the dots say so. Add Panel only if the name would otherwise match another command: in the Info menu it is Info Panel; with no Info menu it is just Info.

### Commands that Bring Up Submenus
- Names usually begin with nouns; verbs or adjectives are fine if clearer.
- Every submenu command in a menu is clearly different from the others so users can guess the contents. Bad example: both a Tools and a Utilities menu under the main menu.
- If a command brings up a menu of actions it may name the target of the actions: the Document menu's Open reads as Open Document, New as New Document.

### Commands that Bring Up Standard Windows
- Start with New (the standard New command) or match the window title. Example: New Viewer in the Workspace Manager View menu.

### Sample Command Names
| Command | Meaning |
|---|---|
| Cut | performs an action |
| Font | attaches the Font menu |
| Font Panel... | brings up the Font panel |
| Hide | performs an action |
| Info Panel... | brings up the Info panel; used only when Info is already used |
| New | brings up a new document in a standard window |
| Preferences... | brings up the Preferences panel |
| Save As... | an action command that happens to bring up a panel |
| Select All | performs an action |
| Show Graphics | switches to Hide Graphics when graphics are already visible |

### Disabling Invalid Commands
- A command that will not work is disabled or brings up an explanatory panel. Example: a text editor with no documents open disables Save and Close in the Document menu.
- Choosing a disabled command with its keyboard alternative gives a beep, so the user knows even when the command is not visible.
- An explanatory panel must say why the command is inappropriate and offer help; saying only that it will not work is not enough, because disabling the command conveys that more directly.

### Graphical Devices in Menu Commands
- The area to the right of a command is only for a keyboard alternative or the submenu symbol. Commands that control submenus cannot have keyboard alternatives. No other graphics are allowed there.
- Commands should not use arbitrary graphics such as check marks to show state. Show state with buttons or check boxes in a panel, or with directly manipulable objects such as those in the Edit ruler.
- Programming note: Project Builder makes the main menu; add commands and menus with Interface Builder. Dragging the Windows command from the Palettes window gives the full Windows menu.

### Standard Menus and Commands
- Arrange shared commands similarly in similar menus.
- Command names shown are US English; each language's names should be consistent (Quit is Quitter in every French application).

### The Main Menu (standard layout)
- Every application lays out its main menu as follows, in this order:

| Order | Command | Notes |
|---|---|---|
| 0 | (application name) | menu title; shortened if too long, for example IB for Interface Builder |
| 1 | Info | submenu |
| 2 | Document | submenu |
| 3 | Edit | submenu |
| 4 | Format | submenu |
| 5 | (add here) | where application-specific submenus go |
| 6 | Windows | submenu |
| 7 | Print... | |
| 8 | Services | submenu |
| 9 | Hide | keyboard alternative h |
| 10 | Quit | keyboard alternative q |

- Programming note: many commands, their names and enabling (Bold to Unbold, Heavier disabled) are supplied by the Application Kit; still verify each works.
- Info: attaches the Info menu (general information and general preferences). First, in part because it reads with the application name in the title bar (Info about Edit).
- Document: attaches the Document menu (opening, saving, closing). Named differently in different applications, so it must be in a prominent, well-defined place: second.
- Edit: attaches the Edit menu (commands affecting the current selection). Required for every application with editable documents or selectable text.
- Format: attaches the Format menu (layout of documents: font, paragraph format, arrangement of graphics).
- Windows: attaches the Windows menu.
- Print...: brings up the Print panel to print or fax; omit if the application does not print. Print normally prints the document in the main window. A printable panel (such as a registration form) may carry its own Print button.
- Services: attaches the Services menu.
- Hide: hides all of the application's windows.
- Quit: terminates the application. If quitting may lose work, bring up a Quit panel; otherwise do not ask for confirmation.
- Info, Services, Hide and Quit must be in every application's main menu; the others are included when appropriate.

### Adding to the Main Menu
- It works best short (easy to scan) and narrow. Generally no more than 11 or 12 commands.
- It is mostly a menu of menus: added commands should typically bring up submenus.
- A command the guidelines place in a submenu may move up to the main menu if the menu is short enough and the command is central, even crucial (a text editor might raise Font from Format; a spreadsheet would not). A raised command should generally control another submenu.
- A promoted command goes immediately after the command for the submenu it came from: Font follows Format; Find, promoted from Edit, follows Edit.
- Figure: main menu with Info, Document, Edit, Find, Format, Font, (add here), Windows.

### The Info Menu
- Items: Info Panel..., (add here), Show Menus, Preferences..., Help... (keyboard alternative ?).
- It holds commands to get and set information about the application as a whole; a License command could be added.

| Command | Action |
|---|---|
| Info Panel... | Brings up the small panel of basic application information |
| Show Menus | Displays and tiles all the application's menus; no Application Kit support, optional |
| Preferences... | Brings up the Preferences panel |
| Help... | Brings up the standard Help panel; if not implemented, Help-clicking an object brings up a panel saying the application does not use the NeXTSTEP help system |

- If an application supports no Info menu command except Info Panel, omit the menu and make the main menu's Info command bring up the panel, with three dots.

### The Document Menu
- Items in order: Open... (o), New (n), Save (s), Save As... (S), Save To..., Save All, Revert to Saved, (add here), Close.
- Holds commands affecting a document as a whole; selection commands are mostly in Edit. Applications that do not open or save documents and have no New omit this menu.
- The title (second command in the main menu) names the thing Open opens and Save saves: Document, Project, File, Model (spreadsheets), Game, Shell (terminal emulator). Never call it Window, since Windows is standard.

| Command | Action |
|---|---|
| Open... | Brings up the Open panel; opening a file also opens a window or windows |
| New | Opens a new unnamed file and a window; the new document is in the folder the Open panel would show |
| Save | Saves changes of the main-window document to its file; if never saved, same as Save As |
| Save As... | Writes the main-window document to a new file with a user-supplied name; the window then corresponds to the new file and its title changes; shows the Save panel asking for a name or cancel |
| Save To... | Same as Save As but does not replace the window's current file with the new one; implement Save As, Save To or both |
| Save All | Saves every open document |
| Revert to Saved | Replaces the main-window document with the version on disk, undoing changes since the last save |
| Close | Closes the main-window document and all its windows; parallel to Open; see Close Window |

- An application with several windows per document may add a Miniaturize command for all of the key window's document windows into one miniwindow. Miniaturize Window in the Windows menu handles a single window.

### Performing an Implicit New Command
- If the user starts the application by double-clicking its icon (not a document), give a new document to work in where appropriate, which is friendlier than only putting up a menu. Users can disable this by preference.
- Almost always appropriate for general-purpose applications. Not appropriate if a new document cannot be made without user input, or if making one has side effects such as creating a folder or file that persists even if the user does not save.
- When the application starts automatically at login or from another application, do not perform an implicit New.
- If the user opens another document without touching the startup one, the application could close the new one automatically; not required.

### Uneditable Documents
- If a document is opened that the application will not allow to be saved (even with Save As), it must not permit editing on screen; waiting until save time is too late.

### The Edit Menu
- Items: Cut (x), Copy (c), Paste (v), Paste As (submenu), Link (submenu), Delete, Undo (z), (add here), Find (submenu), Spelling..., Check Spelling (;), Select All (a).
- Commands alter the selection in the current key window (or the main window if the key window does not respond). Each command is dimmed when it cannot operate on the current selection.

| Command | Action |
|---|---|
| Cut | Deletes the selection and copies it to the pasteboard |
| Copy | Copies the selection to the pasteboard without deleting |
| Paste | Replaces the selection with the pasteboard contents |
| Paste As | Submenu to paste in a chosen data type |
| Link | Attaches the Link menu |
| Delete | Deletes the selection without touching the pasteboard; the Delete key does the same |
| Undo | Undoes the last editing change, usually all changes since the user last made a selection, including an insertion point |
| Find | Attaches the Find menu |
| Spelling... | Brings up the Spelling panel |
| Check Spelling | Finds the next misspelled word without the panel |
| Select All | Makes the entire file contents the selection |

- Applications that allow editing text or graphics should support at least Cut, Copy, Paste and Select All. Undo is strongly recommended.
- Programming note: drag the Edit menu from Interface Builder; the Text object provides all but Find, Paste As, Link and Undo.

### The Paste As Menu
- Items: ASCII, Rich Text. Rarely needed, because applications can handle pasteboard types themselves; useful for example to choose ASCII or RTF for text, or EPS or TIFF for graphics.
- Include only types appropriate to the application and disable invalid ones (graphics formats when the pasteboard holds only text).

### Checking Spelling
- Spelling and Check Spelling give a uniform interface paralleling Find, supported by the Text object.
- Spelling brings up the Spelling panel. Check Spelling equals the panel's button that finds and selects the next misspelled word in the main window, without the panel. If the application cannot find the next word until the user does something in the panel (for example loads a dictionary), Check Spelling brings up the panel. This parallels Save bringing up a panel when a name is needed, and Find Next bringing up the Find panel when a string is needed.
- If spelling options do not fit in a panel, replace Spelling and Check Spelling with a Spelling command that brings up a submenu holding Spelling Panel and Check Spelling.

### The Link Menu
- Items: Paste and Link (V), Paste Link Button, Publish Selection..., (add here), Show Links, Link Inspector...
- Linked information is copied information, such as a graphic, that updates automatically when the original changes.

| Command | Action |
|---|---|
| Paste and Link | If the last Copy came from an application that can supply linked information, pastes the pasteboard contents and links them to the original |
| Paste Link Button | Pastes a button that opens the document holding the original information |
| Publish Selection... | Creates a link file; dragging it into a document that accepts links acts like Paste and Link; shows a panel asking for a file name or cancel |
| Show Links | Highlights or unhighlights all linked information in the document; the name must alternate between Show Links and Hide Links |
| Link Inspector... | Brings up the Link Inspector panel |

- An application that can receive linked information (implements Paste and Link, Paste Link Button, or both) should also implement Show Links and Link Inspector.
- Show Links highlights all linked information in the main window with a chain pattern (Figure: a drawing window where the only visible linked picture, at lower left, is highlighted).
- Programming note: Application Kit classes NXDataLinkManager and NXDataLink.

### The Find Menu
- Items: Find Panel... (f), Find Next (g), Find Previous (d), Enter Selection (e), Jump to Selection (j), (add here).
- Applications that display large amounts of text are encouraged to include it; others may find a variation better.

| Command | Action |
|---|---|
| Find Panel... | Brings up the Find panel, makes it key, and selects everything in the Find field; if already on screen, brings it to front, makes it key and selects the Find field |
| Find Next | Searches forward for the next occurrence of the Find field string |
| Find Previous | Searches backward |
| Enter Selection | Puts the current selection in the Find field |
| Jump to Selection | Scrolls to show the beginning of the current selection |

- Find Next and Find Previous start from the current selection. On success, the found text is selected and becomes the start of the next search. Neither needs the Find panel on screen. If the Find field is empty, both bring up the Find panel, make it key and select the Find field, exactly like Find Panel, as a convenience.

### The Format Menu
- Items: Font (submenu), Text (submenu), Page Layout...

| Command | Action |
|---|---|
| Font | Brings up the Font menu |
| Text | Attaches the Text menu |
| Page Layout... | Brings up the Page Layout panel for printing and on-screen display |

- It holds the principal formatting commands. For numeric applications: formatting of floating-point numbers or graphical display of data. For text processors: the Text menu commands plus others.
- If Font is promoted to the main menu and Format has nothing else, Format would only contain the Text menu; then put the Text commands directly in Format. A separate Text menu is needed only to isolate these commands or to shorten an overlong Format menu.
- When Text commands are in Format, they follow Page Layout so Copy Ruler and Paste Ruler end the menu.

### The Font Menu
- Items: Font Panel... (t), Bold (b), Italic (i), Underline, Larger, Smaller, Heavier, Lighter, Superscript, Subscript, Unscript, (add here), Copy Font (3), Paste Font (4).
- Applications that support text entry and editing should provide a Font menu and a Font panel. Each command changes one aspect (size or style) and leaves others intact. The menu and panel target the selected text; the default font is changed in Preferences.

| Command | Action |
|---|---|
| Font Panel... | Brings up the Font panel |
| Bold | Makes the selection bold, or unbold if it already is; name alternates Bold and Unbold |
| Italic | Makes it italic or oblique, or unitalic; name alternates Italic and Unitalic |
| Underline | Underlines, or removes underline; name changes to Ununderline when underlined |
| Larger | One point larger |
| Smaller | One point smaller |
| Heavier | Heavier typeface |
| Lighter | Lighter typeface |
| Superscript | Moves the text up an appropriate amount; again moves it higher |
| Subscript | Moves the text down; again moves it lower |
| Unscript | Returns to the normal baseline |
| Copy Font | Copies all attributes listed (family, size, bold, italic, underlining, superscript, subscript) |
| Paste Font | Applies the copied attributes to the selection |

- If the selection is an insertion point, Font menu commands affect the next characters inserted, unless the text area can hold only one font; then they change all text in the area.
- Only Font Panel, Copy Font and Paste Font are required; Bold and Italic should almost always be present. Applications that are not text-intensive may omit rare commands such as Heavier and Lighter.
- Each command keeps other attributes: Bold turns 11-point Times Roman into 11-point Times Bold, and 24-point Courier Oblique into 24-point Courier Bold Oblique.
- In a multi-font selection, Larger and Smaller make each font one point larger or smaller; other commands act as appropriate to the first character. If the first character is italic, Unitalic removes italic from all selected text and leaves non-italic text alone; if it is not italic, Italic italicises everything and leaves italic text alone.
- The Colors command, bringing up the Colors panel, often is in the Font menu but should be in a menu naming what colours can affect. In Mail and Edit, colour applies only to characters, so Colors is in Font.

### The Text Menu
- Items: Align Left, Center, Align Right, Justify, (add here), Show Ruler, Copy Ruler (1), Paste Ruler (2).
- Supported by the Text object. It can be a Text submenu or placed in Format. More important formatting commands of the application go in Format instead.

| Command | Action |
|---|---|
| Align Left | Aligns at the left margin, ragged right |
| Center | Centres between margins |
| Align Right | Aligns at the right margin, ragged left |
| Justify | Aligns at both margins |
| Show Ruler | Shows the ruler (a scale with controls for margins and tabs) or hides it; name alternates Show Ruler and Hide Ruler |
| Copy Ruler | Copies the ruler settings of the first paragraph of the selection |
| Paste Ruler | Applies the copied settings to the paragraphs of the selection |

- A word processor with many text commands may arrange them all in Format. For consistency, all applications keep these command names no matter how they are arranged.

### The Windows Menu
- Items: Arrange in Front, (document windows are listed here), Miniaturize Window (m), Close Window (w).
- It holds commands affecting the application's windows. It can be replaced by a more suitable menu (for example for multiple windows per document).

| Command | Action |
|---|---|
| Arrange in Front | Stacks and offsets all the application's document windows at the front; recommended, not mandatory |
| Miniaturize Window | Miniaturises the key window if it has a miniaturize button; need not be a document window |
| Close Window | Closes the key window if it has a close button; if it is the last window of a document, it also closes the document like Close |

- Commands in this menu bring windows to the front and, for the last two, remove them. Other commands that affect windows belong elsewhere.
- Arrange in Front can be replaced by an Arrange command bringing up a panel or menu with more choices of which windows and how to tile or stack.
- Programming note: provided; drag Windows from Interface Builder's Palettes.
- Each listed document window command brings that window to the front and, if possible, makes it key. The Application Kit builds the list from window title bars; badly titled windows make the menu confusing or too wide (see "Choosing a Title" in Chapter 4). Figure: entries such as "A Poem — .../InProgress" and "A Poem — ~/letters", the modified one marked.

### The Services Menu
- A required menu. It lists commands that invoke services of the system or other applications. The Application Kit adds all commands from service providers' information; no need to specify where.
- Figure: Define in Webster, Grab, Headerviewer, Librarian, Mail, Open in Workspace, Terminal.

### Providing Services
- Each service command begins with a verb and names the responding application. If the application name works as a verb it can lead the phrase (Chart Selection for an application named Chart); otherwise a verb, a preposition and the application name (Open from Workspace, Define in Webster).
- An application with several services can arrange commands in a submenu under its name. The commands need not name the application but begin with a verb like all commands. If the application name is commonly a verb, submenu commands can be words that follow it, as in Paste As: Sort > Alphabetically, Numerically, In Reverse Order.
- Service requests activate the other application only if user input might be needed (Digital Webster may need scrolling; Workspace Manager opening a file does not need help, so the application that opens the file becomes active but the Workspace Manager does not).
- Programming note: drag the Services menu from Interface Builder; the Text object gains many services automatically. To provide services, advertise them in a section of the executable or file package; they appear automatically in menus of applications that accept them.

### Adding a Tools Menu
- A command is easiest to find in a submenu with related commands, so panel and special-window commands are distributed through the hierarchy: Font Panel in Font, Open in Document, Page Layout in Format.
- If a window or panel is an independent tool covering a functional domain of its own (graphics palettes, Interface Builder's Inspector, Workspace Manager's Console), and the application has two or more, consider a Tools menu. Figure: Workspace Manager Tools menu: Inspector, Finder (f), Processes..., Console (C).
- The Tools menu is not a default place for window and panel commands. If it is not perceived as a tool, put it elsewhere; group functionally if possible.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| nx93-06-01 | Menus give a point of entry to all functionality, grouped in distinct, functionally identifiable menus | adopt | Every command is reachable from a menu or the command palette; grouped by function | menu, interaction |
| nx93-06-02 | All an application's visible menus hide when the user works in another application | leave | outside the desktop-only scope: operating-system plumbing; application switching is not a web-page event | - |
| nx93-06-03 | Menus float above everything except attention panels and spring-loaded lists | adapt | Open menus use the menu elevation token, above the page and below modal dialogs | menu, elevation |
| nx93-06-04 | Menus cannot be miniaturised | adopt | Menus are never collapsed or docked as windows | menu |
| nx93-06-05 | Menus are hierarchical, with commands that open submenus | adapt | Submenus are allowed, one level deep; the parent item opens by click and hover | menu |
| nx93-06-06 | Choose a command by pressing, dragging and releasing on it, or by clicking | adapt | Click to open, click an item to choose; hover highlights the item under the pointer; Arrow keys and Enter also work | menu, interaction |
| nx93-06-07 | Each command under the cursor is highlighted while the button is down | adapt | Item hover state uses the state-layer token | menu, interaction |
| nx93-06-08 | A keyboard alternative is a character plus the Command key | adapt | Shortcut shown on the right of the item; modifier is Ctrl on this platform | menu, interaction |
| nx93-06-09 | Every application has a main menu that has no close button and is always on screen while the app is active | adapt | One persistent top bar with the application's menu items | top-bar, menu |
| nx93-06-10 | The main menu appears upper left by default and can be dragged elsewhere or set as default in Preferences | leave | outside the desktop-only scope: operating-system plumbing; a fixed top bar replaces a movable menu window | - |
| nx93-06-11 | A mouse button can bring a copy of the main menu to the cursor, which disappears on release | leave | outside the desktop-only scope: operating-system plumbing; a pointer-configured pop-up main menu is a system function | - |
| nx93-06-12 | A submenu attaches to its controlling command, which stays highlighted while attached | adopt | The parent item stays in its selected state while the submenu is open | menu |
| nx93-06-13 | A supermenu and its attached submenu move and close as one | adopt | Closing the parent closes the submenu | menu |
| nx93-06-14 | A submenu can be torn off by dragging and gets its own close button | leave | outside the desktop-only scope: tear-off menus are not part of the current Apple system (reference/apple-desktop/1992-appendices.md rows 1992-appendices-130 to 132 also leave them); a persistent tool is a panel | - |
| nx93-06-15 | A submenu goes away by choosing its command again, choosing another command, or closing the supermenu | adopt | Same dismissal rules, plus Escape | menu, interaction |
| nx93-06-16 | A chosen command is highlighted, including when run by keyboard alternative, even in an off-screen menu | adapt | When a shortcut runs a command, flash the command's control or show a brief toast; there is no off-screen menu | menu, messages |
| nx93-06-17 | Commands that open submenus carry a submenu symbol and have no keyboard alternative | adapt | Mark them with an icon plus word label, no shortcut; not a chevron expander | menu, icons |
| nx93-06-18 | A command that brings up an attention panel stays highlighted until the panel is dismissed | adopt | The item that opened a dialog keeps its pressed state while the dialog is open | menu, popover-dialog |
| nx93-06-19 | A command that brings up a non-attention panel does not stay highlighted | adopt | Panel toggles show state in the panel, not in the item | menu, panel |
| nx93-06-20 | Disabled commands use dark gray text on the usual light gray background, do not highlight, and are inoperative | adapt | Disabled item uses the disabled text token, no hover, not focusable; keep contrast readable | menu, accessibility |
| nx93-06-21 | The developer decides hierarchy, names, validity and keyboard alternatives; start from the standard menus | adopt | Start from the standard menu set | menu |
| nx93-06-22 | Keep the hierarchy shallow: no more than two steps from the main menu, one is better | adopt | Menus one level deep with at most one submenu level | menu |
| nx93-06-23 | A menu never has fewer than two commands; a single item replaces the command that opens the menu | adopt | Promote a lone item to the parent level | menu |
| nx93-06-24 | A menu appears only once in the hierarchy | adopt | Do not duplicate a menu under two parents | menu |
| nx93-06-25 | Command names are short, one word if possible | adopt | One or two words | menu, writing |
| nx93-06-26 | Avoid abbreviations in command names | adopt | Spell commands out | menu, writing |
| nx93-06-27 | Capitalise commands as a title in English | adapt | Sentence case throughout, per the writing page; Apple's title style is not taken (reference/apple-desktop/2014-menus.md, 2014-menus-10) | menu, writing |
| nx93-06-28 | Every command name is unique across all menus | adopt | No duplicate labels in the application | menu, writing |
| nx93-06-29 | An action command begins with a verb | adopt | Imperative labels | menu, writing |
| nx93-06-30 | A state-dependent command changes its verb (Show Ruler, Hide Ruler; Use Grid, Ignore Grid; Bold, Unbold), not On and Off | adopt | Rename the item; Apple 2014 also allows a checkmark for attributes in effect | menu, writing |
| nx93-06-31 | Do not use two commands for opposite states when one is always disabled | adopt | One renamed item | menu |
| nx93-06-32 | A command that always opens a panel ends in three dots | adapt | Use the ellipsis character, as Apple does, not three periods (reference/apple-desktop/2014-menus.md: use an ellipsis when further action is required) | menu, writing |
| nx93-06-33 | A command that opens only a warning panel has no dots | adopt | Items like Log out or Revert get no ellipsis | menu, writing |
| nx93-06-34 | Commands that only open a standard window have no dots | adopt | New and similar get no ellipsis | menu |
| nx93-06-35 | Use three periods, not the ellipsis character, for the dots | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: use the ellipsis character (…) | menu, writing |
| nx93-06-36 | Name the command for the action when the panel only completes it; name it for the panel (noun phrase) when the purpose is the panel | adopt | Save As… versus Preferences… | menu, writing |
| nx93-06-37 | A panel command does not carry the word Panel unless the name would clash (Info Panel in the Info menu) | adopt | Avoid the word Panel in labels | menu, writing |
| nx93-06-38 | Submenu commands usually begin with nouns and differ clearly from each other (no Tools and Utilities side by side) | adopt | Distinct, guessable group names | menu, writing |
| nx93-06-39 | A command that opens a menu of actions may name the target (Open reads as Open Document) | adopt | Group name names the object | menu |
| nx93-06-40 | A command that opens a standard window starts with New or matches the window title | adopt | New viewer, or the window's own name | menu, writing |
| nx93-06-41 | Disable a command that will not work, or explain why in a panel; a keyboard alternative on a disabled command beeps | adapt | Disable it; on a shortcut press, show a short inline message instead of a beep | menu, messages, accessibility |
| nx93-06-42 | An explanatory panel for an invalid command must say why and offer help, not just that it will not work | adopt | Messages say the cause and the way forward | messages, writing |
| nx93-06-43 | The right of a command shows only a keyboard alternative or the submenu symbol; no other graphics | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: checkmarks and dashes mark attributes in effect; keep the right edge for shortcuts and submenu marker, and the left for the checkmark | menu, icons |
| nx93-06-44 | Do not show state with check marks in menus; use panel controls or directly manipulable objects | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: use a checkmark when an attribute is in effect; also show state in a toolbar or panel control | menu, checkbox-radio |
| nx93-06-45 | Messages and command names in each language are consistent across applications | adopt | One label per command in the product | writing |
| nx93-06-46 | Main menu order: Info, Document, Edit, Format, (add here), Windows, Print, Services, Hide, Quit | adapt | The application menu keeps this order of groups: app, document, edit, format, view, window; Hide and Services are not on the web page | top-bar, menu |
| nx93-06-47 | The main menu title is the application name, shortened if too long | adopt | Product name in the top bar, short form if long | top-bar |
| nx93-06-48 | Info is first so it reads with the application name (Info about Edit) | adopt | About comes first in the application menu | top-bar, menu |
| nx93-06-49 | The Document menu is second and named for what it opens (Document, Project, File, Model, Game, Shell), never Window | adopt | File-type menu named for its object | menu, top-bar |
| nx93-06-50 | Edit is required for any application with editable documents or selectable text | adopt | An Edit menu wherever text or objects are editable | menu |
| nx93-06-51 | Print... brings up the print panel and is omitted if the application does not print; a printable panel may carry its own Print button | adopt | Print only where meaningful | menu, popover-dialog |
| nx93-06-52 | Hide hides all of the application's windows | leave | outside the desktop-only scope: operating-system plumbing; a web page cannot hide an application | - |
| nx93-06-53 | Quit asks for confirmation only if work could be lost | adopt | Confirm closing or leaving only with unsaved work | messages, popover-dialog |
| nx93-06-54 | Info, Services, Hide and Quit appear in every main menu | adapt | About and Quit-equivalent (Close or Sign out) in every application menu; Services and Hide left | top-bar, menu |
| nx93-06-55 | The main menu is short (no more than 11 or 12 commands) and narrow | adapt | Top bar holds at most about 12 items | top-bar, menu |
| nx93-06-56 | Main menu items are mostly submenus; added items typically open submenus | adopt | Items group commands | top-bar, menu |
| nx93-06-57 | A command may be promoted to the main menu only if the menu has room and the command is central; it follows its former parent | adopt | Promote central items, placed right after their group | top-bar, menu |
| nx93-06-58 | The Info menu holds Info Panel, Show Menus, Preferences, Help | adapt | Application menu: About, Preferences (Settings), Help | menu, top-bar |
| nx93-06-59 | An Info menu with only Info Panel is dropped and Info opens the panel directly | adopt | A lone About is a single item | menu |
| nx93-06-60 | Show Menus displays and tiles all of the application's menus | leave | outside the desktop-only scope: operating-system plumbing; the menu windows are a NeXTSTEP system function | - |
| nx93-06-61 | Help... uses the standard Help panel; without it, Help-click says the application does not use the help system | adapt | A Help item opens the help page; no Help-click | menu, reading-page |
| nx93-06-62 | The Document menu order: Open, New, Save, Save As, Save To, Save All, Revert to Saved, Close | adapt | File menu: Open, New, Save, Save as, Revert, Close; Save to and Save all only where useful | menu |
| nx93-06-63 | Save on a never-saved document acts as Save As | adopt | First save asks for a name | popover-dialog, menu |
| nx93-06-64 | Save As switches the window to the new file and renames it; Save To writes a copy and keeps the current file | adopt | Both behaviours as stated | menu, popover-dialog |
| nx93-06-65 | Save All saves every open document; Revert to Saved replaces the document with the disk version | adopt | As stated | menu |
| nx93-06-66 | Close closes the main-window document and all its windows, parallel to Open | adopt | Close is the inverse of Open | menu |
| nx93-06-67 | A multi-window document may offer a Miniaturize command for all its windows at once | leave | outside the desktop-only scope: window miniaturising is an operating-system window function | - |
| nx93-06-68 | Perform an implicit New on a double-clicked application start, unless input is needed or there are side effects; user can disable | adapt | A launch with no document opens an empty new document where harmless; a preference turns it off | app-shell, tool-page |
| nx93-06-69 | Do not perform an implicit New when started automatically at login or from another application | adopt | Only on direct launch | app-shell |
| nx93-06-70 | A document the application will not save must not be editable on screen | adopt | Read-only documents are not editable | form, tool-page |
| nx93-06-71 | The Edit menu: Cut, Copy, Paste, Paste As, Link, Delete, Undo, Find, Spelling, Check Spelling, Select All, each dimmed when it cannot operate on the selection | adopt | Standard Edit set with disabled states | menu |
| nx93-06-72 | Cut and Copy and Paste as stated; Delete leaves the pasteboard intact; Undo undoes changes since the last selection | adopt | Clipboard semantics as stated; apple-foundations/undo-and-redo.md covers Undo | menu, interaction |
| nx93-06-73 | Editing applications support at least Cut, Copy, Paste and Select All, and strongly Undo | adopt | Minimum edit set | menu, interaction |
| nx93-06-74 | Paste As lists only types the application supports and disables invalid ones | adapt | Paste as plain text and Paste as rich text only where both exist | menu |
| nx93-06-75 | Check Spelling finds the next misspelled word without the panel and opens the panel if it needs input | adapt | Inline spell check marks errors; a Spelling dialog only for dictionary choices | text-field, popover-dialog |
| nx93-06-76 | The Link menu with Paste and Link, Paste Link Button, Publish Selection, Show Links, Link Inspector; Show Links alternates with Hide Links | leave | outside the desktop-only scope: linked-information (OLE-style link) programming interface | - |
| nx93-06-77 | Highlight linked information with a chain pattern when Show Links is on | leave | outside the desktop-only scope: linked-information (OLE-style link) programming interface | - |
| nx93-06-78 | The Find menu: Find Panel, Find Next, Find Previous, Enter Selection, Jump to Selection | adapt | A find bar plus the same commands as menu items and shortcuts | menu, text-field |
| nx93-06-79 | Find Panel makes the panel key and selects the Find field; if already visible it comes to the front and selects the field | adopt | Opening find focuses and selects the field | text-field |
| nx93-06-80 | Find Next and Find Previous search from the selection, select the match, and open the Find panel if the field is empty | adopt | As stated | text-field, interaction |
| nx93-06-81 | The Format menu: Font, Text, Page Layout; Text commands go in Format when Font is promoted and nothing else remains | adapt | Format group with font and text items; a separate group only when long | menu |
| nx93-06-82 | Text commands placed in Format follow Page Layout so Copy Ruler and Paste Ruler end the menu | adopt | Keep order | menu |
| nx93-06-83 | The Font menu: Font Panel, Bold, Italic, Underline, Larger, Smaller, Heavier, Lighter, Superscript, Subscript, Unscript, Copy Font, Paste Font | adapt | Text-style toolbar and menu with the same set; sizes by point step | menu, text-styles |
| nx93-06-84 | Font menu commands change one attribute and keep others; they act on the selection, or on the next typed characters at an insertion point | adopt | Attribute-by-attribute edits | text-styles, interaction |
| nx93-06-85 | Bold, Italic and Underline alternate between Bold/Unbold, Italic/Unitalic, Underline/Ununderline | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: a checkmark may show an attribute in effect; renaming is also accepted | menu, text-styles |
| nx93-06-86 | Larger and Smaller change by one point; Heavier and Lighter step the typeface | adopt | One-point size step | text-styles |
| nx93-06-87 | In a multi-font selection, other commands follow the first character; Larger and Smaller change each font | adopt | Mixed selections follow the first character | text-styles, interaction |
| nx93-06-88 | Only Font Panel, Copy Font and Paste Font are required; Bold and Italic should nearly always be present; less-used items may be omitted | adopt | Minimum font set | menu, text-styles |
| nx93-06-89 | The Colors command lives in a menu that names what colour can affect | adopt | Colour item sits beside the thing it colours | menu, colour |
| nx93-06-90 | The Text menu: Align Left, Center, Align Right, Justify, Show Ruler, Copy Ruler, Paste Ruler | adapt | Alignment control group and a ruler toggle; same names | menu, text-styles |
| nx93-06-91 | Keep standard Text command names however arranged | adopt | Stable names | menu, writing |
| nx93-06-92 | The Windows menu: Arrange in Front, the list of document windows, Miniaturize Window, Close Window | adapt | A Window menu listing open documents with the active one marked, plus Close window; Miniaturize and arrange left | menu, tabs |
| nx93-06-93 | Arrange in Front stacks and offsets all document windows at the front | leave | outside the desktop-only scope: operating-system plumbing; window stacking is a window-manager function | - |
| nx93-06-94 | Close Window closes the key window; the last window of a document also closes the document | adopt | Closing the last view of a document closes it | menu |
| nx93-06-95 | The Windows menu holds only commands that bring windows forward or remove them | adopt | Other commands go elsewhere | menu |
| nx93-06-96 | The window list is built from window titles, so titles must be meaningful and short | adopt | Document titles stay short and distinct | menu, writing |
| nx93-06-97 | A required Services menu lists commands from the system and other applications | leave | outside the desktop-only scope: operating-system plumbing; inter-application services are a system programming interface | - |
| nx93-06-98 | A service command begins with a verb and names the responding application, or its name if it can be read as a verb | leave | outside the desktop-only scope: operating-system plumbing; inter-application services are a system programming interface | - |
| nx93-06-99 | An application with several services groups them in a submenu under its name | leave | outside the desktop-only scope: operating-system plumbing; inter-application services are a system programming interface | - |
| nx93-06-100 | Group panel and window commands into the menu of the functions they serve; use a Tools menu only for two or more independent tools, never as a default | adopt | Tools group only for independent tools | menu, tool-page |
