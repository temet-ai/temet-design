---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: Microsoft Windows User Experience: Chapter 7 Windows
document: windows-1999
chapters:
  - Chapter 7 Windows
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 138-160 (printed pages 117-138)
read: in full
---

# Chapter 7 Windows (Windows 1999)

## What it covers
The chapter describes the common window types and how a primary window looks and works. Its sections run: Common Types of Windows, Primary Window Components, Window Frames, Title Bars (icons, title text, buttons), Basic Window Operations (activate, open and close, move, resize, maximize, minimize, restore, size grip, scroll, place adjacent controls, split), with scroll bars, automatic scrolling, keyboard scrolling and split boxes in detail. Chapter 7 starts at PDF page 139 (PDF page 138 is blank).

## Principles
- Consistency in window design matters because users transfer what they learned and focus on the task instead of on new conventions.
- A stable environment beats a clever one: keep scroll bars visible, keep window state between sessions, keep the window and its object clearly tied together.
- Never let a window end up where the user cannot reach it.

## Rules and values
### Common Types of Windows
- Windows are classed by use: a primary window (where most viewing and editing of objects happens) and supplemental secondary windows (parameters, options, detail about the primary window's objects).

### Primary Window Components
- A primary window has a frame (border) that sets its extent and a title bar that says what is viewed.
- If the content is larger than the window, add scroll bars. A window may also have a menu bar, toolbars and a status bar.
- Figure 7.1: a primary window with a title bar icon, title text, window buttons, menu bar, vertical scroll bar with scroll box and scroll arrow, status bar and size grip at the bottom right.

### Window Frames
- Every window has a boundary. A sizable window has a distinct border with handles for resizing by direct manipulation.
- If the window cannot be resized, the border coincides with the window edge.

### Title Bars
- The title bar sits at the top edge inside the border and spans the full window width. It identifies the contents, is a control point for moving the window and an access point for window commands.
- Clicking the title bar with the secondary mouse button shows the window shortcut menu. Alt+Spacebar also shows it.
- Do not put your own buttons or other controls in the title bar; they can clash with the controls Windows adds for multilingual setups.

### Title Bar Icons
- A primary window shows the 16 x 16 pixel version of the object's icon at the upper left of the title bar.
- A tool or utility (an application that does not create, load and save its own data files) shows the small application icon (Figure 7.2: a Calculator title bar).
- An application that works on documents shows the small icon of the document or data file type (Figure 7.3). Show it even before the first save, and keep it after saving.
- Clicking the title bar icon with the secondary button shows the shortcut menu for the object. It holds commands like the menu of the icon that opened the window, with Close in place of Open. Close is the default command, so double-clicking the icon closes the window. Clicking elsewhere in the title bar with the secondary button shows the window shortcut menu.
- Clicking the icon with the primary button also shows the window shortcut menu, kept only for compatibility. Do not document it as the main way; document the secondary button.

### Title Text
- The title text names the object viewed. It must match the icon type shown and the icon's label in the file system. A data file My Document shows the document icon and the name.
- You may add the application name after the file name (Figure 7.4: document name, then dash, then application name).
- A tool that does not create or edit its own data files (Calculator) shows the application name with the application icon. A utility or viewer for other applications' files puts the application name first, then a dash and the tool specification. Use the same form where a context is needed (Windows Explorer shows the current container).
- When an application opens a new data file, give it a name in the title bar even if unsaved. Use the type name with a number: Document (n), Sheet (n), Chart (n), as in Document (1). The name must not clash with an existing name in the folder. Use the same name as the proposed default in the Save As dialog. If a default is impractical, show a placeholder such as (Untitled).
- Follow the same for a New command. Avoid asking the user for a name; offer a Save As dialog that confirms or changes the proposed name on save, close or create.
- Show the file name exactly as in the file system, upper and lower case. Avoid showing the extension or path. The system offers an option to show extensions, so use the system functions (GetFileTitle, SHGetFileInfo) to format by the user's preference.
- For several windows on the same file, distinguish views with a convention that is not mistaken for the file name, such as appending :n (Document:2). Do not include the view mark in the Save As file name.
- If the object's name changes (for example in its property sheet), update the title text. Keep a clear link between an object and its open window.
- Title text and icon always show the outermost container, the object that was opened, even when the user selects an embedded object or moves inside the hierarchy. Any extra specification goes after the file name, clearly separated, such as in parentheses: My HardDisk (C:). Avoid extra text where possible; long additions make the title harder to read.
- When the width does not allow the full title, abbreviate it and keep the information that identifies the window.
- Avoid drawing in the title bar or adding controls: the title bar height varies with window size and the system uses the area for special controls such as language input.

### Title Bar Buttons
- Include command buttons for the window's common commands. A click with the primary button runs the same command as the matching command button. Optionally support a secondary-button click to show the window shortcut menu. Every title bar button must have an equivalent command on the window shortcut menu.

| Button | Command | Operation |
|---|---|---|
| X | Close | Closes the window |
| underscore | Minimize | Minimizes the window |
| single box | Maximize | Maximizes the window |
| two boxes | Restore | Restores the window |

- Do not show a button for a command the window does not support.
- The Close button is always the rightmost. Leave a gap between it and any other buttons.
- The Minimize button always comes before the Maximize button.
- The Restore button replaces the Maximize or Minimize button when that command is carried out.
- The system does not support a context-sensitive Help button in primary windows. For that, add a Help toolbar button. Avoid Maximize, Minimize and Restore in secondary window title bars.

### Basic Window Operations
- The basic operations are activating and deactivating, opening and closing, moving, sizing, scrolling and splitting.

### Activating and Deactivating Windows
- The user works in one window at a time: the active window, usually at the top of the Z order. Its title bar uses the active title colour. Other windows are inactive and show the inactive title colour. Query the system for the colours only if you draw your own frames (COLOR_ACTIVECAPTION, COLOR_INACTIVECAPTION).
- Only the active window receives input.
- Activating a primary window deactivates the other primary windows. The mouse activates a window by clicking any part of it, including the interior. A minimized window is activated from its taskbar button. Keyboard: Alt+Tab, and Shift+Alt+Tab in reverse. Alt+Esc also switches windows.
- Reactivation must not change an existing selection; selection and focus return to their earlier state.
- When a primary window is reactivated, it and all its secondary windows come to the top and keep their relative positions. Activating a secondary window brings its primary window and the primary's other secondary windows to the top.
- When a window becomes inactive, hide its selection feedback (highlighting, handles) so users know which window takes keyboard input. Exception: a drag-and-drop transfer may show feedback while the pointer is over the window, but do not activate the window unless the button is released there.

### Opening and Closing Windows
- When a primary window opens, add a taskbar entry (primary windows only, not secondary windows).
- If it was opened and closed before, restore its size and position, and where possible and fitting the selection state, scroll position and view type. A first opening uses a reasonable default size and position defined by the object or application. Window state may be stored in the registry (Chapter 11).
- Do not assume a fixed display size or orientation; follow the size and shape the system gives. Standard interfaces (such as SetWindowPlacement) place windows correctly for the current display.
- On reopening or restoring, check that the screen location is valid at the current resolution. If the title bar would not be visible, move the window until it is.
- Opening a primary window activates it and puts it at the top of the Z order. If it is already open on the same desktop, activate the existing window; restore it if minimized.

| File type | Action when the open operation is repeated |
|---|---|
| Document or data file | Activate the existing window of the object and show it at the top of the Z order |
| Application file | Show a message box saying an open window of the application already exists; offer to switch to it or to open another window. Either choice activates the chosen window at the top of the Z order |

- The user closes a window with the Close button or the Close command on the window shortcut menu. Double-clicking the title bar icon also closes it (compatibility only); document the Close button.
- If the application does not save changes automatically, then on Close ask whether to save changes, discard them or cancel the close. With no pending transactions, just close. Use the same for any other command that closes the primary window (Exit, Shut Down).
- Closing the primary window should usually close its dependent secondary windows. Whether it also ends the application process depends on the design: closing a text document halts its text processing; closing a printer window does not affect the print queue. In both cases the taskbar entry goes.

### Moving Windows
- The user moves a window by dragging its title bar or choosing Move on the window shortcut menu. Most configurations drag an outline and redraw the window at the new place; a display property can redraw it live. After Move, the arrow keys move it and Enter ends the move.
- Never let a window be moved so that it cannot be reached.
- A window need not be active to be moved; moving activates it.
- Moving may clip or reveal content and activation may change view state (the selection may show). Avoid any other change to the content when a window is moved.

### Resizing Windows
- Make primary windows resizable unless the information is fixed or cannot scale (Calculator).

### Sizing Borders
- The user resizes by dragging the sizing border (an outline moves with the pointer; some configurations redraw dynamically) or by the Size command on the window menu, then arrow keys and Enter.
- A window need not be active to be sized. Sizing makes it active and it stays active.
- When a window shrinks, decide how to redisplay its content by context. Usually redisplay at the new size; consider wrapping or scaling, unless readability or the structure of the information matters, in which case fix or clip it.
- You may set a maximum size. Consider reasonable use and screen size and orientation. Avoid a maximum smaller than the screen working area unless a bigger window has no benefit.

### Maximizing Windows
- The Maximize command makes the window its largest, optimum size. Put it on the window shortcut menu and as the Maximize title bar button.
- The default maximum is the whole display minus the taskbar (or other application-defined desktop toolbars). You may set less or, in some cases, more.
- On maximize, replace the Maximize button with Restore. Disable Maximize and enable Restore on the shortcut menu.

### Minimizing Windows
- Minimizing reduces the window to its smallest size. Offer it on the shortcut menu and as the Minimize title bar button.
- For a primary window, minimizing removes it from the screen and keeps its taskbar entry.
- On minimize, disable Minimize and enable Restore on the shortcut menu.

### Restoring Windows
- Support Restore to return a maximized or minimized window to its previous size and position.
- For a maximized window: enable Restore on the shortcut menu and replace the Maximize button with Restore.
- For a minimized window: enable Restore on the shortcut menu. The user restores it by clicking its taskbar button, choosing Restore on the taskbar button's shortcut menu, or pressing Alt+Tab (Shift+Alt+Tab).

### Size Grip
- A sizable window may have a size grip, a handle that is not exclusive to the sizing border; dragging it resizes like the border.
- Always place it at the lower right corner: at the right end of a horizontal scroll bar or the bottom of a vertical scroll bar. With a status bar, put it at the far corner of the status bar instead. Never show it in both places at once.

### Scrolling Windows
- If the content exceeds the window, support scrolling. Scrolling normally does not change input focus or selection.
- A scroll bar is a rectangular control with scroll arrow buttons, a scroll box and a shaft (Figure 7.5).
- Use a vertical bar, a horizontal bar or both, aligned with the edge of its orientation. If content never scrolls in a direction, show no bar for it.
- Common practice: show scroll bars if the view needs scrolling under any circumstance. Keep showing them when the window becomes inactive or is resized so that scrolling is not needed. Hiding them when inactive costs an extra step to activate; steady display gives a stable environment.

### Scroll Arrows
- Arrow buttons sit at each end, pointing away from the centre, in the direction the window moves over the data. A click moves the data by an increment, usually the size of a standard element (one line of text, one spreadsheet row) or a fixed unit. Use the same increment throughout a window, smooth but efficient.
- When no further scrolling is possible in a direction, disable that arrow. (The default system scroll bar does not disable arrows by itself, but supports it.)
- Pressed and held, arrows auto-repeat while the pointer stays over the arrow. If the pointer leaves while the button is held, repeating stops until the pointer returns.

### Scroll Box
- The scroll box (also elevator, thumb, slider) shows how far the view is from the top (vertical) or left edge (horizontal). A view in the middle puts the box in the middle.
- Its size reflects visible content against the whole file (Figure 7.6: proportional scroll box; a small box means a big document). If everything is visible, the box fills the bar and the arrows are disabled.
- Make the minimum scroll box size no smaller than the width of the window sizing border.
- Dragging the box scrolls. Update the view continuously while dragging. If that cannot run at a reasonable speed, scroll at the end of the drag.
- If the pointer moves outside the scroll bar during a drag, the box returns to its original place. The distance allowed off the bar is proportional to the bar width. Ending the drag there cancels the scroll. Moving back into the scroll-sensitive area resumes tracking.
- Dragging to the end of the bar implies scrolling to the end of that dimension, but the structure may extend beyond the data. Example: a spreadsheet with 65,000 rows but data only in the first 50: dragging to the bottom may go to the last row with data, and the arrow buttons scroll further to the end of the structure. Disabled arrows then tell the user whether they are at the end of the data or of the structure.

### Scroll Bar Shaft
- The shaft gives the box context and scrolls too: a click scrolls one visible area in the direction of the click (below the box in a vertical bar: one view height). Where possible keep an overlap with the previous view (the bottom line becomes the top line). The same applies above the box and horizontally (Figure 7.7).
- Press and hold in the shaft auto-repeats. Moving the pointer out of the scroll-sensitive area stops it; moving back resumes.

### Automatic Scrolling
- Support automatic scrolling in these cases:
  - Dragging a selection (starting or adjusting) past the window or scroll bar edge scrolls in the drag direction.
  - Dragging an object near the edge of a scrollable area scrolls it by the Chapter 6 auto-scroll rules. Base the increment on the destination context and, if suitable, on the object size.
  - Typing at the window edge or moving or copying an object to the edge scrolls so the user can focus on the insertion. Text scrolls one line at a time vertically; horizontal scrolling uses units larger than one character to avoid continuous or uneven scrolling. A graphic near the edge scrolls by its size.
  - An operation that makes a selection or moves the cursor scrolls the new selection and focus into view (Find selecting a match; completing a form field moving to a hidden next field).
  - Clicking a hyperlink to a place in the same document scrolls to the anchor.

### Keyboard Scrolling
- Use navigation keys. Arrow keys at the edge of a scrollable area scroll that way. Page Up and Page Down are like clicking the shaft but also move the cursor.
- Optionally use Scroll Lock: when on, navigation keys scroll the view without moving the cursor or selection.

### Placing Adjacent Controls
- You may put controls or status bars next to a scroll bar and shorten it for them. Take care: too many make scrolling hard, particularly if the bar becomes too short. For many controls, use a toolbar instead.

### Splitting Windows
- A window can be split into panes, for example to see two parts of a document, or different simultaneous views of the same information (Figure 7.8: Exploring window with a folder pane and a contents pane).
- Separate windows usually let users identify individual files better than panes. For multiple files in one task, consider window management techniques (Chapter 10).
- Panes may be part of the basic design or a user option. To split a window not pre-split, add a split box: a control next to the end of a scroll bar. Make it just big enough to hit; the default size of a sizing border is a guide. Place it at the top of the up arrow button of the vertical bar, or left of the left arrow of the horizontal bar (Figure 7.9).
- The user drags the split box to the wanted place. Change the pointer over the split box (split pointer). While dragging, move a representation of the split box and split bar with the pointer (Figure 7.10).
- At the end of the drag show a visual separator, the split bar, from one side of the window to the other. Its minimum size equals the current window sizing border setting. If the split box stays visible, place it next to the split bar.
- Dragging the split bar or box to the end of the scroll bar can close the split. Optionally double-click splits at a default place (the middle, or the last split place) or removes the split. This suits peer panes; not windows that must always be split, or specialised views.
- For a keyboard route add a Split command on the window or view menu. It splits in the middle or a context place; arrow keys move the split up or down; Enter sets it; Esc cancels. When split, the command becomes Remove Split.
- Other commands may create splits, for example specialised views, and closing a view pane or choosing another view may remove it.
- After a split, add scroll bars to panes that need them, and scroll content so the split bar does not hide it. Use a single scroll bar at the proper side for panes that scroll together. Give each pane its own bar if each scrolls independently (vertical bars of panes in a horizontally split window are typically separate).
- Keep each pane's view properties (view type, selection) independent. Show the selection only in the active pane, but if selection is shared across panes, show it in all and support adjusting it across panes.
- On closing, save the split state (number of splits, places, scrolled position in each, selection state) as view state to restore on the next opening. If the user's task more often uses the non-split view, restore the non-split view.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-07-01 | Primary windows hold the objects' main viewing and editing; secondary windows hold parameters, options and detail. | adopt | | app-shell, popover-dialog |
| w99-07-02 | A primary window has a frame, a title bar and optional menu bar, toolbars, status bar and scroll bars. | adapt | The app shell draws a title row, an optional top bar and status row; the frame is a 1 px rule, not a 3D border. | app-shell, top-bar |
| w99-07-03 | A sizable window has a border with handles for direct resizing. | leave | outside the desktop-only scope: the operating system draws and resizes the real window frame. | app-shell |
| w99-07-04 | The title bar identifies the contents and is the drag area for moving the window. | adopt | | app-shell, top-bar |
| w99-07-05 | The window shortcut menu opens from a secondary click or Alt+Space on the title bar. | leave | outside the desktop-only scope: system window menu; Apple's apps have no such menu. | menu |
| w99-07-06 | Never put your own buttons or controls in the title bar. | adapt | Apple toolbars sit in the title bar on macOS (reference/apple-desktop/2009-windows.md); put actions in the top bar below the title row and keep the title row to title and window controls. | top-bar, app-shell |
| w99-07-07 | Show a 16 x 16 pixel icon of the object at the upper left of the title bar. | adapt | Show the object's 16 px icon before the title; Apple shows a proxy icon after the first save (reference/apple-desktop/2009-windows.md). | icons, app-shell |
| w99-07-08 | A tool shows the application icon; a document window shows the document type icon, even before the first save. | adopt | | icons, app-shell |
| w99-07-09 | The title bar icon has its own shortcut menu with Close in place of Open; double-clicking it closes the window. | leave | outside the desktop-only scope: operating-system window chrome. | menu |
| w99-07-10 | The primary-button click on the title icon showing the window menu is compatibility only and is not documented. | leave | outside the desktop-only scope: operating-system plumbing. | - |
| w99-07-11 | Title text names the object and matches its icon and its name in the file system. | adopt | | app-shell, writing |
| w99-07-12 | The application name may follow the file name in the title; a utility puts the application name first, then a dash and the tool text. | adopt | | app-shell, writing |
| w99-07-13 | A new unsaved file gets a title Type (n), such as Document (1), that does not clash with existing names, and the same name is the Save As default; otherwise show (Untitled). | adapt | Sentence case: "Untitled document 1"; keep the same text as the Save dialog default. | writing, app-shell |
| w99-07-14 | Do not prompt for a name on New; let Save As confirm or change the proposed name. | adopt | | interaction, popover-dialog |
| w99-07-15 | Show the file name exactly as the file system does, without extension or path, unless the user chose to show extensions. | adopt | | app-shell, writing |
| w99-07-16 | Use the system functions (GetFileTitle, SHGetFileInfo) to format file names. | leave | outside the desktop-only scope: Win32 programming interface. | - |
| w99-07-17 | Mark multiple views of one file with a suffix like :2 that is not part of the file name. | adapt | Write "Report (view 2)" in the title; never save the mark in the file name. | app-shell, writing |
| w99-07-18 | Update the title text when the object's name changes. | adopt | | app-shell |
| w99-07-19 | The title and icon always show the outermost container; extra context follows the name in parentheses, kept short. | adopt | | app-shell, writing |
| w99-07-20 | Abbreviate a title that does not fit, keeping the identifying part. | adopt | Truncate in the middle or at the end with an ellipsis and a tooltip with the full name. | app-shell, tooltip |
| w99-07-21 | Do not draw in the title bar or add controls: its height varies and the system uses it for special controls. | adapt | Keep the title row fixed at one height with title and window controls only. | app-shell |
| w99-07-22 | Title bar command buttons run the same command as the window command and each has an equivalent on the window shortcut menu. | leave | Apple says otherwise: reference/apple-desktop/2009-windows.md: close, minimize and zoom buttons sit at the left of the title bar and have menu equivalents in the Window menu. | app-shell |
| w99-07-23 | Title bar buttons are Close, Minimize, Maximize and Restore. | leave | Apple says otherwise: reference/apple-desktop/2009-windows.md: close, minimize and zoom; zoom replaces maximize and restore. | app-shell |
| w99-07-24 | Do not show a button for a command the window does not support. | adopt | | app-shell |
| w99-07-25 | Close is the rightmost button with a gap between it and the others; Minimize precedes Maximize; Restore replaces Maximize or Minimize. | leave | Apple says otherwise: reference/apple-desktop/2009-windows.md: the window buttons are at the left of the title bar, close first. | app-shell |
| w99-07-26 | No context-sensitive Help button in primary windows; use a Help toolbar button; no sizing buttons in secondary windows. | adapt | Help is a toolbar button or link; dialogs show only a close control. | top-bar, popover-dialog |
| w99-07-27 | The user works in one active window; only it receives input. | adopt | | interaction |
| w99-07-28 | The active title bar uses the active title colour and inactive ones the inactive colour. | adapt | Inactive windows use the muted title token and lighter text; no colour change of hue. | colour, app-shell |
| w99-07-29 | Activate a window by clicking any part of it; switch with Alt+Tab, Shift+Alt+Tab and Alt+Esc. | leave | outside the desktop-only scope: operating-system window switching. | - |
| w99-07-30 | Reactivating a window restores its selection and focus unchanged. | adopt | | interaction |
| w99-07-31 | Reactivating a primary window brings its secondary windows with it, in the same relative order, and the reverse. | adopt | | popover-dialog, app-shell |
| w99-07-32 | Hide selection feedback in an inactive window; a drag transfer may show feedback without activating the window. | adapt | Show the selection in a quieter inactive tone, not hidden, so that status stays visible; drag feedback never activates the window. | interaction, data-table |
| w99-07-33 | A primary window gets a taskbar entry; a secondary window does not. | leave | outside the desktop-only scope: taskbar is operating-system plumbing. | - |
| w99-07-34 | Restore a reopened window's size, position, selection, scroll position and view type; open a first window at a reasonable default. | adopt | | app-shell, interaction |
| w99-07-35 | Do not assume a fixed display size; check that a restored window is on screen and that its title bar is visible. | leave | outside the desktop-only scope: display sizes other than 1440 and multi-monitor placement. | - |
| w99-07-36 | Opening an already open document activates its window; opening an already open application window asks whether to switch or open another. | adapt | Opening an object already open focuses its tab or window; no prompt. | interaction |
| w99-07-37 | Closing by the Close button or Close command; double-clicking the title icon is compatibility only. | adapt | Close button and the Close command; no icon double-click. | app-shell, interaction |
| w99-07-38 | If changes are not saved automatically, closing asks to save, discard or cancel; with nothing pending just close. | adopt | Use buttons Save, Don't save, Cancel. | popover-dialog, messages |
| w99-07-39 | Closing the primary window usually closes its dependent secondary windows; whether processes end depends on the design. | adopt | | popover-dialog |
| w99-07-40 | Move a window by dragging its title bar or by the Move command with arrow keys and Enter; never move it out of reach. | leave | outside the desktop-only scope: operating-system window movement. | - |
| w99-07-41 | A window need not be active to be moved or sized; the action activates it. | adopt | | interaction |
| w99-07-42 | Moving a window changes nothing in its content. | adopt | | interaction |
| w99-07-43 | Make primary windows resizable unless their content is fixed. | adopt | The page layout is fluid within its content widths. | layout, app-shell |
| w99-07-44 | Resize by dragging the sizing border or by the Size command with arrow keys and Enter. | leave | outside the desktop-only scope: operating-system window resizing. | - |
| w99-07-45 | On shrinking, redisplay content at the new size; wrap or scale unless readability or structure needs fixing or clipping. | adapt | Content reflows inside its min and max widths; tables scroll sideways rather than squash. | layout, data-table |
| w99-07-46 | A maximum window size smaller than the screen work area is avoided unless there is no benefit. | adopt | Content has a max width and centres. | layout |
| w99-07-47 | Maximize makes the window as large as the display minus the taskbar; the button becomes Restore and the menu command is disabled. | leave | outside the desktop-only scope: operating-system window state. | - |
| w99-07-48 | Minimize hides the window and leaves its taskbar entry; Restore is enabled on the menu. | leave | outside the desktop-only scope: operating-system window state and taskbar. | - |
| w99-07-49 | Restore returns a window to its previous size by taskbar button, taskbar menu or Alt+Tab. | leave | outside the desktop-only scope: operating-system window state and taskbar. | - |
| w99-07-50 | A size grip sits at the lower right corner, at the scroll bar junction, or at the far end of a status bar, never both. | adapt | One small resize mark at the lower right of a resizable panel or text area only; the window itself is resized by the system. | panel, shape |
| w99-07-51 | When content exceeds the window, support scrolling that leaves focus and selection unchanged. | adopt | | interaction, layout |
| w99-07-52 | Show a vertical, horizontal or both scroll bars aligned to the edge; none for a direction that never scrolls. | adopt | | layout, interaction |
| w99-07-53 | Keep scroll bars visible when the window is inactive or the content fits. | adapt | Always-visible scroll bar on a scrolling region (no overlay that vanishes), hidden only where nothing can scroll. | layout, accessibility |
| w99-07-54 | Scroll arrows at both ends scroll by a standard element, the same increment everywhere in the window. | adapt | Wheel and keys scroll by one row or line; arrow buttons are not drawn. | interaction |
| w99-07-55 | Disable a scroll arrow when no more scrolling is possible; press and hold auto-repeats while the pointer is on the arrow. | leave | outside the desktop-only scope: system scroll arrows are not drawn in this system. | - |
| w99-07-56 | The scroll box shows position, is proportional to visible content, fills the bar when all content shows, and has a minimum size of one sizing border width. | adapt | A scroll thumb with a minimum length token, proportional to content. | layout |
| w99-07-57 | Update the view continuously while dragging the scroll box; if that is too slow scroll at the end. | adopt | | interaction |
| w99-07-58 | Dragging the box far off the bar snaps it back and cancels the scroll; returning resumes tracking. | adapt | The scroll thumb tracks the pointer until release; no snap back. | interaction |
| w99-07-59 | The scroll bar end may mean the end of the data rather than the end of the structure. | adopt | | interaction |
| w99-07-60 | A click in the shaft scrolls one view height with an overlap of one line, and press and hold repeats. | adapt | Click in the track pages by view height minus one row. | interaction |
| w99-07-61 | Automatic scrolling when a selection drag passes the edge, when an object is dragged near the edge, and when typing or inserting at the edge. | adopt | | interaction |
| w99-07-62 | An operation that moves the cursor or selection (Find, next field, link anchor) scrolls it into view. | adopt | | interaction, link |
| w99-07-63 | Keyboard scrolling with arrow keys at the edge, Page Up and Page Down; optional Scroll Lock scrolls without moving the cursor. | adapt | Arrow, Page Up and Page Down keys; no Scroll Lock mode. | interaction, accessibility |
| w99-07-64 | Adjacent controls beside a scroll bar are kept few; use a toolbar for many. | adopt | | layout, top-bar |
| w99-07-65 | A window can be split into panes, for several parts of a document or different views of the same data. | adopt | | layout, panel |
| w99-07-66 | Separate windows identify files better than panes; for many files in one task use window management. | adopt | | layout, app-shell |
| w99-07-67 | Panes come from the design or a user option; add a split box at the top of the vertical scroll bar or left of the horizontal bar. | adapt | A drag handle on the pane divider; no split box on the scroll bar. | layout, panel |
| w99-07-68 | Dragging the split box shows a split pointer and a moving split bar; the split bar is at least one sizing border thick. | adapt | A divider of one rule width with a resize pointer; the divider moves with the pointer. | layout, divider |
| w99-07-69 | Dragging the split bar to the end of the scroll bar closes the split; double-click splits at a default place or removes the split. | adapt | Double-click the divider resets to the default width; dragging to the edge collapses the pane. | layout, panel |
| w99-07-70 | A Split command (Remove Split when split) gives keyboard access; arrow keys move the split, Enter sets, Esc cancels. | adapt | Keyboard resize of the divider with arrow keys on focus. | layout, accessibility |
| w99-07-71 | Add scroll bars to panes that need them, one shared bar for panes that scroll together. | adopt | | layout |
| w99-07-72 | Keep each pane's view properties and selection independent; show the selection in the active pane unless it is shared. | adopt | | layout, panel |
| w99-07-73 | Save the split state (count, places, scroll, selection) and restore it on reopening, or the non-split view if that is the usual one. | adopt | | layout, app-shell |
