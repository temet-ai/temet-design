---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "NeXTSTEP User Interface Guidelines (Release 3, 1993): Chapter 3: User Actions: The Keyboard and Mouse"
document: nextstep-1993
chapters:
  - "Chapter 3: User Actions: The Keyboard and Mouse"
source: https://aresluna.org/ui-style-guides/NeXT/NeXTSTEP%20User%20Interface%20Guidelines%20(1993).pdf
pages: PDF pages 35-64 (printed pages 21-50; PDF 36-64 are printed 22-50)
read: in full
---

# Chapter 3: User Actions: The Keyboard and Mouse (NeXTSTEP 1993)

## What it covers
How keyboard and mouse input works and how an application should handle it. Sections in order: How the Keyboard and Mouse
Work (the keyboard, the mouse, selection), Implementing Special Keys (special characters, special Command combinations,
choosing keyboard alternatives), Implementing Mouse Actions (clicking, multiple-clicking, dragging, pressing, modifier
keys), Managing the Cursor, and Implementing Selection (including the modified arrow keys).

## Principles
- In general the keyboard is needed only to enter text. The mouse is used for everything else (controls, selection).
  Many operations can also be done from the keyboard for convenience.
- Keyboard alternatives are alternatives: every one must match a mouse operation on screen.
- Complex mouse actions are best remembered when they grow naturally out of simpler ones.
- A click gives immediate graphic feedback; an action that can be changed of mind acts on release.
- The application must never move the selection out of the user's view.

## Rules and values
### (Chapter introduction)
- Users instruct the computer through the mouse (or comparable pointing device) and keyboard.
- The keyboard is the only way to reach some computer-wide functions, such as turning the power on and off.

### How the Keyboard and Mouse Work
- This section describes use of the keyboard and mouse and how the user selects with them.

### The Keyboard
- A NeXTSTEP keyboard resembles a typewriter with usual keys in traditional places, plus Command, Alternate, Control and
  Help keys and a calculator-style numeric keypad. Figure 3.1 (unnumbered): the keyboard with system control keys,
  modifier keys, arrow keys, numeric keypad. Each key's behaviour is in the User's Guide.

### Modifier Keys
- Shift, Command, Alternate, Control and Help are modifier keys: they change the effect of a keyboard or mouse action
  (Shift-3 yields #; Command-c issues Copy). Modifier keys alone generate no characters.
- The user holds the modifier down while pressing the key or doing the mouse action. More than one may be used at once
  (Command-Shift-C).
- Shift: uppercase on letter keys, the upper character on two-character keys.
- Alternate: produces an alternate character, generally special characters used infrequently.
- Control: produces ASCII control characters. Tab is Control-i, Return is Control-m, backspace (Shift-Delete) is the same
  as Control-h.
- Command: chooses commands from the keyboard. The user presses Command with the character shown in the menu next to the
  command (Command-c chooses Copy).
- Help: does not modify keystrokes; used only to modify mouse actions (Help-click).

### Keyboard Alternatives
- It is often appropriate to give keyboard alternatives to the mouse, at least for common operations, because many users
  find the keyboard faster.
- A keyboard alternative is a single keystroke modified by the Command key (and possibly another modifier).
- The Command key is required so that keystrokes that give commands are clearly separated from those that enter data.
- They are most often used for menu commands; also permitted in a panel's buttons and pull-down lists.
- They need not have their representation on screen: shortcuts for menu commands and panel buttons work even if the menu
  or panel is hidden.
- Programming note: the Application Kit Text object handles keyboard input and turns keyboard alternatives into clicks on
  the associated control; the programmer chooses the alternatives and sets them in Interface Builder. Handle keyboard
  input yourself only if the application does not use the Text object.

### The Mouse
- The mouse moves the cursor; the user places the cursor over an object and presses a button to make something happen. The
  mouse is the essential tool of a graphical interface.
- Only two things can be done with it: move it to position the cursor (the standard arrow points to the object touched
  by its tip) and press and release the buttons.
- The NeXT mouse has two buttons, left and right. Initially they work alike; Preferences can differentiate them.
- Four basic operations derive from these: clicking, multiple-clicking, dragging, pressing.

### Clicking
- Click: position the cursor over an object, press and release a button. Usually the mouse does not move and the button is
  released quickly, but timing generally is not important; what matters is the object under the cursor at press and release.
- A click picks an object or a location. On a window it brings it to the front and may make it receive keyboard characters.
  On a menu command, button or other control it performs the control's action. In text it selects the insertion point. In
  a graphics editor it may select the location for a Paste.

### Multiple-Clicking
- Double-click: press and release twice in quick succession on one object. The second press must come within a short
  interval of the first or it counts as two clicks; the cursor must not move significantly in the interval.
- The user sets the maximum interval in Preferences.
- Triple-click: three rapid presses and releases, with the same constraints on interval and cursor distance between the
  first and last click.
- Programming note: Application Kit controls turn recognised mouse actions into the programmed result; the Text object
  handles clicks, double-clicks, triple-clicks and dragging. Custom controls and content areas need their own code.

### Dragging
- Drag: press a button and move the mouse while it is down.
- In general every drag implies a click (dragging a window also brings it to the front). Sometimes it is right to separate
  the two (see "When Dragging Shouldn't Imply Clicking").

### Pressing
- Press: put the cursor over an object, press a button and hold it for a period. An object is "pressed" rather than
  "clicked" if releasing too soon would cut the action short.
- Controls that respond to pressing act immediately on the press; they do not wait for the release.

### Mouse Responsiveness
- Cursor movement is not one-to-one with mouse movement: rapid movements move the cursor farther than slow ones.
- Users set the mouse scaling in Preferences.

### Left and Right Orientation
- At start both buttons work identically for clicking, dragging and pressing.
- Preferences can enable one button (left or right) for the single function of bringing the main menu to the cursor; that
  button then has only that function and the other is used for ordinary mouse operations.

### Selection
- Users select graphical objects by clicking and dragging. Selectable things: windows; tools in a palette; cells in a
  matrix or fields in a form; icons in a file viewer; items in a list (files, mail messages); characters in editable
  text; graphical elements of editable artwork.
- Selecting picks an object out and distinguishes it from others of the same type. It does not change the object. Most
  selections pick a target for a later targeted action.
- If users may insert material they can select locations for insertion as well as displayed objects (for example the
  point where new typing appears).
- The rules are described mostly for editable material but often carry over to other selection.
- Programming note: the Text object and browser provide nearly all these mechanisms; the exception is discontinuous
  selection in the Text object. Selectable custom data must implement selection itself.

### Dragging to Select
- Dragging selects everything in the range between the anchor point (cursor position when the button went down) and the
  end point (cursor position when it is released). What "everything in the range" means depends on the material (see "The
  Range that Dragging Should Select").

### Clicking to Select
- If anchor and end point are substantially the same (a click) the action may select the item under the cursor or only the
  location (in a graphics editor a click can select a figure or a place to insert one).
- In text a click always selects a location, the insertion point, where typing goes. It is normally a blinking vertical
  bar between characters.
- Clicking on a character moves the insertion point to the nearest character boundary. Clicking in a margin or an empty
  area puts it next to the nearest character in series.

### Multiple-Clicking to Select
- A single click in text selects only an insertion point; multiple-clicking selects characters already there. A
  multiple-click always selects a linguistically meaningful unit.
- Normally double-click selects a word and triple-click selects a paragraph (all text between return characters).
- Dragging from a multiple-click selects further units of the same type: after double-clicking a word, dragging selects
  every other word even partially inside the range between anchor and end point.

### Extending the Selection
- Normally pressing the button to start a new click or drag cancels the current selection in favour of the new one.
- With the Alternate or Shift key held, the current selection is extended, not cancelled.

### Continuous Extension
- Alternate-click or Alternate-drag makes a new selection that continues the previous one: it includes the previous
  selection and everything between it and the cursor at release. Alternate is thus an alternative to dragging: click for
  the anchor, hold Alternate, click for the end point.
- If the previous selection is a range, Alternate-click and Alternate-drag move the edge of the selection nearest the
  cursor at press to the cursor position at release. Alternate-click outside a selected range extends the range to the click.
  Alternate-click inside a range moves the nearest edge to the click.
- Figure: a list Blue, Brown, Green, Indigo, Mauve, Orange, Red, Violet, Yellow shown as initial selection, after
  Alternate-clicking on Violet, and after Alternate-clicking on Orange.
- If the current selection came from a multiple-click, Alternate extends it as dragging would. Double-click a word, hold
  Alternate, click another word: the selection covers both and all between.

### Discontinuous Extension
- Shift adds to or subtracts from the selection. Additions need not continue the current selection, so discontinuous
  selections can result. Common for editable graphics, icons and list items; usually not implemented for normal text.
- To add: click and drag as usual with Shift held; new material is selected and the previous selection stays. Figure:
  initial selection, Shift-dragging from Mauve to Violet, Shift-dragging from Brown to Orange.
- To subtract: hold Shift while clicking or dragging over the current selection. The user can select, deselect and select
  again while Shift stays down.
- Shift-dragging either selects or deselects, never both, decided by the item under the cursor at press: if not selected,
  it selects that item and everything dragged over and does not deselect anything already selected; if selected, it
  deselects that item and any selected material dragged over and does not add unselected material.

### How the Arrow Keys Affect a Text Selection
- In text, arrow keys position the insertion point or, with Alternate, alter the selection. They work only relative to the
  current selection (the mouse can select anywhere). Descriptions assume the current selection is a range.
- The arrow keys have nothing to do with the cursor, which only mouse movement controls.
- Left arrow: insertion point one character before the start of the selection. Right arrow: one character beyond the end.
  They move to the previous or next line if needed.
- Up arrow: insertion point one line above the start of the selection. Down arrow: one line below the end. When moving
  line to line the insertion point keeps about the same distance from the left margin; it sits at the end of a line that is
  shorter, and returns to the original distance on a line long enough.

### Implementing Special Keys
- Describes how to handle special keys and key combinations, including keyboard alternatives.

### Special Character Keys
- Return: moves the insertion point or prompt to the start of the next line. In a text field or form, Return tells the
  application the data is ready for processing.
- Enter: like Return, signals data ready; need not move the insertion point. Enter can also be produced with Command-Return.
- Delete: removes the preceding character in text or deletes the current selection. Shift-Delete generates backspace,
  which moves the insertion point back one character; in most applications backspace does what Delete does.
- Tab: moves forward to the next tab stop or next text field in sequence. Shift-Tab moves backward.
- Arrow keys: move the symbol that tracks where the user is writing (the insertion point). Behaviour is in the arrow key
  sections of this chapter.
- Esc: for UNIX compatibility it completes file names. It should not be used any other way in the interface.

### Handling Arrow Characters
- Arrow keys generate the same character codes as the Symbol font's arrow characters, so text objects should check which
  key made the character. Arrow keys never produce visible arrows. When a non-arrow key (perhaps with Alternate) produces
  an arrow character code it should produce a visible arrow, not arrow-key function. Example: Alternate-F produces a visible
  left arrow symbol instead of moving the insertion point one character left.

### Special Command-Key Combinations
These combinations cannot be used for other functions.

| Combination | Effect |
|---|---|
| Command-. (period) | Lets users abort the current operation in the active application. The Application Kit supports it but an application must ask for it. |
| Command-space | File name completion. Where a file name may be typed (such as an Open panel) it displays as many characters as match all possible file names in the directory; if the user types enough to identify a file then presses space with Command down, the remaining characters fill in. In many applications Esc also completes file names. |
| Command-Shift (keyboards without Caps Lock) | Equivalent of Caps Lock, only if Shift is released before another key is pressed. |
| Command-Return | Same as Enter. |
| Command-volume down | Turns the speaker off and on (volume down is a system control key). |
| Command-Left Alternate-~ | On systems with only one Command key: generates an NMI (nonmaskable interrupt), bringing up the NMI mini-monitor window. |
| Command-Command-~ | Generates an NMI on systems with two Command keys. |
| Command-~ (right Command key only, two-Command keyboards) | Shows a panel with the choice of restarting, turning power off, or canceling. |
| Command-Alternate-* (lower-left Command and Alternate keys with the keypad * key) | Immediate reset that reboots the machine; no panel or monitor lets the user cancel. |

- These Command combinations are not keyboard alternatives because they match no on-screen object.

### Choosing Keyboard Alternatives
- Until the user chooses otherwise, applications should follow the guidelines below. Users can change the alternatives for
  all applications at once in Preferences; an application is also encouraged to let the user choose and change its
  keyboard alternatives in its own Preferences panel.
- The guidelines form three groups: reserved, required and recommended.

### Reserved Keyboard Alternatives
- These must be used for the listed commands and cannot be used for any others. If the application implements the
  function it must provide both the command and the alternative. Example: an application that opens files must have an
  Open command with Command-o; one that does not open files has no Open command and must not use Command-o.

| Keyboard alternative | Command | Menu |
|---|---|---|
| Command-? | Help | Info menu |
| Command-a | Select All | Edit menu |
| Command-c | Copy | Edit menu |
| Command-h | Hide | main menu |
| Command-n | New | Document menu |
| Command-o | Open | Document menu |
| Command-p | Print | main menu |
| Command-q | Quit | main menu |
| Command-s | Save | Document menu |
| Command-v | Paste | Edit menu |
| Command-w | Close Window | Windows menu |
| Command-x | Cut | Edit menu |
| Command-z | Undo | Edit menu |

### Required Keyboard Alternatives
- These must be used if the application implements the command (a Find panel must have Command-f). An application without
  the function can use the key for something else, but to keep consistency it is strongly recommended to first try
  characters not on this list.

| Keyboard alternative | Command | Menu |
|---|---|---|
| Command-= (OCR unclear, PDF page 49) | Define in Webster | Services menu |
| Command-; | Check Spelling | Edit menu |
| Command-b | Bold (Unbold) | Font menu |
| Command-d | Find Previous | Find menu |
| Command-e | Enter Selection | Find menu |
| Command-f | Find Panel | Find menu |
| Command-g | Find Next | Find menu |
| Command-i | Italic (Unitalic) | Font menu |
| Command-t | Font Panel | Font menu |
| Command-C (capital) | Colors | varies |

### Recommended Keyboard Alternatives
- These must be used for a command if the command has a keyboard alternative at all; if not, the key may be used for
  another command. Example: if Copy Ruler has no alternative, Command-1 can be used for something else.

| Keyboard alternative | Command | Menu |
|---|---|---|
| Command-1 | Copy Ruler | Text menu |
| Command-2 | Paste Ruler | Text menu |
| Command-3 | Copy Font | Font menu |
| Command-4 | Paste Font | Font menu |
| Command-j | Jump to Selection | Find menu |
| Command-m | Miniaturize Window | Windows menu |
| Command-r | Show Ruler | Text menu |
| Command-P (capital) | Page Layout | Format menu |
| Command-S (capital) | Save As | Document menu |
| Command-V (capital) | Paste and Link | Link menu (OCR cut off: "Link") |

### Creating Application-Specific Keyboard Alternatives
- All operations have a graphical representation and can be done with the mouse. Keyboard alternatives are alternatives
  and must never be used for operations that cannot be done with the mouse.
- Decide by frequency of use: give alternatives to frequently used commands. Infrequently used commands, such as Info Panel,
  must never get one.
- Alternatives are allowed only for menu commands, panel buttons and pull-down list items. The characters used must be
  shown to the user in the menu, panel or list: menus put them on the commands, pull-down lists do the same, a panel can
  show them for its buttons in any way suited to its design.
- Assign alternatives to commands needed while working on the keyboard (the Find menu commands): this saves switching
  attention between keyboard and mouse.
- They also let proficient users work with one hand on the keyboard and one on the mouse (Command-x, -c, -v let users
  select with the mouse while cutting, copying and pasting from the keyboard, without moving the cursor out of the region).
- If any of a set of parallel formatting or viewing commands (sort orders) has an alternative, the command that restores
  the default should have one too, so the keyboard can go to an alternative format and back.
- Not every command needs an alternative; users can make global alternatives in Preferences.

### Choosing the Character
- Any character except period (.) and space may be used. Letters may be upper or lower case; lowercase is preferred because
  uppercase needs two modifiers (Shift and Command).
- Make the character mnemonic, preferably the first letter of the command. For a related command pick a character
  physically near the existing one.
- Example: Find is Command-f (first letter); Find Next is Command-g (just to the right of f); Find Previous is Command-d (just
  to the left).

### Using the Alternate Key
- An application may use Alternate with Command if necessary, but this is not desirable. First exhaust Command alone or
  with Shift.
- A keyboard alternative needing Alternate is displayed in italic. Example label: "Detail..." with an italic d. The italic
  character is the one typed if Command and Alternate were not held, not the character Alternate produces.
- Alternate-based alternatives are hard to implement and the italic convention is not explained in NeXTSTEP user
  documentation; if used, the application's own documentation must explain the italic character.

### Determining the Action that Is Performed
- A keyboard alternative should almost always do exactly what the mouse action does; even slight variations break the
  principle that every keyboard operation matches a mouse operation.
- Rarely it may do a bit more: reduce the clicks or keystrokes needed, or avoid switching from keyboard to mouse and back.
  The difference should be subtle and intuitive.
- Example: Edit's Find panel normally stays up until closed. When the user brings it up with Command-f and starts the
  search by pressing Return (not the mouse), Edit closes the panel automatically, because that user is unlikely to need the
  panel immediately. This avoids switching to the mouse to bring the document window back in front.
- Start with every alternative the same as its mouse action; a needed difference becomes clear in everyday use.

### Implementing Mouse Actions
- Describes clicking and dragging for custom controls, document areas and other custom objects; not needed when only
  standard Application Kit objects are used.

### Reacting to Clicking
- An object clicked must give immediate graphic feedback when the button goes down. Depending on intent it may wait for the
  release before doing more.
- A click that starts a targeted action or chooses a tool acts on button up, giving users the chance to change their minds.
  Moving the cursor off the object before release cancels the action. Example: press on Cut in the Edit menu, the command
  highlights; nothing is cut until release; if the cursor leaves the menu before release, the command is not carried out.
- A click that manipulates the object itself reacts immediately on button down. Examples: a clicked window comes to the
  front without waiting for the release; in text the user is committed to a new selection as soon as the button is pressed.
- Multiple-clicks can act on the second (or third) press instead of on release, to improve perceived speed.

### The First Click in a Window
- If the click is on a particular control (a button, a scroller) in a window that is not in front, it must both bring the
  window forward and operate the control. Controls are small, so the user probably meant the control.
- A click anywhere else in the content area brings the window forward but must have no other result in the window; it must
  not change the current selection.
- A double-click in the content area performs the normal double-click action: double-clicking a word selects it whether or
  not the window is in front.

### When Dragging Shouldn't Imply Clicking
- Usually an object's main action starts on a single click and dragging performs a click. When that is inconvenient there
  are three solutions: require a modifier key when dragging the object; make dragging not perform a click; make a click do
  nothing and a double-click perform the action.
- For "dragging does not perform a click" to work, all must be true: the user gets clear visual feedback as to whether the
  object is reacting to a click or a drag and it is hard to do the wrong thing (starting a drag then putting the object back
  is not treated as a click); the single click's action matches similar single-click uses elsewhere; the click's action has
  no consequences the user may want to avoid that cannot easily be stopped or reversed.
- Example, docked application icon: main action is activation, but it can be moved by dragging. Modifier-drag is wrong
  because moving an icon is basic and unmodified dragging is natural. Drag-without-click is wrong because activation has
  unwanted consequences (windows that cover work) not reversible until the app is up, and a single click does not match the
  File Viewer, where a single click only selects the application file and a double-click starts it. So double-click starts
  the application and single click does nothing.
- Example where dragging does not imply a click: the File Viewer shelf. Clicking a folder icon on the shelf changes the
  viewer to that path; dragging it off the shelf does not change the path. It works because the shelf has a drag threshold
  (the icon does not move until dragged a certain amount; once committed, it cannot be clicked) and the clicked icon (highlighted)
  looks very different from a dragged one (moves; a dimmed copy stays at the old place).

### When to Use Multiple-Clicking
- Use double-click only for actions that logically extend a single click, and triple-click only for actions that extend a
  double-click. Reasons: complex mouse actions are remembered when they grow out of simpler ones; every double-click includes
  a single click and every triple-click a double-click, and an application cannot know more clicks are coming, so it acts on
  the single click, then the double, then the triple.
- Examples: double-clicking an icon in a Workspace Manager window selects it like a click, then opens its application. In
  text, a click selects an insertion point, a double-click extends to a word, a triple-click to a full line, sentence or paragraph.
- Quadruple clicks and above are neither used nor recommended. Triple-clicks should be used sparingly.

### Dragging from a Multiple-Click
- The press that starts a drag may be the last part of a double- or triple-click. If the user does not release and starts
  to drag, the drag may have a meaning related to the multiple-click: after double-click selects a word, dragging selects
  more words; after triple-click selects a line, dragging selects more lines.

### How to Use Dragging
- Three main uses: move an object (a window, a scroller knob); define a range (usually to select objects in it); slide from
  one object to another to extend an action begun in the first.

### Moving an Object
- A dragged object must stay aligned with the cursor. If it is constrained to an area or track (a scroller knob) it stays
  as closely aligned with the cursor as possible.
- The Application Kit supports moving objects between and within applications and changes the cursor to show whether an
  object is being moved, copied or linked.

### Defining a Range
- Drag over an area or series of items. The cursor position at press is the anchor point; at release it is the end point;
  their difference defines the range. Mostly used to make a selection for targeted action.
- For a rectangular range (a drawing program) applications often drag out ("rubberband") a rectangle showing the area
  between anchor and end point. Figure: anchor point at one corner, end point at the opposite corner of a dragged rectangle.

### Sliding from Object to Object
- Closely related objects can react to dragging as if clicked: whichever object is under the cursor at release is the one
  chosen, no matter where the press happened. (A lone object is chosen only if pressed and released over it.)
- Examples: choose a menu command by pressing on one command and releasing on another; drag from tool to tool in a palette;
  from button to button in a set of radio buttons.
- Objects in the group need not be the same type: drag from a pop-up button through its list; from a menu command into the
  submenu it controls.
- If sliding is possible the display must show it: usually objects in a single row or column as close together as possible.
  Graphical radio buttons sit right up next to each other, to tell them from ordinary buttons.

### When to Use Pressing
- Pressing is mostly an alternative to repeated clicking: use it wherever a control action repeats with incremental effect.
  Clicking a scroll button scrolls one line; pressing it scrolls repeatedly until release.
- Pressing also starts sliding from object to object: press the button for a pop-up list and drag through the list; press a
  menu command that brings up a submenu and drag into it.

### Using Modifier Keys with the Mouse
- A modified mouse action may mean something different, but should implement only optional or advanced features (they are
  harder to remember and need more coordination). They typically extend or alter the unmodified action.
- Examples: dragging a file icon between directory windows moves or copies depending on whether the directories are on the
  same or different disks; Command-drag always moves; Alternate-drag always copies; Control-drag copies as a link to the old
  file; the cursor changes to show what will happen.
- Clicking a scroll button scrolls a line; Alternate-click scrolls a larger amount.
- Dragging a window by its title bar moves it, brings it to the front and activates its application; Alternate-drag moves
  and fronts it without activating its application.
- Click selects a new text insertion point; Alternate-click extends the selection from the current insertion point to the
  click; with discontinuous selection implemented Shift-click selects a new insertion point without dropping the old
  selection; without it Shift-click acts like Alternate-click.
- Click selects an icon in a directory window; Shift-click adds icons to the selection.
- Caps Lock does not work for Shift-click or Shift-drag; Shift must be held manually so users do not Shift-click by mistake.
- Control with no other modifier is often used for mouse actions that create or act on links. If documents can receive links,
  implement the Control-double-click accelerator (Link Inspector panel, Chapter 5).
- The Help key is used only for Help-click, which brings up help on the clicked object.
- Alternate plus Control is used only as a substitute for the Help key (some keyboards lack one).
- Avoid distinguishing the left and right keys of the Shift, Alternate and Command pairs. Users do not expect it except for
  computer-wide destructive operations such as resetting the processor, and there is no hardware-independent way to tell them
  apart.

### Managing the Cursor
- The Application Kit does most cursor handling, but an application may need to hide it or change its appearance.

### Changing the Cursor
- A cursor may be changed from the standard arrow to any image of equal size, 16 pixels by 16 pixels. The application must
  give its hot spot (the point that acts like the arrow tip), which must be apparent from the shape: for an X, where the two
  lines cross; for the I-beam, the center of the beam.
- An I-beam is handier than an arrow for positioning between characters.
- Change the shape to show that a mode has been entered. In modal-tool applications the cursor must show which tool is
  chosen (a pencil for thin lines, a wide brush for broad strokes).
- If mouse actions are valid only in an area, the cursor must revert to its normal shape on leaving it.
- Do not change the cursor too often; stay with the standard arrow wherever reasonable.

### Hiding the Cursor
- The Text object hides the cursor automatically when the user starts entering text; it returns as soon as the mouse moves.
- The cursor should also be hidden when the user selects an insertion point or a range of text (the Text object does not do
  this yet, so each application does it). A new selection suggests the user will type. Hiding avoids confusion between the
  I-beam and the vertical insertion bar, which the I-beam can hide. It reappears on mouse movement.
- Programming note: use PSobscurecursor() to hide the cursor temporarily.

### Implementing Selection
- Needed if the application has editable text or lets users select several custom objects. Even when using the Text object
  the application must implement the modifier-arrow combinations.
- The application must never move the selection out of the user's view; the display must scroll to show a new selection.
  The user may move the selection out of view with a scroller, but when the user makes a new selection (for example by an
  arrow key) it must scroll back into view.

### When Discontinuous Selection Isn't Implemented
- When an area has selection but no discontinuous selection, Shift must act like Alternate so both give continuous
  selection. The Text object does not implement discontinuous selection, so Shift-click and Alternate-click both extend
  continuously; this prevents errors from pressing the wrong key.

### The Range that Dragging Should Select
- In serially arranged material such as connected text the selection includes the whole series between the anchor and end points.
- For objects arranged independently (icons, graphic elements) the selection generally includes everything even partially
  inside the rectangle between anchor and end points. Figure: highlighted text versus highlighted circles, "Selecting text"
  and "Selecting graphics".

### Implementing the Modified Arrow Keys
- Applications that allow text selection are encouraged to implement these combinations. Modifier keys alter arrow key
  behaviour but keep each key's orientation.

### Control-Arrow Combinations
- With Control the arrow keys move the insertion point to the edge of the current display. Left: before the first visible
  character on the line where the selection begins. Right: after the last visible character on the line where it ends.
- Up: into the first visible line, directly above the start of the selection. Down: into the last visible line, directly below
  the end of the selection.
- If the insertion point is already at the display edge, the Control-arrow first scrolls the display by a page scroll, then
  moves the insertion point to the edge of the new display.
- Once the insertion point is at the beginning of a line, Control-right will not move it further (to another line); Control-left
  will not move it once at the end of a line.

### Shift-Arrow Combinations
- With Shift, left puts the insertion point left of the selection at the beginning of a word; right puts it right of the
  selection at the end of a word. Both move word to word.
- Up: beginning of the word one line directly above the start of the selection. Down: end of the word one line directly
  below the end of the selection. Words are chosen directly above or below the starting point, by the same rules as
  double-click and drag directly up or down.

### Alternate-Arrow Combinations
- With Alternate the arrow keys extend the selection one character or one line at a time. The first arrow pressed picks the
  edge to change.
- Left pressed first: moves the beginning of the selection one character left (toward the document start); afterwards left and
  right both act on that edge. Right pressed first: moves the end one character right; afterwards left and right both act on
  the end.
- Up pressed first: moves the beginning up one line; afterwards up and down act on that edge. Down pressed first: moves the
  end down one line; afterwards up and down act on the end.

### Other Arrow Key Combinations
- More than one modifier may be combined with an arrow key, with additive results. Shift-Alternate-right extends the selection
  to the end of a word; Control-Shift-up puts the insertion point at the beginning of a word in the first visible line.
- Alternate and Control cannot be used together, because the system reserves that combination as a substitute for the Help key.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| nx93-03-01 | The keyboard is needed only to enter text; the mouse does everything else, with keyboard shortcuts as a convenience. | adapt | Pointer first, but every control also works from the keyboard (Apple wins: reference/apple-desktop/2009-user-input.md). | interaction, accessibility |
| nx93-03-02 | Shift, Alternate, Control and Help modify keystrokes; Shift gives uppercase, Alternate gives special characters, Control gives ASCII control characters. | leave | outside the desktop-only scope: character generation by modifier keys is keyboard-driver plumbing | - |
| nx93-03-03 | Several modifiers may be used together (Command-Shift-C). | adopt | | interaction |
| nx93-03-04 | The Command key chooses menu commands using the character shown beside the command. | adapt | Command on Mac, Ctrl elsewhere; the shortcut is printed in the menu row. | menu, interaction |
| nx93-03-05 | The Help key modifies only mouse actions (Help-click for help on the object). | leave | outside the desktop-only scope: no Help key on current keyboards; help is a Help command and a shortcut sheet | - |
| nx93-03-06 | Give keyboard alternatives for common operations. | adopt | | interaction, menu |
| nx93-03-07 | A keyboard alternative is one keystroke plus Command so commands are clearly separated from data entry. | adopt | | interaction |
| nx93-03-08 | Keyboard alternatives are for menu commands, panel buttons and pull-down list items. | adopt | | menu, button |
| nx93-03-09 | Keyboard alternatives work even if the menu or panel is hidden. | adopt | Shortcuts are bound at the app shell, not to the open menu. | interaction, app-shell |
| nx93-03-10 | The mouse has two buttons that work alike until differentiated. | leave | outside the desktop-only scope: pointing-device hardware and its preferences | - |
| nx93-03-11 | A click picks an object or a location; what matters is what is under the cursor at press and release, not timing. | adopt | | interaction |
| nx93-03-12 | A click brings a window to the front, performs a control's action, or selects an insertion point. | adopt | | interaction |
| nx93-03-13 | A double-click is two presses within a short interval without significant cursor movement; the user sets the interval. | leave | outside the desktop-only scope: the double-click interval is an operating-system preference; use the platform's | - |
| nx93-03-14 | A triple-click is three rapid clicks with the same constraints. | adapt | Triple-click selects a paragraph in text; never required for any other action (Apple: reference/apple-desktop/2009-user-input.md). | text-field, interaction |
| nx93-03-15 | Dragging implies a click unless the object separates them. | adopt | | interaction |
| nx93-03-16 | Pressing a control acts immediately on press and repeats until release. | adopt | Press-and-hold repeats a stepper or scroll button. | button, interaction |
| nx93-03-17 | Mouse scaling makes cursor distance depend on mouse speed; the user sets it. | leave | outside the desktop-only scope: pointer acceleration is an operating-system setting | - |
| nx93-03-18 | Left and right button orientation can reserve one button for bringing the main menu to the cursor. | leave | outside the desktop-only scope: mouse button configuration and menu-to-cursor | - |
| nx93-03-19 | Selectable things include windows, tools, cells and fields, icons, list items, characters and graphic elements. | adopt | | interaction, data-table |
| nx93-03-20 | Selecting does not change the object; it picks the target for a later action. | adopt | | interaction |
| nx93-03-21 | Where insertion is allowed, the user can select a location as well as objects. | adopt | | text-field |
| nx93-03-22 | Dragging selects everything between the anchor point and the end point. | adopt | | interaction |
| nx93-03-23 | A click in text always selects an insertion point, normally a blinking vertical bar between characters, at the nearest character boundary. | adopt | The caret is a 1 px bar token that blinks. | text-field |
| nx93-03-24 | A click in a margin or empty area puts the insertion point next to the nearest character. | adopt | | text-field |
| nx93-03-25 | In text, double-click selects a word and triple-click selects a paragraph; dragging from them extends by whole words or paragraphs. | adopt | Matches Apple (reference/apple-desktop/2009-user-input.md). | text-field |
| nx93-03-26 | A new click or drag cancels the current selection in favour of the new one. | adopt | | interaction |
| nx93-03-27 | Alternate-click or Alternate-drag extends the selection continuously, moving the edge nearest the cursor. | adapt | Shift-click extends a range (the web and Apple convention); the nearest edge moves. | data-table, text-field |
| nx93-03-28 | Shift-click or Shift-drag adds to and subtracts from the selection discontinuously. | adapt | Command-click (Ctrl on other systems) toggles single items in lists and tables; Shift extends the range. Apple wins (reference/apple-desktop/2009-user-input.md). | data-table |
| nx93-03-29 | Shift-drag only selects or only deselects, decided by the item under the cursor at press. | adopt | | data-table |
| nx93-03-30 | Discontinuous selection is for graphics, icons and lists, usually not for text. | adopt | | data-table, text-field |
| nx93-03-31 | Left and right arrows move the insertion point one character from the selection edge; up and down move one line keeping the horizontal distance. | adopt | | text-field |
| nx93-03-32 | The arrow keys do not move the cursor; only the mouse does. | adopt | | interaction |
| nx93-03-33 | Return moves to the next line or tells the application data is ready; Enter signals data ready; Command-Return is Enter. | adapt | Enter submits a single-line field and triggers the default button; in a multi-line field Enter inserts a line and Ctrl or Command with Enter submits. | text-field, form |
| nx93-03-34 | Delete removes the preceding character or the selection; backspace works the same. | adopt | | text-field |
| nx93-03-35 | Tab moves forward to the next field or tab stop, Shift-Tab back. | adopt | Tab order follows reading order; a visible focus ring. | accessibility, form |
| nx93-03-36 | Esc is used only to complete file names and nothing else. | leave | Apple says otherwise: reference/apple-desktop/2009-user-input.md: Esc means "let me out", cancelling a dialog, an operation, a rename or a drag | - |
| nx93-03-37 | Arrow keys never produce visible arrow characters, and a non-arrow key that produces an arrow character shows the arrow. | leave | outside the desktop-only scope: character-code handling in a text engine | - |
| nx93-03-38 | Command-. aborts the current operation. | adapt | Esc stops the operation (Apple 2009: Esc instead of Command-period); Command-. may also work. | interaction, progress |
| nx93-03-39 | Command-space completes file names. | leave | outside the desktop-only scope: file-name completion; the platform reserves Command-space for search (reference/apple-desktop/2009-keyboard-shortcuts.md) | - |
| nx93-03-40 | Command-Shift acts as Caps Lock on keyboards without it. | leave | outside the desktop-only scope: keyboard hardware | - |
| nx93-03-41 | Command-volume down toggles the speaker. | leave | outside the desktop-only scope: system control keys | - |
| nx93-03-42 | NMI, restart-or-power-off and immediate-reset combinations. | leave | outside the desktop-only scope: operating-system and hardware plumbing | - |
| nx93-03-43 | Until the user chooses otherwise follow the default keyboard alternatives; let the user change them in Preferences. | adapt | Defaults are fixed in the tokens; a settings page may let the user rebind. | menu, interaction |
| nx93-03-44 | Reserved alternatives (Command-?, a, c, h, n, o, p, q, s, v, w, x, z) are used only for their listed commands, and the command and key come as a pair when the function exists. | adapt | Same pairs; Command-? opens help; Command-Shift-S is Save As; Command-h, -m, -q belong to the operating system. See Apple: reference/apple-desktop/2009-keyboard-shortcuts.md. | menu, interaction |
| nx93-03-45 | Required alternatives (Command-f Find Panel, -g Find Next, -d Find Previous, -e Enter Selection, -b Bold, -i Italic, -t Font Panel, -; Check Spelling, -C Colors) are used for the command if it exists. | adopt | | menu, interaction |
| nx93-03-46 | Recommended alternatives (Command-1 to -4 ruler and font copy and paste, -j Jump to Selection, -m Miniaturize, -r Show Ruler, -P Page Layout, -S Save As, -V Paste and Link) are used if the command has any alternative. | adapt | Same rule; Command-m and Command-Shift-S follow Apple. | menu, interaction |
| nx93-03-47 | Keyboard alternatives must never be used for operations that cannot be done with the mouse. | adopt | | interaction, accessibility |
| nx93-03-48 | Choose alternatives by frequency of use; infrequent commands such as the Info panel get none. | adopt | | menu |
| nx93-03-49 | The character used as an alternative must be shown in the menu, panel or list. | adopt | | menu |
| nx93-03-50 | Give alternatives to commands used while working on the keyboard, so users need not switch to the mouse. | adopt | | menu, interaction |
| nx93-03-51 | Use alternatives so one hand can stay on the mouse (Command-x, -c, -v). | adopt | | interaction |
| nx93-03-52 | If any command in a parallel set (sort orders) has an alternative, the command that restores the default has one too. | adopt | | menu |
| nx93-03-53 | Any character except period and space may be used; prefer lowercase because uppercase needs two modifiers. | adapt | Letters and digits; avoid characters not on all keyboards and avoid a second modifier (Apple wins: reference/apple-desktop/2009-user-input.md). | menu |
| nx93-03-54 | Make the character mnemonic (the first letter), or physically near a related command's key. | adopt | | menu |
| nx93-03-55 | Avoid the Alternate key in alternatives; if used show the character in italic. | leave | Apple says otherwise: reference/apple-desktop/2009-user-input.md: avoid Command plus a second modifier except letters; shortcut glyphs show all modifiers, so no italic convention | - |
| nx93-03-56 | A keyboard alternative does exactly what the mouse action does, with only rare, subtle shortcuts (the Find panel closing itself after a keyboard search). | adopt | | interaction |
| nx93-03-57 | A clicked object gives immediate graphic feedback on button down. | adopt | Pressed state on pointer down. | interaction, button |
| nx93-03-58 | A click that starts a targeted action or chooses a tool acts on button up; moving off the object before release cancels it. | adopt | | button, menu |
| nx93-03-59 | A click that manipulates the object itself (window, text selection) reacts on button down. | adopt | | interaction |
| nx93-03-60 | Multiple-clicks may act on the second or third press to feel faster. | adopt | | interaction |
| nx93-03-61 | The first click on a control in a background window operates the control and brings the window forward. | adopt | Click-through on controls (Apple: reference/apple-desktop/2009-windows.md). | interaction, app-shell |
| nx93-03-62 | The first click in a background window's content area only brings it forward and does not change the selection; a double-click acts normally. | adapt | Apple's click-through lets any item act on the first click; only blank content only activates. | interaction, app-shell |
| nx93-03-63 | When dragging should not imply clicking: require a modifier, or make dragging not click, or make a click do nothing and a double-click act. | adopt | Use a drag threshold; the pressed and dragged looks differ clearly. | interaction |
| nx93-03-64 | Dragging may skip the click only if feedback is clear, the click matches single-click elsewhere, and the click has no hard-to-reverse effect. | adopt | | interaction |
| nx93-03-65 | Use double-click only to extend a single-click action and triple-click only to extend a double-click; no quadruple clicks; triple sparingly. | adopt | | interaction |
| nx93-03-66 | Dragging from a multiple-click extends by the same unit (words, lines). | adopt | | text-field |
| nx93-03-67 | Dragging moves an object, defines a range, or slides from object to object. | adopt | | interaction |
| nx93-03-68 | A dragged object stays aligned with the cursor, or as close as its track allows. | adopt | | interaction |
| nx93-03-69 | The cursor changes to show whether a drag will move, copy or link. | adopt | Pointer shapes for move, copy, link. | interaction |
| nx93-03-70 | Show the dragged range with a rubber-band rectangle from anchor to end point. | adopt | | interaction |
| nx93-03-71 | Sliding: the object under the cursor at release is the one chosen (menus, tool palettes, radio buttons, pop-up lists, submenus). | adopt | | menu, select |
| nx93-03-72 | Objects that support sliding sit in a single row or column as close together as possible; graphical radio buttons touch. | adopt | | checkbox-radio, button |
| nx93-03-73 | Use pressing instead of repeated clicks for incremental actions (scroll buttons), and to start sliding. | adopt | | interaction, button |
| nx93-03-74 | Modified mouse actions are only for optional or advanced features. | adopt | | interaction |
| nx93-03-75 | Drag file icons between folders: move or copy by disk; Command-drag always moves; Alternate-drag always copies; Control-drag makes a link; cursor shows it. | adapt | Drag moves within a location; Option-drag copies; Command-Option-drag links, as on the Mac; the pointer shows the result (Apple: reference/apple-foundations/drag-and-drop.md). | data-table, interaction |
| nx93-03-76 | Alternate-click a scroll button scrolls a larger amount. | adapt | Page-sized scroll when clicking the track. | layout |
| nx93-03-77 | Alternate-drag a window title bar moves it without activating its application. | leave | outside the desktop-only scope: window and application activation belong to the operating system (Apple: Command-drag moves an inactive window, reference/apple-desktop/2009-windows.md) | - |
| nx93-03-78 | Shift-click selects a new insertion point without dropping the old (if discontinuous selection exists); otherwise acts like Alternate-click. | adopt | | text-field |
| nx93-03-79 | Shift-click adds icons to the selection. | adapt | Shift extends a range; Command-click toggles (see nx93-03-28). | data-table |
| nx93-03-80 | Caps Lock never gives Shift-click or Shift-drag; the user must hold Shift. | leave | outside the desktop-only scope: keyboard state handled by the operating system | - |
| nx93-03-81 | Control-double-click creates or acts on links in documents. | leave | outside the desktop-only scope: object-linking (Link Inspector) programming interface | - |
| nx93-03-82 | The Help key is used only for Help-click; Alternate with Control substitutes for it. | leave | outside the desktop-only scope: no Help key; help is by a Help command and tooltips | - |
| nx93-03-83 | Do not distinguish the left and right Shift, Alternate and Command keys. | adopt | | interaction |
| nx93-03-84 | The cursor may be changed to another image of equal size, 16 pixels by 16 pixels, with a hot spot clear from the shape (X: where the lines cross; I-beam: center of the beam). | adapt | Standard pointers only for their purpose; custom pointer with its hot spot marked (Apple: reference/apple-desktop/2009-text-icons-pointers.md, custom up to 64 x 64). | interaction |
| nx93-03-85 | Use an I-beam over text for positioning between characters. | adopt | | text-field |
| nx93-03-86 | Change the cursor to indicate a mode, and show the chosen tool. | adopt | | interaction |
| nx93-03-87 | The cursor reverts to normal when it leaves an area where actions are valid; avoid changing it too often. | adopt | | interaction |
| nx93-03-88 | Hide the cursor while the user types or after selecting an insertion point; it returns on mouse movement. | adapt | The pointer hides while typing in a field and returns on mouse movement (as the operating system does). | text-field |
| nx93-03-89 | Never move the selection out of view; scroll so a new selection is visible. | adopt | | interaction, layout |
| nx93-03-90 | Without discontinuous selection, Shift acts like Alternate so both extend continuously. | adopt | | text-field |
| nx93-03-91 | Dragging in serial material selects the whole series between the points; for independent objects it selects everything even partly in the rectangle. | adopt | | data-table, interaction |
| nx93-03-92 | Control-arrow moves the insertion point to the edge of the display; at the edge it first scrolls a page. | adapt | Home, End, Page Up and Page Down do this; Command-arrow on Mac moves to line start and end (Apple: reference/apple-desktop/2009-user-input.md). | text-field |
| nx93-03-93 | Shift-arrow moves the insertion point word to word, and word-wise up and down. | adapt | Option-arrow moves by word on Mac, Ctrl-arrow elsewhere; Shift extends the selection. | text-field |
| nx93-03-94 | Alternate-arrow extends the selection one character or line, at the edge chosen by the first arrow pressed. | adapt | Shift-arrow extends the selection one character or line; the first arrow picks the edge. | text-field |
| nx93-03-95 | Modifiers combine additively with arrow keys; Alternate and Control cannot be used together. | adopt | | text-field |
