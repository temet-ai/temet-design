---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Apple Human Interface Guidelines (2009): Menus"
document: "Apple Human Interface Guidelines (2009)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/Apple%20Human%20Interface%20Guidelines%20%282009%29.pdf
pdf_pages: "165-190"
printed_pages: "165-190"
chapters: [Menus]
read: in full
guide_pages: [principles, menu, top-bar, interaction, motion, popover-dialog, writing, icons, checkbox-radio, divider, app-shell, layout, form, text-field, data-table, panel, accessibility, button]
---

# Apple Human Interface Guidelines (2009): Menus

## Chapter structure

Chapter 13 (printed 165-190) covers pull-down menus in the menu bar, Dock menus and contextual menus; menus inside
controls (pop-up, command pop-down, menus in icon and bevel buttons) are left to the Controls chapter. Sections: Menu
Behavior (choosing, staying open, dimming, length, scrolling menus); Designing the Elements of Menus (titling, naming
items, dynamic items, icons, symbols with Table 13-1, toggled items, grouping, submenus); The Menu Bar and Its Menus
(what it contains and in what order, then each standard menu with its items, required items checkmarked); Menu Bar
Extras; Contextual Menus; Dock Menus. Figures show menu anatomy (13-3), right and wrong grouping (13-10), symbols
(13-7) and a "Don't" figure of arbitrary symbols (13-8), ambiguous toggles (13-9), and each standard menu.

## Rules

### Menus

Menus list commands, attributes or states. They follow "see and point": users don't have to remember commands because
they can see every option. Users go to menus when they know no other way to a function, so organisation, wording and
behaviour matter.

#### Menu Behavior

- Users select data, then choose a menu item. Press on the title and drag to an item; each item highlights as the
  pointer passes; nothing happens until release over an item. Moving off the menu before release does nothing, so
  users can scan menus safely. A chosen item blinks briefly.
- A click opens a menu that stays open without holding the button. It stays open until: a command is chosen, the
  pointer moves to another menu title, a click lands outside, a system alert appears, or the system switches or quits
  the app.
- A menu or submenu title is never dimmed, even when all its items are unavailable; the user can still open it and see
  the dimmed items (Figure 13-13).
- Avoid long menus; regroup items or move some to other menus.
- A menu longer than the screen scrolls: a down indicator at the bottom; once scrolled, an up indicator at the top;
  the down indicator goes when the last item shows. Next time it opens in its original state.
- Don't design scrolling menus on purpose; they arise only from user-added items or menus that grow by function (the
  Finder's Window menu).

#### Designing the Elements of Menus

Elements (Figure 13-3): menu title, menu item, submenu, separator, submenu indicator, keyboard equivalent, ellipsis.

**Titling menus.** Titles represent their items (a Font menu holds fonts, not Cut and Paste). Avoid icons as titles.
As short as possible without losing clarity.

**Naming menu items.**
- Items are actions or attributes. Actions are verbs or verb phrases starting with the verb in its base form (Save,
  Copy). Attributes are adjectives that fit "Change the selected object to …" (Bold, Italic).
- An unavailable item is dimmed and does not highlight under the pointer.
- Title-style capitalization.
- No articles: "Add Account", not "Add an Account"; "Hide Toolbar", not "Hide the Toolbar".
- An ellipsis means more information is needed (Text chapter rules).
- Dynamic items change while a modifier is held (Finder Window menu with Option: Minimize becomes Minimize All); the
  menu is sized for the widest item. They are shortcuts for experts, never the only way; don't require their discovery.
  Require only one modifier to reveal them. (Interface Builder and setAlternate: are programming detail.)

**Icons in menus.** Use text, not icons, for menu titles; the Apple menu, Spotlight and AppleScript menus and status
items are the system's exceptions. Icons in items are fine when users can learn the association or the icon is unique
(Finder Go menu matching the Sidebar; Safari History with site icons). Add them only where they add significant
value, not to every item; too many clutter.

**Symbols in menus** (Table 13-1). Use only these:

| Symbol | Meaning |
|---|---|
| Checkmark | The active document in the Window menu; elsewhere, a setting that applies to the whole selection |
| Dash | A setting that applies to only part of the selection |
| Bullet | A window with unsaved changes |
| Diamond | In the Window menu, a document minimized in the Dock |

- Checkmarks serve mutually exclusive groups (font size) and accumulating groups (Bold and Italic).
- A dash on each style in a mixed selection; checkmarks and dashes may mix. Include a command such as Plain to remove
  all formatting from mixed text.
- A minimized document with unsaved changes shows only the diamond. For the active window with unsaved changes, the
  checkmark overrides the bullet.
- Don't use arbitrary symbols (Figure 13-8).
- Only a Style menu may show items in their own style; no text styles elsewhere.

**Toggled items.** Three types:
- A pair of opposite items (Grid On, Grid Off) with a checkmark on the current one; show both when there is room.
- One item whose name changes (Show Ruler, Hide Ruler) when there is no room; use two verbs for opposite actions and be
  unambiguous (Turn Grid On / Turn Grid Off; not Use Grid, which could mean either).
- One item with a checkmark when in effect, for attributes like Bold. Don't use it for the presence of a feature
  (grid, ruler): it is unclear whether the check means "on" or "turn on".

**Grouping.** Logical grouping is the most important part of arranging menus.
- Most frequent items toward the top, but in related groups, not strictly by frequency (Find Next right below Find).
- Don't put actions and attributes in the same group.
- Keep all commands for a smart group (create, modify, destroy) in one menu.
- Group interdependent attributes, exclusive or accumulating.
- If a term repeats more than twice, give it a menu or submenu (a Show menu for Show Info, Show Colors, Show Layers).
- The number of separators is part aesthetics, part usability: Figure 13-10 shows appropriate grouping against too
  many and too few groups.

**Submenus.**
- They add choices without more menu-bar space; they open when the pointer is on an item with the submenu indicator,
  and have all menu features (shortcuts, checkmarks).
- They add complexity and are harder to use: use them only when there are more menus than fit, or for closely related
  commands. One level only. A submenu with more than five items may deserve its own menu.
- Put them under a logically related menu; the title must represent the choices. Best for attributes, not actions.
- Always use a submenu, never indented items (indentation is fine only for status text in a Dock menu).
- A submenu's title stays undimmed even when all its commands are unavailable.

#### The Menu Bar and Its Menus

- One menu bar at the top of the main screen; never put menu bars in windows. Each app has its own, with standard
  menus, app menus and menu extras.
- Always visible, except in cases like a slideshow.
- Always contains: Apple menu, Spotlight icon, application menu (app name or a short form), Window menu. May contain:
  File, Edit, Format, View, Help, application-specific menus, and user-chosen menu bar extras.
- Order application-specific menus by the natural hierarchy of objects in the user's mental model (Projects, Scenes,
  Backgrounds, Characters): higher-level, more universal objects to the left, more specific to the right.
- When space runs out, status items go first, then app menus from the rightmost.
- In full-screen display (slideshows) the menu bar may hide; give a visible way back (a button), or, with no button,
  Esc or moving the pointer to the top of the screen shows it.
- Menu titles stay undimmed even when all items are unavailable.
- Order in the menu bar: Apple, application, File, Edit, Format, View, application-specific, Window, Help. Only the
  Apple, application and Window menus are required.
- A green checkmark in the book marks an item required unless the app can't support it; the text extraction drops it, so "(required)" below was read from the page images (PDF 177-187). Keys and item order were also checked against the page images; the File menu figure shows Page Setup above Print. Give shortcuts to the listed items;
  other commands get shortcuts only if used frequently.

**Apple menu.** Items available at all times, defined by the system; no one can modify it.

**Application menu.** Items about the app as a whole, not one document.
- Title in bold to identify the active app; one word if possible, at most 16 characters; no version number (it goes in
  the About window). Provide a short name of 16 characters or fewer if needed; Hide, Quit and About use it. Without one,
  the name is truncated from the end with an ellipsis.
- Items in order:

| Item | Shortcut | Rule |
|---|---|---|
| About ApplicationName (required) | | Opens the About window (copyright, version); short name in the item, full name in the window |
| separator | | Between About and Preferences |
| Preferences… (required) | Command-, | Preference commands first, then app-specific items; document-specific preferences go in the File menu with a specific name (Page Setup) |
| (app-specific items) | | Between Preferences and Services; no Help item here |
| Services (required) | | Submenu through which apps offer capabilities to each other |
| Hide ApplicationName (required) | Command-H | Hides the app's windows and brings the last app forward |
| Hide Others (required) | Command-Option-H | Hides all other apps |
| Show All (required) | | Shows every app's windows |
| separator | | Before Quit |
| Quit ApplicationName (required) | Command-Q | Last item; with unsaved documents, show the save alerts |

**File menu.** Each command applies to one file, usually a user document. App-wide Preferences and Quit stay in the
application menu; document-specific preferences go in the File menu, right above the print commands. A non-document
app may rename or drop the File menu. Save As, Print and Page Setup open sheets. Items:

| Item | Shortcut | Rule |
|---|---|---|
| New (required) | Command-N | Opens a document named "untitled" ("untitled 2" ...); an app that needs a name up front may show Save |
| Open… (required) | Command-O | Dialog to choose a document; in the Finder no ellipsis, because the selection comes first |
| Open Recent | | Submenu, most recent first; document names only, never paths |
| Close (required) | Command-W | Closes the active window; Save Changes alert if edited; with Option becomes Close All (Command-Option-W) |
| Close File | Command-Shift-W | In apps with several views of one file, below Close Window; closes the file and its windows; name the file (Close File "Book Report") |
| Save (required) | Command-S | Saves, keeps the document open, gives feedback; dimmed if never saved (Save As active) or unchanged since saving |
| Save As… (required) | Command-Shift-S | Save dialog for a copy with new name, place or both; the new copy stays open and active; the old version keeps its name and closes |
| Export As… | | Saves a copy in a format the app doesn't handle; the original stays open; the new file doesn't open; field label reads "Export As:"; only when really needed, never for formats the app handles |
| Save All | | Saves all open documents |
| Revert to Saved | | Discards changes since the last save or open; alert first about data loss |
| Page Setup… (required) | Command-Shift-P | Paper size and orientation, saved with the document |
| Print… (required) | Command-P | Standard Print dialog (print, fax, PDF) |

- Don't offer several "Save As Format" commands; use the Format pop-up in the Save dialog.
- Avoid Save a Copy and Save To; Save As and Export As cover them.

**Edit menu.** Commands that change the contents of documents and fields, and the Clipboard. The Clipboard keeps cut
or copied data until replaced, is shared by all apps and unchanged on switching; keep formatting when copying text.
Provide these even in apps without text documents, for dialogs and fields:

| Item | Shortcut | Rule |
|---|---|---|
| Undo (required) | Command-Z | Reverses the last operation; name it (Undo Typing, Undo Paste); if not reversible, "Can't Undo", dimmed |
| Redo (required) | Command-Shift-Z | Reverses the last Undo; name the operation |
| Cut (required) | Command-X | Removes the selection to the Clipboard, replacing its contents |
| Copy (required) | Command-C | Copies the selection to the Clipboard |
| Paste (required) | Command-V | Inserts the Clipboard at the insertion point; Clipboard unchanged, so Paste repeats |
| Paste and Match Style | Command-Option-Shift-V | Pastes with the surrounding text's style; formatting commands may go to a Format menu |
| Delete (required) | | Removes the selection without the Clipboard; same as the Delete or Clear key; call it Delete, not Clear |
| Select All (required) | Command-A | Selects every object in the document or window, or all text in a field |
| Find… (required) | Command-F | Opens a find interface; may sit in the File menu when it finds files; add Find/Replace when fitting |
| Find Next | Command-G | Repeats the last find; grouped with Find |
| Spelling… | Command-: | Checks the selection and opens the correction interface |
| Speech | | Submenu: Start Speaking, Stop Speaking |
| Special Characters… (required) | | Character palette; inserted automatically at the bottom |

- Support Undo for operations that change document content, operations that take effort to recreate, most menu items
  and most keyboard input. Operations that may not be undoable: selecting, scrolling, splitting a window, changing a
  window's size or location.
- Warn before an operation that could harm data and can't be undone.
- A Find submenu holds Find (Command-F), Find Next (Command-G), Find Previous (Command-Shift-G), Use Selection for Find
  (Command-E), Jump to Selection (Command-J); then Find has no ellipsis.
- A Spelling submenu holds Check Spelling (Command-;) and Check Spelling as You Type; then Spelling has no ellipsis.

**Format menu.** For text formatting; top level or an Edit submenu; may group items into Font, Text or Style
submenus. Items in order:

| Item | Shortcut | Rule |
|---|---|---|
| Show Fonts (required) | Command-T | First item; shows the Fonts window |
| Show Colors (required) | Command-Shift-C | Shows the Colors window |
| Bold | Command-B | Applies or toggles; checkmark when on |
| Italic | Command-I | Applies or toggles; checkmark when on |
| Underline | Command-U | Applies or toggles; checkmark when on |
| Bigger | Command-Shift-= | Increases size in defined steps |
| Smaller | Command-hyphen | Decreases size in defined steps |
| Copy Style | Command-Option-C | Copies font, colour and size; may sit in a Style submenu |
| Paste Style | Command-Option-V | Applies a copied style |
| Align Left | Command-{ | |
| Center | Command-\| | |
| Justify | | |
| Align Right | Command-} | |
| Show Ruler | | Shows a formatting ruler |
| Copy Ruler | Command-Control-C | Copies tabs and alignment to the Clipboard |
| Paste Ruler | Command-Control-V | Applies copied ruler settings |

**View menu.** Commands for how users see a window's content, not for choosing or managing windows (those are in the
Window menu). Finder: column, icon or list. Toolbar commands belong here; create a View menu for them even with nothing
else. Show/Hide Toolbar sits right above Customize Toolbar. Don't use the View menu to show panels; use the Window menu.

| Item | Shortcut | Rule |
|---|---|---|
| Show/Hide Toolbar (required) | Command-Option-T | Dynamic item reading Hide Toolbar when visible, Show Toolbar when hidden; gives keyboard users a route |
| Customize Toolbar… (required) | | Opens the toolbar customization window |

**Application-specific menus.** Between the View and Window menus, ordered as above.

**Window menu.** Commands to organise and manage windows; lists open documents (including minimized) in the order
opened, most recent first, with a bullet for unsaved changes. Apart from Minimize and Zoom it holds nothing about how
content is viewed. Don't list panels; a command to show or hide panels is allowed. Include a Window menu even for a
one-window app, so keyboard users can minimize and zoom.
- Order: Minimize, Zoom, separator, app-specific window commands, separator, Bring All to Front (optional), separator,
  list of open documents. Close belongs in the File menu below Open.

| Item | Shortcut | Rule |
|---|---|---|
| Minimize (required) | Command-M | Minimizes the active window to the Dock |
| Minimize All | Command-Option-M | Minimizes all the app's windows |
| Zoom (required) | | Toggles between a size suited to the content and the user's size; never full screen |
| Bring All to Front | | Brings all the app's windows forward keeping place, size and order; also on a Dock-icon click; may toggle with Option to Arrange in Front |
| Arrange in Front | | Brings windows forward in order and tiles them |

**Help menu.** The rightmost of the app's menus, if the app has onscreen help. With a registered help book the system
adds the Spotlight For Help search field first. Next comes ApplicationName Help (Command-?), opening Help Viewer at the
first page; this item is required. One custom item is best; any others go below it. Put website links, registration and release notes inside
the help book, not as menu items. Don't use the Help menu as a table of contents; extra links into help must be
distinct.

#### Menu Bar Extras

- On the right of the menu bar: status for hardware or network settings with a settings menu (battery). Users show or
  hide them in preferences.
- The system removes extras when app menus need room, or when there are too many; don't rely on them being present.
- A Dock menu is an alternative to an extra.

#### Contextual Menus

- Quick access to often-used commands for an item, in the context of the task. Opened by Control-click on an element or
  selection, or a secondary mouse button configured to do the same.
- An app-wide contextual menu may be offered as a control in a toolbar or at the bottom of a list or source list (Action
  menus).
- Behaves like a pull-down menu, except moving onto a menu-bar menu doesn't open it; the user clicks to close, then
  clicks again to open the other.
- Long contextual menus scroll with the indicator. Use submenus with caution, one level only.
- No default item: opening and closing without choosing does nothing.
- Include a small subset of the most common commands for the context (Edit commands for selected text; not Save or
  Print).
- Every contextual item is also in the menu bar; a contextual menu is hidden and must never be the only way to a
  command, especially an advanced or power-user one.
- Don't show keyboard shortcuts in contextual menus; show them in the menu bar.

#### Dock Menus

- Control-clicking a running app's Dock icon shows a customizable menu; by default the same items as press-and-hold.
- Add items for: common commands when the app isn't frontmost, commands useful with no document open, status and
  informational text (a mail app: New Message, Check for New Mail).
- Every Dock-menu command is also in the app's pull-down menus. App items appear above the standard Dock items.

## What still holds

- Menus let people see every command instead of remembering it; every command lives in a menu, whatever other routes
  exist.
- Choose on release; moving off cancels; a clicked menu stays open until a choice, an outside click or another menu.
- Dim unavailable items and keep them in place; never dim a menu's title.
- Avoid long menus and designed scrolling; group related items with separators, most-used groups first, actions apart
  from attributes.
- Items are verbs in base form or attributes; no articles; the ellipsis rules hold.
- Icons in items only where they add value; only the four standard state symbols (check, dash, bullet, diamond); no
  arbitrary symbols.
- Toggles: show both states or use opposite verbs; a checkmark only for attributes.
- One submenu level, sparingly, for related attributes; never indentation.
- A standard order of menus and of items within them, with the standard shortcuts, gives users a known map.
- Context menus: short, task-specific, no default item, never the only route, no shortcuts shown.
- Not taken: the Mac menu bar as a screen-wide OS bar, the Apple, Services, Hide and Dock menus, Spotlight For Help, and
  title-style capitalization.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2009-menus-01 | Menus follow "see and point": every option is visible, nothing must be remembered | adopt | | principles, menu |
| 2009-menus-02 | Every command lives in a menu, the place users look when they know no other way | adapt | Desktop apps keep every command in the app menu or a command menu; sites in visible nav and page actions | menu, top-bar |
| 2009-menus-03 | Select data, then choose the command | adopt | | menu, interaction |
| 2009-menus-04 | Items highlight under the pointer; nothing happens until release over an item; moving off cancels | adopt | Hover fill on items; activation on `pointerup` or click | menu, interaction |
| 2009-menus-05 | A chosen item blinks briefly | adapt | The chosen item keeps its highlight for one short beat as the menu closes; nothing under reduced motion | menu, motion |
| 2009-menus-06 | A clicked menu stays open until a choice, a move to another menu title, an outside click, a system alert or an app switch | adopt | Also closes on Esc and on window blur | menu, popover-dialog |
| 2009-menus-07 | A menu or submenu title is never dimmed, even when every item is unavailable | adopt | The trigger stays enabled; items show disabled | menu |
| 2009-menus-08 | Avoid long menus; regroup or move items | adopt | | menu |
| 2009-menus-09 | A menu taller than the screen scrolls with up and down indicators and reopens unscrolled | adapt | Scrolls inside itself with a scrollbar, per menu-29; reopens at the top | menu |
| 2009-menus-10 | Never design a scrolling menu on purpose | adopt | | menu |
| 2009-menus-11 | Menu titles represent their items and are as short as possible | adopt | | menu, writing |
| 2009-menus-12 | No icons as menu titles | adapt | Text titles in a menu bar; an icon-only trigger (more, account) carries an accessible name and tooltip | menu, icons |
| 2009-menus-13 | Action items start with a verb in base form; attribute items are adjectives | adopt | | menu, writing |
| 2009-menus-14 | Unavailable items are dimmed and don't highlight | adopt | `--text-disabled`, no hover fill, still focusable for reading | menu, interaction |
| 2009-menus-15 | Title-style capitalization in menus | adapt | Sentence case, per reference/components/menu.md menu-08 | writing, menu |
| 2009-menus-16 | No articles in item names ("Add account", "Hide toolbar") | adopt | | writing, menu |
| 2009-menus-17 | Ellipsis on items that need more input | adopt | | menu, writing |
| 2009-menus-18 | Dynamic items revealed by a modifier, never the only route, one modifier only | adopt | | menu |
| 2009-menus-19 | The menu is sized to its widest item, including alternates | adopt | Within the 200-280 px width (menu-30) | menu |
| 2009-menus-20 | Icons in items only when learnable or unique and adding significant value; not on every item | adopt | 16 px icons, 8 px gap, in a column so labels align | menu, icons |
| 2009-menus-21 | Only the standard symbols: check, dash, bullet, diamond | adapt | Check and dash in the check slot; the Window-menu bullet and diamond have no use in web apps | menu |
| 2009-menus-22 | Check for a setting that applies to the whole selection, in exclusive or accumulating groups | adopt | `menuitemradio` and `menuitemcheckbox` | menu, checkbox-radio |
| 2009-menus-23 | Dash for a setting applying to part of the selection | adopt | Per menu-47 | menu, checkbox-radio |
| 2009-menus-24 | Offer a command (Plain) to clear mixed formatting | adopt | | menu |
| 2009-menus-25 | Bullet for unsaved changes, diamond for minimized, check wins over bullet | leave | outside the desktop-only scope; the OS Window menu | menu |
| 2009-menus-26 | No arbitrary symbols in menus | adopt | | menu |
| 2009-menus-27 | Only a Style menu shows items in their own style | adopt | | menu |
| 2009-menus-28 | A pair of opposite items with a check on the current one, when there is room | adopt | | menu |
| 2009-menus-29 | One item that changes name between opposite verbs, unambiguous ("Show ruler" / "Hide ruler") | adopt | | menu, writing |
| 2009-menus-30 | A checkmark only for attributes, not to show a feature is on | adopt | | menu |
| 2009-menus-31 | Group logically; most-used groups near the top, related items together (Find next below Find) | adopt | | menu |
| 2009-menus-32 | Actions and attributes never in the same group | adopt | | menu |
| 2009-menus-33 | Keep all commands for one kind of object (create, modify, delete) in one menu | adopt | | menu |
| 2009-menus-34 | A term repeated more than twice gets its own menu or submenu | adopt | Per menu-33 | menu |
| 2009-menus-35 | Balance separators: neither too many groups nor too few | adopt | 1 px divider (menu-25) | menu, divider |
| 2009-menus-36 | Submenus only for overflow or closely related commands; one level; more than five items may need its own menu | adopt | | menu |
| 2009-menus-37 | Submenus suit attributes better than actions | adopt | | menu |
| 2009-menus-38 | Use a submenu, never indented items | adopt | | menu |
| 2009-menus-39 | Submenu indicator on the item | adapt | Small right-pointing triangle, not a chevron, per menu-39 | menu, icons |
| 2009-menus-40 | One menu bar at the top of the main screen; never menu bars in windows | adapt | A desktop app has at most one menu bar, in its top bar; sites have none; panels and dialogs never carry a menu bar | top-bar, app-shell |
| 2009-menus-41 | The menu bar is always visible except in full-screen presentation | adopt | The top bar stays on screen and doesn't scroll | top-bar, app-shell |
| 2009-menus-42 | Apple menu, Spotlight and Services | leave | outside the desktop-only scope; macOS system menus | menu |
| 2009-menus-43 | Order app menus by the user's object hierarchy, general to specific, left to right | adopt | | top-bar, menu |
| 2009-menus-44 | When space runs out, drop status items first, then menus from the right | adapt | Narrower windows move right-hand menus into a "More" menu rather than hiding them | top-bar, layout |
| 2009-menus-45 | A hidden menu bar in full screen returns with a visible button, Esc or the pointer at the top | adopt | | top-bar |
| 2009-menus-46 | Menu order: app, File, Edit, Format, View, app-specific, Window, Help | adapt | Desktop apps with a menu bar keep this order without Apple and Window where the OS gives them none; Help last | top-bar, menu |
| 2009-menus-47 | Implement the required standard items (About, Settings, Quit, New, Open, Close, Save, Save As, Undo, Redo, Cut, Copy, Paste, Delete, Select All, Find ...) when the app supports their action; give shortcuts to them, others only if frequent | adapt | Only items whose action the app has; OS items (Services, Hide, Minimize, Zoom, Special Characters, Print) are left in their own rows | menu |
| 2009-menus-48 | App menu title in bold, one word, at most 16 characters, no version number | adapt | The product name in the top bar in the label style; version only in About | top-bar, writing |
| 2009-menus-49 | App menu: About, separator, Settings (Command-,), app items, then Quit last after a separator | adapt | "Settings…" (current macOS name) with Ctrl/Command-,; About and Quit only in desktop apps | menu, writing |
| 2009-menus-50 | Hide, Hide Others, Show All | leave | outside the desktop-only scope; OS window management | menu |
| 2009-menus-51 | No Help item in the app menu; it belongs in Help | adopt | | menu |
| 2009-menus-52 | On Quit with unsaved work, show the save alerts | adopt | | popover-dialog |
| 2009-menus-53 | Each File command applies to one document; document settings above print commands | adopt | | menu |
| 2009-menus-54 | Rename or remove the File menu in apps without documents | adopt | | menu |
| 2009-menus-55 | New (Command-N) opens "untitled", then "untitled 2" | adapt | New items are named "Untitled", "Untitled 2" in sentence case; Ctrl/Command-N where the browser allows | writing, menu |
| 2009-menus-56 | Open… (Command-O) shows a chooser | adopt | | menu |
| 2009-menus-57 | Open Recent lists most recent first, names only, never paths | adopt | | menu, writing |
| 2009-menus-58 | Close (Command-W) closes the window and asks to save if edited; Option gives Close All | adapt | In desktop apps; web apps never bind Ctrl/Command-W, which closes the browser tab | menu |
| 2009-menus-59 | Close File for apps with several views of one file, naming the file | adopt | | menu, writing |
| 2009-menus-60 | Save (Command-S) keeps the document open and shows it saved; dimmed when nothing to save | adapt | Where the app saves on command; with autosave, show a "Saved" status instead | menu, writing |
| 2009-menus-61 | Save As… (Command-Shift-S): the new copy stays open, the old one keeps its name | adopt | | menu |
| 2009-menus-62 | One Save As with a format choice, not several Save As Format commands | adopt | | menu, form |
| 2009-menus-63 | Export As… only for formats the app can't open; the original stays open; label "Export as" | adopt | | menu, writing |
| 2009-menus-64 | Avoid Save a Copy and Save To | adopt | | menu, writing |
| 2009-menus-65 | Save All saves every open document | adopt | | menu |
| 2009-menus-66 | Revert to Saved warns about data loss first | adopt | | menu, popover-dialog |
| 2009-menus-67 | Print… (Command-P) and Page Setup… (Command-Shift-P), settings saved with the document | leave | outside the desktop-only scope; printing is the OS and browser's dialog | menu |
| 2009-menus-68 | Save As, Print and Page Setup open sheets | adapt | They open a modal dialog attached to the current window or page, per reference/patterns/popover-dialog.md | popover-dialog |
| 2009-menus-69 | Edit commands exist wherever users edit text, even in dialogs | adopt | Native text editing; desktop apps keep an Edit menu | menu, text-field |
| 2009-menus-70 | Keep formatting when copying text to the Clipboard | adopt | Write both rich and plain text | interaction |
| 2009-menus-71 | Undo (Command-Z) for content changes, effortful operations, most menu items and most typing | adopt | | interaction, menu |
| 2009-menus-72 | Selecting, scrolling, splitting and resizing windows need not be undoable | adopt | | interaction |
| 2009-menus-73 | Name the operation in Undo and Redo ("Undo typing"); "Can't undo" dimmed when not possible | adopt | | menu, writing |
| 2009-menus-74 | Warn before an operation that harms data and can't be undone | adopt | Alert dialog | popover-dialog |
| 2009-menus-75 | Redo is Command-Shift-Z | adopt | Also Ctrl-Y on Windows and Linux | menu |
| 2009-menus-76 | Cut, Copy, Paste (Command-X, C, V); Paste leaves the Clipboard unchanged | adopt | | menu |
| 2009-menus-77 | Paste and Match Style (Command-Option-Shift-V) | adopt | Ctrl-Shift-V in browsers | menu |
| 2009-menus-78 | Delete removes without the Clipboard; call it Delete, not Clear | adopt | | menu, writing |
| 2009-menus-79 | Select All (Command-A) selects every object or all text in a field | adopt | | menu, data-table |
| 2009-menus-80 | Find… (Command-F), Find Next (Command-G), Find Previous (Command-Shift-G), Use Selection (Command-E), Jump to Selection (Command-J) | adapt | Ctrl/Command-F opens the app's own find only where it replaces browser find over the same content | menu |
| 2009-menus-81 | Spelling (Command-:) and Check Spelling (Command-;) | leave | outside the desktop-only scope; spell checking is the OS and browser's | menu |
| 2009-menus-82 | Speech and Special Characters submenus | leave | outside the desktop-only scope; OS services | menu |
| 2009-menus-83 | Format menu: Show Fonts, Show Colors, Bold, Italic, Underline, Bigger, Smaller, Copy and Paste Style, alignment, ruler, with their shortcuts | adopt | Only in rich-text editors; Command-B, I, U at least | menu |
| 2009-menus-84 | Bold, Italic and Underline toggle with a check when on | adopt | | menu |
| 2009-menus-85 | View menu holds how content is seen, not window management | adopt | | menu |
| 2009-menus-86 | Show/Hide Toolbar (Command-Option-T) above Customize Toolbar… | adapt | Only in apps with a customizable toolbar; the item reads "Hide toolbar" or "Show toolbar" | menu |
| 2009-menus-87 | Panels are shown from the Window menu, not View | adapt | Side panes open from the View menu or a top-bar control, as current apps do | menu, panel |
| 2009-menus-88 | App-specific menus between View and Window | adopt | | top-bar, menu |
| 2009-menus-89 | Window menu: Minimize, Zoom, Bring All to Front, document list | leave | outside the desktop-only scope; OS window management | menu |
| 2009-menus-90 | Help menu last; first the search field, then "AppName Help" (Command-?) | adapt | Help entry last in the top bar; it opens the help with search at the top | top-bar, menu |
| 2009-menus-91 | One custom help item; links, registration and release notes live inside the help, not as items | adopt | | menu |
| 2009-menus-92 | Don't use the Help menu as a table of contents | adopt | | menu |
| 2009-menus-93 | Menu bar extras on the right for status, never relied on | leave | outside the desktop-only scope; macOS status items | top-bar |
| 2009-menus-94 | Contextual menu holds often-used commands for the item in context | adopt | | menu |
| 2009-menus-95 | Opened by Control-click or the secondary button | adapt | Secondary click, Menu key or Shift-F10 (menu-57) | menu, accessibility |
| 2009-menus-96 | An Action menu control in a toolbar or list footer gives the same commands | adopt | A "More" button opens the same items | menu, button |
| 2009-menus-97 | Moving from a contextual menu onto a menu-bar title doesn't open that menu | adopt | | menu |
| 2009-menus-98 | Long contextual menus scroll; submenus with caution, one level | adopt | | menu |
| 2009-menus-99 | No default item in a contextual menu; closing without a choice does nothing | adopt | | menu |
| 2009-menus-100 | A small subset of the most common commands for the context (Edit for text; not Save or Print) | adopt | | menu |
| 2009-menus-101 | Every contextual command is also in a visible menu; never the only route, especially for advanced features | adopt | | menu, accessibility |
| 2009-menus-102 | Don't show keyboard shortcuts in contextual menus | adopt | Shown in the main menus only, as reference/components/menu.md also says | menu |
| 2009-menus-103 | Dock menu items and status text | leave | outside the desktop-only scope; the macOS Dock | menu |
