---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "The Windows Interface Guidelines for Software Design: Chapter 9 Window Management"
document: windows-1995
chapters:
  - "Chapter 9 Window Management"
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 241-258 (printed pages 219-235; PDF 258 is a blank page)
read: in full
---

# Chapter 9 Window Management (Windows 1995)

## What it covers
How to manage a set of windows or views for one task, and how to choose a window model. Sections in order: Single Document Window Interface; Multiple Document Interface (opening and closing, moving and sizing, switching, alternatives); Workspaces; Workbooks; Projects; Selecting a Window Model (presentation of object or task, display layout, data-centered design, combination of alternatives). The real chapter title is "Window Management".

## Principles
- A single primary window with a few secondary windows is enough for most objects; the desktop and taskbar manage primary windows.
- Keep a one-to-one, data-centred relationship between an object and its window.
- Reopening an object activates its existing window instead of making a second one.
- Windows that share interface elements (menus, toolbars, status bar) need that sharing to be clear and stable.
- Multi-window models are suggestions, not standards; the system gives no programming interface for workspaces, workbooks or projects.
- Choose the model from the audience and their skill, the object or task, use of display space, and the move toward data-centred design.
- The interface parts of a set of windows must not dominate the user's work area.
- Let users choose which interface components are shown, and keep basic functions reachable when one is hidden.

## Rules and values
### Single Document Window Interface
- Express an object's interface as one primary window plus supplemental secondary windows where that works.
- Opening a window puts it at the top of the Z order and adds a taskbar entry, so users switch without shuffling windows.
- Support a single-instance model: if the user reopens the object, activate its existing window (within the same desktop). This reduces confusion and gives a one-to-one object-to-window relationship.
- OLE compound documents let the user assemble different object types in one primary window, so nothing needs a separate window for display or editing.
- Some objects (such as device objects) need no primary window, only a secondary window for properties. Then do not put Open in the object's menu; put a Properties command there and make it the default command.
- An object may have no window at all, with an icon as its only representation. This is very rare. Provide enough menu commands to control its activity.

### Multiple Document Interface
- Use MDI when the taskbar is not enough to manage related windows, for example several views of the same or related data in windows that share interface elements.
- MDI has one primary parent window that visually contains related document (child) windows. Each child is a primary window constrained to the parent instead of the desktop.
- The parent provides a visual and operational frame: children share its menu bar and can share a toolbar and status bar. These can change to reflect the active child.
- Figure 9.1: an MDI parent window (title, menu bar File Edit View Insert Format Tools Table Window Help, toolbar) with a child document window inside it.
- Secondary windows (dialog boxes, message boxes, property sheets) opened from the parent or a child are not contained or clipped by the parent. Show them following the normal secondary-window conventions, even when they apply to one child.
- Parent title bar: include the icon and name of the application or of the object that represents the work area.
- Child title bar: include the icon of the document or data file type and its filename.
- Support pop-up menus for the window and for the title bar icon, on the parent and on every child.

### Opening and Closing MDI Windows
- The user starts an MDI application by opening the application or a document of its type. Opening a document opens the parent first, then the child inside it.
- Provide an interface such as an Open dialog box so the user can open other documents of the application.
- When the user opens an MDI document from outside the parent (for example by double-clicking the file) and the parent is already open, open another instance of the parent rather than putting the document in the existing parent. Opening it in place can disrupt the set-up task environment (a macro file opened in the parent could affect other documents). Commands inside the parent let the user open a file into that parent.
- MDI children are primary windows: support closing them the same way, with a Close button in the title bar and a Close command in the window's pop-up menu.
- Unsaved changes on closing a child follow the normal primary-window conventions.
- Do not close the parent when a child closes, unless the parent gives no context or operations without an open child.
- When the parent closes, close all its children. Where possible preserve each child's state (size and position in the parent) and restore it when the user reopens the file.

### Moving and Sizing MDI Windows
- MDI lets the user move or hide the children as a set by moving or minimizing the parent.
- When the parent moves, keep the children's relative positions in it.
- Moving a child constrains it to the parent; a small parent interior may clip a child.
- Optionally resize the parent automatically when the user moves or resizes a child toward or away from the parent's edge.
- The parent minimizes to a taskbar entry; MDI children minimize inside the parent.
- Recommended look of a minimized child: a window sized down to show only part of its title area and its border. This avoids confusion with icons that represent objects.
- Figure 9.2: a minimized MDI child, a small title strip with buttons near the bottom of the parent's work area.
- Maximizing the parent expands it to its maximum size like any primary window.
- Maximizing a child expands it to its maximum size. When that exceeds the parent's interior, merge the child with the parent: the child's title bar icon, Restore button, Close button and Minimize button (if supported) go in the parent's menu bar in the same relative positions as in the child's title bar. Append the child's title text to the parent's title text.
- Figure 9.3: a maximized child merged into the parent: title "Application Name - Document Name", child icon and buttons at the ends of the menu bar.
- If the user switches from a maximized child to another child, show that one maximized too. When the user restores one child from maximized, restore all other children to their previous sizes.

### Switching Between MDI Child Windows
- Use the common mouse conventions for activating and switching primary windows.
- CTRL+F6 and CTRL+TAB are the recommended keyboard shortcuts for switching between children; add SHIFT to cycle backwards.
- Include a Window menu on the parent's menu bar with commands for switching between children and for managing or arranging them, such as Tile or Cascade.
- On switching, you may change the parent's menu bar, toolbar or status bar to match the child's commands.
- Keep as much consistent as possible: keep constant the menus that represent the document files and control the application or parent environment, such as File and Window.

### MDI Alternatives
- MDI makes the application the primary focus. To work with several documents in one parent, the user goes through the application's own interface to open them.
- The relationship between child windows and the files they show is not consistent: the parent contains the windows but not the files. This makes MDI harder for beginners.
- Because the parent does not hold the objects, MDI cannot persist well. After the parent is closed and reopened, the context cannot be restored, since application state is kept apart from the files last opened.
- MDI complicates OLE: a worksheet embedded in a text document, opened from an MDI application, has its window outside the parent, so task and window management break down.
- Confining children to the parent can be wrong for some tasks, such as designing with window or form layout tools.
- Nested child windows make it hard to tell a child in a parent from a primary window that is a peer on top.
- MDI is not the only way. Workspaces, workbooks and projects are single-window designs that keep some of MDI's benefits. They are suggestions, not standards; the system includes none of them and offers no programming interface for them, and some details are left to you.
- They can hold multiple objects or multiple views of the same data. A container may be defined to hold only certain types (an appointment book and an index card file both organise information but differ in display and type).

### Workspaces
- A workspace shares MDI traits: a parent window associates and manages related windows and shares menus, toolbars and status bar.
- Figure 9.4: a workspace: parent window with menu bar, toolbar, and a child window titled "Classical CD Review" plus an icon for it.

### Workspaces as a Container
- A workspace is based on a work-area metaphor (table, desktop, office). Unlike MDI it includes containment: contained objects can be shown the way files appear in folders.
- Objects in a workspace open as child windows of the workspace. To have its window in the workspace, an object must reside there.
- A workspace is itself an object: it can show as an icon and open into a window. Define its own commands and properties.
- Storage depends on the container type: the parent's content can be one file, or you devise your own mapping into the file system.
- Consider OLE so the workspace works with the shell and other applications, for example letting users move objects from the workspace to the desktop or folders. If they do, an object opened from there appears in its own window, with its own menu bar, not in the workspace.
- Include commands for creating new objects in the workspace and optionally a Save All command that saves the state of all opened objects.

### Workspaces for Task Grouping
- Because a workspace visually contains and constrains its objects' icons and windows, users can organise a set of objects for a task and move or switch to that set together.
- Child windows can share the parent's interface: if the workspace has a menu bar, children share it. If it has none, or the user may hide it, the menu bar should appear inside the document's child window.
- The parent can also give a frame for shared toolbars and status bars.

### Window Management in a Workspace
- Manage windows with the same conventions as MDI.
- When the workspace closes, close all windows in it. Retain their state (size and position in the workspace) and restore it on reopening.
- Minimizing the workspace makes it disappear while its taskbar entry stays. Minimized windows or icons inside it look and behave like minimized MDI children.
- Maximizing a window in a workspace can follow MDI: if the maximized size exceeds the workspace window, merge the child with it and put its title bar icon and buttons in the workspace menu bar.
- A workspace should offer a way to move between child windows: list open children on a Window drop-down menu and on the parent's pop-up menu, as well as direct activation.

### Workbooks
- A workbook manages a set of views with a book or notebook metaphor. Views of objects appear as sections in the workbook's primary window, not as child windows.
- Figure 9.5: a workbook: a spreadsheet window with tabs along the bottom ("New Che...", "Capitol Hill", "Fremont", "Loan Est.").
- Use tabs for navigation between sections. Put the tabs where they best fit the content and its organisation.
- Each section is a view of data, possibly a document. Workbooks suit ordered content, where section order matters. Optionally add a special section listing the content, like a table of contents; it can also be part of the navigation.
- A workbook is like an MDI parent with all children maximized. Sections can share the menu bar and status bar. When the user switches sections, change the menu bar to apply to the current object.
- Closing a workbook follows the common conventions for unsaved edits or unapplied transactions when any primary window closes.
- Consider OLE for transfer so users can move, copy and link objects into the workbook.
- You may add an Insert command to create objects, including a new tabbed section.
- You may add a Save All command that saves uncommitted changes or asks the user to save or discard them.

### Projects
- A project associates a set of objects and their windows without visually containing the windows. Icons in it open into windows that are peers of the project window, so each child can have its own taskbar entry.
- Unlike a folder, a project manages its content's windows: closing the project window closes all its children's windows; opening it should restore the children's windows to their previous state. (Closing a folder does nothing to an opened document's window.)
- Minimizing the project window may minimize the windows of the objects it contains; their taskbar entries remain.
- Let the user restore one child window without restoring the project window or other children.
- Let the user minimize any child independently without affecting the project window.
- Figure 9.6: a project: a project window listing "Entry Form", "Invoice Form", "Inventory Form", with separate peer windows for forms such as "Schedule".
- Objects stored in the project do not share the project window's menu bar or other areas. Give each object its own interface in its own window. You can provide toolbar palette windows shared among the objects' windows.
- As with workspaces and workbooks, a project should include commands to create new objects, to transfer objects in and out, and to save changes to its stored objects. It should also have commands and properties for the project object itself.

### Selecting a Window Model
- Consider: intended audience and skill level, how the object or task is presented, effective use of display space, and evolution toward data-centred design.

### Presentation of Object or Task
- What an object represents and how it relates to other objects decides how to present it. Simple self-contained objects may need no primary window, or only menu commands and a property sheet.
- An object with user-accessible content beyond properties (a document) needs only a primary window. The single document window suffices when the object is used as one unit, even with mixed content. Alternative views come from controls that change the view. Simple simultaneous views of the same data can use a window split into panes. The system uses the single document window style for most components, such as folders.
- MDI, workspaces, workbooks and projects fit better when an object needs multiple views or the task needs views of multiple objects. They group and focus a set of activities within the larger desktop.
- MDI suits homogeneous types. Users cannot mix different objects in one MDI parent unless you supply them. MDI can support simultaneous views of different objects.
- Use a workbook to optimise quick navigation of multiple views. It removes child-window management but limits the user's ability to see views side by side.
- Workspaces and projects give flexibility in viewing and mixing objects and windows. Use a workspace like MDI when you want to clearly separate the icons and windows used in a task. Use a project when you do not want to constrain child windows.
- A project gives the most freedom in placing windows but adds complexity: it can be harder to tell a project's child from windows of other applications.

### Display Layout
- On very high-resolution displays, menu bars, toolbars and status bars leave plenty of room. At VGA resolution this can be a problem: the interface components of a set of windows should not so dominate the work area that users cannot see or work with their data.
- MDI, workspaces, workbooks and projects let some components be shared across views. Within shared elements it must be clear when a component applies.
- You can switch content of shared components automatically, but decide which functions are common across views and present them in a consistent way. Example: if views share a Print toolbar button, keep it in a consistent location; if it shifts when the view switches, efficiency drops.
- Shared interfaces complicate customisation: say whether a customisation applies to the current context or to all views.
- Whatever the model, let users decide which interface components to display. Then make basic functions available if a component is hidden; for example, pop-up menus can stand in when the user hides the menu bar.

### Data-Centered Design
- The single document window interface best supports a simple, data-centred design and may be the easiest to learn.
- MDI supports a more conventional application-centred design. It suits multiple views of the same data, or contexts where the application does not show views of user data.
- Workspaces, workbooks and projects give single document window interfaces while keeping some MDI management techniques.

### Combination of Alternatives
- The single document window, MDI, workspaces, workbooks and projects are not exclusive; combine them. Documents can be shown in a workspace; workbooks and projects can be objects in a workspace; a project can hold a workbook as one of its objects.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-09-01 | Express an object's interface as one primary window plus a few secondary windows. | adopt | One app-shell page per object, dialogs and popovers for secondary content. | app-shell, popover-dialog |
| w95-09-02 | Reopening an object activates its existing window (single instance), keeping a one-to-one object and window relationship. | adapt | Opening an item already open focuses its existing tab or pane instead of making a second view. | app-shell, tabs |
| w95-09-03 | An object that needs no primary window gets a Properties command as default, not Open, and a secondary window only. | adapt | A settings object opens as a dialog or panel; its default menu command is Properties. | popover-dialog, menu |
| w95-09-04 | An object with no window at all needs enough menu commands to control it. | adopt | Any object shown only as an icon or row gets a full context menu. | menu |
| w95-09-05 | MDI: a parent window contains child document windows that share the parent's menu bar, toolbar and status bar, which change with the active child. | adapt | One top bar and tab strip shared by all open documents in the page; the top bar content follows the active tab. Child windows are not free-floating at 1440 px. | app-shell, tabs, top-bar |
| w95-09-06 | Secondary windows opened from a child are not clipped by the parent. | adapt | Dialogs and popovers layer over the whole page, never clipped by a tab panel. | popover-dialog |
| w95-09-07 | Parent title shows application or object icon and name; child title shows document type icon and filename; both support pop-up menus on the window and title icon. | adapt | Tab labels show type icon plus file name, with a context menu on each tab; page title shows the app or work area. | tabs, menu, icons |
| w95-09-08 | Starting an MDI app by opening a document opens the parent first, then the child inside it; provide an Open dialog for other documents. | adapt | Opening a file loads the app shell, then the document as a tab; an Open command lists more. | app-shell |
| w95-09-09 | Double-clicking a document from outside a running parent opens a new parent instance, not a child in the existing one. | leave | outside the desktop-only scope: file association and double-click from the operating-system shell. | - |
| w95-09-10 | Child windows close with a Close button in the title bar and a Close command in their pop-up menu; unsaved changes follow primary-window conventions. | adapt | Each tab has a close control and a Close menu item; unsaved changes ask Save, Don't Save, Cancel in a dialog. | tabs, popover-dialog |
| w95-09-11 | Closing a child does not close the parent unless the parent has no use without a child. | adapt | Closing the last tab leaves the app shell with an empty state, unless the shell is only a document holder. | app-shell, tabs |
| w95-09-12 | Closing the parent closes all children; preserve and restore each child's state (size, position) when the file is reopened. | adapt | Closing a workspace page closes all its tabs; restore open tabs, scroll and pane sizes when it is opened again. | app-shell, tabs |
| w95-09-13 | Moving the parent keeps child windows' relative positions; a child is constrained to the parent; optionally auto-resize the parent. | leave | outside the desktop-only scope: free-floating, movable child windows; the page has fixed regions at 1440 px. | - |
| w95-09-14 | A minimized child shows as a window shrunk to part of its title area and border, not as an icon. | leave | outside the desktop-only scope: minimised child windows; tabs replace them. | - |
| w95-09-15 | Maximizing a child merges it into the parent: icon, Restore, Close, Minimize move to the menu bar and the child title is appended to the parent title. | leave | outside the desktop-only scope: maximise and restore window chrome; the active tab already fills the work area. | - |
| w95-09-16 | When one child is maximized and the user switches, the next child is also maximized; restoring one restores all. | leave | outside the desktop-only scope: maximise and restore window chrome. | - |
| w95-09-17 | Switch children with CTRL+F6 and CTRL+TAB (SHIFT reverses). | adapt | Control+Tab and Shift+Control+Tab move to the next and previous tab; shortcuts shown in the menu. | tabs, interaction |
| w95-09-18 | A Window menu lists open children and holds arrangement commands such as Tile and Cascade. | adapt | A Window menu lists open documents and switches to them; Tile and Cascade are left because panes are not free-floating. | menu, tabs |
| w95-09-19 | On switching children, the menu bar, toolbar and status bar may change, but keep the File menu and Window menu constant. | adopt | Document-level and app-level menus stay fixed; only the content-specific items change. | top-bar, menu |
| w95-09-20 | Weigh MDI's limits (weak containment, weak persistence, awkward with embedded objects, bad for layout tools, nested windows hard to tell from peers) before choosing it. | adopt | Prefer a data-centred single page with tabs over nested windows; state restore is saved per workspace. | app-shell |
| w95-09-21 | Workspace: an object that contains other objects, opens them as child windows, can be shown as an icon and opened, and has its own commands and properties. | adapt | A workspace page lists its objects and opens each as a tab inside it; it has its own menu and Properties. | app-shell, tabs |
| w95-09-22 | A workspace offers New commands to create objects and optionally Save All. | adopt | New and Save All commands in the workspace menu. | menu |
| w95-09-23 | An object moved out of a workspace to the desktop or a folder opens in its own window with its own menu bar. | leave | outside the desktop-only scope: moving objects to the operating-system desktop and folders. | - |
| w95-09-24 | A workspace lets users group objects for a task and move or switch between them as a set. | adopt | Saved workspaces or tab groups for a task. | app-shell, tabs |
| w95-09-25 | Children share the workspace menu bar; if the workspace has none, or the user hides it, the menu bar appears inside the child window. | adapt | If the shared top bar is hidden, the document header carries its own menu button. | top-bar |
| w95-09-26 | A workspace closes all its windows and keeps their state; minimizing it leaves its taskbar entry; its minimized children look like minimized MDI children. | adapt | Close and restore keep tab state; minimise and taskbar entry are left. | app-shell |
| w95-09-27 | A workspace gives a way to move between child windows: a Window menu, the parent's pop-up menu, and direct activation. | adopt | Tab strip plus a Window menu and a tab-list popup. | tabs, menu |
| w95-09-28 | Workbook: views are sections of one primary window, navigated by tabs placed where they fit the content. | adopt | A tab strip above the content, or a vertical nav bar when there are many sections. | tabs, nav-bar |
| w95-09-29 | Use a workbook for ordered content; optionally add a contents section listing the content, usable as navigation. | adopt | Tab order has meaning; an optional overview tab lists sections. | tabs |
| w95-09-30 | Workbook sections share the menu bar and status bar; the menu bar changes to fit the current object; closing follows the unsaved-changes convention. | adopt | One top bar; items follow the active section; closing asks about unsaved changes. | top-bar, popover-dialog |
| w95-09-31 | A workbook offers transfer in and out (move, copy, link), an Insert command to add objects or tabbed sections, and Save All. | adapt | Insert menu adds a section; Save All saves or asks to save or discard; transfer by drag and drop and Copy and Paste. | menu, interaction |
| w95-09-32 | Project: a set of objects and windows associated without visual containment; each child can be a peer window. | leave | outside the desktop-only scope: peer top-level windows with their own taskbar entries; this system is one page. | - |
| w95-09-33 | Closing a project closes its children; opening it restores their windows; minimising it can minimise them. | leave | outside the desktop-only scope: multiple peer top-level windows and the taskbar. | - |
| w95-09-34 | Restore or minimise a single child without affecting the project window or the others. | leave | outside the desktop-only scope: minimise and restore of peer windows. | - |
| w95-09-35 | Project children have their own menu bars; only toolbar palette windows may be shared. | leave | outside the desktop-only scope: separate top-level windows with their own menu bars. | - |
| w95-09-36 | A project has commands to create objects, transfer objects in and out, save changes, and its own commands and properties. | adapt | The same New, transfer, Save and Properties commands apply to any container object. | menu |
| w95-09-37 | Simple self-contained objects need no primary window; a document needs one; change the view with controls; show simultaneous views in panes. | adopt | View switcher control and split panes inside one page. | app-shell, panel |
| w95-09-38 | Use MDI, workspaces, workbooks or projects when an object needs several views or a task needs views of several objects. | adopt | Use tabs or a workspace only when a task needs several objects at once. | app-shell, tabs |
| w95-09-39 | MDI suits homogeneous types; a workbook speeds navigation but limits side-by-side views; a workspace segregates a task's objects; a project avoids constraining windows. | adapt | Pick tabs for fast navigation, split panes for side by side, a workspace for a grouped task. | app-shell, tabs, panel |
| w95-09-40 | Interface components of a set of windows must not dominate the work area. | adopt | Fixed chrome at 1440 px stays thin; content gets the most room. | layout, app-shell |
| w95-09-41 | Shared components must make clear when they apply; keep common functions (for example a Print button) in a consistent place when the view switches. | adopt | Shared actions keep one fixed position across tabs. | top-bar, layout |
| w95-09-42 | Say whether a customisation applies to the current view or all views. | adopt | Customise dialogs label scope: this view or all views. | popover-dialog |
| w95-09-43 | Let users choose which interface components are shown, and keep basic functions available if one is hidden (for example a pop-up menu when the menu bar is hidden). | adapt | Toggles for sidebar, toolbar and status bar; context menus carry the hidden commands. | app-shell, menu |
| w95-09-44 | The single document window is the simplest, data-centred model; MDI is application-centred; workspaces, workbooks and projects keep single-window simplicity with MDI-like management. | adopt | Default to a single document page. | principles, app-shell |
| w95-09-45 | The models can be combined (documents in a workspace, workbooks or projects as objects in a workspace, a workbook inside a project). | adopt | A workspace tab can hold a document with its own sections. | app-shell, tabs |
