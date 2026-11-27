---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: Microsoft Windows User Experience: Glossary
document: windows-1999
chapters:
  - Glossary
  - Bibliography
  - Index
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 548-631 (printed pages 527-542 for Glossary and Bibliography, then the Index; PDF pages 548, 560 and 629 are blank; PDF 628-630 hold a reply card and the back cover)
read: in full
---

# Glossary, Bibliography and Index (Windows 1999)

## What it covers
The back matter has a Glossary (terms A to Z, PDF pages 549-559), a Bibliography (PDF pages 561-564) and a back-of-book Index (PDF pages 565 to about 626), followed by a reader reply card and the back-cover description. The glossary defines interface objects and behaviour; the bibliography lists books and organisations; the index is an index only.

## Principles
- None stated beyond the definitions below. The glossary fixes the book's vocabulary: for example "unavailable" is the preferred word, with "disabled", "dimmed" and "grayed" cross-referenced to it.

## Rules and values

### Glossary
Interface objects and behaviour terms, with the book's definitions (shortened only where the source is long). Cross-references ("See") are kept.

#### Windows and containers

| Term | Definition |
|---|---|
| window | A standard Windows object that displays information; a separately controllable area of the screen, typically with a rectangular border. |
| primary window | The window in which the main interaction with an object takes place. |
| secondary window | A window that provides information or supplemental interaction related to objects in a primary window. |
| active window | The window in which the user is working or directing input; typically at the top of the Z order and distinguished by its title bar colour. |
| inactive window | A window in which the user's input is not being directed; typically distinguished by its title bar colour. |
| document window | A window that provides a primary view of a document (typically its content). |
| dialog box | A secondary window that gathers additional information from a user. Compare message box, palette window, property sheet. |
| message box | A secondary window displayed to inform the user about a condition. |
| palette window | A modeless secondary window that displays a toolbar or other choices, such as colours or patterns. |
| property sheet | A secondary window that displays the properties of an object when the user chooses its Properties command. |
| property page | A grouping of properties on a tabbed page of a property sheet. |
| property inspector | A dynamic properties viewer that displays the properties of the current selection. |
| pop-up window | A secondary window with no title bar, displayed next to an object, giving contextual information about it. |
| wizard | A form of user assistance that automates a task through a dialog with the user; typically composed of property sheets. |
| modal | Restrictive or limited interaction due to operating in a mode. A secondary window can be modal to its primary window or to the entire system. |
| modeless | Non-restrictive or non-limited interaction. |
| mode | A particular state of interaction, often exclusive of other forms of interaction. |
| title bar | The horizontal area at the top of a window that identifies it; also a handle for dragging the window. |
| menu bar | A horizontal bar at the top of a window, below the title bar, that contains menus. |
| status bar | An area that displays state information for the content in the window, typically at the bottom of a window. |
| pane | A separate area in a split window. |
| split bar | A division between window panes in a split window. |
| split box | A special control, typically adjacent to the scroll bar, that lets a user split a window or adjust a split. |
| size grip | A special control at the junction of horizontal and vertical scroll bars or the right end of a status bar, which the user drags to size the lower right corner of a window. |
| adornment | A control or status area attached to the edge of a pane or window, such as a toolbar or ruler. |
| white space | The background area of a window (the colour need not literally be white). |
| Z order | The layered relationship of a set of objects, such as windows, on the display. |
| maximize / minimize | Maximize: display a window at its largest size. Minimize: reduce the size or appearance of a window; sometimes this means hide it. |
| close | To remove a window. |
| multiple-document interface (MDI) | A technique for managing windows whereby documents open into child windows constrained to a single primary (parent) window. |
| child window / parent window | A document window within an MDI window / the primary window that manages a set of child windows. |
| workbook | A window or task management technique made of a set of views organised like a tabbed notebook. |
| workspace | A container holding a set of objects whose windows are constrained to a parent window; similar to MDI. |
| project | A container holding a set of objects such that opening it restores the windows of the contained objects to their former positions. |
| desktop | The visual work area that fills the screen; also a container. |
| taskbar | A special toolbar docked at an edge of the desktop, with the Start button, a button per open primary window and a status area. |
| desktop toolbar (access bar) | A toolbar that docks to the desktop, like the taskbar. |
| Control menu / System menu | The menu at the left end of a title bar in Windows 3.1; replaced by the window's context menu. |

#### Controls

| Term | Definition |
|---|---|
| control | An object that enables user interaction or input, often to start an action, show information or set values. |
| command button (push button) | A control that starts a command or sets an option. |
| default button | The command button invoked when the user presses ENTER; typically in a secondary window. |
| menu button | A command button that displays a menu. |
| unfold button | A command button that expands a secondary window to reveal more controls or information. |
| check box | A control that shows a setting or non-exclusive set of settings, set or cleared. |
| option button (radio button) | A control for choosing from a fixed set of mutually exclusive choices. |
| text box (edit field) | A control in which a user enters and edits text. |
| rich-text box | A text box that also supports individual character and paragraph properties. |
| list box | A control that shows a list of choices. |
| single-selection list box | A list box that supports selecting only one item. |
| multiple-selection list box | A list box optimised for multiple independent selections. |
| extended-selection list box | A list box that supports multiple selection but is optimised for a single object or single range. |
| drop-down list box | A control that shows a current setting but opens to show a list of choices. |
| combo box | A control combining a text box and an interdependent list box. |
| drop-down combo box | A control combining a text box with a drop-down list box. |
| spin box | A text box with incremental and decremental buttons to adjust a value in a limited range. |
| slider | A control that shows and sets a value from a continuous range, such as brightness or volume. |
| group box | A control that groups a set of controls. |
| tab control | A control like a notebook or file divider that navigates between pages or sections in a window. |
| tree control | A control showing hierarchically related objects as an expandable outline. |
| list view | A list box control that shows a set of objects, supporting different views and drag-and-drop. |
| column heading | A control providing interactive column titles for a list. |
| scroll bar | A control that supports scrolling. |
| scroll arrow button | A scroll bar component that scrolls by defined increments; the arrow shows the direction. |
| scroll box | A scroll bar component that shows the relative position (and optionally proportion) of the visible information; draggable. |
| scroll bar shaft | The scroll bar component that gives context for the scroll box; clicking it scrolls by a screenful. |
| progress indicator | Any form of feedback giving information about the state of a process. |
| progress indicator control | A control that shows the percentage complete of a process as a graphical bar. |
| toolbar | A frame or special area that contains a set of other controls. |
| toolbar button | A command button used in a toolbar (or status bar). |
| ToolTip | A control that provides a small pop-up window with descriptive text, such as a label, for a control or graphic. |
| InfoTip | A ToolTip that describes desktop, window and Start menu items, in Web views, and in the Explorer Comment column in Details view. Not for ToolTips on toolbar buttons. |
| balloon tip | A ToolTip-style design for message information about a control or object. |
| menu | A list of textual or graphical choices from which a user can choose. |
| drop-down menu | A menu displayed from a menu bar. |
| cascading menu (hierarchical, child menu, submenu) | A menu that is a submenu of a menu item. |
| shortcut menu (context menu, pop-up menu) | A menu displayed for a selected object, with commands relevant to the selection. |
| menu item | A choice on a menu. |
| menu title | A label describing a menu: in the menu bar for drop-down menus; the parent item's name for cascading menus. |
| separator | A menu entry used to group and separate menu items. |
| File menu / Edit menu / Help menu | Common drop-down menus holding file commands (Open, Save, Print), general editing commands (Cut, Copy, Paste), and commands for Help and user assistance. |
| label (caption) | The text or graphic that identifies a control. |
| glyph | Any graphic or pictorial image used on a button or in a message box. |
| icon | A pictorial representation of an object. |
| shortcut icon | A link presented as an icon that gives access to another object. |
| handle / selection handle | An interface element added to an object that gives a control point for moving, sizing, reshaping or other operations. |
| insertion point (caret) | The location where text or graphics will be inserted; also used by text boxes to show input focus. |
| pointer (cursor) | A graphic on screen showing the location of a pointing device. |
| hot spot | The part of the pointer that defines the exact location or object pointed to. |
| hot zone | The interaction area of an object or location that the pointer's hot spot must meet. |
| cursor | A generic term for the visible indication of where interaction will occur. |

#### States and appearances

| Term | Definition |
|---|---|
| unavailable (grayed, dimmed, disabled) | The state of a control whose normal function is not currently available to the user. |
| unavailable appearance | The visual display of a control when unavailable. |
| pressed appearance | The visual display of an object, such as a control, while it is being pressed. |
| option-set appearance | The visual display of a control when its value is set. |
| mixed-value appearance (indeterminate) | The visual display of a control that reflects a mixed set of values. |
| input focus | The location where the user is directing input. |
| input focus appearance | The visual display of a control or object showing it has input focus. |
| flat appearance | The recommended visual display of a control when nested inside another control or a scrollable region. |
| selection appearance | The visual display of an object when selected. |
| open appearance | The visual display of an object when opened into its own window. |
| transfer appearance | The visual feedback shown during a transfer operation. |
| active / inactive | Active: the state of an object that is the focus of user input, with its operations available. Inactive: the state when it is not the focus of input. |
| activate | To make an object's state available. |
| anti-aliasing | Adding coloured pixels to smooth the jagged edges of a graphic. |

#### Selection and interaction

| Term | Definition |
|---|---|
| select / selection | To identify one or more objects on which an operation can be performed / an object or set of objects that have been selected. |
| explicit selection | A selection the user makes intentionally with an input device. |
| implicit selection | A selection that results from inference or the context of another operation. |
| contiguous (range) selection | A selection of logically sequential or adjacent objects. |
| disjoint selection | A selection of objects that are not logically sequential or physically adjacent. |
| extended selection | A technique optimised for selecting a single object or range using contiguous selection (cancelling any existing selection), but also allowing disjoint techniques to modify it. |
| region selection (marquee) | Selecting by dragging a bounding outline. |
| hover selection | A technique in which selection starts when the pointer stays over an object longer than a time-out. |
| homogeneous / heterogeneous selection | A selection of objects of the same type or properties / of different types or properties. |
| anchor point | The starting point of a selected range, usually at the object nearest the pointer hot spot when a mouse button is pressed. |
| active end | The ending point of a selected range, usually at the object nearest the hot spot when the primary button is released. |
| scope | The extent to which a selection is logically independent of others (selections in separate windows are independent). |
| click | To position the pointer over an object, then press and release a mouse button. |
| double-click | To press and release a mouse button twice in rapid succession. |
| press | Press and release a keyboard key (v.); see also click. |
| hold | To continue to press a key or mouse button. |
| drag | To press and hold a mouse button while moving the mouse. |
| chord | To press more than one mouse or keyboard button at the same time. |
| drag-and-drop operation | A technique for moving, copying or linking an object by dragging; the destination determines the interpretation. |
| nondefault drag-and-drop operation | A drag whose interpretation is determined by the user's choice of command from a shortcut menu at the destination. |
| modifier key | A key that, while held, changes the actions of ordinary input. |
| toggle key | A key that alternates between turning an operation, function or mode on and off. |
| shortcut | An action or technique that invokes a command with less interaction than the usual method. |
| shortcut key (accelerator key) | A key or key combination that invokes a command. |
| access key (mnemonic) | The key corresponding to an underlined letter on a menu or control. |
| auto-repeat | An event or interaction that repeats automatically, as when a key is held. |
| auto-exit | A text box where focus moves to the next control as soon as the last character is typed. |
| auto-joining | Text moving to fill a gap left after other text is deleted. |
| automatic scrolling | Scrolling of a display area without direct use of a scroll bar. |
| wordwrap | Existing text moves from the end of a line to the next as the user types. |
| scroll | To move the viewable area to make a different portion visible. |
| dock | To align an interface element, such as a toolbar, with the edge of another, typically a window or pane. |
| cancel / stop | Cancel: halt an operation and return to the prior state. Stop: halt a process, typically without restoring the prior state. |
| apply | To commit a set of changes made in a secondary window, typically without closing it. |
| undo | To reverse a transaction. |
| delete | To remove an object or value. |
| transaction | A unit of change to an object. |
| ellipsis | The "..." suffix on a menu item or button label showing that the command needs more information, usually via a dialog. |
| default | An operation or value the system or application provides unless the user chooses otherwise. |
| object-action paradigm | The basic interaction model: the object to act on is specified first, then the command. |
| data-centered design | Users work with their data directly without first starting an editor or application. |
| progressive disclosure | Hiding complexity by showing the primary or common options at the top level and revealing advanced ones through explicit action or navigation. |
| persistence | The principle that an object's state or properties are automatically preserved. |
| context-sensitive Help | Information about an object and its current condition, requested by the user; answers "What is this?" and "Why would I want to use it?" |
| procedural / task-oriented Help | Information about the steps of a task. |
| reference Help | Online Help with conceptual and explanatory information. |
| contextual | Specific to the conditions in which something exists or occurs. |
| operation | The actions that can be done to or with an object. |
| object | An entity identifiable by a user, distinguished by properties, operations and relationships. |
| properties | Attributes or characteristics of an object defining its state, appearance or value. |
| composite | An aggregated set of objects recognised as an object itself. |
| container | An object that holds other objects. |
| collection | A set of objects sharing some aspect. |
| constraint | A relationship between objects where changing one affects another. |
| relationship | The context or way an object relates to its environment. |
| template | An object that automates the creation of new objects of a type. |
| type | A classification of an object by characteristics, behaviour and attributes. |
| link / hyperlink / jump | Link: form a connection between two objects, or a reference to a linked object. Hyperlink (jump): a special link used to navigate to another location. |
| link path | The descriptive form, or explicit connecting points, of referring to a link source. |
| dialog unit | A device-independent layout measure: one horizontal unit is one-fourth of the average character width of the current system font; one vertical unit is one-eighth of the average character height. |
| font / font size / font style | A set of attributes for text characters / its size, typically in points / bold, italic, underline and similar. |
| point | A unit of type measurement (1 point is approximately 1/72 inch); as a verb, to position the pointer over an object. |
| landscape / portrait | Orientation with the long dimension horizontal / vertical. |
| locale / localization | A collection of language-related user preferences for formatting information / adapting software for different countries, languages, cultures or markets. |
| accessibility | The principle of designing software for the widest range of users, including users with disabilities. |
| roam | Moving between computers with the same user experience. |
| recognition | The interpretation of strokes or gestures as characters or operations. |
| code page | A collection of characters that make up a character set. |
| event | An action or occurrence an application can respond to (clicks, key presses, mouse movements). |
| thread | A process that is part of a larger process or program. |
| shell | The interface that gives the user control over the system. |
| scrap | An icon created when the user transfers a data selection from within a file to a shell container. |
| package | An encapsulation of a file so it can be embedded into a container. |
| Clipboard | The storage area for objects, data or their references after Cut or Copy. |
| My Computer, Network Neighborhood, Recycle Bin | Standard Windows icons for private (usually local) storage, access to network file system objects, and the container for deleted files. |
| folder | A type of container for objects, typically files. |
| document | A common unit of data (typically a file) used in tasks and exchanged between users. |
| embedded object, OLE, inside-out and outside-in activation, visual editing, linked object, data link, moniker | Terms of Object Linking and Embedding: embedding keeps the original editor's functions inside another document; inside-out activation lets the user work in the object without an explicit command; outside-in needs an explicit command; visual editing is editing in place. |

### Bibliography
- Groups: General Design (for example Norman, The Design of Everyday Things; Laurel, The Art of Human-Computer Interface Design; Shneiderman, Designing the User Interface; Tognazzini, Tog on Interface; Beyer and Holtzblatt, Contextual Design), Graphic Design (Tufte, Envisioning Information and The Visual Display of Quantitative Information; Horton, The Icon Book; Dreyfuss, Symbol Sourcebook; Mullet and Sano, Designing Visual Interfaces), Usability (Nielsen, Usability Engineering; Dumas and Redish; Rubin, Handbook of Usability Testing; Hackos and Redish; Wixon and Ramey), Object-Oriented Design (Booch; Rumbaugh; Roberts, Isensee and Mullaly on OVID; Wood), Organizations (SIGCHI, SIGGRAPH, Human Factors and Ergonomics Society, Usability Professionals' Association) and Accessibility (Microsoft Sales Information Center; National Information System, University of South Carolina; the Trace Research and Development Center at the University of Wisconsin - Madison, with the Vanderheiden guidelines and the Trace Resource Book).
- It gives addresses, telephone and Web contacts for the organisations; no design rules.

### Index
- Back-of-book index (about 60 pages): alphabetical entries with page numbers and "See also" cross-references, for example Access keys, Accessibility, Ellipses, Localization, Selection, ToolTips, Wizards. Confirmed as an index only; it holds no rules.
- After the index the slice holds a business reply card (Microsoft Press) and the back-cover description of the book (revised official guidelines for Windows 98 and Windows 2000 interfaces, with topics: visual design, menus, controls and toolbars, system integration, user assistance, general input techniques, windows, activation). PDF page 629 is blank.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-gl-01 | Call a control that cannot act "unavailable" (also grayed, dimmed, disabled) | adopt | Copy says "unavailable"; the state token is named disabled | writing, interaction |
| w99-gl-02 | Name states: pressed, option-set (selected), mixed-value, unavailable, input focus, flat, selection, transfer, open appearance | adapt | Keep pressed, selected, mixed, disabled, focus, selection and drag as the state names; open appearance is not used | interaction |
| w99-gl-03 | Treat a flat appearance as the form of a control nested inside a list or scroll region | adopt |  | checkbox-radio, data-table |
| w99-gl-04 | Selection vocabulary: explicit and implicit, contiguous (range) and disjoint, region (marquee), anchor point and active end, scope | adopt | Use these terms in the interaction page for lists, tables and canvases | interaction, data-table |
| w99-gl-05 | Object-action paradigm: choose the object first, then the command | adopt |  | interaction, principles |
| w99-gl-06 | Data-centred design: users work with their data without starting an editor first | adopt |  | principles, tool-page |
| w99-gl-07 | Progressive disclosure: common options on top, advanced ones by explicit action or navigation | adopt |  | principles, form |
| w99-gl-08 | Persistence: object state and properties are kept automatically | adopt | Remember filters, column widths and window state | principles, data-table |
| w99-gl-09 | Define the window family: primary, secondary, document, dialog, message box, palette, property sheet, pop-up, wizard | adapt | One app shell and one dialog pattern; palette, property sheet and wizard become panels, side panels and stepped dialogs | app-shell, popover-dialog, panel |
| w99-gl-10 | Modal means a secondary window restricts interaction with other windows; modeless means it does not | adopt | Dialogs are modal; panels and popovers are modeless | popover-dialog, panel |
| w99-gl-11 | Menu vocabulary: menu bar, drop-down, cascading, shortcut (context), menu item, menu title, separator | adopt |  | menu |
| w99-gl-12 | Control vocabulary: command, check, option, text, list, drop-down, combo, spin, slider, group, tab, tree, list view, column heading, scroll bar, progress, toolbar, ToolTip, balloon tip | adapt | Map each to a c-* component; no spin box or tree control in the first release unless a page needs it | button, checkbox-radio, text-field, select, tabs, data-table, progress, tooltip, top-bar |
| w99-gl-13 | A ToolTip gives descriptive text for a control or graphic; an InfoTip describes items in views | adopt | One tooltip component with a short label and an optional description | tooltip |
| w99-gl-14 | Keep dialog unit as the layout measure: one-fourth of average character width, one-eighth of average character height | adapt | Layout uses spacing tokens in rem at 1440 px; see Chapter 14 for the pixel equivalents | spacing |
| w99-gl-15 | Keep terms for the keyboard family: shortcut key, access key, modifier key, toggle key, chord | adopt |  | interaction, menu |
| w99-gl-16 | The bibliography and index hold references only | leave | outside the desktop-only scope: bibliography addresses and the book index are not design rules | - |
| w99-gl-17 | OLE vocabulary (embedded object, inside-out and outside-in activation, visual editing, moniker, scrap, package) | leave | outside the desktop-only scope: OLE embedding and linking programming interfaces | - |
