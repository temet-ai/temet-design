---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Java Look and Feel Design Guidelines, second edition: The Components of the Java Foundation Classes"
document: java-2001
chapters:
  - "The Components of the Java Foundation Classes"
  - "Windows and Panes"
source: https://aresluna.org/ui-style-guides/Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html
pages: 6
read: in full
---

# The Components of the Java Foundation Classes and Windows and Panes (Java L&F 2001)

## What it covers
Part III opens with a one-page list of its six chapters (7 Windows and Panes, 8 Dialog Boxes and Alert Boxes, 9 Menus and Toolbars, 10 Basic Controls, 11 Text Components, 12 Selectable Lists, Tables, and Tree Components). Chapter 7 says what the window types are and how to build them: Anatomy of a Primary Window, Constructing Windows (primary, secondary, plain, utility), Organizing the Contents of Windows (panels, scroll panes, tabbed panes, split panes), Working With Multiple Document Interfaces (backing windows, internal windows, secondary windows, internal utility windows) and Window Titles.

## Principles
- A window organises the objects (and their properties) that let users act or see the result of actions; ask which information goes in a primary window, which in a secondary window, and how each window is titled.
- Window frame, title bar and window controls belong to the operating system; the content inside takes the application's own look.
- A secondary window helps resolve something in a primary window and goes away with it; a utility window stays open while users work back and forth.

## Rules and values
### Part III: The Components of the Java Foundation Classes
- The part contains chapters 7 to 12 (windows and panes, dialog and alert boxes, menus and toolbars, basic controls, text components, selectable lists, tables and trees).

### 7: Windows and Panes
- A primary window holds the user's main interaction with the data or document. An application can use any number of primary windows; each opens, closes, minimizes and resizes independently.
- A secondary window supports a primary window (or another secondary window) and depends on it.
- A utility window's contents affect an active primary window. Utility windows stay open when primary windows are closed or minimized. Example: a tool palette for choosing a graphic tool.
- A plain window has no title bar or window controls, typically used for splash screens.
- Panels, panes and internal windows are lower-level containers inside primary and secondary windows. A panel organises the contents of a window, dialog box or applet. "Pane" is the collective term for scroll panes, split panes and tabbed panes. Panels can sit in panes and panes in panels. An internal window is used in MDI applications to make windows users cannot drag outside the main backing window.
- Figure 85: primary, utility, plain and secondary windows. Figure 86: scroll pane, tabbed pane, split pane and internal window.
- Objects are entities the application presents and users manipulate; they have properties (values users view or change) and actions (operations performed on them). Examples: documents, monitored computers, log entries; mail servers, mailboxes, messages.

### Anatomy of a Primary Window
- Example organisation: the window frame contains a menu bar and a panel; the menu bar contains menus; the panel contains a toolbar and a scroll pane with scrollbar; the toolbar contains toolbar buttons; the scroll pane contains an editor pane with a plug-in editor kit for styled text.
- Figure 87: components contained in a primary window. Figure 88: anatomy of a primary window, showing embedded containers against the underlying structure.

### Constructing Windows
- Primary, secondary, utility and plain windows are the top-level containers (Figure 89).
- Implementation classes: primary window JFrame; dialog boxes and utility windows JDialog; alert boxes JOptionPane; plain window JWindow.

### Primary Windows
- Primary windows are provided by the operating system (UNIX, Microsoft Windows, OS/2, Macintosh). The application cannot alter the window border, title bar or window controls (such as Maximize). Resizing, dragging, minimizing, positioning and layering are controlled by the operating system.
- The application's content takes the Java look and feel (Figure 90: a MetalEdit document window on Microsoft Windows).
- Operating systems do not close secondary windows automatically for JFC applications. Keep track of secondary windows: close them when the primary window is closed, hide them when it is minimized.
- Provide a Close item or Exit item in the File menu as well as the title-bar close control.
- JFrame is the component most likely used as the top-level container for a primary window.

### Secondary Windows
- Dialog boxes and alert boxes appear in a window supplied by the native operating system with its border and title bar (JDialog for dialog boxes, JOptionPane for alert boxes). Chapter 8 gives the design guidelines.
- Figure 91: JFC-supplied Warning alert box for MetalEdit on the Macintosh.
- Dragging and closing of dialog and alert boxes is controlled by the operating system. Keyboard operations: Table 23.
- Some platforms give dialog boxes no close control in the title bar. Always provide a way to close the window inside the dialog box or alert box itself.
- If the JFC alert box does not suit, use JDialog.

### Plain Windows
- A plain window is a blank rectangle with no title bar or window controls. It provides no dragging, closing, minimizing or maximizing.
- Use it as the container for a splash screen, which appears and disappears without user interaction. Figure 92: plain window as the basis for a splash screen (the black border in the figure is not provided by the JFC).

### Utility Windows
- A utility window often shows a collection of tools, colours or patterns (Figure 93).
- Secondary windows should close automatically when their associated windows close; utility windows should remain open when primary windows are closed. Do not automatically dismiss utility windows when primary windows close.
- Choices in a utility window refer to and affect the active primary window. A utility window stays on screen for an extended period while users go back and forth. A secondary window is designed to resolve an issue in a primary window and is usually dismissed once resolved.
- The same keyboard operations as dialog and alert boxes apply to utility windows (Table 14 and Table 23).
- Ensure the same initial focus and keyboard navigation features available in secondary windows are available in utility windows.
- Non-MDI utility windows use JDialog. In MDI, internal utility windows are a style of JInternalFrame (client property JInternalFrame.isPalette set to true) and can only be used within a backing window.

### Organizing the Contents of Windows
- Panels and panes organise windows into one or more viewing areas. A panel groups other components inside windows or other panels. Panes provide a client area that controls which interface elements users see: a scroll pane views different parts of a client area; a tabbed pane chooses among client areas; a split pane divides a larger viewing area between two client areas.
- Figure 94: lower-level containers.

### Panels
- A panel only groups components; scroll panes and tabbed panes play an interactive role. Layout managers position components in a panel (see Layout and Visual Alignment).

### Scroll Panes
- A scroll pane offers vertical or horizontal scrollbars (or both) to change the visible part of the contents. The scroll box size shows the proportion of content displayed (Figure 95).
- Unless there is a compelling reason, use the default for horizontal scrollbars: appear only when needed.
- Display a horizontal scrollbar if users cannot see all the information in the pane (for example a word processor preparing printed pages, where users may want to see margins as well as text).
- A list whose data is known and appears to fit (for example a predetermined set of colours) still goes in a scroll pane, with the vertical scrollbar set to appear only if needed (a font change could make items too large).
- If the data sometimes needs a vertical scrollbar in the normal font, specify that the vertical scrollbar is always present. This avoids distracting reformatting when it appears and disappears.
- Scrollbars are obtained by placing the component (such as a text area) inside a scroll pane.

### Scrollbars
- A scrollbar controls what portion of a document or list is visible. In left-to-right locales scrollbars run along the bottom and right sides of a scroll pane, list, combo box, text area or editor pane; in right-to-left locales (Hebrew, Arabic) along the bottom and left. By default they appear only when needed; they can be set always present.
- Scroll box size is the proportion of content visible; its position is the position of the visible material. If the whole document is visible the box fills the channel.
- Horizontal and vertical scroll boxes have a minimum size of 16 x 16 pixels.
- Scroll arrows at each end control small movements. A scrollbar is a rectangle of textured scroll box, recessed channel and scroll arrows (Figure 96).
- Do not confuse the scrollbar with a slider, which selects a value.
- Users drag the scroll box, click the scroll arrows, or click in the channel. Content moves in increments based on the type of data; holding the mouse button scrolls continuously. Keyboard: Table 22.
- Scroll approximately one pane at a time when users click in the channel, leaving one small unit of overlap from the previous pane (for example one line of text from the previous page).
- Scroll one small unit at a time when users click a scroll arrow (one line of text, one table row, or 10 to 20 pixels of a graphic). The unit should allow precise positioning without taking impractically long.
- Keep scroll speed fairly constant when users click the arrows; fast but without overshooting. Test the rate with users unfamiliar with the application.
- Keep the scrolling rate appropriate across different processor speeds.
- Place scrollbars to suit the writing system of the target locale (right side for left-to-right, possibly left side elsewhere).

### Tabbed Panes
- A tabbed pane switches between several content panes that appear to share the same space. Tabs can hold text, images or both. Tabs are usually at the top but can be on any of the four sides; if they do not fit in a single row, extra rows are created automatically. Tabs do not change position when activated. For the first row of tabs, there is no separator line between the active tab and the pane.
- Figure 97: Swatches content pane of the colour chooser. Figure 98: RGB content pane. Keyboard: Table 26.
- Good for secondary windows such as a preferences dialog box that must fit a lot of information into a small area, and for content panes that are: different ways to view the same information (RGB and HSB), or different parts of an informational unit (worksheets in a workbook).
- Use headline capitalisation for tab names.
- Provide mnemonics so users can navigate from tab to tab and from tabs to content panes by keyboard.
- Do not nest tabbed panes.
- If a tabbed pane needs multiple rows of tabs, consider dividing the content among several dialog boxes or other components (multiple rows confuse); consider vertical tabs so more fit in one column.
- Place any dialog box buttons outside the tabbed pane, because they apply to the whole dialog box.

### Split Panes
- A split pane divides a larger pane into two resizable panes. The drag texture and a pointer change over the splitter bar show it can be resized. Users drag the splitter bar (Figure 99, horizontal orientation).
- Optional zoom buttons move the splitter bar to its extreme (upper, lower, left or right) position. If it is already at the extreme, clicking the zoom button in the direction of the split restores the panes to the size before the zoom (or before the user dragged a pane closed). Figure 100: zoom buttons, vertical orientation. Keyboard: Table 25.
- Include zoom buttons in split panes because they are very convenient.

### Nested Split Panes
- One split pane can be nested in another. Figure 101: a mail application whose top pane of a vertical split holds a horizontal split pane.

### Working With Multiple Document Interfaces
- An MDI application manages multiple windows confined inside a main window called the backing window (previously "desktop pane"). The JFC provides the internal window and internal utility window to support it.

### Backing Windows
- The backing window contains the other windows. Application menus and toolbars are usually displayed in the backing window rather than in each internal (primary) window (see Chapter 9). Implemented with JDesktopPane.

### Internal Windows
- Primary windows in MDI stay inside the backing window and are called internal windows. The backing window is a native platform window; in an MDI using the Java look and feel, internal windows have window borders, title bars and window controls in the Java look and feel (Figure 102).
- Mouse: click anywhere in a window to activate it (and deactivate the previous one); drag from any side or corner to resize a resizable internal window; drag by the title bar within the backing window; click window controls to minimize, maximize, restore, close. Keyboard: Table 14.
- A minimized internal window is a horizontal component sized to fit the window title: a drag area, then an area with an application-specific icon and the title text (Figure 103). Users rearrange minimized windows by dragging the textured area and click the icon and text area to restore the window to its previous location and size. Keyboard: Table 14.

### Secondary Windows
- In MDI, secondary windows look and behave as in non-MDI applications. Unlike internal windows they can move outside the backing window. JDialog creates them.

### Internal Utility Windows
- An internal utility window (previously "palette window") is a type of internal window that floats above other internal windows within the backing window (Figure 104: a hypothetical interface builder with buttons to construct menus).
- It can contain any component. Users can close it but cannot resize, minimize or maximize it. Its title bar cannot contain text. Keyboard: Table 14.
- Provide a close control on all internal utility windows.
- It is a style of JInternalFrame (JInternalFrame.isPalette true) and only works within a backing window.

### Window Titles
- Italics in the source mark text to replace; real titles are not italic.

### Title Text in Primary Windows
- Format: Document or Object Name - Application Name (Figure 105). If truncated, the most important part stays visible.
- Begin with a name describing the contents, then a space, a hyphen, a space, and the application name.

### Title Text in Secondary Windows
- Format: Descriptive Name - Application Name. The application name is optional; include it if users might not recognise the source of the window (Figure 106: MetalButler calendar window shown while users do something else, so it includes the name). Figure 107: save-over alert box, source obvious, no application name.
- Begin with a name describing the contents; add the application name when users might be unclear which application owns the window.

### Title Text in Internal Windows
- Format: Descriptive Name or Descriptive Name - Tool Name. The backing window makes the application name clear, so omit it. If there is a tool, use Descriptive Name - Tool Name (see Figure 102).

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| jlf-07-01 | A window is a container of objects and properties users act on; decide which information goes in a primary window and which in a secondary one. | adopt | | app-shell, layout |
| jlf-07-02 | Primary window frame, title bar and controls belong to the operating system; application content carries its own look. | leave | outside the desktop-only scope: operating-system window chrome is not something a UI design system defines; the guide draws only the content area | - |
| jlf-07-03 | Close secondary windows when their primary window closes, hide them when it minimizes. | adopt | | popover-dialog |
| jlf-07-04 | Provide a Close or Exit item in the File menu as well as the title-bar control. | adopt | | menu |
| jlf-07-05 | Always give dialog and alert boxes their own way to close, because some platforms have no title-bar close control. | adopt | | popover-dialog |
| jlf-07-06 | Plain window with no title bar or controls, used for splash screens, never draggable or closable. | leave | outside the desktop-only scope: a splash window is an operating-system window type; no splash page in the guide | - |
| jlf-07-07 | Utility windows stay open when primary windows close; they act on the active primary window and share secondary-window keyboard focus and navigation. | adapt | A tool palette is a persistent panel beside the content, not a separate window; it stays while the page stays and gets the same focus order as a dialog. | panel, tool-page |
| jlf-07-08 | Panels group components; panes are scroll, split and tabbed panes; panels and panes nest. | adopt | | panel, layout |
| jlf-07-09 | Scroll pane: show a horizontal scrollbar only when needed, unless users must see everything (for example page margins). | adopt | | interaction, data-table |
| jlf-07-10 | A list that appears to fit still goes in a scroll pane with the vertical scrollbar set to show only if needed. | adopt | | data-table |
| jlf-07-11 | If the data sometimes needs a vertical scrollbar, make it always present so the display does not reflow. | adopt | | data-table, layout |
| jlf-07-12 | Scrollbar sits right (left-to-right locales) or left (right-to-left locales) and bottom; appears only when content overflows, can be forced. | adapt | A 1440 px page is left-to-right only; scrollbars sit right and bottom and show on overflow. Right-to-left mirroring is not drawn. | interaction |
| jlf-07-13 | Scroll box represents the visible proportion and position, fills the channel when everything fits, and is at least 16 x 16 px. | adopt | 16 px minimum scroll box as a token. | interaction |
| jlf-07-14 | Do not confuse scrollbar with slider. | adopt | | interaction |
| jlf-07-15 | Clicking the channel scrolls one pane with one small unit of overlap; arrow click scrolls one small unit (a line, a row, or 10 to 20 px). | adopt | | interaction |
| jlf-07-16 | Scroll speed on arrow click is fairly constant, tested with unfamiliar users, independent of processor speed. | adopt | | interaction |
| jlf-07-17 | Tabbed pane: tabs at top (or any side), extra rows made automatically, tabs do not move when activated, no separator under the active tab. | adapt | One row of tabs on top; the active tab joins the panel with no line beneath it. Multiple rows are avoided (see jlf-07-20). | tabs |
| jlf-07-18 | Use tabbed panes for preferences and for different views of the same information or different parts of one unit. | adopt | | tabs |
| jlf-07-19 | Headline capitalisation for tab names. | adapt | Apple sets tab titles in the same capitalisation as other titles; follow the guide's writing page, not the source. | tabs, writing |
| jlf-07-20 | Provide mnemonics for tab navigation; do not nest tabbed panes; avoid multiple rows of tabs, split content instead or use vertical tabs. | adapt | Keyboard access to tabs by arrow keys and Tab; never nest; more than one row means split the content. | tabs, accessibility |
| jlf-07-21 | Put dialog buttons outside the tabbed pane because they apply to the whole dialog. | adopt | | tabs, popover-dialog |
| jlf-07-22 | Split pane: draggable splitter bar with texture and pointer change; optional zoom buttons move the bar to an extreme and restore the earlier size on a second click; include zoom buttons. | adapt | Splitter shows a resize pointer and a visible grip; zoom buttons optional, kept for collapse and restore. | panel, layout |
| jlf-07-23 | Split panes can be nested (mail: vertical split containing a horizontal split). | adopt | | layout, app-shell |
| jlf-07-24 | MDI: a backing window holds internal windows, menus and toolbars live in the backing window; internal windows drag, resize, minimize, maximize, restore and close inside it. | leave | outside the desktop-only scope: floating windows inside a window; the guide's app-shell uses one window with panels and tabs | - |
| jlf-07-25 | Minimized internal window shows drag area, icon and title, sized to the title; click to restore. | leave | outside the desktop-only scope: MDI window minimizing is not part of the guide | - |
| jlf-07-26 | Internal utility windows float above other internal windows, cannot resize, minimize or maximize, have no title text but must have a close control. | leave | outside the desktop-only scope: MDI palette windows | - |
| jlf-07-27 | Primary window title: Document or Object Name - Application Name; keep the important part visible when truncated. | adapt | Page header shows the object name first; the application name follows after a separator; truncate the trailing part first. | page-header, top-bar |
| jlf-07-28 | Secondary window title: Descriptive Name, with the application name only if users could not tell the source. | adopt | | popover-dialog, writing |
| jlf-07-29 | Internal window title: Descriptive Name or Descriptive Name - Tool Name, without the application name. | adopt | | page-header |
| jlf-07-30 | Window classes (JFrame, JDialog, JOptionPane, JWindow, JDesktopPane, JInternalFrame) and client properties. | leave | outside the desktop-only scope: Swing programming interface | - |
