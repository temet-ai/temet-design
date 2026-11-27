---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Human Interface Guidelines: The Apple Desktop Interface (1987): Input and editing"
document: "Human Interface Guidelines: The Apple Desktop Interface (1987)"
source: https://aresluna.org/ui-style-guides/Apple%20historic/Apple%20Human%20Interface%20Guidelines%20-%20The%20Apple%20Desktop%20Interface%20%281987%29.pdf
pdf_pages: "107-136"
printed_pages: "93-122"
chapters: [Specifications]
read: in full
guide_pages: [principles, accessibility, interaction, tooltip, text-field, tool-page, progress, motion, button, data-table, menu, form, popover-dialog, app-shell, colour, shape, typography, writing]
---

# Human Interface Guidelines: The Apple Desktop Interface (1987): Input and editing

## Chapter structure

This note covers the last part of Chapter 3, Specifications (printed pages 93-122; PDF page 136 is blank): The
pointing device (cursors, pointers and insertion points, mouse actions: clicking, double-clicking, pressing,
dragging, mouse-ahead), The keyboard (character keys, modifier keys, type-ahead and auto-repeat, international
keyboards), Arrow keys, Function keys, Selecting (in general: by clicking, range, extending, discontinuous; by data
type: text, arrow keys, graphics, arrays and tables) and Editing text (inserting, backspacing, replacing,
intelligent cut and paste, editing fields). It has one table (Table 3-1, pointers) and Figures 3-49 to 3-65:
a progress dial, a drag sequence, arrow keys, text, array and graphics objects, selection methods, Shift-click
extension, discontinuous array selection, text selection kinds, Shift-arrow and Option-Shift-arrow sequences,
MacDraw and MacPaint selection, field, column, range and discontinuous array selection, and intelligent cut and
paste. Rules are prose with "should", "must" and "never", key-by-key paragraphs and short numbered procedures.

## Rules

### Specifications

#### The pointing device

- The pointing device is central; it makes direct manipulation possible. The mouse has a single button; the pointer
  follows it and may change shape with context.
- Moving the mouse just moves the pointer; most actions happen when the user points at an object and presses and
  releases the button.

#### Cursors, pointers, and insertion points

- The insertion point shows where typed characters will appear; in text, the pointer shows where the insertion point
  will move if the button is pressed.
- Each pointer has a hot spot that must be over the object's hot zone; it should be intuitive (tip of an arrow,
  center of a crosshair).
- The pointer changes shape to show what makes sense in an area or mode (I-beam over text, arrow outside). "Don't
  confuse the user by changing the pointer's shape without a reason." In a modal tool app the pointer reflects the
  current tool.

Table 3-1, read from the page image (PDF 108):

| Pointer | Picture | Used for |
|---|---|---|
| Arrow | Solid black arrow pointing up and to the left; hot spot at the tip | Scroll bar and other controls, size box, title bar, menu bar, desktop |
| I-beam | Thin vertical bar with short serifs top and bottom | Selecting and inserting text |
| Crosshairs | Thin plus of two crossed lines; hot spot at the centre | Drawing, shrinking, or stretching graphic objects |
| Plus sign | Thick outlined plus (a hollow cross) | Selecting fields in an array |
| Wristwatch | Small round watch face with hands and a strap above and below | Showing that a lengthy operation is in progress |
| Spinning beachball | Circle divided into four quarters, alternate black and white | Showing that the system is still alive during a lengthy operation |

- During a lengthy wait the pointer may become a status indicator (wristwatch) so the user knows the system hasn't
  died. "The kindest applications use a dial to show the passing of time, either in absolute terms or as a proportion
  of the total, or both" (percentage complete and "Time remaining: less than a minute").

#### Mouse actions

- Moving changes only pointer location and shape. Pressing shows intent; releasing completes. Pressing alone should
  have no more effect than clicking, except in defined areas such as scroll arrows where it repeats.
- Clicking: press and release without moving; selects, moves the insertion point, turns on a control. Its effect
  should be immediate and evident. For an action (a button) the selection happens on press and the action on release.
- Double-clicking: two clicks close in time (set by the user) and place. A shortcut (open an icon, select a word) or
  a way to select a larger object. Double-clicking must never be the only way to perform an action; novices,
  children and disabled people find it hard.
- Multiple clicks extend the previous click (insertion point, word, sentence or paragraph). Three clicks is the
  practical limit; if only single and double clicks are defined, a third does nothing; if triple is defined, a fourth
  does nothing.
- Pressing: holding the button still; for some objects it equals repeated clicking (scroll arrow scrolls until
  release or the end).
- Dragging: press, move, release; effect depends on what is under the pointer (select text, choose a menu item,
  select a range, move an object, resize). A moved object either moves whole or drags an outline, redrawn at release.
- A drag can be bounded (by a window); outside the bounds the outline disappears and release doesn't move the object;
  back inside, the outline returns. Dragging past a window edge can autoscroll or move the object to another window.
- Mouse-ahead: mouse actions buffered while the app is busy are carried out later; ignore them only to protect the
  user from damaging consequences.

#### The keyboard

- The keyboard is mainly for entering text; commands come from pointing. Character keys send characters; modifier
  keys change the meaning of a key or a mouse action.

#### Character keys

- Letters, numbers, punctuation and Space add characters. Enter, Tab, Return, Backspace (Delete), Clear and Escape are
  also character keys and must be used consistently:
- Enter: the user is through entering information in an area (a field in an array) and it can be processed; can
  dismiss dialog and alert boxes; no effect while typing in a text document.
- Tab: in text, to the next tab stop; elsewhere, move to the next item in a sequence, often after an Enter.
- Return: move to the leftmost field one step lower (carriage return); can cause an Enter first; can dismiss dialogs
  and alerts; in text, start of the next line.
- Backspace (Delete): deletes the selection without putting it in the Clipboard, or with no selection the character
  left of the insertion point; like Clear.
- Clear key: same as the Clear command. Not all keyboards have it, so no application should ever require it.
- Escape: "let me out of here"; Cancel in a dialog; stops an operation in progress (like Apple-period); moves back
  through a required series of dialogs (redesign usually removes such series). Escape should never back out of an
  operation that would take extensive time or work to reenter, nor lose valuable information. Escape during a lengthy
  operation shows a confirmation dialog in case it was accidental.

#### Modifier keys

- Shift, Caps Lock, Option, Control and Apple (Command); use them consistently across programs.
- Shift: uppercase or upper character; with the mouse, extends a selection or constrains movement (squares with the
  rectangle tool).
- Caps Lock: latches; uppercase on letters only; Shift is still needed for upper characters on other keys.
- Option: international characters and symbols (Option-r gives ®, Option-g gives ©; Option-Shift-? gives ¿);
  with the mouse, modifies a click or drag. Key Caps previews them.
- Apple (Command): makes the key a command, not a character (Apple-Shift-3 saves a screen snapshot); with the mouse,
  modifies a click or drag.
- Control: for terminal emulation control sequences; otherwise reserved for user-defined macro shortcuts.

#### Type-ahead and auto-repeat

- Keystrokes typed while the computer is busy are queued (type-ahead), up to a limit.
- A held character key repeats after a delay (auto-repeat), with delay and rate set by the user. An application may
  ignore auto-repeated keystrokes, usually a good idea for Apple-key menu commands.
- Holding a modifier equals pressing it once. Auto-repeat does not work during type-ahead.

#### International keyboards

- The international layout follows the ISO standard; labels differ by country but the layout is the same.

#### Arrow keys

- Some Apple keyboards have four arrow keys: Up, Down, Left and Right. Figure 3-51 (Macintosh Plus arrow keys, read
  from the page image of PDF 116) shows them at the keyboard's lower right, with Up in the top row beside Shift and
  Left, Right and Down in the bottom row. It prints no values.
- Arrow keys move the insertion point and, with Shift, expand or shrink selections. In graphics, they nudge selected
  objects one pixel per keystroke after larger mouse moves. Never use them to duplicate the scroll bars or move the
  pointer.
- They do not replace the pointing device; these are minimum guidelines to extend in their spirit. Use them only when
  appropriate to the task.
- Graphics applications have no insertion point; arrows only move the selected object by the smallest increment (one
  pixel or one grid unit), never change the selection, and modifiers never multiply their effect.

#### Moving the insertion point

- Left and Right move one character; Up and Down one line.
- Vertical movement keeps the horizontal position in screen pixels, snapping to the nearest character boundary, and
  stays as close as possible to the original position over successive moves.
- Empty documents: either no characters (click below the text puts the insertion point at the top; Down Arrow can't
  enter blank space) or a page of spaces (insertion point where clicked; Down Arrow moves through). Be consistent
  throughout either way.

#### Using modifier keys with arrow keys

- Apple-arrow moves the insertion point to that edge of the window; if already there, scrolls one windowful and moves
  to the same edge.
- Option is reserved as the semantic modifier: Option-Left and Option-Right move by the app's semantic unit (word in a
  word processor, using the same word definition as double-click; token in a code editor; cell in a spreadsheet,
  where it performs an Enter and moves the selection without changing data).
- Multiple modifier combinations (Apple-Option-Left Arrow) are discouraged; Shift with any one other modifier is fine
  for selecting. Keys pressed together should be close together, or many people can't use the combination.

#### Function keys

- F1 to F15 are defined by the user, not the application; F1 to F4 are Undo, Cut, Copy and Paste where those exist.

| Key | Effect |
|---|---|
| Help | Produce help, same as Command-? (or Command-/); at least a useful help screen |
| Del | Forward delete: removes the character right of the insertion point; with a selection, same as Delete or Clear |
| Home | Scroll to the top and left; no effect on insertion point or selection |
| End | Scroll to the bottom and right; no effect on insertion point or selection |
| Page up | Same as clicking the upper gray area of the vertical scroll bar; no effect on insertion point or selection |
| Page down | Same as clicking the lower gray area; no effect on insertion point or selection |

#### Selecting

- Select first, then choose the operation (noun, then verb).
- There is always a visual cue that something is selected, with immediate feedback so the user knows the click
  worked.
- Selecting never alters the object and commits to nothing; there is never a penalty for a wrong selection; any other
  selection undoes it.
- How something is selected depends on what it is; consistent methods make applications easier to learn.

#### Types of objects

- Three types: text (a block, from one field to a whole document, seen as a one-dimensional string, edited the same
  way everywhere), arrays (lists; tables and forms of fields in a definite linear order) and graphics (usually
  discrete objects). Each keeps its integrity: text in a field is edited like any other text.

#### Selection by clicking

- Clicking once selects icons, insertion points and most other things.

#### Range selection

- Press at the anchor point, drag; feedback shows what would be selected (continuous highlight for text and arrays, a
  dotted rectangle for graphics); the view should scroll to extend beyond one windowful; release at the active end.

#### Extending a selection

- Shift-click changes the extent. In text or an array it always selects a range to the clicked point; a Shift-click
  inside the range shrinks it. Extensions work across panes of a split window.

#### Making a discontinuous selection

- In graphics, Shift-click adds an object or range without the ones between; Shift-clicking a selected object
  deselects it.
- In text and arrays, Apple-click adds pieces; Apple-clicking inside the selection removes that piece.
- Applications may restrict operations on discontinuous selections (font change yes, typing replacement no).

#### Selections in text

- Text is selected and edited consistently wherever it appears. A selection is a substring from zero characters to
  the whole block.
- The insertion point is a zero-length selection placed at the nearest character boundary; clicking right of the last
  character on a line puts it after that character; left of the first, before it. Typed characters go to its left.
- Dragging more than about half a character width makes a range selection.
- Double-click selects a word; dragging during the second click selects a range of words, a whole word at a time.
- A word (US and Canada) is a continuous string of only: letters, digits, nonbreaking spaces, currency symbols ($,
  ¢, £, ¥), percent signs, a comma between digits, a period before a digit, an apostrophe between letters or digits,
  and a hyphen (not a minus or dash). Double-clicking any other character selects just that character. Words:
  $123,456.78, shouldn't, 3 1/2 (nonbreaking space), .5%. More than one word: 7/10/6, blue cheese, "Wow!".
- In code, double-clicking a bracket may select the pair and all between.
- A range may be characters, words, lines or paragraphs; it extends by its own unit (characters one at a time, words
  only by whole words).

#### Making a selection with arrow keys

- Shift-arrow selects; don't use Shift-arrow if the numeric keypad matters (same key codes, Toolbox detail).
- Shift-arrow moves the active end and selects the range covered; Shift plus another modifier moves by that
  modifier's unit (Option-Shift-Left selects the word, like double-click).
- A mouse selection and a keyboard selection are no different; a mouse selection can be extended with Shift-Left or
  Shift-Right.
- Shift-Left from an insertion point selects one character; the anchor is on the right; more Shift-Left adds to the
  left; Shift-Right then shrinks. Option-Shift-Left adds a word at a time.
- With a range selected, Left Arrow deselects and puts the insertion point at the start; Right Arrow at the end.

#### Selections in graphics

- Clicking an object selects it and shows handles for resizing (MacDraw). A range selection takes every object wholly
  inside the dragged rectangle; a discontinuous selection only those picked. Pixel selections show a moving dashed
  line ("marching ants", MacPaint).

#### Selections in arrays and tables

- Click a field to select it, or move into it with Tab or Return. To select part of a field, select the field, then
  click again; contents follow text or graphics rules.
- Click a column header to select the column; drag across headers for several; the same for rows.
- Tab cycles through fields in an application-set order, usually left to right then top to bottom; from the last
  field it goes to the first. A different order is allowed with good reason.
- Return selects the first field in the next row; with no rows, Return acts like Tab.

#### Editing text

- Text can be edited without menu commands.

#### Inserting text

- Click to place the insertion point and type; it moves right with each character. Multi-line text should word wrap:
  no word broken between lines.

#### Backspacing

- With an insertion point, Backspace deletes the character to the left; with a selection, deletes it (like Clear).
  The insertion point replaces what was deleted. Deleted characters don't go to the Clipboard; Undo restores them.

#### Replacing text

- Typing over a selection replaces it; the replaced characters don't go to the Clipboard; Undo restores them.

#### Intelligent cut and paste

- Selected words are highlighted without adjacent spaces.
- Cut: if the character left of the selection is a space, cut it too; otherwise, if the character to the right is a
  space, cut that.
- Paste: if the character left or right of the selection is part of a word, insert a space.
- Apply at each end that is a word. The selected range is not necessarily what is cut or pasted.
- Use it only with the full word definition above, not "anything between two spaces"; it applies to any selection of
  whole words, by double-click or range.

#### Editing fields

- Applications that only edit text in fields (dialogs) may offer less, but it must be upward-compatible with full
  editing. Continuum: (1) select the whole field and type, backspace, select and replace a substring, double-click a
  word; (2) Undo, Cut, Copy, Paste and Clear; (3) full intelligent cut and paste (TextEdit does not provide this;
  Toolbox detail).
- Perform edit checks: if a field takes only digits, alert on nondigits (for example that the letters l and O can't
  replace the numerals 1 and 0); or check when the user leaves the field (clicks elsewhere, or presses Return, Enter
  or Tab).

## What still holds

- Pointer shape shows what a click will do; never change it without a reason; a hot spot where the user expects.
- Show progress for long waits, as a proportion or time remaining, not only a busy pointer.
- Act on release; pressing alone does no more than clicking, except repeat controls.
- Double-click is only ever a shortcut, never the only way; at most three clicks.
- Bounded drags show where the drop will land and cancel when released outside.
- Enter, Tab, Return, Backspace and Escape mean the same everywhere; Escape never loses work.
- Modifiers are consistent: Shift extends, Ctrl/Cmd adds discontinuous items, Alt/Option moves by semantic units.
- Arrow keys move the caret or nudge, never scroll or move the pointer; Home, End and Page keys scroll without moving
  the caret.
- Select first, then act; selection is visible, immediate, harmless and undone by another selection.
- Text is edited the same way everywhere; word definitions and double-click agree.
- Tables: header click selects a column; Tab moves left to right, top to bottom, and wraps.
- Typing replaces the selection; deletes and replacements are undoable.
- Validate fields as typed or on leaving the field, with a message that says what to do.
- Not taken: one-button mouse, Caps Lock and Option character tables, Control reserved for macros, F1-F4 as edit
  keys, numeric keypad key codes, marching ants, the wristwatch and beachball.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1987-input-and-editing-01 | The pointing device is central; direct manipulation of on-screen objects | adapt | Pointer and keyboard both reach every action; keyboard reach owned by accessibility | principles, accessibility |
| 1987-input-and-editing-02 | Single-button mouse | leave | outside the desktop-only scope; hardware | interaction |
| 1987-input-and-editing-03 | Moving the pointer alone changes nothing but the pointer (and hover feedback) | adapt | Hover shows state only; nothing opens or moves on hover except tooltips | interaction, tooltip |
| 1987-input-and-editing-04 | The insertion point shows where typing goes; the I-beam shows where it will move | adopt | Native caret and text pointer | text-field |
| 1987-input-and-editing-05 | A pointer's hot spot is intuitive and must be over the target's hot zone | adapt | Whole visible shape is clickable; 28 px minimum target | interaction |
| 1987-input-and-editing-06 | Pointer shape shows what a click will do; never change it without a reason | adopt | Pointer cursor on clickable items, text cursor on fields, resize cursors on dividers | interaction |
| 1987-input-and-editing-07 | In a tool mode, the pointer reflects the current tool | adopt | | tool-page |
| 1987-input-and-editing-08 | Pointer set: arrow, I-beam, crosshair, plus, wristwatch, beachball | adapt | System cursors: default, text, crosshair, cell, progress | interaction |
| 1987-input-and-editing-09 | A busy pointer tells the user the system hasn't died | leave | superseded by the current HIG: reference/components/progress.md; inline progress, not a busy cursor alone | progress |
| 1987-input-and-editing-10 | Show elapsed progress as a proportion or time remaining, or both | adopt | Determinate bar with percent and time left where known | progress |
| 1987-input-and-editing-11 | Pressing shows intent; releasing completes | adopt | Actions fire on pointer up | interaction |
| 1987-input-and-editing-12 | Pressing alone does no more than clicking, except repeat areas | adopt | | interaction |
| 1987-input-and-editing-13 | The effect of a click is immediate and evident | adopt | Pressed state then result; waiting shows progress | interaction, motion |
| 1987-input-and-editing-14 | For a button, select on press and act on release | adopt | Pressed look on press; moving off before release cancels | interaction, button |
| 1987-input-and-editing-15 | Double-click time and distance set by the user | leave | outside the desktop-only scope; OS setting | interaction |
| 1987-input-and-editing-16 | Double-click is a shortcut: open an item, select a word | adopt | Double-click a row opens it; a visible Open action also exists | data-table |
| 1987-input-and-editing-17 | Double-clicking must never be the only way to perform an action | adopt | | interaction, accessibility |
| 1987-input-and-editing-18 | Each further click extends the previous; three clicks at most; extra clicks do nothing | adopt | | interaction |
| 1987-input-and-editing-19 | Pressing a repeat control equals repeated clicks | adopt | Stepper buttons | button |
| 1987-input-and-editing-20 | What a drag does depends on what is under the pointer at press | adopt | | interaction |
| 1987-input-and-editing-21 | A moved object drags as a whole or as an outline, redrawn at release | adapt | Drag preview of the item with the drop place marked (drag-and-drop.md) | interaction |
| 1987-input-and-editing-22 | Dotted drag outline | leave | superseded by the current HIG: reference/apple-foundations/drag-and-drop.md; a translucent preview | interaction |
| 1987-input-and-editing-23 | Outside a drag's bounds the preview disappears and release moves nothing | adopt | Invalid drop areas show no drop marker and cancel | interaction |
| 1987-input-and-editing-24 | Dragging past the edge autoscrolls or moves the item to another area | adopt | | interaction, data-table |
| 1987-input-and-editing-25 | Mouse-ahead: buffered actions are run later, ignored only to protect the user | adapt | Clicks during a pending action are not lost; a destructive repeat is blocked while busy | interaction |
| 1987-input-and-editing-26 | The keyboard is mainly for text entry; commands come from pointing | adapt | Every command also has keyboard reach; shortcuts for frequent ones | accessibility, menu |
| 1987-input-and-editing-27 | Enter, Tab, Return, Backspace, Clear and Escape are used consistently | adopt | | accessibility |
| 1987-input-and-editing-28 | Enter commits an area's input; dismisses dialogs and alerts | adapt | Enter submits a form or a form dialog (one key on PC keyboards) | form, popover-dialog |
| 1987-input-and-editing-29 | Tab moves to the next item in a sequence, after committing the current one | adopt | | accessibility, form |
| 1987-input-and-editing-30 | Return moves to the first field of the next row (carriage return) | adapt | In an editable grid Enter moves down a row; elsewhere Enter submits | data-table |
| 1987-input-and-editing-31 | Backspace deletes the selection or the character to the left, never into the Clipboard | adopt | | text-field |
| 1987-input-and-editing-32 | Never require the Clear key | adopt | No action needs a key that some keyboards lack | accessibility |
| 1987-input-and-editing-33 | Escape means "let me out of here": cancels a dialog, stops an operation | adopt | Escape closes popouts and dialogs; focus returns | popover-dialog |
| 1987-input-and-editing-34 | Escape moves back through a required series of dialogs | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; Escape closes, Back moves a step; no popout opens another | popover-dialog |
| 1987-input-and-editing-35 | Escape never loses valuable work or backs out of something costly to redo | adopt | Escape on a changed form asks to discard | popover-dialog |
| 1987-input-and-editing-36 | Escape during a long operation asks for confirmation first | adopt | | progress, popover-dialog |
| 1987-input-and-editing-37 | Use modifier keys consistently across programs | adopt | | accessibility, menu |
| 1987-input-and-editing-38 | Shift with the mouse extends a selection or constrains movement | adopt | Shift-click range in lists; Shift-drag constrains on a canvas | interaction, data-table |
| 1987-input-and-editing-39 | Caps Lock and Option character entry | leave | outside the desktop-only scope; OS keyboard input | text-field |
| 1987-input-and-editing-40 | Apple (Command) plus a key is a command | adapt | Ctrl on Linux and Windows, Cmd on macOS | menu |
| 1987-input-and-editing-41 | Control reserved for terminal sequences and user macros | leave | superseded by the current HIG: reference/components/menu.md; Ctrl is the command modifier off macOS | menu |
| 1987-input-and-editing-42 | Type-ahead: queue keystrokes typed while busy | adopt | Fields never drop input while saving | text-field |
| 1987-input-and-editing-43 | Ignore auto-repeat for shortcut commands | adopt | A held shortcut runs once | menu |
| 1987-input-and-editing-44 | Auto-repeat delay and rate set by the user | leave | outside the desktop-only scope; OS setting | accessibility |
| 1987-input-and-editing-45 | International keyboards follow ISO layout | leave | outside the desktop-only scope; hardware | accessibility |
| 1987-input-and-editing-46 | Arrow keys move the insertion point; with Shift they extend or shrink the selection | adopt | | text-field, interaction |
| 1987-input-and-editing-47 | In graphics, arrows nudge a selected object by one pixel or grid unit | adopt | | tool-page |
| 1987-input-and-editing-48 | Arrow keys never duplicate the scroll bars or move the pointer | adapt | In lists arrows move focus or selection and the view follows; they never scroll on their own | accessibility, data-table |
| 1987-input-and-editing-49 | Arrow keys don't replace the pointer; use them only when appropriate | adopt | | accessibility |
| 1987-input-and-editing-50 | In graphics, arrows never change the selection and modifiers never multiply them | adopt | | tool-page |
| 1987-input-and-editing-51 | Left and Right move a character, Up and Down a line | adopt | Native | text-field |
| 1987-input-and-editing-52 | Vertical moves keep the horizontal pixel position | adopt | Native | text-field |
| 1987-input-and-editing-53 | Treat empty documents one way, consistently | adopt | | text-field |
| 1987-input-and-editing-54 | Command-arrow moves the caret to the window edge, then a windowful | adapt | Platform keys: Ctrl/Cmd-Home and End move to the start and end | text-field |
| 1987-input-and-editing-55 | Option-arrow moves by the semantic unit (word, token, cell); same word definition as double-click | adapt | Ctrl-arrow (Alt-arrow on macOS) moves by word; native in fields | text-field |
| 1987-input-and-editing-56 | Avoid combinations of several modifiers; Shift plus one modifier is fine | adopt | Shortcuts use at most two modifiers | menu |
| 1987-input-and-editing-57 | Keys pressed together sit close together | adopt | | menu, accessibility |
| 1987-input-and-editing-58 | F1-F15 belong to the user; F1-F4 are Undo, Cut, Copy, Paste | leave | outside the desktop-only scope; period hardware | menu |
| 1987-input-and-editing-59 | Help key gives help; at least a useful help screen | adapt | F1 or "?" opens help or the shortcut list | menu |
| 1987-input-and-editing-60 | Del is forward delete; with a selection, same as Delete | adopt | | text-field |
| 1987-input-and-editing-61 | Home, End, Page Up, Page Down scroll without moving the caret or selection | adapt | Native in scrolling regions; in lists they move focus per WAI-ARIA | app-shell, data-table |
| 1987-input-and-editing-62 | Select the object first, then choose the operation | adopt | Toolbar and menu actions act on the selection | principles, data-table |
| 1987-input-and-editing-63 | There is always a visible cue for a selection, with immediate feedback | adopt | Selected state uses the accent | interaction, colour |
| 1987-input-and-editing-64 | Inverse video as the selection cue | leave | superseded by the current HIG: reference/apple-foundations/color.md; accent selection tint | colour |
| 1987-input-and-editing-65 | Selecting never alters the object and has no penalty; another selection undoes it | adopt | | interaction |
| 1987-input-and-editing-66 | Use the recognisable selection methods so apps are easy to learn | adopt | | interaction |
| 1987-input-and-editing-67 | Three object types: text, arrays (lists, tables, forms), graphics | adopt | | principles |
| 1987-input-and-editing-68 | Text is edited the same way wherever it appears | adopt | One text field component | text-field |
| 1987-input-and-editing-69 | Form fields have a definite linear order | adopt | DOM order is the tab order | form, accessibility |
| 1987-input-and-editing-70 | Click once to select | adopt | | interaction |
| 1987-input-and-editing-71 | Range selection: press at the anchor, drag with live feedback, release at the active end | adopt | | interaction, data-table |
| 1987-input-and-editing-72 | Scroll during a range drag to extend past one view | adopt | | data-table |
| 1987-input-and-editing-73 | Shift-click selects a range to the clicked point; inside the range it shrinks | adopt | | data-table |
| 1987-input-and-editing-74 | In graphics, Shift-click adds or removes single objects | adopt | | tool-page |
| 1987-input-and-editing-75 | In text and arrays, Command-click adds or removes pieces | adapt | Ctrl-click (Cmd on macOS) toggles rows in a list or table | data-table |
| 1987-input-and-editing-76 | Restrict operations that make no sense on a discontinuous selection | adopt | Disable actions that need one item when several are selected | data-table, button |
| 1987-input-and-editing-77 | The insertion point lands at the nearest character boundary; beyond line ends at the end | adopt | Native | text-field |
| 1987-input-and-editing-78 | Dragging more than half a character makes a range | adopt | Native | text-field |
| 1987-input-and-editing-79 | Double-click selects a word; drag on the second click selects by words | adopt | Native | text-field |
| 1987-input-and-editing-80 | The word definition (letters, digits, currency, commas between digits, apostrophes) | adopt | Native word boundaries; custom editors use Intl.Segmenter | text-field |
| 1987-input-and-editing-81 | In code, double-clicking a bracket selects the pair | adopt | Code editors only | text-field |
| 1987-input-and-editing-82 | A range extends by its own unit (characters or whole words) | adopt | Native | text-field |
| 1987-input-and-editing-83 | Shift-arrow moves the active end; the anchor stays | adopt | | text-field, data-table |
| 1987-input-and-editing-84 | Don't use Shift-arrow where the numeric keypad matters | leave | outside the desktop-only scope; period key codes | text-field |
| 1987-input-and-editing-85 | Mouse and keyboard selections are the same and extend each other | adopt | | interaction |
| 1987-input-and-editing-86 | Left or Right on a range collapses it to its start or end | adopt | Native | text-field |
| 1987-input-and-editing-87 | A selected graphic shows resize handles | adopt | Square handles, 1 px border | tool-page, shape |
| 1987-input-and-editing-88 | Marquee selection takes objects wholly inside the rectangle | adopt | | tool-page |
| 1987-input-and-editing-89 | Marching-ants pixel selection | leave | outside the desktop-only scope; paint programs | tool-page |
| 1987-input-and-editing-90 | Click a cell to select it, click again to edit its content | adopt | | data-table |
| 1987-input-and-editing-91 | Click a column header to select a column; drag headers for several | adapt | A header click sorts in this system; a column is selected from a header menu | data-table |
| 1987-input-and-editing-92 | Tab moves left to right then top to bottom, wrapping from last to first field | adapt | Tab follows reading order; focus leaves the form at the end instead of wrapping (browsers) | form, accessibility |
| 1987-input-and-editing-93 | Tab order may differ from screen order only for a good reason | adopt | Visual order equals keyboard order | accessibility |
| 1987-input-and-editing-94 | Return goes to the first field of the next row; else acts like Tab | adapt | Enter moves down in an editable grid only | data-table |
| 1987-input-and-editing-95 | Typing at the insertion point moves it right | adopt | Native | text-field |
| 1987-input-and-editing-96 | Multi-line text word-wraps; no word is broken | adopt | overflow-wrap only for unbreakable strings | text-field, typography |
| 1987-input-and-editing-97 | Backspace with a selection deletes it; Undo restores it | adopt | | text-field |
| 1987-input-and-editing-98 | Typing over a selection replaces it; Undo restores it | adopt | | text-field |
| 1987-input-and-editing-99 | Intelligent cut and paste handles spaces around words | adopt | Rich text editors only; native fields as the platform does | text-field |
| 1987-input-and-editing-100 | Use intelligent cut and paste only with the full word definition | adopt | | text-field |
| 1987-input-and-editing-101 | Minimal field editing must be upward-compatible with full editing | adopt | Every field supports select, replace, double-click word, Undo and clipboard | text-field |
| 1987-input-and-editing-102 | Check field input; alert on invalid characters as typed, or check on leaving the field | adapt | Validate on leaving the field or on submit, with an inline error that says what to do; no alert dialog | form, text-field, writing |
