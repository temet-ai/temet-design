---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Java Look and Feel Design Guidelines, second edition: Menus and Toolbars"
document: java-2001
chapters:
  - "Menus and Toolbars"
source: https://aresluna.org/ui-style-guides/Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html
pages: 5
read: in full
---

# Menus and Toolbars (Java L&F 2001)

## What it covers
Chapter 9 describes the three kinds of menu (drop-down, submenu, contextual), the toolbar, and the tool tip. Sections in order: Menu Elements (menu bars, drop-down menus, submenus, menu items, separators, menu item graphics, checkbox and radio menu items), Common Menus (File, Edit, Format, View, Help), Contextual Menus, Toolbars (placement, dragging, toolbar buttons, mouse-over borders, drop-down menus in buttons, tool tips for buttons), Tool Tips.

## Principles
- Menus are the primary means to reach the application's features and let users see what the features are without memorising commands.
- Every toolbar command is also in a menu; the toolbar is a shortcut.
- Contextual menus are never the only place for a feature.
- Keep menu text short, consistent in capitalisation and identical across menus where an item repeats.

## Rules and values
### 9: Menus and Toolbars
- A menu lists options (menu items) to choose or browse. Menus in the Java look and feel can be "sticky": they stay posted after a click on the title.
- Three kinds: drop-down menu (title in the menu bar), submenu (appears adjacent to a menu item, marked by an arrow), contextual menu (commands, settings or attributes for the selected item(s) under the pointer; can have submenus). Figure 126: drop-down, submenu, contextual menu and toolbar.
- A toolbar is a row of toolbar buttons for frequent commands or options. It normally sits horizontally under the primary window's menu bar but can be dragged anywhere in the window or into its own window. It may hold text fields and combo boxes. Toolbar buttons can have menu indicators. Toolbars are shortcuts to features found elsewhere, often in menus.

### Menu Elements
- Figure 127: the Format menu with the Style item open; submenu has Bold, Italic, Underline checkbox menu items (Italic highlighted as if hovered). Menus use the highlight colour primary 2 as the background of activated titles and items. A separator divides the font, style and size items from the alignment radio items. Keyboard shortcuts appear at the right of frequently used items; mnemonics on every title and item.

### Menu Bars
- The menu bar is at the top of a primary window and holds menu titles that describe each menu's content. Titles are usually text, may be a graphic or graphic plus text. Each title needs a mnemonic.
- Use a single word for each menu title.
- Choose titles that make it easy to find the right menu (Format holds formatting commands).
- Include mnemonics for every menu title.
- Do not display menu bars in secondary windows.
- An applet running in the user's browser window must not show its own menu bar (users are confused by two). If it needs one, show it in a separate browser window without its own menu bar or navigation controls.
- On the Macintosh, menu bars still appear in the windows of a Java look and feel application; the screen-top bar keeps only Quit in the File menu (Exit also appears in the File menu of primary windows).

### Drop-down Menus
- The menu bar contains all drop-down menus and submenus; each is represented by its title.
- Post a menu: click the title; it stays open until the next click; moving over other titles shows their menus.
- Pull down a menu: press the mouse button on the title; the title is highlighted and the menu drops; choose a command and release the button to close it.
- Keyboard: Table 20.

### Submenus
- A submenu opens by highlighting an item in a higher-level menu; its title is that item. Moving related choices to a submenu can shorten a menu. Figure 128: Style item opens Bold, Italic, Underline with shortcuts and mnemonics.
- Users open a submenu by clicking or dragging over its title item. The first submenu item aligns with the submenu indicator, slightly overlapping the higher-level menu. Items highlight on pointer-over.
- Minimise submenus, especially for novices, children and older people; avoid a second level of submenus if at all possible; show large or complex choice sets in a dialog box.
- Implemented with JMenu.

### Menu Items
- A simple item is the command name (Undo). Available items are in black text (Figure 129). Available items highlight on pointer-over.
- Posted menu: click an item to activate and close. Pulled-down menu: drag to highlight, release to activate and close. Shortcuts and mnemonics also activate. Keyboard: Table 20.

### Available and Unavailable Items
- Items that do not apply to the context are dimmed and cannot be activated; keyboard navigation skips them.
- If a feature is not applicable, make the item unavailable and dim it (Undo before the first change).
- If every item in a menu is unavailable, do not make the menu itself unavailable; users can still open it and see the items. Same for a submenu: do not disable the original title.

### Composition and Construction of Items
- Keep items brief. Verb phrases (Align Left) or nouns (Font), nouns especially for items that open a submenu or dialog.
- Never name an item the same as its menu title (no Edit item in the Edit menu).
- Use headline capitalisation for menu items.
- Include mnemonics for all menu items.
- Offer keyboard shortcuts for frequently used items.
- Use the same shortcut when an item appears in several menus (Cut is Ctrl-X in the contextual menu and Edit menu).
- Use the same mnemonic when an item appears in several menus (Copy).
- Common shortcuts and mnemonics: Table 12 and Table 13.

### Ellipses in Items
- Ellipsis (...) marks an item whose command needs more specification in a dialog box to be complete (Save As... opens a file chooser).
- Do not use an ellipsis just because a secondary or utility window appears. Preferences shows a dialog as its whole effect, so no ellipsis.

### Separators
- A separator is a line that divides items into logical groups (Figure 130). Users can never choose a separator.
- Use separators to make long menus easier to read and to group similar items (in the File menu, saving is separated from printing, Figure 134).
- Avoid separators elsewhere in the application; use blank space or an occasional titled border in dialogs and other components.
- If a menu is or may become very long (bookmarks, mail recipients), show the choices in multiple columns.

### Menu Item Graphics
- Application graphics can precede the leading edge of items (Figure 131) and should match toolbar button graphics.
- Provide menu item graphics when there are corresponding toolbar button graphics, to help users link button and command.

### Checkbox Menu Items
- A checkbox menu item shows a checkbox for an on or off setting; a check mark means on. A dimmed one shows a grey box (checked or unchecked) meaning it cannot be changed (Figure 132: checked, unchecked, unavailable). For a non-exclusive choice. Keyboard: Table 20.
- Use the standard checkbox graphic.
- Use with restraint: choosing one dismisses the menu, so setting more than one or two related attributes should use checkboxes in a dialog box (or a utility window or toolbar buttons).
- Use checkbox items instead of the toggle items of other platforms ("Italics On", "Italics Off"), which are unclear about whether they state the current state or the one the item will set.

### Radio Button Menu Items
- A radio button item shows a radio button for an off or on setting; each offers one choice in a set (alignment options, Figure 133). Keyboard: Table 20.
- To show items belong to a set, group them and separate the group from other items with separators.

### Common Menus
- File, Edit, Format, View and Help recur in many applications; the JFC does not supply them. The source shows simple versions to adapt.
- Order of titles: File, Edit, Format, View, Help. Other menus can go between View and Help (sometimes between Edit and View).

### Typical File Menu
- The first (leftmost in left-to-right locales) menu holds commands for the whole document or application. Usually titled File, another title if more fitting. Figure 134 shows common items in order with mnemonics and shortcuts; add or remove as needed.
- Put commands for the document, main object or application in File.
- If objects are not "files" to users, rename it to match the object or procedure an entire window represents (Project in a project manager, Mailbox in a mail program).
- When Close dismisses the active window, close dependent windows too.
- Provide an Exit item that closes all associated windows and ends the application. Use Exit, not Quit.

### Typical Edit Menu
- Items that change or edit contents; editing features for several data types (text, graphics). Figure 135 shows items in order with mnemonics and shortcuts.
- Place commands that modify contents in Edit: Undo, Redo, Cut, Copy, Paste, Find. (The Swing Undo package supports Undo and Redo.)

### Typical Format Menu
- Items to change font, size, styles and other attributes of the document (Figure 136, with mnemonics).

### Typical View Menu
- Items that adjust presentation of data in the active window (large or small icons in a network manager, list and details views). Items depend on the application's objects (Figure 137).
- View commands change presentation only, never the data.

### Typical Help Menu
- Gives access to online information about features and to the About box (see Designing About Boxes). Items vary: Index or Search if the help system has search; also tutorial, bookmarks to the product home page, bug database, release notes, Send Comments, and so on. Figure 138 shows common items in typical order with mnemonics.
- Allow access to online information about the application's features.
- Place a separator before the About Application item, whose window shows product name, version number, company logo, product logo, legal notices and names of contributors.
- JavaHelp (an extension of the Java 2 SDK) builds help systems.

### Contextual Menus
- Also called "pop-up menus"; offer only items relevant to the object or region under the pointer. They look like drop-down menus (mnemonics, shortcuts, submenus) and have no menu title (Figure 139: editing commands).
- Display by clicking or pressing mouse button 2 over the object or area. On Macintosh, click or press the mouse button while holding Control. Keyboard: Table 20.
- Features in contextual menus must also be available in more visible places such as drop-down menus (users may not know contextual menus exist, especially if you do not use them consistently).
- Show shortcuts and mnemonics in contextual menus consistent with the matching drop-down menu.
- If nothing is selected when the menu opens, select the object under the pointer and show its menu (text gives editing commands).
- If the pointer is over an existing selection, show the menu for that selection.
- If the pointer is not over the selected object, create a new selection at the press point and show the menu for the object beneath.
- If the pointer is over an area that cannot be selected (a container background), clear any selection and show the menu for the container.
- Implemented with JPopupMenu.

### Toolbars
- A toolbar gives quick access to frequent commands or options; typically buttons, optionally text fields and combo boxes. An optional textured drag area shows the toolbar can be dragged anywhere in the window or into a separate window. The drag area is on the leading edge of a horizontal toolbar and on the top of a vertical one (Figure 140). Keyboard: Table 32. Users usually click the components.
- Include commonly used menu items as buttons (or other components).
- Make all toolbar commands accessible from menus even when the window has a toolbar.
- Provide tool tips for all toolbar buttons.
- Consider text on toolbar buttons as a user option: clarifies meaning for new users and lets low-vision users use large fonts.
- Provide a way to hide each toolbar (toolbars can be difficult for users with motor impairments and are not always seen as a good use of space).
- Provide large and small graphics (such as 24 x 24 and 16 x 16 pixels) and let users select the large graphics throughout the application, including the toolbars.

### Toolbar Placement
- A toolbar generally sits at the edge of the window or area it operates on.
- If the window has a menu bar, place the toolbar horizontally directly under it.
- With several toolbars, let users control their display and organise contents into logical groups of features.

### Draggable Toolbars
- A toolbar can be draggable: users move it or show it in a separate window by holding the mouse button on the drag area; an outline moves with the pointer to show where the toolbar will appear on release.
- Over a "hot spot" the outline has a dark border: the toolbar will anchor to an edge of the container (Figure 141); it changes orientation (horizontal or vertical) with the edge.
- Outside a hot spot the outline has a light border: the toolbar will appear in a separate window (Figure 142). Closing that window returns the toolbar to its original place in the primary window.
- A toolbar can dock along the interior top, bottom, left or right edge of a container; contents are repositioned so the toolbar does not hide them.

### Toolbar Buttons
- A toolbar button is a command or toggle button in a toolbar, usually in a set; it can act as the title of a menu. Elsewhere command buttons use text, toolbar buttons usually graphics.
- Toolbar graphics can be hard to understand: weigh comprehension against the space button text takes; consider letting users choose whether to show text.
- Use button graphics of either 16 x 16 or 24 x 24 pixels (never both in one toolbar), depending on available space.
- Provide optional text-only toolbar buttons for low-vision users.
- If text is used, provide a setting to show graphics only (saves space; more commands fit).
- Make a separate toolbar for each functional group of buttons; the drag area serves as the separator and as the means to move groups.
- Toolbar button measurements: see Toolbar Button Spacing (Layout chapter, outside this slice). Command buttons: see Command Buttons; toggle buttons: see Toggle Buttons.

### Mouse-over Borders
- To save space toolbar buttons can use mouse-over (rollover) borders: the border shows around a button when the pointer is over it, otherwise invisible (Figure 143: Open button). Spacing: see Toolbar Button Spacing. Enabled with the JToolBar.isRollover client property set to true.

### Drop-down Menus in Toolbar Buttons
- A drop-down menu can attach to a toolbar button; it appears when users click (or press and hold) the button. Figure 144: Open button with a drop-down arrow showing recent files; mnemonics are numbers because the items change often. See Using Badges in Button Graphics.
- Provide a menu indicator (drop-down arrow) in the graphic of any toolbar button with a drop-down menu.
- Unlike some non-Java applications, where a click runs a default command and a press shows the menu, here a click shows the menu.

### Tool Tips for Toolbar Buttons
- A tool tip shows information about a component whenever the pointer rests on it; the JFC shows the keyboard shortcut in the tool tip (Figure 145: Cut button).
- Toolbar button shortcuts must match the shortcuts of the corresponding menu items.
- Attach tool tips to all toolbar components that have no text identifier.
- If the application has no menus, attach tool tips to the toolbar buttons to display shortcuts.

### Tool Tips
- A tool tip gives information about a component or area when the pointer moves there without pressing a button. Small text rectangles usable anywhere. Usually a short description of a component's function; any keyboard shortcut is shown automatically. Figure 146: slider tool tip.
- Tool tips can describe application graphics: one tool tip for a chart's name and size, or several for different areas (Figure 147: bar chart area in the Retirement Savings Calculator applet).
- Default timing: appears after the pointer rests 750 milliseconds; disappears after 4 seconds, or when the user activates the component or moves away. Keyboard: Table 31.
- Allow for tool tips that grow long in some locales. Always use an onset of 250 milliseconds and leave them displayed for 15 seconds.
- Tool tips are active by default; give users a way to turn them off for the whole application (checkbox in View menu or preferences).
- Headline capitalisation for short tool tips, sentence capitalisation for longer ones; be consistent.
- A tool tip is specified in its component, not via JToolTip. The component's AccessibleDescription is set to the tool tip text (see Support for Accessibility).

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| jlf-09-01 | Menus list options so users need not memorise commands; they are the primary route to features and show what exists. | adopt | | menu |
| jlf-09-02 | Three menu kinds: drop-down, submenu, contextual. | adopt | | menu |
| jlf-09-03 | A "sticky" menu stays posted after a click on the title; pull-down (press, drag, release) also works. | adapt | Click opens and keeps the menu open; press-drag-release also selects as on macOS (reference/apple-desktop/2014-menus.md). | menu, interaction |
| jlf-09-04 | Activated menu titles and items use a highlight colour (primary 2) background. | adapt | A highlight token for hovered and open items, the same one for titles and items. | menu, colour |
| jlf-09-05 | Menu bar at the top of a primary window with single-word titles that describe each menu's content. | adopt | | menu, top-bar |
| jlf-09-06 | Every menu title and item has a mnemonic. | adapt | Underlined access letters shown only where the platform uses them; keyboard access by Tab and arrows is documented regardless. | menu, accessibility |
| jlf-09-07 | No menu bar in secondary windows; none in an applet inside a browser window. | adopt | | menu, popover-dialog |
| jlf-09-08 | On Macintosh the window menu bars stay; the screen-top bar keeps only Quit. | leave | Apple says otherwise: reference/apple-desktop/2014-menus.md: on the Mac the menu bar is at the top of the screen and holds the application's menus | - |
| jlf-09-09 | Submenus: minimise them, avoid a second level, use a dialog for large or complex sets. | adopt | | menu |
| jlf-09-10 | The first submenu item aligns with the submenu indicator, slightly overlapping the parent menu. | adapt | Submenu opens beside its parent row, overlapping a few pixels; use a spacing token. | menu, spacing |
| jlf-09-11 | Items that do not apply are dimmed, cannot be activated, and are skipped by keyboard navigation. | adapt | Dimmed text with the status always readable; Apple keeps disabled items visible and skips them. | menu, interaction |
| jlf-09-12 | Never disable a menu or submenu title because all its items are unavailable. | adopt | | menu |
| jlf-09-13 | Menu items are brief verb phrases or nouns (nouns for items that open a submenu or dialog). | adopt | | menu, writing |
| jlf-09-14 | An item never repeats its menu's title. | adopt | | menu, writing |
| jlf-09-15 | Headline capitalisation for menu items. | adapt | Title case for menu items, as Apple does; tooltips and body text follow the writing page. | menu, writing |
| jlf-09-16 | Offer shortcuts for frequent items; the same shortcut and mnemonic for an item wherever it appears. | adopt | | menu, accessibility |
| jlf-09-17 | An ellipsis marks a command that needs more input in a dialog; not merely because a window opens (Preferences has none). | adopt | | menu, writing |
| jlf-09-18 | Separators group items logically; users cannot choose them; avoid them outside menus (use space or a titled border). | adapt | A hairline divider in menus only; elsewhere use spacing tokens or a titled group. | menu, divider |
| jlf-09-19 | Very long menus (bookmarks, recipients) use multiple columns. | adapt | Apple's note (reference/apple-desktop/2014-menus.md) covers only scrolling menus, and only for menus users or functions fill; use a scrolling menu with a downward arrow for such lists and do not design columns. | menu |
| jlf-09-20 | Menu items carry the same graphics as matching toolbar buttons. | adapt | Icons from the guide's icon set shown at the leading edge for items that have a toolbar button. | menu, icons |
| jlf-09-21 | Checkbox menu items for non-exclusive settings; standard checkbox graphic; use sparingly; prefer a dialog, panel or toolbar for more than one or two related attributes. | adapt | A check mark at the leading edge (the macOS form) replaces a drawn checkbox. | menu, checkbox-radio |
| jlf-09-22 | Use checkbox items, never toggle items such as "Italics On" and "Italics Off". | adopt | | menu, writing |
| jlf-09-23 | Radio button menu items give one choice in a set, grouped by separators. | adapt | A check mark marks the one chosen item in the group, with dividers around the group. | menu, checkbox-radio |
| jlf-09-24 | Common menu order: File, Edit, Format, View, Help, other menus between View and Help (or Edit and View). | adopt | | menu, app-shell |
| jlf-09-25 | File menu holds commands for the whole document, renamed after the object type when objects are not files (Project, Mailbox). | adopt | | menu |
| jlf-09-26 | Close also closes dependent windows; Exit closes all associated windows and ends the application; call it Exit, not Quit. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: the macOS menu is named Quit; use the platform's own word; dependent panels close with the window. | menu |
| jlf-09-27 | Edit menu holds Undo, Redo, Cut, Copy, Paste, Find and other content-changing commands. | adopt | | menu |
| jlf-09-28 | Format menu changes font, size, style and other attributes. | adopt | | menu |
| jlf-09-29 | View menu changes only the presentation of data, never the data. | adopt | | menu |
| jlf-09-30 | Help menu gives access to online information, optionally Index or Search, tutorial, home page, release notes, Send Comments; a separator then About Application (name, version, logos, legal, contributors). | adopt | | menu |
| jlf-09-31 | Contextual menus offer only items relevant to the object under the pointer; no title; mouse button 2 or Control-click on Mac. | adopt | | menu, interaction |
| jlf-09-32 | Every contextual-menu feature is also available in a more visible place; shortcuts and mnemonics match the drop-down menu. | adopt | | menu |
| jlf-09-33 | Contextual selection rules: select the object under the pointer if none selected; keep an existing selection if under the pointer; make a new selection if elsewhere; clear selection and show the container menu on non-selectable background. | adopt | | menu, interaction |
| jlf-09-34 | Toolbar holds frequent commands, optionally text fields and combo boxes, at the edge of the area it acts on, directly under the menu bar. | adopt | | top-bar, tool-page |
| jlf-09-35 | Every toolbar command is also in a menu. | adopt | | top-bar, menu |
| jlf-09-36 | Give every toolbar button a tool tip; keyboard shortcut shown in it and matching the menu item. | adopt | | tooltip, top-bar |
| jlf-09-37 | Offer text on toolbar buttons as a user option, and a graphics-only option, for new and low-vision users. | adapt | Labels on toolbar buttons by default where space allows (icon plus word), with a compact icon-only density option. | top-bar, button, accessibility |
| jlf-09-38 | Provide a way to hide each toolbar. | adopt | | top-bar |
| jlf-09-39 | Offer large and small button graphics (24 x 24 and 16 x 16 pixels), user-selectable throughout; never both sizes in one toolbar. | adapt | Two icon sizes as tokens (16 px and 24 px), one per toolbar. | icons, top-bar |
| jlf-09-40 | Several toolbars: user controls display and grouping; one toolbar per functional group, the drag area acting as separator. | adapt | Group buttons with spacing or a divider inside one toolbar; separate toolbars only per region. | top-bar, divider |
| jlf-09-41 | Draggable toolbars with textured drag area (leading edge horizontal, top vertical), dark-bordered outline for docking, light for a floating window, docking on any of four edges. | leave | outside the desktop-only scope: dragging and floating toolbars is window management, not drawn at fixed 1440 px | - |
| jlf-09-42 | Toolbar buttons are command or toggle buttons, mostly graphic, may title a menu. | adopt | | button, top-bar |
| jlf-09-43 | Mouse-over (rollover) borders: the button border appears only when the pointer is over it. | adapt | Borderless toolbar buttons that show a background fill on hover and a focus ring on keyboard focus. | button, interaction |
| jlf-09-44 | A toolbar button with a drop-down menu shows a drop-down arrow; a click opens the menu (not a default command). | adapt | Menu indicator arrow in the button; click opens the menu; Apple allows a split button where a click runs the default command. | button, menu |
| jlf-09-45 | Mnemonics in dynamic menus use numbers (recent files). | adopt | | menu |
| jlf-09-46 | Tool tip: short description of a component's function (or an area of a chart), pointer-rest only, with the keyboard shortcut. | adopt | | tooltip, chart |
| jlf-09-47 | Default tool tip timing: show after 750 ms, hide after 4 s or on activation or pointer exit. | adapt | One onset token; see jlf-09-48. | tooltip |
| jlf-09-48 | Always use a 250 ms onset and keep tool tips visible 15 seconds (long translations). | adopt | 250 ms in, 15 s out as motion tokens. | tooltip, motion |
| jlf-09-49 | Tool tips are on by default with an application-wide off setting. | adopt | | tooltip, interaction |
| jlf-09-50 | Headline capitalisation for short tool tips, sentence capitalisation for long ones, consistent within the application. | adopt | | tooltip, writing |
| jlf-09-51 | Tool tip text becomes the component's accessible description. | adopt | | tooltip, accessibility |
| jlf-09-52 | Menu classes (JMenu, JPopupMenu, JToolBar client properties, JToolTip). | leave | outside the desktop-only scope: Swing programming interface | - |
