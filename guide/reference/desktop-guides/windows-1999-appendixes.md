---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: Microsoft Windows User Experience: Appendix A Mouse Interface Summary
document: windows-1999
chapters:
  - Appendix A Mouse Interface Summary
  - Appendix B Keyboard Interface Summary
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 534-547 (printed pages 511-525; PDF pages 534 and 542 are blank, 533 is the Part 4 divider)
read: in full
---

# Appendix A Mouse Interface Summary and Appendix B Keyboard Interface Summary (Windows 1999)

## What it covers
Part 4 (Appendixes and References) opens at PDF page 533. Appendix A tabulates what each mouse action does to selection, the anchor point and the resulting operation, for the primary and secondary buttons, unmodified and with SHIFT and CTRL. Appendix B tabulates the common navigation keys, shortcut keys, Windows keys, accessibility key sequences and recommended access key assignments. The book has only these two appendixes; the Glossary, Bibliography and Index follow (see the glossary note).

## Principles
- If the user selects single-click activation, use hover (pointer held for a time-out) for click operations and click for double-click operations. Drag-and-drop is unaffected.
- The white space (background) is an access point for commands of the view, the container, or both.
- Avoid assigning the common shortcut keys to other functions.

## Rules and values

### Appendix A Mouse Interface Summary
- Single-click activation: hover (pointer held for a time-out) replaces click; click replaces double-click; drag-and-drop operations stay the same.

### Interaction Guidelines for Common Unmodified Mouse Actions
Columns: effect on the current selection state; effect on the anchor point location; resulting operation with the primary mouse button; resulting operation with the secondary mouse button. The "active end" and "anchor point" are the two ends of a selected range.

| User action | Target | Effect on current selection state | Effect on anchor point location | Primary mouse button | Secondary mouse button |
|---|---|---|---|---|---|
| Press | Object | Clears the active selection | Resets the anchor point to the object | Selects the object | Selects the object |
| Press | Selected object | None | None | None (note 1) | None |
| Press | White space (background) | Clears the active selection | Resets the anchor point to the location of the pressed button | Initiates a region (marquee) selection | Initiates a region (marquee) selection |
| Click | Object | Clears the active selection | Resets the anchor point to the object | Selects the object | Selects the object and displays its shortcut menu |
| Click | Selected object | None (note 2: or clear) | None (note 2) | Selects the object (note 1) | Selects the object (note 1) and displays its shortcut menu |
| Click | White space (background) | Clears the active selection | None | None | Displays the shortcut menu for the white space (note 3) |
| Drag | Object | Clears the active selection | Resets the anchor point to the object | Selects object and performs the default transfer operation (note 4) at the location of the button release | Selects object and displays the non-default transfer shortcut menu (note 4) at the location of the button release |
| Drag | Selected object | None | None | Performs the default transfer operation (note 4) on the selection at the location of the button release | Displays the non-default transfer shortcut menu (note 4) at the location of the button release |
| Drag | White space (background) | Clears the active selection | None | Selects everything logically included from the anchor point to the active end | Selects everything logically included from the anchor point to the active end and displays the shortcut menu for the selection |
| Double-click | Object | Clears the active selection | Resets the anchor point to the object | Selects the object and performs the default operation | Selects the object |
| Double-click | Selected object | None | None | Performs the selection's default operation | Selects the object |
| Double-click | White space (background) | Clears the active selection | None | Performs the default operation for the white space (note 3) | None |

Notes:
1. Alternatively, support subselection for this action, which means to distinguish an object in a selection for some purpose. For example, in a selection of objects, subselecting an object may define it as the reference point for alignment commands.
2. Alternatively, support clearing the active selection and resetting the anchor point to the object if this fits the user's task better.
3. The white space (background) is an access point for commands of the view, the container, or both. Examples: selection (Select All), magnification (Zoom), type of view (Outline), arrangement (Arrange by Date), display of specific view elements (Show Grid), general operation of the view (Refresh), and containment commands that insert objects (Paste).
4. The default transfer operation is determined by the destination of the drag-and-drop. The destination also determines the transfer commands in the shortcut menu shown on button release. If the object cannot be dragged, you can optionally use this action to create a range selection.

### Interaction Guidelines for Using the SHIFT Key to Modify Mouse Actions
In all SHIFT rows the effect on the current selection state is "clears the active selection (note 1)" and the effect on the anchor point is "None", except SHIFT+double-click on an object, where the anchor point is reset to the object.

| User action | Target | Primary mouse button | Secondary mouse button |
|---|---|---|---|
| SHIFT+Press | Object | Extends the selection state from the anchor point to the object (note 2) | Extends the selection state from the anchor point to the object (note 3) |
| SHIFT+Press | Selected object | Extends the selection state from the anchor point to the object (note 2) | Extends the selection state from the anchor point to the object (note 3) |
| SHIFT+Press | White space | Extends the selection state from the anchor point to the object logically included by the pressed button (note 2) | Same, with note 3 |
| SHIFT+Click | Object | Extends the selection state from the anchor point to the object (note 2) | Extends the selection state from the anchor point to the object (note 2) and displays the shortcut menu for the selection (note 1 or 3, OCR unclear) |
| SHIFT+Click | Selected object | Extends the selection state from the anchor point to the object (note 2) | Extends the selection state from the anchor point to the object (note 2) and displays the shortcut menu for the selection (note 3) |
| SHIFT+Click | White space | Extends the selection state from the anchor point to the object logically included by the pressed button (note 2) | Extends the selection state from the anchor point to the object (note 2) logically included by the pressed button point and displays the shortcut menu for the selection (note 3) |
| SHIFT+Drag | Object | Extends the selection state from the anchor point to the object (note 2) | Extends the selection state from the anchor point to the object (note 2) and displays the shortcut menu for the selection (note 3) |
| SHIFT+Drag | Selected object | Extends the selection state from the anchor point to the object (note 2) | Extends the selection state from the anchor point to the object (note 2) and displays the shortcut menu for the selection (note 3) |
| SHIFT+Drag | White space | Extends the selection state from the anchor point to the object logically included by the pressed button (note 2) | Extends the selection state from the anchor point to the object logically included by the pressed button (note 2) and displays the shortcut menu for the selection (note 3) |
| SHIFT+Double-click | Object (anchor point reset to the object) | Extends the selection state from the anchor point to the object (note 2) and performs the default command on the selection (note 3) | Extends the selection state from the anchor point to the object (note 1 or 2, OCR unclear) |
| SHIFT+Double-click | Selected object (current selection state: none) | Extends the selection state from the anchor point to the object (note 2) and performs the default command on the selection (note 3) | Extends the selection state from the anchor point to the object (note 2) |
| SHIFT+Double-click | White space | Extends the selection state from the anchor point to the object logically included by the pressed button (note 2) and performs the default command on the selection (note 1 or 3, OCR unclear) | Extends the selection state from the anchor point to the object logically included by the pressed button (note 2) |

Notes:
1. Only the active selection is cleared. The active selection is the selection made from the current anchor point. Other selections made by disjoint selection techniques are not affected, unless the new selection includes those elements.
2. The resulting selection state is based on the selection state of the object at the anchor point. If that object is selected, all objects in the range are selected. If it is not selected, all objects included in the range are not selected.
3. If extending the selection removes an object or a range of objects from the selection, the operation applies only to the remaining selected objects.

### Interaction Guidelines for Using the CTRL Key to Modify Mouse Actions
In all CTRL rows the effect on the current selection state is "None".

| User action | Target | Effect on anchor point | Primary mouse button | Secondary mouse button |
|---|---|---|---|---|
| CTRL+Press | Object | Resets the anchor point to the object | Selects the object (note 1) | Selects the object (note 1) |
| CTRL+Press | Selected object | Resets the anchor point to the object | None | None |
| CTRL+Press | White space | Resets the anchor point to the location of the pressed button | Initiates a disjoint region selection | Initiates a disjoint region selection |
| CTRL+Click | Object | Resets the anchor point to the object | Selects the object (note 1) | Selects the object (note 1) and displays the shortcut menu for the entire selection |
| CTRL+Click | Selected object | Resets the anchor point to the object | Cancels the object's selection | Cancels the object's selection and displays the shortcut menu for the remaining selection |
| CTRL+Click | White space | None | None | Displays the shortcut menu for the selection |
| CTRL+Drag | Unselected object | Resets the anchor point to the object | Selects the object (note 1) and copies the entire selection (note 2) | Selects the object (note 1) and displays the transfer shortcut menu at the location of the button release |
| CTRL+Drag | Selected object | Resets the anchor point to the object | Copies the entire selection to the location of the button release (note 2) | Selects the object (note 1) and displays the transfer shortcut menu at the location of the button release |
| CTRL+Drag | White space | None | Toggles the selection state of objects logically included by region selection (note 3) | Toggles the selection state of objects logically included by region selection (note 3) and displays the shortcut menu for the resulting selection (note 4) |
| CTRL+Double-click | Object | Resets the anchor point to the object | Selects the object (note 1) and performs the default command on the entire selection | Selects the object (note 1) |
| CTRL+Double-click | Selected object | Resets the anchor point to the object | Cancels the object selection and performs the default command on the entire selection (note 4) | Unselects the object |
| CTRL+Double-click | White space | None | Performs the default command on the selection (note 5) | None |

Notes:
1. The CTRL key toggles the selection state of an object; this table entry shows the result.
2. If the user releases CTRL before releasing the mouse button, the operation reverts to the default transfer operation determined by the destination. If the destination does not support copy, it may reinterpret the operation. If the object cannot be dragged, you can optionally use this operation to create a disjoint range selection.
3. The range of objects is toggled to the same selection state, which is based on the first object included by the bounding region (marquee).
4. If the effect of toggling cancels the selection of the object, the operation applies to the remaining selected objects.
5. The white space (background) is an access point to the commands of the view, the container, or both.

### Appendix B Keyboard Interface Summary

### Common Navigation Keys

| Key | Cursor movement | CTRL+cursor movement |
|---|---|---|
| LEFT ARROW | Left one unit | Left one proportionally larger unit |
| RIGHT ARROW | Right one unit | Right one proportionally larger unit |
| UP ARROW | Up one unit or line | Up one proportionally larger unit |
| DOWN ARROW | Down one unit or line | Down one proportionally larger unit |
| HOME | To the beginning of the line | To the beginning of the data (topmost position) |
| END | To the end of the line | To the end of the data (bottommost position) |
| PAGE UP | Up one screen (previous screen, same position) (note 1) | Left one screen (or previous unit, if left does not apply) |
| PAGE DOWN | Down one screen (next screen, same position) (note 1) | Right one screen (or next unit, if right does not apply) |
| TAB (note 2) | Next field | To next tab position (in property sheets, next page) |

Notes: 1. "Screen" is the height of the visible area being viewed. When scrolling, leave a nominal portion of the previous screen for context; in text, PAGE DOWN includes the last line of the previous screen as its first line. 2. Use the SHIFT key with TAB to navigate in reverse.

### Common Shortcut Keys
Avoid assigning these keys to functions other than those listed.

| Key | Meaning |
|---|---|
| CTRL+A | Select All |
| CTRL+C | Copy |
| CTRL+F | Find |
| CTRL+N | New |
| CTRL+O | Open |
| CTRL+P | Print |
| CTRL+S | Save |
| CTRL+V | Paste |
| CTRL+X (note 1) | Cut |
| CTRL+Z (note 1) | Undo |
| F1 | Display contextual Help window |
| SHIFT+F1 | Activate context-sensitive Help mode (What's This?) |
| SHIFT+F10 | Display shortcut menu |
| SPACEBAR (note 2) | Select (same as primary mouse button click) |
| ESC | Cancel |
| ALT | Activate or inactivate menu bar mode |
| ALT+TAB (note 3) | Display next primary window (or application) |
| ALT+ESC (note 3) | Display next window |
| ALT+SPACEBAR | Display shortcut menu for the window |
| ALT+HYPHEN | Display shortcut menu for the active child window (MDI) |
| ALT+ENTER | Display property sheet for current selection |
| ALT+F4 | Close active window |
| ALT+F6 (note 3) | Switch to next window within application (between modeless secondary windows and their primary window) |
| ALT+PRINT SCREEN | Capture active window image to the Clipboard |
| PRINT SCREEN | Capture desktop image to the Clipboard |
| CTRL+ESC | Access Start button on the taskbar |
| CTRL+F6 | Display next child window (MDI) |
| CTRL+TAB | Display next tabbed page or child window (MDI) |
| CTRL+ALT+DEL | Reserved for system use |

Notes: 1. The system supports shortcut assignments from earlier Windows versions (ALT+BACKSPACE, SHIFT+INSERT, CTRL+INSERT, SHIFT+DELETE). Consider supporting them (though not documenting them) to ease transition. 2. If the context (for example a text box) uses the SPACEBAR to enter a space, you can use CTRL+SPACEBAR; if that is also defined by the context, define your own key. 3. Using SHIFT with this key combination navigates in the reverse direction.

### Windows Keys
All Windows key combinations, assigned or not, are reserved for the system. Do not use them for your own application functions. The left and right Windows keys behave alike.

| Key | Meaning |
|---|---|
| APPLICATION key | Display shortcut menu for the selected object |
| WINDOWS key | Display Start button menu |
| WINDOWS+F1 | Display Help Topics browser dialog box for the main Windows Help file |
| WINDOWS+TAB | Activate next application window |
| WINDOWS+E | Explore My Computer |
| WINDOWS+F | Find a file |
| WINDOWS+CTRL+F | Find a computer |
| WINDOWS+M | Minimize All |
| SHIFT+WINDOWS+M | Undo Minimize All |
| WINDOWS+R | Display Run dialog box |
| WINDOWS+BREAK | Reserved for system function |
| WINDOWS+number key (OCR "nwmfcer") | Reserved for computer manufacturer use |

### Accessibility Keys
Key sequences the system uses for accessibility. Users enable them from Accessibility Options in Control Panel.

| Key | Meaning |
|---|---|
| LEFT ALT+LEFT SHIFT+PRINT SCREEN | Toggle High Contrast mode |
| LEFT ALT+LEFT SHIFT+NUM LOCK | Toggle MouseKeys |
| SHIFT (pressed five consecutive times) | Toggle StickyKeys |
| RIGHT SHIFT (held eight or more seconds) | Toggle FilterKeys (SlowKeys, RepeatKeys, and BounceKeys) |
| NUM LOCK (held five or more seconds) | Toggle ToggleKeys |

### Access Key Assignments
Use these access keys for these commands in menus and for command buttons, though context may change a specific assignment. (The source lists the words only; the letters were underlined in print and are not in the OCR text.)

| | | |
|---|---|---|
| About | Insert | Properties |
| Always on Top | Insert Object | Quick View |
| Apply | Link Here | Redo |
| Back | Maximize | Repeat |
| Browse | Minimize | Restore |
| Close | Move | Resume |
| Copy | Move Here | Retry |
| Copy Here | New | Run |
| Create Shortcut | Next | Save |
| Create Shortcut Here | No | Save As |
| Cut | Open | Select All |
| Delete | Open With | Send To |
| Edit | Options | Show |
| Exit | Paste | Size |
| Explore | Paste Link | Split |
| File | Paste Shortcut | Stop |
| Find | Page Setup | Tools |
| Font | Paste Special | Undo |
| Forward | Pause | View |
| Help | Play | What's This? |
| Help Topics | Print | Window |
| Hide | Print Here | Yes |

- Avoid assigning access keys to OK and Cancel when ENTER and ESC are assigned to them by default.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-ap-01 | With single-click activation, hover (time-out) replaces click and click replaces double-click; drag-and-drop is unchanged | leave | outside the desktop-only scope: operating-system click-activation setting | - |
| w99-ap-02 | Press on an object clears the active selection, resets the anchor and selects it (either button) | adapt | Selection happens on mousedown for rows and items; the pressed state shows at once | interaction, data-table |
| w99-ap-03 | Press on an already selected object does nothing on the primary button, so a drag can start; optional subselection | adopt |  | interaction, data-table |
| w99-ap-04 | Press on white space clears the selection, sets the anchor, and starts a marquee selection | adopt | Marquee selection on canvases and lists that allow it | interaction, tool-page |
| w99-ap-05 | Click on an object selects it; the secondary click also opens its shortcut menu | adopt | Right-click selects and opens the context menu | interaction, menu, data-table |
| w99-ap-06 | Click on a selected object keeps or reselects it; the secondary click opens its shortcut menu | adopt |  | interaction, menu |
| w99-ap-07 | Click on white space clears selection; the secondary click opens the white-space menu (Select All, Zoom, Outline, Arrange, Show Grid, Refresh, Paste) | adopt | Right-click on empty space opens a view menu | menu, interaction |
| w99-ap-08 | Drag an object: select and run the default transfer at the release; the secondary button shows a menu of non-default transfers there | adapt | Default move or copy on drop; no secondary-button drag menu in a web page | interaction |
| w99-ap-09 | Drag a selected object runs the default transfer on the whole selection; the secondary button shows the non-default menu | adopt | Dragging a selected item moves the whole selection | interaction, data-table |
| w99-ap-10 | Drag on white space selects everything logically included between anchor and active end | adopt |  | interaction, data-table |
| w99-ap-11 | The default transfer is decided by the destination; if the object cannot be dragged, a drag may make a range selection | adopt |  | interaction |
| w99-ap-12 | Double-click an object selects it and runs the default operation; double-click on white space runs the default operation of the view | adopt | Double-click opens an item; the same action is available by Enter | interaction, data-table |
| w99-ap-13 | The white space is an access point for view and container commands | adopt |  | menu, interaction |
| w99-ap-14 | SHIFT extends the selection from the anchor to the clicked object, in the anchor's selection state | adopt | Shift-click selects a range in lists and tables | data-table, interaction |
| w99-ap-15 | SHIFT with the secondary button adds the shortcut menu for the selection | adopt |  | menu, data-table |
| w99-ap-16 | SHIFT+double-click extends the selection and runs the default command on it | adopt |  | interaction |
| w99-ap-17 | Extending a selection that removes objects applies the operation to the remaining ones | adopt |  | interaction |
| w99-ap-18 | SHIFT press clears only the active selection, not selections made by disjoint techniques | adopt |  | interaction, data-table |
| w99-ap-19 | CTRL toggles the selection state of the object and resets the anchor (disjoint selection) | adapt | Ctrl-click (Cmd-click on Mac) toggles an item in a multi-selection | data-table, interaction |
| w99-ap-20 | CTRL+click on a selected object cancels its selection; the secondary button shows the menu for the remaining selection | adopt |  | data-table, menu |
| w99-ap-21 | CTRL+drag copies the selection; releasing CTRL before the button reverts to the default transfer | adapt | A modifier key (Option) turns a drag into a copy; the copy cursor shows it | interaction |
| w99-ap-22 | CTRL+drag on white space toggles objects within a disjoint marquee, based on the first object included | adopt |  | interaction, data-table |
| w99-ap-23 | CTRL+double-click toggles the object and runs the default command on the whole selection | adapt | Not offered; Enter runs the default command | interaction |
| w99-ap-24 | Arrow keys move one unit or line; with CTRL one proportionally larger unit | adopt | Arrow keys move the focus; modifier moves further | interaction, data-table |
| w99-ap-25 | HOME and END go to the start and end of the line; with CTRL to the start and end of the data | adopt |  | interaction, text-field, data-table |
| w99-ap-26 | PAGE UP and PAGE DOWN move one screen, leaving a nominal part of the previous screen for context (last line becomes the first) | adopt |  | interaction, reading-page, data-table |
| w99-ap-27 | CTRL+PAGE UP and PAGE DOWN move one screen left or right (or previous or next unit) | adapt | Horizontal paging only on wide tables and canvases | data-table, interaction |
| w99-ap-28 | TAB moves to the next field and SHIFT+TAB back; CTRL+TAB to the next tab position or property page | adapt | Tab moves between controls; Ctrl+Tab and Ctrl+Shift+Tab move between tabs, as Apple does for tab groups | interaction, tabs |
| w99-ap-29 | CTRL+A Select All; CTRL+C Copy; CTRL+F Find; CTRL+N New; CTRL+O Open; CTRL+P Print; CTRL+S Save; CTRL+V Paste; CTRL+X Cut; CTRL+Z Undo | adapt | Command (Cmd) replaces Ctrl as the modifier in a Mac-style guide; the letters stay | menu, interaction |
| w99-ap-30 | Support the old shortcuts (ALT+BACKSPACE, SHIFT+INSERT, CTRL+INSERT, SHIFT+DELETE) without documenting them | leave | outside the desktop-only scope: legacy Windows key bindings | - |
| w99-ap-31 | F1 opens contextual Help; SHIFT+F1 enters What's This? mode | adapt | Help opens on Cmd+? or the Help menu; no help mode | menu, tooltip |
| w99-ap-32 | SHIFT+F10 and the APPLICATION key open the shortcut menu for the selection | adapt | The Menu key and Shift+F10 open the context menu | menu, interaction |
| w99-ap-33 | SPACEBAR selects (like a primary click); use CTRL+SPACEBAR if the context needs the space | adopt | Space toggles check boxes and presses buttons | interaction, checkbox-radio, button |
| w99-ap-34 | ESC cancels | adopt | Esc closes the topmost popover, menu or dialog | interaction, popover-dialog, menu |
| w99-ap-35 | ALT toggles menu bar mode | leave | Apple says otherwise: reference/apple-desktop/2014-drag-keyboard-pointers.md: Control+F2 moves focus to the menu bar; Alt has no menu-bar mode | - |
| w99-ap-36 | ALT+TAB, ALT+ESC, ALT+F6 switch between windows; ALT+F4 closes the window; ALT+SPACEBAR and ALT+HYPHEN show window menus; ALT+ENTER shows properties | leave | outside the desktop-only scope: operating-system window switching and closing keys | - |
| w99-ap-37 | ALT+PRINT SCREEN and PRINT SCREEN capture images to the Clipboard | leave | outside the desktop-only scope: operating-system screen capture keys | - |
| w99-ap-38 | CTRL+ESC opens Start; CTRL+ALT+DEL is reserved; CTRL+F6 and CTRL+TAB switch child windows or tabs | leave | outside the desktop-only scope: operating-system keys (Start button, secure attention sequence, MDI child windows) | - |
| w99-ap-39 | Windows key combinations (Start menu, Help Topics, Explore, Find, Minimize All, Run, Break) are reserved for the system | leave | outside the desktop-only scope: Windows logo key combinations | - |
| w99-ap-40 | Accessibility key sequences (High Contrast, MouseKeys, StickyKeys, FilterKeys, ToggleKeys) are system settings | leave | outside the desktop-only scope: operating-system accessibility key sequences; do not capture them | - |
| w99-ap-41 | Use the standard access key words for common commands (About, Apply, Browse, Close, Copy, Cut, Delete, Edit, Exit, File, Find, Font, Help, Insert, Open, Options, Paste, Print, Properties, Redo, Retry, Save, Save As, Select All, Send To, Show, Undo, View, Yes, No and the rest of the list) | adapt | Use these same command names and order in menus and buttons; do not show underlined access keys | menu, button, writing |
| w99-ap-42 | Do not assign access keys to OK and Cancel when ENTER and ESC are their defaults | adopt | Enter and Esc are the defaults for the primary and cancel buttons | button, popover-dialog, interaction |
