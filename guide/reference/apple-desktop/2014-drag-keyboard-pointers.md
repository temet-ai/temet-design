---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "OS X Human Interface Guidelines (2014): Drag and Drop, Keyboard Shortcuts and Pointers"
document: OS X Human Interface Guidelines (2014)
source: https://aresluna.org/ui-style-guides/Apple%20Mac/OS%20X%20Human%20Interface%20Guidelines%20%282014%29.pdf
pdf_pages: "289-310"
printed_pages: "289-310"
chapters: [Drag and Drop, Keyboard Shortcuts, Pointers]
read: in full
guide_pages: [interaction, accessibility, data-table, shape, motion, text-styles, progress, form, popover-dialog, menu, writing, text-field, app-shell, link, divider]
---

# OS X Human Interface Guidelines (2014): Drag and Drop, Keyboard Shortcuts and Pointers

## Chapter structure

The last three chapters of Part VI. "Drag and Drop" (PDF 289-296) names three kinds of feedback (drag, destination,
drop) and gives bold imperative rules, with screenshots of a multi-item drag badge, an image expanding in TextEdit, a
horizontal insertion line in Xcode and a background selection. "Keyboard Shortcuts" (PDF 297-307) has Table 68-1 (keys
reserved for international systems), rules under "Providing Keyboard Shortcuts", Table 68-2 (Shift as a complement)
and, under "Reserved and Recommended Keyboard Shortcuts", Table 68-3, grouped by primary key, with menu symbols for the
modifiers and an Apple symbol beside shortcuts OS X reserves. "Pointers" (PDF 308-310) has Table 69-1, a picture of
each standard pointer with its meaning, and two rules for custom pointers.

Extraction note: the text layer drops the modifier glyphs (Control, Option, Shift, Command) and the Apple symbol that
marks a reserved shortcut. The key columns of Table 68-3 were read from page images (PDF 300-307), with the Apple marks
as the pages show them. Tables 68-1 and 68-2 spell their keys out in words, and Drag and Drop names its keys in words,
so those came from the text. The pointer pictures in Table 69-1 were read from the page images (PDF 308-309) and are
described in words beside each pointer.

## Rules

### Drag and Drop

- Users expect to drag any selectable item (text, file, image, icon) to a new place. Beyond handling data without loss,
  support means feedback: whether a drag is possible (drag feedback), what the result will be (destination feedback),
  and whether it worked (drop feedback).
- As much as possible, provide alternative methods for drag-and-drop tasks; drag is hard or impossible for some users,
  especially with assistive technologies. Only where drag is intrinsic (icons in the Finder) is there no alternative.
- Determine whether a drop moves or copies. Same container (window, volume): move (cut and paste). Different
  containers: copy. Consider the data structure: two windows showing the same document are one container, so a drag
  between them moves.
- Option while dragging within one container forces a copy; between containers Option has no effect (it is already a
  copy). Dragging to the Trash is a move; users undo by dragging the item back.
- Check for the Option key at drop time, so users decide late; Option pressed during the drag doesn't latch.
- Support single-gesture selection and dragging (implicit selection), when appropriate. Not possible for multiple
  selections made by dragging or Command-clicking.
- Allow users to drag a selection from an inactive window: keep the selection when the window becomes inactive (a
  background selection, drawn differently). Required for range selections (text, a group of icons); not needed for
  discrete items, which implicit selection covers. When the window becomes key the background selection takes the
  normal look.
- Provide drag feedback as soon as users drag an item at least three points: a translucent image of the item. Once the
  drag starts, the item stays draggable and the image stays visible until the drop.
- For several items, show a drag image made of each item's image, badged with the number of items.
- If it helps, change the drag image to the dropped form when it enters a destination (a picture expanding in TextEdit);
  avoid constant, radical changes.
- Use the appropriate pointer to show the result of a drop: copy (adding to a toolbar), alias, poof, not allowed.
- Update the multi-item badge to the number the destination will accept.
- Highlight the destination region as soon as the pointer enters it; stop when it leaves. With several regions in a
  window, highlight one at a time.
- Don't highlight the region if the drag happens entirely within it (moving an icon within its folder). Do highlight it
  if the item leaves the region and comes back.
- In text, use a vertical insertion indicator for where the item will go; it is separate from the pointer, which shows
  validity and copy.
- In a list, use a horizontal insertion indicator.
- In a table, consider highlighting the specific cells where the item will land.
- Highlight dropped text at its destination. Styled destinations keep the text's font, typeface and size; plain
  destinations apply the insertion point's attributes.
- Provide additional feedback if the drop starts a process (printing): show it began and keep users informed.
- Make sure users know a drop was refused: the item zooms back from the pointer to its source (zoomback); also when a
  drop on a valid destination fails.
- At the destination, accept the part of the item that makes sense (a contact dropped on Mail's To field gives only the
  email address).
- Display the right post-drag selection: after a drop within one window, the dropped item stays selected at its new
  place. From an active to an inactive window, the item becomes a background selection at the destination and the
  active window keeps its selection. When dropping into a window with an existing selection, deselect everything in the
  destination first rather than replacing the selection, to avoid data loss.
- Automatically scroll a destination window when appropriate: define an auto-scroll region if items can leave windows;
  auto-scroll only a window that is both source and frontmost; never auto-scroll inactive windows.
- Display a confirmation dialog when a drop can't be undone (a write-only drop box on a shared volume).
- Create a clipping or other item for content dragged out to the Finder, desktop or Trash; clippings are unrelated to
  the Clipboard.

### Keyboard Shortcuts

Table 68-1, key combinations reserved for international systems:

| Key combination | Action |
|---|---|
| Command-Space bar | Rotate through enabled script systems |
| Option-Command-Space bar | Rotate through keyboard layouts and input methods within a script |
| modifier key-Command-Space bar | Apple reserved |
| Command-Right Arrow | Change keyboard layout to current layout of Roman script |
| Command-Left Arrow | Change keyboard layout to current layout of system script |

#### Providing Keyboard Shortcuts

- Shortcuts help sophisticated users, but don't create one for every command. If there is no unique, easy shortcut,
  don't use one; multiple modifiers are hard to press.
- Always respect the system-reserved shortcuts.
- Avoid adding a modifier to an existing shortcut for an unrelated command (Shift-Command-Z is Redo, not Calculate or
  Check Mail).
- Use Command as the main modifier. Add Shift for a command that complements a more common one.
- If you must add a modifier to Command, use it only with the letters a to z; some keyboards need modifiers to type
  other characters (Option-5 types "{" on a French keyboard).
- Use the Option key sparingly: for a third, less common command related to a Command and Shift-Command pair, or for a
  power-user convenience (Option-Command-W Close All Windows, Option-Command-M Minimize All Windows).
- As much as possible, avoid the Control key; universal access features and Emacs-style text bindings use it.
- List multiple modifiers in this order: Control, Option, Shift, Command.
- Name a two-character key by its lower character unless Shift is part of the shortcut: Command-/ for Hide Status Bar,
  but Shift-Command-? (not Shift-Command-/) for Help.

Table 68-2, Shift used to complement other commands:

| Complementary command shortcut | Complementary command | Complemented command shortcut |
|---|---|---|
| Shift-Command-A | Deselect All | Command-A (Select All) |
| Shift-Command-G | Find Previous | Command-G (Find Again) |
| Shift-Command-P | Page Setup | Command-P (Print) |
| Shift-Command-S | Save As | Command-S (Save) |
| Shift-Command-V | Paste as (Paste as Quotation, for example) | Command-V (Paste) |
| Shift-Command-Z | Redo (when Undo and Redo are separate commands rather than toggled using Command-Z) | Command-Z (Undo) |

#### Reserved and Recommended Keyboard Shortcuts

- Shortcuts reserved by OS X (marked with the Apple symbol, including accessibility shortcuts): users rely on them in
  every app. Don't override them.
- Recommended shortcuts for common tasks: users expect the same meaning in every app. Provide them if the app does the
  task. If it doesn't, think very carefully before reassigning one; users know the established meaning.
- A sequence not in the table may be used for a frequent command, if a shortcut is appropriate; Apple may reserve more
  in future.
- Apart from the reserved F9, F10, F11 and F12, the table lists only combinations of two or more keys.

Table 68-3, keyboard shortcuts in OS X. Key sequences and Apple marks read from the page images (PDF 300-307). Symbols as
the menus show them: ⌃ Control, ⌥ Option, ⇧ Shift, ⌘ Command. "Apple" = the Apple symbol is shown (OS X uses the
shortcut; don't override); blank = recommended for apps that perform the task.

| Primary key | Key sequence | Apple | Associated action |
|---|---|---|---|
| Space bar | ⌘ Space | Apple | Show or hide the Spotlight search field (when multiple languages are installed, may rotate through enabled script systems). |
| | ⇧ ⌘ Space | Apple | Apple reserved. |
| | ⌥ ⌘ Space | Apple | Show the Spotlight search results window (when multiple languages are installed, may rotate through keyboard layouts and input methods within a script). |
| | ⌃ ⌘ Space | Apple | Show the Special Characters window. |
| Tab | ⇧ Tab | Apple | Navigate through controls in a reverse direction. |
| | ⌘ Tab | Apple | Move forward to the next most recently used app in a list of open apps. |
| | ⇧ ⌘ Tab | Apple | Move backward through a list of open apps (sorted by recent use). |
| | ⌃ Tab | Apple | Move focus to the next grouping of controls in a dialog or the next table (when Tab moves to the next cell). |
| | ⌃ ⇧ Tab | Apple | Move focus to the previous grouping of controls. |
| Esc | ⌥ ⌘ Esc | Apple | Open the Force Quit dialog. |
| Eject | ⌃ ⌘ Eject | Apple | Quit all apps (after giving the user a chance to save changes to open documents) and restart the computer. |
| | ⌃ ⌥ ⌘ Eject | Apple | Quit all apps (after giving the user a chance to save changes to open documents) and shut the computer down. |
| F1 | ⌃ F1 | Apple | Toggle full keyboard access on or off. |
| F2 | ⌃ F2 | Apple | Move focus to the menu bar. |
| F3 | ⌃ F3 | Apple | Move focus to the Dock. |
| F4 | ⌃ F4 | Apple | Move focus to the active (or next) window. |
| | ⌃ ⇧ F4 | Apple | Move focus to the previously active window. |
| F5 | ⌃ F5 | Apple | Move focus to the toolbar. |
| | ⌘ F5 | Apple | Turn VoiceOver on or off. |
| F6 | ⌃ F6 | Apple | Move focus to the first (or next) panel. |
| | ⌃ ⇧ F6 | Apple | Move focus to the previous panel. |
| F7 | ⌃ F7 | Apple | Temporarily override the current keyboard access mode in windows and dialogs. |
| F8 | (none) | Apple | Apple reserved. |
| F9 | (none) | Apple | Apple reserved. |
| F10 | (none) | Apple | Apple reserved. |
| F11 | (none) | Apple | Show desktop. |
| F12 | (none) | Apple | Hide or display Dashboard. |
| ` (grave accent) | ⌘ ` | Apple | Activate the next open window in the frontmost app. |
| | ⇧ ⌘ ` | Apple | Activate the previous open window in the frontmost app. |
| | ⌥ ⌘ ` | Apple | Move focus to the window drawer. |
| - (hyphen) | ⌘ - | Apple | Decrease the size of the selected item (Smaller command). |
| | ⌥ ⌘ - | Apple | Zoom out when screen zooming is on. |
| { (left bracket) | ⌘ { | | Left-align a selection (Align Left command). |
| } (right bracket) | ⌘ } | | Right-align a selection (Align Right command). |
| \| (pipe) | ⌘ \| | | Center-align a selection (Align Center command). |
| : (colon) | ⌘ : | | Display the Spelling window (Spelling command). |
| ; (semicolon) | ⌘ ; | | Find misspelled words in the document (Check Spelling command). |
| , (comma) | ⌘ , | | Open the app's preferences window (Preferences command). |
| | ⌃ ⌥ ⌘ , | Apple | Decrease screen contrast. |
| . (period) | ⌃ ⌥ ⌘ . | Apple | Increase screen contrast. |
| ? (question mark) | ⌘ ? | | Open the app's Help menu. |
| / (forward slash) | ⌥ ⌘ / | Apple | Turn font smoothing on or off. |
| = (equal sign) | ⇧ ⌘ = | Apple | Increase the size of the selected item (Bigger command). |
| | ⌥ ⌘ = | Apple | Zoom in when screen zooming is on. |
| 3 | ⇧ ⌘ 3 | Apple | Capture the screen to a file. |
| | ⌃ ⇧ ⌘ 3 | Apple | Capture the screen to the Clipboard. |
| 4 | ⇧ ⌘ 4 | Apple | Capture a selection to a file. |
| | ⌃ ⇧ ⌘ 4 | Apple | Capture a selection to the Clipboard. |
| 8 | ⌥ ⌘ 8 | Apple | Turn screen zooming on or off. |
| | ⌃ ⌥ ⌘ 8 | Apple | Invert the screen colors. |
| A | ⌘ A | | Highlight every item in a document or window, or all characters in a text field (Select All). |
| B | ⌘ B | | Boldface the selected text or toggle boldfaced text on and off (Bold). |
| C | ⌘ C | | Duplicate the selected data and store on the Clipboard (Copy). |
| | ⇧ ⌘ C | | Display the Colors window (Show Colors). |
| | ⌥ ⌘ C | | Copy the style of the selected text (Copy Style). |
| | ⌃ ⌘ C | | Copy the formatting settings of the selected item and store on the Clipboard (Copy Ruler). |
| D | ⌥ ⌘ D | Apple | Show or hide the Dock. |
| | ⌃ ⌘ D | | Display the definition of the selected word in the Dictionary app. |
| E | ⌘ E | | Use the selection for a find operation. |
| F | ⌘ F | | Open a Find window (Find). |
| | ⌥ ⌘ F | | Jump to the search field control. |
| | ⌃ ⌘ F | | Enter full screen. |
| G | ⌘ G | | Find the next occurrence of the selection (Find Next). |
| | ⇧ ⌘ G | | Find the previous occurrence of the selection (Find Previous). |
| H | ⌘ H | | Hide the windows of the currently running app (Hide AppName). |
| | ⌥ ⌘ H | | Hide the windows of all other running apps (Hide Others). |
| I | ⌘ I | | Italicize the selected text or toggle italic text on or off (Italic). |
| | ⌘ I | | Display an Info window. |
| | ⌥ ⌘ I | | Display an inspector window. |
| J | ⌘ J | | Scroll to a selection. |
| M | ⌘ M | | Minimize the active window to the Dock (Minimize). |
| | ⌥ ⌘ M | | Minimize all windows of the active app to the Dock (Minimize All). |
| N | ⌘ N | | Open a new document (New). |
| O | ⌘ O | | Display a dialog for choosing a document to open (Open). |
| P | ⌘ P | | Display the Print dialog (Print). |
| | ⇧ ⌘ P | | Display a dialog for specifying printing parameters (Page Setup). |
| Q | ⌘ Q | | Quit the app (Quit). |
| | ⇧ ⌘ Q | Apple | Log out the current user (Log Out). |
| | ⌥ ⇧ ⌘ Q | Apple | Log out the current user without confirmation. |
| S | ⌘ S | | Save a new document or save a version of a document. |
| | ⇧ ⌘ S | | Not used (legacy equivalent to the Save As command). |
| T | ⌘ T | | Display the Fonts window (Show Fonts). |
| | ⌥ ⌘ T | | Show or hide a toolbar (Show/Hide Toolbar). |
| U | ⌘ U | | Underline the selected text or turn underlining on or off (Underline). |
| V | ⌘ V | | Insert the Clipboard contents at the insertion point (Paste). |
| | ⌥ ⌘ V | | Apply the style of one object to the selected object (Paste Style). |
| | ⌥ ⇧ ⌘ V | | Apply the style of the surrounding text to the inserted object (Paste and Match Style). |
| | ⌃ ⌘ V | | Apply formatting settings to the selected object (Paste Ruler). |
| W | ⌘ W | | Close the active window (Close). |
| | ⇧ ⌘ W | | Close a file and its associated windows (Close File). |
| | ⌥ ⌘ W | | Close all windows in the app (Close All). |
| X | ⌘ X | | Remove the selection and store on the Clipboard (Cut). |
| Z | ⌘ Z | | Reverse the effect of the user's previous operation (Undo). |
| | ⇧ ⌘ Z | | Reverse the effect of the last Undo command (Redo). |
| → (right arrow) | ⌘ → | Apple | Change the keyboard layout to current layout of Roman script. |
| | ⇧ ⌘ → | Apple | Extend selection to the next semantic unit, typically the end of the current line. |
| | ⇧ → | Apple | Extend selection one character to the right. |
| | ⌥ ⇧ → | Apple | Extend selection to the end of the current word, then to the end of the next word. |
| | ⌃ → | Apple | Move focus to another value or cell within a view, such as a table. |
| ← (left arrow) | ⌘ ← | Apple | Change the keyboard layout to current layout of system script. |
| | ⇧ ⌘ ← | Apple | Extend selection to the previous semantic unit, typically the beginning of the current line. |
| | ⇧ ← | Apple | Extend selection one character to the left. |
| | ⌥ ⇧ ← | Apple | Extend selection to the beginning of the current word, then to the beginning of the previous word. |
| | ⌃ ← | Apple | Move focus to another value or cell within a view, such as a table. |
| ↑ (up arrow) | ⇧ ⌘ ↑ | Apple | Extend selection upward in the next semantic unit, typically the beginning of the document. |
| | ⇧ ↑ | Apple | Extend selection to the line above, to the nearest character boundary at the same horizontal location. |
| | ⌥ ⇧ ↑ | Apple | Extend selection to the beginning of the current paragraph, then to the beginning of the next paragraph. |
| | ⌃ ↑ | Apple | Move focus to another value or cell within a view, such as a table. |
| ↓ (down arrow) | ⇧ ⌘ ↓ | Apple | Extend selection downward in the next semantic unit, typically the end of the document. |
| | ⇧ ↓ | Apple | Extend selection to the line below, to the nearest character boundary at the same horizontal location. |
| | ⌥ ⇧ ↓ | Apple | Extend selection to the end of the current paragraph, then to the end of the next paragraph (include the paragraph terminator, such as Return, in cut, copy, and paste operations). |
| | ⌃ ↓ | Apple | Move focus to another value or cell within a view, such as a table. |

### Pointers

- Use system-provided pointers according to their intended purpose; changing a pointer's meaning makes results
  unpredictable.

Table 69-1, standard pointers in OS X (besides the arrow). Pictures read from the page images (PDF 308-309); names are
the standard AppKit names for those pictures.

| Pointer | Picture | Meaning |
|---|---|---|
| Contextual menu | Black arrow with a small menu icon (a box of horizontal lines) at its lower right | A contextual menu is available for an item. Shown when the user presses the Control key while the pointer is over an object with a contextual menu. |
| Drag link (alias) | Small black arrow curving up and to the right | The drag destination will have an alias for the original object (the original object is not moved). |
| Disappearing item (poof) | Black arrow above a white puff of smoke | The proxy object being dragged will go away, without deleting the original object, when the user releases the drag. Used only for proxy objects. |
| Drag copy | Black arrow above a green circle with a white plus sign | The drag destination will have a copy of the original object (the original object is not moved). |
| Operation not allowed | Black arrow above a grey circle with a diagonal slash | An invalid drag destination. |
| I-beam | Vertical I-beam with curved serifs at top and bottom | Selection and insertion of text is available. |
| Crosshair | Thin plus-shaped crosshair | Precise rectangular selection is available. |
| Pointing hand | Outline hand with the index finger raised | The content is a URL link. |
| Open hand | Outline hand with all fingers spread | The item can be manipulated within its containing view. |
| Closed hand | Outline hand with fingers closed in a fist | Pushing, sliding, or adjusting an object within a containing view is occurring. |
| Resize left | Arrow pointing left from a vertical bar | The object can only be moved or resized to the left. |
| Resize right | Arrow pointing right from a vertical bar | The object can only be moved or resized to the right. |
| Resize left-right | Vertical bar with arrows pointing left and right | The object can be moved or resized to the left or the right. |
| Resize up | Arrow pointing up from a horizontal bar | The object can only be moved or resized upward. |
| Resize down | Arrow pointing down from a horizontal bar | The object can only be moved or resized downward. |
| Resize up-down | Horizontal bar with arrows pointing up and down | The object can be moved or resized upward or downward. |

- The spinning wait cursor (pictured as a multicoloured spinning disc) is also standard; the window server shows it when an app can't handle its events for a few
  moments. Users who keep seeing it often force-quit the app.
- Create a custom pointer cautiously: only if it improves usability without confusing users. Make its hot spot (the part
  that must be over an object for a click to act) clear. If it is a version of a standard pointer, make custom versions
  of the related pointers too (copy, move, alias, poof for a custom arrow).

## What still holds

- Every drag has another route (menu command, button or keyboard).
- Move within a container, copy between containers; a modifier at drop time forces a copy and doesn't latch.
- Drag feedback after 3 px with a translucent image that stays until the drop; a count badge on a multi-item drag that
  updates to what the destination accepts.
- Destination highlight on entry, off on exit, one at a time, none for a drag within the same region; insertion lines
  vertical in text, horizontal in lists.
- Refused or failed drops return to the source; an irreversible drop asks first; dropped content stays selected.
- Auto-scroll only the frontmost source window.
- Shortcuts: don't override the system's; give common tasks their expected keys (Command or Ctrl-Z, -C, -V, -F, -S);
  one main modifier; Shift for the complementary command; Option rarely; avoid Control; modifiers listed Control,
  Option, Shift, Command; letters only with extra modifiers.
- Pointers keep their standard meanings: I-beam for text, pointing hand for links, resize arrows on splitters, not
  allowed on invalid drops.
- Not taken: Option and Command as such in a browser (they map to Alt and Ctrl on other platforms), F-key system
  functions, screen capture, script switching, Dashboard, the Trash and clippings, the spinning wait cursor.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2014-drag-keyboard-pointers-01 | Any selectable item can be dragged where dragging makes sense | adopt | Rows, cards and files are draggable where reordering or moving is a task (drag-and-drop-01) | interaction |
| 2014-drag-keyboard-pointers-02 | Give drag, destination and drop feedback | adopt | Dragged, over-target and dropped states (drag-and-drop-08) | interaction |
| 2014-drag-keyboard-pointers-03 | Provide another method for every drag-and-drop task | adopt | Menu command or button plus keyboard route | accessibility, interaction |
| 2014-drag-keyboard-pointers-04 | Same container moves, different container copies; two views of one document count as one container | adopt | | interaction |
| 2014-drag-keyboard-pointers-05 | Option forces a copy within a container; no effect between containers | adapt | Alt (Option on macOS) forces a copy; read at drop time (drag-and-drop-16) | interaction |
| 2014-drag-keyboard-pointers-06 | Dragging to the Trash moves; users undo by dragging back | leave | outside the desktop-only scope; the Trash | interaction |
| 2014-drag-keyboard-pointers-07 | Check the modifier at drop time; it doesn't latch | adopt | | interaction |
| 2014-drag-keyboard-pointers-08 | Single-gesture select and drag for one item; not for multiple selections | adopt | Pressing and dragging an unselected row selects and drags it | interaction, data-table |
| 2014-drag-keyboard-pointers-09 | Keep a selection in an inactive window (background selection, drawn differently) and allow dragging from it | adapt | Selected rows keep a muted selected look when focus leaves their region (drag-and-drop-22) | interaction |
| 2014-drag-keyboard-pointers-10 | Start drag feedback after 3 points; translucent image that stays until the drop | adopt | 3 px threshold (drag-and-drop-09) | interaction |
| 2014-drag-keyboard-pointers-11 | Multi-item drag image badged with the item count | adapt | Count badge is a cut-corner rectangle, not an oval | interaction, shape |
| 2014-drag-keyboard-pointers-12 | Change the drag image to the dropped form if it helps; never constant radical changes | adopt | | interaction, motion |
| 2014-drag-keyboard-pointers-13 | Pointer shows the drop result: copy, alias, poof, not allowed | adapt | CSS cursors `copy`, `alias`, `no-drop`; no poof (drag-and-drop-25) | interaction |
| 2014-drag-keyboard-pointers-14 | Update the count badge to how many items the destination accepts | adopt | | interaction |
| 2014-drag-keyboard-pointers-15 | Highlight a destination when the pointer enters, stop when it leaves; one at a time | adopt | | interaction |
| 2014-drag-keyboard-pointers-16 | No highlight for a drag within the same region, unless it left and came back | adopt | | interaction |
| 2014-drag-keyboard-pointers-17 | Vertical insertion indicator in text; horizontal in lists; cell highlight in tables | adopt | A 2 px accent insertion line between rows; target cell outline in grids | data-table, interaction |
| 2014-drag-keyboard-pointers-18 | Dropped text keeps its styles where supported, otherwise takes the destination's | adopt | | text-styles |
| 2014-drag-keyboard-pointers-19 | Show that a drop started a process and report its progress | adopt | | progress |
| 2014-drag-keyboard-pointers-20 | A refused or failed drop zooms back to its source | adopt | Return animation; none under reduced motion (drag-and-drop-12) | interaction, motion |
| 2014-drag-keyboard-pointers-21 | The destination accepts only the relevant part of the dropped item | adopt | | form |
| 2014-drag-keyboard-pointers-22 | After a drop the item stays selected at its new place; dropping into a window with a selection deselects it first | adopt | | interaction |
| 2014-drag-keyboard-pointers-23 | Auto-scroll only the frontmost source window, never inactive ones; define an auto-scroll region | adopt | Edge auto-scroll in the scrolling region being dragged in | interaction, data-table |
| 2014-drag-keyboard-pointers-24 | Confirm a drop that can't be undone | adopt | Confirmation dialog (drag-and-drop-05) | popover-dialog |
| 2014-drag-keyboard-pointers-25 | Make a clipping for content dragged out to the desktop or Trash | adapt | Dragging out produces a downloadable file the app can reopen (drag-and-drop-21) | interaction |
| 2014-drag-keyboard-pointers-26 | Script and keyboard-layout switching keys are reserved (Table 68-1) | leave | outside the desktop-only scope; OS input methods, which the app simply never captures | accessibility |
| 2014-drag-keyboard-pointers-27 | Don't give every command a shortcut; skip one that isn't unique and easy | adopt | | accessibility, menu |
| 2014-drag-keyboard-pointers-28 | Always respect the system-reserved shortcuts | adapt | Never capture OS or browser shortcuts (Cmd or Ctrl plus W, T, N, L, Q, Tab) | accessibility |
| 2014-drag-keyboard-pointers-29 | Don't add a modifier to an existing shortcut for an unrelated command | adopt | | menu |
| 2014-drag-keyboard-pointers-30 | Command as the main modifier | adapt | Cmd on macOS, Ctrl elsewhere, shown per platform | menu |
| 2014-drag-keyboard-pointers-31 | Shift plus the shortcut for a complementary command (Table 68-2) | adopt | Ctrl/Cmd-Shift-Z for redo | menu |
| 2014-drag-keyboard-pointers-32 | With extra modifiers use only the letters a to z | adopt | | menu |
| 2014-drag-keyboard-pointers-33 | Option sparingly: a third related command or a power-user convenience | adopt | Alt (Option) sparingly | menu |
| 2014-drag-keyboard-pointers-34 | Avoid the Control key as a modifier | adapt | On macOS avoid Control; elsewhere Ctrl is the main modifier | menu |
| 2014-drag-keyboard-pointers-35 | List modifiers in the order Control, Option, Shift, Command | adopt | Shortcut text in menus and tooltips uses this order | menu, writing |
| 2014-drag-keyboard-pointers-36 | Name a two-character key by its lower character unless Shift is in the shortcut | adopt | | menu, writing |
| 2014-drag-keyboard-pointers-37 | Don't override the reserved shortcuts in Table 68-3 (system, app switching, accessibility, screen capture) | adopt | | accessibility |
| 2014-drag-keyboard-pointers-38 | Provide the recommended shortcuts for tasks the app performs: Select All, Copy, Cut, Paste, Undo, Redo, Find, Find Next and Previous, New, Open, Save, Print, Close | adopt | Same letters with Ctrl or Cmd | menu, accessibility |
| 2014-drag-keyboard-pointers-39 | Think very carefully before reusing a recommended shortcut for another task | adopt | | menu |
| 2014-drag-keyboard-pointers-40 | Command-, opens preferences | adapt | Ctrl/Cmd-, opens settings where the browser leaves it free; settings also in the app menu | menu |
| 2014-drag-keyboard-pointers-41 | Option-Command-F jumps to the search field | adapt | "/" or Ctrl/Cmd-K focuses the page search; Ctrl/Cmd-F stays the browser's find unless the app has its own find | text-field, accessibility |
| 2014-drag-keyboard-pointers-42 | Control-Tab moves focus between groups of controls; Shift-Tab goes back | adapt | Tab and Shift-Tab between controls; F6 between app regions in region order | accessibility, app-shell |
| 2014-drag-keyboard-pointers-43 | Arrow keys with Shift, Option and Command extend a text selection by character, word, line, paragraph and document | adopt | Native text fields keep platform selection keys | text-field |
| 2014-drag-keyboard-pointers-44 | Control-arrow moves focus between cells in a table | adapt | Arrow keys move between cells once the grid has focus | data-table, accessibility |
| 2014-drag-keyboard-pointers-45 | F-key and screen functions (full keyboard access, VoiceOver, zoom, contrast, screen capture, Dashboard) | leave | outside the desktop-only scope; OS functions | accessibility |
| 2014-drag-keyboard-pointers-46 | Use system pointers only for their meaning | adopt | | interaction |
| 2014-drag-keyboard-pointers-47 | I-beam where text can be selected or entered; pointing hand only on URL links | adapt | `text` cursor on text; `pointer` on links; buttons keep the default arrow, as on macOS | interaction, link |
| 2014-drag-keyboard-pointers-48 | Contextual menu pointer when Control is held over an item with a menu | leave | outside the desktop-only scope; browsers have no such cursor | menu |
| 2014-drag-keyboard-pointers-49 | Crosshair for precise rectangular selection | adopt | `crosshair` on canvases with marquee selection | interaction |
| 2014-drag-keyboard-pointers-50 | Open hand over an item that can be moved within its view; closed hand while moving it | adopt | `grab` and `grabbing` | interaction |
| 2014-drag-keyboard-pointers-51 | Directional resize pointers show the directions an object can move or resize | adopt | `col-resize` on vertical splitters and column edges, `row-resize` on horizontal ones; one-direction cursors at a limit | interaction, divider |
| 2014-drag-keyboard-pointers-52 | Spinning wait cursor appears when an app stops responding | adapt | Never block the page; waiting shows progress in place, not a wait cursor | progress, motion |
| 2014-drag-keyboard-pointers-53 | Create custom pointers cautiously; a clear hot spot; a custom set includes all related pointers | adopt | No custom cursors in the system | interaction |
