---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "The Windows Interface Guidelines for Software Design (1995): Chapter 6 Windows"
document: windows-1995
chapters:
  - "Chapter 6 Windows"
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 117-142 (printed pages 95-119)
read: in full
---

# Chapter 6 Windows (Windows 1995)

## What it covers
The chapter sets out how windows look and behave: the types of window, what a primary window is made of, and the basic
operations on a window. Sections in order: Common Types of Windows, Primary Window Components (frames, title bars, title bar
icons, title text, title bar buttons), Basic Window Operations (activating and deactivating, opening and closing, moving,
resizing, maximizing, minimizing, restoring, size grip, scrolling with its parts and automatic and keyboard scrolling,
placing adjacent controls, splitting). The real chapter title is "Windows". PDF page 142 is blank.

## Principles
- Consistency in window design matters because users then carry what they learned between windows and focus on their task, not on new conventions.
- Windows are classed by use: a primary window for most viewing and editing, and secondary windows for parameters, options and detail.
- The title text, title bar icon and taskbar or file-system label of an object should agree, so the user can always tell which window belongs to which object.
- A window that is split, scrolled or resized must keep the user's place and selection; moving or activating a window should not change its content.

## Rules and values
### Common Types of Windows
- Windows are classified by usage: primary windows (main viewing and editing) and secondary windows (parameters, options, more detail about objects or actions in the primary window).

### Primary Window Components
- A primary window has a frame (border) that defines its extent and a title bar that says what is viewed.
- Scroll bars appear when the content exceeds the window.
- A window may also have a menu bar, toolbars and status bars.
- Figure 6.1: a primary window with title bar icon, title text, window buttons, menu bar (File, Edit, View), sizing border, vertical scroll bar, status bar and size grip.

### Window Frames
- Every window has a boundary that defines its shape.
- A sizable window has a distinct border with control points (handles) for resizing by direct manipulation.
- If the window cannot be resized, the border coincides with the edge of the window.

### Title Bars
- The title bar sits at the top edge inside the border and spans the window width. It is also called the caption or caption bar.
- It identifies what the window is viewing, is the control point for moving the window and the access point for window commands.
- Clicking the title bar with mouse button 2 shows the window's pop-up menu. ALT+SPACEBAR also shows it.

### Title Bar Icons
- A primary window includes the small version of the object's icon, in the upper left corner of the title bar.
- A "tool" or utility application (one that does not create, load and save its own data files) uses the small version of the application's icon (Figure 6.2: Calculator).
- An application that creates, loads and saves documents uses the icon of its document or data file type (Figure 6.3).
- Show the data file icon even if the file has not been saved yet. Do not show the application icon first and switch after saving.
- In an MDI application, put the application icon in the parent window's title bar and the data file type icon in each child window's title bar (Figure 6.4).
- When a child window is maximized and its title bar is hidden and merged with the parent, show the child's icon in the parent's menu bar. With several child windows open, show only the icon of the active (topmost) one.
- Clicking the title bar icon with mouse button 2 shows the pop-up menu for the object. It holds a set similar to the commands for the icon it was opened from, except Close replaces Open.
- Define Close as the default command, so a double-click on the title bar icon closes the window.
- Clicking elsewhere on the title bar with button 2 shows the pop-up menu for the window.
- Clicking the title bar icon with button 1 also shows the window pop-up menu, kept only for compatibility with Windows 3.1. Avoid documenting it as the primary way; document button 2 instead.

### Title Text
- The title text names the object viewed. It should always correspond to the icon of the type shown in the title bar and match the label of the object's icon in the file system.
- You may include the application name. If used, put the data file name first, then a dash, then the application name (Figure 6.5: "Document - Application Name"). This order differs from the Windows 3.1 guidelines.
- A "tool" application that does not create or edit its own files (Calculator) shows its application name, as on its icon label.
- A tool application that works on files from other applications (a viewer or browser), or needs a context (Windows Explorer), shows the application name first, then a dash, then the specification text. The Explorer title includes the name of the container being shown.
- An MDI application uses its own name in the parent window and the data file name in child windows.
- When a child window is maximized, format the title as for a tool application: application name first, then the data file name (Figure 6.6: "Application Name - Document").
- When the user opens an application that displays a new data file, supply a name for the file and put it in the title bar even if unsaved. Use the type name plus a number: Document (n), Sheet (n), Chart (n), for example Document (1).
- Make sure the proposed name does not conflict with an existing name in the current directory. Also use it as the proposed default file name in the Save As dialog box.
- If a default name is impractical or inappropriate, show a placeholder such as (Untitled).
- Follow the same convention for a New command that creates new files. Avoid prompting for a name; offer a Save As dialog so the user can confirm or change the proposed name when they save, close or create a new file.
- Show a file name exactly as it appears in the file system, with its upper and lower case. Avoid showing the file extension or the path in the title bar.
- Use the system functions (GetFileTitle, SHGetFileInfo) to format a file name, so the user's setting for showing extensions is honoured.
- If the application supports several windows on the same file, you may distinguish the views in the title with a convention that is not mistaken for part of the file name, for example appending :n (Document:1). Do not include it in the file name given in Save As.
- If the name of the displayed object changes (for example, edited in its property sheet), update the title text.
- The title text and icon should always stand for the outermost container, the object that was opened, even if the user selects an embedded object or moves inside the hierarchy.
- If an extra specification is needed, place it after the file name and set it apart clearly, such as in parentheses, for example My HardDisk (C:). Because long file names are supported, avoid additional specification when possible. Complex or long additions make the window harder to identify.
- When the window is too narrow for the full title, you may abbreviate it, keeping the essential information that identifies the window.
- Avoid drawing directly into the title bar or adding other controls. They make the title harder to read because the title bar size varies, and the system uses the area for special controls (for example language input in some international versions).

### Title Bar Buttons
- Include command buttons for the common commands of the primary window in the title bar. They are shortcuts to window commands.
- Button 1 click invokes the command. Optionally button 2 click on a title bar button shows the window pop-up menu. For a pen, a tap invokes it; a barrel tap or the pen menu gesture may show the pop-up menu.
- The system has no context-sensitive Help button in primary windows (it exists for secondary windows). An application may offer a Help toolbar button. Avoid Maximize, Minimize and Restore buttons in secondary windows.

| Button | Command | Operation |
|---|---|---|
| Close | Close | Closes the window. |
| Minimize | Minimize | Minimizes the window. |
| Maximize | Maximize | Maximizes the window. |
| Restore | Restore | Restores the window. |

- When a command is not supported by a window, do not display its button.
- The Close button is always the rightmost button. Leave a gap between it and any other buttons.
- The Minimize button always comes before the Maximize button.
- The Restore button replaces the Maximize or Minimize button when that command is carried out.

### Basic Window Operations
- The basic operations are activation and deactivation, opening and closing, moving, sizing, scrolling and splitting.

### Activating and Deactivating Windows
- The user generally works in one window, the active window, usually at the top of the window Z order. It is shown by its title bar in the active window title colour.
- All other windows are inactive; they can run processes but only the active window receives input. An inactive title bar uses the system inactive window colour. An application can query the system for both colours (COLOR_ACTIVECAPTION and COLOR_INACTIVECAPTION through GetSysColor).
- Activating a primary window makes other primary windows inactive.
- With the mouse or pen the user activates a window by clicking or tapping anywhere in it, including its interior. A minimized window is activated by clicking (tapping) its taskbar button.
- Keyboard: ALT+TAB switches between primary windows, SHIFT+ALT+TAB in reverse order, ALT+ESC also switches.
- Reactivation must not affect an existing selection; selection and focus are restored to their previous state.
- When a primary window is reactivated, it and all its secondary windows come to the top of the window order and keep their relative positions. Activating a secondary window brings its primary window and the primary's other secondary windows to the top.
- When a window becomes inactive, hide the selection feedback (highlighting, handles) in it, to avoid confusion over which window takes keyboard input.
- Exception: during a drag and drop you may show transfer feedback if the pointer is over the window. Do not activate the window unless the user releases the mouse button (lifts the pen tip) in it.

### Opening and Closing Windows
- When a primary window opens, include an entry for it on the taskbar. Only primary windows, not secondary windows, have a taskbar entry.
- If the window was opened before, restore its size and position from when it was last closed. If possible, also restore related view information: selection state, scroll position, view type.
- On first opening, use a reasonable default size and position as defined by the object or application.
- Do not assume a fixed display size. Adapt to the shape and size the system defines; standard system interfaces (for example SetWindowPlacement) place windows relative to the current display.
- Opening a primary window activates it and puts it at the top of the window order.
- If the user opens a primary window that is already open on the same desktop, activate the existing window. If it is minimized, restore it too.

| File type | Action when repeating an Open |
|---|---|
| Document or data file | Activates the existing window of the object and shows it at the top of the window Z order. |
| Application file | Shows a message box saying a window of that application is already open, and offers to switch to it or open another. Either choice activates the chosen window and brings it to the top of the Z order. |
| Document file already open in an MDI application window | Activates the existing window of the file. Its MDI parent comes to the top of the Z order, and the file comes to the top within the parent. |
| Document file not open, but its MDI application is already running | Opens a new instance of the file's MDI application at the top of the Z order and shows the child window for the file. Optionally shows a message box saying a window of that application already exists and offers to use it or open a new parent window. |

- The user closes a primary window with the Close button in the title bar (a pen taps it) or the Close command in the window's pop-up menu.
- Double-clicking (double-tapping) the title bar icon also closes the window, kept for compatibility. Avoid documenting it as the primary way; document the Close button.
- On Close, if the application does not save changes automatically and unsaved changes or pending transactions remain, show a message asking whether to save, discard or cancel the Close before closing. With nothing pending, just close. Follow this for any command that closes the primary window (Exit, Shut Down).
- Closing the primary window closes its dependent secondary windows.
- The application design decides whether closing the window also ends the application's processes (a text document stops input and formatting; closing a printer window leaves queued jobs alone). In both cases closing removes the taskbar entry.

### Moving Windows
- The user moves a window by dragging its title bar with mouse or pen, or by the Move command on the window's pop-up menu.
- On most configurations an outline moves with the pointer and the window redraws at the new location when the move completes. A display setting can redraw dynamically.
- After choosing Move, the user moves the window with the arrow keys and ends with ENTER.
- Never allow a window to be placed where it cannot be accessed.
- A window need not be active to be moved; moving it activates it.
- Moving can clip or reveal content, and activation can change view state (the selection can show). Avoid any change to the content viewed when the user moves a window.

### Resizing Windows
- Make primary windows resizable unless the displayed information is fixed, as in Calculator.

### Sizing Borders
- The user resizes by dragging the sizing border at the window edge, or with the Size command on the window menu. An outline moves with the pointer; after the operation the window takes its new size. Some configurations can redraw dynamically.
- With the keyboard: choose Size, use arrow keys, press ENTER.
- A window need not be active to be resized. Sizing makes it active and it stays active.
- When the window gets smaller, decide how to show the information. The most common approach is to clip it. Where the user should see as much as possible, consider rewrapping or scaling, used carefully because they differ from most windows. Avoid them when readability or the structural relationship of the information matters.
- You can define a maximum size for a primary window; consider reasonable use in the window and the screen size and orientation.

### Maximizing Windows
- Include the Maximize command on the window's pop-up menu and as the Maximize title bar button.
- Maximizing grows the window to its largest, optimum size. The system default is the whole display minus the taskbar (or other application-defined desktop toolbars). For an MDI child the default fills the parent. You may define a smaller or, in some cases, larger size.
- When maximized, replace the Maximize button with the Restore button, disable Maximize and enable Restore on the pop-up menu.

### Minimizing Windows
- Include Minimize on the pop-up menu and as the Minimize title bar button.
- For primary windows, minimizing removes the window from the screen but leaves its taskbar entry. For MDI child windows, the window shrinks to a minimum size inside its parent.
- When minimized, disable Minimize on the pop-up menu and enable Restore.
- Because minimized windows changed in Windows 95, an icon is no longer a suitable way to show state. Consider a taskbar status indicator instead.

### Restoring Windows
- Support Restore to return a window to its previous size and position after maximize or minimize. For a maximized window enable Restore on the pop-up menu and swap the Maximize button for the Restore button.
- For a minimized window also enable Restore on the pop-up menu. The user restores it by clicking (tapping) its taskbar button, choosing Restore on the taskbar button's pop-up menu, or ALT+TAB or SHIFT+ALT+TAB.

### Size Grip
- A sizable window may include a size grip, a special handle for sizing. It is not exclusive to the sizing border. Dragging it resizes by the same conventions as the sizing border.
- Always put it in the lower right corner: at the right end of a horizontal scroll bar, or the bottom of a vertical scroll bar.
- With a status bar, put the grip at the far corner of the status bar instead. Never show it in both places at once.

### Scrolling Windows
- When the content exceeds the window, the window should support scrolling, commonly with a scroll bar: a rectangular control of scroll arrows, a scroll box and a scroll bar shaft (Figure 6.7).
- Use a vertical scroll bar, a horizontal one, or both. Align each with the edge of the orientation it supports. If the content never scrolls in a direction, do not include a scroll bar for it.
- Common practice: show scroll bars if the view ever needs scrolling. If the window becomes inactive or is resized so scrolling is not needed, keep showing them. Removing them when inactive could show more, but forces the user to activate the window to scroll; constant scroll bars are a more stable environment.

### Scroll Arrows
- Scroll arrow buttons sit at each end of the scroll bar, pointing in opposite directions away from the centre, in the direction the window "moves" over the data.
- A click (tap) scrolls the data in the arrow's direction by an appropriate increment. The increment depends on content and context and is typically based on a standard element: one line of text vertically, one row in a spreadsheet; or a fixed unit of measure.
- Keep the same scrolling increment throughout a window. Aim for smooth but efficient scrolling.
- When the window cannot scroll further in a direction, disable the arrow for it. (The default system support does not do this by itself, but lets you.)
- Pressing and holding an arrow auto-repeats scrolling while the pointer stays over it. If the pointer leaves the arrow while the button is held, auto-repeat stops, and resumes only when the pointer returns (also for pen tip).

### Scroll Box
- The scroll box (elevator, thumb, slider) moves along the bar to show how far the visible part is from the top (vertical) or left edge (horizontal). A view in the middle of the document puts the box in the middle of the bar.
- The scroll box size can vary to show the visible share of the whole content (Figure 6.8: proportional scroll box, small for a long document, large for a short one).
- If the whole document is visible, the box fills the whole bar and the arrows are disabled.
- The minimum size of the scroll box is no smaller than the width of a window's sizing border.
- The user can scroll by dragging the scroll box. Update the view continuously while dragging. If you cannot scroll at reasonable speed, scroll at the end of the drag instead.
- If the user drags the box and moves the pointer off the scroll bar, the box returns to its original position. The distance allowed before snapping back is proportional to the width of the scroll bar. If the drag ends there, the scroll is cancelled. If the pointer returns into the scroll-sensitive area, the box follows the pointer again.
- Dragging the box to the end of the bar means scrolling to the end of that dimension, which need not be the end of the structure. For a spreadsheet with 65,000 rows and data in the first 50, you may scroll to the last row with data. The user can use the arrows to go further to the end of the structure.
- Disabled arrows then give feedback: in the spreadsheet the arrow stays enabled at the end of the data (more can be scrolled) and is disabled only at the end of the spreadsheet.

### Scroll Bar Shaft
- The shaft gives context for the box and is part of scrolling. Clicking in the shaft scrolls the view by the size of the visible area in that direction: clicking below the box in a vertical bar scrolls one view height.
- Where possible overlap with the previous view (Figure 6.9): clicking below the box makes the bottom line the new top line. The same applies above the box and horizontally. This gives a common reference point.
- Holding mouse button 1 in the shaft auto-repeats. If the pointer leaves the scroll-sensitive area while pressed, scrolling stops; it resumes when the pointer returns (like dragging the box).

### Automatic Scrolling
- Support automatic scrolling, scrolling as a secondary result of another action, in these cases:
  - When the user starts or adjusts a selection and drags past the edge of the window or scroll bar, scroll in the direction of the drag.
  - When the user drags an object toward the edge of a scrollable area, scroll following the auto-scroll conventions of Chapter 5. Base the increment on the destination context and, if suitable, on the size of the dragged object.
  - When the user types at the edge of a window, or moves or copies an object to the edge, scroll so the inserted information is in focus. For text, scroll vertically a single line at a time; scroll horizontally in units larger than one character, to avoid continuous or uneven scrolling. For a graphic object near the edge, base scrolling on the object's size.
  - If an operation results in a selection or moves the cursor, scroll to show it. For a Find command that selects a match, scroll it into view. Completing a form field and moving to the next field may scroll the form to show that field.

### Keyboard Scrolling
- Use navigation keys to scroll with the keyboard. Pressing a navigation key moves the cursor; arrow keys at the edge of a scrollable area also scroll that way.
- PAGE UP and PAGE DOWN are comparable to clicking in the shaft, but also move the cursor.
- Optionally use SCROLL LOCK: when on, navigation keys scroll the view without changing the cursor or selection.

### Placing Adjacent Controls
- You may place controls or status bars next to a scroll bar and shorten the bar for them. Too many make scrolling difficult, particularly if the bar is reduced too much. For many controls, use a conventional toolbar instead.

### Splitting Windows
- A window can be split into two or more viewing areas, called panes, for example to see two parts of a document, or different simultaneous views of the same information (Figure 6.10: split Windows Explorer with folder tree on the left and contents on the right).
- Panes can show several files or containers, but separate windows identify files better as individual elements. When views of several files are one task, consider window management such as MDI.
- Panes can be part of the window's design or a user option. To allow splitting a window that is not presplit, include a split box: a control placed next to the end of a scroll bar that splits or adjusts the split.
- The split box size is just large enough to target with the pointer; the default size of a size handle such as the window sizing border is a good guide.
- Put the split box above the up arrow of the vertical scroll bar, or left of the left arrow of a horizontal scroll bar (Figure 6.11).
- The user splits by dragging the split box. When the pointer hot spot is over the split box, change the pointer image. While dragging, move a representation of the split box and split bar with the pointer (Figure 6.12).
- At the end of the drag, show the split bar, a separator from one side of the window to the other. Its size is at least the current setting for window sizing borders, so it adapts when the user changes border size. If the split box stays visible after the split, place it next to the split bar.
- You can support dragging the split bar or box to the end of the scroll bar to close the split.
- Optionally support double-click (double-tap) to split at a default location (the middle or the last split location) or to remove the split. It works best when the panes show peer views; it may not suit windows that must always be split, or specialized views.
- For keyboard splitting include a Split command on the window or view menu. It splits in the middle or at a context-defined place; arrow keys move the split box up or down; ENTER sets the split; ESC cancels split mode.
- Other commands may create a split: specialized views that split to a fixed or variable set of panes. The user can remove the split by closing a pane or selecting another view command.
- When a window is split, add scroll bars where the panes need scrolling. You may scroll pane content so the split bar does not hide what it covers.
- Use a single scroll bar, at the proper side, for a set of panes that scroll together. If panes scroll independently, each pane gets its own scroll bar; the vertical bars of panes in a horizontally split window are typically separate.
- When panes give separate views, keep each pane's view properties (view type, selection state) independent. Show the selection only in the active pane. If selection is shared across panes, show it in all panes and support adjusting it across panes.
- When a window closes, save its split state (number of splits, where they are, scroll position in each, selection state) as view state, to restore at the next opening.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-06-01 | Classify windows as a primary window for viewing and editing and secondary windows for options and detail. | adopt | | app-shell, popover-dialog |
| w95-06-02 | A primary window has a frame, a title bar, scroll bars as needed, and optional menu bar, toolbars and status bar. | adapt | The app shell draws top bar, optional menu, content and optional status bar; the browser or OS supplies the frame and scroll bars. | app-shell, top-bar |
| w95-06-03 | A sizable window has a border with resize handles; a fixed window's border is its edge. | leave | outside the desktop-only scope: the operating system draws the window frame and resize border. | - |
| w95-06-04 | The title bar names what the window views and is the control point for moving and the access point for window commands. | adapt | The top bar shows the object name and holds the window-level actions; moving the window is left to the OS. | top-bar, page-header |
| w95-06-05 | Mouse button 2 (or ALT+SPACEBAR) on the title bar opens the window's pop-up menu. | leave | outside the desktop-only scope: the window menu belongs to the OS; the guide defines the right-click context menu for in-page objects instead. | - |
| w95-06-06 | Show the small object icon at the left of the title; use the application icon for tool apps, the data-file-type icon for document apps, and show it even before first save. | adapt | The top bar shows the object-type icon at the leading edge from the first moment; tool pages show the app icon. | top-bar, icons |
| w95-06-07 | In MDI, the parent title bar has the app icon and each child has the file-type icon; a maximized child's icon moves to the parent's menu bar. | leave | outside the desktop-only scope: MDI parent and child windows are not part of this system. | - |
| w95-06-08 | Button 2 on the title bar icon opens the object's pop-up menu, with Close in place of Open; double-clicking the icon closes the window; the button 1 menu is for compatibility only. | leave | outside the desktop-only scope: operating-system window-menu behaviour. | - |
| w95-06-09 | Title text names the object, matches the icon and the object's label in the file system. | adopt | The page title equals the object's label wherever else it appears (nav item, table row). | page-header, top-bar |
| w95-06-10 | Title order is document name, a dash, then application name; tool apps show the application name; tool apps with a context show application name, dash, specification. | adapt | Show the object name first and the app name after it; a tool page shows the tool name, then the context after a dash. | top-bar, page-header |
| w95-06-11 | In MDI, the parent shows the app name, children the file name, and a maximized child shows app name then file name. | leave | outside the desktop-only scope: MDI is not part of this system. | - |
| w95-06-12 | Name a new unsaved object with the type name and number, such as Document (1), and use that as the default name in Save As; use (Untitled) when no name fits. | leave | Apple says otherwise: reference/apple-desktop/2014-windows.md: name a new document window "untitled", lowercase, with no "1"; the next is "untitled 2". | - |
| w95-06-13 | Make sure the proposed new name does not clash with an existing name in the folder. | adopt | | form, messages |
| w95-06-14 | For New, avoid prompting for a name; offer a Save As dialog that confirms the proposed name on save or close. | adopt | | popover-dialog, form |
| w95-06-15 | Show a file name exactly as the file system shows it, with its case; avoid showing the extension or the path in the title. | adopt | Titles show the display name only; never a path (matches Apple 2014). | top-bar, page-header |
| w95-06-16 | Use the system functions to format file names so the user's extension setting is honoured. | leave | outside the desktop-only scope: Win32 programming interface (GetFileTitle, SHGetFileInfo). | - |
| w95-06-17 | Distinguish several windows on the same file with a suffix such as :n that is not part of the file name or the Save As name. | leave | outside the desktop-only scope: several windows on one file is window management by the OS. | - |
| w95-06-18 | Update the title when the object's name changes. | adopt | | page-header, form |
| w95-06-19 | Title and icon always name the outermost opened object, not an embedded object or the current place inside it. | adapt | The page title stays the object; the place inside it shows in a breadcrumb or section label, not in the title. | page-header, top-bar |
| w95-06-20 | If a specification is needed, put it after the name in parentheses, such as My HardDisk (C:); avoid long additions. | adopt | One short qualifier after the name; no long additions. | page-header |
| w95-06-21 | Abbreviate a title that does not fit, keeping what identifies the window. | adapt | Truncate with an ellipsis at the end and show the full title in a tooltip. | page-header, tooltip, typography |
| w95-06-22 | Avoid drawing into the title bar or adding controls to it. | adapt | Keep the top bar's title area free of controls; put actions in a separate group at the trailing end. | top-bar |
| w95-06-23 | Title bar buttons are shortcuts for the common window commands; a click invokes the command. | leave | outside the desktop-only scope: window buttons (close, minimize, maximize) belong to the OS. | - |
| w95-06-24 | Do not show a button for a command the window does not support. | adopt | Hide actions the page cannot do; do not show dead buttons. | button, top-bar |
| w95-06-25 | Close is the rightmost title bar button with a gap before the others; Minimize precedes Maximize; Restore replaces Maximize or Minimize. | leave | outside the desktop-only scope: OS window buttons. | - |
| w95-06-26 | Avoid Maximize, Minimize and Restore buttons in secondary windows. | adopt | Dialogs and popovers have a close action only. | popover-dialog |
| w95-06-27 | Offer a Help command as a toolbar button where context help is needed. | adopt | A help action as a button in the top bar. | top-bar, button |
| w95-06-28 | The active window is shown by an active title colour and the others by an inactive colour; only the active window takes input. | adapt | Inactive panes and windows use the muted-text token; focus is shown by the 2 px focus ring token. | colour, accessibility, interaction |
| w95-06-29 | Activate a window by clicking anywhere in it, by ALT+TAB, SHIFT+ALT+TAB or ALT+ESC, or by its taskbar button. | leave | outside the desktop-only scope: window switching belongs to the OS. | - |
| w95-06-30 | Reactivation must not change the existing selection; selection and focus return as they were. | adopt | | interaction |
| w95-06-31 | Reactivating a primary window brings its secondary windows with it, keeping their relative positions, and the reverse. | leave | outside the desktop-only scope: window ordering is managed by the OS. | - |
| w95-06-32 | Hide selection feedback in a window when it becomes inactive; drop-target feedback is the exception during a drag. | adapt | A selection in an unfocused region turns to the quiet selection fill instead of the accent fill; drag feedback still shows. | interaction, data-table |
| w95-06-33 | Do not activate a window under a drag until the drop happens in it. | leave | outside the desktop-only scope: window activation during drag and drop is OS behaviour. | - |
| w95-06-34 | A primary window has a taskbar entry; a secondary window does not. | leave | outside the desktop-only scope: taskbar integration. | - |
| w95-06-35 | Reopen a window at its last size and position, and restore selection, scroll position and view type; open first time at a reasonable default. | adapt | Restore selection, scroll position, view type and filters when a page is reopened; size and position are the OS's. | interaction, app-shell |
| w95-06-36 | Do not assume a fixed display size; adapt to the system's shape and size. | leave | outside the desktop-only scope: widths other than 1440 are not drawn. | - |
| w95-06-37 | Opening a primary window activates it and puts it on top; opening one already open activates the existing window and restores it if minimized. | adapt | Opening an object that is already open goes to the existing view rather than a second copy. | app-shell, interaction |
| w95-06-38 | Repeating Open on an application file shows a message offering to switch to the open window or open another; a document file in an MDI app activates the existing window. | leave | outside the desktop-only scope: launching and application instances are OS behaviour. | - |
| w95-06-39 | Close with unsaved changes asks to save, discard or cancel; with nothing pending it just closes; the same for Exit and Shut Down. | adopt | A dialog with Save, Discard and Cancel; no dialog when nothing is pending. | popover-dialog, messages |
| w95-06-40 | Closing a primary window closes its dependent secondary windows. | adopt | Closing a page closes the dialogs and popovers it opened. | popover-dialog |
| w95-06-41 | Closing a window removes its taskbar entry; whether processes end depends on the app. | leave | outside the desktop-only scope: taskbar and process lifetime. | - |
| w95-06-42 | A window is moved by its title bar, by the Move command with arrow keys and ENTER, without needing to be active; never allow it to be moved out of reach. | leave | outside the desktop-only scope: window moving belongs to the OS. | - |
| w95-06-43 | Moving a window must not change the content viewed. | adopt | | interaction |
| w95-06-44 | Make primary windows resizable unless the information is fixed. | adapt | Pages reflow within the 1440 px frame; fixed tools such as a calculator keep a fixed panel width. | layout, tool-page |
| w95-06-45 | Resize by dragging the sizing border, the Size command and arrow keys, or a size grip; sizing makes the window active. | leave | outside the desktop-only scope: window resizing belongs to the OS. | - |
| w95-06-46 | When a window shrinks, usually clip the content; rewrap or scale only with care, and avoid it where readability or structure matters. | adapt | Reflow text; clip or scroll tables and keep their column order; do not scale type. | layout, data-table |
| w95-06-47 | You can define a maximum window size from reasonable use and screen size. | adapt | Set a maximum content width token for reading pages. | layout, reading-page |
| w95-06-48 | Maximize, Minimize and Restore commands exist on the window menu and as title bar buttons, and swap state as the window changes. | leave | outside the desktop-only scope: window state commands belong to the OS. | - |
| w95-06-49 | A maximized window fills the display minus the taskbar. | leave | outside the desktop-only scope: the OS decides the maximum size. | - |
| w95-06-50 | Consider a taskbar status indicator instead of a minimized icon to show state. | leave | outside the desktop-only scope: taskbar status notification. | - |
| w95-06-51 | Put the size grip in the lower right corner, at the end of the status bar if there is one; never in both places. | leave | outside the desktop-only scope: resize grip is a window-frame feature. | - |
| w95-06-52 | Scroll when content exceeds the window; use vertical, horizontal or both, aligned with the edge; no bar for a direction that never scrolls. | adopt | Use the browser's scroll bars; no bar where content never scrolls in that direction. | layout |
| w95-06-53 | Keep scroll bars visible even when inactive or when content fits, for a stable environment. | adapt | Reserve the scroll bar's width so content does not shift when it appears (as Apple 2014 says); the 15 px persistent bar is the reference. | layout |
| w95-06-54 | Scroll arrows point away from the centre; a click scrolls by a standard element (a line or a row); keep one increment throughout a window. | adapt | Use native scroll bars; keyboard and wheel steps are one row or line; one step size per region. | layout, data-table |
| w95-06-55 | Disable a scroll arrow when scrolling in that direction is not possible. | adopt | Native scroll bars do this. | layout |
| w95-06-56 | Holding a scroll arrow auto-repeats, and stops when the pointer leaves it. | leave | outside the desktop-only scope: native scroll bar behaviour. | - |
| w95-06-57 | The scroll box shows position and, being proportional, the visible share; the minimum is the width of a sizing border; no box change when everything is visible and arrows disabled. | adopt | Use native scroll bars; never fake them. | layout |
| w95-06-58 | Dragging the scroll box updates the view continuously. | adopt | | layout |
| w95-06-59 | Dragging the scroll box far off the bar snaps it back and cancels the scroll. | leave | outside the desktop-only scope: native scroll bar behaviour. | - |
| w95-06-60 | Dragging the box to the end may mean the end of the data, not the end of the structure; the arrows go further. | leave | outside the desktop-only scope: spreadsheet structure scrolling is app-specific and native scroll bars decide. | - |
| w95-06-61 | A click in the shaft scrolls one visible area, with one line of overlap with the previous view. | adopt | Page Up, Page Down and shaft clicks keep one row of overlap in long lists and tables. | data-table, layout |
| w95-06-62 | Holding the mouse in the shaft auto-repeats and stops when the pointer leaves the bar. | leave | outside the desktop-only scope: native scroll bar behaviour. | - |
| w95-06-63 | Scroll automatically when a selection drag passes the edge. | adopt | | data-table, interaction |
| w95-06-64 | Scroll automatically when an object is dragged toward the edge of a scrollable area, with an increment based on the destination and object size. | adopt | | interaction |
| w95-06-65 | When typing or inserting at the edge, scroll so the new content is in focus: one line vertically, more than one character horizontally. | adopt | | text-field, interaction |
| w95-06-66 | When an operation selects or moves the cursor (Find, next field), scroll the new selection into view. | adopt | | interaction, form, data-table |
| w95-06-67 | Support navigation keys for scrolling; arrow keys at the edge scroll; PAGE UP and PAGE DOWN match the shaft click and move the cursor. | adopt | | interaction, data-table |
| w95-06-68 | SCROLL LOCK optionally lets navigation keys scroll without moving the cursor or selection. | leave | outside the desktop-only scope: a keyboard toggle most keyboards no longer have. | - |
| w95-06-69 | Controls or status bars next to a scroll bar are allowed in moderation; many controls belong in a toolbar. | adapt | Apple 2014 says do not put controls in the scroll bar; put controls in a toolbar or status bar below the region instead. | layout, top-bar |
| w95-06-70 | Split a window into panes for two parts of a document or simultaneous views of the same data. | adopt | Two or more regions with a divider (app-shell sidebar and content, list and detail). | app-shell, divider |
| w95-06-71 | Prefer separate windows to panes for several files; use MDI when several files form one task. | adapt | Use tabs or separate pages for several objects, not panes. | tabs, app-shell |
| w95-06-72 | A split box next to a scroll bar's end lets the user split a window that is not presplit. | leave | outside the desktop-only scope: split box in the scroll bar; Apple 2014 puts no control in the scroll bar. | - |
| w95-06-73 | Show a pointer shape change over the split box and move a split box and bar with the pointer while dragging. | adapt | A resize cursor over the divider and a live line while dragging. | divider, interaction |
| w95-06-74 | The split bar runs edge to edge and is at least the sizing-border width. | adapt | A 1 px divider with a wider invisible hit area. | divider |
| w95-06-75 | Dragging the split bar to the scroll bar's end closes the split; double-click may split at a default place or remove the split. | adapt | Dragging a divider to the edge collapses the pane; double-click resets it to its default width. | divider, interaction |
| w95-06-76 | Offer a Split command on the window or view menu, with arrow keys, ENTER and ESC for the keyboard. | adapt | The divider takes keyboard focus; arrow keys move it, ENTER confirms and ESC cancels. | divider, accessibility |
| w95-06-77 | Other commands may split a window into a fixed or variable set of panes; closing a pane or choosing another view removes a split. | adopt | | app-shell |
| w95-06-78 | Add scroll bars to panes that need scrolling; scroll pane content so a split bar does not hide it. | adopt | | layout |
| w95-06-79 | One scroll bar for panes that scroll together; one per pane when each scrolls independently. | adopt | | layout |
| w95-06-80 | Keep each pane's view type and selection independent; show the selection only in the active pane, unless it is shared, then show it in all panes. | adopt | | app-shell, interaction |
| w95-06-81 | Save a window's split state (number, places, scroll positions, selection) and restore it on reopening. | adopt | Remember pane widths, scroll positions and selection per page. | app-shell, interaction |
