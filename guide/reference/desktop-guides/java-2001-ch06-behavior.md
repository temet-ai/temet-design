---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Java Look and Feel Design Guidelines: Behavior"
document: java-2001
chapters:
  - Behavior
source: https://aresluna.org/ui-style-guides/Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html
pages: 5
read: in full
---

# Behavior (Java L&F 2001)

## What it covers
Chapter 6 describes the "feel" of the Java look and feel: mouse operations (including pointer shapes, mouse-over feedback, selection and contextual menus), drag and drop, keyboard operations (focus, navigation and activation, shortcuts, mnemonics), operational feedback for long operations, and a worked example of smooth interaction in a login dialog. "Mouse" means any pointing device.

## Principles
- Keep users informed about the application's state; feedback may respond to a user-controlled action (pointer shape) or to the application's own work (a long copy).
- Provide keyboard equivalents for all mouse operations, including multiple selection, and for all drag-and-drop operations.
- Good interface design frequently goes unnoticed because everything works as expected; thought, attention to detail and testing with real users remove obstacles.
- Whenever possible, design an interaction flow that prevents errors.

## Rules and values
### Mouse Operations
- Moving changes the pointer position. Clicking (press and release) selects or activates the object under the pointer; the object is usually highlighted on press and selected or activated on release (activate a command button, select a list item, set an insertion point in a text area).
- Double-clicking (two clicks in rapid succession without moving) selects larger units (a word in a text field) or selects and opens an object. Triple-clicking selects even larger units (an entire line in a text field).
- Pressing (holding a button) displays drop-down menus, including those marked by menu indicators on buttons.
- Dragging (press, move, release) selects a range of objects, chooses items from drop-down or contextual menus, or moves objects; for example dragging to select a range of text.
- Assume a two-button mouse. Use mouse button 1 (usually left) for selection, activation, dragging and displaying drop-down menus. Use mouse button 2 (usually right) to display contextual menus. Do not use the middle button; most targets lack it.
- Provide keyboard equivalents for all mouse operations, including multiple selections.
- Macintosh systems usually have a one-button mouse, other PCs and network computers two buttons, UNIX three. Macintosh users simulate button 2 with the Control key held while mousing.
- Figure 67: mouse buttons 1 and 2 on Macintosh, PC and UNIX devices and their default assignments.

### Pointer Feedback
- The pointer takes many shapes; in a text editor an I-beam ("text pointer" in Java 2) shows where the insertion point will be if the button is pressed. The insertion point is where typed text or a dragged or pasted selection appears. When the pointer leaves the editor pane it changes to suit the new component.
- Pointer types map to native platform pointers and so look different per platform; when none exists the JFC supplies one. A custom pointer image can be defined (Toolkit.createCustomCursor).
- Table 6: pointer types for the Java 2 platform.

| Pointer | Usage in Java look and feel applications |
|---|---|
| Default | Pointing or selecting |
| Crosshair | Interacting with graphic objects |
| Hand | Panning objects by direct manipulation |
| Move | Moving objects |
| Text | Selecting or inserting text |
| Wait | Indicating that an operation is in progress and the user cannot do other tasks |
| N Resize | Adjusting the upper (northern) border of an object |
| S Resize | Adjusting the lower (southern) border of an object |
| E Resize | Adjusting the right (eastern) border of an object |
| W Resize | Adjusting the left (western) border of an object |
| NW Resize | Adjusting the upper-left (northwest) corner of an object |
| NE Resize | Adjusting the upper-right (northeast) corner of an object |
| SE Resize | Adjusting the lower-right (southeast) corner of an object |
| SW Resize | Adjusting the lower-left (southwest) corner of an object |

### Mouse-over Feedback
- Mouse-over feedback is a visual effect when the pointer moves over an area of a window without pressing a button. In the Java look and feel it shows borders on toolbar buttons when the pointer is over them; a slightly different effect shows tool tips.

### Clicking and Selecting Objects
- Users select an object by clicking it; clicking an unselected object also deselects any previous selection.
- Text selection rules: a single click deselects any selection and sets the insertion point; a double click on a word selects the word; a triple click in a line selects the line; a Shift-click extends a selection by the same unit as the previous selection (character, word, line); dragging with button 1 through a range selects the range (each also deselects any existing selection).
- Selectable lists and tables: a click deselects any selection and selects the object; a Shift-click extends the selection from the most recently selected object to the current one; a Control-click toggles that object's selection without affecting others (disjoint selections are possible).

### Displaying Contextual Menus
- Contextual (pop-up) menus make functions accessible by associating them with objects. Two ways to open: pull down (press and hold button 2 over an object, drag to the item, release to choose) or post (click button 2 over an object, leave the menu open, click an item; dismissed when an item is chosen or the area outside is clicked).
- Figure 68: contextual menu for a text selection.
- Because users often cannot tell whether a contextual menu exists or what is in it, make sure its items also appear in the menu bar or toolbar of the primary windows.
- Windows and UNIX users open a contextual menu by clicking or pressing button 2; Macintosh users hold Control while clicking.

### Drag-and-Drop Operations
- Drag and drop moves, copies or links selected objects by dragging them from one place and dropping over another: files between folders, text between documents. Java 2 supports it within an application, between two Java applications, or between a Java and a native application (text dragged to a Word document).
- Provide keyboard equivalents for all drag-and-drop operations (Cut, Copy, Paste).

### Typical Drag and Drop
- Press button 1 over a source object, move while holding, release over a suitable destination. A successful drop triggers an action that depends on source and destination. If the source is part of a range selection the whole selection is dragged. To cancel after starting, drop over an invalid destination or press Escape.

### Pointer and Destination Feedback
- Give visual feedback on both pointer and destination during any drag.
- Change the pointer shape when the drag starts; use different pointers to distinguish operations (copying or moving).
- Give destination feedback by one or both of: changing the pointer to reflect whether it is over a possible drop target; highlighting drop targets when the pointer is over them to show they can accept the selection or source.
- Objects are typed by MIME type; a target may query the drag source for available data types (plain text, styled text, HTML) and compare with the types it accepts; on a match, highlight it as the pointer passes.

### Keyboard Operations
- The look assumes a PC-style keyboard: standard ASCII keys, modifier keys Shift, Control and Alt (Option on Macintosh), function keys F1 to F12, four arrow keys, Delete, Backspace, Home, End, Page Up, Page Down. Enter and Return are equivalent.
- A modifier key does not produce a character but changes the meaning of others (Shift, Control, Alt).
- Keyboard operations include shortcuts, mnemonics and other navigation, selection and activation by keyboard (see Appendix A).
- A mnemonic is an underlined letter in a menu title, menu item or component text that reminds users to press Alt plus that key. A keyboard shortcut (accelerator) is a keystroke combination (such as Control-A) that activates a menu item even if its menu is not displayed.

### Keyboard Focus
- Keyboard focus ("input focus") designates the active window or component where the next keystrokes take effect. It moves when users click a component or move with keyboard equivalents. Many toolbar buttons are exceptions: a left-alignment button should not take focus from the text area where work happens.
- When a window first opens, assign initial keyboard focus to the component normally used first, often the upper-left component. Without focus in the active window, keyboard navigation and control cannot work; this matters most for keyboard-only users (visual or mobility impairments, power users).
- Focus is shown by: a rectangular border (blue in the default theme) on command buttons, checkboxes, radio buttons, toggle buttons, list boxes, combo boxes, tabbed panes, editable cells and tree components (Figure 69); a blinking bar at the insertion point in editable text components (Figure 70); a coloured background (blue in the default theme) on menu titles and items (Figure 71); a darkened zoom button on split panes and a darkened slider indicator on sliders (Figure 72, "drag texture").

### Keyboard Navigation and Activation
- Navigation moves focus between components and does not by itself change selection or activate; activation causes an action by keyboard.
- Tab moves focus through the major components; Shift-Tab reverses. Control-Tab and Control-Shift-Tab work the same and are needed when focus is in an element that accepts tabs (a text area). Arrow keys move within groups (Tab enters a list box, arrows move among its items); Tab moves among checkboxes.
- Spacebar activates the focused element (toggles a checkbox). In a list, Shift-spacebar extends the selection and Control-spacebar toggles the current item without affecting others; up and down arrows change the selection.
- Some components need no explicit focus: Enter or Return activates the default button in a dialog; scrollbars respond to Page Up and Page Down when focus is anywhere in the scroll pane.
- Keyboard navigation helps accessibility, power users and users of voice input or touch screens.
- Make sure all application functions are accessible from the keyboard by unplugging the mouse and testing.
- Some Appendix A operations are incomplete or unimplemented; the listed key sequences should be reserved for future versions.
- Table 7: common navigation and activation keys.

| Key | Action |
|---|---|
| Tab (Shift reverses direction) | Navigates to the next focusable component |
| Control-Tab (Shift reverses direction) | Navigates to the next focusable component (works even if the previously focused component accepts tabs) |
| Left arrow | Moves focus left one character or component |
| Right arrow | Moves focus right one character or component |
| Up arrow | Moves focus up one line or component |
| Down arrow | Moves focus down one line or component |
| Page Up | Moves up one pane of information |
| Page Down | Moves down one pane of information |
| Home | Moves to the beginning of the data; in a table, to the beginning of a row |
| End | Moves to the end of the data; in a table, to the last cell in a row |
| Enter or Return | Activates the default command button |
| Escape | Dismisses a menu or dialog without changes; cancels a drag-and-drop in progress |
| Spacebar | Activates the component that has keyboard focus |

- Note: the keys above generally separate navigation and activation; shortcuts and mnemonics do both in one action.

### Keyboard Shortcuts
- Shortcuts activate a menu item even when its menu is not displayed. They are usually a modifier plus a character (Control-Z), plus a few special keys such as F1 and Delete. Unlike mnemonics they do not post menus, they act directly. They are always available, so they cannot be reused as mnemonics can.
- Figure 73: Edit menu with shortcuts and mnemonics.
- Users hold Control (optionally with another modifier such as Shift) and press the character shown after the item, or in some cases a single key (Delete). Typing a shortcut equals choosing the item (Control-Z or Undo).
- Specify shortcuts for frequently used menu items as an alternative to the mouse. A shortcut for every command is not required.
- Display shortcuts using the standard key-name abbreviations (Ctrl for Control) separated by hyphens.
- Use the common shortcuts across platforms. If your application does not use a common command you may use its shortcut for another; if a later version is likely to contain it, reserve the shortcut.
- Do not use the Meta key (Command on Macintosh) for a shortcut, except as an alternate for Control; it is not available on some targets.
- Table 8: common keyboard shortcuts by menu.

| Sequence | Equivalent |
|---|---|
| Ctrl-N | New (File menu) |
| Ctrl-O | Open (File menu) |
| Ctrl-W | Close (File menu) |
| Ctrl-S | Save (File menu) |
| Ctrl-P | Print (File menu) |
| Ctrl-Z | Undo (Edit menu) |
| Ctrl-Y | Redo (Edit menu) |
| Ctrl-X | Cut (Edit menu) |
| Ctrl-C | Copy (Edit menu) |
| Ctrl-V | Paste (Edit menu) |
| Delete | Delete (Edit menu) |
| Ctrl-F | Find (Edit menu) |
| Ctrl-G | Find Again (Edit menu) |
| Ctrl-A | Select All (Edit menu) |
| Ctrl-H | Replace (Edit menu) |
| Ctrl-B | Bold (Format menu) |
| Ctrl-I | Italic (Format menu) |
| Ctrl-U | Underline (Format menu) |
| Ctrl-L | Align Left (Format menu) |
| Ctrl-E | Align Center (Format menu) |
| Ctrl-R | Align Right (Format menu) |
| F1 | Help |
| Shift-F1 | Contextual help |
| F5 | Refresh |

- Make new shortcuts compatible with the existing shortcuts on all target platforms.
- Place shortcuts in resource bundles for localisation.

### Mnemonics
- A mnemonic is an underlined alphanumeric character in a menu title, menu item or other component; pressing Alt with that key activates the command. Figure 74: File menu with mnemonics and shortcuts.
- When focus is not in a text element the Alt modifier is not always needed: in menus the user holds Alt and presses F to post the File menu, releases Alt, and presses X for Exit.
- Mnemonics can be reused between contexts. After a menu is displayed by keyboard the next key can only activate a command in that menu: Alt-F then A is Save As; Alt-E then A is Select All.
- Provide mnemonics for components within dialogs; there users must press a modifier (Alt then H for the Help button once focus is in the dialog).
- Provide a mnemonic for all menu titles, menu items and dialog components.
- Do not give mnemonics to the default button or the Cancel button in a dialog; use Enter or Return for default and Escape for Cancel.
- Choose mnemonics that avoid conflicts within a context (not P for both Print and Page Setup). Mnemonics on menu titles must not be reused in any context where those menus are active.
- Assign in this order: (1) the common mnemonic from Table 9; (2) the first letter of the item (J for Justify); (3) a prominent consonant if the first letter conflicts (Z for Size if S is taken by Style); (4) a prominent vowel if both conflict.
- Put mnemonics in resource bundles.
- Table 9: common mnemonics by menu.

| Menu title | Menu items |
|---|---|
| File | New, Open, Close, Save, Save As, Page Setup, Print, Exit |
| Edit | Undo, Redo, Cut, Copy, Paste, Delete, Find, Find Again, Select All |
| Format | Font, Style, Size, Bold, Italic, Underline, Align Left, Align Center, Align Right |
| View | Large Icons, Small Icons, List, Details, Sort By, Filter, Zoom In, Zoom Out, Refresh |
| Help | Contents, Tutorial, Index, Search, About Application |

- Let users Tab to components without their own text or labels, for example a text field that depends on a checkbox or radio button (Figure 75).
- Mnemonics vary by locale: use letters that occur in the localised strings; for nonalphabetic languages put the English mnemonic at the trailing edge of the string (see Figure 18).
- Implementation: setMnemonic for buttons, checkboxes, radio buttons, toggle buttons, menu titles and menu items; for text fields, list boxes and combo boxes put the mnemonic on the associated label with setDisplayedMnemonic and the labelFor property. The Java language underlines the first instance of the letter in the string, even if the designer chose a later one (Save As shows the first "a" underlined).

### Operational Feedback
- Three kinds of visual feedback for long operations: pointer feedback (the pointer shape changes); progress animation (a progress bar showing percentage complete); status animation (shows an operation is ongoing). Animation especially helps say the system is busy; progress shows state, status animation shows that the application or part of it is unavailable until the operation is done.
- When a long operation runs and users can work elsewhere, show the state of the process.
- When users must wait until it completes, change the pointer shape (a wait pointer after a file is chosen and before it opens).
- Use a wait pointer whenever users are or could be blocked for more than 2 seconds.
- Use a progress bar whenever users are blocked for more than 6 seconds.
- Use a progress bar when users want to know when or whether the operation completes and the absolute or approximate proportion can be determined.
- Use a status animation when an activity will take 6 seconds or more and you can communicate only whether the process is live.

### Progress Animation
- A progress bar (or percentage indicator) can describe any job in progress. The bar is a rectangle that fills as the operation advances (Figure 76). It may be horizontal (fills left to right) or vertical (bottom to top). A text message inside the bar updates as it fills; by default it shows the percentage (25%).
- If the estimated length or number of operations is known (copying files) use the progress bar.
- When the function can be accurately estimated, show time remaining as part of the bar ("Two hours and 18 minutes remaining"). Base estimates on typical throughput and adjust for system load or network delay; the estimate may rise.
- For objects of known size, or only a known count, equate bar length to the total units of work.
- Update the bar at least every 4 seconds. If you overestimate progress the bar can stay at 99 percent until done; if you underestimate, fill the rest on completion. The percentage done must never decrease.
- Use the most accurate form available (time remaining, proportion remaining, objects remaining).
- Users cannot interact with a progress bar; for setting a value in a range use a slider (JSlider).
- Figure 77: animation in a progress dialog.

### Status Animation
- With no numeric basis for progress, use a status animation to reassure users that an invisible activity is still in progress and the system has not crashed. It is a sequence of images that loops endlessly until the operation finishes or the user stops it.
- For each status animation include a still image and an animation. The still image marks a stopped process or inactive system and must differ from the animation sequence so users can tell an active (possibly stalled) activity from a quiescent system.
- Consider target users and environment: an animation to be seen across a room may be bolder with sound, but would annoy a user at the workstation. When feasible let users configure it.
- Provide two files: the animation sequence for the active status and the still image for the inactive status.
- Screen readers do not recognise images: use accessibleDescription to describe what the animation represents and change it when the status changes, firing a propertyChange event so the user is notified.

### Design for Smooth Interaction
- Designers also lay out components so users understand tasks and flow naturally. Poorly designed applications put GUI obstacles in the user's way. The section works through a simple login dialog (see Login Dialog Boxes and Password Fields).

### Initial Focus
- Figure 78: login dialog (MetalManage) in its initial state: Login Name and Password empty, focus in Login Name (the first place users type), the Log In button unavailable because both fields are empty.
- Whenever possible design a flow that prevents errors: make Log In unavailable until the fields are filled, because pressing it earlier would be an error.

### Navigation
- Standard tab traversal: focus starts in Login Name, goes to Password, then the command button row, then loops back to the first field. Log In drops out of the traversal while unavailable. Figure 79: tab traversal in a login dialog.
- Users can navigate with the mouse, Tab or Ctrl-Tab forward, Shift-Tab or Ctrl-Shift-Tab backward, and mnemonics. Login interaction becomes habitual.
- Make sure keyboard navigation works smoothly in all dialogs; many users want to log in with the keyboard only. The typical sequence: type name, Tab, type password, Enter to activate Log In (works if Log In is the default button).
- A default Log In button is a possible annoyance because some users press Enter to advance to the next field. In a quick usability study about 25 percent pressed Enter after the login name. So: Enter in the Login Name field advances focus to the Password field (non-standard for Enter, but smooth for that minority and no interference with Tab users).
- Had Log In been the default, Enter after the name would trigger an error; so Log In is unavailable until both fields contain text.

### Password Field
- As soon as both fields contain text, Log In becomes available and the default button, so Enter activates it (Figure 80).
- If null passwords are allowed, make Log In available as soon as a character is typed in Login Name, so users may log in without a password; but do not make it the default until focus moves to the Password field, so Enter used to move to the Password field cannot activate Log In by mistake. Then the user types a password if any and presses Enter (Figure 81).

### Status and Error Messages
- The login dialog has more than the recommended 17 pixels between the Password field and the command button row; the extra space shows status messages such as progress (Figure 82).
- A status message appears as a label while the login is verified; dots are added at about 1 dot per second to show the system is working.
- Use the same space for short error messages (a failed login). A brief message there avoids a separate error alert the user must dismiss (Figure 83).
- On a failed login the text in the Login Name field is selected automatically so users can type a new name or press Tab or Enter to go to the Password field (which then shows its contents selected).
- The status area is easy to see, especially with an accompanying graphic; also play a sound when the error appears, which helps distracted and visually impaired users. Offer an option to turn the sound off.

### Text Selection and Filled Text Fields
- When keyboard focus enters a text field (unless because of a user click in it), select any existing text and place the insertion point at the end. Users can type to replace the text or press Tab to move on, leaving the text intact.
- With text selected, pressing the left or right arrow deselects it and moves the insertion point (if possible), so users can correct text by keyboard only.
- If users click in a field, place the insertion point as close to the click as possible, without selecting text (see Editable Text Fields).
- Figure 84: entering a filled text field.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| jlf-06-01 | Assume a two-button pointer: button 1 selects, activates, drags and opens menus; button 2 opens contextual menus; never rely on a middle button. | adapt | Primary click selects and activates; secondary click or the Menu key opens a contextual menu; no middle-click behaviour. | interaction, menu |
| jlf-06-02 | Provide a keyboard equivalent for every mouse operation, including multiple selection. | adopt | | interaction, accessibility |
| jlf-06-03 | Click selects or activates; the object highlights on press and acts on release. | adopt | Pressed state on mouse down; action on mouse up. | interaction, button |
| jlf-06-04 | Double-click selects a word or opens an object; triple-click selects a line. | adopt | | interaction, text-field |
| jlf-06-05 | Press and hold shows drop-down menus (including menu-indicator buttons); drag selects ranges, chooses menu items and moves objects. | adapt | A click opens a menu and a second click chooses an item; press-and-drag menu choosing is allowed but never the only way. | menu, interaction |
| jlf-06-06 | Pointer shapes: default, crosshair, hand, move, text, wait and eight resize pointers, mapped to native pointers. | adapt | Use the CSS cursor values: default, crosshair, grab, move, text, wait and the eight resize cursors, with the same meanings. | interaction |
| jlf-06-07 | The pointer changes with the component under it (I-beam in text, arrow elsewhere). | adopt | | interaction, text-field |
| jlf-06-08 | Mouse-over feedback shows borders on toolbar buttons and tool tips. | adapt | A hover fill on toolbar buttons and a tooltip delay token; hover is never the only way to reveal an action. | button, tooltip, interaction |
| jlf-06-09 | Text selection: single click sets the insertion point, double click selects a word, triple click a line, Shift-click extends by the same unit, drag selects a range. | adopt | | text-field |
| jlf-06-10 | List and table selection: click selects one, Shift-click extends from the last selected, Control-click toggles one for disjoint selections. | adapt | Ctrl-click on Windows and Linux, Command-click on macOS. | data-table, interaction |
| jlf-06-11 | Contextual menus open by press-and-drag or by click-and-post, and dismiss on item choice or outside click. | adapt | Open on secondary click; dismiss on item choice, outside click or Escape. | menu |
| jlf-06-12 | Every contextual menu item must also be reachable from the menu bar or toolbar. | adopt | Matches reference/apple-desktop/2014-menus.md: be wary of commands found only in contextual menus. | menu |
| jlf-06-13 | Drag and drop moves, copies or links objects within an app, between apps and with native apps; supply keyboard equivalents (Cut, Copy, Paste). | adopt | See reference/apple-foundations/drag-and-drop.md. | interaction |
| jlf-06-14 | A drag starts on press of button 1 over the source; the whole range selection is dragged; drop on a valid target. | adopt | | interaction |
| jlf-06-15 | Cancel a drag by dropping on an invalid destination or pressing Escape. | adopt | | interaction |
| jlf-06-16 | Change the pointer when a drag starts and use different pointers for copy and move. | adopt | `cursor: copy` and `cursor: move`. | interaction |
| jlf-06-17 | Destination feedback: change the pointer over a possible target or highlight the target. | adopt | Valid targets highlight with a fill and an outline token, not colour alone. | interaction, colour |
| jlf-06-18 | Highlight drop targets only where the source's data types match what the target accepts. | adopt | | interaction |
| jlf-06-19 | Assume a PC keyboard with Shift, Control, Alt, F1 to F12, arrows, Delete, Backspace, Home, End, Page Up and Page Down; Enter and Return are equivalent. | adapt | Control on Windows and Linux, Command on macOS; Enter and Return are the same. | interaction |
| jlf-06-20 | Assign initial keyboard focus to the component normally used first, often upper-left; without it keyboard navigation cannot start. | adopt | | interaction, accessibility, popover-dialog |
| jlf-06-21 | Toolbar buttons that act on a text area should not take focus from it. | adopt | | top-bar, interaction |
| jlf-06-22 | Show focus with a blue rectangular border on buttons, checkboxes, radios, toggles, lists, combos, tabs, cells and trees. | adapt | A 2 px focus ring token on every focusable element, in a colour that also meets contrast on its surface. | interaction, accessibility |
| jlf-06-23 | Editable text shows focus with a blinking insertion bar. | adopt | Plus the field's focus ring. | text-field |
| jlf-06-24 | Menus show focus with a coloured background on the title or item (blue). | adapt | A filled row token with a visible label colour change, not colour alone. | menu |
| jlf-06-25 | Split panes and sliders show focus by darkening the zoom buttons and the slider indicator. | adapt | The handle gets the same 2 px focus ring. | interaction, panel |
| jlf-06-26 | Tab and Shift-Tab move through major components; Control-Tab and Control-Shift-Tab leave a tab-accepting element; arrows move within a group. | adapt | Tab order follows reading order; arrow keys inside a group (radio, tabs, menu, list); Ctrl-Tab only inside editors that capture Tab. | interaction, accessibility |
| jlf-06-27 | Spacebar activates the focused element; Shift-space extends and Control-space toggles selection in lists. | adopt | | interaction, checkbox-radio, data-table |
| jlf-06-28 | Enter or Return activates the default button; scrollbars respond to Page Up and Page Down with focus anywhere in the scroll pane. | adopt | | button, interaction |
| jlf-06-29 | Test that every function works from the keyboard by unplugging the mouse. | adopt | | accessibility |
| jlf-06-30 | Navigation keys: arrows move focus one character, line or component; Page Up and Page Down move a pane; Home and End go to the start and end of the data (row start and last cell in a table); Escape dismisses a menu or dialog and cancels a drag. | adopt | | interaction, data-table, popover-dialog |
| jlf-06-31 | Offer shortcuts for frequent menu items only; not every command needs one. | adopt | Apple: shortcuts for frequent commands, not every one (reference/apple-desktop/2014-drag-keyboard-pointers.md). | menu |
| jlf-06-32 | Show shortcuts with standard key abbreviations (Ctrl) separated by hyphens. | adapt | Show symbols or names per platform (Ctrl-C on Windows and Linux, Command symbol plus C on macOS). | menu |
| jlf-06-33 | Use the common cross-platform shortcuts; reserve unused common ones for later versions. | adopt | | menu |
| jlf-06-34 | Do not use the Meta or Command key for a shortcut, except as an alternate for Control. | leave | Apple says otherwise: reference/apple-desktop/2014-drag-keyboard-pointers.md: macOS shortcuts use Command. | - |
| jlf-06-35 | Common shortcuts: Ctrl-N New, Ctrl-O Open, Ctrl-W Close, Ctrl-S Save, Ctrl-P Print, Ctrl-Z Undo, Ctrl-X Cut, Ctrl-C Copy, Ctrl-V Paste, Delete, Ctrl-F Find, Ctrl-A Select All, Ctrl-B Bold, Ctrl-I Italic, Ctrl-U Underline, F1 Help. | adapt | Same letters with Command on macOS (reference/apple-desktop/2014-drag-keyboard-pointers.md). | menu |
| jlf-06-36 | Ctrl-Y Redo. | leave | Apple says otherwise: reference/apple-desktop/2014-drag-keyboard-pointers.md: Redo is Shift-Command-Z. | - |
| jlf-06-37 | Ctrl-G Find Again, Ctrl-H Replace, Ctrl-L, Ctrl-E, Ctrl-R align left, centre, right, Shift-F1 contextual help, F5 Refresh. | adapt | Find Again is Command-G (Apple); the other keys follow platform convention per OS, with F5 Refresh on Windows and Linux. | menu |
| jlf-06-38 | Check new shortcuts against the existing ones on all target platforms; keep shortcuts in resource bundles. | adopt | | menu |
| jlf-06-39 | Mnemonics: Alt plus an underlined letter; provide one for every menu title, menu item and dialog component; reusable across contexts. | adapt | Shortcuts and the focus ring carry keyboard access; an underlined access letter only where the platform provides it. | menu, interaction, accessibility |
| jlf-06-40 | In menus Alt is not needed after the menu is open (Alt-F then X for Exit). | adapt | Once a menu is open, a single letter or arrow keys plus Enter choose an item. | menu |
| jlf-06-41 | Do not give mnemonics to the default and Cancel buttons; use Enter and Escape. | adopt | | button, popover-dialog |
| jlf-06-42 | Avoid mnemonic conflicts within a context. | adopt | | menu |
| jlf-06-43 | Mnemonic order: common mnemonic, first letter, prominent consonant, prominent vowel. | adapt | Access letters, where used, are chosen in that order. | menu |
| jlf-06-44 | Common mnemonic menu titles and items (File, Edit, Format, View, Help and their standard items). | adopt | The standard item names and order are in the menu page. | menu |
| jlf-06-45 | Let users Tab to controls that have no text of their own (a field that depends on a checkbox). | adopt | | interaction, form |
| jlf-06-46 | Choose mnemonic letters from the localised strings; for nonalphabetic languages place the English letter at the trailing edge. | adopt | | writing, interaction |
| jlf-06-47 | Put mnemonics on the label for controls without text (text fields, lists, combo boxes). | adopt | | form, text-field |
| jlf-06-48 | Keep users informed of application state, both for user-controlled actions and for the application's own long work. | adopt | | interaction, progress |
| jlf-06-49 | Long operation where users can keep working: show the state of the process. | adopt | | progress |
| jlf-06-50 | Wait pointer when users are or could be blocked for more than 2 seconds. | adapt | `cursor: wait` or a busy indicator from 2 s of blocked input. | progress, interaction |
| jlf-06-51 | Progress bar when users are blocked for more than 6 seconds, and whenever proportion can be determined. | adapt | A determinate progress component after 6 s of blocked input; Apple gives no number (reference/apple-foundations/loading.md). | progress |
| jlf-06-52 | Status animation when an activity takes 6 seconds or more and only live or not live can be shown. | adapt | An indeterminate progress component with a text label; loops until done. | progress |
| jlf-06-53 | A progress bar fills left to right or bottom to top, with a text message inside, by default the percentage. | adapt | A horizontal bar with the percentage as text beside it. | progress |
| jlf-06-54 | Show time remaining in the bar when it can be estimated accurately ("Two hours and 18 minutes remaining"); the estimate may rise. | adopt | | progress |
| jlf-06-55 | When object size or count is known, bar length equals total units of work. | adopt | | progress |
| jlf-06-56 | Update the progress bar at least every 4 seconds; hold at 99 percent if overestimated; the percentage never decreases. | adopt | | progress |
| jlf-06-57 | Use the most accurate form of progress available (time, proportion, objects remaining). | adopt | | progress |
| jlf-06-58 | A progress bar is not interactive; use a slider to set a value in a range. | adopt | | progress |
| jlf-06-59 | Status animation loops until the operation finishes or the user stops it; pair it with a different still image for the idle state. | adopt | | progress |
| jlf-06-60 | Let users configure status animation and its sound; consider viewing distance. | adapt | A reduced-motion setting turns loops into a static indicator plus text. | progress, motion, accessibility |
| jlf-06-61 | Describe the animation to screen readers and change the description when its status changes, firing an event. | adapt | A live region (`aria-live`) announces start and finish of the operation. | progress, accessibility |
| jlf-06-62 | Smooth interaction: lay out components so users grasp the task and flow naturally; test with real users. | adopt | | principles, interaction |
| jlf-06-63 | Put initial focus in the first field that users type in; leave the main button unavailable until required fields are filled, to prevent errors. | adapt | Prefer inline validation messages and a button that explains why it is off; Apple also validates as the user types (reference/apple-foundations/entering-data.md). | form, button, inline-message |
| jlf-06-64 | Tab order in a dialog runs fields, then the button row, then loops; an unavailable button drops out of the order. | adapt | A disabled button stays focusable via `aria-disabled` so keyboard users learn why it is off. | interaction, accessibility, popover-dialog |
| jlf-06-65 | Enter in a login name field moves focus to the password field (about 25 percent of users pressed Enter after the name). | adopt | Applies to the login form only. | form, text-field |
| jlf-06-66 | The Log In button becomes available and default once both fields have text. | adopt | | form, button |
| jlf-06-67 | If null passwords are allowed, enable Log In after the first name character but make it default only once focus is in the password field. | adopt | | form, button |
| jlf-06-68 | Show a status message as a label in the extra space above the button row while verifying, with a dot added about each second. | adapt | An inline status line with a spinner and a word, not dots alone. | inline-message, progress |
| jlf-06-69 | Show short error messages in that status area instead of a separate alert, with a graphic. | adopt | Icon plus word plus colour, in an inline message. | inline-message, messages |
| jlf-06-70 | After a failed login select the text in the login name field so users can retype or Tab to the next field. | adopt | | form, text-field |
| jlf-06-71 | Also play a sound on the error, and let users turn it off. | adapt | Sound is optional and off by default; the message is also announced to screen readers. | messages, accessibility |
| jlf-06-72 | On keyboard entry to a field with text, select the text and put the insertion point at the end; arrows deselect; a click places the caret at the click point without selecting. | adopt | | text-field |
