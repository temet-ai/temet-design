---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Java Look and Feel Design Guidelines: The Java Look and Feel"
document: java-2001
chapters:
  - The Java Look and Feel
source: https://aresluna.org/ui-style-guides/Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html
pages: 2
read: in full
---

# The Java Look and Feel (Java L&F 2001)

## What it covers
Chapter 1 says what the Java look and feel is for and names its three hallmarks, then tours two sample programs. Sections in order: Fundamentals of the Java Look and Feel; Visual Tour of the Java Look and Feel, with MetalEdit Application (windows, menus, toolbar, editor pane, dialog boxes, alert boxes) and Retirement Savings Calculator Applet.

## Principles
- One platform-independent look and feel gives consistent, compatible and easy-to-use applications and lowers design, development, training and documentation cost.
- The look should give consistency in appearance and behaviour of common design elements, compatibility with industry-standard components and interaction styles, and aesthetic appeal that does not distract from application content.
- Three visual hallmarks: the flush 3D style, the drag texture and the colour model.
- Following the guidelines supports all users worldwide, including those with physical and cognitive limitations.

## Rules and values
### Fundamentals of the Java Look and Feel
- The Java look and feel is the default interface for JFC applications and is designed for cross-platform use.
- Flush 3D: component surfaces with beveled edges appear to sit at the same level as the surrounding canvas. The clean, modern appearance reduces the visual noise of beveled edges and fits many applications and operating systems.
- Figure 1: consistent use of the flush 3D style across components.
- Drag texture: a textured pattern marks items users can drag, a reliable cue for cross-platform users.
- Figure 2: several uses of the drag texture.
- Colour model: simple and flexible, so it works on platforms and devices with very different colour depths. The default colours give a comfortable scheme for interface elements. Default theme detail is in chapter 4 (Themes).
- Figure 3: consistent use of colour across design elements.

### Visual Tour of the Java Look and Feel
- The look implements widely understood elements (windows, icons, menus, pointers) and works the same on any OS that supports the JFC.
- Only one window can be the active window; the colour of its title bar shows which (in the tour MetalEdit is active and the browser holding the applet is inactive).
- Figure 4: a Microsoft Windows desktop with MetalEdit (menu bar, toolbar, text area) and the Retirement Savings Calculator applet in a browser; other applications are present, some minimised.

### MetalEdit Application
- Example Windows: window borders, title bars and window controls come from the platform; the contents (menu bar, toolbar, editor pane) use the Java look and feel.
- Figure 5: an exploded document window on three platforms.
- Example Menus: the menu bar is the horizontal strip under the window title; it shows the titles of drop-down menus, which give access to the application's primary functions and let users survey its features by reading the items.
- Figure 6: example menu bar.
- Menu items are grouped by separators in the flush 3D style. In the Edit menu, Cut, Copy and Paste (clipboard) are separated from Undo and Redo. Titles of activated menus are highlighted in blue in the default theme.
- Figure 7: Edit and Format drop-down menus.
- Keyboard shortcuts offer an alternative to the mouse (Control-C copies a selection). Mnemonics offer another route: Alt-E opens the Edit menu, then C (or Alt-C) copies; the letter is shown underlined (the "E" in Edit, the "C" in Copy).
- Example Toolbar: a toolbar shows command and toggle buttons giving immediate access to many menu functions. The MetalEdit toolbar has four areas: file management, editing, font styles, alignment. Buttons use the flush 3D style, and a textured drag area sits at the left of the toolbar.
- Figure 8: example toolbar.
- Example Editor Pane: document text sits in an editor pane with a styled text editor plug-in kit, inside a scroll pane. The drag texture appears in the scroll box.
- Figure 9: example editor pane.
- Example Dialog Boxes: dialog boxes use the platform's borders and title bars; the contents use the Java look and feel. The Preferences dialog uses noneditable combo boxes (ruler units, font), text fields (margins), an editable combo box (font size), radio buttons and checkboxes, and a Browse command button that opens a file chooser for the stationery folder.
- Combo boxes, text fields, radio buttons, checkboxes and command buttons all have flush 3D borders. Labels use the "primary 1" colour, one of eight colours in the default theme.
- Every interactive control in the dialog has a mnemonic plus keyboard navigation and activation. A mnemonic is made either in the component (an underlined letter in its text) or in the associated label (an underlined letter in the label).
- Figure 10: the preferences dialog box on Microsoft Windows, Macintosh and CDE.
- Example Alert Boxes: the platform supplies borders, title bars and window controls; the JFC supplies the symbol, message and command-button layout. The designer provides the message and the number and text of buttons.
- MetalEdit's warning box asks whether to save changes when closing a window with unsaved changes. Three buttons: Save (default), Don't Save (closes without saving), Cancel (closes the alert and leaves the document open).
- Figure 11: the alert box on CDE, Microsoft Windows and Macintosh.

### Retirement Savings Calculator Applet
- The applet shows in a web page in a browser. Applet boundaries are visible; the HTML page also has a GIF banner and an HTML header with the page title. All JFC components use the Java look and feel; the browser, its menu bar, toolbar and scrollbars use the native look.
- Figure 12: an applet on an HTML page in a browser.
- The applet reads an employee's current contribution and salary data from a database and fills a table. The employee drags a slider to set a contribution and picks a radio button (money market, bond or stock market fund). A row of command buttons offers save changes, reset contribution and fund, or display help.
- Results appear in a table: weekly and yearly gross salary, tax withholding, other deductions, retirement contribution, net paycheck, company matching funds. The employee can type an assumed appreciation rate in an editable text field or have the applet use the nine-month fund history to project savings in a chart at the bottom.
- Figure 13: the Retirement Savings Calculator applet.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| jlf-01-01 | Give common design elements one consistent appearance and behaviour across the product. | adopt | | principles, overview |
| jlf-01-02 | The look must not distract from application content. | adopt | | principles, surface |
| jlf-01-03 | Flush 3D: component surfaces with bevelled edges sit at the level of the canvas, with little bevel noise. | adapt | Flat surfaces with a 1 px border token and no bevel; depth comes from the elevation tokens, not from bevels. | elevation, surface, button |
| jlf-01-04 | A textured pattern marks draggable items (toolbar drag area, scroll box). | adapt | A small grip-dot pattern token on drag handles only; it is a cue, never decoration. | interaction, panel |
| jlf-01-05 | A simple colour model of a few theme colours that works across colour depths. | adapt | A small set of colour tokens at 8-bit-per-channel; no 256-colour fallback because the guide draws one light theme. | colour |
| jlf-01-06 | The active window is shown by the colour of its title bar. | adapt | The active window or panel is shown by a stronger title colour token plus weight, never by hue alone. | app-shell, top-bar |
| jlf-01-07 | Menu bar sits under the window title and holds titles of drop-down menus; menu items let users survey features. | adopt | | menu, top-bar |
| jlf-01-08 | Separators group menu items logically (clipboard commands apart from Undo and Redo). | adopt | | menu, divider |
| jlf-01-09 | The title of an open menu is highlighted in blue. | adapt | The open menu title takes the selected-state token (a fill and a 2 px underline), not a blue-only cue. | menu, colour |
| jlf-01-10 | Offer keyboard shortcuts (Control-C) as an alternative to the mouse for menu items. | adopt | | menu, interaction |
| jlf-01-11 | Offer mnemonics (Alt plus an underlined letter) for menus and controls. | adapt | Menus show the shortcut text beside each item and every control is reachable by Tab with a 2 px focus ring; underlined access letters are shown only where an access key exists. | menu, interaction, accessibility |
| jlf-01-12 | A toolbar of command and toggle buttons gives immediate access to common menu functions, grouped into areas (file, edit, font style, alignment). | adopt | | top-bar, button |
| jlf-01-13 | Window borders, title bars and controls come from the platform; only the contents are drawn by the toolkit. | leave | outside the desktop-only scope: operating-system plumbing (native window frame). | - |
| jlf-01-14 | Dialog and alert contents (preferences with combo boxes, text fields, radio buttons, checkboxes) use the same flush controls as the rest of the application. | adopt | | popover-dialog, form |
| jlf-01-15 | Labels use a theme colour (primary 1) of the eight-colour theme. | adapt | Labels use the text colour token; the theme has named tokens, not "primary 1". | text-styles, colour |
| jlf-01-16 | An unsaved-changes alert has three buttons: Save (default), Don't Save, Cancel. | adopt | | messages, popover-dialog |
| jlf-01-17 | The alert layout is fixed by the system: designers provide message, button count and button text. | adopt | | messages |
| jlf-01-18 | A browser-embedded applet shows the platform's native chrome around toolkit components. | leave | outside the desktop-only scope: applets in a browser window (operating-system plumbing). | - |
| jlf-01-19 | Show a slider and radio buttons for an input choice, a table for computed results and a chart for projections in one task window. | adopt | | dashboard, data-table, chart |
