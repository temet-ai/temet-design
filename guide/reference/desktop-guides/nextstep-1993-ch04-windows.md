---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "NeXTSTEP User Interface Guidelines (Release 3, 1993): Chapter 4: The Window Interface to Applications"
document: nextstep-1993
chapters:
  - "Chapter 4: The Window Interface to Applications"
source: https://aresluna.org/ui-style-guides/NeXT/NeXTSTEP%20User%20Interface%20Guidelines%20(1993).pdf
pages: PDF pages 65-88 (printed pages 51-74); PDF page 89 is the opening of Chapter 5, read but covered by the Chapter 5 note
read: in full
---

# Chapter 4: The Window Interface to Applications (NeXTSTEP 1993)

## What it covers
How windows of every kind (standard windows, panels, menus, pop-up and pull-down lists, miniwindows, application icons)
behave, then what an application must decide about them. Sections in order: How Windows Work (order, behaviour, application
and window status), Implementing Windows (designing and placing), Implementing Standard Windows (title, resize bar,
miniaturize button, close button), and Implementing Window and Application Status (key window, activation, avoiding
activation when dragging).

## Principles
- The interface is window-based; each application typically owns several kinds of window.
- The user, not the application, selects the key window and main window whenever possible.
- Before acting, the user must know which window will be affected: there should be no surprises.
- An application never becomes active unless the user does something to activate it (one exception below); unconditional
  self-activation violates user control.
- The user controls the workspace, so windows remember where the user put them.

## Rules and values
### (Chapter introduction)
- Windows are placed on the screen by an application, and each application typically owns various windows. Figure: a screen
  with a menu, standard windows, an attention panel, an ordinary panel, a pop-up list, miniwindows and application icons.
- The chapter treats windows in general (standard windows, panels, menus, pop-up and pull-down lists, miniwindows, application
  icons) before standard windows in particular. Panels and menus are in Chapters 5 and 6, lists in Chapter 7, miniwindows and
  icons in Chapter 1.

### How Windows Work
- Every window has a content area where the application may draw (the Application Kit draws default miniwindows and icons).
  Standard windows, panels and menus also have a title bar above the content area and a border around both.
- The title bar is the center of control: it holds the title (if any) and may hold buttons that dismiss the window. If a
  window has a title bar the user moves it by dragging the title bar.
- Panels and standard windows can have a resize bar at the bottom, below the content area but inside the border. Dragging any
  region of it changes the size and shape. It is the only window control outside the title bar.
- Figure: parts of a window: title bar, title, title bar buttons, content area, border, resize bar.

### Window Order
- Windows are ordered front to back like loosely stacked sheets of paper. Windows in front can overlap or cover those behind.
  Each window has a unique position in the order; side-by-side windows are still technically one in front of the other.
- To stop small important windows (menus, docked icons) or windows that need action (attention panels, pop-up lists) being lost
  behind others, windows are organised into tiers. Within a tier either can be in front; a window in a higher tier is always
  above one in a lower tier.
- Seven tiers, front to back:

| Tier | Windows | Notes |
|---|---|---|
| 1 | Spring-loaded windows: pop-up lists, pull-down lists, menus that come to the cursor | Frontmost. They stay only while a mouse button is held, so they only briefly cover others. Menus coming to the cursor is a user option set in Preferences. |
| 2 | Attention panels | Temporary like spring-loaded windows, but the user must act to dismiss them; keeping them in front confronts the user until dismissed and encourages prompt action. |
| 3 | The main menu | With no attention panel or spring-loaded window (the usual case) it is the frontmost window. |
| 4 | Other menus | Just below the main menu; may cover each other but not the main menu. |
| 5 | Docked application icons | Can be covered by lists, attention panels and menus, not by an application's ordinary windows. |
| 6 | Floating panels | Defined in Chapter 5. |
| 7 | All other windows | The last and largest tier; they cover each other but cannot come in front of the dock, menus, attention panels or spring-loaded windows. |

- The tiers keep attention panels, menus and docked icons in view. They can cover other windows, but the user can get them
  out of the way: menus can be moved aside or closed, the dock slid mostly off screen; attention panels should be attended to
  and dismissed.
- When a window is first put on screen it comes up at the front of its tier, to get the user's attention.
- A totally obscured window is still on screen: it keeps its rank and is exposed by moving windows in front aside.
- Writing note: in user documentation "window" generally means only standard windows, with panels and menus acknowledged as
  windows of a special type. Miniwindows, lists and icons are referred to only by their specific names and are not included in the
  generic term, since that would imply common behaviour that is lacking.

### Window Behavior
- Any window can be brought to the front of its tier. Any window with a title bar can be moved, as can any miniwindow or
  application icon. Any window with a resize bar can be resized. A window with the matching buttons in its title bar can be
  closed or miniaturized.
- A title bar shows up to two buttons: the miniaturize button (left) replaces the window with its miniwindow; double-clicking
  the miniwindow makes it disappear and the window reappear. The close button (right) removes the window from the screen.
- A click on a title bar button performs the button's action and does not count as "clicking in a window", so it does not
  bring the window forward, make it the key window or activate the application.
- The close button should be "broken" when the user would lose work by closing (for example a document edited and unsaved).
  Figure: a front window with both buttons normal and a back window with a broken close button.

### Reordering
- Clicking in a window (not on a title bar button) brings it to the front of its tier. It is reordered immediately when the
  mouse button is pressed, so a window being dragged already has its new position before it moves.
- Another way: Command-up arrow moves the backmost panel (if in the lowest tier) or standard window to the front of the tier;
  Command-down arrow moves the frontmost one to the back.

### Moving
- The user drags any window by its title bar (if it has one). The press-and-release to drag also counts as a click and brings
  the window to the front of its tier.

### Resizing
- If a window has a resize bar, dragging it changes the size. An outline of the window edge follows the cursor; on release the
  window resizes to the outline. Figure: the Digital Webster window with an outline during resizing.

### Closing
- The close button removes a window from the screen; the meaning depends on the type.
- Menus and panels: a closed menu is removed from the screen but the user can retrieve it quickly through a command in another
  menu; closed panels are retrievable the same way. A returned panel has its former size and location and retains its former state;
  it is the same panel for the user and programmatically.
- Standard windows: closing usually removes the window from the application as well as the screen. The same window cannot
  necessarily be shown again; the application might make a new window with the same title and similar display but the selection
  might not be kept and it will not necessarily have the same place or shape.
- Programming note: everything in "How Windows Work" is handled by the Application Kit Window class and its subclasses (a new key
  window is chosen automatically when the key window closes).

### Miniaturizing
- Miniaturizing removes a window from the screen without destroying it or its contents; to the user it becomes a miniwindow.
  Double-click the miniwindow to reverse.
- Most standard windows and some panels have a miniaturize button. They can be miniaturized with the button or the standard
  Miniaturize Window menu command. A group of windows for one document can be miniaturized into a single miniwindow (Document menu,
  Chapter 6).
- Users cannot work in a miniaturized window but programs can keep updating it (compiler error messages written while a Terminal
  window is miniaturized show when it returns).
- Miniaturizing differs from closing: it preserves the window as last seen, while a closed window cannot necessarily be retrieved in
  the same state; it leaves a miniwindow to bring it back, while closing gives no way back; it does not close the file the window
  shows or change its display, while closing usually closes the file.

### Hiding and Retrieving Windows
- The Hide command clears the screen of all an application's windows, opening the workspace for another application. Only the
  application icon remains. Double-clicking the icon brings the hidden windows back, so the user resumes exactly where they left off.
- Double-clicking an application icon also activates the application, so menus and panels of another application disappear and
  those of the newly activated one reappear.
- Double-clicking the icon of a running application activates it and brings its windows to the front even if it was not hidden. The
  user can also bring covered windows forward with Windows menu commands. The application's menus return to the screen.
- Command held while double-clicking an application icon activates it as usual and also hides all other applications.
- A window completely obscured is "covered", not "hidden": covered windows reappear by moving windows in front aside; hidden windows
  are removed from the workspace.

### Application and Window Status
- Several applications may run at once, so the screen shows windows of different applications (often the Workspace Manager, perhaps
  Mail, a spreadsheet, a word processor, Digital Webster).
- The user must be able to pick an application and a window in it. The application worked in is the active application. The window
  that is the current focus in it is the key window and the main window, usually one and the same window with two roles: the key
  window receives characters from the keyboard; the main window contains the selected target for controls.
- These are statuses at a point in time, not inherent properties.

### The Active Application
- At most one application is active. It must be activated before the user can type in its windows or use its menus.
- It differs from other running applications in four ways: it is the only one with visible menus (hidden when deactivated, restored
  on reactivation); it owns most if not all visible panels (panels behave like menus: they hide when the application is not active and
  return on reactivation; exceptionally a panel may stay on screen, Chapter 5); it receives the keyboard (typing and keyboard
  alternatives affect only the active application; with none active keystrokes have no effect); it contains the key window and main
  window, and its windows are likely in front of other applications' windows.

### Application Activation
- Selecting the active application is left to the user. With one exception an application never becomes active unless the user does
  something to activate it, directly (starting it, clicking in one of its windows) or indirectly (one application messages another).
- The exception: when the user hides or terminates an application, the system guesses which to activate next, by which have on-screen
  windows, to save the user clicking.
- An application is activated when: the user starts it (unless the user activates another one while it is starting); the user
  double-clicks one of its miniwindows or its freestanding or docked icon (double-clicking a docked icon starts it if not running); the
  user clicks one of its windows that is not a miniwindow or application icon; it receives a message from another application asking
  something that may need user interaction (a Workspace Manager message to open a file; a message to Digital Webster to define a word);
  or it has the frontmost panel or standard window on screen after the current application is hidden or terminated.

### Application Deactivation
- Only one application is active per workspace (per Window Server). Choosing a new active application automatically deactivates the
  previous one (the Application Kit and Workspace Manager do this).
- Also deactivated when the user hides its windows (Hide) or terminates it (Quit). Then if other applications have panels or standard
  windows on screen, the Workspace Manager activates the one with the frontmost panel or window; if none, no application becomes active.
- An application should deactivate itself just before sending a message that is meant to make another application active.
- A deactivated running application can still do work; the user just cannot interact with it without activating it.

### The Key Window
- Users expect keyboard and mouse actions to take effect in a particular window. The mouse has a cursor, so its window is whatever is
  under the cursor. The keyboard has none, so the window receiving typing is the key window, marked by the Application Kit
  highlighting its title bar black.
- The highlight is like a cursor for the keyboard. It moves from window to window as the key window changes, and from application to
  application as the active one changes. Only one window on screen is marked, and it is in the active application. There is one key
  window per machine and keyboard, even with two screens and one keyboard.
- Figure: key window highlighting: "Another Window" and "One Window", with "This is the key window, where typing will appear".
- A window need not be the key window to receive keyboard alternatives, but it must be in the active application.
- Because the key window belongs to the active application, its black title bar also shows which application is active. It is the most
  prominent marked window in the active application and the main focus of attention.

### The Main Window
- The main window is the standard window where the user is currently working: the focus of actions taken in panels and menus. Example:
  the Find panel takes typed input so it is the key window, but it is only the tool for work in the main window.
- Whenever a standard window becomes key it also becomes main. When key status moves from a standard window to a panel, main status
  stays with the standard window.
- To pick out the main window when it is not key, its title bar is highlighted dark gray. If it is also key, it has only the black
  highlight. Figure: a main window shown both as key and when a panel has the key (panel "Start/Stop", "Type here" field).
- A menu command may affect the key window or the main window depending on the command: Paste can enter text in a Find panel; Save
  saves the document in the main window; Bold turns the selection in the main window bold. So an action is first associated with the
  key window; if the key window is a panel and cannot handle it, it goes to the main window. The highlighting reflects this order: the
  key window is always marked; the main window only when it is not key.
- The main window is always in the same application as the key window and follows it.

### How Windows Become the Key Window and Main Window
- Whenever possible the user, not the application, selects them.

### In the Active Application
- The user selects a new key window by clicking in it. A standard window also becomes main. A panel that accepts keystrokes becomes
  key and highlighted, while the former main window keeps its status and shows dark gray. A main window cannot be selected without
  also making it key.
- When the user closes or miniaturizes the window that has key or main status, the Application Kit chooses a new one. If no windows
  remain on screen no new key window can be chosen, but the application stays active; the user decides whether to continue in it.

### When an Application Is Activated
- When activated, one of its windows becomes key and one (usually the same) main. Whenever possible the user chooses: clicking in a
  window that accepts keystrokes makes it key (and main if standard); double-clicking a miniwindow shows its window again as key and
  main.
- If activation happens without the user selecting a window directly (for example double-clicking its icon), the user's previous
  selections are restored: the previous key window and main window.
- When a new application is activated its key window may be highlighted before the former key window (in the deactivated application)
  loses its highlighting, because of multitasking; the former window is no longer key and all keyboard actions go to the new application.

### The Results of Clicking in a Window
- A click has two separate but related results: the window usually becomes key (and usually main) and its application is activated
  (standard windows always become key when clicked; panels might not, Chapter 5); and the window comes to the front of its tier. The
  first is a change in status, the second in position.
- Both are required: reorder so contents are not covered; become key so the user can type and menu commands go to it. For a window to
  become key its application must be activated.
- The two results are not inseparable: an Alternate-click in the title bar brings the window to the front but does not make it key or
  activate the application. This lets users rearrange windows without changing the key window, main window or active application.

### Implementing Windows
- Gives guidelines for designing and placing windows.

### Designing Windows
- Only miniwindows and icons have a fixed size. The application sets the initial size of other windows. Standard windows are generally
  larger than panels and panels larger than menus, but there are no fixed rules.
- Keep a substantial proportion of a panel or standard window free of objects that respond to the first click, so the user can easily
  find a place to click to select it.
- Limit the number of panels and standard windows the user needs. Too many make a cluttered screen that confuses. Even two can be too
  many if users cannot tell where to work. Clutter also frustrates working in two or more applications at once.

### Placing Windows
- Users control their workspace, including rearranging windows. If a dismissed window does not come back where it was, the rearranging
  is wasted.
- Each panel and non-document standard window must remember its location and reappear there next time, even after the application is
  quit and restarted. Example: a Find panel moved and closed returns to the new position.
- Whether document windows remember their position depends on the application. Digital Librarian document windows do not, because users
  open many at once and need help placing them. A drawing program used on one file at a time should let the user set each document window's
  default location.
- First-time placement is up to the application. Initial locations:
  - On start-up the main menu appears in the upper left corner of the screen, unless the user chose another place.
  - Standard windows come up to the right of the main menu, leaving room for submenus later attached to the main menu. Some applications also
    leave room for panels to come up to the left of the standard window and below the main menu.
  - Attention panels come up centered in the upper part of the screen, where they will not be overlooked.
  - No part of any window other than miniwindows and icons is placed off screen unless the user put it there.
- Programming note: setFrameAutosaveName: (once per window) saves position in the defaults system; saveFrameUsingName: and setFrameUsingName:
  do it by hand; for document windows use saveFrameToString: to store the position in the document and setFrameFromString: when opening.

### Implementing Standard Windows
- Standard windows are the most widely used type and the principal type for all applications. If an application edits files, each file is
  displayed in its own standard window. A game's board is in a standard window; a simple accessory like a clock face is in a small
  standard window of its own.
- Every standard window has a title bar; most also have a resize bar, close button and miniaturize button. Cases where controls may be
  omitted are described below.

### Choosing a Title
- A window that displays a saveable document shows the document name, then an em dash, then the path of the folder holding it. The em dash has
  two spaces on each side. Example: `jobRecords — /Net/machine/home/records`.
- The title bar is not usually a good place to show status such as what the application is doing. Show status inside the window or in a
  panel, often in small dark gray text (as in the Workspace Manager File Viewer).
- Programming note: use setTitleAsFilename: with the full path ("/Net/machine/home/records/jobRecords").

### Using the Resize Bar
- Most standard windows, especially those with scrollable contents, should have a resize bar, so users choose how much screen space to give
  the contents.
- With a resize bar the window must stay as useful and attractive as possible at any size. A window can limit its shape so it is not too big
  or small, or so it grows and shrinks in unit amounts. Example: the Workspace Manager File Viewer changes size only by whole browser column
  widths, so no partial column shows.

### Using the Miniaturize Button
- Every standard window should have a miniaturize button, except when the application is useless without that window.
- A miniaturized window stays miniaturized until the user explicitly restores it.
- The application must never alter a miniaturized window without the user's knowledge. It may keep doing work the user asked for (Terminal
  completes commands entered earlier). It must not, for example, change the font in a miniaturized window unless the user specified a font
  change for all windows.
- The button has a counterpart command in the Windows menu that miniaturizes the key window. A command in the Document menu may miniaturize
  several related windows into one miniwindow.

### Using the Close Button
- Most standard windows have a close button. It may be left out when the application is useless without the window (Digital Webster has
  no close button for its only standard window).
- Break the close button whenever the user would lose work by closing. A broken button tells the user the application will not let work be
  lost by accidentally closing. If the user tries to close a window with a broken close button, or to quit the application, the application
  must bring up a Close or Quit panel respectively (Chapter 5).
- If one file is shown in several windows, all their close buttons break when any has unsaved work, but the Close panel appears only when the
  user closes the last window for the file.
- Example: Mail breaks a Send window's close button as soon as the user types in the message area; trying to close (directly or by quitting)
  brings up an attention panel to confirm the close or cancel.
- An application that does no saveable work but shows changing data may break the close button to show the window is not up to date, and must
  give a way to force an update. Workspace Manager does this.
- Like the miniaturize button the close button has a matching Windows menu command, with the keyboard alternative Command-w.

### Implementing Window and Application Status
- Most is automatic. The application must still choose the first key window and decide which windows can become key (panels: Chapter 5) and
  activate itself appropriately.

### Choosing the Key Window
- All standard windows should be allowed to become the key window, even if they ignore keyboard actions. Key status focuses attention and
  stops the user typing in another window.
- A key window that does nothing with typing must beep as it receives the keystrokes, to tell the user typing is not appropriate.
- When activated on start-up the application designates one window as initial key (and main) window. If it opens a document file for the user,
  the document's window is the key window.

### Activating an Application
- Usually an application need not activate or deactivate itself: exchanging messages with the Workspace Manager, using services and providing
  services are handled by the system. Example: choosing Mail Selection from Edit's Services menu deactivates Edit and activates Mail, on the
  condition that no other application is then active.
- Only when communicating with another application without services or the Workspace Manager (two applications messaging each other directly)
  should an application activate or deactivate itself explicitly. If the message is meant to activate the receiver, the sender deactivates itself
  just before sending and the receiver conditionally activates itself on receipt. If it is not meant to activate, neither activates or deactivates.
  A message should conditionally activate the receiver whenever the user might need to work in it, even only to operate a scroller.
- Important: applications should avoid activating themselves unconditionally; that violates user control by ignoring the user's wish to turn to
  something else.
- Programming note: `[NXApp activateSelf:NO];` conditionally activates; `[NXApp deactivateSelf];` deactivates.

### Avoiding Activation when Dragging
- When dragging an object (a color, a file) between applications both the source area and the destination area must be visible; users may need
  to rearrange windows first. After the drag starts, a change in window order could cover the destination. If the source application is inactive,
  the standard response (activate it and raise its windows) might cover the destination.
- So a drag from one application to another must not make the source application active. The source application still activates as usual when
  the user clicks anywhere in the source window, or starts a drag anywhere in the window except the source area.
- Programming note: views with draggable objects override acceptsFirstMouse to return YES, and shouldDelayWindowOrderingForEvent: to return YES when
  the mouse-down is over a draggable object; the dragging system calls preventWindowOrdering automatically if the object is dragged.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| nx93-04-01 | Every standard window, panel and menu has a content area, a title bar and a border; the title bar holds the title and dismiss buttons and moves the window. | adapt | Panel and dialog have a header (title and a close control) and a surface; page header carries the title. | panel, page-header |
| nx93-04-02 | Panels and standard windows may have a resize bar at the bottom; it is the only control outside the title bar. | adapt | Resizable panels have a splitter or drag handle on the inner edge; also keyboard-resizable. | panel, layout |
| nx93-04-03 | Order windows front to back like loosely stacked sheets; each has a unique position. | adopt | A z-order scale of tokens. | elevation |
| nx93-04-04 | Group windows into seven tiers so small, important or urgent windows (menus, dock, attention panels, pop-up lists) are never lost behind larger ones. | adapt | A layer scale: content, floating panel, docked bar, menu and popover, modal dialog; never a lower layer above a higher one. | elevation, popover-dialog |
| nx93-04-05 | Spring-loaded windows (pop-up and pull-down lists, menus at the cursor) are the frontmost tier; they stay only while the button is held. | adapt | Popovers and menus sit at the top layer and close on release or outside click. | popover-dialog, menu |
| nx93-04-06 | Attention panels are in the second tier so the user must deal with them. | adapt | Modal dialogs sit above menus' parents but below open menus. | popover-dialog |
| nx93-04-07 | The main menu is the next tier back; other menus just below it. | adapt | The top bar stays above content; menus attached to it sit just below. | top-bar, menu |
| nx93-04-08 | Docked application icons sit in the fifth tier, above ordinary windows. | leave | outside the desktop-only scope: the dock is operating-system plumbing | - |
| nx93-04-09 | Floating panels are the sixth tier, above ordinary windows. | adopt | Floating tool panels sit above content and below menus and dialogs. | panel, elevation |
| nx93-04-10 | A window first shown comes up at the front of its tier. | adopt | | elevation, popover-dialog |
| nx93-04-11 | A totally obscured window is still on screen and keeps its rank. | leave | outside the desktop-only scope: the operating system manages overlapping windows | - |
| nx93-04-12 | Use "window" in user documentation only for standard windows, and name miniwindows, lists and icons separately. | adapt | Use the component name (panel, dialog, menu, popover) in copy; "window" only for the app window. | writing |
| nx93-04-13 | Any window can be brought to the front of its tier; windows with a title bar can be moved; with a resize bar resized; with buttons closed or miniaturized. | adapt | Floating panels can be moved by their header, resized and closed. | panel, interaction |
| nx93-04-14 | The miniaturize button replaces the window with a miniwindow; the close button removes the window. | adapt | A close control only; no miniaturize. | panel, button |
| nx93-04-15 | A title bar button click does not count as clicking in the window: no bringing forward, no key status, no activation. | adopt | | interaction |
| nx93-04-16 | Break the close button when closing would lose work; show a broken close button. | adapt | An unsaved-changes mark (icon plus the word "Unsaved") on the title and a confirm-before-close dialog; Apple uses a dot in the close button (reference/apple-desktop/2009-windows.md). | page-header, status-label, popover-dialog |
| nx93-04-17 | Clicking in a window (not on a title bar button) brings it to the front of its tier immediately on button down. | adopt | | interaction |
| nx93-04-18 | Command-up arrow and Command-down arrow cycle windows to the front and back. | leave | outside the desktop-only scope: window ordering by keyboard is operating-system management | - |
| nx93-04-19 | Dragging a window by its title bar moves it and counts as a click. | adopt | Floating panels drag by their header and come forward. | panel |
| nx93-04-20 | While resizing, an outline of the window edge follows the cursor and the window resizes on release. | adapt | Live resize of a panel with the new edge shown by the splitter; no outline. | panel |
| nx93-04-21 | Closing a menu or panel removes it from the screen but it can be retrieved by a command; a returned panel keeps its size, place and state. | adopt | Closed panels reopen at the same size, place and state. | panel, interaction |
| nx93-04-22 | Closing a standard window usually removes it and its file; the same window may not return in the same state. | adopt | | app-shell |
| nx93-04-23 | Miniaturizing hides a window without destroying it, preserves its state, leaves a way back, and keeps the file open. | leave | outside the desktop-only scope: minimising is operating-system window management | - |
| nx93-04-24 | Programs may keep updating a miniaturized window, but only work the user asked for. | leave | outside the desktop-only scope: minimised windows | - |
| nx93-04-25 | A group of windows for one document may miniaturize into one miniwindow. | leave | outside the desktop-only scope: minimised windows | - |
| nx93-04-26 | The Hide command clears all an application's windows; the icon brings them back exactly as left. | leave | outside the desktop-only scope: hiding an application is operating-system window management | - |
| nx93-04-27 | Command-double-click on an application icon activates it and hides all others. | leave | outside the desktop-only scope: application icons and activation are operating-system plumbing | - |
| nx93-04-28 | Distinguish a covered window (still on screen) from a hidden one (removed). | leave | outside the desktop-only scope: operating-system window management | - |
| nx93-04-29 | The user can tell which application is active and which window is key and main. | adopt | Active window state is always visible (see next rows). | app-shell |
| nx93-04-30 | The key window receives characters from the keyboard; the main window holds the selected target for controls. | adapt | The focused control receives keys (visible focus ring); the primary document or content area is the target of commands. | interaction, accessibility |
| nx93-04-31 | The active application alone shows menus and most panels; panels hide when the application is inactive, except exceptional persistent ones. | adapt | Panels belong to the app shell and stay visible while the app is open. | app-shell, panel |
| nx93-04-32 | Keyboard actions affect only the active application. | adopt | | interaction |
| nx93-04-33 | Only the user activates an application, with the one exception of picking the next one after hide or quit; never activate unconditionally. | adopt | A page never steals focus or moves the user to another place without a user action. | interaction, accessibility |
| nx93-04-34 | An application is activated when the user starts it, double-clicks its icon or miniwindow, clicks in its window, or it receives a message needing interaction. | leave | outside the desktop-only scope: application activation is operating-system plumbing | - |
| nx93-04-35 | Deactivate the previous application when another is chosen; deactivate before sending a message meant to activate another; a deactivated application may keep working. | leave | outside the desktop-only scope: application activation is operating-system plumbing | - |
| nx93-04-36 | The user must know which window the keyboard acts on, with no surprises; mark the key window like a cursor for the keyboard. | adapt | A visible 2 px focus ring on the focused control and a stronger title bar on the active panel. | accessibility, panel |
| nx93-04-37 | Mark the key window with a black title bar. | adapt | Active panel header uses the strong surface token, inactive a lighter token (Apple 2009: inactive windows show a lighter frame, reference/apple-desktop/2009-windows.md); not black. | panel, surface |
| nx93-04-38 | Only one key window exists per machine and keyboard. | adopt | One focus owner at a time. | accessibility |
| nx93-04-39 | A window need not be key to receive keyboard alternatives; it must be in the active application. | adopt | | interaction |
| nx93-04-40 | The main window is the standard window where the user is working, the focus of panel and menu actions; whenever a standard window is key it is main; key moving to a panel leaves main unchanged. | adapt | The primary content area is the target of panel commands even when focus sits in a panel field. | panel, interaction |
| nx93-04-41 | Mark the main window dark gray when it is not key, and only black when it is key. | adapt | A medium header tint for the main window while a panel has focus; the strong tint when it has focus. | surface, panel |
| nx93-04-42 | An action goes first to the key window and, if a panel cannot handle it, to the main window. | adopt | | interaction |
| nx93-04-43 | The user selects the key and main window by clicking; a main window cannot be chosen without becoming key. | adopt | | interaction |
| nx93-04-44 | When the key or main window closes or is miniaturized, choose a new one automatically; the application stays active even with no windows. | adopt | Focus moves to the next sensible element when a panel closes (returns to the opener for dialogs). | interaction, accessibility |
| nx93-04-45 | When an application is activated, honour the user's choice, or restore the previous key and main windows. | adopt | Restore focus and selection when a view is shown again. | interaction |
| nx93-04-46 | Clicking in a window makes it key and activates its application, and brings it to the front of its tier; both are required. | adopt | | interaction |
| nx93-04-47 | Alternate-click on a title bar fronts a window without making it key or activating its application. | leave | outside the desktop-only scope: window and application activation belong to the operating system | - |
| nx93-04-48 | Only miniwindows and icons have fixed sizes; the application sets other windows' sizes. | adopt | Panels and dialogs take their sizes from tokens. | panel, popover-dialog |
| nx93-04-49 | Keep a substantial part of a panel or window free of first-click objects so the user can click to select it. | adapt | Leave non-interactive areas so clicking activates the panel. | panel |
| nx93-04-50 | Limit the number of panels and standard windows; even two can be too many. | adopt | | principles, app-shell |
| nx93-04-51 | Each panel and non-document standard window remembers its place, even across quit and restart. | adopt | Remember panel positions and sizes per user. | panel, app-shell |
| nx93-04-52 | Whether document windows remember their place depends on whether the application opens one file or many at a time. | adopt | | app-shell |
| nx93-04-53 | Place the main menu at the upper left of the screen at start. | adapt | The top bar is at the top left. | top-bar |
| nx93-04-54 | Standard windows come up to the right of the main menu, leaving room for attached submenus; panels may come up to the left and below. | adapt | Content to the right of the nav bar; floating panels default beside it. | app-shell, layout |
| nx93-04-55 | Attention panels come up centered in the upper part of the screen. | adapt | A dialog is centred horizontally in the upper part of the window. | popover-dialog |
| nx93-04-56 | No part of any window is placed off screen unless the user put it there. | adopt | Floating panels are kept inside the viewport. | panel, layout |
| nx93-04-57 | Programming methods for saving window frames. | leave | outside the desktop-only scope: Application Kit programming interface | - |
| nx93-04-58 | Each file the application edits is shown in its own standard window. | adapt | Each document is a tab or a page; one document is open at a time. | tabs, app-shell |
| nx93-04-59 | Every standard window has a title bar; most also have a resize bar, close button and miniaturize button. | adapt | Title in the page header; close and resize only where meaningful. | page-header, panel |
| nx93-04-60 | A document window title shows the document name, an em dash set off by two spaces each side, then the folder path. | adapt | Page title shows the document name; the location (path or breadcrumb) is shown in dark gray secondary text beside it. | page-header, typography |
| nx93-04-61 | Do not use the title bar for status such as what the application is doing; show status in the window or in a panel, in small dark gray text. | adopt | Status goes in a status label in the content, not the title. | page-header, status-label |
| nx93-04-62 | Most windows, especially scrollable ones, have a resize bar so users choose how much screen the content gets. | adapt | Panels and split views are resizable. | layout, panel |
| nx93-04-63 | A resizable window stays useful at any size; limit minimum and maximum, or resize in unit steps (whole browser columns). | adopt | Panels set minimum and maximum widths; columns snap to whole units. | layout, panel |
| nx93-04-64 | Every standard window has a miniaturize button unless the application is useless without it. | leave | outside the desktop-only scope: minimising is operating-system window management | - |
| nx93-04-65 | A miniaturized window stays so until the user restores it, and is never altered without the user's knowledge. | leave | outside the desktop-only scope: minimised windows | - |
| nx93-04-66 | The miniaturize button has a Windows menu command and a Document menu command for related windows. | leave | outside the desktop-only scope: minimising is operating-system window management | - |
| nx93-04-67 | Most windows have a close button; omit it if the application is useless without the window (Digital Webster). | adopt | The app shell has no close control. | app-shell |
| nx93-04-68 | Break the close button when closing would lose work, and bring up a Close or Quit panel on close or quit. | adapt | Closing or leaving with unsaved work opens a confirm dialog with Save, Discard (Don't Save) and Cancel; the unsaved mark shows icon plus word. | popover-dialog, status-label |
| nx93-04-69 | With several windows for one file, break all close buttons for unsaved work, but show the Close panel only when the last window closes. | adapt | The unsaved mark shows on every view of the document; the confirm dialog appears only at the last. | popover-dialog |
| nx93-04-70 | Break the close button on a window of changing data to show it is out of date, and give a way to force an update. | adapt | A "Stale" status label (icon, word and colour) with a Refresh button. | status-label, button |
| nx93-04-71 | The close button has a Windows menu command with Command-w. | adopt | A Close command with the shortcut in the menu; Apple: reference/apple-desktop/2009-keyboard-shortcuts.md. | menu |
| nx93-04-72 | Allow all standard windows to be key even if they ignore typing. | adopt | Every panel can take focus. | interaction, accessibility |
| nx93-04-73 | A key window that ignores typing beeps. | adapt | No beep; a short inline message such as "Typing is not supported here" in the status area, with an icon. | inline-message, accessibility |
| nx93-04-74 | On start-up designate the initial key and main window; with a document, the document window. | adopt | On load, focus goes to the main content or the document. | interaction, accessibility |
| nx93-04-75 | Applications usually need not activate or deactivate themselves; the system handles services and the Workspace Manager. | leave | outside the desktop-only scope: inter-application messaging and services are operating-system plumbing | - |
| nx93-04-76 | When two applications message directly, the sender deactivates and the receiver conditionally activates, only if the user might need to work in it. | leave | outside the desktop-only scope: inter-application messaging | - |
| nx93-04-77 | Never activate an application unconditionally. | adopt | Never move focus without a user action. | interaction, accessibility |
| nx93-04-78 | Programming calls for activating and deactivating. | leave | outside the desktop-only scope: Application Kit programming interface | - |
| nx93-04-79 | A drag between applications must not activate the source application, so the destination stays visible; clicking elsewhere in the source window activates it as usual. | leave | outside the desktop-only scope: inter-application drag and window ordering are operating-system plumbing | - |
| nx93-04-80 | Programming methods for avoiding activation when dragging. | leave | outside the desktop-only scope: Application Kit programming interface | - |
