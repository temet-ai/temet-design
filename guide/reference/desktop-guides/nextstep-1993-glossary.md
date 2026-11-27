---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: NeXTSTEP User Interface Guidelines: Glossary
document: nextstep-1993
chapters:
  - "Glossary"
  - "Index"
source: https://aresluna.org/ui-style-guides/NeXT/NeXTSTEP%20User%20Interface%20Guidelines%20(1993).pdf
pages: PDF pages 183-203 (printed pages 169-184, then back matter)
read: in full
---

# Glossary (NeXTSTEP 1993)

## What it covers
The glossary defines the terms of the NeXTSTEP interface and its programming kit. The index is the book's back-of-book index. After the index the slice holds a back-cover advertisement for the NeXTSTEP Developer's Library and several pages with no text. This note reproduces the definitions of interface objects and behaviour; definitions of programming terms are listed by name only.

## Principles
None stated beyond the definitions below.

## Rules and values
### Glossary
Interface objects and behaviour, with their definitions:

| Term | Definition |
|---|---|
| active application | The application currently associated with keyboard events. Menus are visible on screen only for it, and only it can have the key window and main window |
| anchor point | When the user drags to define a range, the cursor position when the mouse button is pressed |
| end point | When the user drags to define a range, the cursor position when the mouse button is released |
| application | A program with a graphical interface that the user can run from the workspace, such as Edit, FaxReader, Preferences |
| application dock | The column holding application icons at the right of the screen |
| docked icon | An icon in the application dock |
| freestanding icon | An application icon standing alone in the workspace; represents a running application and can be dragged into the dock |
| arrow keys | The four arrow keys left of the numeric keypad; they move the insertion point in the indicated direction |
| attach | To choose a menu command that controls a submenu so the submenu appears next to its supermenu. Moving or closing the supermenu moves or closes the attached submenu; choosing the controlling command a second time detaches and hides it |
| attention panel | A panel that demands the user's attention. Until dismissed, no other action in the application is possible. It lets the user rescind a command (Close), asks the user to complete a command (Save As), and gives warnings the user must acknowledge |
| ordinary panel | Any panel that is not an attention panel |
| panel | A window holding objects that control what happens in other windows (Font panel) or in the application generally (Preferences), or a window that presents information about the application (Info) |
| floating panel | A panel, such as a palette, that stays in front of standard windows and other panels |
| inspector panel | A panel that displays information about the currently selected object |
| multiform panel | A panel with a pop-up list or a set of graphical radio buttons at the top for choosing the form it takes |
| background color | The colour that fills a window's content area (or a View) as background for drawing |
| bar | The part of a slider or scroller that holds the movable knob |
| knob | The part of a slider or scroller the user can drag |
| busy cursor | The cursor image (a spinning disk) that shows an application is busy |
| character keys | Keys that transmit characters: letters, numbers, symbols, and also Return, Enter, Delete, Tab, Esc and the arrow keys |
| click | Press and release a mouse button with the cursor over an on-screen object; may select the object or make it act; also selects a location for the insertion point |
| double-click | Press and release the mouse button twice in succession over an object; the mouse must not move and the second press must come within a short interval of the first |
| triple-click | Three presses and releases in succession; the second press within a short interval of the first and the third within a short interval of the second |
| press | Press a mouse button and keep it down a period over an object; may cause repeated action (a scroll button) or produce another object (a pop-up list) the user can drag into |
| drag | Move the mouse (and the cursor) while a mouse button is held down |
| close button | The button at the far right of a window's title bar; clicking closes the window (removes it from the workspace) |
| miniaturize button | The button at the far left of a window's title bar; clicking replaces the window with its miniwindow |
| miniwindow | A small, icon-sized window standing in for a miniaturised window; double-clicking it restores the window |
| content area | The area of a window available to the application; excludes only the border, title bar and resize bar |
| resize bar | The bar along the bottom of a window that the user drags to resize the window |
| controls | Graphical objects such as buttons, sliders, text fields and scrollers that the user operates to instruct an application |
| one-state button | A button that initiates actions; also called an action button |
| two-state button | A button that sets a state |
| cursor | The small image (usually an arrow) that moves as the mouse moves |
| hot spot | The point in the cursor image whose screen location is the cursor's location |
| document window | A window that displays the contents of a user-created file |
| standard windows | The principal windows of an application where its primary work is done. All windows are standard except those with specialised functions (menus, panels, pop-up and pull-down lists, miniwindows, docked and freestanding icons) |
| windows | Page-like rectangular areas where applications draw; they can be moved and reordered front to back |
| file | A collection of related information stored on a disk |
| file package | A folder the Workspace Manager presents as a file. An application's package has the executable's name plus ".app"; a document package has the application's document extension |
| file system | The collection of all files the user can access through the computer |
| folder | A place in the file system that holds files and other folders (programmers say directory) |
| highlight | To make a command, text, icon or title bar stand out visually; usually shows something has been chosen to perform an action or selected to receive one |
| insertion point | Where typed or pasted material is inserted; in text usually a blinking vertical bar |
| key equivalent | The character used as the keyboard alternative for an object |
| keyboard alternative | A way of using the keyboard instead of the mouse to choose a menu command, operate a panel button, or pick an item from a pop-up or pull-down list: hold a Command key and type the associated character |
| key-down event | Occurs when the user generates a character by pressing a key; holding the key down repeats it at regular intervals |
| key-up event | Occurs when the user releases any key except Alternate, Shift, Control or Command |
| key window | The window in the active application that receives keyboard events; its title bar is highlighted in black |
| main window | The standard window affected by actions in a panel and certain menu commands; if it is not also key, its title bar is highlighted in dark gray |
| linked information | Copied information (such as a graphic) that updates automatically when the original changes |
| main menu | The principal menu of an application, usually identified by the application name in its title bar; it has no close button and cannot be the submenu of another menu |
| menu | A small window listing commands; only the active application's menus are visible |
| submenu | Any menu brought to the screen by a command in another menu; every menu except the main menu is one |
| supermenu | A menu containing a command that controls another menu |
| tear off | To drag an attached submenu away from its supermenu so it has an independent life; torn-off menus are the only menus with close buttons |
| mode | A period when the user's actions are interpreted in a special way |
| modifier keys | Shift, Alternate, Command, Control and Help; they change the meaning of other keys or of mouse actions |
| mouse scaling | The responsiveness of the cursor to mouse movement; usually the faster the mouse moves, the farther the cursor travels |
| mouse-down, mouse-up, mouse-dragged and mouse-moved events | Press, release, move with a button down, and move with no button down; separate types exist for the left (or only) button and the right button |
| pop-up list | A menu-like list that appears over or next to a button when it is pressed; the user drags to an item and releases; the list then disappears |
| pull-down list | A menu-like list that appears under a button when it is pressed; the user drags to choose an action; it disappears on release |
| scroll buttons | Buttons that scroll a display, such as those in a scroller; each has a small triangular arrow showing the direction |
| search path | An ordered set of folders used to search for files or folders |
| system control keys | The Power, brightness and volume keys |
| target | What the user selects to be acted on by a menu command or panel control (text to be cut); in the Application Kit, the object that receives action messages from a Control |
| tiers | Sections of the screen list: spring-loaded windows such as pop-up lists frontmost; attention panels second; menus in the next two tiers; docked icons below menus; floating panels below docked icons; all other windows in the bottom tier |
| workspace | The screen environment in which the user works |
| workspace window | The window that fills the whole workspace and gives the dark gray background for other windows |
| Window Server | A process that dispatches user events to applications and renders PostScript for them |

Programming and system terms, listed by name only: Application Kit, character code, character set, class, delegate, directory, event, event mask, Interface Builder, message, method, multitasking, NeXTSTEP, object, pixel, Project Builder.

### Index
- The index is a back-of-book index with page references (printed pages 1-165). It lists terms and commands alphabetically with sub-entries and cross-references. Main entries include attention panels, buttons, color wells, commands, controls, Document, Edit, Find, Font, Format, Info, Link, Paste As, Text, Windows and Services menus, file packages, folders, keyboard alternatives, key window, main window, menus, modes, mouse, panels, pop-up and pull-down lists, scrollers, selection, sliders, text fields, tiers, user interface design philosophy and windows. It holds no rules beyond what the chapters state.
- The entries for "controls 7-11, 133-156" and "panels 4-5, 75-98" confirm the chapter page ranges: panels printed pages 75-98, menus 99-132, controls 133-156, file system 157-165.

### Back matter
- Several pages of the slice (PDF pages 199, 200, 201 and 203) hold no text. PDF page 202 is a back-cover advertisement for the NeXTSTEP User Interface Guidelines and the NeXTSTEP Developer's Library (General Reference, Operating System Software, Development Tools and Techniques, Programming Interface Summary, Object-Oriented Programming and the Objective C Language, Network and System Administration), with the ISBN 0-201-63250-0 and price. It states no interface rules.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| nx93-gl-01 | Menus are visible only for the active application | leave | outside the desktop-only scope: operating-system plumbing; one web page has no active-application state | - |
| nx93-gl-02 | An attention panel blocks all other action in the application until dismissed; it can rescind a command, complete one, or give warnings the user must acknowledge | adapt | A modal dialog with the same three jobs, used sparingly | popover-dialog |
| nx93-gl-03 | A panel holds controls for other windows or for the application, or information about the application | adopt | A panel is a supporting region with controls or information | panel |
| nx93-gl-04 | A floating panel stays in front of standard windows | adapt | A pinned palette above the work area | panel, elevation |
| nx93-gl-05 | An inspector panel shows information about the current selection | adopt | A selection-bound side panel | panel |
| nx93-gl-06 | A multiform panel chooses its form with a pop-up list or graphical radio buttons at the top | adapt | Tabs or a select at the panel's top | panel, tabs, select |
| nx93-gl-07 | The scroller bar holds a movable knob; the knob is what the user drags | adopt | A scroll track and thumb | layout |
| nx93-gl-08 | A busy cursor (a spinning disk) shows the application is busy | adapt | A progress indicator on the busy control or region, with a word; the pointer may also change to a wait shape | progress, interaction |
| nx93-gl-09 | A close button sits at the far right of the title bar; a miniaturize button at the far left | adapt | Close sits at the trailing end of a panel or dialog header; miniaturise is not provided | panel, popover-dialog |
| nx93-gl-10 | The content area excludes only the border, title bar and resize bar | adopt | The content region is everything inside the header and borders | layout, panel |
| nx93-gl-11 | A one-state button starts actions; a two-state button sets a state | adopt | Button versus switch, checkbox, radio | button, switch, checkbox-radio |
| nx93-gl-12 | A double-click is two presses within a short interval without moving; a triple-click is three with the same limits | adapt | Use the platform's double-click timing; do not define a custom interval | interaction |
| nx93-gl-13 | Press means holding the button down, which may repeat an action or open a list to drag into | adapt | Press and hold for repeat actions; menus open on click | interaction, button |
| nx93-gl-14 | The anchor point and end point define a dragged range, from press to release | adopt | Range selection starts where the pointer goes down and ends where it is released | interaction |
| nx93-gl-15 | The hot spot of the cursor image is the point reported as the cursor's location | adopt | Pointer images carry an explicit hot spot | interaction |
| nx93-gl-16 | Highlight makes a chosen or selected item stand out | adapt | The selected state uses a fill plus a mark, not colour alone | interaction, colour |
| nx93-gl-17 | The insertion point is a blinking vertical bar in text | adopt | A caret in text fields | text-field |
| nx93-gl-18 | The key window's title bar is highlighted in black; a main window that is not key has a dark gray title bar | adapt | The focused panel or dialog shows a stronger header and a focus ring; the unfocused one shows a quiet header | panel, accessibility |
| nx93-gl-19 | The keyboard alternative is Command plus a character, shown for menu commands, panel buttons and list items | adapt | Shortcuts for menu items and for dialog buttons, shown in the label | menu, button, interaction |
| nx93-gl-20 | A key-down event repeats at regular intervals while the key is held | adopt | Native key repeat | interaction |
| nx93-gl-21 | The main menu has no close button and cannot be a submenu; a torn-off menu is the only menu with a close button | adapt | The top-bar menu is fixed; open menus close by click away or Escape; no tear-off | top-bar, menu |
| nx93-gl-22 | A mode is a period when actions are interpreted specially | adopt | Modes are explicit and visible, and used rarely | principles, interaction |
| nx93-gl-23 | Modifier keys are Shift, Alternate, Command, Control and Help | adapt | Shift, Alt, Ctrl and Meta; the Help key is not used | interaction |
| nx93-gl-24 | Mouse scaling makes the cursor travel farther the faster the mouse moves | leave | outside the desktop-only scope: operating-system plumbing; pointer acceleration is a system setting | - |
| nx93-gl-25 | Pop-up lists appear over or next to a button, release to choose; pull-down lists appear under it | adapt | Select opens below the field; menu button opens below its button; both on click | select, menu |
| nx93-gl-26 | Scroll buttons carry a small triangular arrow showing direction | leave | outside the desktop-only scope: this system draws no scroll-arrow buttons | - |
| nx93-gl-27 | A target is what the user selects to be acted on by a command | adopt | Select, then choose the command; the targeted-action pattern | interaction, menu |
| nx93-gl-28 | Window tiers from front to back: spring-loaded lists, attention panels, menus (two tiers), docked icons, floating panels, all other windows | adapt | Elevation order: menus and select lists above modal dialogs only where they open from inside a dialog; modal above floating palettes; palettes above page content | elevation, popover-dialog, menu |
| nx93-gl-29 | A file package is a folder shown as one file, with an executable ".app" or the document extension | adapt | Bundles appear as one item | data-table |
| nx93-gl-30 | A workspace window fills the screen and gives the dark gray background | leave | dark theme only: the dark gray workspace background; this system is light theme | - |
| nx93-gl-31 | Linked information updates automatically when the original changes | leave | outside the desktop-only scope: linked-information (OLE-style link) programming interface | - |
| nx93-gl-32 | Standard windows are the principal windows; menus, panels, lists, miniwindows and icons are specialised windows | adopt | Pages and the main content are primary; panels, menus and dialogs are secondary surfaces | surface, app-shell |
| nx93-gl-33 | The application dock is a column of application icons at the right of the screen | leave | outside the desktop-only scope: operating-system plumbing; the dock is a window-manager feature | - |
