---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Apple Human Interface Guidelines (2009): Windows"
document: "Apple Human Interface Guidelines (2009)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/Apple%20Human%20Interface%20Guidelines%20%282009%29.pdf
pdf_pages: "191-227"
printed_pages: "191-227"
chapters: [Windows]
read: in full
guide_pages: [accessibility, app-shell, button, data-table, divider, elevation, form, icons, interaction, layout, menu, nav-bar, nav-item, page-header, popover-dialog, spacing, status-label, surface, tabs, text-styles, tool-page, top-bar, writing]
---

# Apple Human Interface Guidelines (2009): Windows

## Chapter structure

Chapter 14, "Windows", of the Mac OS X 10.5/10.6 (Leopard) guide, dated 2009-08-20. Printed page numbers equal PDF page
numbers. This note covers its first four parts, pages 191-227: Types of Windows, Window Appearance, Window Elements
(title bar, toolbar, scope bar, source list, bottom bar, drawer) and Window Behavior (opening, naming, positioning,
moving, resizing and zooming, minimizing, closing, layering, main and key windows, click-through, scrolling, automatic
scrolling). Panels and Dialogs, the rest of the chapter, are in `2009-panels-and-dialogs.md`.

Figures are screenshots of Apple applications (Finder, Mail, iCal, Address Book, Keynote, Pages, iChat, Safari) with
callout labels; a few are diagrams (toolbar arrangement axes, window placement with X, Y and 2Y). Rules are prose,
bullet lists of "should" items, and one figure of "Do / Do not" captions for untitled window names. Cross-references
point to "Window-Frame Controls" and "Layout Guidelines" chapters.

## Rules

### Windows

#### Types of Windows

- Four main types: document windows (file-based user data; scroll when the document is larger than the window),
  application windows (main windows of non-document applications; standard Aqua look; brushed metal only before 10.5),
  panels (float above other windows, provide tools or controls; can be transparent; call them "windows" in end-user
  documentation), and dialogs and alerts (require a response).
- Unless stated otherwise, dialogs behave like windows.

#### Window Appearance

- A window has window-frame areas (title bar, toolbar, bottom bar) and a window body. In 10.5 the toolbar is not
  visually distinct from the title bar. The body runs from the bottom of the title bar (or toolbar) to the bottom of the
  window, excluding any bottom bar. Toolbar and bottom bar are optional.
- No window-frame surface shows on the sides of windows; body, toolbar and bottom bar stretch edge to edge.
- Users can drag a window from any window-frame area, including a bottom bar.
- Frame areas have a gray gradient surface. Content views (text, column views) show a white background by default; the
  surrounding window-body background is light gray.
- No brushed metal windows in 10.5 and later; older ones adopt the Leopard look; adjust layout so no frame material
  shows on the sides and check toolbar controls are still appropriate. Splitters become "zero-width".

#### Window Elements

- Every document window, application window and panel has at least a title bar (even without a title, so users can
  move it) and a close button (a consistent way to dismiss).
- A document window may also have: horizontal and/or vertical scroll bars (if not all content is visible), minimize and
  zoom buttons, a proxy icon (after the first save), the document title, a resize control, and a toolbar control (if it
  has a toolbar).
- Figure 14-4 (viewed, PDF 195) prints no values; callouts: close, minimize and zoom buttons at the left of the title
  bar; proxy icon immediately left of the window title, centred; title bar; toolbar control at the right end of the
  title bar; vertical scroll bar and scroller at the right edge; resize control at the bottom-right corner.
- A bottom bar is frame below the body holding controls that directly affect the contents and organisation of the
  window; important, but less so than toolbar controls.
- A scope bar is an optional strip below the toolbar for narrowing a search or filtering objects.

#### The Title Bar

- All windows have a title bar even without a title (a very rare exception). In 10.5 it is unified with the toolbar.

##### The Window Title

- A document window shows the document's name; an application window shows the application name; a panel shows a
  descriptive title.
- If the window's contents can change, change the title to reflect the current context (Keynote inspector title
  follows the selected pane).
- More than one item in a title: separate with an em dash with a space on either side.
- Don't display pathnames in window titles. Use the display name; show the extension only if the user chose to show
  extensions. To show a path in the body use a path control.
- The only controls in a title bar are close, minimize and zoom. A unified title bar and toolbar may also hold the
  toolbar control and the toolbar customisation contextual menu. Do not place other controls in a title bar.

##### Title Bar Buttons

- Document and application windows always show active close and minimize buttons. Include zoom if the window can be
  resized.
- Panels always show an active close button and never an active minimize button.
- Inactive buttons are still all present, in an inactive state; panels may show only the close button.
- Alerts and modal dialogs show none of these buttons.
- Include a toolbar control in the title bar if the window has a toolbar.

##### Indicating Changes with the Close Button

- When a document has unsaved changes, the close button shows a dot.

##### The Proxy Icon

- Document windows can show a proxy icon after the first save. After pressing it briefly, users drag it as the file
  itself (for example into an email message).
- Normal while document and file match; dimmed when there are unsaved changes.
- Command-click on the title or proxy icon shows a pop-up menu of the document path, from the document up to the volume
  holding the home folder. Do not put a pop-up menu control in the title bar for this. Showing the full path matters in
  a multi-user system.

#### Toolbars

- A toolbar gives immediate access to the most frequently used features. Any toolbar item is also available as a menu
  command. An application-wide toolbar in its own window is a tool panel (tool palette).

##### Toolbar Appearance and Behavior

- In 10.5 all windows with a toolbar show the unified toolbar and title bar look, including older applications.
- Toolbars take a small set of toolbar-only controls and standard or custom icons; standard Aqua controls do not belong
  in toolbars. System images (Action menu, Quick Look) are available.
- Clicking a toolbar item acts immediately: opens a window, switches view, shows a menu, inserts or removes an object.
- In preferences windows, toolbar items switch modes (the whole content changes); such an item keeps its pressed state
  to show which is selected (background highlight).
- A window with a toolbar has a control in the title bar to show and hide it, and Show/Hide Toolbar commands in the
  View menu. A preferences window whose toolbar switches modes has no toolbar control.
- Toolbar items can support click-through, for any subset of items.

##### Designing a Toolbar

- Preferences toolbars differ: their items are not menu commands and they are not customisable.
- Choose items from the user's mental model; space is limited, so include items most users need regularly and avoid
  very infrequent ones.
- Group or rank items. Put the highest-visibility items at the left: more frequently used left of less frequent, or by
  importance, significance or place in an object hierarchy (closest to the root at the left).
- Define logical subsets (document commands, page-object commands), order items within each subset by importance or
  frequency, then position the subsets by the same criteria (Keynote: slide management left, contents middle, object
  adjustment right).
- Logical ordering eases localisation: the more significant items go to the right end for right-to-left languages.
- Item look: either recognisable custom images (as free-standing icon buttons or in capsule-style controls) or
  system-provided images in rectangular or capsule controls.
- Don't create new meanings for system images: the Action gear means an Action menu only, not "build" or "advanced".
- The default set fits the default window size, in an order that reflects the mental model.
- Users can customise which items appear and in what order. Show items with text labels by default; users can switch
  to icon only or text only. Offer this with a Customize Toolbar command in the View menu.
- Every toolbar item has a menu command, but not every menu command gets a toolbar item.
- No application-specific contextual menu in the toolbar; only the toolbar customisation menu. For commands on a
  selected object use an Action menu control.

#### Scope Bars

- A scope bar lets users specify locations or rules in a search or filter objects by criteria. Usually hidden until
  the user starts a search or similar operation (Safari find has an implied scope of "all").

##### Scope Bar Appearance and Behavior

- A horizontal strip just below the toolbar; can be always visible, usually appears on search or find.
- Holds a search field and two scope-bar-only controls: recessed-style scope buttons (locations and categories) and
  round-rectangle scope buttons (save or manipulate a scoping operation).
- Filter rows below the scope bar add rules; they hold round-rectangle scope buttons and text fields (Finder's Add
  button adds a rule row).

##### Designing a Scope Bar

- Use a scope bar instead of a separate Find window when focus should stay on the window.
- Use it only to specify and narrow a search or filter by criteria. For navigating or choosing collections, use a
  source list.
- Pick its locations and categories from the user's mental model: the objects and their attributes (recipe
  collections).
- Where useful, add filter rows for further rules (ingredient, cuisine, season, complexity, date last used, diet).
- Let users save their searches.

#### Source Lists

- A source list (sidebar) is a window area, usually set off by a movable splitter, for navigating or selecting objects;
  users select in it and act on the selection in the main part of the window. It can be the primary navigation (Finder,
  iTunes) or select a view within part of the application (System Preferences panes).

##### Source List Behavior and Appearance

- A source list that is the primary navigation for the whole application has a blue background, is the only source
  list in the window, and is always visible unless the user hides it; separated by a movable splitter.
- A source list for selection within a window (preferences) has a white background and may have no movable splitter.
- Source lists have no column headers but can show titles for subsets (Devices, Shared, Places).

##### Designing a Source List

- A source list abstracts the file system: users work with application-specific containers instead of file locations.
- Especially useful in single-window applications that create and manage content (iTunes libraries and playlists).
- Include a source list when navigation and selection are primary tasks, collections are key to the mental model, a
  hierarchy is a natural way to navigate, or a hierarchy removes complexity.
- It holds no controls other than those that organise the data itself (disclosure triangles for a further level).
- No more than two levels of hierarchy in one source list. Deeper data: a second source list, not more disclosure
  triangles; deeply nested navigation: a browser view.
- Blue background only for a single primary source list; white when the window has more than one, or in a panel or
  preferences window.
- Let users customise its contents; consider smart (Spotlight-based) containers.
- To add, remove, manipulate or get info on items: window-frame controls in the bottom bar directly below the source
  list, or, without a bottom bar, gradient buttons at the bottom edge of the source list.

#### Bottom Bars

- Frame below the body with controls that directly affect the contents or organisation of the body. Frequently used,
  less important than toolbar controls (iChat: add buddy, message, call; toolbar is about the user).

##### Bottom Bar Appearance and Behavior

- Same gray gradient surface as the toolbar and title bar.
- Holds regular-size or small rectangular-style toolbar controls only: no icon buttons, capsule controls, custom
  controls or standard Aqua controls.
- Don't redefine system images (Quick Look means "preview with Quick Look", not "magnify").

##### Designing a Bottom Bar

- Not for the most frequently used commands: users look at the top more than the bottom.
- Still choose items that make common tasks easy; bottom bars are not customisable, so the set must be neither too
  general nor too specific.
- Use simple, streamlined icons; a text label ("Edit") is allowed. Prefer system images; custom icons imitate their
  clean lines.
- Every bottom-bar item is also a menu command. No contextual menus in bottom bars; use an Action menu control.
- Choose regular or small controls by prominence and the window's look.
- Height: 32 px strip for regular-size controls, 22 px for small controls. Placement values are in "Positioning Text and
  Controls in a Bottom Bar" (see `2009-layout.md`).

#### Drawers

- A child window that slides out from a parent window; holds frequently accessed controls that need not be visible all
  the time.

##### When to Use Drawers

- Use only for controls accessed fairly often but not needed all the time (a panel, by contrast, is visible whenever
  its main window is in front).
- Not interchangeable with sheets: a sheet is modal and covers the window; with a drawer open the parent stays visible
  and usable.
- Don't use a drawer to navigate hierarchical content; use a source list.

##### Drawer Behavior

- Shown or hidden by a button or command; may open when the user drags a valid object to where it appears.
- Slides from behind the parent to the left, right or down. The parent's default position must let it open fully on
  screen; at a screen edge it opens on the side with room; with no room either side it opens off screen.
- Smaller than its parent; resizes so it never exceeds the parent's height (it can be shorter).
- Users resize it by its outside border; if resized until content is mostly hidden, it closes. A user-set size is used
  next time.
- Keeps its open or closed state when the parent becomes inactive or is closed and reopened. Closes when the parent is
  minimised and reopens when the parent becomes active.
- Any appropriate control; normal layout guidelines apply.
- Part of the parent window: don't dim its controls when the parent has focus, and vice versa. Its contents are in the
  Tab order under full keyboard access.

#### Window Behavior

##### Opening Windows

- Open a window when the user double-clicks a supported document or the application icon in the Finder, chooses Open
  (Command-O) on a selected document, chooses a file in an Open dialog, chooses New, or clicks the Dock icon with no
  windows open.
- Title an opened document with its display name; no pathnames.
- Windows with changeable panes reopen in their previous state while the application runs and return to defaults
  after quit. If the toolbar shows only a subset of views (favourites), the default shows all options, not one pane; if
  the toolbar shows all selections, open on the pane last selected (Mail preferences).

##### Naming New Windows

- Non-document application: title is the application name (its short name if it has one).
- New document window: "untitled", lowercase, to show it has no name and encourage saving. Next one before saving:
  "untitled 2", and so on. Numbers only when more than one untitled window is open; never "1" on the first.
- When all untitled windows are saved or closed, numbering starts over at "untitled".
- Figure 14-31 Do / Do not: do use "untitled"; do not capitalise "Untitled"; do not number the first window; do not
  add punctuation; do not leave the title blank.

##### Positioning Windows

- New document windows open horizontally centred, showing as much content as possible, top edge against the menu bar
  (or an open application toolbar below it). Each subsequent window opens 20 px right and 20 px down. No part overlaps
  the Dock.
- Non-document windows open horizontally centred and visually centred vertically: the gap from window bottom to Dock
  top is about twice the gap from menu bar bottom to window top (Y and 2Y). Subsequent windows 20 px right and down. No
  overlap with the Dock.
- Keep a user's changed size and location next time the file or window opens. If the user only opens, moves and closes
  a document, save the position but don't change the file's date stamp.
- Before reopening, check the saved size and state fit the current monitors. Keep the top-left location and, if
  possible, the size; if not both, keep the location and reduce the size; failing that, keep it on the same monitor,
  show as much content as possible, and follow the new-window rules. A window saved full size on a wide display opens
  sized to a smaller one.
- Multiple displays: first new window visually centred on the screen with the menu bar; later windows below and right
  of the previous one. If the user moved the window, new windows go on the screen holding the largest part of the
  frontmost window, offset lower right; if no room, restart at the visually centred position and offset again.
- A window moved wholly to a second monitor and reopened on a single-monitor system keeps its previous size if
  possible.
- Keep placing new windows on the screen where the user works. Never open a window spanning monitors.

##### Moving Windows

- Users move a window by dragging any part of the frame; the full window and contents move.
- Command-drag moves an inactive window without activating it.
- Never let users move a window to a position from which they can't move it back.

##### Resizing and Zooming Windows

- The application sets minimum and maximum size from the display resolution and the interface's constraints. Document
  windows show as much content as possible, or a reasonable unit such as a page.
- The application sets the standard state (initial size and position). Don't assume it should be as large as possible;
  choose the size best for the document type that shows as much content as possible. The application may change it
  (a word processor fits the page width from Page Setup); the user can't.
- Users resize by dragging the size control in the lower-right corner; visible content changes, the upper-left corner
  stays put, and contents show live.
- A change of size or location of at least 7 px becomes the user state. The zoom button toggles standard and user
  states. On zoom from the user state, compute the standard size, move the window as little as possible, keep it all on
  screen. Zoom does not fill the screen unless that was the user's last state.
- With several monitors, the standard state goes on the monitor with the largest part of the window and is always
  wholly on one monitor.
- A zoomed window doesn't overlap the Dock.

##### Minimizing and Expanding Windows

- Minimize button, double-click on the title bar, or Command-M minimises the window into the Dock; it stays there
  until clicked (or, if it is the only window, until the application icon is clicked).
- Clicking an application's Dock icon always makes a window active. A document-based application that isn't open
  opens a new untitled window.
- Clicking an open application's Dock icon brings all unminimised windows to the front; minimised ones stay in the
  Dock. With none unminimised, expand the last minimised one; with no documents, open a new window (or the main
  window of a non-document application).

##### Closing Windows

- Users close windows with File > Close, Command-W, or the close button.
- On closing a document window: decide what to do with unsaved data, and store the window's position and size for
  reopening.
- Non-document applications usually quit when the main window closes (System Preferences); one that keeps working may
  stay running (iTunes keeps playing).

##### Window Layering

- Each application and document window has its own layer; windows of different applications interleave. Bringing one
  forward doesn't disturb the others' order.
- Depth is by last access. Clicking an inactive document or choosing it from the Window menu brings only it, and open
  panels, forward. Dock icon click or Window > Bring All to Front brings all the application's windows forward, keeping
  their location, size and order.
- Panels are always in the top layer, visible only while their application is active, floating above its documents.

| Keys | Action |
|---|---|
| Command-` | Cycle forward through open document windows |
| Command-Shift-` | Cycle backward through open document windows |
| Control-F4 | Cycle through all windows (full keyboard access on) |
| Shift-Control-F4 | Cycle backward through all windows (full keyboard access on) |
| Command-W | Close the key window |
| Command-M | Minimise |

##### Main, Key, and Inactive Windows

- The main window is the frontmost document or application window, the focus of attention. The key window accepts
  input (keyboard, mouse, other); Command-W targets it. Usually the same window.
- They differ when another window takes input while the document keeps attention: an inspector, a Find dialog, the
  Fonts or Colors window (document main, other window key).
- Different main and key windows are told apart by their title bars (and toolbars); only the key window's title-bar
  controls have colour.
- Main and key windows are active: standard frame colour. Inactive windows (open, not in front) show a lighter frame.
  An active window that isn't key has active but clear controls.
- Key transparent panel: subtly reflective title bar, white title; non-key: darker title bar, light gray title.

##### Click-Through

- Click-through lets one click activate an item on an inactive window instead of a click to activate and a click to
  act. Efficient for closing or resizing inactive windows and copying or moving files, but can confuse a user who
  clicks by accident.
- It is not a property of a control class; the same control can disable it where its use is destructive or hard to
  reverse.
- In an inactive window, items without click-through appear disabled.
- Any subset of items may support it.
- Don't provide click-through for an item that is harmful with no cancel (Mail Delete), hard or impossible to cancel
  (Mail Send), dismisses a dialog without saying what happened (Save that overwrites and closes), or takes the user out
  of the current context (a new Finder column selection). Such a click brings the window forward and does nothing else.
- Click-through is fine for a command that asks for confirmation first, even a destructive one (Accounts delete user).
  Without confirmation, weigh how hard the action is to undo (Mail New: fine; Mail Delete: not).

##### Scrolling Windows

- Scroll bars view areas of a document or list larger than the window. Only active windows scroll. A window may have
  horizontal, vertical, both or no scroll bars; one with scroll bars has a resize control at the bottom right.
- Parts: scroll bar, scroller, scroll track, scroll arrows.
- Scroller size shows how much content is visible; its position shows where the visible part sits in the whole.
- All content visible: no scroller. Inactive windows show inactive scroll bars.
- In a single-view document window, no space between window edge and scroll bars.
- Dragging the scroller: fastest; content moves live.
- Scroll arrow click: moves one unit, set by the application (a line, a row or column); keep units the same size
  throughout a document.
- Click in the track: a windowful (default) or to the pointer, per Appearance preferences. A windowful is the window's
  height or width minus at least one unit of overlap (same as one arrow unit). Page Up and Page Down also move a
  windowful. Pressing in the track repeats until the scroller reaches the pointer or the button is released.
- Don't add controls to the scroll-bar area; more than one is hard to tell apart. Acceptable: a splitter bar and a
  status bar (current page). Put most features in menus; for more access consider a panel; elevate only frequent,
  high-value features.
- Panels short of space may use small or mini scroll bars; then all other controls in the content area use the same
  smaller size.
- Don't use a scroll bar where a slider belongs: sliders change settings; scroll bars only show the position of the
  visible part.

##### Automatic Scrolling

- The user controls scrolling most of the time. Scroll automatically when: an operation makes a new selection or moves
  the insertion point (find); the user types at a location not visible; the user drags past the window edge while
  extending a selection; the user acts on a selection that has been scrolled away (scroll to it first).
- Move only as much as necessary: if part of the selection shows, don't scroll; if one direction suffices, don't
  scroll in both.
- Show the selection in context; when it is too large to show whole, show some context rather than filling the window.

## What still holds

- A window or app frame always has a title and a consistent way to close; the title names the document or the
  current context, never a path.
- Toolbar items are the frequent subset of menu commands, ordered by frequency, importance or hierarchy, leading side
  first; every toolbar item has a menu equivalent.
- Scope and filter bars narrow what is shown; navigation between collections belongs in a sidebar, at most two levels
  deep.
- Bottom bars hold secondary actions on the content directly above them; never the most frequent commands.
- An unsaved-changes mark on the document's own frame; "untitled" naming without a "1".
- Restore a window's or view's last size, place and pane; check that the restored state fits the current screen.
- Main/key/inactive states: show clearly which window or region has input focus.
- Click-through rules map to clicks on an unfocused region: no destructive or irreversible action on the first click.
- Scrolling: page moves keep one unit of overlap; automatic scrolling moves as little as needed and shows context.
- Do not take: Aqua gray gradients, brushed metal, the blue source-list fill, capsule toolbar controls, proxy icons,
  drawers, the Dock, multi-monitor window placement and Command-drag of OS windows. These are the period's look or OS
  window management that a web app at 1440 px does not draw.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2009-windows-01 | Distinguish window types (document, application, panel, dialog) by behaviour, not only look. | adapt | In the web app the types are the main area, the side pane, popovers and dialogs; each has its own page. | app-shell, popover-dialog |
| 2009-windows-02 | Call panels "windows" in user-facing text and refer to windows by their title, not their type. | adapt | Help text names a region or dialog by its title, never by "panel" or "popover". | writing |
| 2009-windows-03 | Frame areas (title bar, toolbar, bottom bar) and body; toolbar and bottom bar optional. | adapt | Frame is top bar, optional page header toolbar row, optional bottom action row; body is the main area. | app-shell, top-bar |
| 2009-windows-04 | No frame material on the sides; body, toolbar and bottom bar run edge to edge. | adopt | Bars span the full width of their region. | app-shell |
| 2009-windows-05 | Drag a window from any frame area. | leave | outside the desktop-only scope; OS window dragging, not drawn by the app. | app-shell |
| 2009-windows-06 | Frame areas use a gray gradient; content views white on a light gray body. | leave | superseded by the current HIG: reference/apple-foundations/materials.md; flat surface tokens, no gradients. | surface |
| 2009-windows-07 | No brushed metal; move old windows to the unified look. | leave | superseded by the current HIG: reference/apple-foundations/materials.md; period style. | surface |
| 2009-windows-08 | Zero-width splitters between panes. | adapt | Panes meet at a 1 px divider; the resize handle is the divider's hit area, not a visible bar. | divider, app-shell |
| 2009-windows-09 | Every window and panel has a title bar so it can be moved, and a close button. | adapt | Every dialog and side pane has a title and a close button; moving is not offered. | popover-dialog, app-shell |
| 2009-windows-10 | Document window extras: scroll bars, minimise, zoom, proxy icon, title, resize control, toolbar control. | leave | outside the desktop-only scope; OS window chrome the web app never draws. | app-shell |
| 2009-windows-11 | A bottom bar holds controls that affect the window's contents; less important than toolbar controls. | adopt | A bottom action row in a region holds secondary actions for the content above. | app-shell, tool-page |
| 2009-windows-12 | A scope bar below the toolbar narrows a search or filters objects. | adopt | Filter row sits under the page header, above the table. | page-header, data-table |
| 2009-windows-13 | Every window has a title bar even without a title. | adapt | Every dialog has a visible title; the side pane has a header with its name. | popover-dialog |
| 2009-windows-14 | Document window shows the document name; application window the app name; panel a descriptive title. | adapt | Page header shows the object's name; the browser tab title is the page then the app. | page-header, writing |
| 2009-windows-15 | Change the title to reflect the current context when contents change. | adopt | Page title and browser tab title follow the selected view or pane. | page-header |
| 2009-windows-16 | Separate several title items with an em dash with a space either side. | adapt | Browser tab title: "Object — Section — App", em dash with spaces. | writing |
| 2009-windows-17 | Don't show pathnames in titles; use display names; show a path in the body with a path control. | adopt | Titles carry names; a location path is a breadcrumb in the page header. | page-header, writing |
| 2009-windows-18 | Only close, minimise and zoom (and the toolbar control) go in the title bar; no other controls. | leave | outside the desktop-only scope; the top bar is the app's own bar and holds app controls by design. | top-bar |
| 2009-windows-19 | Document and application windows always show active close and minimise; zoom if resizable. | leave | outside the desktop-only scope; OS window buttons. | app-shell |
| 2009-windows-20 | Panels show close, never an active minimise. | adapt | The side pane has a close button and nothing else in its header's button slot. | app-shell |
| 2009-windows-21 | Inactive title-bar buttons still show, inactive. | leave | outside the desktop-only scope; OS window buttons. | app-shell |
| 2009-windows-22 | Alerts and modal dialogs show no title-bar buttons. | adapt | An alert dialog has no close button; it closes by its buttons or Escape. A plain dialog keeps its close button. | popover-dialog |
| 2009-windows-23 | A dot in the close button marks unsaved changes. | adapt | An unsaved-changes mark (icon plus "Unsaved" word) beside the page title and on the tab title. | page-header, status-label |
| 2009-windows-24 | Proxy icon: drag the document as the file; dimmed when unsaved; Command-click shows the path menu. | leave | outside the desktop-only scope; file-system proxy of a native document window. | page-header |
| 2009-windows-25 | A toolbar gives immediate access to the most frequently used features. | adopt | The page header's action row holds the frequent actions. | page-header, tool-page |
| 2009-windows-26 | Any toolbar item is also available as a menu command. | adapt | Every header or toolbar action also appears in a menu or the command palette. | menu, page-header |
| 2009-windows-27 | Toolbars take toolbar-only controls; standard Aqua controls don't belong there. | adapt | Toolbar rows use the quiet (ghost) button and icon button variants, not form fields, except a search field. | button, page-header |
| 2009-windows-28 | Clicking a toolbar item acts immediately. | adopt | Toolbar buttons act on click; no confirmation step unless destructive. | button |
| 2009-windows-29 | A mode-switching toolbar item keeps its pressed (selected) state. | adapt | Pane switchers are tabs or nav items with the selected state. | tabs, nav-item |
| 2009-windows-30 | Provide a control and View menu commands to show and hide the toolbar. | leave | outside the desktop-only scope; customisable OS toolbars; the system's bars are fixed. | top-bar |
| 2009-windows-31 | Toolbar items may support click-through, for any subset. | adapt | See 2009-windows-96: a click on an unfocused region acts, except destructive or irreversible actions. | interaction |
| 2009-windows-32 | Preferences toolbars: items aren't menu commands and aren't customisable. | adopt | Settings pane switcher is fixed and not duplicated in menus. | tabs |
| 2009-windows-33 | Choose toolbar items from the user's mental model; include what most users need regularly, avoid rare items. | adopt | Header actions are the few frequent ones; the rest go in an overflow menu. | page-header |
| 2009-windows-34 | Put the highest-visibility items at the left: by frequency, importance, or hierarchy. | adapt | Leading side holds the object-level actions; the primary action sits last on the trailing side, per button. | page-header, button |
| 2009-windows-35 | Order items within logical subsets, then order the subsets by the same rule. | adopt | Toolbar actions in groups separated by a gap of --s4. | page-header, spacing |
| 2009-windows-36 | Logical order flips for right-to-left languages. | adapt | Use logical properties so toolbars mirror under rtl. | layout |
| 2009-windows-37 | Toolbar items as custom icon buttons or capsule controls. | leave | Dawid's rule: no pills or fully rounded shapes; icon buttons use the system's icon set and cut-corner shape. | button |
| 2009-windows-38 | Don't give system images new meanings (Action gear only for an Action menu). | adopt | One icon, one meaning; listed in the icon set. | icons |
| 2009-windows-39 | The default toolbar set fits the default window size. | adapt | At 1440 px all header actions fit on one row; narrower widths move the rest to an overflow menu. | page-header, layout |
| 2009-windows-40 | Users customise toolbar items and order; Customize Toolbar in the View menu. | leave | outside the desktop-only scope; customisable toolbars are not offered. | page-header |
| 2009-windows-41 | Show toolbar items with text labels by default; icon only or text only by choice. | adapt | Toolbar buttons show icon plus label; an icon-only button has a tooltip and an accessible name. | button, icons |
| 2009-windows-42 | Not every menu command gets a toolbar item. | adopt | | page-header |
| 2009-windows-43 | No app-specific contextual menu in a toolbar; use an Action menu for commands on a selection. | adapt | Commands on a selection go in a "More" menu button, not a right-click menu on the bar. | menu |
| 2009-windows-44 | A scope bar is usually hidden until a search starts. | adapt | The filter row is always shown above a filterable table; search results show their scope. | data-table |
| 2009-windows-45 | Scope bar holds a search field, scope buttons for locations and categories, and a save button. | adapt | Filter row holds search, segmented scope tabs and select filters; scope buttons are tabs with cut corners. | data-table, tabs |
| 2009-windows-46 | Filter rows below the scope bar add rules with buttons and text fields. | adopt | Added filter conditions show as rows under the filter row. | data-table, form |
| 2009-windows-47 | Use a scope bar instead of a Find window to keep focus on the window. | adopt | Search and filter in place, never a separate find dialog. | data-table |
| 2009-windows-48 | Use a scope bar only to narrow or filter; to navigate between collections use a source list. | adopt | Filters narrow a list; moving between collections is the nav bar's job. | nav-bar, data-table |
| 2009-windows-49 | Choose scope categories from the objects users work with and their attributes. | adopt | | data-table |
| 2009-windows-50 | Let users save their searches. | adopt | A saved filter becomes a named view in the nav bar. | data-table, nav-bar |
| 2009-windows-51 | A source list (sidebar) navigates or selects objects acted on in the main area; set off by a movable splitter. | adopt | The nav bar is the sidebar; its width is resizable by its divider. | nav-bar, app-shell |
| 2009-windows-52 | A primary source list is the only one in the window and always visible unless the user hides it. | adopt | One nav bar per app; it can be collapsed by the user. | nav-bar, app-shell |
| 2009-windows-53 | Primary source list has a blue background; secondary white. | leave | superseded by the current HIG: reference/apple-foundations/materials.md; the nav bar uses a surface token. | surface |
| 2009-windows-54 | Source lists have no column headers but can show group titles. | adopt | Nav bar groups take a caption-style group title in sentence case. | nav-bar, text-styles |
| 2009-windows-55 | A source list hides file-system locations behind app-specific containers. | adopt | Nav items name collections, never paths. | nav-bar |
| 2009-windows-56 | Include a source list when navigation is primary, collections matter, or a hierarchy helps. | adopt | | nav-bar |
| 2009-windows-57 | A source list holds only controls that organise its data. | adopt | No form controls in the nav bar; only items, group titles and an add action. | nav-bar |
| 2009-windows-58 | Disclosure triangles reveal a further level in a source list. | leave | Dawid's rule: no chevrons for expand and collapse; a group opens by clicking its header. | nav-bar |
| 2009-windows-59 | No more than two levels of hierarchy in a source list; deeper: a second list or a browser view. | adopt | Nav bar has at most two levels; deeper structure moves into the main area. | nav-bar |
| 2009-windows-60 | Let users customise a source list's contents. | adapt | Users can pin and reorder items in a "Pinned" group; the app's own groups are fixed. | nav-bar |
| 2009-windows-61 | Add, remove and info controls for source list items go in the bottom bar below it, or as gradient buttons at its foot. | adapt | An add action sits at the foot of the nav bar group; no gradient buttons. | nav-bar |
| 2009-windows-62 | Bottom bars use the same frame surface as the toolbar. | adapt | A bottom action row uses the same surface token as the top of its region, with a 1 px divider above. | surface, divider |
| 2009-windows-63 | Bottom bars take only regular or small rectangular toolbar controls; no icon buttons, capsule or custom controls. | adapt | Bottom rows use small quiet buttons; one size per row. | button |
| 2009-windows-64 | Don't redefine system images in bottom bars. | adopt | | icons |
| 2009-windows-65 | Bottom bars are not for the most frequently used commands; users look at the top more. | adopt | Frequent actions go in the page header, not a bottom row. | page-header, tool-page |
| 2009-windows-66 | Bottom bars aren't customisable; choose a set neither too general nor too specific. | adopt | | tool-page |
| 2009-windows-67 | Bottom-bar controls use simple icons or a short text label; prefer system images. | adopt | Icons from the system set; a label beside each. | icons |
| 2009-windows-68 | Every bottom-bar item is also a menu command; no contextual menus in bottom bars. | adapt | Bottom-row actions also appear in the region's More menu or the command palette. | menu |
| 2009-windows-69 | Bottom bar height: 32 px for regular controls, 22 px for small. | adapt | Bottom action row height 40 px comfortable, 32 px compact, matching row density. | layout, app-shell |
| 2009-windows-70 | Drawers slide out from a parent window for controls used often but not always. | leave | outside the desktop-only scope; no child windows; the side pane serves this. | app-shell |
| 2009-windows-71 | Drawers vs sheets: a sheet is modal; with a drawer the parent stays usable. | adapt | The side pane is nonmodal; a dialog is modal. | app-shell, popover-dialog |
| 2009-windows-72 | Don't use a drawer to navigate hierarchy; use a source list. | adopt | The side pane never holds navigation; the nav bar does. | app-shell, nav-bar |
| 2009-windows-73 | A drawer keeps its open state and size across activation and reopening. | adapt | The side pane remembers open state and width per user. | app-shell |
| 2009-windows-74 | A drawer is part of its parent: don't dim it when the parent has focus; include it in the Tab order. | adapt | The side pane is never dimmed; it follows the main area in keyboard order. | app-shell, accessibility |
| 2009-windows-75 | Open a window on double-click, Open, New, or clicking the Dock icon with none open. | leave | outside the desktop-only scope; OS launch paths. | app-shell |
| 2009-windows-76 | Changeable-pane windows reopen in their previous pane during a session and return to defaults after quit; show the last-selected pane when all panes are visible. | adapt | A page with tabs reopens on the last tab while the session lasts; the URL holds the tab. | tabs |
| 2009-windows-77 | Non-document app windows take the application name as title. | adopt | The top bar shows the app name. | top-bar |
| 2009-windows-78 | New documents are "untitled", lowercase; then "untitled 2"; no "1"; numbering restarts when all are gone; no punctuation; never blank. | adapt | New unnamed objects are "Untitled", "Untitled 2" (sentence case per writing); never blank, never "1". | writing |
| 2009-windows-79 | Window position rules: centred, 20 px cascade, visual centring with Y and 2Y, Dock avoidance, multi-monitor placement. | leave | outside the desktop-only scope; OS window placement. | app-shell |
| 2009-windows-80 | Keep the user's size and location next time; don't change the file's date stamp for a move. | adapt | Remember region widths and collapsed state per user; layout changes never mark the object edited. | app-shell |
| 2009-windows-81 | Check a restored size fits the current display; keep location, shrink size, else fall back. | adapt | Restored pane widths are clamped to the current window width and the regions' minimums. | app-shell, layout |
| 2009-windows-82 | Command-drag moves an inactive window without activating it; never move a window out of reach. | leave | outside the desktop-only scope; OS window moving. | app-shell |
| 2009-windows-83 | Set minimum and maximum window size from display and interface constraints. | adapt | Min and max widths for nav bar, side pane and dialogs as tokens. | layout, app-shell |
| 2009-windows-84 | Standard state: not as large as possible; best size for the content. | adapt | Reading content keeps --measure; extra width becomes margin, not longer lines. | layout, text-styles |
| 2009-windows-85 | Resize from the lower-right corner, top-left stays, contents shown live. | adapt | Pane dividers resize live; nothing else moves. | app-shell |
| 2009-windows-86 | A change of at least 7 px becomes the user state; zoom toggles standard and user states. | leave | outside the desktop-only scope; OS zoom button. | app-shell |
| 2009-windows-87 | Minimise into the Dock; Dock clicks bring windows forward or open a new one. | leave | outside the desktop-only scope; the Dock. | app-shell |
| 2009-windows-88 | Close with File > Close, Command-W or the close button. | adapt | Close buttons on dialogs and the side pane; Escape closes the topmost; Command-W is left to the browser. | popover-dialog, accessibility |
| 2009-windows-89 | On close: decide about unsaved data and store position and size. | adopt | Leaving a page with unsaved edits asks first; region sizes are stored. | form, app-shell |
| 2009-windows-90 | Non-document apps quit when the main window closes unless they keep working. | leave | outside the desktop-only scope; application lifecycle. | app-shell |
| 2009-windows-91 | Window layering by last access; panels float in the top layer of their app. | leave | outside the desktop-only scope; OS window layering; the system's levels are in elevation. | elevation |
| 2009-windows-92 | Command-` and Command-Shift-` cycle document windows; Control-F4 cycles all. | leave | outside the desktop-only scope; OS window cycling. | accessibility |
| 2009-windows-93 | Main and key windows: the key window takes input and is shown distinctly from the main and inactive windows. | adapt | The region with keyboard focus shows the focus ring on the focused item; nothing else dims. | interaction, accessibility |
| 2009-windows-94 | Only the key window's title-bar controls have colour; inactive frames lighter. | leave | outside the desktop-only scope; OS window states. | interaction |
| 2009-windows-95 | Transparent panel key and non-key looks (reflective bar, white or gray title). | leave | dark theme only; HUD look. | surface |
| 2009-windows-96 | Click-through: one click acts on an inactive window; not a property of a control class. | adapt | A click on an unfocused region acts at once; focus moves there too. | interaction |
| 2009-windows-97 | No click-through for harmful uncancellable, irreversible, silently dismissing or context-changing actions; that click only brings the window forward. | adapt | Destructive actions always confirm or offer undo, so a stray click is never final. | interaction, button |
| 2009-windows-98 | Click-through is fine where the command confirms first; otherwise weigh how hard it is to undo. | adopt | | interaction |
| 2009-windows-99 | In an inactive window, items without click-through look disabled. | leave | outside the desktop-only scope; OS inactive windows; the web app has no inactive state. | interaction |
| 2009-windows-100 | Only active windows scroll; scroll bars with scroller, track and arrows. | leave | outside the desktop-only scope; native scroll bars are the browser's. | layout |
| 2009-windows-101 | Scroller size shows the visible share; no scroller when all content shows. | adopt | Use native scroll bars; never fake them. | layout |
| 2009-windows-102 | No space between a single-view window edge and its scroll bars. | adopt | A scrolling table or list runs to its region's edge; the scroll bar sits on that edge. | layout, data-table |
| 2009-windows-103 | Arrow scrolls one unit; units the same size through a document. | adopt | Rows of one density per table so scrolling steps are even. | data-table, layout |
| 2009-windows-104 | A page scroll (track click, Page Up, Page Down) moves a windowful minus one unit of overlap. | adopt | Keep the browser default; sticky headers set `scroll-padding-top` so a page move keeps a row of overlap. | layout |
| 2009-windows-105 | Don't add controls to the scroll-bar area; a splitter or status bar is acceptable. | adopt | | layout |
| 2009-windows-106 | Put most features in menus; elevate only frequent, high-value features to the primary interface. | adopt | | menu, page-header |
| 2009-windows-107 | Small or mini scroll bars in tight panels; then all controls in that area use the same size. | adapt | One control size per region; compact density applies to a whole region. | layout |
| 2009-windows-108 | Don't use a scroll bar as a slider; sliders change settings. | adopt | | form |
| 2009-windows-109 | Scroll automatically to show a new selection, typed input off screen, an extending drag past the edge, or a selection before acting on it. | adopt | Find, keyboard moves and new rows scroll into view with `scrollIntoView({block: "nearest"})`. | interaction, data-table |
| 2009-windows-110 | Auto-scroll only as much as needed: none if part shows; one direction if enough. | adopt | `block: "nearest"`. | interaction |
| 2009-windows-111 | Show an auto-scrolled selection in context; for large selections show context rather than filling the window. | adopt | Keep a row of context above a revealed row. | interaction, data-table |
