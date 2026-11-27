---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "NeXTSTEP User Interface Guidelines (Release 3, 1993): Chapter 1: A Visual Guide to the User Interface"
document: nextstep-1993
chapters:
  - "Chapter 1: A Visual Guide to the User Interface"
source: https://aresluna.org/ui-style-guides/NeXT/NeXTSTEP%20User%20Interface%20Guidelines%20(1993).pdf
pages: PDF pages 16-27 (printed pages 1-11)
read: in full
---

# Chapter 1: A Visual Guide to the User Interface (NeXTSTEP 1993)

## What it covers
A picture-led tour of the standard objects: what they look like and what each is for. It first names the look goals, then
shows the workspace, then An Application's Windows (standard windows, panels, menus, miniwindows, application icons),
then Controls (buttons, text fields, sliders, color wells, scrollers, browsers and selection lists). Behaviour is left to
later chapters. PDF page 26 is blank.

## Principles
- A user interface is all the ways the application communicates with the user and the user with the application. Beeps
  and other sounds are part of it, as is the speed with which the application reacts to a click.
- Four goals shape the look: a look and feel that is consistent across applications; a simple, elegant appearance that
  uses shading for a three-dimensional effect; a colour scheme based on black, white and gray; the mouse as primary
  input device.

## Rules and values
### (Chapter introduction)
- Goals listed under Principles. This chapter covers appearance; how things act is covered elsewhere.

### The workspace (figure and text before An Application's Windows)
- Figure 1.1 (unnumbered): a typical screen, the workspace. Two applications show standard windows (one also a menu
  and a panel). Other applications run with only an application icon and perhaps a miniwindow. Callouts: menu, standard
  windows, cursor, panel, miniwindows, application icons.
- Many applications can run at once, but only one is the active application, the one that accepts all input.
- The menu shown at the upper left of the screen always belongs to the active application; that tells the user which
  application is active.

### An Application's Windows
- Applications present functionality in three kinds of windows: standard windows, panels and menus. Application icons and
  miniwindows are two other kinds of window on screen.
- All typing goes to the current key window, which is one of the active application's standard windows or panels.
- The key window is the one with the black title bar.

### Standard Windows
- Figure: parts of a standard window: miniaturize button (left end of the title bar), title bar, close button (right
  end), content area, resize bar (bottom).
- Not every standard window needs every part. Example: the first window shown by the Workspace Manager has no close
  button, so beginners cannot close the one window they need.
- More on windows is in Chapter 4.

### Panels
- Panels may look like standard windows but have a different role: they help with secondary functionality, supporting
  work in standard windows (printing, saving, searching, getting information).
- Figure: the Font panel (an ordinary panel): title "Font Panel", a line showing the current choice ("Helvetica Medium
  18.0 pt."), columns Family, Typeface, Size, a size list (9, 10, 11, 12, 14, 16, 18, 24, 36 shown), and buttons Revert,
  Preview, Set.
- Ordinary panels let the user work in other windows and panels of the application while the panel is shown.
- When a panel needs the user's immediate attention (for example to confirm a possibly destructive command) an attention
  panel is used. While one is displayed the user cannot do anything else in that application, but can work in other
  applications.
- Attention panels look different from ordinary panels. Figure: a large application icon at upper left, a large-font title
  next to the icon, an empty title bar. Example text: title "Save", message "The file letter1 in /me exists. Replace it?",
  buttons Cancel and Replace.
- Standard panels are used in many applications. Using them helps the user be more productive because there is less to
  learn. Chapter 5 has the details.

### Menus
- Menus give access to the full breadth of an application's functionality. The user should get a good idea of what the
  application does by looking at its menu commands.
- Commands are grouped into a main menu and its submenus. Figure: main menu Info, File, Edit, Format, Windows, Print...,
  Services, Hide, Quit; Info submenu with Info Panel, Preferences..., Help... Callouts: an ellipsis-style mark shows the
  command brings up a panel; the keyboard alternative shown at the right (for example h for Hide, q for Quit, ? for
  Help); an arrow mark shows the command brings up a menu.
- A keyboard alternative is a key combination used instead of the mouse. The user holds the Command key and types the
  character shown in the menu command (Quit: click it, or Command-q).
- The main menu and many submenus are standard: in almost any application they should have many of the same commands in
  the same order. Chapter 6 gives the standard menus.

### Miniwindows
- Figure: three miniwindows labelled letter.rtf, graph.rtfd, UNTITLED.rtf, each a small icon-sized tile with a title.
- Clicking a window's miniaturize button (the left button in the title bar) shrinks the window to a miniwindow.
- Double-clicking the miniwindow brings back the full-size window.

### Application Icons
- Every running application is represented on screen by an icon. Double-clicking the icon chooses the application.
- An icon is either freestanding or docked. Docked icons line up along the right edge of the screen and stay on screen
  even when the application is not running, so commonly used applications start by double-clicking the docked icon.
- A freestanding icon stays on screen only while the application runs.
- Users customise the environment by dragging application icons into and out of the dock.
- Figure: freestanding icons and docked icons, with three docked states: not running, running, starting up.
- The Workspace Manager adds three small dots (like an ellipsis) at the lower left corner of a docked icon when its
  application is not running. The dots disappear when the application starts.
- While starting up, the icon is highlighted in white.

### Controls
- Controls are devices that let users give information to or choose an action in an application.
- Controls usually appear in panels or menus; standard windows can contain them too.
- Menu commands are controls, but they are used only in menus.
- Figure: a button, a text field, a slider, a color well, a scroller, a browser, a selection list.
- Custom controls may be created if necessary (Chapter 7).

### Buttons
- Buttons are the primary controls for starting an action or setting a state. The user moves the cursor over the button
  and clicks (presses and releases).
- Buttons can be basic (a word or picture on a rectangular, raised-looking button) or more complex.
- Figure: simple action buttons (Cancel, Find). A mark on a button shows that pressing Return has the same effect as
  pushing it (the default button).
- A pull-down list is a button combined with a menulike list. The button itself causes no action other than showing the
  list; the user then picks a list item that causes an action. Figure: button "Action" with items Send Back, Discard, Keep.
- State buttons (setting a state rather than starting an action) tend to be more complex. Figure: a switch ("Resizable
  Shelf"), standard radio buttons (group "Animation": None, Slow, Medium, Fast), graphical radio buttons, and a button
  that produces a pop-up list ("Units": Centimeters).
- A pop-up list is also a button combined with a list. The button does not itself set a state; it brings up a list from
  which the user chooses an option that does. Unlike a pull-down list, the title of a pop-up button changes to show the
  chosen item (Inches to Centimeters). Figure: group "Units" with Inches, Centimeters, Points, Picas.

### Text Fields
- Text fields let the user enter data by typing. When the user presses Return or clicks a button associated with the field,
  the application acts on the data. Figure: To:, Subject:, cc: fields.

### Sliders
- A slider sets a value between a minimum and a maximum. The user changes the value by dragging the knob. Figure:
  "Characters:" slider.

### Color Wells
- A color well lets the user set the colour of an object or the colour to use for drawing.
- Wells are often used in groups (for example one for outline, one for interior fill; figure labels Outline, Fill).
- One way to change a well's colour is to drag in a colour from another well.

### Scrollers
- Scrollers control which part of a document or other data is displayed in a rectangular area.
- The user drags the scroller's knob or presses its arrow buttons. Figure: a vertical and a horizontal scroller.

### Browsers and Selection Lists
- A browser shows text data organised in a hierarchy, such as files and folders. A selection list is like a browser with a
  single level.
- The user moves down a browser's hierarchy by clicking items that have an arrow after them. In both, items are selected by
  clicking. Figure: browser with columns (Proposals / Advertisements / Guess), and a selection list.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| nx93-01-01 | Treat sound and the speed of reaction to a click as part of the user interface, not only appearance. | adopt | Motion and response time tokens; feedback appears within the motion token's first step. | interaction, motion |
| nx93-01-02 | Give the same look and feel to every application. | adopt | | principles |
| nx93-01-03 | Use shading to give a simple, elegant three-dimensional effect. | adapt | One shadow and surface step per elevation token; no bevels or etched edges. | elevation, surface |
| nx93-01-04 | Base the colour scheme on black, white and gray. | adapt | A neutral light-theme grey scale carries all structure; colour is reserved for state, and status is always icon, word and colour. | colour |
| nx93-01-05 | Make the pointing device the primary input. | adapt | Pointer first, but every control is also reachable and operable from the keyboard (Apple wins: reference/apple-desktop/2009-user-input.md, Tab moves through controls). | interaction, accessibility |
| nx93-01-06 | Show which application is active with the menu at the upper left of the screen. | adapt | The app name and its menus sit at the left of the top bar. | top-bar, app-shell |
| nx93-01-07 | Mark the key window with a black title bar. | adapt | The active window or panel uses a stronger title-bar surface token and an inactive one a lighter token (as Apple does); not black. | surface, app-shell |
| nx93-01-08 | A standard window has title bar, miniaturize button, close button, content area and resize bar. | adapt | Page header with title and a close control where closing is meaningful; no miniaturize button; resize only for panels that need it. | page-header, panel |
| nx93-01-09 | Leave out the close button on a window the user must not lose (the Workspace Manager first window). | adapt | The main app shell has no close control. | app-shell |
| nx93-01-10 | Use panels for secondary functionality that supports work in the main windows. | adopt | | panel |
| nx93-01-11 | An ordinary panel stays open while the user works elsewhere in the application. | adopt | Non-modal side panel or floating tool panel. | panel |
| nx93-01-12 | Use an attention panel, which blocks the application until answered, when the user must confirm a possibly destructive command. | adapt | A modal dialog that blocks the page, focus kept inside, restored on close. | popover-dialog |
| nx93-01-13 | An attention panel looks different from an ordinary panel: large icon at upper left, large-font title, empty title bar. | adapt | Dialog with an icon, a large title and a body; icon plus word so the status is not colour alone. | popover-dialog, accessibility |
| nx93-01-14 | Use the standard panels in many applications so users have less to learn. | adopt | | popover-dialog |
| nx93-01-15 | Menus give access to the full breadth of an application's functionality, so a user can tell what it does from the menus. | adopt | | menu |
| nx93-01-16 | Group commands into a main menu and submenus. | adopt | | menu |
| nx93-01-17 | Mark a command that brings up a panel with an ellipsis-style mark. | adapt | An ellipsis (...) after the label of any command that opens a dialog before acting. | menu |
| nx93-01-18 | Mark a command that brings up a submenu with an arrow. | adapt | A submenu marker on the right edge of the row; it is not an expand or collapse chevron. | menu |
| nx93-01-19 | Show the keyboard alternative at the right of the menu command. | adopt | Right-aligned shortcut text with the platform's modifier glyphs. | menu |
| nx93-01-20 | Choose a command from the keyboard by holding Command and typing the shown character. | adapt | Command on Mac, Ctrl elsewhere; same shown character. | menu, interaction |
| nx93-01-21 | Standard menus and commands appear in the same order in nearly every application. | adopt | | menu |
| nx93-01-22 | A window shrinks to a miniwindow when its miniaturize button is clicked, and returns on double-click. | leave | outside the desktop-only scope: window minimising is operating-system window management | - |
| nx93-01-23 | Every running application is represented by an application icon, either freestanding or docked at the right screen edge. | leave | outside the desktop-only scope: the dock and application icons are operating-system plumbing | - |
| nx93-01-24 | Show a docked icon's state: three dots when not running, white highlight while starting up. | leave | outside the desktop-only scope: dock state is operating-system plumbing | - |
| nx93-01-25 | Controls appear in panels or menus, and in standard windows too. | adopt | | interaction |
| nx93-01-26 | A button is the primary control for starting an action or setting a state. | adopt | | button |
| nx93-01-27 | Simple buttons are a word or picture on a raised-looking rectangle. | adapt | Flat-fill button with a label and an elevation token for the raised state; no bevel. | button |
| nx93-01-28 | Mark the default button, the one Return also presses. | adopt | The default button has the primary fill and Enter triggers it. | button, interaction |
| nx93-01-29 | A pull-down list is a button plus a menulike list; the button only shows the list and keeps its title. | adapt | A menu button with a fixed label and a menu of actions. | menu, button |
| nx93-01-30 | A pop-up list is a button plus a list whose title changes to the chosen option, which sets a state. | adopt | | select |
| nx93-01-31 | Use switches, radio buttons and graphical radio buttons for setting state. | adapt | Checkbox, radio group and switch with a visible label and a checked state that is not colour alone. | checkbox-radio, switch |
| nx93-01-32 | A text field lets the user type data; Return or an associated button makes the application act on it. | adopt | | text-field, form |
| nx93-01-33 | A slider sets a value between a minimum and a maximum by dragging a knob. | adapt | A range input with arrow-key steps and a visible value. | form, interaction |
| nx93-01-34 | A color well sets a colour and can take a dragged colour from another well. | adapt | A swatch that opens a colour picker; drag between swatches is optional. | form |
| nx93-01-35 | Group related wells, for example outline and fill. | adopt | Labelled swatch pair. | form |
| nx93-01-36 | A scroller (knob and arrow buttons, vertical and horizontal) controls which part of the content shows. | adapt | A scrollbar with a thumb; arrow buttons optional; the thumb is draggable and the track clickable. | layout, interaction |
| nx93-01-37 | A browser shows hierarchical data in columns; clicking an item that has an arrow opens the next column. | adapt | Column view where selecting a row fills the next column; the mark means open, never an expand or collapse chevron. | data-table, nav-item |
| nx93-01-38 | A selection list is a single-level browser; click to select. | adopt | | data-table |
