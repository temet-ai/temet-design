---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Apple Human Interface Guidelines (2009): User Input and Drag and Drop"
document: "Apple Human Interface Guidelines (2009)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/Apple%20Human%20Interface%20Guidelines%20%282009%29.pdf
pdf_pages: "95-128"
printed_pages: "95-128"
chapters: [User Input, Drag and Drop]
read: in full
guide_pages: [surface, accessibility, interaction, motion, text-field, form, popover-dialog, button, data-table, menu, checkbox-radio, tabs, top-bar, app-shell, colour, nav-item, shape, writing, select, progress, messages]
---

# Apple Human Interface Guidelines (2009): User Input and Drag and Drop

## Chapter structure

PDF 95-96 open Part III, "The Aqua Interface": one page says Aqua is the appearance and behaviour of Mac OS X
(anti-aliased text and graphics, shadowing, transparency, careful colour, animated notifications) and that Interface
Builder or Swing give an Aqua-compliant interface; PDF 96 is blank apart from the part title.

Chapter 8, User Input (printed 97-120), runs: The Mouse and Other Pointing Devices (clicking, double-clicking,
pressing and holding, dragging); The Trackpad; The Keyboard (functions of specific keys: character, modifier, arrow
and function keys; keyboard shortcuts: reserved, creating your own, user-defined; keyboard focus and navigation;
type-ahead and key-repeat); Selecting (selection methods, text, spreadsheets, graphics); Editing Text (inserting,
deleting, replacing, intelligent cut and paste, text fields, passwords). It gives rules as prose and bullet lists,
with six tables of keys (8-1 to 8-6) and figures of focus rings, highlight colours and selection models (8-1 to 8-8).

Chapter 9, Drag and Drop (printed 121-127, 128 blank), runs: Overview; Semantics (move versus copy, Option key
state); Selection Feedback (single-gesture, background selections); Drag Feedback; Destination Feedback (windows,
text, lists, multiple items, automatic scrolling, the Trash); Drop Feedback (Finder icons, graphics, text,
transferring a selection, invalid drop); Clippings. It is prose with one table (9-1, move or copy by source and
destination).

## Rules

### User Input

Intro: the interface is optimised for a pointing device, but users can enable keyboard access for every function
available by point and click.

#### The Mouse and Other Pointing Devices

- The mouse is the standard pointing device; trackballs and styluses may substitute and keep direct manipulation.
- Moving the mouse moves the pointer. The pointer may change shape by context (I-beam over text, arrow over a tools
  palette). Change the pointer's shape only to tell the user the pointer's function has changed.
- Moving changes only location and maybe shape. Pressing the button shows intent; releasing completes the action.
- Rules apply to single-button mice and the primary button of multi-button mice; users choose the primary button.

**Clicking.** Press and release without moving; movement between down and up is a drag. The effect of a click is
immediate and obvious. For a click that causes an action (a button), the control is selected on press and the action
happens on release. Press on a button, move off, release: the button is not clicked. Press one button, roll over
another, release: neither is clicked.

**Double-clicking.** A second click close enough in time (user-set) and place (usually within a couple of points).
Mostly a shortcut (for Command-O, or for dragging to select a word). Never the only way to perform an action, because
not everyone can double-click. Triple-click may select the sentence or paragraph. Supporting more than three clicks is
inadvisable.

**Pressing and holding.** Holding with the mouse still should have no more effect than a click, except in
well-defined places: scroll arrows (repeated clicking) and a Dock tile (shows a menu). Pressing a Finder icon selects
it but does not open it.

**Dragging.** Press, move, release. Uses: selecting text, choosing a menu item, selecting a range, moving an icon,
resizing an object.
- Dragging a graphic object moves the whole object (or a transparent representation), not just its outline.
- An app may stop an object at a boundary (a window edge). Released outside the boundary, the object stays where it
  was; dragged out and back in before release, it moves to the new place. The document may scroll automatically when
  an object is dragged past the window edge.
- Dragging a proxy object where it would disappear shows the poof.
- A drag released after moving three pixels or fewer does not move the item.

#### The Trackpad

Uses: move the pointer, select or activate elements, scroll the active or a background window, show a contextual menu.
Multi-Touch gestures: pinch open and close (zoom the image or view under the pointer), rotate, three-finger swipe
(forward or back through views or pages), four-finger swipe (Exposé or switch applications). Guidelines:
- Respond to gestures consistently; don't redefine standard gestures.
- Handle gestures as responsively as possible, with immediate, live feedback; do cheap work during the gesture.
- Apply a gesture to the most specific object or view the user is likely to manipulate; target a containing object
  only when it makes sense.
- Define custom gestures cautiously: easy to perform, easy to tell from standard ones.
- Users can disable gestures, so a gesture is never the only way to perform an action.

#### The Keyboard

The keyboard's primary use is entering text. Keyboard navigation is always an alternative to the mouse.
- Important: don't assign any key combination in this section's tables to another command, even when the app does not
  support that command.
- Four kinds of keys: character, modifier, arrow, function. Not every keyboard has every key; don't depend on a key as
  the only way to do a task, and assume nothing about which keyboard is connected.

**Character keys** (letters, numbers, punctuation, Space, Tab, Enter, Return, Delete, Clear, Esc). Use them
consistently.

| Key | Meaning |
|---|---|
| Space bar | In text, enters a space. With full keyboard access on, selects the item that has focus (same as a click). |
| Tab | In text, moves to the next tab stop. Elsewhere, "move to the next item in a sequence" (a table cell, a dialog field). Shift-Tab goes back. May enter data before focus moves. |
| Enter | Tells the app the user has finished entering information in an area (a field). In running text it has no effect. In a dialog with a default button, same as clicking it. |
| Return | In text, inserts a line break. In arrays, moves to the leftmost field one row down. May enter data before focus moves. In a dialog with a default button, same as clicking it. |
| Delete (Backspace) | Removes the selection, or the character before the insertion point, without putting it on the Clipboard. Same as Edit > Delete. |
| Clear | Same as Edit > Delete. Not on all keyboards; don't require it. |
| Esc | "Let me out of here": instead of Cancel in a dialog; to stop an operation (instead of Command-period); to cancel renaming a file or list item; to cancel a drag. |

- Option extends a deletion to the next semantic unit (a word); Command extends it further. Recommended:
  Command-Delete deletes the previous word, Command-Fwd Del the next word; Option-Delete deletes the word containing
  the insertion point or the part to its left; Option-Fwd Del the part to its right.
- Esc never backs the user out of work that would take extensive time to redo. During a lengthy operation, Esc shows a
  confirmation dialog first.

**Modifier keys.** Use consistently.
- Shift: uppercase or the upper symbol; with the mouse, extends a selection or constrains movement (squares with a
  rectangle tool).
- Caps Lock: like Shift for letters only; Shift still needed for upper symbols on other keys.
- Option: special symbols (Keyboard Viewer shows them); with the mouse, modifies a click or drag (Option-drag copies).
- Command: interprets the key as a command; also modifies clicks and drags.
- Control: modifies other keys; Control-click shows a contextual menu. Control-F7 temporarily overrides the user's
  keyboard-navigation preference. (Cocoa key bindings: one line, programming detail.)

**Arrow keys.** Use arrow combinations only as shortcuts for mouse actions; never provide a keyboard-only way with no
mouse way. Appropriate uses:
- In text, move the insertion point; with Shift, extend or shrink the selection. With a selection, Right or Left
  collapses it to the right or left edge.
- In lists, change the selection.
- In graphics, move the selected object by the smallest increment (one pixel or one grid unit).
- With full keyboard access, move between values within a control.

Don't use arrow keys to move the pointer or to duplicate the scroll bars.

Moving vertically keeps the insertion point's horizontal position in screen pixels, not characters, snapped to the
nearest character boundary. Option enlarges the semantic unit by one step over the bare arrow; Command enlarges it
again. The app defines the units (word processor: character, word, line, paragraph, document; spreadsheet: cell).

Table 8-1, moving the insertion point:

| Key | Moves insertion point |
|---|---|
| Right Arrow | One character to the right |
| Left Arrow | One character to the left |
| Up Arrow | To the line above, nearest character boundary at the same horizontal location |
| Down Arrow | To the line below, nearest character boundary at the same horizontal location |
| Option-Right Arrow | To the end of the current word, then the end of the next word |
| Option-Left Arrow | To the beginning of the current word, then the beginning of the previous word |
| Option-Up Arrow | To the beginning of the current paragraph, then the beginning of the previous paragraph |
| Option-Down Arrow | To the end of the current paragraph, then the end of the next (before the paragraph terminator) |
| Command-Right Arrow | To the next semantic unit, typically the end of the current line, then the end of the next line |
| Command-Left Arrow | To the previous semantic unit, typically the beginning of the current line |
| Command-Up Arrow | Upward in the next semantic unit, typically the beginning of the document |
| Command-Down Arrow | Downward in the next semantic unit, typically the end of the document |

For non-Roman scripts, Command-Left and Command-Right are reserved for changing keyboard input direction.

Table 8-2, extending a text selection: Shift with each key of Table 8-1 extends the selection by the same unit
(Shift-Right/Left one character; Shift-Up/Down a line at the same horizontal location; Shift-Option-Right/Left to word
ends and beginnings; Shift-Option-Up/Down to paragraph beginnings and ends, including the blank line between
paragraphs in cut, copy and paste; Command-Shift-Right/Left to line end or beginning; Command-Shift-Up/Down to the
document's beginning or end).
- With no selection, extension starts at the insertion point. With a dragged selection, it starts at the selection
  boundary. After double-clicking "stop", extending left or up acts as if the insertion point were before the "s";
  right or down, as if it were after the "p".
- Reversing direction deselects the unit: "stop time" selected by Shift-Option-Right, then Shift-Option-Left
  deselects "time".
- Empty documents: either treat them as having no characters (click at the bottom puts the insertion point at the top)
  or as a page of spaces (click puts it where clicked). Choose one and be consistent.

**Function keys.** 15 nondedicated keys (F1-F15) on desktop keyboards, 12 on portables, plus six dedicated keys. Not
all Macs have them all; don't rely on them for critical shortcuts.
- Help: may open help. Command-Shift-/ (Command-?) always opens the app's help.
- Forward Delete: deletes the character after the insertion point, which stays still. With a selection, same as
  Delete. Option-Fwd Del may delete the next larger unit, but deleting more than one word at a time is inadvisable.
- Home, End: scroll to the top-left or the end (document, spreadsheet start or row start); also in scrolling lists.
  At the start or end already, a system alert sound. They don't move the insertion point or selection.
- Page Up, Page Down: scroll one page; if a page doesn't fit, scroll incrementally until the page's top or bottom shows
  first. Also in scrolling lists. Alert sound at the ends. They don't move the insertion point or selection.

**Keyboard shortcuts.** The system reserves some combinations for all apps (Tables 8-3, 8-4); Universal Access
shortcuts are also to be avoided. Well-established shortcuts (Command-S Save, Command-Q Quit) must mean the same in
every app; using Command-Q for Query confuses users. Don't reassign common shortcuts even for commands you don't offer.
The full list is in the Keyboard Shortcuts Quick Reference (printed 367, outside this note).

Table 8-3, reserved by the operating system (checked against the page images, PDF 107-108):

| Keys | Action |
|---|---|
| Esc | Cancel the current action |
| Command-Tab | Activate the most recently used open application |
| Command-Shift-Tab | Activate the least recently used open application |
| Command-Option-D | Show or hide the Dock |
| Command-H | Hide the active application |
| Command-Option-H | Hide other applications |
| Command-Shift-Q | Log out |
| Command-Shift-Option-Q | Log out without confirmation |
| Command-Shift-Option-Control-Q | Force log out without confirmation |
| Command-Space bar | Show or hide Spotlight search field |
| Command-Option-Esc | Open the Force Quit dialog |
| Command-F5 | Turn VoiceOver on or off |
| Control-F1 | Turn full keyboard navigation on or off |
| Control-F7 | Toggle keyboard navigation in windows and dialogs |
| F9 | Tile or untile all open windows |
| F10 | Tile or untile all open windows in current application |
| F11 | Hide or show all open windows |
| F12 | Display or hide Dashboard |

Full keyboard access mode may reserve more combinations. Important: don't override the system's keyboard focus and
navigation; they serve users with special needs.

Table 8-4, reserved for international systems (checked against the page image, PDF 108):

| Keys | Action |
|---|---|
| Command-Space bar | Rotate through enabled script systems |
| Command-Option-Space bar | Rotate through keyboard layouts and input methods within a script |
| Command-modifier key-Space bar | Apple reserved |
| Command-Right Arrow | Change keyboard layout to current layout of Roman script |
| Command-Left Arrow | Change keyboard layout to current layout of system script |

**Creating your own shortcuts.**
- Apple may reserve more later; check the quick reference and the shortcuts of apps your audience uses first.
- Provide shortcuts only for frequently used commands, not every command; too many overwhelm.
- Command is the main modifier. Add Shift for a command that complements a more common one (Table 8-5, checked against the page image, PDF 109).

| Keys | Command | Complements |
|---|---|---|
| Command-Shift-A | Deselect All | Command-A (Select All) |
| Command-Shift-G | Find Previous | Command-G (Find Again) |
| Command-Shift-P | Page Setup | Command-P (Print) |
| Command-Shift-S | Save As | Command-S (Save) |
| Command-Shift-V | Paste as (Paste as Quotation) | Command-V (Paste) |
| Command-Shift-Z | Redo (only when Undo and Redo are separate) | Command-Z (Undo) |

- A third, rarer related command may use Command-Option (Table 8-6: Command-S Save, Command-Shift-S Save As,
  Command-Option-S Save All, possibly a dynamic item under Save). Use very rarely. Option also suits power-user
  conveniences (Finder: Command-Option-W Close All Windows, Command-Option-M Minimize All Windows).
- Use Control as a modifier only when necessary (Universal Access and Emacs-style text bindings use it).
- Other layouts need modifiers to type characters (French Option-5 types "{"). Avoid Command plus another modifier
  with characters not on all keyboards; with a second modifier, use only a to z.
- Don't add a modifier to an existing shortcut for an unrelated function (Shift-Command-Z for Calculate). If no
  unique, easy shortcut exists, use none.
- Users can remap shortcuts; still follow the recommended ones.

**Keyboard focus and navigation.**
- Default mode: focus moves only between fields that take keyboard input: text fields, type-ahead lists, scrolling
  lists, column views, list views. Full keyboard access mode reaches every control.
- In Roman systems focus starts at the first field that accepts input and follows a reading path from upper left to
  bottom right.
- Focus is shown by a ring in the appearance colour (Figures 8-1 text field, 8-2 scrolling list).
- In list and column views, highlight selected items to the full column width or row height. In column view the
  selected item has a dark highlight and its parent a lighter one. In an inactive window all selections take the
  lighter colour (Figure 8-3).
- Tab moves between controls, Shift-Tab back; arrows move within a control. In list views Right and Left open and
  close disclosure triangles.

**Type-ahead and key-repeat.** Keystrokes typed faster than the app handles are queued (type-ahead). A held character
key repeats after a user-set delay. An app may ignore key-repeat; it should ignore repeats in Command shortcuts.
Key-repeat works only when the app is ready for input.

#### Selecting

- The user selects an object before operating on it. There is always immediate visual feedback for a selection.
- Selecting never alters the object, and a selection is always undone by clicking outside it.
- Three object types: text (a one-dimensional string, edited the same way in a field or a document), arrays (a list
  is one-dimensional, a table two-dimensional) and graphics (discrete objects).

**Selection methods.**
- Click once to select (Finder icons).
- Drag to select a range: press at the anchor point, move (feedback shows what would be selected: continuous highlight
  for text and arrays, a dotted rectangle for graphics; scroll if the selection goes beyond the window), release at the
  active end.
- Shift-click extends a selection. In text, Shift-click inside the selection shrinks it. In an array, it can extend or
  move the selection to the clicked cell.
- Two models: addition (new text added to the selection) and fixed-point (extend either side of the insertion point).
  The addition model is more flexible, as it extends in both directions (Figure 8-6).
- Shift-click gives a continuous selection from the old anchor to the new active end. Command-click gives a
  discontinuous selection; Command-clicking an already selected object removes it.
- Apps may limit operations on discontinuous selections (a font change allowed, typing replacement text not).

**Text.**
- A text selection is a substring from zero characters to the whole block. The insertion point (zero length) shows
  where typing or pasting goes. A click puts it at the nearest character boundary; right of a line's last character,
  after it; left of the first, before it.
- Selected text uses the user's highlight colour. In an inactive window it stays highlighted in the secondary colour.
  Use the system's defined colours in custom controls; don't hard-code colour values.
- Mouse: drag selects characters, words, lines or paragraphs. Single-click places the insertion point. Double-click a
  word selects it, with "smart" behaviour (deleting it deletes the following space). Double-click a space selects the
  space. Triple-click selects the next logical unit (the paragraph); the highlight runs to the field edge on the last
  line to show the trailing terminator is included.
- A word (US and similar) is a continuous string of letters, digits, nonbreaking spaces, currency symbols ($, ¢, £,
  ¥), percent signs, a comma between digits, a period before a digit, an apostrophe between letters or digits, a hyphen
  (not an en or em dash). Words: $123,456.78, shouldn't, 3 1/2 (nonbreaking space), 0.5%. More than one word: 7/10/6,
  Blue cheese, "Wow!" (quotes and ! excluded). Double-clicking another character selects only that character.
- In code, double-clicking a bracket may select the bracket pair and its contents.

**Spreadsheets.** Click a cell to select it, or move to it with Tab or Return. Select the cell, then click again to
select part of its contents. Clicking a column heading selects the column; Command-click selects discontinuous cells.
Tab cycles fields (usually left to right, then top to bottom), Shift-Tab reverses, Tab from the last field selects the
first. Where rows mean nothing, Return acts as Tab.

**Graphics.** Click an object to select it; handles bracket it for moving and resizing. A dotted marquee selects every
object even partly inside. Shift-click is continuous and Command-click discontinuous when objects have an order; both
are discontinuous when they don't. Bitmap editors select the pixels inside a selection tool.

#### Editing Text

- Insert: click to place the insertion point, type; it advances right (or left, by language). Multi-line text wraps at
  word boundaries.
- Delete: with a selection, delete it; without, delete the character before the insertion point. The insertion point
  takes the deleted text's place. Deleted text doesn't go to the Clipboard; Undo restores it. Option-Delete may delete
  the containing word or its left part (document it). Fwd Del deletes the character after.
- Replace: typing over a selection replaces it; not on the Clipboard; undoable.
- Intelligent cut and paste: a selected word's adjacent spaces are not highlighted. On Cut, take the preceding space,
  or if none, the following space. On Paste, if the character left or right is part of a word (but not inside one),
  insert a space. Use only with the word definition above; applies to any whole-word selection. Not for languages
  without spaces (Thai, Chinese, Japanese).
- Text fields in non-text apps should at least allow: select all and retype, delete, select a substring and replace,
  double-click a word; Undo, Cut, Copy, Paste and Delete; edit checks (alert when nondigits are typed into a digits-only
  field).
- Autofill as users type when possible, and mark what was filled in (highlight it) so typed and supplied text differ.
- Required fields: don't mark every required field with an asterisk up front; design so it's easy to comply (selection
  controls never allow an empty choice), and only when the user tries to leave (Continue or OK) show the asterisk or
  "required" icon beside fields still empty.
- Passwords: each typed character shows as a bullet; Delete removes one bullet; double-click selects all bullets. On
  leaving the field, change the number of bullets so it doesn't reveal the password's length.

### Drag and Drop

#### Drag-and-Drop Overview

- An item is anything selectable (text, graphics, icons). The rules apply to pens and trackballs too.
- Ideally any content can be dragged from any window to any window that accepts its type. A Finder clipping bridges
  windows not visible together.
- Drag and drop is an ease-of-use technique. Except where it is intrinsic (Finder icons), always provide another way.
- It parallels copy and paste but doesn't use the Clipboard; the two don't affect each other.
- Give immediate feedback at each point: when data is selected, during the drag, when a valid destination is reached,
  when dropped.
- Dropped data is target-specific (an Address Book card dropped on Mail's To field pastes only the email address).
- Implement Undo for every drag and drop. If a drop can't be undone, confirm before performing it (a write-only drop
  box).

#### Drag-and-Drop Semantics

- Same container (window or volume): move. Different container: copy. Option-drag copies within the same container;
  show the copy pointer for a copy.
- Consider the data: two windows showing one document are one container, so a drag between them moves.
- The principle is to prevent accidental data loss: undo in the destination app doesn't undo in the source, so
  cross-app moves risk loss.

Table 9-1:

| Dragged item | Destination | Result |
|---|---|---|
| Data in a document | The same document | Move |
| Data in a document | Another document | Copy |
| Data in a document | The Finder | Copy (creates a clipping) |
| Finder icon | An open document window | Copy |
| Finder icon | The same volume | Move |
| Finder icon | Another volume | Copy |

- Check the Option key at drop time, so the user decides late. Pressing Option during the drag must not latch. Option
  is not a toggle: Option-dragging between containers is still a copy.

#### Selection Feedback

- Single gesture: mouse-down selects the item and the drag starts without a second press (a folder icon). Ensure
  implicit selection on drag start. Not possible for range selections (text, multiple graphics), which themselves need
  a drag.
- Background selections: when a window with a selection becomes inactive, keep the selection so it can be dragged
  into the active window. Not needed for discrete items (implicit selection works); required for range selections.
  When the window becomes key, the background selection shows as a normal selection.

#### Drag Feedback

- Show drag feedback once the item has moved at least three pixels. An object or selected text held down is draggable
  at once and stays draggable while the button is down. Dragged items are transparent.
- Exception: proxy icons in the title bar need a brief hold before they become draggable, because users click there
  to move the window.

#### Destination Feedback

- Show whether the destination will accept the item, based on its ability to accept that data type, not merely on
  being drag-aware. A text-only field is not highlighted for a dragged graphic.
- Use pointers for the drop result: poof outside a toolbar (item will disappear); also alias, copy and not allowed.
- Windows: the valid region is the content area minus the title bar and control areas (scroll bars, resize control,
  palettes, rulers, placards). Highlight only one region at a time: on entry, remove on exit.
- Don't highlight a region when the drag stays entirely within it (moving an icon within its folder); do highlight if
  the item leaves and comes back.
- Give specific feedback inside a region (an insertion point where dropped text would go). Highlight narrow areas
  (cells, text boxes, form fields, panes) rather than the whole content region where that is more exact.
- Text: an insertion indicator (vertical bar) where the item would be inserted.
- Lists: an insertion indicator where the item would go (a horizontal line in the Finder Sidebar).
- Multiple items: show acceptance only if the destination accepts all of them; otherwise invalid-drop feedback.
  Accept them in the source's order: selection order, except an ordered view's order (by date, alphabetical) wins, and
  a spatial order wins when both sides have one.
- Automatic scrolling: decide whether to scroll or let the item escape the window. If items may leave the window,
  define an auto-scroll region. Auto-scroll a destination only if it is also the source and is frontmost; never
  auto-scroll inactive windows.
- Trash: dropping moves the item to the Trash (text becomes a clipping there), an exception to the copy rule because
  dragging it back undoes it. Always create a clipping or item in the Trash; never just delete the source.

#### Drop Feedback

- On release, tell the user the operation succeeded; mainly through behaviour (the result itself).
- Finder icons: the dropped icon disappears and the folder's highlight goes. For a task icon (printing), show progress.
- Graphics: the item moves to the mouse-up location.
- Text: dropped text is shown highlighted at its destination. Styled destinations keep the text's font, typeface and
  size; plain destinations apply the insertion point's attributes. Apply intelligent cut-and-paste rules.
- Transferring a selection: within one window, the selection stays on the item at its new place. From active to
  inactive window (or back), the dropped item becomes a background selection there and the source selection remains.
  Dropping into a window with a selection deselects everything there first rather than replacing the selection.
- Invalid drop: the item zooms back from the mouse-up point to its source ("zoomback"); also when a drop on a valid
  destination fails. If not all of several items are accepted, accept none; a dialog may say which types are accepted
  and which items were refused.

#### Clippings

- Dragging to the desktop makes a clipping; each part of a discontinuous selection makes its own clipping.
- Provide several representations (TEXT, PICT, native). Preserve round-trip integrity: a clipping dragged back is
  identical to the original.

## What still holds

- A click acts on release, and moving off the control before release cancels it; the system's buttons and menu items
  work this way.
- Double-click, a hidden gesture, a drag or a keyboard shortcut is never the only way to do something.
- Change the pointer only when its function changes; use the standard shapes for their meanings.
- The keyboard map still holds for web and desktop apps: Esc cancels and closes, Enter and Return trigger the default
  button, Tab and Shift-Tab move focus in reading order, arrows move within a control, Home, End, Page Up and Down
  scroll lists.
- Keep well-known shortcuts to their meaning, never reassign reserved or common ones, give shortcuts only to frequent
  commands, Command (Ctrl) first, Shift for the complement.
- Selection: immediate feedback, full-row highlight, Shift-click continuous, Command-click discontinuous, a lighter
  selection colour in an inactive window, no hard-coded colours.
- Text editing: word, line and paragraph motion with Option and Command, smart double-click, intelligent paste.
- Forms: edit checks, mark autofilled text, show "required" only after an attempt to continue, hide password length.
- Drag and drop: feedback at each stage, 3 px threshold, accept only what fits, one highlighted region, insertion
  indicators, move inside a container and copy across, decide at drop time, zoom back on invalid drops, undo every drop.
- Not taken: the Aqua appearance of Part III, Mac hardware keys (Clear, Help, F9-F12 for Exposé and Dashboard),
  trackpad gestures, the Finder, the Trash, clippings and Mac script-system shortcuts.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2009-user-input-01 | Aqua as a whole look: anti-aliased graphics, shadowing, transparency | leave | superseded by the current HIG: reference/apple-foundations/materials.md; today's materials and this system's surfaces replace Aqua | surface |
| 2009-user-input-02 | Every function reachable by pointer is reachable by keyboard | adopt | | accessibility |
| 2009-user-input-03 | Change the pointer's shape only when its function changes | adopt | CSS `cursor` only on elements whose action differs (text, link, resize) | interaction |
| 2009-user-input-04 | Press selects the control, release acts; release off the control does nothing; rolling to a second control clicks neither | adopt | Native `click` semantics; custom controls act on `pointerup` inside the target | interaction |
| 2009-user-input-05 | A click's effect is immediate and obvious | adopt | Pressed state on press, result or progress at once | interaction, motion |
| 2009-user-input-06 | Double-click is never the only way to do an action | adopt | A row opened by double-click also opens from Enter and a menu item | interaction, accessibility |
| 2009-user-input-07 | Triple-click selects sentence or paragraph; never support more than three clicks | adopt | | text-field |
| 2009-user-input-08 | Pressing and holding does no more than a click, except repeat controls | adopt | No long-press actions on desktop | interaction |
| 2009-user-input-09 | Dragging moves the whole object or a transparent image of it, not an outline | adopt | Drag image is a translucent copy of the item | interaction |
| 2009-user-input-10 | A drag released outside a boundary leaves the object in place; back inside before release, it moves | adopt | | interaction |
| 2009-user-input-11 | Show the poof where a dragged proxy would disappear | adapt | No poof animation; the pointer and a "Remove" hint on the drag image show removal | interaction |
| 2009-user-input-12 | A drag of three pixels or fewer does not move the item | adopt | Drag starts after more than 3 px | interaction |
| 2009-user-input-13 | Trackpad gestures: pinch, rotate, three- and four-finger swipes, consistent and live | leave | outside the desktop-only scope; system gestures belong to the OS, not to the system's apps and sites | interaction |
| 2009-user-input-14 | A gesture is never the only way to perform an action | adopt | | accessibility |
| 2009-user-input-15 | Keyboard navigation is an alternative to the mouse, never the only route | adopt | | accessibility |
| 2009-user-input-16 | Don't depend on a key that not every keyboard has | adopt | No action needs Clear, Help, Fwd Del or F13-F15 | accessibility |
| 2009-user-input-17 | Space activates the focused control | adopt | Native buttons, checkboxes, switches | accessibility, interaction |
| 2009-user-input-18 | Tab moves to the next item, Shift-Tab back; may commit the field first | adopt | | accessibility, form |
| 2009-user-input-19 | Enter or Return triggers a dialog's default button | adopt | The primary button is the form's submit | popover-dialog, button |
| 2009-user-input-20 | Return in a grid moves down a row to its first field | adapt | In editable tables Enter moves down one cell in the same column (spreadsheet habit); the table page states it | data-table |
| 2009-user-input-21 | Delete removes the selection or the previous character without using the Clipboard | adopt | | text-field |
| 2009-user-input-22 | Option-Delete and Command-Delete delete by word and line | adapt | Alt/Option-Backspace by word, Ctrl/Command-Backspace by line or word as the platform does; native text inputs give this | text-field |
| 2009-user-input-23 | Esc means "let me out": cancel a dialog, stop an operation, cancel renaming, cancel a drag | adopt | | popover-dialog, interaction |
| 2009-user-input-24 | Esc never discards a lengthy operation without confirming | adopt | | popover-dialog |
| 2009-user-input-25 | Shift extends a selection and constrains drawing; Option-drag copies | adapt | Shift extends; Alt (Option) at drop time copies | interaction |
| 2009-user-input-26 | Control-click opens a contextual menu | adapt | Secondary click opens it; keyboard route per reference/components/menu.md menu-57 | menu |
| 2009-user-input-27 | Arrow combinations are shortcuts for mouse actions; never keyboard-only | adopt | | accessibility |
| 2009-user-input-28 | Arrows move the insertion point; with Shift extend; Left or Right collapse a selection to its edge | adopt | Native text inputs | text-field |
| 2009-user-input-29 | In lists, arrows change the selection | adopt | Lists, menus, tables move selection with Up and Down | data-table, menu |
| 2009-user-input-30 | In graphics, arrows nudge by one pixel or grid unit | adopt | Charts and canvases with movable objects | interaction |
| 2009-user-input-31 | Arrows move between values inside a control (radio group, segments, slider) | adopt | Roving focus inside composite controls | accessibility, checkbox-radio, tabs |
| 2009-user-input-32 | Don't use arrows to move the pointer or duplicate the scroll bars | adopt | | accessibility |
| 2009-user-input-33 | Vertical caret motion keeps its pixel x-position | adopt | Native text areas | text-field |
| 2009-user-input-34 | Option and Command enlarge the motion unit (word, paragraph, line, document) per Tables 8-1 and 8-2 | adopt | Native platform bindings; custom editors follow the tables | text-field |
| 2009-user-input-35 | Reversing a Shift-extension deselects the unit; extension starts from the insertion point or selection boundary | adopt | | text-field |
| 2009-user-input-36 | Treat empty documents one way consistently | adopt | | text-field |
| 2009-user-input-37 | Command-? always opens the app's help | adapt | A Help entry in the top bar or app menu; Ctrl/Command-? or F1 opens it where the app has help | top-bar |
| 2009-user-input-38 | Fwd Del deletes forward; don't delete more than a word at a time with it | adopt | | text-field |
| 2009-user-input-39 | Home and End scroll to the top or end, also in lists; Page Up and Down by a page; none of them move the selection | adapt | Browsers and lists scroll this way; in text inputs Home and End move the caret, as the platform does | data-table, interaction |
| 2009-user-input-40 | Alert sound at the document's start or end | leave | outside the desktop-only scope; system alert sound is an OS service | interaction |
| 2009-user-input-41 | Don't use shortcuts the OS reserves (Table 8-3) | adopt | Also browser-reserved keys (Ctrl/Command-T, W, L, N) in web apps | accessibility |
| 2009-user-input-42 | Common shortcuts keep their meaning in every app (Command-S Save, Command-Q Quit); never reassign them, even unused | adopt | | accessibility, menu |
| 2009-user-input-43 | Don't override the system's keyboard focus and navigation | adopt | Don't trap Tab or replace native focus order | accessibility |
| 2009-user-input-44 | Key combinations reserved for international input (Table 8-4) | adopt | Never bind Command/Ctrl-Space or Command-Option-Space | accessibility |
| 2009-user-input-45 | Shortcuts only for frequently used commands | adopt | | menu |
| 2009-user-input-46 | Command is the main modifier; Shift for a complementary command (Table 8-5) | adapt | Command on macOS, Ctrl on Linux and Windows; the menu page shows both | menu |
| 2009-user-input-47 | Command-Option for a third related or power-user command, very rarely | adopt | | menu |
| 2009-user-input-48 | Use Control as a modifier only when necessary | adapt | On macOS only; on Linux and Windows Ctrl is the main modifier and Alt plays this role | menu |
| 2009-user-input-49 | With a second modifier, use only the letters a to z | adopt | | menu |
| 2009-user-input-50 | Don't add a modifier to an existing shortcut for an unrelated command; if none fits, give none | adopt | | menu |
| 2009-user-input-51 | Keep the recommended shortcuts even though users can remap | adopt | | menu |
| 2009-user-input-52 | Default focus reaches only input fields and lists; full keyboard access reaches all controls | adapt | Every interactive control is in the Tab order; there is no reduced mode | accessibility |
| 2009-user-input-53 | Focus starts at the first input and follows reading order, upper left to lower right | adopt | DOM order equals visual order; region order is keyboard order | accessibility, app-shell |
| 2009-user-input-54 | Focus shown with a ring in the appearance colour | adapt | Focus ring 2 px `--accent`, offset 2 px, square to the cut shape | accessibility, colour |
| 2009-user-input-55 | Selected list and column items highlight the full row width or column height | adopt | | data-table, nav-item |
| 2009-user-input-56 | In column view the selected item is dark and its parent lighter | adapt | Selected row in the accent selection fill; its parent in the nav uses the current-place mark, not a second fill colour | colour, nav-item |
| 2009-user-input-57 | In an inactive window every selection takes the lighter highlight | adapt | Selection keeps showing, in the neutral selection fill, when focus leaves the list or window | colour, interaction |
| 2009-user-input-58 | In list views Right and Left open and close disclosure triangles | adapt | Right and Left open and close a tree row; the row is opened by its header, not a triangle | data-table, nav-item |
| 2009-user-input-59 | Disclosure triangles in list views | leave | Dawid's rule: no chevrons for expand and collapse; the row header opens it | data-table |
| 2009-user-input-60 | Ignore key-repeat in Command shortcuts | adopt | Ignore `event.repeat` for shortcut handlers | interaction |
| 2009-user-input-61 | Select before acting; selection always has immediate visual feedback | adopt | | interaction |
| 2009-user-input-62 | Selecting never alters the object; clicking outside clears the selection | adopt | | interaction |
| 2009-user-input-63 | Drag a range from anchor to active end, with live highlight or a dotted marquee, scrolling past the edge | adapt | Marquee is a 1 px dashed accent rectangle, square | interaction |
| 2009-user-input-64 | Shift-click gives a continuous selection; Command-click a discontinuous one and toggles an already selected item | adopt | Ctrl-click on Linux and Windows | data-table, interaction |
| 2009-user-input-65 | Prefer the addition model for Shift-click in text | adopt | | text-field |
| 2009-user-input-66 | Operations may be limited on discontinuous selections | adopt | Bulk actions disabled when they don't apply to the whole selection | data-table |
| 2009-user-input-67 | Click places the caret at the nearest boundary; beyond a line's ends, at its end or start | adopt | | text-field |
| 2009-user-input-68 | Selected text uses the user's highlight colour, secondary colour when inactive; use system colours, not hard-coded values | adapt | `::selection` uses the accent selection token; components use colour tokens only | colour |
| 2009-user-input-69 | Double-click selects a word with smart deletion of the following space; double-click a space selects it | adopt | | text-field |
| 2009-user-input-70 | Triple-click selects the paragraph and the highlight runs to the edge on its last line | adopt | | text-field |
| 2009-user-input-71 | A word includes digits, currency, percent, digit commas and periods, inner apostrophes, hyphens | adopt | Native word breaking | text-field |
| 2009-user-input-72 | Double-clicking a bracket in code selects the bracketed expression | adopt | Code editors only | text-field |
| 2009-user-input-73 | In a table, click or Tab/Return to select a cell; click again to edit part of it | adopt | | data-table |
| 2009-user-input-74 | Clicking a column heading selects the column | adapt | Clicking a column heading sorts it in this system's tables; column selection only in spreadsheet-like grids | data-table |
| 2009-user-input-75 | Tab cycles cells left to right then down; Tab from the last returns to the first | adapt | Tab leaves the grid after the last cell instead of wrapping, so keyboard users are not trapped | data-table, accessibility |
| 2009-user-input-76 | Where rows mean nothing, Return acts as Tab | adopt | | form |
| 2009-user-input-77 | Graphic objects show handles when selected; marquee selects partly covered objects | adapt | Handles are small squares, not circles | interaction, shape |
| 2009-user-input-78 | Shift-click continuous and Command-click discontinuous for ordered objects; both discontinuous when unordered | adopt | | interaction |
| 2009-user-input-79 | Multi-line text wraps at word boundaries | adopt | | text-field |
| 2009-user-input-80 | Deleted and replaced text is not put on the Clipboard and can be undone at once | adopt | | text-field |
| 2009-user-input-81 | Document Option-Delete if implemented | adopt | | text-field |
| 2009-user-input-82 | Intelligent cut and paste handles the spaces around whole words | adopt | Custom editors only; native inputs vary | text-field |
| 2009-user-input-83 | Text fields support select-and-retype, substring replace, double-click word, Undo, Cut, Copy, Paste, Delete | adopt | | text-field |
| 2009-user-input-84 | Edit checks: alert when an invalid character is typed | adapt | Inline message under the field saying what is wrong and what to type, not an alert | text-field, form, writing |
| 2009-user-input-85 | Autofill as the user types and mark the filled-in part | adopt | Completed text shown selected after the caret | text-field |
| 2009-user-input-86 | Show "required" marks only on fields still empty when the user tries to continue | adapt | Optional fields carry "(optional)"; empty required fields get an inline error after Continue, with icon and word | form, writing |
| 2009-user-input-87 | Selection controls never allow an empty choice | adopt | A select or radio group has a default where a sensible one exists | form, select, checkbox-radio |
| 2009-user-input-88 | Password characters show as bullets, one per character; double-click selects all | adopt | `type="password"` | text-field |
| 2009-user-input-89 | On leaving a password field, change the bullet count to hide the length | leave | superseded by the current HIG: reference/apple-foundations/entering-data.md; browsers and the current HIG show the true count | text-field |
| 2009-user-input-90 | Any content can be dragged to any window that accepts its type | adopt | | interaction |
| 2009-user-input-91 | Drag and drop always has another way to do the same task | adopt | Every drag has a menu command or keyboard route | interaction, accessibility |
| 2009-user-input-92 | Drag and drop does not touch the Clipboard | adopt | | interaction |
| 2009-user-input-93 | Feedback at selection, during the drag, over a valid target and at the drop | adopt | | interaction |
| 2009-user-input-94 | Dropped data is target-specific (only the email address in a To field) | adopt | Destination reads the type it needs | interaction |
| 2009-user-input-95 | Every drop is undoable; confirm a drop that cannot be undone | adopt | | interaction, popover-dialog |
| 2009-user-input-96 | Move within a container, copy across containers; two views of one document are one container | adopt | | interaction |
| 2009-user-input-97 | Option-drag copies within a container; show the copy pointer | adapt | Alt (Option) at drop time; CSS `cursor: copy` | interaction |
| 2009-user-input-98 | Read the modifier at drop time; it never latches and is not a toggle | adopt | | interaction |
| 2009-user-input-99 | Mouse-down selects the item so it can be dragged in one gesture | adopt | | interaction |
| 2009-user-input-100 | Keep range selections in inactive windows so they can be dragged out | adopt | | interaction |
| 2009-user-input-101 | Drag feedback starts at three pixels; a held item is draggable at once and stays so | adopt | | interaction |
| 2009-user-input-102 | Proxy icons need a short hold before dragging | leave | outside the desktop-only scope; window title-bar proxies are drawn by the OS | interaction |
| 2009-user-input-103 | Highlight a target only if it accepts the dragged type | adopt | | interaction |
| 2009-user-input-104 | Pointers show the drop result: poof, alias, copy, not allowed | adapt | CSS `copy`, `alias`, `no-drop`; per reference/apple-foundations/drag-and-drop.md drag-and-drop-25 | interaction |
| 2009-user-input-105 | Only one destination region highlighted at a time, on entry, removed on exit | adopt | Target highlight is a 1 px accent border plus the selection fill | interaction, colour |
| 2009-user-input-106 | No highlight when the drag stays in its own region; highlight if it leaves and returns | adopt | | interaction |
| 2009-user-input-107 | Highlight the narrowest fitting target (cell, field, pane) and show an insertion point for text | adopt | | interaction |
| 2009-user-input-108 | An insertion indicator in text (vertical bar) and lists (horizontal line) | adopt | 2 px accent line, square ends | interaction, data-table |
| 2009-user-input-109 | Several dragged items: show acceptance only if all are accepted; otherwise invalid feedback | adopt | | interaction |
| 2009-user-input-110 | Accept items in selection order, except a sorted view's or a spatial order wins | adopt | | interaction |
| 2009-user-input-111 | Auto-scroll only the frontmost source window; never inactive windows | adopt | Auto-scroll only the list the drag started in | interaction |
| 2009-user-input-112 | Dragging to the Trash moves and keeps a clipping | leave | outside the desktop-only scope; the Finder Trash | interaction |
| 2009-user-input-113 | A drop's success is shown mainly by its result | adopt | | interaction |
| 2009-user-input-114 | A dropped task icon (printing) shows progress | adopt | Long drop operations show progress | progress |
| 2009-user-input-115 | Dropped text is highlighted at its destination; styled targets keep style, plain targets take the insertion point's | adopt | | text-field |
| 2009-user-input-116 | After a drop in one window, the selection stays on the moved item | adopt | | interaction |
| 2009-user-input-117 | Dropping into another window makes a background selection there; the source keeps its selection | adopt | | interaction |
| 2009-user-input-118 | Deselect the destination before a drop instead of replacing its selection | adopt | | interaction |
| 2009-user-input-119 | Invalid drop: the item zooms back to its source | adapt | Drag image returns to its source over `--dur-short` with standard easing; none under reduced motion | motion, interaction |
| 2009-user-input-120 | If some items are refused, accept none; a dialog may say which types are accepted | adapt | Accept none; an inline message or toast names the refused items and the accepted types | messages, writing |
| 2009-user-input-121 | Clippings on the desktop, one per discontinuous part | leave | outside the desktop-only scope; Finder clippings | interaction |
| 2009-user-input-122 | Offer several data representations and keep round-trip integrity | adapt | Several MIME types on the drag payload, richest first; dragging back restores the original | interaction |
