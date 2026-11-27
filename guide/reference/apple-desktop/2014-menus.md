---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "OS X Human Interface Guidelines (2014): Menus"
document: "OS X Human Interface Guidelines (2014)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/OS%20X%20Human%20Interface%20Guidelines%20%282014%29.pdf
pdf_pages: "70-112"
printed_pages: "70-112"
chapters: [About Menus, Naming Menus and Items, Grouping Menu Items, Changing a Menu’s Items, Icons and Symbols in Menus, Menu Bar Menus, Hierarchical Menus, Contextual Menus, Dock Menus]
read: in full
guide_pages: [menu, interaction, motion, popover-dialog, writing, top-bar, icons, accessibility, switch, checkbox-radio, typography, form, select, text-field, messages, tool-page, panel, principles, app-shell, data-table, page-header]
---

# OS X Human Interface Guidelines (2014): Menus

## Chapter structure

Part III "Menus" opens with a contents page (PDF 70) listing nine chapters. Each chapter is short prose under bold
lead-sentence rules ("Use menu titles that accurately represent the items in the menu."), followed by one or two
sentences of reason and an example from an Apple app (TextEdit, Mail, Safari, Finder, iTunes). Figures are
screenshots of real Yosemite menus (light and dark menu bar, Option key pressed and not pressed, checkmarks in Mail's
Format menu); their captions carry no rules. "Menu Bar Menus" gives one table per standard menu (Menu item,
Expected, Keyboard shortcut, Meaning) in the order the items should appear, and Table 20-1 lists the standard menu
symbols. API notes (NSMenuItem `setAlternate:`) appear in boxes. Printed page numbers equal PDF page numbers.

## Rules

### About Menus

#### (introduction)

- A menu presents a list of items (commands, attributes or states) from which a user can choose.
- Menu bar menus show the current app's commands in the single menu bar at the top of the display. A contextual menu
  shows commands directly related to an item; users Control-click an area or a selection. A Dock menu holds
  system-defined commands (Reveal in Finder, Keep in Dock) and optional app commands (New Window); users Control-click
  or press and hold the Dock icon.
- By default all menus in Yosemite use vibrancy.
- Pop-up menus and command pop-down menus are controls that show menus; some menu guidelines apply to both.

#### Menu Anatomy

- At a minimum a menu shows a list of items. Most menus have a title naming the kind of items. Optional parts:
  keyboard shortcut symbols, submenus, toggled items, separators, icons and symbols such as the checkmark.
- Not every part suits every menu: a contextual menu needs no title, because it is tied to the current selection.

#### Menu Behavior

- All menus follow the explicit action paradigm: people identify what to act on, then choose the action from a menu.
- As the pointer passes over each active item, it highlights and opens its submenu if it has one. No action occurs
  until the user chooses an item, so people can open and scan menus to learn what is there.
- A chosen item blinks briefly to confirm the choice, then the action runs.
- An open menu stays open until: an item is chosen; the pointer moves to another menu title in the menu bar; the user
  clicks outside the menu; a system alert appears; the system switches or quits the app.

### Naming Menus and Items

#### A Menu Title Describes a Set of Items

- Contextual and Dock menus need no titles. A pop-up or command pop-down menu usually has no title but may show one of
  its items or an introductory label that works as one.
- Use menu titles that accurately represent the items in the menu (a Font menu holds font families, not Cut and Paste).
- Make menu titles as short as possible without losing clarity. One-word titles are best. A title of more than one
  word uses title-style capitalization.
- Avoid using an icon for a menu title, so it is not mistaken for a menu bar extra. Never mix text and icons in menu
  bar titles.
- Keep a menu's title undimmed even when all its commands are unavailable; users should always be able to view a
  menu's contents.

#### A Menu Item Names a Command or Action

- Item names describe actions (verbs or verb phrases: Print, Copy) or attributes (adjectives that fit "Change the
  selected object to …": Bold, Italic).
- In general, leave out definite and indefinite articles: "Add Account", not "Add an Account"; "Hide Toolbar", not
  "Hide the Toolbar". Do this consistently.
- Use an ellipsis (…) when further action is required: a dialog or separate window opens in which users make choices
  or supply information to complete the command.
- Use title-style capitalization for item names.
- Where it helps, define a keyboard shortcut for a frequently used item (Command-C for Copy); follow the keyboard
  shortcut guidelines first.
- Dim unavailable items. A dimmed item does not highlight when the pointer moves over it.

### Grouping Menu Items

#### (rules)

- Group items logically, following the user's mental model of the task.
- Create the "right" number of groups; the TextEdit Edit menu is the example.
- In general, place the most frequently used items at the top, but do not order strictly by frequency: group related
  items and place more frequently used groups above less used ones. Find Next stays right below Find though rarely used.
- Avoid combining actions and attributes in the same group.
- Group interdependent attributes: mutually exclusive groups (one item, such as font size) and accumulating groups
  (several items, such as Bold and Italic).
- Group all commands that act on a smart container (create, modify, destroy) in the same menu.
- If a menu repeats a term more than twice, consider a separate menu or submenu for it (Show Info, Show Colors, Show
  Layers, Show Toolbox become a Show menu or a Show submenu).
- In general, avoid very long menus; redistribute items, make a new menu, or, where suitable, use submenus.
- A menu users fill (Safari History) or that fills by its function (Window) may become a scrolling menu with a
  downward arrow at the bottom edge. Do not intentionally design a scrolling menu.

### Changing a Menu’s Items

#### Dynamic Menu Items

- A dynamic item changes when the user presses a modifier key (Option turns Finder's Minimize and Zoom into Minimize
  All and Zoom All). API: `setAlternate:` on NSMenuItem.
- Avoid making a dynamic item the only way to do a task; it is hidden by default and suits a shortcut for experienced
  users. This holds doubly for contextual and Dock menus.
- Require only a single modifier key to reveal dynamic items.
- OS X sizes the menu to the widest item, Option items included.

#### Toggled Menu Items

- Three kinds: a pair of items for opposite states (Grid On, Grid Off; the current one has a checkmark or is
  inactive); one item whose name changes (Show Ruler, Hide Ruler); one item with a checkmark when in effect (Bold).
- Toggled items are rarely necessary.
- As much as possible, show both items of a set (Mail: Take All Accounts Online and Take All Accounts Offline, only
  the applicable one enabled).
- Use a changeable name when there is no room for both. Make it unambiguous with two verbs of opposite action: Turn
  Grid On and Turn Grid Off, not Use Grid.
- Use a checkmark when the item is an attribute currently in effect (Mail's Format menu styles).
- Do not use a checkmark when the item shows the presence or absence of a feature; users cannot tell whether it
  means "on now" or "choose to turn on".

### Icons and Symbols in Menus

#### Icons Can Help Users Identify Items

- Make sure icons do not add confusion or ambiguity.
- Do not use an icon without text.
- Use only familiar icons: ones users can learn to tie to your app's functions or know from elsewhere in the system
  (Finder's Go menu reuses the sidebar icons; Safari shows site icons).
- Avoid an icon for every item; use them only where they add significant value.

#### Symbols Can Give Users Information About State

Table 20-1, standard menu symbols (the symbols themselves are figures; their order and meanings are):

| Symbol | Meaning |
|---|---|
| Checkmark | In the Window menu, the active document; in other menus, a setting that applies to the entire selection |
| Dash | A setting that applies to only part of the selection |
| Dot | A window with unsaved changes (typically when Auto Save is not available) |
| Diamond | In the Window menu, a document that is minimized in the Dock |

- Avoid custom symbols in menus.
- Use a checkmark to show something is currently active, in mutually exclusive or accumulating attribute groups.
- Use a dash when an attribute applies to only part of the selection; checkmarks and dashes may be combined.
- Where several styles apply to text, a Plain command removing all formatting is convenient.
- As much as possible, use the dot only when Auto Save is not available (for example a full disk).
- The diamond and checkmark replace the dot: a minimized document with unsaved changes shows only a diamond; the active
  window with unsaved changes shows the checkmark.
- Show items in their actual text styles only in a Style menu.

### Menu Bar Menus

#### (introduction)

- Menu bar menus follow the menu bar's current appearance, light or dark.
- Items marked expected should be included unless impossible to support. Enable the listed shortcut for every expected
  item; give other items shortcuts only if frequently used.

#### The Apple Menu

- System-defined, always available, not modifiable by users or developers.

#### The App Menu

The app menu title is the app's name in bold, to identify the active app. Items, in order:

| Menu item | Expected | Keyboard shortcut | Meaning |
|---|---|---|---|
| About AppName | Yes | | Opens the About window (copyright, version) |
| Preferences… | Yes | Command-, | Opens the app's preferences window |
| Services | Yes | | Submenu of services available in the current context |
| Hide AppName | Yes | Option-Command-H | Hides the app's windows, brings the most recently used app forward |
| Hide Others | Yes | Command-H | Hides the windows of all other running apps |
| Show All | Yes | | Shows all windows of all running apps |
| Quit AppName | Yes | Command-Q | Quits the app |

(The table on PDF page 89 prints these two shortcuts as above. The Mail screenshot on the same page shows the
standard keys, Hide Mail ⌘H and Hide Others ⌥⌘H, so the table has them swapped.)

- If possible, use one word for the app menu title; if the name is long, give a short name of about 16 characters or
  fewer, or the system may truncate it with an ellipsis.
- Do not include the version number in the name; it belongs in the About window.
- Use the short name in the About, Hide and Quit items.
- Put a separator between About and Preferences. Document-specific preferences go in the File menu.
- In general, place Preferences before any app-specific items (Mail: Provide Mail Feedback after Preferences); a
  separator between them is allowed.
- Do not put a Help item among app-specific items; help belongs in the Help menu.
- Place Quit last, preceded by a separator, alone.

#### The File Menu

Each command applies to a single file. A non-document app may rename or remove the File menu. Items, in order:

| Menu item | Expected | Keyboard shortcut | Meaning |
|---|---|---|---|
| New | Yes | Command-N | Opens a new document |
| Open… | Yes | Command-O | Dialog for choosing a document (in the Finder, Open has no ellipsis: the user selects first) |
| Open Recent | No | | Submenu of recently opened documents |
| Close | Yes | Command-W | Closes the active window; with Option it becomes Close All (Command-Option-W) |
| Close File | No | Shift-Command-W | Closes a file and all its windows (apps with several views of one file) |
| Save | No | Command-S | Save dialog for name and location; can become Save a Version afterwards |
| Duplicate | Yes | | Duplicates the document, leaving both open |
| Save As… | No | Shift-Command-S | Legacy; Duplicate replaces it in document-based apps |
| Export As… | No | | Save dialog for a copy in a format the app does not handle; the original stays open, the export does not open |
| Save All | No | | Saves all open files |
| Revert to Saved | Yes | | Version browser (with Auto Save); the chosen version replaces the current one |
| Print… | Yes | Command-P | Standard Print dialog (print, fax, save as PDF) |
| Page Setup… | No | Shift-Command-P | Paper size and orientation, saved with the document |

- In Open Recent, show document names only, never file paths.
- Use Save to let users give a name and location; separate saving from naming. Users should feel their work is safe
  without choosing File > Save (Auto Save).
- Use Duplicate in place of Save As and Export As: the copy emerges from the original, has "Copy" in its title, and
  both stay open.
- Place document-specific preference items above the printing commands, and name them uniquely (Page Setup, not
  Preferences). Preferences and Quit stay in the app menu.
- Avoid several Save As Format commands; use the Format pop-up in the Save dialog. Use Export As only for a format
  the app does not handle while the user keeps working.
- Avoid Save a Copy and Save To; Duplicate covers them.

#### The Edit Menu

The expected Edit commands must work in dialogs and wherever users edit text, even if documents do not. Items, in
order:

| Menu item | Expected | Keyboard shortcut | Meaning |
|---|---|---|---|
| Undo | Yes | Command-Z | Reverses the previous operation |
| Redo | Yes | Shift-Command-Z | Reverses the last Undo |
| Cut | Yes | Command-X | Removes the selection to the Clipboard |
| Copy | Yes | Command-C | Copies the selection to the Clipboard |
| Paste | Yes | Command-V | Inserts the Clipboard at the insertion point; Clipboard unchanged |
| Paste and Match Style | No | Option-Shift-Command-V | Pastes matching the surrounding text style |
| Delete | Yes | | Removes the selection without using the Clipboard |
| Select All | Yes | Command-A | Selects every object, or all characters in a field |
| Find | Yes | Command-F | Opens an interface for finding items |
| Find Next | No | Command-G | Repeats the last Find |
| Spelling… | No | Command-: | Spell check with a correction interface |
| Speech | No | | Submenu: Start Speaking, Stop Speaking |
| Special Characters… | Yes | Control-Command-Space | Special Characters window; inserted by the system at the bottom |

- As much as possible, support Undo and Redo: for operations that change content, that take effort to re-create,
  most menu items and most keyboard input. Selecting, scrolling, splitting a window, and resizing or moving windows
  need not be undoable.
- When the last operation cannot be undone, show the item as Can't Undo, dimmed.
- Warn the user (an alert) before an operation that could harm data and cannot be undone.
- Name the operation in Undo and Redo: Undo Typing, then Redo Typing.
- Do not rename Delete (not Clear, not Erase); it equals the Delete or Clear key.
- Place Find where its object fits (File menu if it finds files); add Find/Replace where appropriate.
- A Find submenu, if find matters: Find (Command-F), Find Next (Command-G), Find Previous (Shift-Command-G), Use
  Selection for Find (Command-E), Jump to Selection (Command-J). With a submenu, the Find item has no ellipsis.
- Group Find Next with Find wherever Find sits.
- A Spelling submenu, if several spelling commands: Check Spelling (Command-;) and Check Spelling as You Type. With a
  submenu, the Spelling item has no ellipsis.

#### The Format Menu

A top-level menu or an Edit submenu; may group items into Font, Text or Style submenus. Items, in order:

| Menu item | Expected | Keyboard shortcut | Meaning |
|---|---|---|---|
| Show Fonts | Yes | Command-T | Fonts window; must be the first item |
| Show Colors | Yes | Shift-Command-C | Colors window |
| Bold | No | Command-B | Bold, or toggles bold |
| Italic | No | Command-I | Italic, or toggles italic |
| Underline | No | Command-U | Underline, or toggles underline |
| Bigger | No | Shift-Command-equal sign | Increases size in defined steps |
| Smaller | No | Command-hyphen | Decreases size in defined steps |
| Copy Style | No | Option-Command-C | Copies font, colour and size of the selection |
| Paste Style | No | Option-Command-V | Applies the copied style |
| Align Left | No | Command-{ | Left-aligns |
| Center | No | Command-\| | Centres |
| Justify | No | | Evenly spaces |
| Align Right | No | Command-} | Right-aligns |
| Show Ruler | No | | Shows a formatting ruler |
| Copy Ruler | No | Control-Command-C | Copies tabs and alignment to the Clipboard |
| Paste Ruler | No | Control-Command-V | Applies copied ruler settings |

#### The View Menu

Commands that affect how users see a window's content; not for choosing or managing windows. Items, in order:

| Menu item | Expected | Keyboard shortcut | Meaning |
|---|---|---|---|
| Show/Hide Toolbar | Yes | Option-Command-T | Shows or hides a toolbar |
| Customize Toolbar… | Yes | | Dialog to choose toolbar items |
| Enter Full Screen | No | Control-Command-F | Opens the window full screen in a new space |

- Include a View menu if a window can go full screen or has a toolbar, even with no other commands. Enter Full Screen
  toggles with Exit Full Screen.
- Avoid using the View menu to show panels; use the Window menu.
- Show/Hide Toolbar is a toggled item: Hide Toolbar when visible, Show Toolbar when hidden.

#### App-Specific Menus

- Place app menus between the View and Window menus (Safari History and Bookmarks).
- Make app commands available in menus; the menu bar is the first place people look. Omitting rare or power-user
  commands (contextual menu only) is allowed, but be wary: even experienced users fail to find hidden commands.
- Arrange menus to reflect the hierarchy of objects: high-level objects at one end (Projects, Scenes, Backgrounds,
  Characters). Left in left-to-right scripts, right in right-to-left scripts.

#### The Window Menu

Commands for organizing and managing windows; only Minimize and Zoom touch how a window is viewed. Items, in order:

| Menu item | Expected | Keyboard shortcut | Meaning |
|---|---|---|---|
| Minimize | Yes | Command-M | Minimizes the active window to the Dock |
| Minimize All | No | Option-Command-M | Minimizes all the app's windows |
| Zoom | Yes | | Toggles between a content-fitted size and the user's size |
| Bring All to Front | No | | Brings all the app's windows forward, keeping place, size and layering (also on Dock icon click); may be an Option toggle with Arrange in Front |
| Arrange in Front | No | | Brings all windows forward and tiles them; may be an Option toggle with Bring All to Front |

- Without a View menu, put Enter Full Screen in the Window menu after the app commands and before Bring All to Front.
- List open windows, minimized ones included, in the order opened, most recent first; a dot may mark unsaved changes.
- Avoid listing open panels; a command to show or hide panels is allowed.
- Include a Window menu with Minimize and Zoom even for a one-window app, for full keyboard access.
- Order: Minimize, Zoom, separator, app-specific window commands, separator, Bring All to Front (optional), separator,
  list of open windows. Close belongs in the File menu below Open.
- Avoid using Zoom to fill the screen; Zoom toggles between two useful sizes.

#### The Help Menu

- With onscreen help, the Help menu is the rightmost of the app's menus.
- The system adds the Spotlight For Help search field first (with a registered help book); next is AppName Help,
  which opens the help book's first page.
- As much as possible, show only one custom item (AppName Help); more go below it. Website links, registration and
  release notes go inside the help book, not as items.
- Avoid using the Help menu as the help book's table of contents; extra links must be distinct.

#### Menu Bar Extras

- Users, not apps, place menu bar extras; OS X removes extras when app menus need the room.
- Do not rely on menu bar extras being present.
- Avoid a popover from a menu bar extra; an extra may open a menu.
- Use a template image so the extra looks right in light and dark menu bars.
- Consider alternatives such as a Dock menu.

### Hierarchical Menus

#### (rules)

- An item with a submenu shows the submenu indicator; submenus open when the pointer passes over the item.
- Submenus can have all menu features: shortcuts, checkmarks and so on.
- Keep a submenu's title (its parent item) undimmed even when all its commands are unavailable.
- Use submenus cautiously: they add complexity and are physically harder to use. Use them for closely related
  commands (or alternatives of one command, like Find) and to save space.
- Avoid more than one level of submenus. If a submenu has more than five items, consider giving it its own menu.
- A submenu's contents must relate logically to its title (Mail Message > Mark). Submenus work best for attributes
  rather than actions.
- Always use a submenu instead of indenting items.

### Contextual Menus

#### (rules)

- A contextual menu is a shortcut to a small set of frequently used commands for the item or selection under the
  pointer, opened by Control-click. It uses the vibrant light appearance by default.
- Where suitable, offer an Action menu control in a toolbar with the same commands as the selection's contextual menu.
- Include only the most commonly used commands for the current context (editing commands for selected text; not Save
  or Print).
- Use caution with submenus; if used, keep them to one level. Too-long contextual menus scroll like standard menus.
- Do not set a default item; opening and closing without choosing does nothing.
- Always make contextual menu items available as menu commands too; never the only way to a command, especially not
  for advanced features.
- Do not show keyboard shortcuts in a contextual menu.

### Dock Menus

#### (rules)

- Control-clicking a running app's Dock icon shows a customizable Dock menu (system items plus app items such as
  iTunes playback commands); it follows the user's light or dark appearance.
- Useful custom items: common commands when the app is not frontmost, commands that apply with no open document,
  status and informational text.
- Make every Dock menu command available in the app's menus too.
- Place app-specific items above the standard Dock items.

## What still holds

- Menus show what an app can do without acting; nothing happens until an item is chosen, so people can browse.
- Titles and item names are short, accurate and predictable: verbs for actions, adjectives for attributes, no
  articles, an ellipsis when more input is needed.
- Unavailable items stay visible and dimmed, and a menu or submenu trigger stays enabled when all its items are not.
- Grouping by task and frequency, with separators, actions apart from attributes, and Find Next next to Find.
- Toggled items: show both states where possible, use opposite verbs, checkmark only for attributes in effect.
- One submenu level at most, used sparingly, never indentation; a submenu of more than five items becomes a menu.
- Hidden ways to a command (contextual menu, modifier-key alternates, Dock menu, toolbar) never stand alone.
- The standard command names and shortcuts (New, Open, Close, Undo with its operation's name, Cut, Copy, Paste,
  Select All, Find) map to Cmd on Mac and Ctrl elsewhere in a desktop app.
- Not taken: vibrancy and the dark menu bar (period material and dark theme), title-style capitalization (this system
  uses sentence case), OS-level menus and services (Apple menu, Services, Hide, menu bar extras, Dock menus, the
  Special Characters window), and the Save As versus Duplicate document model where an app has no files.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2014-menus-01 | A menu lists commands, attributes or states to choose from | adopt | Menu page usage lede | menu |
| 2014-menus-02 | Menus follow the explicit action paradigm: select the object, then choose the action | adopt | Menu page usage; actions act on the current selection | menu |
| 2014-menus-03 | All menus use vibrancy by default | leave | superseded by the current HIG: reference/apple-foundations/materials.md; menus are an opaque surface at the overlay level | menu |
| 2014-menus-04 | A contextual menu needs no title; it belongs to the selection | adopt | Context menu variant has no title | menu |
| 2014-menus-05 | Hovering an item highlights it and opens its submenu; nothing runs until an item is chosen | adopt | Behaviour section; hover look from interaction | menu, interaction |
| 2014-menus-06 | A chosen item blinks briefly before the action runs | adapt | No blink: the menu closes on choice and the result shows; motion owns what does not animate | menu, motion |
| 2014-menus-07 | A menu stays open until an item is chosen, another menu title is pointed at, a click lands outside, or the system interrupts | adapt | Closes on choice, click outside, Escape, or opening another menu; focus returns to the trigger | menu, popover-dialog |
| 2014-menus-08 | Menu titles accurately represent their items | adopt | A menu button's label names what its items are | menu, writing |
| 2014-menus-09 | Menu titles as short as possible; one word best | adopt | Top-bar and menu button labels one or two words | top-bar, writing |
| 2014-menus-10 | Multi-word titles and item names use title-style capitalization | adapt | Sentence case always; reference/components/menu.md menu-08 and the writing page own case | writing |
| 2014-menus-11 | No icon as a menu title; never mix text and icons in menu bar titles | adapt | Text menu buttons have no icon; an icon-only button that opens a menu (account, help) has a name and tooltip | top-bar, icons |
| 2014-menus-12 | A menu's title stays undimmed when all its items are unavailable | adopt | Trigger never disabled because its items are; reference/components/menu.md menu-13 | menu |
| 2014-menus-13 | Item names are verbs for actions and adjectives for attributes | adopt | Writing page: actions are a verb and its object | menu, writing |
| 2014-menus-14 | Leave articles out of item names, consistently | adopt | "Add account", not "Add an account" | menu, writing |
| 2014-menus-15 | An ellipsis marks an item that opens a dialog or window needing more input | adopt | "Rename project…" | menu, writing |
| 2014-menus-16 | Give frequently used items a keyboard shortcut | adapt | Cmd on Mac, Ctrl elsewhere; shortcuts listed on the accessibility page and shown at the item's right end | menu, accessibility |
| 2014-menus-17 | Dim unavailable items; a dimmed item does not highlight on hover | adopt | Disabled look and no hover from interaction | menu, interaction |
| 2014-menus-18 | Group items by the user's mental model of the task | adopt | Groups separated by dividers | menu |
| 2014-menus-19 | Use the right number of groups | adopt | No more than about three in a context menu (reference/components/menu.md menu-27) | menu |
| 2014-menus-20 | Frequently used groups above less used ones; do not order strictly by frequency; Find Next stays below Find | adopt | Best practice row | menu |
| 2014-menus-21 | Do not mix actions and attributes in one group | adopt | Best practice row | menu |
| 2014-menus-22 | Group interdependent attributes: mutually exclusive or accumulating | adopt | A pick-one group shows a check on one item; a pick-many group may check several | menu |
| 2014-menus-23 | Group all commands for a smart container in one menu | adopt | Commands for a saved view (create, edit, delete) sit in one menu | menu |
| 2014-menus-24 | A term repeated more than twice becomes its own menu or submenu | adopt | reference/components/menu.md menu-33 | menu |
| 2014-menus-25 | Avoid very long menus; redistribute items | adopt | Best practice row | menu |
| 2014-menus-26 | Only user- or function-filled menus scroll; never design a scrolling menu | adopt | reference/components/menu.md menu-28 and menu-29 | menu |
| 2014-menus-27 | A dynamic item changes when a modifier key is held | adapt | Not used in web menus: a held key gives no visible cue; offer the alternate as its own item | menu |
| 2014-menus-28 | A dynamic item is never the only way to do a task | adopt | Every command has a visible path | menu, accessibility |
| 2014-menus-29 | Reveal dynamic items with a single modifier key | adopt | If an alternate is ever used, one modifier only | menu |
| 2014-menus-30 | The menu is as wide as its widest item, alternates included | adapt | Width from content between 200 px (--size-menu-min) and 280 px; width never changes while open | menu |
| 2014-menus-31 | Toggled items are rarely necessary | adopt | Prefer a switch or checkbox in the page where state matters | menu, switch |
| 2014-menus-32 | Show both items of an opposite pair where possible, only the applicable one enabled | adopt | Best practice row | menu |
| 2014-menus-33 | A changeable item uses two opposite verbs (Turn grid on, Turn grid off), not an ambiguous Use grid | adopt | "Hide side pane" and "Show side pane" (reference/patterns/top-bar.md top-bar-38) | menu, writing |
| 2014-menus-34 | A checkmark marks an attribute in effect | adopt | Check icon before the label in a pick group | menu, icons |
| 2014-menus-35 | No checkmark for the presence or absence of a feature | adopt | Use show and hide verbs instead | menu |
| 2014-menus-36 | Icons must not add confusion | adopt | reference/components/menu.md menu-16 | menu, icons |
| 2014-menus-37 | Never an icon without text in a menu item | adopt | Every item has a label | menu, icons |
| 2014-menus-38 | Use only familiar icons, reused from elsewhere in the app | adopt | Same icon for the same thing everywhere (menu-15) | menu, icons |
| 2014-menus-39 | Do not give every item an icon; only where they add value | adapt | Every item in a group has an icon or none (reference/components/menu.md menu-17), used sparingly | menu, icons |
| 2014-menus-40 | Standard symbols: checkmark (whole selection or active window), dash (part of selection), dot (unsaved), diamond (minimized) | adapt | Check and dash kept for whole and partial selection; dot and diamond left with the Window menu | menu, icons |
| 2014-menus-41 | Avoid custom symbols in menus | adopt | Only icons from the set | menu, icons |
| 2014-menus-42 | A dash shows an attribute applied to part of the selection; checks and dashes may combine | adopt | Mixed state, as for the checkbox's indeterminate state | menu, checkbox-radio |
| 2014-menus-43 | Offer a Plain command to remove all styles | adopt | Where text styles apply, a "Clear formatting" item | menu |
| 2014-menus-44 | A dot marks unsaved changes only when Auto Save is unavailable; checkmark and diamond replace it | leave | outside the desktop-only scope; the OS Window menu's document markers | menu |
| 2014-menus-45 | Show items in their real text styles only in a Style menu | adopt | Menu items use body text; a style picker may preview styles | menu, typography |
| 2014-menus-46 | Menu bar menus follow the light or dark menu bar | leave | dark theme only; the system is light | top-bar |
| 2014-menus-47 | Include every expected item and its shortcut; shortcuts for other items only if frequent | adapt | Standard commands keep their standard shortcuts (Cmd or Ctrl); others only when frequent | accessibility, menu |
| 2014-menus-48 | Apple menu is system-defined | leave | outside the desktop-only scope; OS menu | top-bar |
| 2014-menus-49 | App menu title is the app name in bold | adapt | Product name at the top bar's leading edge (reference/patterns/top-bar.md top-bar-34) | top-bar |
| 2014-menus-50 | App menu order: About, Preferences (Command-,), Services, Hide (Option-Command-H), Hide Others (Command-H), Show All, Quit (Command-Q) | adapt | Account and help menus hold settings, about and version; Services, Hide and Quit are the OS's | top-bar, menu |
| 2014-menus-51 | Preferences opens with Command-comma | adopt | Cmd or Ctrl plus comma opens settings (reference/apple-foundations/settings.md settings-05) | accessibility, top-bar |
| 2014-menus-52 | Name the item Preferences | leave | superseded by the current HIG: reference/apple-foundations/settings.md; the word is Settings | writing |
| 2014-menus-53 | App name one word, or a short name of about 16 characters or fewer | adopt | Product name in the top bar is short and never truncated | top-bar |
| 2014-menus-54 | No version number in the app name; it belongs in About | adopt | Version at the end of the help menu (top-bar-35) | top-bar |
| 2014-menus-55 | Separator between About and Preferences; Preferences before app items; Help never in the app menu; Quit last, alone, after a separator | adapt | Help menu: help pages, divider, shortcuts and release notes, version last; account menu ends with Sign out after a divider | top-bar, menu |
| 2014-menus-56 | File menu applies to one file; a non-document app renames or drops it | adopt | Only apps with files have file commands | menu |
| 2014-menus-57 | File menu order: New (Command-N), Open… (Command-O), Open Recent, Close (Command-W, Option: Close All), Close File, Save (Command-S), Duplicate, Save As, Export As, Save All, Revert to Saved, Print… (Command-P), Page Setup… | adapt | Keep New, Open, Close, Save, Duplicate, Export and Print in this order where an app has them, shortcuts with Cmd or Ctrl; browser-owned shortcuts (Cmd-N, Cmd-W) are not overridden in a web page | menu, accessibility |
| 2014-menus-58 | Open Recent shows document names only, never paths | adopt | Recent lists show names; a path only on request | menu, writing |
| 2014-menus-59 | Separate saving from naming; work is safe without Save | adopt | Auto save; no Save button for routine edits (reference/apple-foundations/file-management.md) | form |
| 2014-menus-60 | Duplicate replaces Save As and Export As; the copy has "Copy" in its title and both stay open | adopt | "Duplicate" item; the copy is named "<name> copy" | menu, writing |
| 2014-menus-61 | Document-specific settings sit above print commands with a unique name, never "Preferences" | adopt | Settings for one thing sit on its page, named for it | menu, writing |
| 2014-menus-62 | No several Save As Format commands; a format pop-up in the Save dialog | adopt | One Export item that opens a dialog with a format select | menu, select |
| 2014-menus-63 | No Save a Copy or Save To | adopt | Duplicate covers them | menu |
| 2014-menus-64 | Edit commands work in dialogs and every text field | adopt | Native text fields keep the browser's edit commands | text-field |
| 2014-menus-65 | Edit order: Undo (Command-Z), Redo (Shift-Command-Z), Cut (Command-X), Copy (Command-C), Paste (Command-V), Paste and Match Style (Option-Shift-Command-V), Delete, Select All (Command-A), Find (Command-F), Find Next (Command-G), Spelling (Command-:), Speech, Special Characters (Control-Command-Space) | adapt | Edit items in this order with Cmd or Ctrl; Speech and Special Characters are the OS's | menu, accessibility |
| 2014-menus-66 | Support undo for content changes, costly operations, most menu items and most typing | adopt | reference/apple-foundations/undo-and-redo.md; undo offered after destructive actions | messages |
| 2014-menus-67 | When undo is impossible, show Can't Undo dimmed | adopt | Undo item disabled with its label | menu |
| 2014-menus-68 | Warn before a harmful operation that cannot be undone | adopt | Alert dialog | popover-dialog |
| 2014-menus-69 | Name the operation in Undo and Redo (Undo Typing, Redo Typing) | adopt | "Undo delete session" in the toast and menu | writing, messages |
| 2014-menus-70 | Delete is always "Delete", never Clear or Erase | adopt | Writing page word list | writing |
| 2014-menus-71 | Place Find where its object is; add Find and Replace where useful | adopt | Search sits with what it searches | menu |
| 2014-menus-72 | Find submenu: Find (Command-F), Find Next (Command-G), Find Previous (Shift-Command-G), Use Selection for Find (Command-E), Jump to Selection (Command-J); no ellipsis on Find then | adopt | Find shortcuts listed on the accessibility page | accessibility, menu |
| 2014-menus-73 | Spelling submenu: Check Spelling (Command-;), Check Spelling as You Type; no ellipsis then | leave | outside the desktop-only scope; the browser's and OS's spell check | text-field |
| 2014-menus-74 | Format menu order: Show Fonts (Command-T) first, Show Colors (Shift-Command-C), Bold (Command-B), Italic (Command-I), Underline (Command-U), Bigger (Shift-Command-=), Smaller (Command--), Copy Style (Option-Command-C), Paste Style (Option-Command-V), Align Left (Command-{), Center (Command-\|), Justify, Align Right (Command-}), Show Ruler, Copy Ruler (Control-Command-C), Paste Ruler (Control-Command-V) | adapt | Rich-text toolbars keep Bold, Italic, Underline with Cmd or Ctrl B, I, U; fonts and colours windows are the OS's | tool-page, accessibility |
| 2014-menus-75 | View menu order: Show/Hide Toolbar (Option-Command-T), Customize Toolbar…, Enter Full Screen (Control-Command-F) | adapt | View commands in a page's view menu; full screen with a button and the standard key (reference/apple-foundations/going-full-screen.md going-full-screen-10) | tool-page |
| 2014-menus-76 | View menu changes how content is seen, not which window | adopt | View options act on the current page only | tool-page, menu |
| 2014-menus-77 | Do not show panels from the View menu | adapt | No floating panels; the side pane toggles with "Show details" (reference/patterns/panel.md) | panel |
| 2014-menus-78 | Show/Hide Toolbar is one changeable item | adopt | Label names the action now available | menu, writing |
| 2014-menus-79 | App-specific menus sit between View and Window | adapt | Top-bar links in hierarchy order, most used first (top-bar-37) | top-bar |
| 2014-menus-80 | Put all important commands in menus; hidden commands are rarely found | adopt | Every command has a visible place: a button, toolbar or menu | menu, principles |
| 2014-menus-81 | Order menus by object hierarchy, high level at the leading end; mirrored in right-to-left scripts | adopt | General to specific from the leading edge | top-bar |
| 2014-menus-82 | Window menu: Minimize (Command-M), Minimize All (Option-Command-M), Zoom, Bring All to Front, Arrange in Front; the list of open windows, most recent first | leave | outside the desktop-only scope; OS window management | app-shell |
| 2014-menus-83 | Help menu rightmost; Spotlight For Help, then AppName Help | adapt | Help icon button at the trailing end before account (top-bar-39) | top-bar |
| 2014-menus-84 | One custom Help item; links, registration and release notes inside help | adapt | Help menu: help pages, divider, shortcuts and release notes, version (top-bar-35) | top-bar |
| 2014-menus-85 | Help menu is not a table of contents | adopt | Help menu holds a few entry points | top-bar |
| 2014-menus-86 | Menu bar extras: placed by users, not relied on, template images, no popovers | leave | outside the desktop-only scope; OS menu bar | top-bar |
| 2014-menus-87 | A submenu indicator shows an item has a submenu; it opens on hover | adapt | A right-pointing arrow icon at the item's end marks a submenu that opens beside it, not an expand and collapse control | menu, icons |
| 2014-menus-88 | Submenus carry the same features: shortcuts, checkmarks | adopt | Submenu items use the item spec | menu |
| 2014-menus-89 | A submenu's parent item stays undimmed when all its items are unavailable | adopt | reference/components/menu.md menu-36 | menu |
| 2014-menus-90 | Use submenus cautiously; for closely related commands or to save space | adopt | reference/components/menu.md menu-33 | menu |
| 2014-menus-91 | One submenu level; more than five items become a menu | adopt | reference/components/menu.md menu-34 and menu-35 | menu |
| 2014-menus-92 | Submenu contents relate to the title; best for attributes | adopt | Best practice row | menu |
| 2014-menus-93 | Use a submenu, never indentation | adopt | reference/components/menu.md menu-37 | menu |
| 2014-menus-94 | Contextual menu: a few frequent commands for the item under the pointer, opened by secondary click | adopt | Context menu variant | menu |
| 2014-menus-95 | Offer an Action menu button with the same commands as the contextual menu | adopt | A "More actions" icon button on rows and the page header opens the same menu | menu, data-table, page-header |
| 2014-menus-96 | Only the commands that fit the context (no Save or Print on selected text) | adopt | Context menu note | menu |
| 2014-menus-97 | Contextual submenus one level, used with caution | adopt | Same submenu rules | menu |
| 2014-menus-98 | No default item in a contextual menu; closing without choice does nothing | adopt | No item preselected; Escape or a click outside closes | menu |
| 2014-menus-99 | Every contextual menu item is also reachable elsewhere | adopt | Context menu never the only path (keyboard reach) | menu, accessibility |
| 2014-menus-100 | Do not show keyboard shortcuts in a contextual menu | adopt | Shortcuts appear in button menus only | menu |
| 2014-menus-101 | Dock menus: app items above the standard ones, all also in app menus | leave | outside the desktop-only scope; OS Dock | app-shell |
