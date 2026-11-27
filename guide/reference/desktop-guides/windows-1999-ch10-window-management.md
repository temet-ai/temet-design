---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Microsoft Windows User Experience: Chapter 10 Window Management"
document: windows-1999
chapters:
  - Chapter 10 Window Management
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 274-292 (printed pages 254-270)
read: in full
---

# Chapter 10 Window Management (Windows 1999)

## What it covers
How to manage a set of windows or views for related tasks, and which model suits which job. It starts with choosing a model (presentation of the object or task, display layout), then covers five models in order: single-document window, workbook, Web-style application, project, and multiple-document interface (MDI). Each model ends with its design trade-offs. The models can be combined.

## Principles
- Choose the model from the audience and its skill level, the objects or tasks to present, and the effective use of display space.
- The models are not exclusive; combine them or design others.
- Interface components must not dominate the work area so much that the user cannot see or manipulate data.
- Keep common functions in the same place in every view; a moving button costs the user efficiency.
- Most users never change the defaults, so the default configuration matters most.
- Web-style freedom does not remove the need for consistency: with the system, with Web conventions, and within the application.
- Always show the user where they are and how to get where they want to go.

## Rules and values
### Selecting a Window Management Model
- Consider the intended audience and skill level, the objects or tasks, and the effective use of display space.
- The models in the chapter are not exclusive. Combining them, or designing others, may be better.

### Presentation of Object or Task
- To decide how to present an object's view, determine what the object represents, how it is used and how it relates to other objects.
- Some objects (device objects such as mouse, keyboard, display) need no primary window; they use only a secondary window to view and edit properties.
- An object may have no window and an icon as its only representation. This is rare. Then provide an adequate set of object menu commands so the user can control its activity.
- Typically an object needs a primary window plus secondary windows.
- When an object has several views, or the user's task needs views of several objects, use a construct that groups the views and supports managing them.

### Display Layout
- Decide how many simultaneous views the user needs to work most efficiently, and how much data each view must show.
- Consider the configuration you recommend. On very high-resolution displays, menu bars, toolbars and status bars have little impact. At VGA resolution they can limit the data the user can see.
- Window or view interface components must not so dominate the work area that data is hard to see or manipulate.
- Consider sharing interface components (menu commands, controls) among views. Make clear which component applies to which view by enabling or disabling it.
- Identify the functions common to all views and present them consistently. Example: if views share a Print toolbar button, put it in a consistent place; if it moves when views switch, efficiency drops.
- Shared interfaces make user customisation harder: the application must show whether a customisation applies to the current view or to all views.
- When supporting customisation, do not neglect the default configuration; most users make no changes.

### Single-Document Window Interface
- A single primary window is enough when the object's primary presentation or use is as a single unit, such as a folder or document, even if it contains different types.
- The primary window holds the primary view or work area. Secondary windows hold supplemental or specialised input and information about objects in the primary window.
- The desktop and taskbar manage primary windows: opening a window puts it at the top of the Z order and adds a taskbar entry.
- Support alternative views in the primary window with commands and controls that change the view (the standard folder window is the example).
- Simple simultaneous views of the same data can be done by splitting the window into panes, as in Windows Explorer.
- If the application has several viewing options, create a View menu holding the viewing commands.
- Let the user move between panes by clicking their contents, or with ctrl+tab; shift+ctrl+tab moves in reverse. If tab and shift+tab are not used by the pane's contents, they can also move between panes.
- COM allows compound documents: objects of different types embedded or linked in one primary window, so no separate window is needed. (See Chapter 12.)
- A single-instance model activates the existing window (within the same desktop) when the user reopens the object. This gives a data-centred, one-to-one relation between object and window.

### Workbooks
- A workbook manages a set of views with the metaphor of a book or notebook. Views of objects appear as sections in the workbook's primary window, not in separate child windows.
- Figure 10.1: A sample workbook, a spreadsheet window with a menu bar, formula bar, grid, and sheet tabs (Sheet1, Sheet2, Sheet3) at the bottom, status bar "Ready" and "NUM".

#### Workbook Design
- Use tabs as the navigation between sections. Place the tabs to fit the content and organisation.
- Each section is a view of data, possibly an individual document.
- A workbook suits ordered content, where the order of sections matters, better than a folder or workspace does.
- You can include a special section listing the contents of the workbook, like a table of contents. It can also be part of the workbook's navigation.
- COM can support transfer operations (move, copy, link) for objects in the workbook.
- Consider an Insert command that creates a new object and adds a new section tab.
- Consider a Save All command to save uncommitted changes or prompt the user to save or discard them.
- When the user closes the workbook, follow the normal conventions for unsaved edits or unapplied transactions.

#### Design Trade-offs
- A workbook saves screen space by sharing interface elements (menu bar, status bar) across views, and gives quick navigation to multiple views.
- It is not the right choice if you need simultaneous views.

### Web-Application Interface
- The Web is a well-established model for moving between views using hyperlinks and commands such as Back and Forward. Windows lets a locally run application have that richness.

#### Web-Style Design
- Three ways to bring Web access in: run the application within the browser; include the WebBrowser control to display HTML content; mimic the Web form of presentation and navigation.

#### Consistency
- Stay consistent with common operating-system conventions. Example: a navigational hyperlink is shown when the pointer changes to the pointing hand over the link area.
- Stay consistent with de facto Web conventions. The terms "home", "back" and "forward" have accepted meanings and must be used consistently.
- Stay internally consistent: layout and navigation consistent from page to page. Headers, footers, navigation aids, fonts, colour and general layout conventions must suit their purpose.

#### Navigation Design
- Support for navigation and organisation is the key success factor. Always indicate where the user is and how to reach where they want to go.
- Divide the functionality into separate activities and tasks, work out their relationships and the paths to them, then map the navigation.
- A central context or home page is a useful, consistent starting point and reference point.
- Balance breadth and depth. Avoid a very shallow hierarchy that forces the user to backtrack to a page to reach others. Also avoid making the user pass through many levels of menus to reach information.
- When a page is reachable from several places, do not assume the user came from one context. Label all contexts so users know where they are.
- When the application does not run in the browser, provide your own navigation bar. Make Forward and Back work properly and keep an internal history log.
- Users rarely understand what Back and Forward do beyond moving back or forward from the current location.
- Do not rely only on basic navigation controls. Back sometimes goes to the same level and sometimes up a level. Provide additional controls that navigate within a specific level.
- Do not confuse Next and Previous with Back and Forward. Next and Previous imply navigation at the same level.
- Be specific in defining general navigational controls. Instead of a Previous button, use a descriptive label such as "Selecting a Product". Thumbnail graphics (screen miniatures) can represent previous pages.
- Decide whether supplemental parameter-gathering interfaces are new pages in the navigation stack or a separate dialog box. Consider the flow of the task and the importance of a centralised context.

#### Page Design
- A page is the span of information that can be viewed in a window; it often does not match a printed page. Design pages for on-screen viewing.
- Rule of thumb: limit page size to a single maximised window. Users have trouble reading and retaining documents that need extensive scrolling, and may miss content outside the view.
- Design for the target audience's resolution. Many users use 800 x 600; to reach the maximum number of users, target 640 x 480.
- If information must scroll, create an embedded list rather than making the whole page scroll.
- Design the page horizontally to fit within a maximised window.
- Menus on a page's window may seem extraneous when commands are embedded in the page, but menus are valuable for global commands, primary navigation and documenting keyboard shortcuts.
- Consider shortcut menus for quick access to actions on a single object.
- Avoid designing menus as part of a page's content; they are hard to find.
- The user can override formatting of Web-based content hosted in the browser. Keep the application usable when the user changes colour, font and accessibility options in Internet Explorer.
- As a general rule, use hyperlinks to navigate to locations and buttons to carry out actions.
- Tell users when a link goes outside the local context. Consider placing such links in a separate location or distinguishing them (a graphic or description that makes a link to another document obvious).
- Avoid navigational dead ends. Provide links that return to the previous page; at a minimum, a link back to a primary navigation page such as the home page or table of contents.
- Follow the World Wide Web Consortium standards for accessibility of Web content, so the application reaches the widest range of users and works with automation tools.

#### Design Trade-offs
- Benefits: richer visual expression, hyperlink navigation conventions, a more document-oriented design.
- Costs: like workbooks, views are limited to one window; a secondary navigation interface is required; keyboard access is more cumbersome and restricted.

### Projects
- A project associates a set of objects and their windows. It is like MDI but does not visually contain the child windows.

#### Project Design
- A project is like a folder: objects shown as icons inside it open into primary windows that are peers of the parent window. Each child window can have its own taskbar entry.
- Unlike a folder, a project manages the windows of its contents. Closing a folder does not affect an opened document's window; closing a project window closes all child windows of its objects.
- Opening a project window should restore its objects' windows to their previous state.
- When the user minimises a project window you may minimise the windows of its objects; their taskbar entries remain.
- Let the user restore a specific child window without restoring the project window or the other windows, and minimise any child window without affecting the project window.
- Figure 10.2: A sample project, a project window with three child windows (Install, Sample Project, Entry Form) shown as peers, each with its own taskbar button.
- Windows of objects in a project do not share the project window's menu bar or other areas. Put each object's interface elements in its own window.
- Toolbar palette windows can be shared by the windows of the project's objects.
- As with workbooks, include commands to create objects within the project, to transfer objects in and out, and to save changes to the objects.
- Include commands and properties for the project object itself.

#### Design Trade-offs
- A project gives the most flexibility in placing and arranging windows.
- It costs complexity: it may be harder to tell a project's child window from windows of other applications.

### Multiple-Document Interface
- MDI uses one primary window, the parent window, to visually contain related document (child) windows.
- Each child window is a primary window constrained to appear only within the parent window.
- Figure 10.3: MDI parent and child windows, a parent with menu bar (File, Edit, View, Insert, Format, Tools, Table, Window, Help), toolbar and a child document window inside it.

#### MDI Design
- The parent provides a visual and operational framework. Child windows typically share the parent's menu bar and can share a toolbar or status bar. These can change to reflect the commands and attributes of the active child.
- Secondary windows from interaction in the parent or a child (dialogs, message boxes, property sheets) are typically not contained or clipped by the parent. They follow the conventions for secondary windows of a primary window, even when they apply to a specific child.

#### Window Design
- The parent's title bar includes the icon and name of the application or of the object shown in the work area.
- A child's title bar includes the icon for the document or data file type and its file name (Figure 10.4: MDI application and child (document) window title bars, with an application icon and a document icon).
- Give the application icon in the parent a shortcut menu following the conventions for application title bar icons. Include these where they apply:

| Command | Meaning |
|---|---|
| New | Creates a new data file or displays a list of data file types supported by the application for the user to choose from |
| Save All | Saves all data files open in the MDI workspace and the state of the MDI window |
| Find | Displays a window in which the user specifies criteria to locate a data file |

- Also supply a shortcut menu for the title bar icon in the child's title bar. The same conventions can apply to non-MDI data files.
- alt+spacebar shows the shortcut menu of the parent window; alt+hyphen shows the shortcut menu of the active child window.

#### Opening and Closing MDI Windows
- The user starts an MDI application by opening it or by opening a document of its type. If a document is opened, the parent opens first and the child opens within it.
- Include an interface such as an Open dialog box so the user can open other documents.
- If the user opens an MDI document outside the parent (for example by double-clicking the file) and the parent is already open, open another instance of the parent. Opening in the existing parent looks efficient but can disrupt the task environment already there (for example a macro file could affect other open documents).
- A user who wants to open a file into a particular parent uses the commands in that window.
- A child is a special primary window: it has a Close button in its title bar and a Close command on its shortcut menu. Unsaved changes are handled as for primary windows.
- Do not automatically close the parent when a child closes, unless the parent gives context or operations only with an open child.
- When the parent closes, close all its children. Where possible preserve each child's state (size and position within the parent) and restore it when the file reopens.

#### Moving and Sizing MDI Windows
- Moving or minimising the parent moves or hides the children as a set. When the parent moves, keep the children's relative positions.
- Children support the same window commands as the parent. Create shortcut menus for children with Move, Size, Minimize, Maximize and Close.
- Moving a child constrains it to the parent. The parent's interior may clip a child. Optionally, support automatic resizing of the parent when a child is moved or resized toward or away from its edge.
- A parent minimises to a taskbar entry; children minimise within the parent (Figure 10.5: A minimised MDI child window).
- A minimised child should appear sized down to show only part of its title area and its border, to avoid confusion between minimised child icons and icons that represent objects.
- Maximising the parent expands it to its maximum size like any primary window.
- Maximising a child expands it to its maximum size. When this exceeds the parent's interior, merge the child with the parent: the child's title bar icon, Restore button, Close button and Minimize button (if supported) go on the parent's menu bar in the same relative positions as in the child's title bar. Append the child's title text to the parent's title text (Figure 10.6: A maximised MDI child window, title "Application Name - Document Name", child controls on the menu bar).
- If one child is maximised and merged, then the user switches to another child, show that child maximised. When one child is restored from maximised, restore all other children to their previous sizes.

#### Switching Between MDI Child Windows
- Apply common mouse conventions for activating and switching between primary windows.
- Recommended keys for switching between children: ctrl+F6 and ctrl+tab; shift+ variants move backwards.
- The parent's menu bar includes a Window menu with commands for switching between children and for managing or arranging them, such as Tile or Cascade.
- When the child changes, the parent's menu bar, toolbar or status bar can change to match the commands for that child.
- Keep as much consistency as possible: keep constant any menus that represent the document files and control the application or parent environment, such as the File menu and the Window menu.

#### Design Trade-offs
- Benefits: shared parent interface (menus, toolbars, status bars) is very space-efficient; a logical separation of its views from other document or application windows.
- Limits: it supports a more application-centred design; the application interface must be visible to work with several documents in one parent.
- It can confuse users used to switching with separate taskbar buttons or alt+tab; users cannot easily see which documents are open because the taskbar has one entry for the parent.
- Containment is inconsistent: the parent contains child windows visually but not the files they show. This makes the file-to-window relation abstract and harder for beginners.
- MDI cannot support reopening windows to their last state well: after the parent closes and reopens, context cannot be restored because the application state is kept apart from the last-opened files.
- It can complicate COM: opening a worksheet embedded in a text document in an MDI application breaks the task and window relation, because the embedded worksheet's window does not appear in the same parent.
- Confining children to the parent can be inconvenient or inappropriate for some tasks, such as designing with window or form layout tools.
- The nested nature makes it hard to tell a child in a parent from a peer primary window positioned on top.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-10-01 | Choose the window model from audience, skill level, objects or tasks and display space; models may be combined | adopt | | app-shell, layout |
| w99-10-02 | A device-like object may have only a secondary window; an object with only an icon needs object menu commands to control it | leave | outside the desktop-only scope: icon-only objects and device objects are operating-system shell objects | - |
| w99-10-03 | Objects usually get a primary window plus secondary windows; several views or objects need a construct that groups and manages them | adapt | An app shell with a main content area plus popover and dialog surfaces; related views grouped by tabs or a nav bar | app-shell, popover-dialog |
| w99-10-04 | Decide how many simultaneous views the user needs and how much data each shows | adopt | | layout, app-shell |
| w99-10-05 | Menu, tool and status bars cost data space at low resolution | leave | outside the desktop-only scope: VGA and other widths than 1440 | - |
| w99-10-06 | Window chrome must not dominate the work area so data cannot be seen or manipulated | adopt | Top bar and nav bar kept to fixed small heights; content gets the rest | app-shell, top-bar |
| w99-10-07 | Share interface components among views and show which apply to the current view by enabling or disabling them | adopt | Shared top bar actions with a disabled state when they do not apply | top-bar, button |
| w99-10-08 | Keep common functions in one consistent location across views (a shared Print button does not move) | adopt | | app-shell, top-bar, interaction |
| w99-10-09 | A customisation in a shared interface must say whether it applies to this view or all views | adopt | Settings label the scope in words ("This view", "All views") | form, writing |
| w99-10-10 | Do not neglect the default configuration; most users never customise | adopt | | principles |
| w99-10-11 | One primary window suffices when the object is used as a unit (a folder or document) | adopt | One page per object in the app shell | app-shell, tool-page |
| w99-10-12 | Primary window holds the work area; secondary windows hold supplemental input and information | adapt | The page is the work area; dialogs and popovers hold supplemental input | popover-dialog, app-shell |
| w99-10-13 | The desktop and taskbar manage primary windows (Z order, taskbar entry) | leave | outside the desktop-only scope: window and taskbar management is operating-system plumbing | - |
| w99-10-14 | Support alternative views in the window with commands and controls, gathered in a View menu | adopt | A view switcher in the page header and a View menu entry for each view | menu, page-header, tabs |
| w99-10-15 | Split a window into panes for simultaneous views of the same data | adopt | Two-column panel layout (list and detail) in the app shell | panel, layout |
| w99-10-16 | ctrl+tab and shift+ctrl+tab move between panes; tab and shift+tab too when the pane content does not use them | adapt | F6 and shift+F6 cycle regions (Apple wins for the platform key set); tab order stays inside the pane | interaction, accessibility |
| w99-10-17 | Embed or link objects of other types in one primary window instead of opening separate windows | leave | outside the desktop-only scope: compound documents are a COM programming interface | - |
| w99-10-18 | Single-instance model: reopening an object activates its existing window | adopt | Opening an object already open goes to its existing page, not a second copy | app-shell, interaction |
| w99-10-19 | Workbook: views as sections of one window, navigated by tabs | adopt | Tabs component for sections of one object | tabs |
| w99-10-20 | Place workbook tabs to suit the content and organisation | adapt | Tabs sit under the page header, leading edge, never at the bottom | tabs, page-header |
| w99-10-21 | Use a workbook for ordered content, and optionally add a table-of-contents section | adopt | First tab or a nav list gives the contents | tabs, nav-item |
| w99-10-22 | Workbook commands: transfer (move, copy, link), Insert that adds a section tab, Save All | adopt | Insert adds a tab; Save All in the File menu; the usual unsaved-changes prompt on close | menu, tabs, popover-dialog |
| w99-10-23 | A workbook shares menu and status bar across views but cannot show simultaneous views | adopt | Use a split panel when views must be side by side | panel, tabs |
| w99-10-24 | Web-style apps navigate with hyperlinks and Back and Forward | adopt | Links navigate; the app keeps a history | link, nav-bar |
| w99-10-25 | Web-style access by running in the browser, hosting the WebBrowser control, or mimicking Web presentation | leave | outside the desktop-only scope: hosting a browser control is a programming interface | - |
| w99-10-26 | Be consistent with system conventions (pointing hand over a link) | adopt | Links show the pointer hand | link, interaction |
| w99-10-27 | Use "home", "back", "forward" with their Web meaning | adopt | | writing, nav-bar |
| w99-10-28 | Keep layout, headers, footers, navigation aids, fonts and colour consistent page to page | adopt | | principles, layout, app-shell |
| w99-10-29 | Always show where the user is and how to get where they want to go | adopt | Current item marked in the nav bar; page header names the place | nav-bar, page-header, nav-item |
| w99-10-30 | Divide functionality into activities and tasks, map relations and paths; give a home page as a central start | adopt | | nav-bar, app-shell |
| w99-10-31 | Balance breadth and depth; avoid a shallow hierarchy that forces backtracking and avoid deep menu levels | adopt | | nav-bar, menu |
| w99-10-32 | Label every context of a page reachable from several places | adopt | Breadcrumb or page header names the context | page-header, nav-bar |
| w99-10-33 | Outside the browser, provide your own navigation bar with working Back and Forward and an internal history | adopt | | nav-bar, top-bar |
| w99-10-34 | Do not rely only on Back and Forward; add controls that navigate within a level; do not confuse Next and Previous with Back and Forward | adopt | | nav-bar, interaction |
| w99-10-35 | Name navigation targets descriptively ("Selecting a Product") rather than "Previous"; thumbnails may represent previous pages | adapt | Descriptive label text; thumbnails only where the page is an image | writing, button |
| w99-10-36 | Choose between a new page in the navigation stack and a dialog for gathering parameters, by task flow and need for a central context | adopt | | popover-dialog, form |
| w99-10-37 | A page is what fits a window; limit its size to one maximised window; do not make users scroll far | adapt | Pages are drawn at 1440 and may scroll vertically; long lists scroll inside a panel, not the whole page | layout, panel |
| w99-10-38 | Design for 640 x 480 to reach the most users | leave | outside the desktop-only scope: widths other than 1440 | - |
| w99-10-39 | If information must scroll, use an embedded scrolling list rather than scrolling the whole page; fit horizontally | adopt | Table or list scrolls inside its panel; no horizontal page scroll | data-table, panel, layout |
| w99-10-40 | Keep menus for global commands, primary navigation and keyboard shortcuts; consider shortcut menus; do not put menus in page content | adopt | | menu, top-bar |
| w99-10-41 | Stay usable when the user changes colour, font and accessibility options | adopt | Sizes in tokens that scale; text never clipped | accessibility, typography |
| w99-10-42 | Links navigate to locations; buttons carry out actions | adopt | | link, button |
| w99-10-43 | Tell users when a link leaves the local context; separate or mark such links | adopt | An icon and word on external links | link, writing |
| w99-10-44 | Avoid navigational dead ends; give a way back to the previous page or home | adopt | | nav-bar, page-header |
| w99-10-45 | Follow W3C accessibility standards for Web content | adopt | | accessibility |
| w99-10-46 | Web-style limits: one window, secondary navigation needed, restricted keyboard access | adopt | Keep every action reachable by keyboard in the same order as on screen | accessibility, interaction |
| w99-10-47 | Project: peer windows of its objects, each with a taskbar entry; closing the project closes them; reopening restores them | leave | outside the desktop-only scope: peer-window and taskbar management is operating-system plumbing | - |
| w99-10-48 | Minimising and restoring a project's child windows individually | leave | outside the desktop-only scope: window minimise and restore belongs to the operating system | - |
| w99-10-49 | Windows of a project's objects do not share the project's menu bar; each carries its own interface; shared tool palettes allowed | adapt | Each object page has its own page header and actions; a shared tool panel is allowed | page-header, panel, tool-page |
| w99-10-50 | A project has commands to create, transfer in and out, and save objects, and has its own commands and properties | adopt | | menu, tool-page |
| w99-10-51 | Project trade-off: flexible window placement at the cost of telling child windows from other applications' windows | leave | outside the desktop-only scope: arranging peer windows of the operating system | - |
| w99-10-52 | MDI: one parent window visually contains child document windows | leave | Apple says otherwise: reference/apple-desktop/2014-windows.md: a document opens in its own document window; nested child windows are not an Apple pattern | - |
| w99-10-53 | The MDI parent shares its menu bar, toolbar and status bar with children and changes them for the active child | adapt | One top bar for the app; its actions change with the selected tab or page | top-bar, menu |
| w99-10-54 | Secondary windows from an MDI parent or child are not clipped by the parent | adopt | Dialogs and popovers sit above the whole app shell | popover-dialog |
| w99-10-55 | MDI parent title bar shows the application or object icon and name; a child shows its file-type icon and file name | adapt | Page header shows the object's icon and name | page-header, icons |
| w99-10-56 | MDI shortcut menu on the application icon: New, Save All, Find | leave | outside the desktop-only scope: title-bar icon menus are operating-system window chrome | - |
| w99-10-57 | Shortcut menu on the child's title bar icon; alt+spacebar opens the parent's, alt+hyphen the child's | leave | outside the desktop-only scope: title-bar icon menus and window-menu keys are operating-system window chrome | - |
| w99-10-58 | Opening an MDI document starts the parent first and shows the child inside it; provide an Open dialog | adapt | Opening a file opens the app, then the object's page; File menu has Open | menu, app-shell |
| w99-10-59 | Opening an MDI file from outside when the parent is open starts another instance of the parent | leave | outside the desktop-only scope: process instancing is operating-system plumbing | - |
| w99-10-60 | A child closes with a Close button and a Close command; unsaved changes handled as for primary windows; the parent stays open | adopt | Close on the object's page; unsaved-changes dialog; the app stays open | popover-dialog, menu |
| w99-10-61 | Closing the parent closes all children; preserve and restore each child's size and position | adapt | Closing the app restores the last open pages and their state on reopen | app-shell |
| w99-10-62 | Moving or minimising the parent moves or hides children as a set; keep relative positions | leave | outside the desktop-only scope: window moving and minimising belong to the operating system | - |
| w99-10-63 | Child shortcut menu with Move, Size, Minimize, Maximize, Close | leave | outside the desktop-only scope: window chrome commands belong to the operating system | - |
| w99-10-64 | Moving a child is constrained to the parent; parent may auto-resize | leave | outside the desktop-only scope: child window geometry belongs to MDI, which is not used | - |
| w99-10-65 | A minimised child shows only part of its title area and border so it is not mistaken for an object icon | leave | outside the desktop-only scope: minimised child windows belong to MDI, which is not used | - |
| w99-10-66 | A maximised child merges into the parent: its icon and Restore, Close, Minimize buttons go on the parent's menu bar; title text appended to the parent title | leave | outside the desktop-only scope: merged window chrome belongs to MDI, which is not used | - |
| w99-10-67 | A maximised state carries to other children; restoring one restores all | leave | outside the desktop-only scope: child window sizing belongs to MDI, which is not used | - |
| w99-10-68 | Switch child windows with ctrl+F6 or ctrl+tab (shift for backwards); a Window menu offers switching, Tile and Cascade | adapt | A Window menu lists open objects for switching; no Tile or Cascade; tab switching uses ctrl+tab per the tabs component | menu, tabs |
| w99-10-69 | Keep menus that represent documents or control the application, such as File and Window, constant when the active child changes | adopt | | menu |
| w99-10-70 | MDI trade-offs: space-efficient and separated views, but app-centred, confusing with taskbar and alt+tab, abstract file-window containment, no last-state restore, breaks COM windowing, unsuited to layout tools, nested windows look like peers | leave | Apple says otherwise: reference/apple-desktop/2014-windows.md: each document has its own window; the trade-offs are the reason not to nest windows | - |
