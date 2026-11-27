---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "OS X Human Interface Guidelines (2014): Windows"
document: "OS X Human Interface Guidelines (2014)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/OS%20X%20Human%20Interface%20Guidelines%20%282014%29.pdf
pdf_pages: "113-144"
printed_pages: "113-144"
chapters: [About Windows, Opening Windows, Naming Windows, Scrolling Windows, Searching In a Window, Full-Screen Windows, Toolbars, Source Lists (Sidebars)]
read: in full
guide_pages: [app-shell, panel, popover-dialog, principles, surface, top-bar, data-table, page-header, accessibility, interaction, tabs, writing, layout, spacing, form, nav-bar, shape, tool-page, button, icons, tooltip, menu]
---

# OS X Human Interface Guidelines (2014): Windows

## Chapter structure

Part IV "Windows" opens with a contents page (PDF 113) listing eleven chapters; this note covers the first eight
(Panels, Dialogs and Alerts are in 2014-panels-dialogs-alerts.md). "About Windows" introduces the five kinds of window
with one captioned screenshot each, then the sections Window Anatomy, Window Layering and Main, Key, and Inactive
Windows. The other chapters are prose rules with bold lead sentences, each followed by a reason and an Apple app
example (Mail, Safari, Finder, Keynote, Calendar, Preview, Photo Booth, iTunes). Figures are Yosemite screenshots;
one figure in Toolbars shows three ways to arrange toolbar items. "Important" boxes and API notes carry values and
class names. Printed page numbers equal PDF page numbers.

## Rules

### About Windows

#### (introduction)

- A window is a frame for viewing and interacting with content. Five kinds: a document window (file-based user data);
  an app window (the main window of a non-document app); a panel (floats above windows with tools or controls while
  documents are open; can be translucent); a dialog (appears in response to a user action, needs a response before
  closing); an alert (a dialog for a serious problem such as an error, also needs a response).
- The overall look of a window is subtle and understated; the toolbar and sidebar can be translucent. The muted
  window helps users focus on content.
- A popover is not a window, though users may think of one as such, especially when detached.

#### Window Anatomy

- A window has window-frame areas (title bar and toolbar, usually combined; rarely a bottom bar) and a body, which can
  run from under the title bar and toolbar to the bottom edge.
- The body is the main content area (Mail: mailbox list, message list, selected message).
- OS X appearances (vibrant light in the sidebar) and blending modes: the sidebar blends "behind window", the toolbar
  "in window". API detail (NSAppearanceNameVibrantLight, NSVisualEffectBlendingMode) is given.
- Toolbar controls come in styles designed for translucent or opaque toolbars; system colours are designed for the
  system appearances.
- Every document window, app window and panel has at least a title bar (or combined title bar and toolbar) so it can
  be moved, and a close button so it can be dismissed consistently.
- A document window may also have: transient scroll bars; minimize and full-screen buttons (full-screen becomes zoom
  when unsupported or with Option); a proxy icon and Versions menu once named and saved; the document title as window
  title; transient resize controls (visible only when the pointer is over an edge).
- A scope bar, below the toolbar, narrows a search or filters by characteristics.
- A bottom bar, rarely, holds controls that affect the window's contents and organization (Messages: Add a buddy).

#### Window Layering

- Each app and document window is its own layer; windows from different apps interleave. Bringing one forward does not
  disturb the order of the others.
- Depth is set by last access. Clicking an inactive document window or choosing it from the Window menu brings forward
  only that document and its panels.
- Clicking the Dock icon or Bring All to Front brings all the app's windows forward, keeping location, size and order.
- Panels are always in the top layer, visible only while their app is active.
- App Exposé shows all the app's windows. Command-` and Command-Shift-` cycle the app's windows on the current
  desktop; with full keyboard access, Control-F4 and Shift-Control-F4 cycle all windows.

#### Main, Key, and Inactive Windows

- The main window is the foremost document or app window, the focus of attention. The key window accepts input;
  Command-W always targets it. An inspector or the Colors window can be key while the document stays main.
- Main and key windows are active; only an active window uses translucency. Inactive windows show translucent parts
  as opaque.

### Opening Windows

#### (rules)

- Users expect a window to open when they double-click a document or app icon, choose Open (or Command-O) in the
  Finder, choose a file in an Open dialog, choose New, or click the Dock icon with no windows open.
- Opt in to Resume so windows open at logout reopen at login (users can opt out).
- Windows with changeable panes reopen the previous pane while the app runs; after a quit they return to the default.
- In a window with several toolbar views: if the toolbar shows only a subset (favourites), the default shows all
  options; if it shows all selections, the default is the last pane chosen (System Preferences versus Mail
  preferences).
- Title a newly opened window with the display name, honouring the user's filename extension setting. Never show
  pathnames in document titles.

### Naming Windows

#### (rules)

- A title is the app's name, a document's name, or a function's name such as Inspector.
- Some windows need no title (Game Center, App Store, iBooks show recognizable toolbar icons).
- With a hidden title bar, users must still get the information elsewhere, and must still be able to drag the window
  by a frame area; do not crowd the toolbar (Safari shows page titles in the URL bar and drags from around it).
- Use the app name (the short name if any) as the title of a main non-document window.
- Name a new document window "untitled", lowercase, with no "1". The next is "untitled 2", and so on. When all
  untitled windows close, numbering starts over at "untitled".

### Scrolling Windows

#### (rules)

- Scroll bars are transient. They appear when users open or resize a window with scrolling content, open content too
  big for the window, place two fingers on a trackpad or mouse, or scroll. They disappear shortly after interaction
  stops.
- Users can make scroll bars always visible in General preferences; a persistent scroll bar is 15 points wide and
  extends into the content area. A pointing device without scrolling also makes them persistent.
- The scroller's size relative to the track shows how much content is visible; its position shows where.
- Avoid causing the legacy scroll bar: no placard and no control inline with a scroll bar.
- Do not move window content when scroll bars appear.
- Help users discover scrollable content: in a table or list, show a partial row at the bottom edge. For text, a
  partial line is not required; users scroll by instinct.
- If needed, keep important UI out from under scrollers: a regular scroll bar is 10 points wide overall, a small one
  8 points; keep important elements more than 10 (or 8) points from the content edge.
- Choose the scroller colour (light, dark or default) that suits the UI.
- A click in the track moves by a windowful (default) or to the pointer, per the user's setting. A windowful is the
  window's height or width minus at least one unit of overlap (a line, a row of icons, part of a picture). Page Up and
  Page Down move a windowful too.
- Pressing in the track shows consecutive windowfuls until the scroller reaches the pointer or the user releases.
- Scroll automatically when the app makes a new selection or moves the insertion point (a found search result); when
  the user types at a location not in view; when the pointer passes the window edge during an extended selection; and
  when the user acts on a selection scrolled out of view (show it first).
- Move only as much as necessary: if part of the selection is visible, do not scroll; if one direction suffices, do
  not scroll in both.
- Show a selection in context when scrolling to it.
- Small or mini scroll bars are acceptable in panels where space is tight; then all other controls in that content
  area are the smaller size too.
- Use a slider, not a scroll bar, to change settings; scroll bars only show position in a document or list.
- Do not override the default gesture that makes scrollers appear.

### Searching In a Window

#### (rules)

- A scope bar helps users specify locations or rules in a search, or filter by criteria. It usually appears when a
  search starts (Safari's find).
- Use a scope bar to specify and narrow a search or to filter while keeping focus in the window. To navigate or select
  collections of items, use a source list instead (Dictionary filters results by reference type).
- If appropriate, let users refine scoping with filter rows below the scope bar: text fields and round rectangle scope
  buttons (Finder's Add button adds a rule row).
- In a scope bar use only the search field, the recessed scope button (locations and categories) and the round
  rectangle scope button (save or manipulate the scope).
- Allow users to save searches.

### Full-Screen Windows

#### (rules)

- Full screen is a distraction-free environment for focused tasks.
- Decide whether a window should go full screen: not for brief utilitarian apps (Contacts, Calculator); an iOS app's
  Mac version is not automatically full screen.
- Show the toolbar if the task needs it (Calendar); otherwise users reveal toolbar and menu bar by moving the pointer
  to the top edge (Preview). A full-screen window never shows its title bar.
- Bring every feature the task needs into the full-screen window; never force users to exit to finish. Auxiliary
  windows with needed tools are marked full-screen auxiliary (API constant given), or the tools move into the window.
- Avoid requiring the Finder while full screen; provide a source list or custom Open dialog.
- Use the extra space (a window grows more in width than height) and subtly adjust proportions, but keep the focus on
  the main task. Do not make the full-screen version so different users fail to recognize it (Photo Booth).
- Do not disable or override system-reserved gestures (Mission Control, moving between desktops), games included.
- Respond when users switch away: games and slide shows pause. Do not take a window out of full screen when users
  switch away; users decide when to exit.
- In general, do not prevent users from revealing the Dock; a game is the exception.

### Toolbars

#### (rules)

- A toolbar, often combined with the title bar, gives quick access to the most used commands (Mail).
- A toolbar can blur scrolling content behind it (automatic beside a scroll view; API given).
- A toolbar may hide in full screen when the focused task does not need it; users reveal it with the menu bar at the
  top of the screen.
- Panels and preferences windows may have toolbars of a different style and use.
- Create items for the functionality users need most, from the user's mental model.
- Arrange items to support the main task; the leading end holds the highest-visibility commands (right or left when
  localized). Visibility may mean frequency, importance, significance or place in an object hierarchy. A figure shows
  three arrangements.
- If appropriate, divide items into subsets (document commands, page-object commands), order within each, and place
  the subsets by the same criteria (Keynote: decks and slides left of inspection and selection).
- Use window-frame controls in a toolbar (round textured button); standard controls look bad on the toolbar
  background. Never use toolbar-specific control styles elsewhere in the window.
- Avoid mixing icon buttons with toolbar controls; use one type.
- Make each control's meaning clear without experiment or waiting for a help tag; use system images by their
  documented meanings (the Action gear only for an Action menu, not "build" or "advanced").
- Avoid a persistent selected look for a toolbar item, since clicks act immediately; a segmented control's own
  selection (Finder view controls) is the exception.
- Make every toolbar item available as a menu command; the converse is not true.
- In general, let users show or hide the toolbar; the commands go in the View menu. The toolbar may auto-hide in full
  screen.
- In general, let users customize the toolbar and choose controls only, text only, or controls with text (default:
  both). Customize Toolbar goes in the View menu. Item sizes may be adjustable, but most users do not expect it.
- A contextual menu on the toolbar may offer customization.
- Avoid an app-specific contextual menu in the toolbar: the toolbar's customization menu and the title's path menu
  leave no room for a third. Use an Action menu control for commands on a selection.
- Enable click-through for nondestructive toolbar items, so they work while the window is inactive.
- Avoid combining text and images in one toolbar control; a segmented control should not mix text and image segments.
- Supply a descriptive label for every toolbar control, shown in Icon & Text and Text Only modes. Bottom-bar controls
  need no external label.
- Text inside a toolbar control is a noun phrase (object, setting, state) or a verb phrase (action), in title-style
  capitalization.
- Make a two-state toolbar control show its state accurately. Give it two labels, one per state, and describe both
  states in its help tag (Mail: Go Offline when pressed, Go Online when not).

### Source Lists (Sidebars)

#### (rules)

- A source list (sidebar) is a window area, usually behind a movable splitter, for navigating or selecting objects;
  users select in it and act in the main area. API note: translucent by default with the source-list highlight style.
- A source list for the app's primary navigation is translucent (Finder); one for selection within a window is opaque
  (Network preferences).
- Consider a source list as a file-system abstraction: app-specific, user-customizable containers, especially in
  single-window "shoebox" apps (iTunes libraries and playlists).
- Consider one when navigation and selection are primary tasks, collections are key to the mental model, the
  hierarchy suggests a natural way to navigate, or a hierarchy removes complexity.
- If necessary, show titles inside the source list to divide subsets (Finder: Devices, Shared, Tags).
- Avoid more than two levels of hierarchy in a source list; deeper data uses a second source list, never further
  disclosure triangles; deep nesting uses a browser (column) view.
- Use the translucent background only for a single primary-navigation source list; use opaque when the window has
  more than one source list, or in a panel or preferences window.
- As much as possible, let users customize the contents; consider Spotlight smart containers.
- Add, remove and info buttons float at the bottom of the list, or gradient buttons sit below its bottom edge.
- Consider a popover instead of a source list that is not primary functionality.

## What still holds

- A window's chrome stays quiet so content leads; the body is the content area under a fixed frame.
- Every movable surface has a way to be moved or closed; a close control is consistent.
- Only one place takes input at a time, and the focused one is clearly shown.
- New untitled documents are "untitled", "untitled 2"; titles show display names, never paths.
- Scrolling: never shift content when a scroll bar appears, keep important items clear of it, show a partial row to
  hint at more, Page Up and Down move a windowful less one unit of overlap, scroll to show a new selection and only
  as far as needed.
- Scope bars filter in place; navigation between collections goes in a sidebar of at most two levels.
- Full screen only for focused tasks, with every tool the task needs, never exited automatically.
- Toolbars: most used commands at the leading edge in groups, one control type, every item also in a menu, labels for
  every icon, two labels for a two-state control.
- Not taken: translucency, vibrancy and blur (period materials), OS window management (layering, Exposé, Dock,
  Resume, minimize), customizable toolbars for the app's top bar, and Apple's specific control styles (round
  textured, recessed scope buttons, gradient buttons).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2014-windows-01 | Five window kinds: document, app, panel, dialog, alert | adapt | One app window with regions; panels are the side pane, dialogs and alerts are popover-dialog | app-shell, panel, popover-dialog |
| 2014-windows-02 | A dialog appears in response to an action and needs a response before closing | adopt | Dialog usage | popover-dialog |
| 2014-windows-03 | An alert is a dialog for a serious problem | adopt | Alert dialog variant | popover-dialog |
| 2014-windows-04 | Window chrome is subtle and understated so content leads | adopt | Top bar and nav bar plain surfaces | app-shell, principles |
| 2014-windows-05 | Toolbar and sidebar may be translucent | leave | superseded by the current HIG: reference/apple-foundations/materials.md; regions are opaque surfaces | surface |
| 2014-windows-06 | A popover is not a window | adopt | Popover is a popout attached to its trigger | popover-dialog |
| 2014-windows-07 | Frame areas (title bar and toolbar, rarely a bottom bar) and a body that is the content | adapt | Top bar and page header above the main area; no bottom bar | app-shell |
| 2014-windows-08 | The body can run under the toolbar | leave | superseded by the current HIG: reference/apple-foundations/materials.md; content scrolls below the top bar, not under it | app-shell |
| 2014-windows-09 | Vibrant appearances and blending modes | leave | superseded by the current HIG: reference/apple-foundations/materials.md | surface |
| 2014-windows-10 | Toolbar controls use styles designed for the toolbar; system colours fit the appearance | adapt | Top bar uses standard c-btn and c-input on its plain surface (reference/patterns/top-bar.md top-bar-08) | top-bar |
| 2014-windows-11 | Every window has a title bar to move it and a close button to dismiss it | adapt | No movable windows; every dialog and side pane has a close button | popover-dialog, panel |
| 2014-windows-12 | Transient scroll bars, minimize, full-screen, proxy icon, versions menu, resize controls | leave | outside the desktop-only scope; OS window frame | app-shell |
| 2014-windows-13 | A scope bar below the toolbar narrows a search or filters | adapt | Filter row above a list or table, under the page header | data-table, page-header |
| 2014-windows-14 | A bottom bar holds controls that change the window's contents, used rarely | adapt | No bottom bar; such controls go in the page header or the list's toolbar | page-header |
| 2014-windows-15 | Window layering by last access; panels on top; Exposé and Command-` cycling | leave | outside the desktop-only scope; OS window management | app-shell |
| 2014-windows-16 | Main and key windows: one receives input while another stays the focus of attention | adapt | One region has keyboard focus, shown with the focus ring; the selection stays marked when focus moves to the side pane | accessibility, interaction |
| 2014-windows-17 | Only active windows are translucent | leave | superseded by the current HIG: reference/apple-foundations/materials.md | surface |
| 2014-windows-18 | Users expect a window to open on double-click, Open, New and Dock click | leave | outside the desktop-only scope; OS and Finder launching | app-shell |
| 2014-windows-19 | Reopen windows at login (Resume) | adapt | Reopen at the last page and state; reference/apple-foundations/launching.md | app-shell |
| 2014-windows-20 | Changeable panes reopen at the last pane while the app runs, default after quit | adapt | Tabs and settings panes restore the last one chosen (reference/apple-foundations/settings.md settings-16) | tabs, app-shell |
| 2014-windows-21 | A toolbar showing a subset defaults to all options; one showing all defaults to the last pane | adopt | Settings opens at the last pane | tabs |
| 2014-windows-22 | Title with the display name; never pathnames | adopt | Page title is the item's name; paths only in the page header's path | page-header, writing |
| 2014-windows-23 | A title names the app, the document or the function | adapt | Document title "Page – product"; page header shows the page's name (reference/patterns/top-bar.md top-bar-10) | page-header |
| 2014-windows-24 | Some windows need no title when icons identify them | adapt | Every page has a title in the page header | page-header |
| 2014-windows-25 | With a hidden title bar, the information must be elsewhere and the window still draggable; do not crowd the toolbar | adapt | Top bar never crowded (top-bar-02); dragging is the OS's | top-bar |
| 2014-windows-26 | Use the app name as the title of a non-document main window | adapt | Product name is the brand, never a view's title (top-bar-11) | top-bar |
| 2014-windows-27 | New document is "untitled", lowercase, no "1"; then "untitled 2"; numbering restarts when all close | adapt | New items get a default name in sentence case, "Untitled", then "Untitled 2" | writing |
| 2014-windows-28 | Scroll bars are transient and appear on scroll, resize or two-finger touch | adopt | Use the OS and browser's own scroll bars; no custom scroll bar | app-shell |
| 2014-windows-29 | A persistent scroll bar is 15 points wide and extends into the content area | adapt | Layout leaves room for a 15 px scroll bar at a region's right edge | layout |
| 2014-windows-30 | Scroller size and position show how much and where | adopt | Native scroll bars | app-shell |
| 2014-windows-31 | No placard or inline control in a scroll bar | adopt | Nothing drawn in the scroll bar | app-shell |
| 2014-windows-32 | Do not move content when scroll bars appear | adopt | Reserve the gutter (`scrollbar-gutter: stable`); nothing moves on a state change (interaction) | layout, interaction |
| 2014-windows-33 | Show a partial row at the bottom so a list reads as scrollable | adopt | Table and list heights end mid-row | data-table, layout |
| 2014-windows-34 | Keep important items 10 points (8 for small) from the edge under scrollers | adapt | Keep counts and actions at least 16 px (--s4) from a scrolling region's right edge | layout, spacing |
| 2014-windows-35 | Choose light, dark or default scrollers for the UI | adapt | Light theme: the default scroller | app-shell |
| 2014-windows-36 | A track click moves a windowful less one unit of overlap; Page Up and Page Down do the same | adopt | Native scrolling; custom scrollers (virtual lists) page by the visible rows less one | data-table |
| 2014-windows-37 | Pressing in the track pages until the scroller reaches the pointer | adopt | Native behaviour kept | app-shell |
| 2014-windows-38 | Scroll automatically to a new selection, to typed input out of view, during an extended selection past the edge, and before acting on an off-screen selection | adopt | Search results and keyboard moves scroll the row into view | data-table, accessibility |
| 2014-windows-39 | Scroll only as much as needed, in one direction if enough | adopt | `scrollIntoView({block: "nearest"})` | data-table |
| 2014-windows-40 | Show a selection in context when scrolling to it | adopt | Scroll the row to the nearest edge with neighbours visible | data-table |
| 2014-windows-41 | Small or mini scroll bars in tight panels, with all controls the smaller size | adapt | One control size per region; the side pane keeps native scroll bars | panel |
| 2014-windows-42 | Use a slider to change settings; scroll bars only show position | adopt | Settings use form controls | form |
| 2014-windows-43 | Do not override the system scroll gesture | adopt | No scroll hijacking | interaction |
| 2014-windows-44 | A scope bar appears when a search starts | adapt | The filter row is always visible on a list page | data-table |
| 2014-windows-45 | Scope bar to narrow or filter in place; source list to navigate between collections | adopt | Filters in the page; collections in the nav bar | data-table, nav-bar |
| 2014-windows-46 | Let users refine with filter rows of fields and buttons | adopt | Add filter adds a rule row | data-table, form |
| 2014-windows-47 | Use only the search field and scope buttons in a scope bar | adapt | Search field, selects and segmented tabs only | data-table |
| 2014-windows-48 | Round rectangle scope buttons | leave | Dawid's rule: cut corners; scope controls use the system's tabs and buttons | shape |
| 2014-windows-49 | Allow users to save searches | adopt | Saved views in the nav bar (reference/patterns/nav-bar.md nav-bar-13) | nav-bar |
| 2014-windows-50 | Full screen for focused, immersive tasks, not brief utility apps | adopt | Only full-screen views such as terminal and diff (going-full-screen-01) | tool-page |
| 2014-windows-51 | Show the toolbar in full screen if the task needs it; otherwise reveal it at the top edge; no title bar | adapt | Full-screen views keep their tool toolbar; a visible button and Escape restore the top bar (top-bar-09) | tool-page, top-bar |
| 2014-windows-52 | Bring every tool the task needs into the full-screen view; never force an exit | adopt | going-full-screen-03 | tool-page |
| 2014-windows-53 | Avoid requiring the Finder while full screen | adapt | File picking inside the view, never a separate window | tool-page |
| 2014-windows-54 | Use the extra width; adjust proportions subtly; keep the view recognizable | adopt | Layout tokens change proportions only (going-full-screen-02) | tool-page, layout |
| 2014-windows-55 | Do not override system-reserved gestures or block the Dock, except in games | adopt | No custom lock of screen edges (going-full-screen-04) | app-shell |
| 2014-windows-56 | Pause games and slide shows on switch; never exit full screen automatically | adopt | going-full-screen-05 and going-full-screen-06 | tool-page |
| 2014-windows-57 | A toolbar gives quick access to the most used commands | adopt | Page toolbar in the page header | page-header, tool-page |
| 2014-windows-58 | A toolbar blurs content scrolling under it | leave | superseded by the current HIG: reference/apple-foundations/materials.md | surface |
| 2014-windows-59 | Choose toolbar items from the user's mental model of the main task | adopt | Toolbar best practice | tool-page |
| 2014-windows-60 | Highest-visibility commands at the leading end | adapt | Page header: title leading, actions trailing with the primary last (button page) | page-header, button |
| 2014-windows-61 | Group toolbar items into subsets ordered by importance | adopt | Groups separated by --s5 gaps | page-header, tool-page |
| 2014-windows-62 | Toolbar-only control styles; never use them elsewhere | adapt | One control set everywhere; no toolbar-only styles | button |
| 2014-windows-63 | Do not mix icon buttons with other controls in a toolbar | adapt | Icon buttons and text buttons in separate groups (top-bar-26) | page-header |
| 2014-windows-64 | Controls clear without experiment or help tag; system images only for their documented meaning | adopt | Icons from the set by meaning; every icon button has a name and tooltip | icons, tooltip |
| 2014-windows-65 | No persistent selected look on a toolbar item, except segmented controls | adopt | Buttons do not stay pressed; view switches are tabs with a selected state | button, tabs |
| 2014-windows-66 | Every toolbar item is also a menu command; not every command gets a toolbar item | adapt | Every toolbar command is reachable another way (keyboard or menu) | accessibility, menu |
| 2014-windows-67 | Let users show or hide the toolbar from the View menu | adapt | Page toolbars are fixed; only full-screen views hide chrome | tool-page |
| 2014-windows-68 | Let users customize toolbar items and icon, text or both display | adapt | Customization only in long-use tool toolbars; the top bar is fixed (top-bar-05) | tool-page, top-bar |
| 2014-windows-69 | Default to controls with text | adapt | Icon buttons carry a tooltip; text buttons where the icon is not obvious | button, icons |
| 2014-windows-70 | No app-specific contextual menu in the toolbar; use an Action menu control | adopt | A "More actions" menu button | menu, page-header |
| 2014-windows-71 | Click-through for nondestructive toolbar items in inactive windows | leave | outside the desktop-only scope; OS window activation | app-shell |
| 2014-windows-72 | No text and image together in one toolbar control; no mixed segments | adapt | An icon button or a text button; a button may carry an icon before its label when the label leads | button, icons |
| 2014-windows-73 | Every toolbar control has a descriptive label | adopt | Name on every icon button (icons: an icon that acts has a label) | icons, accessibility |
| 2014-windows-74 | Toolbar text is a noun phrase or verb phrase | adopt | Writing: actions are a verb and its object | writing |
| 2014-windows-75 | Toolbar text in title-style capitalization | adapt | Sentence case (writing) | writing |
| 2014-windows-76 | A two-state toolbar control shows its state, with two labels and both states in its help tag | adapt | A toggle button carries `aria-pressed` and a label for the action it will take | button, accessibility |
| 2014-windows-77 | A source list behind a movable splitter for navigating or selecting; act in the main area | adopt | The nav bar at the leading edge (app-shell) | nav-bar, app-shell |
| 2014-windows-78 | Translucent source list for primary navigation, opaque for window-level selection | leave | superseded by the current HIG: reference/apple-foundations/materials.md; the nav bar is an opaque surface | surface |
| 2014-windows-79 | A source list abstracts the file system into app containers | adopt | Projects and saved views, not folders | nav-bar |
| 2014-windows-80 | Use a source list when navigation is primary, collections matter, a hierarchy helps | adopt | Nav bar usage | nav-bar |
| 2014-windows-81 | Show group titles inside the source list | adopt | Group labels in the caption style, sentence case (nav-bar-15) | nav-bar |
| 2014-windows-82 | At most two levels of hierarchy; deeper data in a second list or a column view | adopt | nav-bar-16; deeper levels use layout's Split | nav-bar, layout |
| 2014-windows-83 | No extra disclosure triangles for deeper levels | adopt | No triangles at all: Dawid's rule, groups open by clicking their label (nav-bar-17) | nav-bar |
| 2014-windows-84 | Let users customize a source list's contents | adopt | Pinned projects and saved views can be added, removed and reordered | nav-bar |
| 2014-windows-85 | Add and remove buttons at the bottom of the list | adapt | Add actions sit with the group label, not floating at the bottom | nav-bar |
| 2014-windows-86 | Gradient buttons below the source list | leave | superseded by the current HIG: reference/apple-foundations/materials.md; no gradients | button |
| 2014-windows-87 | Use a popover instead of a source list that is not primary | adopt | popover-dialog-02 | popover-dialog |
