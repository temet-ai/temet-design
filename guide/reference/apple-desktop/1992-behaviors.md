---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Macintosh Human Interface Guidelines (1992): Behaviors"
document: "Macintosh Human Interface Guidelines (1992)"
source: https://aresluna.org/ui-style-guides/Apple%20historic/Macintosh%20Human%20Interface%20Guidelines%20%281992%29.pdf
pdf_pages: "291-328"
printed_pages: "267-304"
chapters: [Behaviors]
read: in full
guide_pages: [principles, interaction, progress, motion, popover-dialog, button, accessibility, text-field, menu, data-table, form, writing, inline-message, app-shell, colour, typography]
---

# Macintosh Human Interface Guidelines (1992): Behaviors

## Chapter structure

Chapter 10 covers the "feel" of the interface: how the computer responds to the mouse and keyboard. Sections in
order: The Pointing Device (hot spot, pointer shapes, Table 10-1), Mouse Actions (clicking, double-clicking, pressing,
dragging), The Keyboard (character keys one by one, modifier keys, type-ahead and auto-repeat, international
keyboards, arrow keys with Table 10-2, function keys), Selecting (noun-verb, selection methods, Shift-click,
Command-click, selections in text, graphics, arrays and tables) and Editing Text (inserting, deleting, replacing,
intelligent cut and paste, editing fields). Figures are screen illustrations of each action (a button being
clicked, a word double-clicked, a dragged outline, selection handles, a marquee, column selection in an array) plus
two tables. Rules are prose with "should", "must never" and "always"; there are no Do/Don't captions.

## Rules

### Behaviors

#### The Pointing Device

- The pointing device is central to input; it makes direct manipulation possible. The standard device is the mouse,
  with one button. Moving the mouse without pressing only moves the pointer; most actions happen when the user
  positions the pointer over an object and presses and releases the button.
- The pointer shows where things happen; a separate insertion point shows where typed characters appear. In text, the
  pointer shows where the insertion point will move if the user clicks.
- Each pointer has a hot spot that must be over an object for a click to affect it; it should be intuitive (the tip
  of an arrow, the centre of crosshairs). Screen objects have a hot zone the hot spot must be within.
- The pointer changes shape only to give the user information, never randomly: to show what makes sense in an area or
  a mode, or what a press will do on the object under it. In a moded application it may take a different shape per
  mode.
- Table 10-1, pointers: Arrow (scroll bar, other controls, size box, title bar, close box, zoom box, menu bar,
  desktop); Crosshairs (drawing, shrinking or stretching graphic objects); I-beam (selecting and inserting text); Plus
  sign (selecting fields in an array); Wristwatch (a lengthy operation is in progress). Applications may add pointers
  for other contexts.
- During a lengthy operation when the user can only wait, the pointer may become a status indicator (the wristwatch),
  so the user knows the system is busy, not dead. If the operation will take longer than a few seconds, show an
  indicator of the estimated total time and the elapsed time, in absolute terms, as proportions, or both. The Finder's
  is a movable modal dialog box, telling the user they can switch to another application meanwhile (Figure 10-3).

#### Mouse Actions

- The basic actions are pointing, clicking, double-clicking, pressing and dragging. Moving changes only the pointer's
  location and shape. Pressing the button shows intent; releasing completes the action.
- Pressing by itself has no more effect than clicking, except in well-defined areas such as scroll arrows, where it
  repeats the click. Clicking an icon in the Finder selects it and no more.

#### Clicking

- A click is pressing and quickly releasing the button with the mouse still; if the mouse moves between down and up,
  it is a drag. Clicking selects an object, moves the insertion point, activates a button or turns on a control such
  as a checkbox.
- The effect of a click is immediate and evident. For a click that causes an action (a button), the selection is made
  when the button is pressed and the action takes place when it is released.

#### Double-Clicking

- Two clicks form a double click when close in time (set by the user in the Mouse control panel) and in place
  (usually within one or two pixels).
- Double-clicking is a shortcut (open an icon, select a word). It must never be the only way to perform an action:
  novices, children and people with some physical disabilities find it hard.
- With double- and triple-clicking, each click extends the one before (text: insertion point, word, then sentence or
  paragraph; graphics: object, then larger sets). Three clicks is the practical limit. If only single and double
  clicks are defined, a third click has no effect; if triple is defined, a fourth has no effect.

#### Pressing

- Pressing is holding the button with the mouse still. Pressing a menu title shows the menu. On some objects pressing
  repeats a click: clicking a scroll arrow scrolls one line, pressing it scrolls until release or the document's end.

#### Dragging

- Dragging is press, move, release; its effect depends on what is under the pointer at the press: selecting text,
  choosing a menu item, selecting a range, moving an object, shrinking or expanding an object.
- A dragged graphic object moves whole, or a dotted outline follows the pointer and the object is redrawn at the new
  place on release.
- The application may restrict movement to boundaries (a window's edges). Outside the boundary the outline stops
  drawing; releasing there leaves the object where it was; moving back in before release places it. Beyond a window's
  edge the application may scroll automatically or move the object to another window.

#### The Keyboard

- The keyboard's main use is entering text; it may also navigate. Keyboard navigation is always a shortcut for the
  mouse and never the only method.
- Two kinds of keys: character keys send characters; modifier keys, held down, change a character key or a mouse
  action.

#### Character Keys

- Letters, numbers, punctuation, the Space bar, and the nonprinting Enter, Tab, Return, Delete (Backspace), Clear and
  Escape keys. Their result depends on context, but use them consistently as below.

| Key | Role |
|---|---|
| Enter | Signals the user is through entering information in one area (a field in an array or table) when the application waits for a whole collection before processing. Dismisses a dialog or alert box when there is a default button. No effect while typing in a text document. |
| Tab | In text, moves the insertion point to the next tab stop. Elsewhere, moves to the next item in a sequence (cycling through fields); often enters the data first. |
| Return | In text, inserts a carriage return and moves to the start of the next line. In arrays, moves to the leftmost field one row down; may enter data first. Dismisses a dialog or alert box when there is a default button. |
| Delete (Backspace) | Removes the selection, or with no selection the character before the insertion point, without putting it on the Clipboard; like Edit > Clear. Option-Delete may delete the word containing the insertion point. |
| Forward Delete (Del) | Removes the character or selection after the insertion point. |
| Clear | Same as Edit > Clear. Not all keyboards have it: no application may require it. |
| Escape | "Let me out of here": the alternative to clicking Cancel in a dialog box; stops an operation in progress such as printing, the same as Command-period. |

- If an application must use a series of dialog boxes, Escape moves backward through them; avoid the series (see
  "Stacking Modal Dialog Boxes", page 192).
- Escape never backs the user out of an operation that would take extensive time or work to re-enter, and never loses
  valuable information. Pressed during a lengthy operation, it brings up a confirmation dialog box in case it was an
  accident (Figure 10-10).

#### Modifier Keys

- Shift, Caps Lock, Option, Command and Control. Not every keyboard has all of them. Use them consistently across
  applications.
- Shift: uppercase or the upper character; with the mouse, extends a selection or constrains movement (a rectangle
  tool draws squares).
- Caps Lock: latches (a soft switch on PowerBooks); Roman scripts only; uppercases letters only, so Shift is still
  needed for #, ? and other upper characters.
- Option: international characters and symbols (Option-4 ¢, Option-R ®, Option-G ©, Option-Shift-? ¿; Key Caps
  previews them); with the mouse modifies a click or drag, for example Option-drag copies the object to where it is
  dropped (Figure 10-11).
- Command: with a character key makes a keyboard equivalent (Chapter 4, page 128); some applications use it for other
  shortcuts (Command-Shift-3 saves a screen snapshot); can modify a click or drag.
- Control: for Control-key sequences in terminal emulators; otherwise reserved for user-defined macro shortcuts.

#### Type-Ahead and Auto-Repeat

- Keystrokes typed faster than the computer can process are queued (type-ahead), up to a limit that varies by
  computer.
- A held character key repeats after a delay; the user sets delay and rate in the Keyboard control panel. An
  application may ignore auto-repeated keystrokes, usually wise for Command-key menu equivalents, but be judicious
  because users find repeats useful.
- A held modifier acts as one press; a held modifier plus held character key acts as the modifier held while the
  character key is pressed repeatedly. Auto-repeat does not work during type-ahead.

#### International Keyboards

- U.S. layouts follow U.S. typewriters; others follow the ISO standard with different key labels.

#### Arrow Keys

- Arrow keys move the insertion point and, with Shift, extend or shrink selections. These are minimum rules; extend
  them in their spirit.
- Arrow keys never duplicate the scroll bars and never move the mouse pointer. Use them only where they suit the task
  (text and arrays have an insertion point that both mouse and arrows move).
- With a selection, Right Arrow or Left Arrow shrinks it to zero length and places the insertion point at the right or
  left edge, without moving the selection's location.
- In graphics, arrow keys may move the selected object by the smallest increment (one pixel or one grid unit) per
  keystroke. Graphics applications generally should not use arrows to change the selection or modifiers to multiply
  the movement (the Finder does use arrows to change the selection).

#### Moving the Insertion Point

- Left and Right move one character; Up and Down one line. Vertical movement keeps the horizontal position in screen
  pixels, not characters, snapping to the nearest character boundary on the new line, and stays as close as possible
  to the original horizontal position over successive moves.
- Empty documents: either they contain no characters (a click at the bottom puts the insertion point at the top; Down
  Arrow cannot enter the blank space) or they are a page of spaces (a click puts the insertion point where clicked;
  Down Arrow moves through the spaces). Pick one and be consistent throughout.

#### Using Modifier Keys With Arrow Keys

- Modifier-arrow combinations are shortcuts for mouse actions; never implement only the keyboard way without a mouse
  way. They may move the focus, extend a selection or move objects.
- Option and Command are semantic modifiers: Option enlarges the unit by one step, Command by another.

| Arrow key alone | With Option | With Command or Shift |
|---|---|---|
| Left Arrow: left one character | Left one word | To beginning of line |
| Right Arrow: right one character | Right one word | To end of line |
| Up Arrow: up one line | To start of paragraph | To top of window |
| Down Arrow: down one line | To end of paragraph | To bottom of window |

- If Option-Down Arrow cannot move further (no paragraph marker after the insertion point), map it to Down Arrow; at
  the end of the document play the system beep to draw attention to the insertion point.
- In arrays the unit is the cell: Option-Left Arrow enters the data and makes the cell to the left active; it does not
  change the data.
- Multiple-modifier combinations (Command-Option-Left Arrow) are discouraged; Shift plus one other modifier is fine
  for selecting. Keys pressed together should be close together, or some people cannot press them.
- In non-Roman script systems, Command-Left Arrow and Command-Right Arrow are reserved for switching keyboard script
  (Right to Roman, Left to the system script); Command-Shift-Left and -Right Arrow move to the line's start and end.
- Whenever a user action cannot be completed, give feedback: flash the menu bar or play a sound on the first instance,
  or show an alert box describing the situation and what can be done.

#### Function Keys

- F1 to F15 are defined by the user, not the application; F1 to F4 mean Undo, Cut, Copy and Paste where those
  commands exist.
- Six dedicated keys: Help, Del, Home, End, Page Up, Page Down.

| Key | Role |
|---|---|
| Help | Opens the application's help, same as Command-? (Command-/). Without full contextual help, provide a useful help screen. |
| Forward Delete (Del) | Removes the character after the insertion point; the insertion point stays put. Option-Forward Delete may delete the next larger unit. With a selection, same as Delete or Clear. Deleting more than one word ahead by keyboard makes users uncomfortable; they prefer selecting with the mouse. |
| Home | Scrolls to the top of the vertical scroll bar and left end of the horizontal one (a spreadsheet may differ). Does not move the insertion point or selection. |
| End | Scrolls to the bottom and right end (a spreadsheet may differ). Does not move the insertion point or selection. |
| Page Up | Same as clicking the upper gray region of the vertical scroll bar. Does not move the insertion point or selection. |
| Page Down | Same as clicking the lower gray region. Does not move the insertion point or selection. |

#### Selecting

- The user selects an object (noun) before choosing an operation (verb): the noun-verb paradigm, fundamental to the
  interface.
- There is always a visual clue to a selection (inverse video in black and white; darker icons and the user's
  highlight colour in colour) and always immediate feedback that the click had an effect.
- Selecting never alters the object and never commits the user; there is no penalty for a wrong selection. Any other
  selection, or a click outside, undoes it.
- Selection methods fall into recognizable groups; applications using them are easier to learn. Three object types
  are selected differently: text, lists or arrays, graphics. Each keeps its integrity in any context: a field in an
  array is part of the array when handled whole, and edited like any text inside.
- A block of text, from one field to a whole document, is a one-dimensional string, edited the same way everywhere.
  Arrays: one-dimensional are lists, two-dimensional are forms or tables (rows and columns of cells separated by
  lines). Form fields are always treated as in a well-defined linear order. Graphics are discrete objects, each
  selectable.

#### Selection Methods

- Selection by clicking: click an object once (icons and most things).
- Selection by dragging, always the same procedure: press at one corner (the anchor point); move in any direction
  with continuous feedback of what would be selected (text and arrays highlighted continuously, graphics a dotted
  rectangle); scroll if appropriate to extend beyond the window; release at the active end.

#### Changing a Selection With Shift-Click

- Shift-click extends a selection. In text or an array it always selects a range, with the click as the new endpoint;
  Shift-click inside the range makes it smaller.
- In arrays an alternative is allowed: the selection runs from the current, highlighted cell to the Shift-click,
  changing rather than extending; this works only where the active cell is always visible.
- Extended selections may cross the panes of a split window.
- Two extension methods: addition (adds text to the selection, either direction) and fixed-point (a fixed point,
  extend on either side; can end up shrinking). Addition is more flexible and more consistent. In both, a Shift-click
  inside a selection shortens it from the right to the click.
- In graphics, Shift-click adds an object or range without including objects in between (discontinuous selection);
  Shift-clicking an already selected object removes it.

#### Changing a Selection With Command-Click

- In text and arrays, a Shift-click selection always includes everything between anchor and active end; discontinuous
  selection there uses Command-click. Each piece is selected as if it were the whole selection but added; a piece
  already in the selection is removed.
- Not all applications support discontinuous selections and may restrict operations on them (a font change but no
  typing replacement, since it is unclear what would be replaced). Decide what makes sense and test with users.

#### Selections in Text

- Text must be selected and edited the same way wherever it appears. A text selection is a substring, zero characters
  to the whole block.
- The insertion point is a zero-length selection, set by clicking; it lands at the nearest character boundary; right
  of a line's last character it goes after it, left of the first it goes before it. It shows where typing or a paste
  goes, and moves right of each typed character.

#### Selecting With the Mouse

- Drag through text to select a range of characters, words, lines or paragraphs as the application defines; a range
  extends in its own unit (characters one at a time, words by whole words).
- Double-click selects a word; double-click then drag selects a range of words, highlighting whole words as the
  pointer moves.

#### Selecting Ranges

- A character range that coincides with words is treated as characters for extending and as words for intelligent
  cut and paste.
- A word (U.S., Canada and some other countries) is a continuous string of: letters; digits; nonbreaking spaces
  (Option-space or Command-space); currency symbols ($, ¢, £, ¥); percent signs; a comma between digits; a period
  before a digit; an apostrophe between letters or digits; a hyphen, but not Option-hyphen (–) or
  Option-Shift-hyphen (—). Double-clicking any other character selects only that character.
- Words: $123,456.78; shouldn't; 3 1/2 (nonbreaking space); .5%. More than one word: 7/10/6; blue cheese; "Wow!" (the
  quotation marks and exclamation point are not part of the word).
- In contexts such as programming, double-clicking a parenthesis, brace or bracket may select the pair and everything
  between ([x+y–(4*3)^(n–1)] by double-clicking [ or ]).

#### Selecting With the Arrow Keys

- Shift-arrow selects. Do not use Shift-arrow selection if the application relies on the numeric keypad (the keypad
  codes for +, *, / and = are the same); otherwise it works as follows.
- Shift-arrow moves the active end and selects the range it passes; with another modifier, the end moves by that
  modifier's unit (Option-Shift-Left Arrow selects the word left of the insertion point, like a double-click).
- A mouse selection is no different from an arrow-key one; Shift-Left or -Right Arrow extends a mouse selection.
- Shift-Left Arrow selects one character with the anchor on the right; each further press adds one to the left.
  Shift-Right Arrow then shrinks it in many applications, or extends to the right in others (addition method).
- Option-Shift-Left or -Right Arrow selects the whole word; each further press adds a word.
- With a block selected, any arrow key deselects; Left puts the insertion point at the start, Right at the end.

#### Selections in Graphics

- In object-based graphics, a click selects an object and brackets it with handles for stretching and shrinking.
- Two multiple selections: a range selection includes every object completely inside the dotted rectangle; a
  discontinuous selection includes only objects explicitly selected.
- In bitmap graphics a selection is shown by a moving dashed line (marquee, marching ants).

#### Selections in Arrays and Tables

- Click a field to select it, or move to it with Tab or Return. To select part of a field's contents, select the
  field, then click again; text and graphics rules apply inside.
- Select a column by clicking its header; drag across headers for several. Rows the same. Drag for a range of cells
  (Figure 10-26). Command-click adds fields to a discontinuous selection.
- Tab moves to the "next" field in an order the application sets, usually left to right then top to bottom; from the
  last field Tab wraps to the first; Shift-Tab goes back one. Another order is allowed for a good reason.
- Return selects the first field in the next row; Shift-Return goes up a row. Where rows make no sense, Return acts as
  Tab.

#### Editing Text

#### Inserting Text

- Click to place the insertion point and type; it moves right (or left, by language direction) with each character.
- Multiple-line text blocks support word wrap, never breaking in the middle of a word.

#### Deleting Text

- Delete removes a selection of one or more characters (like Clear), or the character before the insertion point;
  the insertion point takes the deleted text's place. Deleted characters do not go on the Clipboard, but Undo,
  chosen immediately, restores them.
- Option-Delete may delete the word containing the insertion point; document it if you do. Forward Delete deletes the
  character after the insertion point.

#### Replacing a Selection

- Typing with a selection replaces it; the replaced text does not go on the Clipboard, and Undo restores it.

#### Intelligent Cut and Paste

- Handles spaces between words (not for languages without spaces: Thai, Chinese, Japanese). Without it, cutting
  "only" and pasting it before "if" leaves a double space and "onlyif".
- When a word or range of words is selected, highlight the selection but not the adjacent spaces.
- On Cut, if the character before the selection is a space, cut it too; otherwise, if the character after is a space,
  cut that.
- On Paste, if the character left or right of the insertion point is part of a word (but not inside a word), insert a
  space.
- Apply these rules at whichever end of the selection is a word. The selected range may differ from what is cut and
  pasted by one space. Use intelligent cut and paste only with the book's definition of a word, not "anything between
  two spaces", for any selection of whole words however it was made.

#### Editing Fields

- An application that only has text entry fields (as in dialog boxes) may give less than full editing, but what it
  gives must be upward-compatible with full editing: select the whole field and type a new value, delete text,
  select a substring and replace it, double-click a word; Undo, Cut, Copy, Paste and Clear. (TextEdit and the Dialog
  Manager implement this; one line, Toolbox detail.)
- Intelligent cut and paste is optional (TextEdit lacks it).
- Even minimal editing performs edit checks: if a field takes only digits, alert the user when a nondigit is typed
  (the alert may remind that l and o are not 1 and 0). Or check when the user is done: when they click outside the
  field or press Return, Enter or Tab.

## What still holds

- Action on release: pressing selects or highlights, releasing acts; a press alone does no more than a click, except
  on repeat controls.
- Double-click is only ever a shortcut; every action has a single-click or menu path.
- The pointer changes shape only to inform; a busy state longer than a few seconds shows a progress indicator with
  time, not only a busy cursor.
- Keyboard roles: Return and Enter press the default button, Escape cancels and never loses work, Tab and Shift-Tab
  cycle fields in reading order and wrap.
- Noun then verb; selection is always shown at once, never changes the object, never commits the user.
- Shift-click selects a range in lists, tables and text; Command-click (Ctrl-click on other systems) adds or removes
  single items.
- The arrow, Option-arrow and Command-arrow text movement and Shift selection table is still the macOS text model.
- Arrow keys with a selection collapse it to the matching end; Home, End, Page Up and Page Down scroll without moving
  the selection.
- Delete and typing over a selection do not touch the clipboard and are undoable.
- Validate a field when the person leaves it, not with a modal alert on every keystroke.
- Not taken: the one-button mouse, the wristwatch cursor, inverse-video highlight, gray scroll regions, Clear key,
  Caps Lock latching, F1 to F4, control panels, keypad codes and the Script Manager.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1992-behaviors-01 | Direct manipulation through the pointer is the main input; the user points at an object, then says what to do with it. | adopt | | principles |
| 1992-behaviors-02 | Moving the pointer without pressing changes nothing but the pointer's position and shape. | adopt | Hover may show the hover state only; it never acts. | interaction |
| 1992-behaviors-03 | The pointer's hot spot is intuitive and each object has a hot zone it must be within. | adapt | The hot zone is the whole visible shape of the control, at least 28 px. | interaction |
| 1992-behaviors-04 | The pointer changes shape only to inform (what a press will do here or in this mode), never randomly. | adopt | Pointer for clickable things, text cursor over editable text, resize cursors on dividers. | interaction |
| 1992-behaviors-05 | Standard pointers: arrow for controls and chrome, I-beam for text, crosshairs for drawing, plus sign for array cells. | adapt | Use the platform cursors: default, pointer, text, crosshair, cell, col-resize; no custom bitmap cursors. | interaction |
| 1992-behaviors-06 | Show a busy pointer (wristwatch) during a short wait so the user knows the system is busy, not dead. | adapt | A busy cursor is not enough on its own; waiting shows progress in place (progress page). | progress, motion |
| 1992-behaviors-07 | An operation longer than a few seconds shows an indicator of estimated total and elapsed time, in absolute terms, proportions or both. | adopt | Determinate progress with time remaining where known. | progress |
| 1992-behaviors-08 | A long operation's progress may be a movable window so the user can keep working elsewhere. | adapt | Progress shows in place in the page or a non-blocking toast, not a modal box. | progress, popover-dialog |
| 1992-behaviors-09 | Pressing shows intent; releasing completes the action. | adopt | | interaction |
| 1992-behaviors-10 | Pressing alone has no more effect than a click, except where pressing repeats a click (scroll arrows, steppers). | adopt | | interaction |
| 1992-behaviors-11 | A click is press and release without moving; movement between them makes it a drag. | adopt | | interaction |
| 1992-behaviors-12 | The effect of a click is immediate and evident. | adopt | Pressed state on press; result shown at once. | interaction |
| 1992-behaviors-13 | For a button, the highlight is made on press and the action runs on release (releasing off the button cancels). | adopt | | interaction, button |
| 1992-behaviors-14 | A double click is two clicks close in time (user-set) and within one or two pixels. | adopt | Use the platform's double-click event; no custom timing. | interaction |
| 1992-behaviors-15 | Double-clicking is a shortcut and must never be the only way to perform an action. | adopt | Opening a row by double-click also has a button, link or Enter. | interaction, accessibility |
| 1992-behaviors-16 | Each further click extends the previous one (insertion point, word, line or paragraph); three clicks is the practical limit and an undefined extra click does nothing. | adopt | Text fields keep the platform's click, double-click and triple-click. | text-field |
| 1992-behaviors-17 | Pressing a menu title shows the menu. | adapt | Menus open on click (press and release) and stay open; press-drag-release also chooses. | menu |
| 1992-behaviors-18 | Pressing a repeat control (scroll arrow) repeats its click until release or the end. | adopt | Steppers and scroll buttons repeat while held. | interaction |
| 1992-behaviors-19 | Dragging selects ranges, chooses menu items, moves objects and resizes them; what happens depends on what was under the pointer at the press. | adopt | | interaction |
| 1992-behaviors-20 | A dragged object moves whole or as an outline that follows the pointer, and is redrawn at the drop point. | adapt | The current HIG's drag image and drop target highlight replace the dotted outline: reference/apple-foundations/drag-and-drop.md. | interaction |
| 1992-behaviors-21 | Dragging may be bounded; outside the bound the outline stops showing, a release there leaves the object in place, and moving back in restores the drop. | adopt | Show no drop target outside valid areas; dropping there cancels. | interaction |
| 1992-behaviors-22 | Dragging past a scrolling area's edge scrolls it automatically, or can move the object to another window. | adopt | | interaction |
| 1992-behaviors-23 | The keyboard's main job is text; keyboard navigation is a shortcut for the mouse and never the only way. | adapt | Every action is reachable both by pointer and by keyboard; neither is the only way (accessibility page owns keyboard reach). | accessibility |
| 1992-behaviors-24 | Use Enter, Tab, Return, Delete, Clear and Escape consistently as the book defines them. | adopt | | accessibility, interaction |
| 1992-behaviors-25 | Enter signals the user is done entering a field or collection of data that is processed as a whole. | adopt | Enter commits a table cell or inline edit. | data-table, text-field |
| 1992-behaviors-26 | Return and Enter dismiss a dialog or alert by pressing its default button, when there is one. | adopt | Return presses the primary button. | button, popover-dialog |
| 1992-behaviors-27 | Enter has no effect while typing in a text document. | adapt | In a multi-line text area Return inserts a line; it does not submit. | text-field |
| 1992-behaviors-28 | Tab moves to the next item in a sequence and often enters the data first. | adopt | | accessibility, form |
| 1992-behaviors-29 | Return in an array moves to the leftmost field one row down, entering data first. | adopt | Grid-editing tables only. | data-table |
| 1992-behaviors-30 | Delete removes the selection or the character before the insertion point, without putting it on the Clipboard; it acts like Clear. | adopt | Platform text behaviour; not restyled. | text-field |
| 1992-behaviors-31 | Option-Delete may delete the word containing the insertion point; document it if implemented. | adopt | Platform text behaviour. | text-field |
| 1992-behaviors-32 | Forward Delete removes the character or selection after the insertion point. | adopt | | text-field |
| 1992-behaviors-33 | The Clear key equals Edit > Clear; no application may require it. | leave | outside the desktop-only scope; a key most current keyboards lack. | text-field |
| 1992-behaviors-34 | Escape means "let me out of here": it equals Cancel in a dialog and stops an operation in progress, like Command-period. | adopt | Escape closes a dialog or popover and focus returns. | popover-dialog |
| 1992-behaviors-35 | In an unavoidable series of dialogs, Escape steps backward; avoid such series. | adapt | No popout opens another; a multi-step flow is one dialog with Back. | popover-dialog |
| 1992-behaviors-36 | Escape never discards work that is costly to re-enter and never loses valuable information. | adopt | Escape on a dialog with unsaved input asks first. | popover-dialog |
| 1992-behaviors-37 | Escape pressed during a lengthy operation asks for confirmation before stopping it. | adopt | | popover-dialog, progress |
| 1992-behaviors-38 | Use modifier keys consistently across applications. | adopt | | accessibility |
| 1992-behaviors-39 | Shift with the mouse extends a selection or constrains movement (a rectangle tool draws squares). | adopt | | interaction |
| 1992-behaviors-40 | Caps Lock latches and affects only letters; Option types international characters and symbols (Option-4 ¢, Option-R ®, Option-G ©). | leave | outside the desktop-only scope; keyboard hardware and OS input, not drawn by the system. | accessibility |
| 1992-behaviors-41 | Option-drag copies an object instead of moving it. | adapt | Option-drag on macOS, Ctrl-drag on Windows and Linux, as the platform defines. | interaction |
| 1992-behaviors-42 | Command plus a character key is a keyboard equivalent, not a character; Command may modify a click or drag. | adopt | Ctrl on Windows and Linux. | menu |
| 1992-behaviors-43 | Control is reserved for terminal sequences and user-defined macros. | leave | outside the desktop-only scope; a 1992 Mac key assignment that other platforms use for shortcuts. | menu |
| 1992-behaviors-44 | Keystrokes typed during a busy period are queued (type-ahead) and not lost. | adopt | Input stays responsive; typed text is never dropped. | text-field |
| 1992-behaviors-45 | An application may ignore auto-repeated keystrokes, usually for Command-key equivalents, but judiciously. | adopt | Held shortcut keys do not fire a destructive command repeatedly. | menu |
| 1992-behaviors-46 | A held modifier acts as one press; auto-repeat does not run during type-ahead. | leave | outside the desktop-only scope; OS keyboard handling. | accessibility |
| 1992-behaviors-47 | U.S. layouts follow typewriters; others follow ISO. | leave | outside the desktop-only scope; hardware. | accessibility |
| 1992-behaviors-48 | Arrow keys move the insertion point and, with Shift, extend or shrink a selection. | adopt | | text-field, accessibility |
| 1992-behaviors-49 | Arrow keys never duplicate the scroll bars or move the mouse pointer. | adapt | Arrows move focus or selection within a list, grid or menu; a scrolling area with no focusable items may scroll with arrows as the platform does. | accessibility |
| 1992-behaviors-50 | Use arrow keys only where they suit the task (text, arrays, lists). | adopt | | accessibility |
| 1992-behaviors-51 | With a selection, Left or Right Arrow collapses it to the left or right edge. | adopt | | text-field |
| 1992-behaviors-52 | In graphics, arrows nudge the selected object by the smallest increment (one pixel or grid unit) and do not change the selection. | adopt | Canvas tools only. | interaction |
| 1992-behaviors-53 | Vertical insertion-point movement keeps the horizontal pixel position across lines. | adopt | Platform text behaviour. | text-field |
| 1992-behaviors-54 | Treat empty documents one way throughout (no characters, or a page of spaces). | adopt | | text-field |
| 1992-behaviors-55 | Never provide a keyboard combination without a mouse way to do the same action. | adopt | | accessibility |
| 1992-behaviors-56 | Option and Command are semantic modifiers: Option moves by word or paragraph, Command to line start or end or window top or bottom (Table 10-2). | adapt | Follow the platform text model: Option and Command on macOS, Ctrl and Home or End on Windows and Linux. | text-field |
| 1992-behaviors-57 | When a modifier-arrow move cannot go further, act as the plain arrow, and beep at the document's end. | adapt | Do nothing at the end; no sound. | text-field |
| 1992-behaviors-58 | In arrays, Option-arrow enters the data and moves to the neighbouring cell without changing data. | adapt | Arrow keys move the active cell in a grid-editing table; no Option needed. | data-table |
| 1992-behaviors-59 | Avoid combinations of several modifiers; Shift plus one other is fine; keys pressed together should be close together. | adopt | | accessibility, menu |
| 1992-behaviors-60 | Command-Left and Command-Right Arrow switch keyboard script in non-Roman systems. | leave | outside the desktop-only scope; OS input switching. | text-field |
| 1992-behaviors-61 | When an action cannot be completed, give feedback: flash the menu bar or play a sound, or an alert saying what can be done. | adapt | Say why in place (an inline message or a disabled control with a tooltip); no beep or flash. | writing, inline-message |
| 1992-behaviors-62 | F1 to F15 belong to the user; F1 to F4 are Undo, Cut, Copy and Paste. | leave | outside the desktop-only scope; period keyboard assignment. | menu |
| 1992-behaviors-63 | The Help key and Command-? open the application's help; without contextual help, provide a useful help screen. | adapt | A Help menu or help link reachable from the top bar; the shortcut follows the platform. | app-shell, menu |
| 1992-behaviors-64 | Deleting more than one word ahead by keyboard makes users uneasy; they prefer to select with the mouse. | adopt | | text-field |
| 1992-behaviors-65 | Home and End scroll to the top or bottom of the document and do not move the insertion point or selection. | adopt | In a non-editable scrolling region. | accessibility |
| 1992-behaviors-66 | Page Up and Page Down scroll by a windowful and do not move the insertion point or selection. | adopt | | accessibility |
| 1992-behaviors-67 | Noun-verb: the user selects an object, then chooses an operation. | adopt | Toolbars and menus act on the current selection. | principles |
| 1992-behaviors-68 | There is always a visual clue to a selection and immediate feedback that the click had an effect. | adapt | The selected state's look (accent background) from the interaction and colour pages replaces inverse video. | interaction, colour |
| 1992-behaviors-69 | Selecting never alters the object and never commits the user; any other selection or a click outside undoes it. | adopt | | interaction |
| 1992-behaviors-70 | Use the standard, recognizable selection methods per object type: text, lists and arrays, graphics. | adopt | | interaction |
| 1992-behaviors-71 | A field in a table is handled as part of the table when whole, and edited like any text inside. | adopt | | data-table |
| 1992-behaviors-72 | Text is edited the same way wherever it appears, from a one-line field to a document. | adopt | One text-field behaviour everywhere. | text-field |
| 1992-behaviors-73 | Form fields are always in a well-defined linear order. | adopt | Tab order follows reading order. | form, accessibility |
| 1992-behaviors-74 | Select one object with a single click. | adopt | | interaction |
| 1992-behaviors-75 | Drag selection: press at the anchor point, see continuous feedback of what will be selected, release at the active end; scroll to extend beyond the view. | adopt | | interaction, data-table |
| 1992-behaviors-76 | Shift-click selects a range in text and arrays from the anchor to the click; inside the range it shrinks. | adopt | Lists and tables with multi-select. | data-table |
| 1992-behaviors-77 | In arrays the selection may instead run from the visible active cell to the Shift-click. | adopt | Only where the active cell is always shown. | data-table |
| 1992-behaviors-78 | Extended selections can cross the panes of a split window. | adopt | | data-table |
| 1992-behaviors-79 | Prefer the addition method of extending text selections over the fixed-point method. | adapt | Use the platform's text selection model; do not reimplement it. | text-field |
| 1992-behaviors-80 | In graphics, Shift-click adds or removes objects without selecting those in between. | adopt | Canvas tools only. | interaction |
| 1992-behaviors-81 | In text and arrays, Command-click adds a discontinuous piece; Command-clicking a selected piece removes it. | adapt | Command-click on macOS, Ctrl-click on Windows and Linux. | data-table |
| 1992-behaviors-82 | Restrict operations that make no sense on a discontinuous selection, and test with users. | adopt | Disable bulk actions that cannot apply to all selected rows. | data-table |
| 1992-behaviors-83 | The insertion point is a zero-length selection placed at the nearest character boundary; past a line's end it goes after the last character. | adopt | | text-field |
| 1992-behaviors-84 | Dragging through text selects a range in the unit it started in (characters or whole words); double-click-drag selects by words. | adopt | | text-field |
| 1992-behaviors-85 | Word definition: letters, digits, nonbreaking spaces, currency symbols, percent, comma between digits, period before a digit, apostrophe between letters or digits, hyphen; other characters select alone. | adopt | Platform word-break rules. | text-field |
| 1992-behaviors-86 | Double-clicking a bracket may select the bracketed expression (programming contexts). | adopt | Code editors only. | text-field |
| 1992-behaviors-87 | Don't use Shift-arrow selection if the application relies on the numeric keypad. | leave | outside the desktop-only scope; 1992 keypad key codes. | text-field |
| 1992-behaviors-88 | Shift-arrow moves the active end and selects what it passes; Option-Shift-arrow selects by word. | adopt | | text-field |
| 1992-behaviors-89 | A mouse selection and a keyboard selection are the same and either can extend the other. | adopt | | text-field, accessibility |
| 1992-behaviors-90 | With a block selected, an arrow key deselects; Left goes to its start, Right to its end. | adopt | | text-field |
| 1992-behaviors-91 | A selected graphic object shows handles for stretching and shrinking. | adopt | Square handles, 1 px border. | interaction |
| 1992-behaviors-92 | A drag rectangle selects every object completely inside it; a discontinuous selection selects only those picked. | adopt | | interaction |
| 1992-behaviors-93 | A bitmap selection is shown by a moving dashed line (marquee). | adapt | A dashed 1 px outline; the marching animation stops under reduced motion. | interaction, motion |
| 1992-behaviors-94 | Click a field to select it, or move to it with Tab or Return; click again to select inside it. | adopt | | data-table |
| 1992-behaviors-95 | Select a column or row by clicking its header; drag across headers for several. | adapt | Header click sorts in this system's tables; column selection only in grid-editing tables, through a header checkbox or menu. | data-table |
| 1992-behaviors-96 | Command-click selects discontinuous fields in a table. | adopt | Ctrl-click off macOS. | data-table |
| 1992-behaviors-97 | Tab cycles fields left to right then top to bottom, wrapping from the last to the first; Shift-Tab goes back. | adopt | Within a dialog Tab wraps; on a page it moves on to the next region. | accessibility, form |
| 1992-behaviors-98 | Return goes to the first field of the next row and Shift-Return up a row; where rows mean nothing Return acts as Tab. | adapt | Return in a form submits through the primary button, not Tab; grid tables keep the row rule. | form, data-table |
| 1992-behaviors-99 | Typing inserts at the insertion point, which moves with each character in the language's direction. | adopt | | text-field |
| 1992-behaviors-100 | Multiple-line text blocks wrap words, never breaking inside a word. | adopt | | text-field, typography |
| 1992-behaviors-101 | Deleted or typed-over text does not go on the Clipboard and Undo restores it immediately. | adopt | | text-field |
| 1992-behaviors-102 | Intelligent cut and paste: cut one adjacent space with a word, add a space on paste beside a word; highlight the word but not its spaces. | adopt | Platform behaviour where it exists; not for languages without spaces. | text-field |
| 1992-behaviors-103 | Text entry fields support at least: select all and replace, delete, select a substring and replace, double-click a word, Undo, Cut, Copy, Paste and Clear. | adopt | Native inputs give this; never block paste. | text-field |
| 1992-behaviors-104 | Check field input: alert on an invalid character, or check when the user leaves the field (click elsewhere, Return, Enter or Tab). | adapt | Validate on leaving the field and show an inline message under it, not an alert per keystroke. | form, text-field, writing |
