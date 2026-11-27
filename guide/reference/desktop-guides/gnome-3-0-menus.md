---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: GNOME Human Interface Guidelines 3.0: Menus
document: gnome-3-0
chapters:
  - Menus
source: https://aresluna.org/ui-style-guides/GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html
pages: 5
read: in full
---

# Menus (GNOME HIG 3.0)

## What it covers
Menus present the whole range of an application's commands and often a subset of its preferences. Sections in order: the chapter introduction, 4.1 The Menubar, 4.2 Types of Menu (drop-down, submenus, popup), 4.3 Designing a Menu (grouping; command, mutable command, check box and radio button items) and 4.4 Standard Menus (File, Edit, View, Insert, Format, Bookmarks, Go, Windows, Help) with tables of labels, shortcuts and behaviour.

## Principles
- Put common menu items where they appear in other applications; it makes them easier to learn.
- Standard menus and items must have the same labels, order and behaviour in every application.
- Keep menu structure static: make unavailable items insensitive instead of removing them.
- Keep menus shallow and chunked: one submenu level, groups of 2-5.

## Rules and values
### Menus (chapter introduction)
- In most applications only primary windows have a menubar. Utility windows and dialogs should be simple enough that buttons in the window provide their functions.
- A very complex utility window or dialog may have a menubar if: the menus follow the standard layout (Section 4.4), and the window has no dialog button area or any button that dismisses it (OK, Close, Cancel); put those commands on the File menu or equivalent.
- Label menu items with verbs for commands and adjectives for settings, following Section 8.3.2 Capitalization.
- Make a menu item insensitive when its command is unavailable (Edit > Copy is inactive with nothing selected).
- Provide an access key for every menu item. The same access key may repeat on different menus but avoid duplicates on one menu. Once a menu is open, access keys work by typing the letter alone, without Alt.
- Avoid more than one level of submenus; deep hierarchies are hard to memorise and navigate.
- No menus with fewer than three items (except the standard Help menu, two items by default). Move the items of a submenu with fewer than three into the parent menu; for a top-level menu with fewer than three, find another menu for them or add suitable items from other menus.

### The Menubar
- Figure 4-1: A typical menubar. It shows drop-down menus; only the menu titles show until the user clicks one.
- The menubar is normally always visible and always keyboard accessible, so make all of the application's commands available on it.
- Full screen mode: hide the menubar by default but keep its menus and items reachable from the keyboard. Esc leaves full screen mode. Put a Leave Fullscreen button in the upper right corner; it disappears after the mouse is unused for 5 seconds and reappears when the mouse moves. Alternatively, where the mouse is used often in full screen, all but a two pixel row of the button may slide off the top of the screen and slide back when the mouse moves near it.
- Give each primary application window a menubar with at least a File and a Help menu.
- Order menu titles in the standard order (Section 4.4).
- Do not disable menu titles; let the user explore the menu even when it has no available items.
- Menu titles on the bar are single words with the first letter capitalised. No spaces (they look like two titles), no compound words (WindowOptions) and no hyphens (Window-Options) to get around this.
- Do not provide a way to hide the menubar; it can be activated by accident and some users cannot work out how to get it back.

### Types of Menu
#### 4.2.1. Drop-down Menus
- Figure 4-2: A typical drop-down menu. It opens when the user clicks its title in the menubar, or focuses the title and presses Return.
- Only put items on a menu that relate to its title.
- Use the standard order (Section 4.4). For application-specific items without a standard order, use numerical or other logical order (50%, 100%, 200%), task order (Compile then Debug) or expected frequency of use.
- Limit top-level menus to a maximum of about 15 items; beyond that move a functionally related subset to a submenu or new top-level menu.
- Do not add or remove individual items while the application runs; make them insensitive. Whole menus may be added or removed at runtime (component-based applications).
- Update at once menu items that the user edits directly or indirectly, such as Open Recent and Bookmarks.

#### 4.2.2. Submenus
- Figure 4-3: A drop-down menu with a submenu. A submenu opens when the user clicks its title, shown with a small arrow beside the label. Submenus save space on long menus by grouping related commands.
- Use submenus sparingly: they are hard to navigate and make items harder to find and reach.
- No submenus with fewer than three items, unless the items are added dynamically (File > New Tab in gnome-terminal).
- Do not nest submenus; more than two levels of hierarchy are hard to memorise and navigate.

#### 4.2.3. Popup Menus
- Figure 4-4: A popup menu for a mail folder. Popup (context, shortcut) menus give shortcuts to items that apply only to the selected object. They open on right-click on an object, or when the object is selected and Shift+F10 is pressed.
- Popup menus are used mainly by intermediate and advanced users; even long-time users may not know of them.
- Provide a popup menu for every object, selectable part and text input target such as entry fields.
- Provide an access key for each item; to save space and aid reading, do not show keyboard shortcuts in popup menus.
- Do not provide functions only reachable from popup menus unless target users will know to use them.
- Order popup items: the object's double-click action (if any); other commands and settings by expected frequency of use; transfer commands (Cut, Copy, Paste); Input Methods where applicable (GTK+ support for alternatives to the keyboard such as Japanese, Chinese and some assistive technologies).
- Keep popup menus simple: no more than about ten items, and avoid submenus.

### Designing a Menu
#### 4.3.1. Grouping Menu Items
- Figure 4-5: Items grouped on a menu with separators (five functionally related groups).
- Separators are horizontal dividing lines between groups of related items on drop-down, sub and popup menus; they chunk the information so it is easier to scan and memorise.
- Best group size: about 2-5 items. Single-item groups go at the top or bottom of a menu; otherwise group them with other single items of the same type on that menu.
- Order items within a group logically, numerically, in task order or by expected frequency of use.
- Put one type of item in each group (command, mutable, check box or radio button). Do not mix commands (View > Reload) and settings (View > Toolbar) in one group.

#### 4.3.2. Types of menu item
##### 4.3.2.1. Command Items
- Figure 4-6: A group of command items. Command items start a command or action (Save, Print, Quit); they act on the active document or on the application.
- Provide a keyboard shortcut for standard or frequently used commands (Section 10.2.3).
- Do not remove unavailable command items; make them insensitive, so users can infer what the application offers and the static menu is easier to memorise.
- Add a trailing ellipsis ("...") only if the command needs further input before it runs. No ellipsis for items that only show a confirmation dialog (Delete) or need no further input (Properties, Preferences, About).

##### 4.3.2.2. Mutable Command Items
- A mutable command item changes its label when chosen (View > Reload becomes Stop). They can be problematic because the user never sees the item change, so a new function is not obvious.
- If mutable items are commands and there is room, offer two adjacent items and make them sensitive or insensitive as needed; this also makes distinct shortcuts clear (Ctrl+R for Reload, Esc for Stop).
- Do not use mutable items to toggle a two-state setting (Show Toolbar and Hide Toolbar); use one check box item.

##### 4.3.2.3. Checkbox Items
- Figure 4-7: A group of check box items. A check box item shows the state of a two-state setting and toggles it when chosen.
- Use one only when the label makes the set and unset states obvious (logical or natural opposites such as "on" and "off"); otherwise use two radio button items.
- Never change a check box item's label when the user selects it.

##### 4.3.2.4. Radio Button Items
- Figure 4-8: A group of radio button items. Radio items show which of two or more mutually exclusive settings is selected and let the user pick another.
- For two mutually exclusive settings that are not clear opposites, use two radio items rather than one check box item (View as Icons and View as List).
- Never change a radio item's label when it is selected or deselected.

### Standard Menus
- Common functions (Cut, Copy, Paste, Quit) and their menus must have the same labels and order in every application, and behave the same way. Use the ones you need, but keep the order of menu titles and items.
- Place application-specific menus after the Format menu and before the Go menu.
- Place application-specific items towards the middle of a standard menu unless they fit one of its standard groups.
- Figure 4-9: A menubar showing all standard menu titles in order: File, Edit, View, Insert, Format, (application-specific), Bookmarks, Go, Windows, Help (the order of titles in the section: File, Edit, View, Insert, Format, Bookmarks, Go, Windows, Help).

#### 4.4.1. File
- Contains commands that operate on the current document. It is leftmost because of its importance, frequency and relevance. It is also the standard place for Quit.
- Order items by locality, closest first: save or load from file, then printing, then sending to a remote user. Keep that order when adding items.
- If the application does not work on documents, name the menu for the type of object it shows (Game for many games); still put Quit last. Figure 4-10: A generic File menu.

##### 4.4.1.1. Creation and Opening Operations
Table 4-1:

| Label | Shortcut | Description |
|---|---|---|
| New | Ctrl+N | Creates a new document in a new primary window titled Document name with a blank document (not necessarily empty, for example from a template). How it shows (tab or window) is up to the window manager. If several document types exist, make New a submenu with items "New document type", the most common first with Ctrl+N. |
| Open... | Ctrl+O | Opens an existing document in a new window using the standard Open File dialog. If the file is already open, raise that window. |

##### 4.4.1.2. Saved State Operations
Table 4-2:

| Label | Shortcut | Description |
|---|---|---|
| Save | Ctrl+S | Saves with the current file name. If it has one, save at once without interaction. Ask about extra save options (DOS or UNIX line endings) the first time, then reuse them until the user changes them. If there is no file name or the document is read-only, behave as Save As. |
| Save As... | Shift+Ctrl+S | Saves with a new file name via the standard Save As dialog. |
| Save a Copy... | None | Prompts for a file name and saves a copy. Do not change the view or file name of the original; later changes still go to the original until the user chooses Save As. The dialog may offer ways to save (native format or PNG). |
| Revert | None | Reverts to the last saved state. Warn that all changes will be lost and offer Cancel before reloading. |
| Save Version... | None | An alternative to Save a Copy. Use only together with Restore Version. |
| Restore Version... | None | Prompts for a version to restore. Warn that all changes will be lost and offer Cancel. Use only with Save Version. |
| Versions... | None | An alternative to Save Version and Restore Version; use when more utilities such as a diff exist. |

##### 4.4.1.3. Export Operations
Table 4-3:

| Label | Shortcut | Description |
|---|---|---|
| Page Setup | None | Print-related settings: portrait or landscape, margins and so on, in a dialog. |
| Print Preview | Shift+Ctrl+P | Opens a new window with an accurate representation of the printed document; use the standard libgnomeprintui Print Preview window if possible. |
| Print... | Ctrl+P | Prints the current document. A dialog sets page range, printer and so on; it must have a button labelled Print that starts printing and closes the dialog. Use the standard libgnomeprintui Print dialog if possible. |
| Send To... | Ctrl+M | Attach or send the document as an email or attachment, depending on format. More than one Send item is allowed; with more than two such items, put them in a Send submenu (two items, Send by Email and Send by Fax, stay on the top-level menu; a third such as Send by FTP moves all into a Send submenu). |

##### 4.4.1.4. File Properties
Table 4-4:

| Label | Shortcut | Description |
|---|---|---|
| Properties | Alt+Return | Opens the document's Properties window (editable info such as author; read-only info such as word count; or both). Do not provide the Alt+Return shortcut where Return is most often used to insert a new line. |

##### 4.4.1.5. Closing Operations
Table 4-5:

| Label | Shortcut | Description |
|---|---|---|
| Close | Ctrl+W | Closes the current document. With unsaved changes show a confirmation alert offering save, discard or cancel. When it is the last open document: SDI closes the application; CSDI leaves only the control window; MDI closes the document and creates a new blank one. |
| Quit | Ctrl+Q | Closes the application. For each document with unsaved changes show a confirmation alert (save, discard, cancel). With no unsaved changes close at once with no further messages. Non-document applications (a game, a calculator) save their state and exit at once; the state is restored next start. |

#### 4.4.2. Edit
- Contains items for editing the document (clipboard, search and replace, inserting special objects) and the user's preferences. Preferences are edited here, not on a Settings menu, because most preferences windows are opened by one menu item (single-item menus are poor usability), and most applications already have an Edit menu. Figure 4-11: A generic Edit menu.

##### 4.4.2.1. Modification History
- Document applications should keep a history of modifications and the document state between actions; Undo and Redo move back and forward through it.

Table 4-6:

| Label | Shortcut | Description |
|---|---|---|
| Undo action | Ctrl+Z | Undoes the previous action in the history. If all changes since the last save are undone, treat the document as unmodified. Provide separate Undo and Redo items even if only one level of undo is supported. |
| Redo action | Shift+Ctrl+Z | Performs the next action in the history after the user has stepped back with Undo. Provide separate Undo and Redo items even with one level of undo. |

##### 4.4.2.2. Manipulating Selected Data
Table 4-7:

| Label | Shortcut | Description |
|---|---|---|
| Cut | Ctrl+X | Removes the selection to the clipboard; remove it visually in the same way as Delete. |
| Copy | Ctrl+C | Copies the selection to the clipboard. |
| Paste | Ctrl+V | Inserts the clipboard contents. With no selection use the caret as insertion point; with a selection replace it. |
| Paste Special... | Shift+Ctrl+V | Inserts a non-default representation of the clipboard contents; a dialog lists the available formats (a PNG from the file manager can be embedded or linked). |
| Duplicate | Ctrl+U | Duplicates the selected object. Do not ask for a name; give a default (Copy of ShoppingList.abw) to change later. Place the copy as near the original as possible without overlap, even if it breaks the sort order, so the user sees it. |
| Delete | Delete | Removes the selection without placing it on the clipboard. |
| Select All | Ctrl+A | Selects all content in the current document. |
| Deselect All | Shift+Ctrl+A | Deselects all. Provide only where no other way to deselect is possible or evident (complex graphics applications). Do not provide in text entry fields, because Shift+Ctrl+hex digit enters Unicode characters. |

##### 4.4.2.3. Searching and Replacing
Table 4-8:

| Label | Shortcut | Description |
|---|---|---|
| Find... | Ctrl+F | Opens a window or dialog to search the current document; highlight each match in place. If it can search elsewhere (other open documents, documents on disk, a remote location) call it Search, not Find. |
| Find Next | Ctrl+G | Selects the next instance of the last Find term. |
| Find Previous | Shift+Ctrl+G | Selects the previous instance of the last Find term. |
| Replace... | Ctrl+H | Opens a window or dialog to search and replace each occurrence. |

##### 4.4.2.4. Inserting Special Objects
- Where applicable, provide items on Edit that insert special objects (images, links, GUI controls, current date and time).
- Up to three types: individual items on Edit (Insert Image, Insert External Link). Three to six types: an Edit > Insert submenu. More than six: a separate Insert menu on the menubar.

##### 4.4.2.5. User Preferences
Table 4-9:

| Label | Shortcut | Description |
|---|---|---|
| Preferences | None | Opens a preferences window for the whole application; changes apply to all running and later instances. |

#### 4.4.3. View
- Contains only items that affect the user's view of the current document, nothing that changes its content (exception: View > Reload may change the contents, for example a web page updated on the server). Figure 4-12: A generic View menu.

##### 4.4.3.1. Toolbar and Statusbar
Table 4-10:

| Label | Shortcut | Description |
|---|---|---|
| Toolbar | None | Shows or hides the toolbar; a check box item. Include it in every application with a single toolbar. See Section 5.2 for several toolbars. |

##### 4.4.3.2. Content Presentation
Table 4-11:

| Label | Shortcut | Description |
|---|---|---|
| Icons | None | Contents as rows and columns of large icons, name underneath; radio item. |
| List | None | Contents as a list of small icons, possibly in several columns, name at the right; radio item. |
| Details | None | Contents as one column of small icons with name at the right; extra columns give details (size, modification date); radio item. If only one of List and Details is needed, use the List item for it. |
| Sort By... | None | Sorts a container's contents by user-chosen criteria; a dialog offers predefined keys (Name, Size, Modification Date) or the user's own. |
| Filter... | None | Hides objects not of interest; a dialog offers types to show or the user's own criteria (a regular expression on a property). |
| Zoom In | Ctrl++ | Zooms in; the centre of the new view equals the centre of the old. |
| Zoom Out | Ctrl+- | Zooms out; same centre rule. |
| Normal Size | Ctrl+0 | Resets zoom to the default, normally 100%; same centre rule. |
| Best Fit | None | Makes the document fill the window: the highest zoom at which the whole document or current page is visible without scrolling. |
| Refresh | Ctrl+R | Redraws the view from local storage (a browser redraws from its cache). |
| Reload | Ctrl+R | Redraws after checking the data source for changes. If both Reload and Refresh are needed, use Shift+Ctrl+R for Reload. |

#### 4.4.4. Insert
- Lists the special objects that can be inserted at the caret (images, links, page breaks, GUI objects). Provide it only with more than about six types; otherwise put items on Edit. Figure 4-13: A generic Insert menu.

Table 4-12:

| Label | Shortcut | Description |
|---|---|---|
| Page Break | None | Inserts a page break at the caret; show it visually (a dotted line across the page) unless the user asked not to. |
| Date and Time... | None | Inserts current date and/or time; a dialog offers formats and, if applicable, plain text (fixed) or a field updated on open, refresh or print. |
| Symbol... | None | Inserts a special symbol; a dialog shows all symbols as a table. The user must be able to add several symbols without closing and reopening the dialog. |
| Sheet... | None | Adds a sheet to the workbook; no name prompt, use a default (Sheet-2) to change later. |
| Rows... | None | Adds rows to a table with rows or cells selected; a dialog asks above or below and other needed data. Copy the row format from the last or first row of the selection respectively unless told otherwise. |
| Columns... | None | Adds columns; a dialog asks left or right. Copy column format from the right-most or left-most column of the selection respectively unless told otherwise. |
| Image... | None | Inserts an image from a file via a standard Open File dialog filtered on acceptable types. |
| Graph... | None | Inserts a graph; a dialog or assistant builds or opens a graph, using the selection to pick values, axis labels and data labels. |
| From FIle... | None | Inserts an object from any acceptable file type (text, formatted text, image) via a filtered Open File dialog. |
| External Link... | None | Inserts a link to an object in another file or remote system (not embedded). A dialog takes a file name or URL. Show the link as informatively as possible (an image link as a thumbnail) unless the user says otherwise. |

#### 4.4.5. Format
- Commands that change the document's visual appearance (font, colour, line spacing of a text selection). Unlike View, Format changes persist and are saved in the document (HTML or RTF tags). Items are application-specific. Figure 4-14: A generic Format menu.

Table 4-13:

| Label | Shortcut | Description |
|---|---|---|
| Style... | None | Sets style attributes of selected text or objects individually or by named style; a dialog sets bold, italic, size, spacing and creates named styles where applicable. |
| Font... | None | Sets font properties (font, size, style, colour and so on) in a dialog. |
| Paragraph... | None | Sets paragraph properties (style, line spacing, tabulation) in a dialog. |
| Bold | Ctrl+B | Toggles boldness of the selection. If part is bold and part is not, make all of it bold. |
| Italic | Ctrl+I | Toggles italic; mixed selection becomes italic. |
| Underline | Ctrl+U | Toggles underline; mixed selection becomes underlined. |
| Cells... | None | Sets properties of selected table cells (alignment, borders, shading, text style, number format). |
| List... | None | Sets properties of the selected list, or turns selected paragraphs into a list (number or bullet style, spacing, tabulation). |
| Layer... | None | Sets properties of all or selected layers (name, size, visibility, opacity, z-ordering). |
| Page... | None | Sets properties of all or selected pages (paper size, orientation, columns, margins). |

#### 4.4.6. Bookmarks
- Provide a Bookmarks menu in any application where the user browses files and folders, help documents, web pages or another large information space.
- Show an icon for each bookmark entry showing its type, even if the user has turned off menu icons globally. Figure 4-15: A generic Bookmarks menu.

Table 4-14:

| Label | Shortcut | Description |
|---|---|---|
| Add Bookmark | Ctrl+D | Adds a bookmark for the current document to the default list. No dialog for title or location; use defaults (the document title or file name) editable later in Edit Bookmarks. |
| Edit Bookmarks | Ctrl+B | Opens a window to arrange bookmarks into a hierarchy; move, copy and delete them; change their properties. |
| Bookmark List | None | The user's current bookmarks. |

#### 4.4.7. Go
- Commands for quick navigation around a document, a collection of documents or an information space (a directory structure, the web). Contents vary; browser and document variants are shown, and an application may combine both.
- Figure 4-16: A generic Go menu for a browser application.

Table 4-15 (browser):

| Label | Shortcut | Description |
|---|---|---|
| Back | Alt+Left | Previous document in the history. |
| Forward | Alt+Right | Next document in the history. |
| Up | Alt+Up | Parent document or folder; for a document browser such as a help viewer, the enclosing sub-section, section, chapter or contents page. |
| Home | Alt+Home | A starting page set by user or application. |
| Location... | Ctrl+L | Goes to a user-specified URI; a dialog to type or choose one (a file selection dialog for file:// URIs). |

- Figure 4-17: A generic Go menu for document-based applications.

Table 4-16 (document):

| Label | Shortcut | Description |
|---|---|---|
| Previous Page | PageUp | Previous page. |
| Next Page | PageDown | Next page. |
| Go to Page... | None | Goes to a page number typed in a dialog. Text applications may add Go to Line.... |
| First Page | Ctrl+Home | First page. |
| Last Page | Ctrl+End | Last page. |

#### 4.4.8. Windows
- Commands that apply to all of the application's open windows. Use a Windows menu only in MDI applications (MDI is discouraged for its inherent usability problems). It may be labelled Documents, Buffers or similar.
- The last items are a numbered list of the primary windows (for example 1shoppinglist.abw); choosing one raises that window. Figure 4-18: A generic Windows menu.

Table 4-17:

| Label | Shortcut | Description |
|---|---|---|
| Save All | None | Saves all open documents; for documents without a file name, prompt in turn with the standard Save dialog. |
| Close All | None | Closes all open documents; for unsaved changes post a confirmation alert for each in turn. |
| 1. first open window title, 2. second open window title, etc. | None | Raises the window to the top of the stack. |

#### 4.4.9. Help
- Access to all online documentation: the user guide and the About window with a short description of the application. Figure 4-19: A generic Help menu.

Table 4-18:

| Label | Shortcut | Description |
|---|---|---|
| Contents | F1 | Opens the default help browser at the application's contents page. |
| About | None | Opens the standard GNOME About dialog: name and version, short description of functionality, author contact details, copyright message and a pointer to the licence. |

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| g30-04-01 | Put common menu items in the same places as in other applications. | adopt | | menu, interaction |
| g30-04-02 | Only primary windows have a menubar; utility windows and dialogs use in-window controls. | adopt | | menu, popover-dialog, top-bar |
| g30-04-03 | A complex utility window may have a menubar only if it uses the standard layout and has no dismissing buttons. | adopt | | menu, popover-dialog |
| g30-04-04 | Label items with verbs for commands and adjectives for settings. | adopt | | menu, writing |
| g30-04-05 | Make an item insensitive when its command is unavailable. | adopt | Disabled item stays in place; tooltip may say why. | menu, interaction |
| g30-04-06 | Provide an access key for every menu item; avoid duplicates on one menu; letter alone works once the menu is open. | adapt | Underlined access letters in the open menu, typed without a modifier; no duplicates per menu. | menu, interaction, accessibility |
| g30-04-07 | Avoid more than one level of submenus. | adopt | | menu |
| g30-04-08 | No menus with fewer than three items (Help excepted); fold small submenus into the parent. | adopt | | menu |
| g30-04-09 | The menubar is always visible and keyboard accessible, and holds all commands. | adopt | | menu, top-bar, interaction |
| g30-04-10 | In full screen hide the menubar but keep menus keyboard accessible; Esc leaves full screen. | adapt | Reading and viewer pages may hide the top bar; Escape restores it (Apple: pointer to the top edge or a keypress). | reading-page, top-bar, interaction |
| g30-04-11 | Leave Fullscreen button in the upper right corner; it disappears after 5 seconds without mouse movement and returns on movement (or slides off leaving two pixels). | adapt | Apple says otherwise: reference/apple-foundations/going-full-screen.md: restore hidden controls by moving the pointer to the top of the screen. Use a hover zone at the top edge; no timed button. | reading-page, top-bar |
| g30-04-12 | Each primary window's menubar has at least File and Help. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: the menu bar starts with the app menu (About, Preferences, Quit), then File, Edit, View, Window, Help. Use the Apple structure. | menu, top-bar |
| g30-04-13 | Order menu titles in the standard order. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: app menu, File, Edit, Format, View, then app-specific menus between View and Window, then Window, Help. | menu, top-bar |
| g30-04-14 | Never disable a menu title. | adopt | Apple 2009 menus say the same. | menu |
| g30-04-15 | Menu titles are single words with a capital first letter; no spaces, compound words or hyphens. | adopt | | menu, writing |
| g30-04-16 | Do not provide a way to hide the menubar. | adapt | Apple says otherwise: reference/apple-foundations/going-full-screen.md: hiding bars in full screen is allowed with an easy way back. No separate hide switch other than full screen. | menu, top-bar |
| g30-04-17 | A drop-down menu opens on click on its title, or Return on the focused title. | adopt | | menu, interaction |
| g30-04-18 | Only put items on a menu that relate to its title. | adopt | | menu |
| g30-04-19 | Without a standard order, arrange items numerically, logically, by task order or by frequency of use. | adopt | | menu |
| g30-04-20 | Limit a top-level menu to about 15 items. | adopt | | menu |
| g30-04-21 | Do not add or remove items while running; whole menus may be added or removed. | adopt | | menu |
| g30-04-22 | Update edited items (Open Recent, Bookmarks) at once. | adopt | | menu, interaction |
| g30-04-23 | A submenu opens when its title is clicked and is marked by a small arrow beside the label. | adapt | A submenu item shows Apple's submenu indicator at its trailing edge (reference/apple-desktop/2009-menus.md lists it among menu elements) and opens on hover or click; this is a menu mark, not an expand control. | menu |
| g30-04-24 | Use submenus sparingly. | adopt | | menu |
| g30-04-25 | No submenus with fewer than three items, unless dynamic. | adopt | | menu |
| g30-04-26 | Do not nest submenus. | adopt | | menu |
| g30-04-27 | Popup (context) menu opens on right-click, or Shift+F10 on a selected object. | adopt | | menu, interaction |
| g30-04-28 | Popup menus are used mainly by experienced users; do not put functions only there unless users will know. | adopt | Every popup command also exists in a menu or visible control. | menu, interaction |
| g30-04-29 | Provide a popup menu for every object, selectable part and text input. | adopt | | menu, text-field |
| g30-04-30 | Popup items have access keys but show no shortcuts. | adapt | Apple says otherwise: reference/apple-desktop/2009-menus.md: shortcuts shown in menus. Show shortcuts in popup menus too. | menu |
| g30-04-31 | Popup order: double-click action; other commands by frequency; transfer commands (Cut, Copy, Paste); input methods. | adopt | | menu |
| g30-04-32 | Popup menus have no more than about ten items and avoid submenus. | adopt | | menu |
| g30-04-33 | Group items with separators; groups of about 2-5 items; single-item groups at the top or bottom. | adopt | | menu, divider |
| g30-04-34 | Order items within a group logically, numerically, by task or by frequency. | adopt | | menu |
| g30-04-35 | One item type per group (command, mutable, check, radio); do not mix commands and settings. | adopt | | menu |
| g30-04-36 | Give standard and frequent commands a keyboard shortcut. | adopt | | menu, interaction |
| g30-04-37 | Do not remove unavailable command items; keep the menu structure static. | adopt | | menu |
| g30-04-38 | Trailing ellipsis only when the command needs more input; none for confirmation-only, Properties, Preferences or About. | adopt | Apple 2009 menus use the same ellipsis rule. | menu, writing |
| g30-04-39 | Mutable items (Reload becomes Stop) are problematic; prefer two adjacent items made sensitive or insensitive. | adopt | | menu |
| g30-04-40 | Do not use mutable items for two-state settings; use one check box item. | adopt | | menu, checkbox-radio |
| g30-04-41 | Check box item only when the two states are obvious opposites; otherwise two radio items. | adopt | | menu, checkbox-radio |
| g30-04-42 | Never change a check box or radio item's label on selection. | adopt | | menu, checkbox-radio |
| g30-04-43 | Radio items show which of two or more mutually exclusive settings is chosen. | adopt | A check mark beside the chosen item (colour plus the mark, not colour alone). | menu, checkbox-radio |
| g30-04-44 | Standard menus use the same labels, order and behaviour in every application. | adopt | | menu |
| g30-04-45 | Application-specific menus go after Format and before Go; application-specific items go toward the middle of a standard menu. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: app-specific menus sit between View and Window; app-specific items follow Preferences in the app menu. | menu |
| g30-04-46 | File menu: commands on the current document; leftmost; order by locality (save and load, print, send); Quit last. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: Quit lives in the app menu, not File. Rest adopted. | menu |
| g30-04-47 | A non-document application names its first menu for its object (Game). | adopt | | menu, writing |
| g30-04-48 | New: Ctrl+N; opens a new primary window with a blank (or template) document; submenu of types with the most common first and Ctrl+N. | adapt | Command-N on macOS style; New submenu of types, most common first. | menu |
| g30-04-49 | Open...: Ctrl+O; standard Open File dialog; raise the window if already open. | adapt | Command-O; raise the existing document if open. | menu |
| g30-04-50 | Save: Ctrl+S; save at once if a file name exists; ask for save options once and reuse them; behave as Save As with no file name or when read-only. | adapt | Command-S; Apple says otherwise: reference/apple-foundations/file-management.md: autosave; keep the item for explicit save. | menu |
| g30-04-51 | Save As...: Shift+Ctrl+S. | adapt | Command-Shift-S. | menu |
| g30-04-52 | Save a Copy...: no shortcut; original untouched afterwards. | adopt | | menu |
| g30-04-53 | Revert: warn that changes are lost and offer Cancel. | adopt | | menu, popover-dialog |
| g30-04-54 | Save Version..., Restore Version... and Versions... as alternatives; use together as described. | adopt | | menu |
| g30-04-55 | Page Setup (no shortcut); Print Preview (Shift+Ctrl+P); Print... (Ctrl+P, with a Print button that starts printing and closes the dialog). | adapt | Page Setup and Print... with Command-Shift-P and Command-P; use the platform print dialog. | menu |
| g30-04-56 | Send To... (Ctrl+M); more than two send items go in a Send submenu. | adopt | | menu |
| g30-04-57 | Properties (Alt+Return); not where Return inserts a new line. | adapt | Command-I as the Get Info key on Apple; avoid Alt+Return in editors. | menu |
| g30-04-58 | Close (Ctrl+W): confirmation alert for unsaved changes; last-document behaviour per SDI, CSDI or MDI. | adapt | Command-W; closing the last document leaves the app open (SDI close is not adopted: Apple apps stay open). | menu, popover-dialog |
| g30-04-59 | Quit (Ctrl+Q): confirm each unsaved document; quit at once without unsaved changes; non-document applications save state and exit. | adapt | Command-Q in the app menu. | menu |
| g30-04-60 | Edit holds clipboard, search and replace, special objects and preferences. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: Preferences is in the app menu with Command-comma, not Edit. | menu |
| g30-04-61 | Keep an undo history; Undo (Ctrl+Z) and Redo (Shift+Ctrl+Z); separate items even with one undo level; undoing all changes marks the document unmodified. | adapt | Command-Z and Command-Shift-Z; same rules. | menu, interaction |
| g30-04-62 | Cut (Ctrl+X), Copy (Ctrl+C), Paste (Ctrl+V; replace the selection or insert at the caret). | adapt | Command-X, C, V. | menu |
| g30-04-63 | Paste Special... (Shift+Ctrl+V). | adapt | Command-Shift-V or Option-Command-V per Apple; a dialog listing formats. | menu |
| g30-04-64 | Duplicate (Ctrl+U): no name prompt; default "Copy of ..."; place beside the original. | adapt | Command-D. | menu |
| g30-04-65 | Delete (Delete key); Select All (Ctrl+A); Deselect All (Shift+Ctrl+A) only when needed and never in text fields. | adapt | Command-A and Command-Shift-A. | menu, text-field |
| g30-04-66 | Find... (Ctrl+F, highlight matches in place; Search when it looks beyond the document); Find Next (Ctrl+G); Find Previous (Shift+Ctrl+G); Replace... (Ctrl+H). | adapt | Command-F, G, Shift-G; Replace with Option-Command-F. | menu, text-field |
| g30-04-67 | Insert items: up to three on Edit; three to six in an Edit > Insert submenu; more than six in an Insert menu. | adopt | | menu |
| g30-04-68 | Preferences item with no shortcut; changes apply to all instances. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: "Preferences..." with Command-comma in the app menu, separated from About. | menu |
| g30-04-69 | View holds only items that change the view, not the content (Reload excepted). | adopt | | menu |
| g30-04-70 | A single Toolbar check box item on View. | adopt | Check mark in the menu; not a mutable Show/Hide label. | menu, top-bar |
| g30-04-71 | Content presentation items Icons, List, Details as radio items; use List if only one of List and Details is needed. | adopt | | menu, data-table |
| g30-04-72 | Sort By... and Filter... open dialogs of predefined keys or criteria. | adapt | Sort and filter controls on the table header or a popover. | menu, data-table, popover-dialog |
| g30-04-73 | Zoom In (Ctrl++), Zoom Out (Ctrl+-), Normal Size (Ctrl+0); zoom about the centre of the view. | adapt | Command-plus, Command-minus, Command-0. | menu, interaction |
| g30-04-74 | Best Fit shows the whole document or page without scrolling. | adopt | | menu |
| g30-04-75 | Refresh and Reload (Ctrl+R); Shift+Ctrl+R for Reload if both exist. | adapt | Command-R. | menu |
| g30-04-76 | Insert menu only with more than about six object types; items and behaviours in Table 4-12 (Page Break, Date and Time, Symbol, Sheet, Rows, Columns, Image, Graph, From File, External Link). | adopt | Symbol dialog stays open for multiple insertions; links shown informatively. | menu |
| g30-04-77 | Format menu: persistent appearance changes saved in the document; Style, Font, Paragraph, Bold (Ctrl+B), Italic (Ctrl+I), Underline (Ctrl+U), Cells, List, Layer, Page. | adapt | Command-B, I, U; mixed selection becomes bold, italic or underlined. | menu |
| g30-04-78 | Bookmarks menu for any application browsing a large information space; show a type icon for each bookmark even with menu icons off. | adopt | | menu, icons |
| g30-04-79 | Add Bookmark (Ctrl+D) with no dialog, using defaults; Edit Bookmarks (Ctrl+B); the bookmark list. | adapt | Command-D and Option-Command-B. | menu |
| g30-04-80 | Go menu for browsers: Back (Alt+Left), Forward (Alt+Right), Up (Alt+Up), Home (Alt+Home), Location... (Ctrl+L). | adapt | Command-[ and Command-] for Back and Forward; Command-L for Location. | menu, nav-bar |
| g30-04-81 | Go menu for documents: Previous Page (PageUp), Next Page (PageDown), Go to Page..., First Page (Ctrl+Home), Last Page (Ctrl+End). | adapt | Same items with Command-Up and Command-Down for first and last page. | menu, reading-page |
| g30-04-82 | Windows menu only in MDI applications; Save All, Close All and a numbered list of windows. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: a Window menu manages windows (Minimize, Zoom, Enter Full Screen) and lists open windows, most recent first; it is not limited to MDI. | menu, tabs |
| g30-04-83 | Help menu: Contents (F1) and About; the standard About dialog holds name, version, short description, author contact, copyright and licence pointer. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: About is in the app menu and Help has a search field. Same About content. | menu, popover-dialog |
