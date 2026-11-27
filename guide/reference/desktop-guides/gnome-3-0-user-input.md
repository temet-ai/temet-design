---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: GNOME Human Interface Guidelines 3.0: User Input
document: gnome-3-0
chapters:
  - User Input
source: https://aresluna.org/ui-style-guides/GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html
pages: 3
read: in full
---

# User Input (GNOME HIG 3.0)

## What it covers
Chapter 10 says how applications take mouse and keyboard input so that every operation works for every user, including those using assistive technology. Mouse interaction covers buttons, selecting objects, drag and drop and panel applets; keyboard interaction covers navigation, access keys, shortcut keys, the standard shortcut tables and panel applets.

## Principles
- Every operation available by mouse must be available by keyboard (except where fine motor control is the task, such as freehand painting).
- Never depend on the middle or right mouse buttons, chording or multiple-clicks alone: many pointing and assistive devices cannot produce them.
- Be consistent: use the standard shortcut keys and do not repurpose the reserved ones, even if the function is unsupported.
- Hiding the mouse while testing is a good test of keyboard access.

## Rules and values
### User Input (chapter index)
- Two sections: 10.1 Mouse Interaction, 10.2 Keyboard Interaction.

### Mouse Interaction
- Sub-sections: Buttons, Selecting Objects, Drag and Drop, Mouse Interaction with Panel Applications (Applets). "Mouse" includes trackballs, trackpads, spaceballs, graphics tablets and assistive devices that emulate a mouse. Figure 10-1: a range of pointing devices.

### 10.1.1. Buttons
- Button names for right-handed use: left button = "Button 1" or the "Selection Button"; right button = "Button 3" or the "Menu Button"; middle button (or a scrollwheel pressed) = "Button 2" or the "Transfer Button".
- Left button gestures select, activate components, drag and open drop-down menus.
- Right button gestures display and select from a popup menu.
- Middle button pastes the current PRIMARY (usually last-highlighted) selection at the pointer. Table 10-1 Modifier keys on a middle-button transfer:

| Modifier | Function |
|---|---|
| Unmodified | Copy selection |
| Ctrl | Copy selection |
| Shift | Move selection |
| Shift+Ctrl | Create link, shortcut or alias to selection |

- Do not override this where the transfer is likely to be useful; use the middle button otherwise only as a shortcut for experienced users, for operations also possible without the right or middle button.
- The scrollwheel scrolls the window or control under the pointer if it can scroll, without moving keyboard focus.
- Ctrl+scrollwheel-up zooms in and Ctrl+scrollwheel-down zooms out on the window or control under the pointer, without moving keyboard focus.
- Do not depend on the middle or right buttons: they are harder to click, and many pointing and assistive devices emulate only the left button (some generate keyboard events instead).
- Everything doable with the mouse must be doable with the keyboard, except where fine motor control is essential (some action games, freehand painting).
- Do not warp the pointer or restrict it to part of the screen.
- Do not require chording (several mouse buttons at once).
- Do not require triple- or quadruple-clicks unless an accessible alternative exists.
- Allow every mouse operation to be cancelled before completion; Esc cancels any operation in progress (dragging a file, drawing a shape).
- Assign nothing exclusively to the middle button.
- Do not hard-code target sizes or make them too small: at least as large as the arrow button of a spin box in the current theme (larger themes exist for impaired dexterity or vision).
- Do not name particular mouse buttons in the interface unless essential.

### 10.1.2. Selecting Objects
- Sub-sections: Mouse and keyboard equivalents; Bounding Box Selection.

### 10.1.2.1. Mouse and keyboard equivalents
- Table 10-2 Standard selection mechanisms in controls or windows with selectable objects:

| Action | Mouse | Keyboard |
|---|---|---|
| Select item, deselect all others | Click | Space |
| Add or remove item from selection | Ctrl+click (toggles the item's state) | Ctrl+Space (toggles the focused item's state) |
| Extend selection | Shift+click | Shift+Space, Shift+Home, Shift+End, Shift+PageUp or Shift+PageDown |
| Move focus | Click the item to select it | Cursor keys, Home, End, PageUp and PageDown move focus and selection together. Ctrl+cursor keys, Ctrl+Home, Ctrl+End, Ctrl+PageUp and Ctrl+PageDown move focus without changing the selection |
| Select All | Click the first item, then Shift+click the last | Ctrl+A |
| Deselect All | Click the container background | Shift+Ctrl+A |
| Activate selection | Double-click activates a single selection; Shift or Ctrl double-click first extends or adds to the selection, then activates the whole selection | Return activates the entire selection; if nothing is selected, it first selects the focused item |
| Invert Selection | No mouse equivalent | Ctrl+I |

### 10.1.2.2. Bounding Box Selection
- For containers with two-dimensional object arrangement (file manager icon view), allow multiple selection by dragging a bounding box ("rubber band"). Shift+left-drag adds all objects in the box to the selection; Ctrl+left-drag toggles the selected state of all objects in the box.
- Start a bounding box only if the first press is within the container background and outside any other draggable object (in a drawing application: on blank canvas, or on a locked shape, not an active shape).
- Select objects lying wholly or partly in the box when the button is released.
- Use dynamic highlighting during the drag; do not wait for release.
- When the box is dragged near the edge of a scrollable window, scroll the window automatically.
- Figure 10-2: dynamic highlighting while boxing (folder colour and label change; or resize handles appear on selected objects).

### 10.1.3. Drag and Drop
- Drag and drop is direct manipulation: click an object, hold the button while moving, release at the target.
- Use it only where the user can guess the effect: move or copy objects; link one object to another; perform an action by dropping on an icon for it (trash, printer).
- Give visual feedback throughout: highlight valid targets and change the pointer over them; use the "no drop" pointer over invalid targets.
- Augment the pointer with a small or translucent representation of the dragged objects so targets stay visible. Figure 10-3: a copy pointer with the file icon.
- Allow copy only between applications, not move, to avoid confusion over whose Undo reverses it.
- Allow cancelling by: pressing Esc before release; dropping the object back at its origin; a query drag then choosing Cancel; dropping on an invalid target.
- Allow undo of the effect with Edit > Undo.
- Allow dragging multiple objects by Shift or Ctrl selecting them then dragging any selected object.
- Keyboard users must be able to do all drag and drop actions with menu items or shortcuts such as Copy (Ctrl+C) and Paste (Ctrl+V).
- Scroll the window automatically when an item is dragged near its edge.
- When several objects are dropped on a target that accepts one, pop up a menu listing all the objects and a Cancel item.

### 10.1.3.1. Overriding drag and drop behavior
- Two ways: keyboard modifiers and query drag.

### 10.1.3.1.1. Keyboard Modifiers
- The user can force the behaviour by holding Ctrl, Shift or both throughout; if the modifiers change mid-drag, change the pointer at once and do the new action on release. Table 10-3:

| Modifier | Function |
|---|---|
| Ctrl | Copy |
| Shift | Move |
| Shift+Ctrl | Create link, shortcut or alias |

### 10.1.3.1.2. Query Drag
- Allow dragging with the middle button, or Alt+left button. On release pop up a menu with Copy, Move and Link (or the available subset) and Cancel. It is "query drag" because it asks before changing anything.

### 10.1.3.2. Mouse Pointers to Use for Drag and Drop
- Use the default toolkit drag and drop pointers for standard transfers; a pointer for a non-standard transfer follows the standard pointers' style. Table 10-4 (pointer pictures not in the text; meanings only):

| Pointer | Meaning |
|---|---|
| Move | The dragged selection moves to the drop location, removing it from its previous location |
| Copy | The selection is copied to the drop location, the original stays |
| Link | A link to the selection is inserted at the drop location (a hyperlink, an icon or a duplicate, depending on the application) |
| Query (middle or Alt+left drag) | A popup menu at the drop location asks Move, Copy or Link, or Cancel |
| Can't drop here | Shown while the pointer is over an area where the selection cannot be dropped |

### 10.1.4. Mouse Interaction with Panel Applications (Applets)
- All desktop objects behave consistently, applets included.
- The unmodified left button operates all of an applet's controls; no modified click or other button is required except for the applet menu.
- A right click anywhere in the applet shows either the applet's menu or the menu for the control under the pointer; no dead areas.
- Use the middle button only to drag the applet to a new place; middle-click and drag anywhere in the applet moves it; no drag bar needed.
- Ctrl+left-drag copies the applet when moving to another panel; unmodified drag or Shift+left-drag moves it. Within the same panel: Ctrl = switched movement, Shift = push movement, Alt = free movement.

### Keyboard Interaction
- Sub-sections: Keyboard Navigation, Choosing Access Keys, Choosing Shortcut Keys, Standard Application Shortcut Keys, Keyboard Interaction with Panel Applications (Applets).

### 10.2.1. Keyboard Navigation
- Keyboard access matters for power users, visually impaired users (who cannot rely on pointer position) and users with mobility impairments. Make all mouse actions available from the keyboard, including all toolbars, menus, links and buttons. Hide your mouse to test. Figure 10-4: a dialog and menu with access and shortcut keys.
- All labelled controls have access keys; frequently used menu items have shortcut keys. Drag and drop needs extra thought.
- Provide efficient keyboard access to all features; every control on menus and in dialogs is directly focusable with access or shortcut keys.
- Use a logical tab order (left to right, top to bottom in Western locales).
- Where controls depend on a check box, radio button or toggle button, set the tab order right: selecting the button enables its dependents and disables the dependents of other buttons in the group; do not move focus to the first dependent control, leave it on the button.
- Do not override system accessibility features (for example MouseKeys): no feature may be reachable only through the keypad.
- Text selectable with the mouse must be selectable with the keyboard.
- Objects resizable or movable by drag and drop (icons, windows) must be resizable or movable by keyboard; for precision (diagram shapes) consider a coordinates dialog or snap to a user-definable grid.
- Do not use general navigation (basic Tab in a dialog) to trigger operations.
- Show keyboard-invoked menus, windows and tooltips near the related object without hiding it: Shift+F10 pops up menus, Ctrl+F1 tooltips.
- Provide more than one method for keyboard tasks where possible.
- Avoid awkward reaches for frequent operations; favour shortcuts usable one-handed (strain, injury).
- Do not require repetitive simultaneous keypresses; some users press one key at a time (sequential keys are slower).

### 10.2.2. Choosing Access Keys
- Give every labelled component an access key (underlined letter), except toolbar controls (they would use up too many combinations).
- Choose easy-to-remember keys: first letter normally. Rules: assign to the most-used controls first (else left to right, top to bottom); use the first letter of the label or another word, or a better association ("x" in Extra Large); if unavailable, an easy consonant ("p" in Replace); if none, any available vowel.
- If duplicates are unavoidable, never duplicate access keys for OK, Cancel, Close, Apply or Help in the same window.
- Avoid "thin" letters (lowercase i, l) and letters with descenders (g, y): the underline shows poorly.
- Applications in non-Roman scripts on standard keyboards can prefix control labels with Roman characters as access keys.

### 10.2.3. Choosing Shortcut Keys
- Use the recommended keys for functions you support; add your own for application-specific functions, checking similar applications for consistency.
- Use Ctrl+letter in preference to other combinations.
- Insert, Delete, Home, End, Page Up and Page Down are acceptable only for functions closely related to their normal uses.
- Assign shortcuts only to the most common actions.
- Choose mnemonic keys (Ctrl+E for Edit Page).
- Use Shift+Ctrl+letter to reverse or extend another function (Ctrl+Z and Shift+Ctrl+Z for Undo and Redo).
- Unicode entry: Shift+Ctrl+A through F and Shift+Ctrl+0 through 9 are reserved for entering unicode characters in text fields.
- Do not use Ctrl+number or numbered function keys unless the number is relevant (Ctrl+2 and Ctrl+3 for View > 2D View and 3D View).
- Do not use Alt+key shortcuts (conflicts with window manager and menu access keys).
- Do not use symbols that need Shift or another modifier (Ctrl+%): they are hard on other international keyboards.
- Do not assign shortcuts to menu items that change over time (open windows list, recent files); give them access keys.
- Do not use any standard shortcut listed below for your own purposes, even if you do not support that function.

### 10.2.4. Standard Application Shortcut Keys
- Table 10-5 File menu:

| Function | Shortcut | Description |
|---|---|---|
| New | Ctrl+N | Create a new document |
| Open | Ctrl+O | Open a document |
| Save | Ctrl+S | Save the current document |
| Print | Ctrl+P | Print the current document |
| Close | Ctrl+W | Close the current document |
| Quit | Ctrl+Q | Quit the application |

- Table 10-6 Edit menu:

| Function | Shortcut | Description |
|---|---|---|
| Undo | Ctrl+Z | Undo the last operation |
| Redo | Shift+Ctrl+Z | Redo the last operation |
| Cut | Ctrl+X | Cut the selected area and store it in the clipboard |
| Copy | Ctrl+C | Copy the selected area into the clipboard |
| Paste | Ctrl+V | Paste contents of clipboard at mouse/cursor position |
| Duplicate | Ctrl+U | Duplicate the selected items and add them to the same window, without affecting the clipboard |
| Select All | Ctrl+A | Select everything in the focused control or window |
| Invert Selection | Ctrl+I | Select what was unselected and deselect what was selected, in the focused control or window |
| Delete | Del | Delete selection |
| Find... | Ctrl+F | Find matches in the current document, highlighting them in place |
| Search... | Ctrl+F (see note) | Search for matches in multiple documents, files or other external sources |
| Find Next | Ctrl+G | Find the next match |
| Replace... | Ctrl+H | Find and replace matches |
| Rename | F2 | Switch the selected item's label into edit mode so the user can type a new name |

  Note: if an application needs both Edit > Find and Edit > Search, use Shift+Ctrl+F for Search.

- Table 10-7 View menu:

| Function | Shortcut | Description |
|---|---|---|
| Zoom In | Ctrl+Plus | Zoom in on the document |
| Zoom Out | Ctrl+Minus | Zoom out of the document |
| Normal Size | Ctrl+0 | Restore zoom to normal size (generally 100%) |
| Refresh | Ctrl+R | Redraw the current view of the document without checking if content changed |
| Reload | Ctrl+R (see note) | Reload the current document, updating content from source if necessary |
| Properties | Alt+Enter | Display the selected object's Properties window; may appear on the File menu if the document is the only inspectable object |

  Note: if both View > Reload and View > Refresh are needed, use Shift+Ctrl+R for Reload.

- Table 10-8 Bookmarks menu:

| Function | Shortcut | Description |
|---|---|---|
| Add Bookmark | Ctrl+D | Add a bookmark for the current location |
| Edit Bookmarks... | Ctrl+B (see note) | Open a window in which the user can edit and organise saved bookmarks |

  Note: if both Format > Bold and Bookmarks > Edit Bookmarks... are needed, use Shift+Ctrl+D for Edit Bookmarks.

- Table 10-9 Go menu:

| Function | Shortcut | Description |
|---|---|---|
| Back | Alt+Left | Go to the previous location in the navigation chain |
| Next | Alt+Right | Go to the next location in the navigation chain |
| Up | Alt+Up | Go up one level in the navigation hierarchy |
| Home | Alt+Home | Go to the starting page defined by the user or application |
| Location... | Ctrl+L | Present or focus an entry field for typing a new address or location |

- Table 10-10 Format menu:

| Function | Shortcut | Description |
|---|---|---|
| Bold | Ctrl+B | Make selected text bold or regular |
| Underline | Ctrl+U | Underline or remove underline from selected text |
| Italic | Ctrl+I | Make selected text italic or regular |

- Table 10-11 Help menu:

| Function | Shortcut | Description |
|---|---|---|
| Contents | F1 | Show the help contents page for the current application |

### 10.2.4.1. Standard Window Manager Shortcut Keys
- Used by many window managers; applications should not override them. Table 10-12:

| Function | Shortcut | Description |
|---|---|---|
| Switch primary windows | Alt+Tab, Shift+Alt+Tab | Next or previous top-level window on the desktop |
| Switch panels | Ctrl+Alt+Tab, Shift+Ctrl+Alt+Tab | Next or previous panel on the desktop |
| Log out | Ctrl+Alt+Del | Open the session logout confirmation dialog |
| Window menu | Alt+Space | Open the window menu |
| Close | Alt+F4 | Close the focused window |
| Restore | Alt+F5 | Restore the focused window to its previous size |
| Switch secondary windows | Alt+F6, Shift+Alt+F6 | Next or previous secondary window of the application |
| Move | Alt+F7 | Move the focused window |
| Resize | Alt+F8 | Resize the focused window |
| Minimize | Alt+F9 | Minimize the focused window |
| Maximize | Alt+F10 | Maximize the focused window |
| Full Screen | Ctrl+F11 | Full screen with no border, menubar, toolbar or statusbar |

### 10.2.4.2. Standard Widget Navigation Shortcut Keys
- Reserved for widget keyboard navigation; do not override. Table 10-13:

| Key | Function |
|---|---|
| Tab, Shift+Tab | Move keyboard focus to the next or previous control |
| Ctrl+Tab, Shift+Ctrl+Tab | Move focus out of the enclosing widget to the next or previous control, where Tab alone has another function (a multi-line text view) |
| Ctrl+F1 | Pop up the tooltip for the focused control |
| Shift+F1 | Show context-sensitive help for the focused window or control |
| F6, Shift+F6 | Give focus to the next or previous pane in a paned window |
| F8 | Give focus to the splitter bar in a paned window |
| F10 | Give focus to the window's menu bar |
| Shift+F10 | Pop up the contextual menu for the selected objects |
| Space | Toggle the selected state of the focused check box, radio button or toggle button |
| Return | Activate the focused button, menu item and so on |
| Home, End | Select or move to the first or last item in the selected widget |
| PageUp, Ctrl+PageUp, PageDown, Ctrl+PageDown | Scroll the selected view by one page up, left, down or right |

### 10.2.4.3. Additional Widget Navigation Shortcut Keys
- Emacs-style keys are available (but off by default) in text entry fields via the "emacs" scheme in the Keyboard Shortcuts preferences; do not override them where a text field has focus. Table 10-14:

| Key | Function |
|---|---|
| Ctrl+A | Move cursor to beginning of line |
| Ctrl+D | Delete character following or under cursor |
| Ctrl+E | Move cursor to end of line |
| Ctrl+K | Delete from cursor to end of line |
| Ctrl+U | Delete current line |
| Ctrl+W | Cut to clipboard |
| Ctrl+Y | Paste from clipboard |
| Ctrl+Space | Set mark |
| Ctrl+Del, Alt+D | Delete from cursor to end of word |
| Ctrl+Backspace | Delete from cursor to start of word |
| Alt+Space | Delete all whitespace around cursor, reinsert a single space |
| Alt+\ | Delete all whitespace around cursor |

### 10.2.5. Keyboard Interaction with Panel Applications (Applets)
- Panels have been fully keyboard navigable since GNOME 2.0; a panel application that can take focus must be keyboard navigable, like any window.
- One difference: do not use Tab to move focus between controls in a panel application; use the arrow keys. (Tab moves between objects on the panel; if the applet also used Tab, users would need Ctrl+Tab to leave it.)

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| g30-10-01 | Left button selects, activates, drags and opens menus | adopt | Primary pointer button does everything | interaction |
| g30-10-02 | Right button shows a popup (context) menu | adapt | Context menus open on right click and Shift+F10 or the Menu key, and never hold the only route to a command | menu, interaction |
| g30-10-03 | Middle button pastes the PRIMARY selection, with Ctrl, Shift and Shift+Ctrl modifiers for copy, move and link | leave | outside the desktop-only scope: X11 PRIMARY selection and middle-click transfer; the browser owns the middle button | - |
| g30-10-04 | Scrollwheel scrolls the thing under the pointer without moving keyboard focus | adopt | | interaction, layout |
| g30-10-05 | Ctrl+scrollwheel zooms the thing under the pointer without moving focus | adapt | Leave the browser's zoom alone; zoom only a canvas or chart that offers it, and give buttons too | interaction, chart |
| g30-10-06 | Do not depend on middle or right buttons, chording, or triple or quadruple clicks without an accessible alternative | adopt | | interaction, accessibility |
| g30-10-07 | Everything doable with the mouse is doable with the keyboard, except fine motor tasks | adopt | | accessibility, interaction |
| g30-10-08 | Do not warp the pointer or confine it | adopt | | interaction |
| g30-10-09 | Allow every mouse operation to be cancelled; Esc cancels any in progress | adopt | | interaction |
| g30-10-10 | Do not assign actions exclusively to the middle button | adopt | | interaction |
| g30-10-11 | Mouse targets at least as large as a spin box arrow in the current theme, never hard-coded too small | adapt | A minimum target size token that scales with rem; the spacing page sets the value | interaction, spacing, accessibility |
| g30-10-12 | Do not name mouse buttons in the interface unless essential | adopt | Write "press" or "select", not "left-click" | writing |
| g30-10-13 | Selection by mouse and keyboard: click or Space; Ctrl toggles; Shift extends; Ctrl+A, Shift+Ctrl+A, Ctrl+I; Return activates; Ctrl+arrows move focus without selection (Table 10-2) | adapt | Same pairs with the platform's command key in place of Ctrl; reproduce the table in the interaction page | interaction, data-table |
| g30-10-14 | Shift+Ctrl+A deselects all and Ctrl+I inverts the selection | adapt | Command or Ctrl plus Shift plus A; Invert is optional and shown in the menu if offered | interaction |
| g30-10-15 | Allow bounding-box (rubber-band) selection in two-dimensional containers, with Shift to add and Ctrl to toggle | adopt | Only on a blank background | interaction, images |
| g30-10-16 | A bounding box begins on empty container background, not on a draggable object | adopt | | interaction |
| g30-10-17 | Objects wholly or partly inside the box are selected on release, with dynamic highlighting during the drag | adopt | Highlight by fill and outline, not colour alone | interaction |
| g30-10-18 | Scroll the window when a bounding box is dragged near its edge | adopt | | interaction |
| g30-10-19 | Use drag and drop only where the effect is guessable: move, copy, link, drop on an action icon | adopt | | interaction |
| g30-10-20 | Highlight valid targets, change the pointer, and show "no drop" over invalid ones | adopt | Matches Apple (reference/apple-foundations/drag-and-drop.md); CSS cursors `copy`, `move`, `no-drop` | interaction |
| g30-10-21 | Augment the pointer with a small or translucent view of the dragged objects | adopt | A translucent drag image | interaction |
| g30-10-22 | Allow copy between applications only, not move | leave | outside the desktop-only scope: cross-application drag between native applications | - |
| g30-10-23 | Cancel a drag with Esc, by dropping on the origin, by query-drag Cancel, or by dropping on an invalid target | adopt | | interaction |
| g30-10-24 | Undo a drop with Edit > Undo | adopt | | interaction, messages |
| g30-10-25 | Multi-object drag: select with Shift or Ctrl, then drag any selected object | adopt | | interaction |
| g30-10-26 | Give keyboard users menu items or shortcuts for every drag action (Copy, Paste) | adopt | | interaction, accessibility |
| g30-10-27 | Scroll the window automatically when dragging near its edge | adopt | | interaction |
| g30-10-28 | Pop up a menu listing the dropped objects and Cancel when a single-object target receives several | adopt | | interaction, menu |
| g30-10-29 | Ctrl copies, Shift moves, Shift+Ctrl links during a drag, switching the pointer at once | adapt | Apple wins (reference/apple-desktop/2014-drag-keyboard-pointers.md): Option forces a copy, read at drop time; no Ctrl or Shift move and link modifiers; the pointer changes immediately | interaction |
| g30-10-30 | Query drag (middle or Alt+left) opens a Copy, Move, Link, Cancel menu on release | adapt | An Alt-held drag opens the same menu; no middle button | interaction, menu |
| g30-10-31 | Standard drag pointers: move, copy, link, query, can't drop | adapt | CSS `move`, `copy`, `alias`, `no-drop`; the query pointer has no CSS match, show a menu instead | interaction |
| g30-10-32 | Panel applet mouse rules: left button operates everything, right click menu everywhere, middle button only moves the applet, modifier drags between panels | leave | outside the desktop-only scope: GNOME panel applets | - |
| g30-10-33 | Make all functions keyboard-operable, including toolbars, menus, links and buttons; test by hiding the mouse | adopt | | accessibility, interaction |
| g30-10-34 | Efficient keyboard access: every control on menus and in dialogs directly focusable | adopt | | accessibility, interaction |
| g30-10-35 | Logical tab order, left to right, top to bottom | adopt | DOM order equals visual order | accessibility, layout |
| g30-10-36 | Dependent controls follow a check box, radio or toggle button in tab order; focus stays on the button when selected | adopt | | checkbox-radio, accessibility |
| g30-10-37 | Do not override system accessibility features such as MouseKeys | adopt | Never block browser and operating-system accessibility shortcuts | accessibility |
| g30-10-38 | Text selectable by mouse is selectable by keyboard | adopt | | accessibility, text-field |
| g30-10-39 | Objects resizable or movable by drag are resizable or movable by keyboard; offer a coordinates dialog or grid snapping where precision matters | adopt | | accessibility, interaction |
| g30-10-40 | Do not trigger operations through general navigation (Tab) | adopt | Tab only moves focus; never submits | interaction |
| g30-10-41 | Keyboard-invoked menus and tooltips appear near their object without hiding it; Shift+F10 for menus, Ctrl+F1 for tooltips | adapt | Menu key or Shift+F10 for context menus; tooltips show on focus, not Ctrl+F1 | menu, tooltip |
| g30-10-42 | Provide more than one keyboard method for a task where possible | adopt | | interaction |
| g30-10-43 | Avoid awkward reaches for frequent operations; allow one-handed use | adopt | | interaction, accessibility |
| g30-10-44 | Do not require repetitive simultaneous keypresses | adopt | | accessibility |
| g30-10-45 | Give every labelled component an access key except toolbar controls | adapt | Underlined mnemonic access keys are not used on the web; every control gets a visible label and focus ring, and shortcuts only for frequent commands | accessibility, interaction |
| g30-10-46 | Choose access keys: most-used first, then the first letter, then a consonant, then a vowel | leave | outside the desktop-only scope: mnemonic underlined access keys are an operating-system toolkit feature | - |
| g30-10-47 | Never duplicate access keys for OK, Cancel, Close, Apply or Help; avoid thin letters and descenders | leave | outside the desktop-only scope: mnemonic underlined access keys | - |
| g30-10-48 | Non-Roman scripts prefix labels with Roman access characters | leave | outside the desktop-only scope: toolkit access keys and non-Roman keyboard layouts | - |
| g30-10-49 | Use the standard shortcuts for supported functions; add application shortcuts consistent with similar applications | adopt | | interaction, menu |
| g30-10-50 | Prefer Ctrl+letter; use Shift+Ctrl+letter for reverse or extend (Undo and Redo) | adapt | Command or Ctrl plus letter; Shift for the reverse (Apple: Command-Shift-Z for Redo) | interaction, menu |
| g30-10-51 | Insert, Delete, Home, End, Page Up and Page Down only for closely related functions | adopt | | interaction |
| g30-10-52 | Shortcuts only for the most common actions; make them mnemonic | adopt | | interaction, menu |
| g30-10-53 | Shift+Ctrl+A to F and Shift+Ctrl+0 to 9 are reserved for unicode entry | leave | outside the desktop-only scope: GTK text-field unicode entry shortcut | - |
| g30-10-54 | No Ctrl+number or numbered function keys unless the number is meaningful | adopt | | interaction |
| g30-10-55 | No Alt+key shortcuts | adapt | Avoid Alt combinations that clash with the browser or the window manager | interaction |
| g30-10-56 | No shortcuts needing Shift for the symbol (Ctrl+%) | adopt | | interaction |
| g30-10-57 | No shortcuts on changing menu items (open windows, recent files) | adopt | | menu |
| g30-10-58 | Never reuse a standard shortcut for something else, even if the function is unsupported | adopt | | interaction |
| g30-10-59 | File shortcuts: New Ctrl+N, Open Ctrl+O, Save Ctrl+S, Print Ctrl+P, Close Ctrl+W, Quit Ctrl+Q | adapt | The platform command key; the same letters | interaction, menu |
| g30-10-60 | Edit shortcuts: Undo Ctrl+Z, Redo Shift+Ctrl+Z, Cut X, Copy C, Paste V, Select All A, Delete Del, Find F | adapt | The platform command key; Find Next as Ctrl+G | interaction, menu |
| g30-10-61 | Duplicate Ctrl+U, Invert Selection Ctrl+I, Replace Ctrl+H, Rename F2, Search Shift+Ctrl+F alongside Find | adapt | Adopt the ones the app supports with the platform command key; check each letter against the Apple shortcut table before use | interaction, menu |
| g30-10-62 | View shortcuts: Zoom In Ctrl+Plus, Zoom Out Ctrl+Minus, Normal Size Ctrl+0, Refresh Ctrl+R, Reload Shift+Ctrl+R (when both), Properties Alt+Enter | adapt | Platform command key; check Alt+Enter and each letter against the Apple shortcut table | interaction, menu |
| g30-10-63 | Bookmarks, Go, Format and Help shortcuts (Ctrl+D, Ctrl+B or Shift+Ctrl+D, Alt+Left, Alt+Right, Alt+Up, Alt+Home, Ctrl+L, Ctrl+B, Ctrl+U, Ctrl+I, F1) | adapt | Adopt as listed with the platform command key where a letter is used; Alt+arrow history keys and F1 for help stay as the browser expects | interaction, menu |
| g30-10-64 | Window manager shortcuts (Alt+Tab, Alt+F4, Alt+F10, Ctrl+F11 and the rest of Table 10-12) must not be overridden | adopt | List the browser and operating-system keys the app must not capture | interaction |
| g30-10-65 | Widget navigation keys: Tab, Ctrl+Tab, F6, F8, F10, Shift+F10, Space, Return, Home, End, PageUp, PageDown are reserved | adapt | Tab, Shift+Tab, Space, Return, Home, End, PageUp and PageDown as listed; F6 pane switching and F10 menu focus kept; F8 splitter focus left | interaction, accessibility |
| g30-10-66 | Shift+F1 shows context-sensitive help for the focused control | adapt | A help link beside the control; Shift+F1 not claimed | interaction |
| g30-10-67 | Keep emacs-style text navigation keys (Ctrl+A, E, K, U, W, Y, D) available in text fields | adapt | Do not capture them in text fields; the platform decides | text-field |
| g30-10-68 | Panel application keyboard rules: arrow keys, not Tab, move focus inside a panel application | leave | outside the desktop-only scope: GNOME panel applets | - |
