---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Macintosh Human Interface Guidelines (1992): Windows"
document: "Macintosh Human Interface Guidelines (1992)"
source: https://aresluna.org/ui-style-guides/Apple%20historic/Macintosh%20Human%20Interface%20Guidelines%20%281992%29.pdf
pdf_pages: "155-198"
printed_pages: "131-174"
chapters: [Windows]
read: in full
guide_pages: [app-shell, principles, interaction, surface, colour, panel, accessibility, popover-dialog, motion, writing, page-header, elevation, tool-page, layout, chart, status-label, menu, data-table, text-field, text-styles, reading-page, divider]
---

# Macintosh Human Interface Guidelines (1992): Windows

## Chapter structure

Chapter 5 covers document windows and utility windows: how the frame looks, how people work with windows, where
windows open and how they relate to each other. Dialog and alert boxes get one section on stacking and position and
are left to Chapter 6. It has two main parts. "Window Appearance" covers document window controls, colour in windows
and utility windows. "Window Behaviors" covers the active window, opening windows, display order, window positions
(single screen, multiple screens, dialog and alert positions), closing, moving, sizing, scrolling (scroll bars,
arrows, gray area, scroll box), automatic scrolling, the zoom box, and splitting a window into panes. PDF page 198 is
blank.

Figures are labelled screenshots and diagrams (Figures 5-1 to 5-42): window parts, colour windows, utility windows,
stacking orders, position diagrams on 13-inch and 19-inch screens and multiple monitors, scroll bar parts, scrolling
sequences and split bar sizes. Several are wrong-way examples with captions such as "Don't show a selection in an
inactive window", "Too many controls in the scroll bar" and "A window displayed across two screens". Rules are in
prose, with a bulleted list of the four cases for automatic scrolling. There are no tables.

## Rules

### Windows

#### Introduction (printed 132-133)

- A window is a view into the document. If the document is larger than the window, the window shows a portion of it.
- Generally there is only one window per document. Multiple windows for one document confuse the relationship of
  windows to icons ("which window do I close to close the document?"). Give multiple views by splitting the window or
  by adding utility windows.
- There are conventions for opening, closing, moving, sizing, scrolling and zooming windows, so people know how to
  control windows in any application.
- Manipulating a window gives immediate visual feedback: a dotted outline follows a moving window; opening and closing
  show an illusion of the action. The user is in control and directly manipulates the window.
- Implementation is in *Inside Macintosh: Macintosh Toolbox Essentials*.

#### Window Appearance (printed 134)

- The Window Manager draws the frame; the application decides the content area. Windows are usually, but not
  necessarily, rectangles.

#### Document Window Controls (printed 134-135)

- Standard document windows have a title bar, size box, close box, zoom box and scroll bars (Figure 5-2).
- Windows look the same from black-and-white to 24-bit colour displays. On colour monitors, colours and grays are
  added to the frame and to the controls people interact with (scroll boxes and arrows, zoom, close and size boxes).
- The content area stays white on all systems and the contents stay black and white unless the user assigns colour.

#### Use of Color in Windows (printed 135-137)

- Colour distinguishes the active window and makes frame controls more apparent. Scroll bars and the title bar's
  racing stripes are gray; close, size, zoom and scroll boxes are coloured.
- Inactive window borders are gray and recede; the active window's black frame shows it is in front.
- Use the standard window definition and control definition functions so windows match the system; a custom window
  uses the standard window colour table.
- Users can change frame colours in the Color control panel; the standard colour table keeps your colours consistent
  with that choice. The Palette Manager can attach a palette to a window (Toolbox detail).

#### Utility Windows (printed 137-138)

- A utility window is a small accessory window with extra tools or controls, such as a tool palette or text
  attributes. Utility windows float on top of document windows; several can be open at once.
- A utility window works from the active document window in one click: the user does not click once to activate it
  and again to choose.
- Use a utility window for controls or settings that affect the active window, to keep very important controls or
  information at hand during a task.
- Don't use a utility window when a modeless dialog box (set and close) or controls on the window frame would do:
  utility windows take screen space, which matters most on small screens.
- Whenever your application is in the background, hide all utility windows.
- Most utility windows have no title. The standard drag region at the top is 11 pixels high. A utility window title bar
  with a title is at least 19 pixels high, the height of a document title bar (a smaller one cannot be localized where
  the system font is never smaller than 12 points). Fill it with a 25 percent pattern; no racing stripes.
- A utility window may have a close box and a zoom box; if so, they behave as standard.
- When a document window and a utility window both accept text, make it clear where typing will go, for example a
  secondary selection (outlined text, or gray on colour) in the inactive area. Text entry in a utility window is hard
  to manage; if people are confused about where text will appear, use a modeless dialog box instead (Figure 5-7,
  "Make it clear where text will appear").

#### Window Behaviors (printed 139)

- Document windows give immediate feedback for every action: opening, closing, changing the view.

#### The Active Window (printed 139-141)

- People interact with only one application at a time, the active application; its small icon marks the Application
  menu.
- There is only one active window at a time. It is frontmost and visually distinct: racing stripes in the title bar
  and visible frame controls; on colour screens the scroll bar controls are coloured.
- Update the controls of your frontmost window, such as scroll bars, whenever the user switches to your application.
- All other windows are inactive. Things can happen in them, but only the active window interacts with the user: Save
  affects only the active window.
- The user activates a window by clicking anywhere in its content or frame; it comes to the front.
- A click in an inactive window activates it and makes no other change. To select, the user clicks again. This
  protects an existing selection.
- When a window is reactivated, reinstate it exactly: same scroll position, same selection highlighted.
- Avoid flashing or other visual disturbance when updating windows.
- When a window becomes inactive, the close, zoom and size boxes, scroll box and title stripes disappear. Don't show the
  scroll bar controls in an inactive window; keep the outline of the scroll bar area.
- Don't display a selection in an inactive window; people cannot tell where the next action takes effect. A secondary
  selection (outline in black and white, gray on colour) may mark where a selection is (Figure 5-9, "Don't show a
  selection in an inactive window").

#### Opening Windows (printed 141-143)

- Windows open by double-clicking a document icon in the Finder, choosing a file in a standard file dialog box, New,
  Open, or a command that shows a dialog box.
- Title a new window "untitled", in lowercase. A second new window opened without saving the first is "untitled 2",
  with a space before the number; keep adding one while new windows open without saving the numbered ones.
- Add numbers only when more than one untitled window is open. If the user saves the first window, the next new one is
  "untitled" again.
- Never capitalize the word untitled: it makes the window look named and discourages saving under a meaningful name.
- Don't number the first new window with the numeral one.
- Don't add punctuation of any kind to untitled window titles.
- When the user opens an existing document, the window title is the document's name as it appears under its Finder
  icon. The document name and window name must match at all times.

#### Window Display Order (printed 143-146)

- Windows sit in a hierarchy of layers; each application has its own stack.
- Document windows and modeless dialog boxes are the lowest layer. A modeless dialog box follows the same ordering as
  document windows, opening on top as if it were a new document window; the order holds until the user activates
  another.
- Floating windows (utility windows, palettes) sit above document windows and modeless dialog boxes.
- A modal or movable modal dialog box sits above all modeless and utility windows.
- Windows beneath a modal dialog box are frozen and inactive; Command-drag moves them one by one (still inactive) so
  the user can see their contents. Under a movable modal dialog box the user moves the dialog box instead.
- The user cannot switch applications while a fixed-position modal dialog box is up; only a movable modal dialog box
  allows switching without dismissing it.

#### Window Positions (printed 146-147)

- Decide where each window opens and how big, from the kind of window, the other open windows, and how its content
  relates to them.
- Once the user changes a window's initial size or location, keep the user's preferred size and position.

#### The Default Position on a Single Screen (printed 147-148)

- Open a new document window in the upper-left corner of the screen; each further new window below and to the right of
  the one before.
- Before closing a window, check whether its size or position changed. Save positions and reopen windows where the user
  left them.
- If a user opens, moves and closes a document without other changes, save the new position but don't change the
  document's date stamp. If size and position did not change, don't save the position.
- Before reopening, check that the saved size and state suit the current monitor or monitors (a document from a
  full-page display opened on a 13-inch monitor opens sized for the smaller screen, not necessarily at the saved size).
- Figure 5-16 ("The standard window position on two sizes of screens", PDF 172) prints no values or measurements:
  it shows the window at the upper left, just below the menu bar, on a 19-inch and a 13-inch screen.

#### The Default Position on Multiple Screens (printed 148-150)

- Open the first new window in the upper-left of the screen with the menu bar. If the user doesn't move it, open each
  further window below and to the right of the one before.
- If the user moves the window, open further windows on the screen holding the largest portion of the frontmost window,
  to its lower right when there is room, else from that screen's upper-left corner.
- Keep placing windows on the screen where the user is working.
- Figure 5-17 ("The standard window position on multiple screens", PDF 173) prints no values: it shows the new window
  on the second screen, to the lower right of its predecessor, which the user dragged there from the menu bar screen.
- A window's initial position must always be on a single screen, never across screens of different depths and
  resolutions (Figure 5-18). The user may still place it across screens.

#### Dialog Box and Alert Box Positions (printed 150-152)

- Open dialog and alert boxes on the screen where the user is working.
- On one monitor, centre the box horizontally with one-fifth of the vertical desktop area (not counting the menu bar)
  above it and the rest below.
- A box about a specific document opens relative to that document window, with one-fifth of the document visible above
  it: it shows the relationship and sits near the user's focus.
- With several monitors, open the box on the screen where the user's attention is (a find-and-replace box on the
  screen with the text document, not necessarily the menu bar screen), again with one-fifth of the document above.

#### Closing a Window (printed 152-154)

- People close a window with Close in the File menu, Command-W, or the close box.
- The application decides the visual effect (retreat into an icon, or simply disappear).
- On close, the application does something with the user's data, most often saving it and showing it again when the
  document reopens; store the window's last position and size and reopen with them.
- If the content changed, show the save changes alert box (Figure 5-23). Also store the user state (size and position)
  and whether the window was in the standard or user state.
- If only the window was moved, resized or zoomed, save the window state without the save changes alert and without
  changing the date stamp. The document reopens with the same content, size and position.

#### Moving a Window (printed 154-155)

- The user moves a window by dragging its title bar. A dotted outline follows the pointer; on release the window and
  its contents appear at the new place. Moving doesn't change the document's appearance.
- Moving an inactive window makes it active. Command-drag moves it without activating it or changing stacking order.
- Never let users move a window to a place from which they cannot move it back; don't allow a window to go completely
  off the screen.

#### Changing the Size of a Window (printed 156-157)

- The application sets the minimum and maximum window size, based on the physical display size; with several
  monitors, on the combined screen space arranged in the Monitors control panel.
- The user resizes with the size box in the lower-right corner, if the window has one. A dotted outline follows; the
  upper-left corner stays anchored and the lower-right corner follows the pointer. On release, redraw the window in the
  outline's shape.
- Resizing changes only how much of the document is visible; it doesn't move the upper-left corner or change what is
  still showing.
- Exception: commands that by definition change the view, such as Reduce to Fit; after one, resizing rescales the view.

#### Scrolling a Window (printed 158)

- Scroll bars change which part of a document a window shows. Only the active window can be scrolled.

#### Scroll Bars (printed 158-163)

- A scroll bar is a light gray rectangle with an arrow in a box at each end. A vertical scroll bar runs on the right of
  the window, a horizontal one along the bottom. Inside is the scroll box; the rest is the gray area.
- A scroll bar stands for one dimension of the whole document; the scroll box shows where the visible part sits in the
  whole.
- Clicking an arrow or the gray area moves the document and the scroll box with it; dragging the scroll box and
  releasing moves the document.
- If the document is no larger than the window, the scroll bars are inactive: outlined, no gray area, no scroll box,
  hollow arrows. In an inactive window show only the scroll bar's outline.
- A document of fixed size smaller than the window's maximum may show a gray background between its edge and the
  frame when scrolled to the right or bottom edge, so people see the content area is fixed (Figure 5-31).
- Don't add many controls to the scroll bar region; it is used often. One control, such as a split bar at the top of
  the vertical scroll bar, is fine; more than one makes controls hard to tell apart and to hit.
- A status bar at the left of the horizontal scroll bar is not intrusive: little space, useful information, scroll bar
  barely shortened. A page indicator there and a split bar in the vertical bar are acceptable additions (Figure 5-32).
- A page number inside the scroll box can show position as the document scrolls.
- Put most features in menus as commands; for more direct access use a utility window such as a palette with buttons,
  not more scroll bar controls (Figure 5-33, "Too many controls in the scroll bar").

#### Scrolling With the Scroll Arrows (printed 163)

- Clicking or pressing an arrow shows more of the document in that direction; the document seems to move the other way
  ("Show me more of the document that's hidden in this direction"). Pressing scrolls continuously.
- The scroll box moves in the arrow's direction and keeps showing the approximate position.
- Each click moves one unit; the application sets the unit (a line in a word processor, a row or column in a
  spreadsheet). Use units of one size throughout a document for smooth scrolling.

#### Scrolling With the Gray Area (printed 164)

- Clicking the gray area advances by a windowful toward the click; pressing shows consecutive windowfuls until release
  or until the scroll box reaches the pointer.
- A windowful is the window's height or width minus at least one unit of overlap (the scroll-arrow unit), to keep
  context.
- Page Up and Page Down also move by a windowful.

#### Scrolling by Dragging the Scroll Box (printed 164-165)

- The scroll box's place in the bar matches the visible part's place in the document (halfway down shows about halfway
  through). Dragging it to the top shows the beginning, to the bottom the end; it is the fastest way across a long
  document.
- If the pointer leaves the scroll bar during a drag by a little more than the scroll box's width, the box snaps back;
  releasing there scrolls nothing. Moving back into the bar with the button held resumes tracking. This tracking is
  standard for controls in general, such as buttons, checkboxes and radio buttons.

#### Automatic Scrolling (printed 166-167)

Most of the time the user controls scrolling. The application must scroll in four cases:

- An operation makes a new selection or moves the insertion point (a found string, the insertion point after a paste):
  scroll to show it.
- Typing at the edge of the window: scroll to show the new information; don't record it out of view. A word processor
  scrolls a line, a database or spreadsheet a field; graphics applications show a whole object when possible. Otherwise
  tune the amount to redraw speed: fast enough to be useful, not so fast people get lost.
- Dragging past the window edge to extend a selection: scroll in the pointer's direction, at the scroll-arrow rate,
  optionally faster as the pointer moves farther from the edge.
- An operation on a selection that was scrolled out of view: scroll to show it before acting.

Rules for every automatic scroll:

- Avoid unnecessary scrolling; move the document only as much as needed. If part of the selection is showing, don't
  scroll, unless the hidden part matters more (typed characters at the end of a large selection must be shown).
- If one orientation is enough to reveal the selection, don't scroll in both.
- Show context on either side of a selection when possible; place a selection near the middle of the window rather
  than against a corner; for a selection too large to fit, show some context next to it rather than filling the window.

#### The Zoom Box and Window Behavior (printed 168-170)

- The application sets a window's standard state (initial size and position); the user's own size and place is the
  user state. The zoom box toggles between them.
- The user must drag or resize a window at least seven pixels to change the user state.
- Never assume the standard state is as large as the screen; screens are often larger than the most useful window
  size. Use screen-sized windows only when they make sense.
- A word-processing document's standard width is the page width or the screen width, whichever is smaller (leave room
  on the right of large monitors so desktop icons stay visible); its height is the screen height or page length,
  whichever is smaller.
- Zooming to the standard state moves the window as little as possible and keeps it on screen.
- With several monitors, the standard state is on the monitor holding the largest portion of the window, and always
  fully on one screen.
- The user can't change the standard state; the application may (for example to fit a page width set in Page Setup).
- Open a window in its last state when possible, fitted to the current screen; don't open a window off the user's
  screen.

#### Splitting a Window (printed 170-171)

- A split bar lets people see different parts of a document at once. It is a control five pixels high, as wide as the
  scroll bar, inside the scroll bar. Dragging it divides the document into separately scrolling window panes, with a
  split line between them; leave a one-pixel space between the two lines of the split line.
- Uses: opening and conclusion of a document side by side, include statements and routines in code, copy and paste
  between parts.
- Drag the split bar to where the new pane begins; drag it to within three pixels of the top or right of the scroll bar
  to remove the pane.
- The split bar is large enough to point at accurately but not so large that it draws attention (Figure 5-41).

#### Window Pane Behavior (printed 172-173)

- Put the split bar at the top of the vertical scroll bar or the left of the horizontal one, or both.
- An outline of the split line follows the pointer while dragging; release splits the window there and divides the
  scroll bar into one per pane.
- Panes usually scroll independently across the split and together along it: after a horizontal split each pane has
  its own vertical scroll bar and the horizontal scroll bar is shared (locked).
- Content hidden by the new split line or scroll bar moves down so it stays visible, by the split line's height plus
  some space.
- Shift-click in another pane extends a selection where the same data appears; dragging to extend scrolls the pane
  automatically as a whole window would.
- Save and restore split line positions and pane contents when a split document is closed.

#### One Split per Orientation (printed 173)

- You may allow only one split per window; panes are then locked in the split's direction and independent across it.

## What still holds

- One window (or view) per document; give other views by splitting the view or adding a supporting pane, not by
  opening duplicates.
- Only one active place at a time, clearly marked; no selection shown where input will not go.
- Reactivating a view restores it exactly: scroll position and selection.
- The window or view title is the document's name and always matches it.
- Remember and restore the size, position, panes and scroll the user chose; fit them to the current window.
- Floating supporting surfaces sit above documents and below modal dialogs; one modal at a time.
- Never let a surface go where it cannot be brought back; nothing opens off screen or across a boundary.
- Resizing shows more or less content; it does not rescale or move what is showing.
- The automatic scrolling rules (scroll to the new selection, only as much as needed, one orientation, context around
  it) carry over unchanged.
- A windowful scroll keeps at least one unit of overlap; arrow units are constant.
- Control tracking: a press that leaves a control and is released outside it does nothing.
- Don't crowd controls into scroll areas; put features in menus or a supporting pane.
- Not taken: the period's drawn frame (racing stripes, 25 percent patterns, gray scroll bars, dotted drag outlines,
  colour-table frames), the zoom box, multi-monitor placement and Command-drag of background windows, which the OS
  window manager owns today.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1992-windows-01 | A window is a view into a document; larger documents show a portion | adopt | The main area is the view; it scrolls the document | app-shell |
| 1992-windows-02 | One window per document; give more views by splitting or a supporting window, not duplicate windows | adapt | Items open in the side pane or a split of the main area; "Open in new window" only as a command (app-shell-59) | app-shell |
| 1992-windows-03 | Shared conventions for opening, closing, moving, sizing, scrolling and zooming windows | adopt | Same behaviour on every page of every app | principles |
| 1992-windows-04 | Immediate visual feedback when manipulating windows; the user feels in control | adopt | Every state change shows at once (interaction states) | principles, interaction |
| 1992-windows-05 | Standard frame parts: title bar, size box, close box, zoom box, scroll bars | leave | outside the desktop-only scope; the OS draws the window frame and its controls (app-shell-57) | app-shell |
| 1992-windows-06 | Frame colours and grays for controls; white content area, black-and-white contents | leave | superseded by the current HIG: reference/apple-foundations/materials.md; surfaces and colour roles come from the current notes | surface, colour |
| 1992-windows-07 | Colour marks the active window; inactive frames gray and recede | adapt | The focused region shows the focus ring and accent for the current place; nothing else changes colour (colour owns the accent's uses) | colour, interaction |
| 1992-windows-08 | Use the standard window colour table so user-chosen frame colours stay consistent | leave | outside the desktop-only scope; Color control panel and Toolbox colour tables | colour |
| 1992-windows-09 | A utility window holds tools or settings for the active document and floats above it | adapt | The side pane holds supporting controls beside the main area; a popover for a few controls (popover-dialog-23, popover-dialog-87) | app-shell, panel |
| 1992-windows-10 | A utility window acts on one click; no click to activate first | adopt | Controls in the side pane and popovers act on the first click | interaction |
| 1992-windows-11 | Don't use a utility window when a modeless dialog or frame controls would do; it takes screen space | adapt | Prefer controls in the page header or an existing region before opening the side pane | app-shell |
| 1992-windows-12 | Hide utility windows while the application is in the background | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; popover-dialog-87 gives the side pane this job and it stays in the page | app-shell |
| 1992-windows-13 | Utility drag region 11 px; titled utility title bar at least 19 px; 25 percent pattern; no racing stripes | leave | superseded by the current HIG: reference/apple-foundations/materials.md; period frame metrics, side pane header owned by app-shell | panel |
| 1992-windows-14 | Utility window close and zoom boxes behave as standard | adapt | The side pane always has a close button (popover-dialog-79) | panel, app-shell |
| 1992-windows-15 | When two areas accept text, make clear where typing goes; mark the inactive one with a secondary selection | adopt | Only the focused field shows the caret and focus ring | interaction, accessibility |
| 1992-windows-16 | If people are confused where text goes in a utility window, use a modeless dialog instead | adapt | Typing goes in the main area or a dialog; popover content is direct controls (popover-dialog-89) | popover-dialog |
| 1992-windows-17 | Only one active window at a time, frontmost and visually distinct | adapt | One focused region at a time, shown by the focus ring | accessibility, interaction |
| 1992-windows-18 | Update the frontmost window's controls when the user switches back to the app | adopt | Data and states refresh when the page becomes visible | app-shell |
| 1992-windows-19 | Commands such as Save affect only the active window | adopt | Commands act on the current page or selection | interaction |
| 1992-windows-20 | A click in an inactive window activates it without changing the selection | leave | outside the desktop-only scope; the OS handles window activation clicks | interaction |
| 1992-windows-21 | On reactivation restore scroll position and selection exactly | adopt | app-shell-62 | app-shell |
| 1992-windows-22 | Avoid flashing or visual disturbance when updating a window | adopt | Updates replace content in place; nothing flashes or shifts | motion, interaction |
| 1992-windows-23 | Inactive windows hide frame controls and scroll bar controls, keep the scroll bar outline | leave | outside the desktop-only scope; OS-drawn frames and scroll bars | app-shell |
| 1992-windows-24 | Don't show a selection in an inactive window; a secondary selection may mark it | adapt | A selection in an unfocused region keeps a quieter selected look than the focused one | interaction |
| 1992-windows-25 | Windows open from Finder, standard file dialogs, New, Open or a command | leave | outside the desktop-only scope; OS file launching | app-shell |
| 1992-windows-26 | New window title "untitled" in lowercase; "untitled 2" with a space for the next | adapt | A new unnamed item is "Untitled", then "Untitled 2" (file-management-09 sets "Untitled") | writing |
| 1992-windows-27 | Number untitled windows only when more than one is open; reset after saving the first | adopt | | writing |
| 1992-windows-28 | Never capitalize untitled | leave | superseded by the current HIG: reference/apple-foundations/file-management.md; the default title is "Untitled" | writing |
| 1992-windows-29 | Don't number the first new window with one | adopt | | writing |
| 1992-windows-30 | No punctuation in untitled window titles | adopt | | writing |
| 1992-windows-31 | The window title is the document's name and always matches it | adopt | The page header title is the item's own name | page-header, writing |
| 1992-windows-32 | Windows sit in layers: documents and modeless dialogs lowest, floating windows above, modal dialogs on top | adapt | The four elevation levels: page, side pane and popover, dialog at --depth-overlay | elevation |
| 1992-windows-33 | A modeless dialog opens on top like a new document window | adapt | Modeless supporting content opens in the side pane | app-shell |
| 1992-windows-34 | Windows under a modal dialog are frozen; Command-drag moves them | leave | outside the desktop-only scope; OS window dragging | popover-dialog |
| 1992-windows-35 | Under a movable modal dialog the user moves the dialog to see behind it | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; dialogs are centred and not moved (popover-dialog-27) | popover-dialog |
| 1992-windows-36 | No switching applications under a fixed modal dialog; movable modal allows it | leave | outside the desktop-only scope; OS application switching | popover-dialog |
| 1992-windows-37 | Decide each window's place and size from its kind and the windows around it | adapt | Each surface has a fixed place: dialog centred, popover at its control, side pane at the right | popover-dialog, app-shell |
| 1992-windows-38 | Keep the user's preferred size and position once changed | adopt | The side pane width the user drags is kept (app-shell-22) | app-shell |
| 1992-windows-39 | New document windows open at the upper left, each further one below and right | leave | outside the desktop-only scope; OS window placement | app-shell |
| 1992-windows-40 | Save window positions and reopen where the user left them | adopt | app-shell-62: page, scroll, open pane and selection restored | app-shell |
| 1992-windows-41 | Saving only a window position doesn't change the document's date stamp | adopt | View state changes never mark an item as modified | tool-page |
| 1992-windows-42 | Don't save position if size and position didn't change | adopt | | app-shell |
| 1992-windows-43 | Before reopening, fit the saved size to the current screen | adapt | Restored pane widths clamp to the current window width | app-shell, layout |
| 1992-windows-44 | Multi-monitor window placement on the menu-bar screen or the screen with the frontmost window | leave | outside the desktop-only scope; multiple monitors are the OS's | app-shell |
| 1992-windows-45 | A window's initial position is always on a single screen | leave | outside the desktop-only scope; multiple monitors | app-shell |
| 1992-windows-46 | Open dialog and alert boxes where the user is working | adopt | Dialogs open over the current window | popover-dialog |
| 1992-windows-47 | Centre dialogs horizontally with one-fifth of the vertical space above | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; dialogs are centred in the window (popover-dialog-27) | popover-dialog |
| 1992-windows-48 | A document's dialog opens relative to its window with one-fifth of the document above | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; centred (popover-dialog-27) | popover-dialog |
| 1992-windows-49 | Close with Close, Command-W or the close box | adapt | A surface closes by its close button or Escape; Ctrl+W belongs to the browser or OS | popover-dialog, app-shell |
| 1992-windows-50 | The application decides the close effect: retreat into an icon or disappear | adapt | Exit transition from motion tokens | motion |
| 1992-windows-51 | On close, keep the user's data and the window's position and size | adapt | Work is saved automatically (file-management-03); view state restored (app-shell-62) | tool-page, app-shell |
| 1992-windows-52 | Show the save changes alert when content changed on close | adapt | With autosave there is nothing to ask; a dialog with unsaved input asks to discard (popover-dialog-54) | popover-dialog |
| 1992-windows-53 | Save window state without asking when only the window changed | adopt | View state is saved silently | app-shell |
| 1992-windows-54 | Move by dragging the title bar with a dotted outline | leave | outside the desktop-only scope; OS window moving | app-shell |
| 1992-windows-55 | Moving an inactive window activates it; Command-drag doesn't | leave | outside the desktop-only scope; OS window moving | app-shell |
| 1992-windows-56 | Never let a window be moved where it can't be moved back, or fully off screen | adapt | No surface is ever partly or fully outside the window (popover-dialog-29, popover-dialog-85) | popover-dialog |
| 1992-windows-57 | Set minimum and maximum window size from the display | adapt | The shell fills any window from its minimum width up (app-shell-53) | app-shell, layout |
| 1992-windows-58 | Resize from the lower-right size box, upper-left anchored, dotted outline | leave | outside the desktop-only scope; OS window resizing | app-shell |
| 1992-windows-59 | Resizing changes how much is visible, not what is showing or the top-left corner | adopt | Narrower windows show less; content does not rescale | layout |
| 1992-windows-60 | View-changing commands such as Reduce to Fit rescale on resize | adopt | A fit-to-window zoom on a chart or canvas refits on resize | chart, tool-page |
| 1992-windows-61 | Only the active window can be scrolled | leave | outside the desktop-only scope; today the region under the pointer scrolls | app-shell |
| 1992-windows-62 | Scroll bar parts: arrows, scroll box, gray area; vertical on the right, horizontal at the bottom | leave | outside the desktop-only scope; the OS and browser draw scroll bars | app-shell |
| 1992-windows-63 | The scroll box shows the visible part's place in the whole document | adopt | Native scroll bars only; never hide or restyle them away | app-shell |
| 1992-windows-64 | Inactive scroll bars when the document fits the window | leave | outside the desktop-only scope; OS-drawn scroll bars | app-shell |
| 1992-windows-65 | A fixed-size document smaller than the window shows a gray background past its edge | adapt | A fixed canvas sits on the sunken surface so its edge is visible | surface, tool-page |
| 1992-windows-66 | Don't put many controls in the scroll bar region; at most one, such as a split bar | adopt | No controls placed in or on scroll bars | app-shell |
| 1992-windows-67 | A status bar at the left of the horizontal scroll bar gives information without taking space | adapt | Status of the view (page, count, saved state) sits in the page header or a footer row, as a status label where it is a status | page-header, status-label |
| 1992-windows-68 | A page number in the scroll box shows position | leave | outside the desktop-only scope; native scroll bars draw no labels | app-shell |
| 1992-windows-69 | Put most features in menus; for direct access use a palette, not more scroll bar controls | adapt | Commands in menus and the page header; supporting controls in the side pane | menu, app-shell |
| 1992-windows-70 | A scroll arrow shows more in its direction; pressing scrolls continuously | leave | outside the desktop-only scope; native scroll bar arrows | app-shell |
| 1992-windows-71 | One unit per arrow click, set by the content (line, row, column); units constant through a document | adapt | Arrow keys in a focused list or table move one row; row heights are constant per density | data-table, layout |
| 1992-windows-72 | Gray area click scrolls a windowful toward the click | leave | outside the desktop-only scope; native scroll bars | app-shell |
| 1992-windows-73 | A windowful is the view minus at least one unit of overlap | adopt | Custom page-by-page scrolling keeps one row of overlap | data-table |
| 1992-windows-74 | Page Up and Page Down move by a windowful | adopt | Not intercepted in any region | accessibility |
| 1992-windows-75 | Dragging the scroll box moves straight to any place in the document | leave | outside the desktop-only scope; native scroll bars | app-shell |
| 1992-windows-76 | Control tracking: leave the control while pressing and release outside, nothing happens; return and it resumes | adopt | A control acts on release inside its shape (pointer up, not down) | interaction |
| 1992-windows-77 | The user controls scrolling; the app scrolls only in four cases | adopt | Nothing scrolls by itself except the cases below | interaction |
| 1992-windows-78 | Scroll to show a new selection or insertion point after an operation (find, paste) | adopt | Found or newly added rows scroll into view | interaction, data-table |
| 1992-windows-79 | Typing at the window edge scrolls to keep the new text in view | adopt | Browsers do this in fields; a custom editor must too | text-field |
| 1992-windows-80 | Distance to scroll while typing: a line, a field, or a whole object | adopt | | tool-page |
| 1992-windows-81 | Drag past the edge to extend a selection scrolls in the pointer's direction, faster farther out | adopt | Drag-select in tables and lists autoscrolls | data-table, interaction |
| 1992-windows-82 | Scroll a hidden selection into view before acting on it | adopt | | interaction |
| 1992-windows-83 | Scroll only as much as needed; if part of the selection shows, don't scroll unless the hidden part matters more | adopt | Use `scrollIntoView` with block "nearest" | interaction |
| 1992-windows-84 | Scroll in one orientation when one is enough | adopt | | interaction |
| 1992-windows-85 | Show context around a selection; place it near the middle, not against a corner | adapt | When jumping to a result, leave at least one row above it | interaction, data-table |
| 1992-windows-86 | Automatic scroll speed fast enough to be useful, not so fast people get lost | adopt | Smooth scroll uses motion tokens, and none under reduced motion | motion |
| 1992-windows-87 | Zoom box toggles standard and user state | leave | outside the desktop-only scope; OS window zoom | app-shell |
| 1992-windows-88 | A move or resize of at least seven pixels changes the user state | leave | outside the desktop-only scope; OS window zoom state | app-shell |
| 1992-windows-89 | Never assume full screen is the best size; use screen-sized windows only when they make sense | adapt | Reading content stays within --measure; the shell fills the window but text does not | text-styles, reading-page |
| 1992-windows-90 | Standard width is the page width or screen width, whichever is smaller | adapt | A document view is as wide as its content's natural width, capped by the main area | reading-page, layout |
| 1992-windows-91 | Zooming moves the window as little as possible and keeps it on screen | leave | outside the desktop-only scope; OS window zoom | app-shell |
| 1992-windows-92 | Never open a window off the user's screen; fit the last state to the current screen | adopt | Restored state is clamped to the window | app-shell |
| 1992-windows-93 | Split a document into panes to see two parts at once | adapt | A Split layout of the main area for comparing parts | layout, tool-page |
| 1992-windows-94 | Split bar 5 px high, scroll bar wide; split line two lines with 1 px between | adapt | The split line is a 1 px divider; its grab area meets the 28 px minimum target | divider, interaction |
| 1992-windows-95 | Drag the split to where the new pane begins; drag to within 3 px of the end to remove it | adapt | Dragging a divider to its end closes that pane; double-click restores the default size (app-shell-22) | app-shell |
| 1992-windows-96 | The split bar is easy to hit but doesn't draw attention | adopt | The divider is a plain rule; the cursor changes on hover | divider, interaction |
| 1992-windows-97 | Split bar at the top of the vertical scroll bar or left of the horizontal one | leave | outside the desktop-only scope; native scroll bars hold no controls | app-shell |
| 1992-windows-98 | An outline of the split line follows the pointer while dragging | adapt | The divider moves live with the pointer | app-shell |
| 1992-windows-99 | Panes scroll independently across the split and together along it | adopt | | tool-page |
| 1992-windows-100 | Content hidden by a new split line moves down so it stays visible | adopt | | tool-page |
| 1992-windows-101 | Shift-click and drag extend a selection across panes; panes autoscroll | adopt | | interaction |
| 1992-windows-102 | Save and restore split positions and pane contents on close | adopt | Pane sizes and scroll restored (app-shell-62) | app-shell |
| 1992-windows-103 | Allow only one split per orientation | adopt | One Split per direction in the main area | layout |
