---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: The Windows Interface Guidelines for Software Design: Appendix A Mouse Interface Summary
document: windows-1995
chapters:
  - Appendix A Mouse Interface Summary
  - Appendix B Keyboard Interface Summary
  - Appendix C Guidelines Summary
  - Appendix D Supporting Specific Versions of Windows
  - Appendix E International Word Lists
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 451-531 (printed pages 429-509); PDF pages 448, 449, 450 and 464 are blank or divider pages
read: in full
---

# Appendix A Mouse Interface Summary (Windows 1995)

## What it covers
The appendixes summarise the guide. A gives three tables of mouse behaviour (unmodified, SHIFT and CTRL). B gives the keyboard tables: navigation keys, common shortcut keys, Windows keys, accessibility keys and access key words. C is a design checklist grouped by topic. D lists what differs for Windows 3.1 and Windows NT 3.51. E is a numbered English word list of 257 interface terms with translations into 25 languages. The real appendix titles are as given in the chapters list.

## Principles
- The checklist exists to benefit users, not to enforce rigid rules. Consistency lets users carry skills from one task to another. Where you must diverge or extend, follow the principles and spirit of the guide.
- Button 1 is the primary mouse button; button 2 is the secondary button, used for pop-up menus and nondefault transfer.
- The white space (background) of a view or container is an access point for the commands of the view, the container, or both.
- Avoid assigning the common shortcut keys to other functions.

## Rules and values

### Mouse Interface Summary
- The tables summarise the basic mouse interface, including selection and direct manipulation (drag and drop).
- Footnote markers in the tables below are written as letters; the source prints them as OCR-damaged symbols, so their exact placement in a few cells is approximate (OCR unclear, PDF pages 451-458).

### Table A.1 Interaction Guidelines for Common Unmodified Mouse Actions

| Action | Target | Effect on current selection state | Effect on anchor point location | Resulting operation using button 1 | Resulting operation using button 2 |
|---|---|---|---|---|---|
| Press | Unselected object | Clears the active selection. | Resets the anchor point to the object. | Selects the object. | Selects the object. |
| Press | Selected object | None | None | None (a) | None |
| Press | White space (background) | Clears the active selection. | Resets the anchor point to the button down location. | Initiates a region (marquee) selection. | Initiates a region (marquee) selection. |
| Click | Unselected object | Clears the active selection. | Resets the anchor point to the object. | Selects the object. | Selects the object and displays its pop-up menu. |
| Click | Selected object | None (b) | None (b) | Selects the object. (a) | Selects the object (a) and displays the selection's pop-up menu. |
| Click | White space (background) | Clears the active selection. | None | None | Displays the pop-up menu for the white space. (c) |
| Drag | Unselected object | Clears the active selection. | Resets the anchor point to the object. | Selects the object and carries out the default transfer operation (d) upon the button release at the destination. | Selects the object and displays the nondefault transfer pop-up menu (d) upon the button release at the destination. |
| Drag | Selected object | None | None | Carries out the default transfer operation (d) on the selection upon the button release at the destination. | Displays the nondefault transfer pop-up menu (d) upon the button release at the destination. |
| Drag | White space (background) | Clears the active selection. | None | Selects everything logically included from anchor point to active end. | Selects everything logically included from anchor point to active end and displays pop-up menu for the resulting selection. |
| Double-click | Unselected object | Clears the active selection. | Resets the anchor point to the object. | Selects the object and carries out the default operation. | Selects the object. |
| Double-click | Selected object | None | None | Carries out the selection's default operation. | Selects the object. |
| Double-click | White space (background) | Clears the active selection. | None | Carries out the default operation for the white space. | None |

Footnotes to Table A.1:
- (a) Alternatively, you can support subselection for this action. Subselection means to distinguish an object in a selection for some purpose; for example, in a selection of objects, subselecting an object may define it as the reference point for alignment commands.
- (b) Alternatively, you can support clearing the active selection and resetting the anchor point to the object, if this better fits the context of the user's task.
- (c) The white space (background) is an access point for commands of the view, the container, or both. Examples: selection commands (Select All), magnification (Zoom), type of view (Outline), arrangement (Arrange By Date), display of view elements (Show Grid), general operation of the view (Refresh), and containment commands that insert objects (Paste).
- (d) The default transfer operation is determined by the destination of the drag and drop. The destination also determines the transfer commands in the pop-up menu shown when the button is released. If the object cannot be dragged, you can optionally use this action to create a range selection.

### Table A.2 Interaction Guidelines for Using the SHIFT Key to Modify Mouse Actions
For every SHIFT row the effect on the current selection state is "Clears the active selection (1)" unless noted, and the anchor point is unchanged ("None") unless noted. "Extends" means "Extends the selection state from the anchor point to the object (2)".

| Action | Target | Anchor point | Button 1 | Button 2 |
|---|---|---|---|---|
| SHIFT+Press | Unselected object | None | Extends the selection state from the anchor point to the object. | Extends the selection state from the anchor point to the object. (3) |
| SHIFT+Press | Selected object | None | Extends the selection state from the anchor point to the object. | Extends the selection state from the anchor point to the object. |
| SHIFT+Press | White space (background) | None | Extends the selection state from the anchor point to the object logically included at the button down point. | Same as button 1. |
| SHIFT+Click | Unselected object | None | Extends the selection state from the anchor point to the object. | Extends the selection state from the anchor point to the object and displays the pop-up menu for the resulting selection. |
| SHIFT+Click | Selected object | None | Extends the selection state from the anchor point to the object. | Extends the selection state and displays the pop-up menu for the resulting selection. |
| SHIFT+Click | White space (background) | None | Extends the selection state from the anchor point to the object logically included at the button down point. | Same, and displays the pop-up menu for the resulting selection. |
| SHIFT+Drag | Unselected object | None | Extends the selection state from the anchor point to the object. | Extends the selection state and displays the pop-up menu for the resulting selection. |
| SHIFT+Drag | Selected object | None | Extends the selection state from the anchor point to the object. | Extends the selection state and displays the pop-up menu for the resulting selection. |
| SHIFT+Drag | White space (background) | None | Extends the selection state from the anchor point to the object logically included at the button down point. | Same, and displays the pop-up menu for the resulting selection. |
| SHIFT+Double-click | Unselected object | Resets the anchor point to the object. | Extends the selection state from the anchor point to the object and carries out the default command on the resulting selection. | Extends the selection state from the anchor point to the object. |
| SHIFT+Double-click | Selected object | None (selection also None) | Extends the selection state to the object and carries out the default command on the resulting selection. | Extends the selection state from the anchor point to the object. |
| SHIFT+Double-click | White space (background) | None | Extends the selection state to the object logically included at the button down point and carries out the default command on the resulting selection. | Extends the selection state to the object logically included at the button down point. |

Footnotes to Table A.2:
- (1) Only the active selection is cleared: the selection made from the current anchor point. Other selections made by disjoint selection techniques are unaffected, unless the new selection includes those elements.
- (2) The resulting selection state is based on the state of the object at the anchor point. If that object becomes selected, all objects in the range are selected; if it is not selected, all objects in the range are not selected.
- (3) If the effect of extending the selection unselects the object or a range of objects, the operation applies to the remaining selected objects.

### Table A.3 Interaction Guidelines for Using the CTRL Key to Modify Mouse Actions
For every CTRL row the effect on the selection state is "None" (the CTRL key toggles the state of an object; the table shows the result).

| Action | Target | Anchor point | Button 1 | Button 2 |
|---|---|---|---|---|
| CTRL+Press | Unselected object | Resets the anchor point to the object. | Selects the object. | Selects the object. |
| CTRL+Press | Selected object | Resets the anchor point to the object. | None | None |
| CTRL+Press | White space (background) | Resets the anchor point to the button down location. | Initiates a disjoint region selection. | Initiates a disjoint region selection. |
| CTRL+Click | Unselected object | Resets the anchor point to the object. | Selects the object. | Selects the object and displays the pop-up menu for the entire selection. |
| CTRL+Click | Selected object | Resets the anchor point to the object. | Unselects the object. (1) | Unselects the object and displays the pop-up menu for the remaining selection. |
| CTRL+Click | White space (background) | None | None | Displays the pop-up menu for the existing selection. |
| CTRL+Drag | Unselected object | Resets the anchor point to the object. | Selects the object (2) and copies the entire selection. | Selects the object (2) and displays the transfer pop-up menu upon button release at the destination. |
| CTRL+Drag | Selected object | Resets the anchor point to the object. | Copies the entire selection to the destination defined at the button up location. (2) | Selects the object (2) and displays the transfer pop-up menu upon button release at the destination. |
| CTRL+Drag | White space (background) | None | Toggles the selection state of objects logically included by region selection. (3) | Same, and displays the pop-up menu for the resulting selection. (4) |
| CTRL+Double-click | Unselected object | Resets the anchor point to the object. | Selects the object (2) and carries out the default command on the selection set. | Selects the object. (2) |
| CTRL+Double-click | Selected object | Resets the anchor point to the object. | Unselects the object and carries out the default command on the selection set. (4) | Unselects the object. |
| CTRL+Double-click | White space (background) | None | Carries out the default command on the existing selection. (5) | None |

Footnotes to Table A.3:
- (1) The CTRL key toggles the selection state of an object; the entry shows the result.
- (2) If the user releases CTRL before releasing the mouse button, the operation reverts to the default transfer operation (set by the destination). If the destination does not support copy, it may reinterpret the operation. If the object cannot be dragged, you can optionally use this operation to create a disjoint range selection.
- (3) The objects in the range are all toggled to the same state, based on the first object included by the bounding region (marquee).
- (4) If toggling cancels the selection of the object, the operation applies to the remaining selected objects.
- (5) The white space (background) is an access point to the commands of the view, the container, or both.

### Keyboard Interface Summary
- The appendix summarises the common keyboard operations, shortcut keys and access key assignments.

### Table B.1 Common Navigation Keys

| Key | Cursor movement | CTRL+cursor movement |
|---|---|---|
| LEFT ARROW | Left one unit. | Left one proportionally larger unit. |
| RIGHT ARROW | Right one unit. | Right one proportionally larger unit. |
| UP ARROW | Up one unit or line. | Up one proportionally larger unit. |
| DOWN ARROW | Down one unit or line. | Down one proportionally larger unit. |
| HOME | To the beginning of the line. | To the beginning of the data (topmost position). |
| END | To the end of the line. | To the end of the data (bottommost position). |
| PAGE UP | Up one screen (previous screen, same position). (1) | Left one screen (or previous unit, if left is not meaningful). |
| PAGE DOWN | Down one screen (next screen, same position). (1) | Right one screen (or next unit, if right is not meaningful). |
| TAB (2) | Next field. | To next tab position (in property sheets, next page). |

- (1) "Screen" is the height of the visible area being viewed. When scrolling, leave a nominal portion of the previous screen for context; in text, PAGE DOWN includes the last line of the previous screen as its first line.
- (2) Using SHIFT with TAB navigates in the reverse direction.

### Table B.2 Common Shortcut Keys
Avoid assigning these keys to functions other than those listed.

| Key | Meaning |
|---|---|
| CTRL+C (1) | Copy |
| CTRL+O | Open |
| CTRL+P | Print |
| CTRL+S | Save |
| CTRL+V (1) | Paste |
| CTRL+X (1) | Cut |
| CTRL+Z (1) | Undo |
| F1 | Display contextual Help window. |
| SHIFT+F1 | Activate context-sensitive Help mode (What's This?). |
| SHIFT+F10 | Display pop-up menu. |
| SPACEBAR (2) | Select (same as mouse button 1 click). |
| ESC | Cancel |
| ALT | Activate or inactivate menu bar mode. |
| ALT+TAB (3) | Display next primary window (or application). |
| ALT+ESC (3) | Display next window. |
| ALT+SPACEBAR | Display pop-up menu for the window. |
| ALT+HYPHEN | Display pop-up menu for the active child window (MDI). |
| ALT+ENTER | Display property sheet for current selection. |
| ALT+F4 | Close active window. |
| ALT+F6 (3) | Switch to next window within application (between modeless secondary windows and their primary window). |
| ALT+PRINT SCREEN | Capture active window image to the Clipboard. |
| PRINT SCREEN | Capture desktop image to the Clipboard. |
| CTRL+ESC | Access Start button in taskbar. |
| CTRL+F6 | Display next child window (MDI). |
| CTRL+TAB | Display next tabbed page or child window (MDI). |
| CTRL+ALT+DEL | Reserved for system use. |

- (1) The system still supports shortcuts from earlier Windows versions (ALT+BACKSPACE, SHIFT+INSERT, CTRL+INSERT, SHIFT+DELETE). Consider supporting them, without documenting them, to ease the transition of users.
- (2) If the context (for example a text box) uses SPACEBAR to enter a space, you can use CTRL+SPACEBAR. If that is also defined by the context, define your own key.
- (3) Using SHIFT with this key combination navigates in the reverse direction.

### Table B.3 Windows Keys
The Left and Right Windows keys are handled the same. All Windows key combinations, assigned or not, are reserved for the system. Do not use the key for application-defined functions.

| Key | Meaning |
|---|---|
| APPLICATION key | Display pop-up menu for the selected object. |
| WINDOWS key | Display Start button menu. |
| WINDOWS+F1 | Display Help Topics browser dialog box for the main Windows Help file. |
| WINDOWS+TAB | Activate next application window. |
| WINDOWS+E | Explore My Computer. |
| WINDOWS+F | Find a file. |
| WINDOWS+CTRL+F | Find a computer. |
| WINDOWS+M | Minimize All. |
| SHIFT+WINDOWS+M | Undo Minimize All. |
| WINDOWS+R | Display Run dialog box. |
| WINDOWS+BREAK | Reserved system function. |
| WINDOWS+number | Reserved for computer manufacturer use. |

### Table B.4 Accessibility Keys
These are key combinations and sequences the system uses for accessibility; users set them in the Windows Accessibility Options.

| Key | Meaning |
|---|---|
| LEFT ALT+LEFT SHIFT+PRINT SCREEN | Toggle High Contrast mode |
| LEFT ALT+LEFT SHIFT+NUM LOCK | Toggle MouseKeys |
| SHIFT (pressed five consecutive times) | Toggle StickyKeys |
| RIGHT SHIFT (held eight or more seconds) | Toggle FilterKeys (SlowKeys, RepeatKeys, and BounceKeys) |
| NUM LOCK (held five or more seconds) | Toggle ToggleKeys |

### Table B.5 Access Key Assignments
Use these access keys for these common commands in menus and command buttons; context may affect specific assignments. The table lists the command names (the access key letters, underlined in the book, did not survive the scan; OCR unclear, PDF page 463).

| Column 1 | Column 2 | Column 3 |
|---|---|---|
| About | Insert Object | Quick View |
| Always on Top | Link Here | Redo |
| Apply | Maximize | Repeat |
| Back | Minimize | Restore |
| Browse | Move | Resume |
| Close | Move Here | Retry |
| Copy | New | Run |
| Copy Here | Next | Save |
| Create Shortcut | No | Save As |
| Create Shortcut Here | Open | Select All |
| Cut | Open With | Send To |
| Delete | Paste | Show |
| Edit | Paste Link | Size |
| Exit | Paste Shortcut | Split (OCR "Sniit") |
| Explore | Page Setup | Stop |
| File | Paste Special | Undo |
| Find | Pause | View |
| Help | Play | What's This? |
| Help Topics | Print | Window |
| Hide | Print Here | Yes |
| Insert | Properties | |

- Avoid assigning access keys to OK and Cancel when ENTER and ESC are assigned to them by default.

### Guidelines Summary
- The checklist summarises the guidelines for planning, design and development. Its objective is to benefit users, not to enforce rigid rules; when you need to diverge or extend, follow the principles and spirit of the guide.

### General Design
- Supports user initiation of actions.
- Supports user customisation of the interface.
- Supports an interactive and modeless environment.
- Supports direct manipulation interfaces.
- Uses familiar, appropriate metaphors.
- Is internally consistent: similar actions have a similar interface.
- Makes actions reversible where possible; where not possible, requests confirmation.
- Makes error recovery easy.
- Eliminates possibilities for user errors, where possible.
- Uses visual cues to indicate user interaction.
- Provides prompt feedback.
- Provides feedback that is appropriate to the task.
- Makes appropriate use of progressive disclosure.

### Design Process
- Employs a balanced team.
- Uses an iterative design cycle.
- Incorporates usability assessment as part of the process.
- Designs for user limitations.

### Input and Interaction
- Follows basic mouse interaction guidelines.
- Uses appropriate modifier keys for adjusting or adding elements to a selection.
- Uses appropriate visual feedback, such as highlighting or handles, to indicate selected objects.
- Supports default and nondefault drag and drop.
- Supports standard transfer commands, where appropriate.
- Provides a keyboard interface for all basic operations.
- Follows keyboard guidelines for navigation, shortcut keys and access keys.
- Keeps foreground activity as modeless as possible.
- Indicates use of modes visually.
- Provides access to common, basic operations through single click interaction.
- Provides shortcut methods (such as double-clicking) to common or frequently used operations for experienced users.

### Windows
- Provides title text for all windows and follows guidelines for title bar text and icon.
- Supports the single window instance model: brings the existing window to the top of the Z order when the user tries to reopen a view or window that is already open.
- Uses common dialog boxes where applicable, and follows common dialog conventions when substituting them.
- Saves and restores the window state.
- Adjusts window size and position to the appropriate screen size.
- Uses modeless secondary windows wherever possible.
- Avoids system modal secondary windows, except in the case of possible loss of data.
- Automatically supplies a proposed name when a new object is created.
- Uses the appropriate message symbol in message boxes.
- Provides a brief but clear statement of problem and possible remedies in message boxes.
- Organises properties into property sheets, with property pages for peer properties and list controls for hierarchical navigation.
- Places command buttons that apply to the page inside a tabbed page, and outside the page when the user applies by window (as a set).
- Follows single document interface (SDI) or multiple document interface (MDI, or MDI alternatives) conventions.

### Control Usage
- Uses system-supplied controls wherever possible.
- Provides an object pop-up menu for the title bar icon.
- Provides a pop-up menu for the window.
- Avoids multiple-level hierarchical interfaces (menus, secondary windows) for frequently used operations.
- Uses an ellipsis only for commands that require additional input or parameters.
- Uses the menu (triangular) arrow image to show when a control can display more information (cascading menus, drop-down control arrows, scroll bar arrows).
- Provides pop-up menus for selections and other user-identifiable objects.
- Supports pop-up menus through mouse button 2, the keyboard shortcut keys and action handles.
- Displays pop-up menus upon release of the mouse button.
- Follows guidelines for ordering commands on pop-up menus.
- Limits pop-up menu commands to those that apply to the selection and its immediate context.
- Makes toolbars user configurable (display, position, content).
- Uses defined toolbar label images for common actions.
- Defines custom controls to be visually and operationally consistent with standard system controls.

### Integration
- Makes full and correct use of the registry, including registration of file extensions, file types and icons.
- Avoids Autoexec.bat, Config.sys and initialisation (.INI) files.
- Supports and registers entries for Print and Print To for printable file types.
- Provides and registers icons at 32 x 32, 16 x 16 and 48 x 48 pixels for the application and all document and data file types (colour and monochrome).
- Registers file types supported under the system's New command.
- Uses system interfaces when adding property pages for types.
- Supports long filenames and UNC paths where files are used.
- Displays filenames correctly.
- Follows conventions when using the taskbar for notification and status.
- Supports behaviour for creating and integrating scrap objects.
- Follows guidelines for installation; provides an uninstall program; supports network installation.
- Supports all OLE user interface guidelines: transfer interfaces (drag and drop and nondefault drag and drop), pop-up menus and property sheets for embedded and linked objects.

### User Assistance
- Provides context-sensitive Help for elements (including controls).
- Provides task Help topics for basic procedures.
- Provides tooltips for all unlabelled controls, such as in toolbars.
- Follows guidelines for messages, status bar information, contextual Help, task Help, online Reference Help and wizards.

### Visual Design
- Uses colour only as an enhancing, secondary form of information.
- Uses a limited set of colours.
- Uses system metrics for all display elements (colour settings, fonts).
- Uses standard border styles.
- Uses appropriate appearance for visual states of controls.
- Supports dimensionality with the light source at the upper left.
- Supports guidelines for design and appearance of controls and icons.
- Supports guidelines for layout and font use.
- Uses correct capitalisation for control labels.

### Sound
- Uses audio only for secondary cues (except where audio is the primary information, such as music).
- Supports the system interface for sound volume.
- Supports and provides visual output for the system ShowSounds setting.

### Accessibility
- Clearly labels all controls, icons, windows and other screen elements (even if not visible) so screen review and voice input utilities can identify them.
- Indicates keyboard focus.
- Uses standard functions for displaying text.
- Makes components of graphic images separately discernible (metafiles, separate drawing, or redrawing with null operation) when a screen review utility is installed.
- Avoids time-out interaction or makes timing user configurable.
- Avoids triggering actions on user navigation.
- Supports scaling or magnification views where possible.
- Supports system accessibility settings (High Contrast Mode) and adjusts the interface.
- Tests for compatibility with common accessibility aids; includes people with disabilities in testing.
- Provides documentation in nonprinted formats such as online; provides telephone support for text telephones (TT/TDD).

### International Users
- Provides sufficient space for character expansion for localisation.
- Avoids jargon and culturally dependent words or ideas.
- Avoids punctuation keys in shortcut key combinations.
- Supports displaying information in local formats.
- Uses layout conventions appropriate to reading conventions.
- Adjusts references to unsupported features.

### Network Users
- Supports system naming and identification conventions.
- Supports shared access for application and data files.

### Supporting Specific Versions of Windows
- The guide is mainly for applications designed for Windows 95 and later; many conventions also apply to other releases.

### Microsoft Windows 3.1
- Windows 3.1 had its own guide, The Windows Interface: An Application Design Guide (in the Windows 3.1 SDK, published by Microsoft Press). Many recommendations carried forward.
- Extended, revised or new conventions in this guide: command and direct manipulation transfer between applications and shell components; mouse button 2 (pop-up menus on button 2 click, nondefault drag and drop); the pop-up menu for the window replaces the Control (System) menu; new conventions for minimising and reopening windows; the title bar Close button, What's This? button, title bar icons and their pop-up menus; ordering of title bars of document or data file windows; new common dialog boxes and controls (list views, tree views, column headings, progress indicators, toolbars, tooltips, property sheets, tabs, status bars, rich-text boxes, sliders, spin boxes, proportional scroll bars, pen controls); displaying and editing properties (Properties command, property sheets, property inspectors); context-sensitive (What's This?) Help, task Help and wizard design; registry entries and shell integration (application state and path information, file type association, file creation, commands for files, file installation, access to your application, extending the shell, Quick View, sound events, icon support, AutoPlay); long filenames and UNC paths; OLE (container-supplied pop-up menus, Properties command, property sheets); revised conventions for window components and icons; TAPI, MAPI, Plug and Play, pen APIs and accessibility utilities.

### Microsoft Windows NT 3.51
- NT 3.51 includes COMCTL32.DLL, which supports the new Windows 95 controls, so applications can be functionally compatible. Differences in 3.51: window visuals and shell components follow the Windows 3.1 appearance; Close buttons and title bar icons are not supported; Open and Save As common dialogs follow Windows 3.1; message box symbols follow Windows 3.1; Pen API not supported; some registry formats and entries differ (application state, path information, shell creation, Quick View, commands for files, shell extensions, sound events); Program Manager and File Manager (not Windows Explorer) are the primary interfaces; no Add/Remove Programs object (provide an object in the Program Manager group instead); no AutoPlay; no taskbar or desktop toolbars; no Recycle Bin; no Passwords object (use User Manager); MAPI 1.0, TAPI and Plug and Play not supported (Simple MAPI is); some system shortcuts such as CTRL+ESC and CTRL+ALT+DEL operate differently.

### International Word Lists
- Scope: an English list of 257 numbered words and phrases that appear in the Windows interface or describe key concepts, with a translation for each in 25 languages. Bold marks command names that appear on buttons and menus. Translations are not available for some pen-based terms.
- Languages: Arabic, Basque, Catalan, Chinese (Simplified), Chinese (Traditional), Czech, Danish, Dutch, Finnish, French, German, Greek, Hebrew, Hungarian, Italian, Japanese, Korean, Norwegian, Polish, Portuguese, Portuguese (Brazil), Russian, Slovenian, Spanish, Swedish, Turkish. Each takes two or three pages of two or three columns, numbered to match the English list.
- English list, each number from 1 to 257: it opens with About, access key, accessibility, action handle, active, active end, active object, active window, adornment, Always on Top, anchor point, Apply, auto-exit, auto-repeat; and ends with workbook, workgroup, workspace, Yes. Terms are alphabetical. Interface terms include check box, command button, combo box, drop-down list box, group box, list box, list view, menu bar, option button, progress indicator, property sheet, scroll bar, slider, spin box, split bar, status bar, tab control, text box, title bar, toolbar, tooltip, tree view control, well control, wizard; command names include Copy, Cut, Paste, Paste Special, Save As, Select All, Send To, Undo, Redo, Print, Page Setup.
- Representative rows (number, English; French; German; Spanish):

| No. | English | French | German | Spanish |
|---|---|---|---|---|
| 1 | About | A propos | Info | Acerca de |
| 2 | access key | touche d'accès rapide | Zugriffstaste | tecla de acceso |
| 24 | check box | case à cocher | Kontrollkästchen | casilla de verificación |
| 35 | command button | bouton de commande | Schaltfläche | botón de comando |
| 50 | dialog box | boîte de dialogue | Dialogfeld | cuadro de diálogo |
| 114 | menu | menu | Menü | menú |
| 137 | OK | OK | OK | Aceptar |
| 195 | Save | Enregistrer | Speichern | Guardar |
| 199 | scroll bar | barre de défilement | Bildlaufleiste | barra de desplazamiento |
| 227 | status bar | barre d'état | Statusleiste | barra de estado |
| 235 | title bar | barre de titre | Titelleiste | barra de título |
| 238 | toolbar | barre d'outils | Symbolleiste | barra de herramientas |
| 239 | tooltip | info-bulle | QuickInfo | sugerencias |
| 244 | Undo | Annuler | Rückgängig | Deshacer |
| 249 | What's This? | Qu'est-ce que c'est ? | Direkthilfe | ¿Qué es esto? |
| 257 | Yes | Oui | Ja | Sí |

- Arabic, Chinese and other non-Latin lists printed in the scan are not legible in the OCR text (OCR unclear, PDF pages 480-481, 486-487, 490-491 and others); only their numbering and layout are readable.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-ap-01 | Pressing an unselected object selects it and clears the active selection; the anchor point resets to that object. | adopt | Selection happens on pointer down in lists, tables and canvases. | data-table, interaction |
| w95-ap-02 | Pressing an already selected object does nothing, so a drag of the selection can begin. | adopt | | data-table, interaction |
| w95-ap-03 | Pressing white space clears the selection and starts a region (marquee) selection. | adopt | Marquee selection on canvases and boards; tables use row selection instead. | interaction, chart, images |
| w95-ap-04 | Clicking an unselected object selects it; button 2 also opens the object's pop-up menu. | adapt | Secondary click or the context-menu key opens the context menu; Apple uses Control-click (reference/apple-desktop/2014-menus.md, contextual menus). | menu, interaction |
| w95-ap-05 | Clicking a selected object changes nothing (alternatively subselect, or clear and reset the anchor); button 2 shows the selection's menu. | adopt | Default is no change; the first alternative is left out. | menu, interaction |
| w95-ap-06 | Clicking white space clears the selection; button 2 shows the menu for the white space (Select All, Zoom, view type, arrange, Show Grid, Refresh, Paste). | adopt | A background context menu holds view commands only. | menu, interaction |
| w95-ap-07 | Dragging an unselected object selects it and runs the default transfer on release at the destination; button 2 shows the nondefault transfer menu on release. | adapt | Drag moves or copies by destination default; secondary-button drop is not offered, a menu on the drop target replaces it. | interaction |
| w95-ap-08 | Dragging a selected object carries the whole selection by the default transfer; button 2 shows the nondefault menu. | adapt | Same as above; the whole selection moves. | interaction, data-table |
| w95-ap-09 | Dragging in white space selects everything the region logically includes. | adopt | | interaction |
| w95-ap-10 | Double-clicking an unselected object selects it and runs its default operation; on a selected object it runs the selection's default operation; on white space the view's default operation. | adapt | Double-click opens the item; it is a shortcut and the same action is always available by Enter or a menu item (single click for basics, reference/apple-desktop/2009-user-input.md). | interaction, data-table |
| w95-ap-11 | Support subselection (one object of a selection as reference, such as for alignment). | leave | outside the desktop-only scope: a drawing-tool feature this system does not define. | - |
| w95-ap-12 | SHIFT with press, click, drag or double-click extends the selection from the anchor to the object, in the state of the anchor object, clearing only the active selection. | adopt | Shift-click gives a continuous range (reference/apple-desktop/2009-user-input.md: Shift-click continuous). | data-table, interaction |
| w95-ap-13 | SHIFT with button 2 (click, drag) also opens the pop-up menu for the resulting selection. | adapt | Secondary click on a range-extended selection opens the context menu for it. | menu, interaction |
| w95-ap-14 | SHIFT+double-click extends and runs the default command on the resulting selection. | adapt | Not offered; Enter runs the default command on the current selection. | interaction |
| w95-ap-15 | Extending the selection can unselect objects; then the operation applies to the remaining selected objects. | adopt | | data-table |
| w95-ap-16 | CTRL with press or click toggles an object in the selection without clearing the rest and resets the anchor; on white space it starts a disjoint region selection. | adapt | Ctrl-click toggles, Command-click on macOS (reference/apple-desktop/2009-user-input.md: Command-click discontinuous and toggles). | data-table, interaction |
| w95-ap-17 | CTRL with button 2 click opens the menu for the whole (or remaining) selection. | adapt | Secondary click on a selection opens its context menu. | menu |
| w95-ap-18 | CTRL+drag copies the entire selection; releasing CTRL before the button reverts to the default transfer. | adapt | Alt (Option) held at drop time copies (Apple: Option-drag copies, 2009-user-input.md); Ctrl-drag is not used. | interaction |
| w95-ap-19 | CTRL+drag in white space toggles all objects in the region to the state of the first object included. | adopt | | interaction |
| w95-ap-20 | CTRL+double-click toggles the object and runs the default command on the selection set. | adapt | Not offered; Ctrl-click toggles and Enter runs the default command on the selection. | data-table, interaction |
| w95-ap-21 | Navigation keys: arrows move one unit or line; HOME and END go to line start or end; PAGE UP and PAGE DOWN move one screen with a line of overlap; TAB goes to the next field and SHIFT+TAB back. | adopt | Standard browser and native behaviour. | interaction, accessibility |
| w95-ap-22 | CTRL with a navigation key moves by a proportionally larger unit or to the start or end of the data; CTRL+PAGE moves left or right one screen; CTRL+TAB moves to the next tab page in property sheets. | adapt | Ctrl+Home and Ctrl+End to the data ends; Ctrl+arrows by word; Ctrl+Tab is left to the browser, tab lists use arrow keys. | tabs, text-field, interaction |
| w95-ap-23 | Shortcut keys: CTRL+C, CTRL+X, CTRL+V, CTRL+Z, CTRL+S, CTRL+O, CTRL+P keep their meanings and are not reassigned. | adapt | Command on macOS, Ctrl elsewhere (reference/apple-desktop/2009-keyboard-shortcuts.md: Command-C, V, X, Z, S, O, P). | menu, interaction |
| w95-ap-24 | Support legacy shortcuts (ALT+BACKSPACE, SHIFT+INSERT, CTRL+INSERT, SHIFT+DELETE) without documenting them. | leave | outside the desktop-only scope: Windows 3.x transition shortcuts. | - |
| w95-ap-25 | F1 opens contextual Help; SHIFT+F1 starts What's This? mode. | adapt | Help is a visible link and a tooltip; F1 opens Help; no What's This? mode (Apple: Command-? opens Help, 2014-drag-keyboard-pointers.md). | tooltip, interaction |
| w95-ap-26 | SHIFT+F10 and the APPLICATION key open the pop-up menu for the selection. | adopt | Keys that open the context menu for the focused item. | menu, interaction |
| w95-ap-27 | SPACEBAR selects (same as a button 1 click); CTRL+SPACEBAR where the context uses space. | adopt | Space activates buttons and toggles checkboxes. | button, checkbox-radio |
| w95-ap-28 | ESC cancels. | adopt | Escape closes popovers, menus and dialogs and cancels edits. | popover-dialog, menu |
| w95-ap-29 | ALT toggles menu bar mode; ALT+SPACEBAR the window menu; ALT+HYPHEN the MDI child menu; ALT+ENTER the property sheet. | leave | outside the desktop-only scope: Windows menu bar mode, window menus and MDI. | - |
| w95-ap-30 | ALT+TAB, ALT+ESC, ALT+F6, CTRL+F6, ALT+F4: switching and closing windows. | leave | outside the desktop-only scope: operating-system window switching and browser window control. | - |
| w95-ap-31 | PRINT SCREEN and ALT+PRINT SCREEN capture images; CTRL+ESC reaches Start; CTRL+ALT+DEL is reserved. | leave | outside the desktop-only scope: operating-system keys. | - |
| w95-ap-32 | All Windows key combinations are reserved for the system (Start, WINDOWS+E, F, M, R, TAB, F1, BREAK, number). | leave | outside the desktop-only scope: operating-system keys; the app never claims them. | - |
| w95-ap-33 | Do not use the Windows key for app-defined functions. | adopt | No shortcut uses the Meta or OS key. | interaction |
| w95-ap-34 | Accessibility key sequences (High Contrast, MouseKeys, StickyKeys, FilterKeys, ToggleKeys) are system settings; apps do not intercept them. | adopt | The app never captures these sequences; it honours the resulting settings. | accessibility |
| w95-ap-35 | Use the standard access key words for common commands (About, Apply, Close, Copy, Cut, Delete, Edit, Exit, File, Find, Help, Insert, Open, Paste, Print, Properties, Redo, Save, Save As, Select All, Undo, View, Window, Yes, No and the rest of Table B.5). | adapt | Use the standard command words as labels; access-key letters (underlines) are left out, the menu is operated by arrow keys and typing. | menu, button, writing |
| w95-ap-36 | Do not assign access keys to OK and Cancel when ENTER and ESC are their defaults. | adopt | Enter and Escape are their keys. | button, popover-dialog |
| w95-ap-37 | Support user initiation of actions; customisation; modeless environment; direct manipulation; familiar metaphors; internal consistency. | adopt | | principles, interaction |
| w95-ap-38 | Make actions reversible where possible, confirm when not; make error recovery easy; remove chances for error. | adopt | Undo first; confirmation only for irreversible actions (reference/apple-foundations/undo-and-redo.md). | principles, messages, popover-dialog |
| w95-ap-39 | Use visual cues for interaction, prompt feedback, task-appropriate feedback, progressive disclosure. | adopt | | principles, interaction, progress |
| w95-ap-40 | Design process: balanced team, iterative design cycle, usability assessment, design for user limitations. | adopt | | principles |
| w95-ap-41 | Follow mouse guidelines; use modifier keys to adjust or add to a selection; show selection with highlighting or handles; support default and nondefault drag and drop; standard transfer commands. | adapt | See Tables A.1 to A.3 rows above; nondefault drag and drop is replaced by a menu on the drop target. | interaction, data-table |
| w95-ap-42 | Provide a keyboard interface for all basic operations; follow navigation, shortcut and access key guidelines. | adopt | | interaction, accessibility |
| w95-ap-43 | Keep foreground activity modeless; show modes visually; single-click access to basic operations; shortcuts such as double-click for experienced users. | adopt | | interaction, principles |
| w95-ap-44 | Title text for every window with correct title bar text and icon. | adapt | Every page and dialog has a title; no title bar icon. | app-shell, popover-dialog |
| w95-ap-45 | Single window instance: reopening an open view brings the existing window to the top. | adapt | Opening an open view focuses the existing tab or panel, not a new one. | app-shell, tool-page |
| w95-ap-46 | Use common dialog boxes and follow their conventions when replacing them. | adapt | One shared dialog component for open, save and confirm. | popover-dialog |
| w95-ap-47 | Save and restore window state; adjust window size and position to the screen. | adapt | Restore panel sizes, scroll position and last view; layouts are fixed for 1440 px. | app-shell, layout |
| w95-ap-48 | Use modeless secondary windows; avoid system modal windows except where data could be lost. | adopt | Modal dialogs only for risk of data loss or required decisions. | popover-dialog, messages |
| w95-ap-49 | Supply a proposed name when a new object is created. | adopt | | form, text-field |
| w95-ap-50 | Message boxes use the right message symbol and give a brief statement of the problem and remedies. | adapt | Messages use icon plus word plus colour and say what happened and what to do. | messages, inline-message, writing |
| w95-ap-51 | Organise properties into property sheets: pages for peer properties, list controls for hierarchy. | adapt | A tabbed panel for peer sections; a list or sidebar for hierarchy. | tabs, panel, form |
| w95-ap-52 | Buttons that apply to a page go inside it; buttons that apply to the window go outside the page. | adopt | | form, tabs, popover-dialog |
| w95-ap-53 | Follow SDI or MDI conventions for document windows. | leave | outside the desktop-only scope: multiple document interface windowing; tabs and panels replace it. | - |
| w95-ap-54 | Use system-supplied controls wherever possible. | adapt | Use the guide's `c-*` components. | principles |
| w95-ap-55 | Provide an object pop-up menu for the title bar icon and a pop-up menu for the window. | leave | outside the desktop-only scope: Windows title bar icon and window system menu. | - |
| w95-ap-56 | Avoid multi-level hierarchies (menus, secondary windows) for frequent operations. | adopt | | menu, interaction |
| w95-ap-57 | Use an ellipsis only for commands that need further input. | adopt | Matches Apple (reference/components/button.md: trailing ellipsis when the button opens another window). | menu, button, writing |
| w95-ap-58 | Use the triangular arrow image on controls that show more information (cascading menus, drop-downs, scroll arrows). | leave | Dawid's rule: no chevrons for expand and collapse: drop-down and menu-button indicators use the select/menu component's own marker; expand and collapse never use arrows or triangles. | - |
| w95-ap-59 | Provide pop-up menus for selections and identifiable objects, opened by button 2, shortcut keys and action handles; shown on button release. | adapt | Secondary click, the menu key and Shift+F10 open it; a visible "more" button replaces pen action handles. | menu, interaction |
| w95-ap-60 | Order pop-up menu commands by guideline; limit them to the selection and its immediate context. | adopt | | menu |
| w95-ap-61 | Make toolbars user configurable (display, position, content). | adapt | Toolbar content is fixed per tool; show or hide for a tool page only. | top-bar, tool-page |
| w95-ap-62 | Use the defined toolbar images for common actions. | adopt | Common actions use the sprite's icons consistently. | icons, top-bar |
| w95-ap-63 | Custom controls must match standard controls in look and operation. | adopt | | principles |
| w95-ap-64 | Registry, file extension and file type registration; INI and Autoexec files; Print and Print To entries; New command registration; property page registration for types. | leave | outside the desktop-only scope: registry entries and file associations. | - |
| w95-ap-65 | Provide icons at 32, 16 and 48 pixels for the application and every document type, in colour and monochrome. | leave | outside the desktop-only scope: bitmap icon sizes and colour depths. | - |
| w95-ap-66 | Support long filenames and UNC paths; display filenames correctly. | adapt | Show full names with truncation and a tooltip; paths use the platform's form. | data-table, writing |
| w95-ap-67 | Use the taskbar for notification and status. | leave | outside the desktop-only scope: Windows taskbar integration. | - |
| w95-ap-68 | Support scrap objects; follow installation guidelines; provide an uninstall program and network installation. | leave | outside the desktop-only scope: installation and shell plumbing. | - |
| w95-ap-69 | Support all OLE UI guidelines for embedded and linked objects. | leave | outside the desktop-only scope: OLE programming interfaces. | - |
| w95-ap-70 | Provide context-sensitive Help for elements, task Help topics, and follow guidelines for messages, status bar information, contextual Help, task Help, reference Help and wizards. | adapt | Inline help text and tooltips beside the element; task help as pages; wizards as step flows. | tooltip, messages, form |
| w95-ap-71 | Provide tooltips for all unlabelled controls such as in toolbars. | adopt | | tooltip, button |
| w95-ap-72 | Use colour only as an enhancing, secondary form of information, in a limited set. | adopt | Matches Apple accessibility.md and the status rule. | colour, accessibility |
| w95-ap-73 | Use system metrics for display elements; standard border styles; correct control state looks; upper-left light source. | adapt | Token metrics for every element; border, state and shadow tokens. | colour, spacing, elevation |
| w95-ap-74 | Follow guidelines for control and icon design, layout and font use, and capitalisation of control labels. | adapt | Sentence case for labels (reference/components/button.md: button-11). | writing, layout, typography |
| w95-ap-75 | Use audio only for secondary cues; support the system volume; provide visual output for ShowSounds. | adapt | No audio is required; any audio is secondary and has a visual equivalent. | accessibility, messages |
| w95-ap-76 | Label every control, icon, window and screen element, visible or not. | adopt | | accessibility |
| w95-ap-77 | Indicate keyboard focus. | adopt | A 2 px focus ring token. | accessibility |
| w95-ap-78 | Use standard functions for text display; make graphic components separately discernible. | adapt | Live text and separate named SVG elements. | accessibility, chart, images |
| w95-ap-79 | Avoid time-outs or make them configurable; do not trigger actions on navigation. | adopt | | accessibility, interaction |
| w95-ap-80 | Support scaling and magnification; honour High Contrast Mode. | adapt | Rem sizing, zoom support and `forced-colors`. | accessibility, typography |
| w95-ap-81 | Test with accessibility aids and with people with disabilities. | adopt | | accessibility |
| w95-ap-82 | Provide non-printed documentation and text-telephone support. | leave | outside the desktop-only scope: documentation formats and support-line services. | - |
| w95-ap-83 | Give space for text expansion; avoid jargon and cultural ideas; avoid punctuation keys in shortcuts; local formats; reading-order layout; adjust references to unsupported features. | adopt | | writing, layout |
| w95-ap-84 | Support system naming and identification and shared access to application and data files. | leave | outside the desktop-only scope: operating-system network naming and identification. | - |
| w95-ap-85 | Windows 3.1 differences: the new conventions of this guide over the earlier guide. | leave | outside the desktop-only scope: operating-system version history. | - |
| w95-ap-86 | Windows NT 3.51 differences: no Close button, 3.1 look, Program Manager, no taskbar, no MAPI or TAPI. | leave | outside the desktop-only scope: operating-system version differences. | - |
| w95-ap-87 | Provide a standard English word list with translations for localisation teams (257 terms, 25 languages). | adapt | Keep one glossary of the system's own interface terms with translations; the Windows terms are not carried over. | writing |
