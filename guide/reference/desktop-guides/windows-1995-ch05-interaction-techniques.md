---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: The Windows Interface Guidelines for Software Design: Chapter 5 General Interaction Techniques
document: windows-1995
chapters:
  - Chapter 5 General Interaction Techniques
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 65-116 (printed pages 43-91; PDF 114 blank, 115 Part II divider, 116 blank)
read: in full
---

# Chapter 5 General Interaction Techniques (Windows 1995)

## What it covers
The chapter covers the object-action techniques common to all software: navigation, selection, view, editing, transfer (Cut, Copy, Paste and drag and drop), creation, and linked objects, each for mouse, keyboard and pen. Sections in order: Navigation, Selection, Common Conventions for Supporting Operations, Editing Operations, Transfer Operations, Creation Operations, Operations on Linked Objects. Real title: General Interaction Techniques.

## Principles
- Many techniques follow an object-action paradigm: identify an object, then an action to apply to it.
- Support the basic techniques for mouse, keyboard and pen where applicable; tailor each to the strengths of the device; make it easy to switch devices mid-interaction.
- Selection is the primary way to identify objects, so its model is one of the most important parts of the interface.
- Operations are contextual: related to the selected object and its container.
- Support several techniques for an operation; none is exclusive. Shortcut techniques (double-click, drag and drop) must not be the only route.
- The destination of a transfer determines the operation.
- Feedback during transfers matters because transfer is one of the most common tasks.

## Rules and values
### Navigation
- Navigating to an object is one of the most common ways to identify it; techniques exist for mouse, pen and keyboard.

### Mouse and Pen Navigation
- Moving the mouse moves the pointer in the same direction; the user can move it to any screen location.
- Pen navigation is the same, moving the pen without touching the surface.

### Keyboard Navigation
- Keyboard navigation moves the input focus (where input is directed) with keys and key combinations. Its appearance varies by context; in text it is a text cursor or insertion point.

### Basic Navigation Keys
- The navigation keys are the four arrow keys and HOME, END, PAGE UP, PAGE DOWN and TAB. With CTRL a navigation key increases the movement increment (RIGHT ARROW moves one character; CTRL+RIGHT ARROW one word). Additional keys may be defined.

Table 5.1 Basic Navigation Keys

| Key | Moves cursor to | CTRL+key moves cursor to |
|---|---|---|
| LEFT ARROW | Left one unit | Left one (larger) unit |
| RIGHT ARROW | Right one unit | Right one (larger) unit |
| UP ARROW | Up one unit or line | Up one (larger) unit |
| DOWN ARROW | Down one unit or line | Down one (larger) unit |
| HOME | Beginning of line | Beginning of data or file (topmost position) |
| END | End of line | End of data or file (bottommost position) |
| PAGE UP | Up one screen (previous screen, same position) | Left one screen (or previous unit, if left is not meaningful) |
| PAGE DOWN | Down one screen (next screen, same position) | Right one screen (or next unit, if right is not meaningful) |
| TAB | Next field (SHIFT+TAB moves in reverse order) | Next larger field |

- Unlike mouse and pen navigation, keyboard navigation typically affects existing selections. Optionally support the SCROLL LOCK key to scroll without affecting selections; the keys then scroll the appropriate increment.
- Keyboard navigation in secondary windows such as dialogs is in Chapter 8.

### Selection
- Selection typically involves an overt user action to identify an object (explicit selection); then the user specifies an action.
- Implicit selection is derived by inference or context; it works best when the object and action association is simple and visible (dragging a scroll box selects it and moves it at once). It may come from relationships (selecting a character may implicitly select its paragraph).
- A selection may be one object or several. Multiple selections may be contiguous (logically adjacent; also a range selection) or disjoint (spatially or logically separated).
- Multiple selections are homogeneous or heterogeneous by object type or properties; a bold-and-italic text selection is homogeneous in object type (characters) and heterogeneous in font property values. This affects which operations and properties are available.

### Selection Feedback
- Always give visual feedback for explicit selections as the user makes them, so the effect is clear; show the appropriate selection appearance on each object in the selection set; the form depends on object and context (Chapter 13; context effects in Chapter 11).
- Implicit selection may need no immediate feedback; show its effect another way (the scroll box moves with the pointer). When selecting a word implicitly selects the paragraph, do not give the paragraph a selection appearance; reflect it by including the paragraph's properties when the user chooses Properties.

### Scope of Selection
- The scope is the area, extent or region in which further selections join the same selection set. Two document icons in one folder window can be selected together, but that selection is independent of the window's scroll bar, a menu, the window itself and selections in other windows.
- Selections in different scopes are independent; a window defines the scope of its selection.
- Scope matters because it defines the available operations on the selected items and how they apply.

### Hierarchical Selection
- Range selections typically include objects at the same level. Support elevating a range selection to the next higher level when it extends beyond the immediate containment of the object (within the same window); when the user adjusts back within the original containment, return to the original level.
- Example (Figure 5.1): extending a selection from inside a table cell into the next cell raises it from character level to cell level; adjusting back within the first cell returns it to character level. The figure shows cells with "Electricity" and "Telephone".

### Mouse Selection
- Selection with the mouse uses clicking and dragging: clicking selects a single item or location; dragging selects a single range of all objects logically included from button-down to button-up.
- If dragging is also used to move objects, use keyboard-modified mouse selection or region selection for multiple selection.

### Basic Selection
- Support selection with either mouse button.
- On press, set the anchor point (starting point).
- If the user drags while pressed, extend the selection to the object nearest the pointer hot spot; if the user drags back inside the selection, reduce it to the object now nearest the pointer; track the pointer so the range adjusts dynamically; give selection feedback throughout.
- Release ends the selection and sets the active end.
- If the user presses button 2 to select, show the contextual pop-up menu for the selected objects on release.
- The common form optimises for a single object or range: a new selection within the scope of an existing one cancels the previous selection.
- Reset the selection when the user presses and the hot spot is outside (not on) any existing selection. If the pointer is over a selected item, do not cancel the selection; decide by whether button 1 or 2 was pressed.
- If button 1 is pressed and the pointer does not move from the button-down point, release may: have no effect on the selection (the most common and safest); give the object under the pointer a special designation (become the next anchor point or create a subselection); or reset the selection to only that object. Use whichever best fits the task.
- If button 2 was pressed the selection is not affected, but show a pop-up menu for selection.
- Selection may be inferred from logical proximity (a pointer in blank space past the end of a text line selects to the end of the line).

### Selection Adjustment
- Adjust a selection (add or remove elements) with keyboard modifiers and the mouse.
- CTRL is the disjoint, or toggle, modifier. Pressed while making a new selection, preserve the existing selection in that scope, reset the anchor to the new button-down location, and toggle the selection state of the object under the pointer (select if unselected, unselect if selected).
- With a CTRL-modified drag, apply the state to all objects in the drag (anchor to current pointer): if the first included object is unselected, select all in the range; if it was selected, unselect it and all others in the range regardless of original state.
- Figure sequence (text "The introduction of the Compact Disc, beginning in the"): a first drag selects a range (button down, anchor point; button up, active end); CTRL+button down then drag adds a disjoint range, resetting the anchor.
- The user must press CTRL before the button for a disjoint selection; once initiated it continues until the button is released, even if CTRL is released first.
- SHIFT adjusts (extends) a single or range selection: on SHIFT+button down, reset the active end from the anchor to the pointer; keep tracking and resetting the active end while dragging; on release end the operation and set the active end to the object nearest the release point. Do not reset the anchor.
- Only the selection from the current anchor is adjusted; other disjoint selections are unaffected unless the extent overlaps one.
- The effect on an object depends on the first item in the range: if it is already selected, select (not toggle) all objects in the range; otherwise unselect (not toggle) them.
- The user must press and hold SHIFT before the button; once adjustment starts keep tracking until the button is released, even if SHIFT is released.
- SHIFT always adjusts from the current anchor, so a single selection or a CTRL-modified disjoint selection can always be adjusted. The same result comes from a first selection plus SHIFT-drag; a CTRL disjoint selection can then be extended by SHIFT-drag from its anchor to the button-down point and on to the release point.
- Figure 5.2, spreadsheet: (1) the user selects four cells by dragging from A2 to B3; (2) holds SHIFT and clicks C4; (3) holds CTRL and clicks A6; (4) holds SHIFT and clicks C6. Cell values in the figure: row 1 = 20, 40, 60; row 4 = 110, 130, 150; row 5 = 140, 160, 180; row 6 = 170, 190, 210.

| Operation | Mouse action |
|---|---|
| Select object (range of objects) | Click (drag) |
| Disjoint selection state of noncontiguous object (range of objects) | CTRL+click (drag) |
| Adjust current selection to object (or range of objects) | SHIFT+click (drag) |

- Disjoint selection may not apply everywhere selection is supported.

### Region Selection
- In Z-ordered (layered) contexts where objects overlap, selection can begin on the background (white space); draw a bounding outline (marquee) to determine the range. It is usually a rectangle but may be another shape, including freeform.
- When the user presses and moves the pointer, show the bounding outline (Figure 5.3: a marquee around two icons, tooltip "New Text Document (5)").
- Set the selection state of objects in the outline with the selection rules above, including SHIFT and CTRL.
- Decide from the task whether an object must be totally enclosed or only intersected; always give good feedback during the operation to show which is supported.
- On release remove the bounding region but keep the selection feedback.

### Pen Selection
- When the pen is the pointing device, use the mouse selection techniques (drag through text to select). Standard pen interfaces also select text with a special pen selection handle. In discrete-object contexts like drawing programs, select objects by tapping, or by region selection with a drag.
- In specialised contexts, press-hold-drag or the lasso-tap gesture can select objects or ranges; avoid them where they interfere with primary operations such as direct manipulation; prefer a pen selection handle or pen controls with handles first.
- Press-hold-drag: switch to selection mode when the tip is held at one location for a predefined time-out; then drag to select.
- Lasso-tap: draw a circular gesture around the object, then tap inside it (Figure 5.4 selects the word "controversial").
- In text, base the selection on the lasso extent and character-word-paragraph granularity: one character selects only that character; several characters within a word select the whole word; characters across words select the range of words logically included.

### Keyboard Selection
- Keyboard selection uses the input focus to define selected objects. The focus can be an insertion point, a dotted outline box, or another cursor or visual indication (Chapter 13).
- Selection may be implicit with navigation: a navigation key moves the focus and automatically selects the object there.
- Otherwise move the focus and require an explicit selection with the Select key. The recommended Select key is the SPACEBAR, or CTRL+SPACEBAR if the SPACEBAR conflicts in the context; or define another key that fits. Pressing the Select key may also unselect (toggle).

### Contiguous Selection
- In text, the user moves the insertion point with navigation keys; set the anchor point there. SHIFT with any navigation key (or combination such as CTRL+END) sets the active end and selects all characters between anchor and active end; do not move the anchor.
- A following navigation key (without SHIFT) cancels the selection and moves the insertion point as the key defines: LEFT ARROW or RIGHT ARROW move the insertion point to the end of the former selection range; UP ARROW or DOWN ARROW move to the previous or following line at the same relative location.
- The technique also works in lists and other logically contiguous contexts, where the state of objects from anchor to active end follows the state of the object at (or first traversed from) the anchor: if selected, select all objects in the range; if not, unselect all in the range.

### Disjoint Selection
- Use the Select key for disjoint selections. The user establishes the initial selection with navigation keys (or SHIFT-modified), moves with navigation keys, then uses the Select key to add a selection.
- To optimise for single objects or single ranges: a navigation key resets the selection to the new location. Disjoint selection then needs the Add mode key (SHIFT+F8): navigation keys move the insertion point without affecting existing selections or the anchor; the Select key toggles the selection state at the new location and resets the anchor to that object. SHIFT+navigation key can adjust from the current anchor at any point.
- Pressing the Add mode key a second time exits the mode and keeps the selections made in it; any new selection in that scope then returns to the single-selection optimisation, cancelling existing selections.

### Selection Shortcuts
- Double-clicking with button 1, and double-tapping, is the shortcut for the default operation of an object. In text it is commonly a shortcut to select a word; select the word and the space following it, but not punctuation marks. (Double-click as a selection shortcut applies only to text; elsewhere it may do other operations.)
- Specialised contexts may add shortcuts (selecting a column label selects the whole column); because shortcuts cannot be generalised, never make them the only way to select.

### Common Conventions for Supporting Operations
- Operations can be supported by direct manipulation of an object or its control point (handle), menu commands, buttons, dialog boxes, tools or programming. Supporting one does not exclude others (size a window with the Size command and by dragging its border).
- Make operations contextual: related to the selected object. Determine which commands and properties are available from the object's characteristics and its context (relationships); context may add or suppress traits (an object's menu may include commands from its type and from its current container).

### Operations for a Multiple Selection
- Show the intersection of the operations that apply to the members; the selection's context may add to or filter the operations.
- The effect of an operation on a multiple selection can be relative to a particular member (an alignment command relative to one identified item).
- Limit operations to the scope of the selected objects (deleting a selected word in one window does not delete selections in other windows, unless they view the same objects).

### Default Operations and Shortcut Techniques
- A default operation is assumed when a shortcut technique such as double-click or drag and drop is used: double-clicking a folder opens it (Open); in text it selects a word (Select Word).
- Drag and drop with button 1 needs a defined default operation; dropping at some locations may mean move, copy, link or other; the drop destination determines the default operation.
- Shortcut techniques help experienced users but need skill and not every object has a default; avoid them as the exclusive means of a basic operation (the Open command is on a folder icon's menu although double-click opens it).

### View Operations
| Operation | Action |
|---|---|
| Open | Opens a primary window for an object; for containers such as folders and documents it shows the content |
| Close | Closes a window |
| Properties | Displays the properties of an object in a window, typically a property sheet |
| Help | Displays a window with contextual Help about an object |

- A new window opens at the top of the Z order of its peers and is activated. Primary windows are typically peers; supplemental or secondary windows of an application go at the top of the application's own local Z order.
- If the user interacts with another window before the new one opens, the new window does not take the top; it appears where it would if the user had activated another window (open A, then B; if the user clicks A before B appears, A stays active and on top and B opens behind it).
- Whether the user can also edit in the opened view depends on who the user is, the type of view and the content.
- Re-running the command that opened a window activates the existing window instead of opening another (choosing Properties again activates the open property sheet). This applies per user desktop: two users on a network can each have a window for the same object.
- Closing a window does not necessarily end processes of the object (closing a printer's window does not cancel print jobs). Quitting an application closes its windows; closing a window does not necessarily quit the application. OK and Cancel also close secondary windows. The effect of Close depends on window context; avoid assuming Close equals Cancel.
- If a window has transacted but unapplied changes that would be lost on Close, show a message asking whether to apply, discard or cancel the Close. If there are no outstanding changes, or pending changes are retained for the next time, just remove the window.

### View Shortcuts
| Shortcut | Operation |
|---|---|
| CTRL+O | Opens a primary window for an object; for containers, shows the content |
| ALT+F4 | Closes a window |
| F1 | Displays a window with contextual Help |
| SHIFT+F1 | Starts context-sensitive Help mode |
| Double-click (button 1) or ENTER | Carries out the default command |
| ALT+double-click or ALT+ENTER | Displays the properties of an object, typically in a property sheet window |

- Use double-clicking and ENTER to open a view only when that view command is the object's default command: double-clicking a folder opens it, double-clicking a sound plays it (Open is the default for folders, Play for sound objects).

### Editing Operations
- Editing changes (adds, removes, replaces) a fundamental aspect of an object's composition; changing the view (outline, magnified) without changing content is not editing.

### Editing Text
- Target the input focus at the text to edit: with the mouse the focus is the pointer (button-down) location; with the pen, where the pointer is when the pen touches; with the keyboard, set by navigation keys. The visual indication of focus in a text field is the text cursor or insertion point.

### Inserting Text
- The user places the insertion point and types; for each character move the insertion point one character right (or left, depending on language).
- In a multiline text field, wordwrap automatically as input exceeds the width of the entry area.

### Overtype Mode
- Overtype is optional: each new character replaces one existing character.
- Use a block cursor at the current character position (same look as selecting that character, Figure 5.5: "The 11193 statistics are complete") as the visual cue.
- Use the INSERT key to toggle between insert and overtype.

### Deleting Text
- DELETE deletes the character to the right of the insertion point; BACKSPACE the character to the left; in both, move the text in the direction of deletion to fill the gap (auto-joining).
- Do not place deleted text on the Clipboard; include at least a single-level undo in these contexts.
- For a text selection, DELETE or BACKSPACE removes the whole selected block. Typing new text or a transfer command over a selection deletes the selection and replaces it with the incoming input.

### Handles
- Handles are special control points for moving, sizing, scaling, cropping, shaping or auto-filling; the type depends on the object. The title bar is a "move handle" for windows; window borders are "sizing handles"; a selected icon is its own "move handle". In pen-enabled controls, handles may appear for selection and for access to operations.
- A common handle is a square box at an object's edge (Figure 5.6).
- A solid handle implies it can do an operation (sizing, cropping, scaling). A "hollow" handle means no operation is currently supported, and can indicate selection when no operation is available.

### Transactions
- A transaction is a unit of change to an object, from one operation to a set of operations. Ideally transactions apply immediately and can be rolled back (undone); where impractical, follow the conventions for committing.
- If there are pending transactions when a window closes, always prompt whether to apply or discard them.
- A commitment at one level may not be permanent (a font change needs the file saved to be permanent).
- File-level commit commands (use Save where commit applies to an entire file, such as a document, committed at one time; it may not apply to record-oriented processing committed individually):

| Command | Function |
|---|---|
| Save | Saves all interim edits (checkpoints) to disk and begins a new editing session |
| Save As | Saves the file with all interim edits to a new filename and begins a new editing session |
| Close | Prompts the user to save any uncommitted edits; if confirmed, saves them and removes the window |

- Finer-grained commands within a file:

| Command | Function |
|---|---|
| Repeat | Duplicates the last user transaction |
| Undo | Reverses the last, or specified, transaction |
| Redo | Restores the most recent, or specified, "undone" transaction |
| OK | Commits pending transactions and removes the window |
| Apply | Commits pending transactions, but does not remove the window |
| Cancel | Discards pending transactions and removes the window |

- Process transactions:

| Command | Function |
|---|---|
| Pause | Suspends a process |
| Resume | Resumes a suspended process |
| Stop | Halts a process |

- Cancel can halt a process, but it implies the state is restored to what it was before the process started.

### Properties
- Defining and organising the properties of an application's components is a key part of moving to data-centred design. Commands such as Options, Info, Summary Info and Format often describe features that can be redefined as properties of an object.
- Properties is the common command for an object's properties; on choosing it, show a secondary window with the properties.
- Properties of visible objects (text selection, cells, drawing objects) are easy to reach; for less tangible objects such as paragraphs, include them by implication (properties of a text selection also give the paragraph's properties); or through a representation of the object (a page graphic in the status bar); or as specific property entries on the pop-up menu of a related object (a paragraph entry on a text selection's pop-up menu); or, only when not otherwise easy to reach, as cascading submenu entries of Properties. Individual property entries easily clutter a menu.
- Properties is not the exclusive route: folder views show some properties and toolbar controls can show properties of selected objects.

### Pen-Specific Editing Techniques
- With a standard pen device installed, the system provides special interfaces and editing techniques.

### Editing in Pen-Enabled Controls
- The system adds a writing tool: a button on standard text controls (Figure 5.7), which reduces the visible text area, so allow for it in the size. Figure 5.8: the button also can be added to a multiline text box (example text "14 Main St. Springfield").
- When a text box has focus a selection handle appears; dragging it selects (Figure 5.9, "Sales Totals").
- Tapping the writing tool button (or clicking it) opens a text editing window where handwriting is recognised (Figure 5.10, single and multiline). Each character shows in its own cell; selection in the field is mirrored; tapping between characters resets the selection to an insertion point and shows a selection handle (Figure 5.11).
- Tapping one character in its cell selects it; double-tapping selects a word. Tapping a character shows an action handle with a list of alternative characters (Figure 5.12: 2, 5, S, (Blank), Wordlist...). Choosing an alternative replaces the character and closes the list; writing over a character or tapping elsewhere also closes it; the selection resets to an insertion point left of the new character.
- The Wordlist item selects the word containing the character and lists alternative words (Figure 5.13: clear, Clear, clean, Clean, (Blank)); double-tapping a word shows the same list; choosing one replaces the word.
- An action handle shows whenever a selection exists; dragging it moves or copies the selection; tapping it shows the selection's pop-up menu (Figure 5.14: Delete, Select All, Choices...).
- Writing tool window buttons: scroll the text, Undo, Backspace, Insert Space, Insert Period, Close; the multiline window adds Insert New Line. A button opens an onscreen keyboard window (Figure 5.15) that replaces the normal window; its footer has symbol, abc and aeo layouts and OK.
- The writing tool remembers its last mode (text or keyboard). When shown, it takes the input focus, so do not use loss of focus from a field as a sign that the user is done with it, and do not assume all editing happens in the text box.

### Pen Editing Gestures
- As a pointing device the pen supports mouse editing techniques; as a writing device it supports gestures. Gestures (except Undo) act positionally: drawn on an unselected object they apply to that object even if a selection exists elsewhere in the same area, and pending selections become unselected; drawn over selected and unselected objects they apply only to the selected ones; drawn over one element of a selection they apply to the whole selection; drawn on empty background they apply to the existing selection in that scope; with no selection they do nothing.
- For most gestures the hot spot decides the target; a hot spot on any part of a selection applies to the whole selection. For the gestures in Table 5.2 the hot spot is the area inside the circle stroke.
- Gestures may be localised in international versions; in Japanese the circled-k converts Kana to Kanji.

Table 5.2 Pen Editing Gestures

| Gesture | Operation |
|---|---|
| circled-check | Edit (opens the writing tool editing window) for text; Properties for all other objects |
| circled-c | Copy |
| circled-d | Delete (or Clear) |
| circled-m | Menu |
| circled-n | New line |
| circled-p | Paste |
| circled-s | Insert space |
| circled-t | Insert tab |
| circled-u | Undo |
| circled-x | Cut |
| circled-caret (symbol OCR unclear, PDF page 94) | Insert text |

### Transfer Operations
- Transfers move, copy or link objects between locations; printing is a transfer (copying an object to a printer).
- Three components: the object, the destination and the operation, defined explicitly or implicitly by the technique.
- The destination determines the operation. Define a default operation and other options from the source's information and the destination's compatibility and capabilities.
- Transferring to a container may: reject the object, accept it, or accept a subset or transformed form (extract its content or properties but drop its containment, or convert it to a new type).

| Operation | Description |
|---|---|
| Move | Relocates or repositions the selected object; it does not change the object's identity, so it is not copy plus delete |
| Copy | Makes an independent duplicate; not always an identical clone (name or creation date may differ; restricted components are not copied) |
| Link | Creates a connection between two objects; usually yields an object in the destination that gives access to the original |

- Two methods support the basic transfer interface: the command method and the direct manipulation method.

### Command Method
- Use Cut, Copy and Paste; put them on the Edit drop-down menu and on the pop-up menu for a selected object; toolbar buttons may be added.
- Steps: 1. make a selection; 2. choose Cut or Copy; 3. navigate to the destination (and set the insertion location if needed); 4. choose a Paste operation.
- Cut removes the selection and puts it (or a reference) on the Clipboard. Copy duplicates it to the Clipboard. Paste completes the transfer: after Cut and Paste remove the selection from the source and relocate it; after Copy and Paste insert an independent duplicate and leave the original; after Copy and Paste Link or Paste Shortcut insert an object linked to the source.
- Use Paste alone for native content; for other transfers use the form `Paste [type name] [as type name | to object name]` (for example Paste Cells as Word Table, where Cells is the type name and Word Table the converted type name).

| Command | Function |
|---|---|
| Paste | Inserts the Clipboard object as native content (data) |
| Paste [type name] | Inserts it as an OLE embedded object, which can be activated within the destination |
| Paste [type name] as Icon | Inserts it as an OLE embedded object displayed as an icon |
| Paste Link | Inserts a data link; the value is integrated or transformed as native content, but stays linked so changes to the original show in the destination |
| Paste Link to [object name] | Inserts an OLE linked object shown as a picture of the copied object, linked to the original |
| Paste Shortcut | Inserts an OLE linked object shown as a shortcut icon, linked to the original |
| Paste Special | Shows a dialog that gives the user explicit control over how to insert the object |

- Use the destination's context to decide which Paste forms to offer (a printer defines the context of transfers to it). Typically only Paste and Paste Special are needed; Paste can change dynamically to the destination's default form; Paste Special handles special forms; add a fast specialised form such as Paste Link if the context justifies.
- Use the destination's context for side effects of Paste:
  - A destination with a specific insertion location (text, lists): replace the destination's active selection with the transferred data; with an insertion point but no selection, place the insertion point after the inserted object.
  - Non-ordered or Z-ordered destinations with no insertion point: add the pasted object and make it the active selection; place it by context: for Paste from a pop-up menu, use the pointer location at the click; if no clues, use the location that best fits (the next grid position).
  - If the new object is automatically linked to the active selection (table data and a graph), you may insert it in addition to the selection and make it the new selection.
- Use context to decide whether an OLE object appears as content or as an icon (Paste Shortcut implies an icon; Paste Special offers the choice); without a preference the destination decides. Documents typically show content; if icons fit better, make the default Paste show an icon.
- Paste must not change the Clipboard contents, so data can be pasted several times, each time as a copy of the original; a later Cut or Copy replaces the last Clipboard entry.

### Direct Manipulation Method
- The command method suits transfers that need navigation between source and destination; direct manipulation is natural and quick for many others: the user selects and drags an object to the target.
- It needs motor skills some users find hard, so do not use it as the exclusive transfer method; the best interfaces support the command method for basic operations and direct manipulation as a shortcut.
- A pen used as a pointer, or dragging an action handle, follows the same conventions as dragging with button 1; for pens with barrel buttons, barrel+drag is equal to dragging with button 2. There is no keyboard interface for direct manipulation transfers.
- Support direct manipulation transfers to any visible object; it need not be active (a drop into an inactive window activates it). If an inactive object cannot accept the transfer, it or its container should give feedback.
- The destination's context decides how the dropped object is integrated and shown (native data, an OLE object, a partial form such as its properties, or a transformed object) and whether to add to or replace a selection, using the available formats, the destination's purpose and user information such as the drop location or selected modes (an application can offer a tool for copying properties).

### Default Drag and Drop
- Uses mouse button 1; the destination decides the default operation from the object (and its formats) and the destination's context. Avoid making a destructive operation the default; if unavoidable, show a message box to confirm the user's intent.
- Users can drag between documents of your application and to system resources such as folders and printers. Follow the system convention: press button 1 on the object, move with the button down, release at the destination. For the pen, the destination is where the tip lifts.
- The most common default is Move, but the destination can reinterpret it: Copy, Link, a destination command such as Print or Send To, or a specialised transfer such as Copy Properties.

### Nondefault Drag and Drop
- Uses mouse button 2; instead of a default, the destination shows a pop-up menu on button release with the appropriate completion commands (Figure 5.16: Move Here, Copy Here, Link Here, Cancel).
- The destination always chooses the completion commands, usually considering information from the source.
- Use the common completion verbs Move Here, Copy Here and Link Here when the object is native data of the destination; otherwise include the type name. Use alternative verbs that reflect the destination (a printer shows Print Here). For partial or transforming commands use more descriptive wording (Copy Properties Here, Transpose Here).
- General form: `[Command Name] [type name | object name] Here [as type name]`.

| Command | Function |
|---|---|
| Move Here | Moves the object to the destination as native content |
| Copy Here | Creates a copy in the destination as native content |
| Link Here | Creates a data link; the value is integrated or transformed as native data, kept linked |
| Move [type name] Here / Copy [type name] Here | Moves or copies as an OLE embedded object shown in content presentation, activatable in place |
| Link [type name] Here | Creates an OLE linked object shown as a picture of the object, linked |
| Move [type name] Here as Icon / Copy [type name] Here as Icon | Moves or copies as an OLE embedded object shown as an icon |
| Create Shortcut Here | Creates an OLE linked object shown as a shortcut icon, linked |

- Define and display one of the pop-up menu commands as the default drag and drop command, matching what dragging with button 1 does (display of default commands: Chapter 13).

### Canceling a Drag and Drop Transfer
- Dropping an object back on itself cancels the transfer; pressing ESC during a drag cancels it; the pop-up menu of a nondefault drag includes a Cancel command that cancels it.

### Differentiating Transfer and Selection When Dragging
- Dragging does both selection and transfer, so provide a convention to tell them apart; choose what fits the object's context, or offer specialised handles for selection or transfer.
- Most common: use the pointer location at the drag start. Inside an existing selection, the drag is a transfer; outside it, on the background white space, the drag is a selection.

### Scrolling When Transferring by Dragging
- When dragging from one scrollable area (window, pane, list box) to another, a task may require leaving the area, or going to a location not in view; for the latter, scroll automatically (autoscroll) when the object is dragged to the edge of the area.
- Use the velocity of the drag to serve both: scroll if the object is dragged slowly at the edge; do not scroll if it is dragged quickly.
- Sample the pointer position at the drag start, each time the mouse moves, and on an application-set timer (every 100 milliseconds recommended; no timer needed with OLE drag and drop). Keep at least three samples in an array, replacing old ones with newer, and compute velocity from at least the last two positions.
- Velocity: sum the distance between points of each adjacent sample, divide by the total elapsed time. Distance is abs(x1 - x2) + abs(y1 - y2) (an approximation of Cartesian distance for efficiency). Multiply by 1024 and divide by elapsed time; the 1024 multiplier avoids loss of accuracy from integer division.
- Predefine a hot zone along the edges of the scrollable area and a scroll time-out; the hot zone width is twice the width of a vertical scroll bar or the height of a horizontal scroll bar.
- During the drag, scroll if all hold: the pointer is in the hot zone, the current velocity is below a threshold velocity, and the area can scroll in the direction of that hot zone. Recommended threshold velocity: 20 pixels per second (Figure 5.17).
- The scroll amount depends on the information and a reasonable distance: for text, typically one line vertically; consider the same granularity as scroll bar arrows.
- For continuous scrolling, choose a scroll frequency (for example four lines per second). After the velocity check starts auto-scrolling, set a timer (for example 100 ms); on expiry, if the time since the last scroll exceeds your scroll interval, scroll another unit; if not, reset the timer and check again.

### Transfer Feedback
- Transfers are among the most common tasks; inconsistent or insufficient feedback confuses users (visual design in Chapter 13).

### Command Method Transfers
- On Cut, visually remove the selected object. If removing it is impractical, show it with a special appearance meaning the Cut is done and the transfer pending (the system shows icons in a checkerboard dither). Restore the object's appearance if the user chooses Cut or Copy on another object before Paste (which cancels the pending Cut). Because users expect Cut to remove the object, weigh the cost of this inconsistency.
- Copy needs no special feedback. Paste needs no more feedback than the insertion of the object, except that an alternate Cut representation must now be removed.

### Direct Manipulation Transfers
- Give feedback for the object, the pointer and the destination:
  - Show the object with selected appearance while its view has focus; optionally add a transfer-state look (for a move, the checkerboard dither used for a Cut icon); change this by the default completion operation of the destination under the pointer. Keep the object's representation at the original location until the transfer completes, as a visual reference.
  - Show a representation of the object that moves with the pointer, giving information on how it will look in the destination and not hiding the insertion location (for text, do not hide the insertion point). A translucent or outline representation works (Figure 5.18).
  - The source gives the initial appearance but any destination can change it: if embedded as an icon, show an icon; if native content, reflect that (a table to be incorporated as a table: an outline or translucent table; a table to be converted to text: translucent text of its first few words).
  - Show the pointer for the destination's context, usually the insert pointer (the I-beam when inserting between characters).
  - Show the interpretation of the transfer at the lower right corner of the pointer (Figure 5.19): no extra glyph for move; a plus sign (+) for copy; the shortcut arrow graphic for link.
  - Show the receptivity of potential destinations with selection highlighting, and optionally animate or show a representation of the object in the destination. Optionally show the "no drop" pointer over a destination that cannot accept the object (Figure 5.20).

### Specialized Transfer Commands
- When a form of transfer is very common, add a specialised command (a Duplicate command if copying is frequent).

| Command | Function |
|---|---|
| Delete | Removes an object from its container; a file goes to the Recycle Bin |
| Clear | Removes the content of a container |
| Duplicate | Copies the selected object |
| Print | Prints the selected object on the default printer |
| Send To | Shows a list of possible destinations and transfers the selected object to the chosen one |

- Delete and Clear are often used as synonyms; best differentiate them: Delete applies to an object, Clear to the container of an object.

### Shortcut Keys for Transfer Operations
| Shortcut | Operation |
|---|---|
| CTRL+X | Cut |
| CTRL+C | Copy |
| CTRL+V | Paste |
| CTRL+drag | Toggles the default direct manipulation transfer to a copy (if the destination supports copy); with either mouse button |
| ESC | Cancels a drag and drop transfer |

- Because these keys are so widely used, do not reassign them.

### Creation Operations
- Creating objects is a common action. Do not treat an application's interface as the only way to create objects. Creation is based on a predefined object or specification and is supported in several ways.

### Copy Command
- Copying is the fundamental paradigm for creating objects; copies can be modified and serve as prototypes. The transfer model (Copy and Paste, drag and drop) defines the interface.

### New Command
- New is applied to a specific object and automatically creates a new instance of its type; it differs from Copy plus Paste in being a single command that generates a new object.

### Insert Command
- Insert works like New but is applied to a container to create a new object, usually of a given type, in it. Use it for native data types and for objects of different types.
- Supporting OLE supports creating a wide range of objects, and objects of your application can be inserted into other OLE applications' files.

### Using Controls
- Controls can create objects automatically (drawing-tool buttons set a tool or mode for creating shapes); buttons can also insert OLE objects.

### Using Templates
- A template is an object that automates the creation of a new object. Show a template icon as a pad with the small icon of the type to be created (Figure 5.21).
- Make New the default operation of a template; it starts creation, automatic or asking for input.
- Place the new object in the same location as the template's container; if impractical, use a common location such as the desktop, or include a prompt during creation that lets the user choose another destination. In the former situation, show a message box telling the user where the object will appear.

### Operations on Linked Objects
- A link connects two objects; it represents or gives access to another object in the same or a different container. Parts: the link source (referent) and the linked object (reference). A linked object often has independent operations and properties (update frequency, path of the link source, appearance); its container provides access to and presentation of them.
- Links appear in several ways: a data link propagates a value (two worksheet cells; table data and chart); jumps (hyperlinks) give navigational access; an OLE linked object gives any operation of its link source and presents it; a shortcut icon is a link shown as an icon.
- When a linked object is transferred, store both its absolute path (full location from the root of the hierarchy) and relative path (location relative to its current container).
- The destination of a transfer decides whether to use the absolute or relative path; relative is the most common default; if one fails use the other. Example: copying a linked object together with its link source gives a duplicate linked object and duplicate source; the relative path points to the duplicate source, the absolute path to the original; the duplicate resolves to the duplicate source, and if that is deleted, falls back to the absolute path.
- Optionally make the preferred path a field in the linked object's property sheet.
- A link operation applied to a linked object links to the linked object, not its source (a linked object linked to a linked object). If that is invalid, disable link commands or options when a linked object is selected.
- Activation depends on the link kind: a single click can activate a jump, but a single click only selects a data link or OLE linked object. If a single click does anything other than select, distinguish the object by presenting it as a button control, showing the hand pointer on hover, or both (Figure 5.22: a Help window with the hand pointer over the link "To start Phone Dialer, click here").

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-05-01 | Follow an object-action model: pick an object, then an action. | adopt | | interaction, principles |
| w95-05-02 | Support basic techniques for each input device, tailored to its strengths, and let users switch devices mid-interaction. | adapt | Mouse and keyboard only; pen and touch are out of scope. | interaction |
| w95-05-03 | Keyboard navigation moves an input focus; its look varies (insertion point in text). | adapt | A 2 px focus ring token on controls and a text caret in text. | interaction, accessibility |
| w95-05-04 | Arrow keys, HOME, END, PAGE UP, PAGE DOWN and TAB navigate; CTRL enlarges the step (character to word, line start to file start). | adapt | Option+arrow moves by word and Command+arrow by line or document edge on macOS (apple-desktop/2009-keyboard-shortcuts.md). | interaction, text-field |
| w95-05-05 | TAB moves to the next field and SHIFT+TAB in reverse. | adopt | | interaction, form |
| w95-05-06 | Keyboard navigation affects existing selections; optionally support SCROLL LOCK to scroll without changing the selection. | adapt | Arrow keys change selection; scrolling uses the scroll keys; no Scroll Lock. | interaction |
| w95-05-07 | Selection is explicit (an overt action) or implicit (inferred from context where the object and action are simple and visible). | adopt | | interaction |
| w95-05-08 | A selection may be single, contiguous (range) or disjoint, and homogeneous or heterogeneous; this decides the available operations. | adopt | | interaction, data-table |
| w95-05-09 | Always show visual selection feedback as the user selects, appropriate to each object. | adopt | Selected state uses a filled tint with an icon or text change, not colour alone. | interaction, data-table |
| w95-05-10 | Implicit selection needs no immediate feedback if its effect is shown another way (include the paragraph's properties in Properties). | adopt | | interaction |
| w95-05-11 | A selection has a scope; selections in different scopes are independent and scope defines the available operations. | adopt | Selection in one table or pane is independent of another. | interaction, data-table |
| w95-05-12 | Allow a range selection to rise to the next level when it passes the container's edge, and fall back when adjusted back. | adapt | Table and tree selections can switch between row and cell level; an optional behaviour. | data-table |
| w95-05-13 | Clicking selects a single item; dragging selects one range; if dragging also moves objects, use modifiers or a marquee for multiple selection. | adopt | | interaction, data-table |
| w95-05-14 | Support selection with either mouse button; press sets the anchor; dragging extends, dragging back reduces, with live feedback. | adapt | Primary button selects; secondary button shows the context menu and does not change selection when over a selected item. | interaction |
| w95-05-15 | Release ends the selection and sets the active end; button 2 shows the contextual pop-up on release. | adopt | | interaction, menu |
| w95-05-16 | A new selection in the same scope cancels the previous one; reset only when the press lands outside any existing selection. | adopt | | interaction |
| w95-05-17 | A click on a selected item without movement: do nothing (safest), mark it as the next anchor, or reset to it. | adopt | Default to resetting to that item on release, as macOS does. | interaction |
| w95-05-18 | A button-2 press never changes the selection but shows the pop-up for the selection. | adapt | Secondary click on an unselected item selects it first, as macOS does; on a selected item leaves the selection. | interaction, menu |
| w95-05-19 | Infer selection from logical proximity (a click past the end of a text line selects the line end). | adopt | | text-field |
| w95-05-20 | CTRL toggles an item and keeps the existing selection; with a drag, the first item's state sets the state of all items in the range. | adapt | Command-click toggles on macOS (apple-desktop/2009-user-input.md); the drag rule is kept. | interaction, data-table |
| w95-05-21 | The CTRL modifier must be held before the button, and a started toggle continues until button release. | adopt | | interaction |
| w95-05-22 | SHIFT extends a selection from the anchor to the pointer, tracks while dragging, never moves the anchor; adjusts only the selection from the current anchor. | adopt | | interaction, data-table |
| w95-05-23 | After SHIFT, set the state of the range from the first item: selected means select all (not toggle), unselected means unselect all. | adopt | | interaction |
| w95-05-24 | The SHIFT modifier must be held before the button; a started adjustment continues until button release. | adopt | | interaction |
| w95-05-25 | SHIFT can always adjust a single or toggled selection from the current anchor. | adopt | | interaction |
| w95-05-26 | Spreadsheet selection: drag A2 to B3, SHIFT+click C4, CTRL+click A6, SHIFT+click C6 gives the expected ranges. | adopt | A worked example for the data-table page. | data-table |
| w95-05-27 | Modifier summary: click or drag selects; CTRL+click or drag toggles non-contiguous; SHIFT+click or drag adjusts. | adapt | Command replaces CTRL on macOS. | interaction |
| w95-05-28 | Disjoint selection may not apply to every context. | adopt | | interaction |
| w95-05-29 | In layered contexts, let selection start on the background with a marquee (usually a rectangle); set states with the usual rules including SHIFT and CTRL. | adopt | | interaction, chart |
| w95-05-30 | Decide whether objects must be fully enclosed or only touched by the marquee, and show which during the drag; on release remove the outline but keep the selection feedback. | adopt | | interaction |
| w95-05-31 | A pen uses the mouse selection techniques; offer a pen selection handle, tapping, region selection, press-hold-drag and lasso-tap in specialised contexts. | leave | outside the desktop-only scope: pen selection | - |
| w95-05-32 | Lasso selection in text follows character-word-paragraph granularity. | leave | outside the desktop-only scope: pen selection | - |
| w95-05-33 | Keyboard selection uses the input focus: an insertion point, a dotted outline box or another indication. | adapt | A 2 px focus ring token instead of a dotted outline. | interaction, accessibility |
| w95-05-34 | A navigation key may move the focus and select the object there (implicit), or move the focus only and wait for a Select key. | adopt | | interaction |
| w95-05-35 | The Select key is the SPACEBAR (CTRL+SPACEBAR if it conflicts); it may toggle. | adopt | Space toggles a focused row or checkbox; Control+Space when Space types text. | interaction, data-table |
| w95-05-36 | Text: anchor at the insertion point; SHIFT plus any navigation key sets the active end and selects between; the anchor never moves. | adopt | | text-field |
| w95-05-37 | A later plain navigation key cancels the selection; LEFT and RIGHT go to the end of the former range; UP and DOWN go to the same relative position on the neighbouring line. | adapt | Apple's behaviour is left or right collapses to the range's start or end by direction (apple-desktop/2009-user-input.md). | text-field |
| w95-05-38 | In lists, the anchor object's state decides the state of the range: selected means select all, unselected means unselect all. | adopt | | data-table |
| w95-05-39 | Disjoint selection by keyboard uses navigation keys then the Select key to add. | adopt | | interaction, data-table |
| w95-05-40 | For single-range optimisation, offer an Add mode key (SHIFT+F8): navigation moves without changing selection, Select toggles and resets the anchor, a second press exits and keeps the selections. | adapt | Control+arrow moves focus without selecting and Space toggles (the macOS list pattern); no Add mode toggle. | interaction, data-table |
| w95-05-41 | Double-click or double-tap is the shortcut for the default operation; in text, select the word and the following space but not punctuation. | adapt | Double-click selects the word; smart selection follows Apple (apple-desktop/2009-user-input.md). | text-field, interaction |
| w95-05-42 | Add specialised selection shortcuts (click a column label to select the column) but never as the only way. | adopt | | data-table |
| w95-05-43 | Support operations by direct manipulation, handles, menu commands, buttons, dialogs, tools or programming; supporting one does not exclude others. | adopt | | interaction |
| w95-05-44 | Make operations contextual to the selected object and its container; context can add or suppress commands. | adopt | | menu, interaction |
| w95-05-45 | For a multiple selection show the intersection of the members' operations; context may add or filter. | adopt | | menu, interaction |
| w95-05-46 | An operation on a multiple selection may be relative to one member (align to a chosen item). | adopt | | interaction |
| w95-05-47 | Limit operations on a selection to the scope of the selected objects. | adopt | | interaction |
| w95-05-48 | Give an object a default operation for shortcut techniques (double-click, drag and drop): Open for a folder, Select Word in text, Play for a sound. | adopt | | interaction |
| w95-05-49 | Drag and drop with button 1 needs a default operation decided by the destination. | adopt | | interaction |
| w95-05-50 | Never make a shortcut technique the only route to a basic operation; the Open command stays on the menu though double-click opens. | adopt | | interaction, menu |
| w95-05-51 | View operations: Open, Close, Properties, Help. | adapt | Open, Close, Get Info (Properties) and Help, using Apple's names (apple-desktop/1992-standard-menus.md). | menu |
| w95-05-52 | A new window opens at the top of its peers and is activated; a secondary window goes on top of its own application's order. | adopt | | popover-dialog, interaction |
| w95-05-53 | If the user interacts with another window before the new one opens, the new window does not take the top. | adopt | Do not steal focus from the window the user has since activated. | interaction |
| w95-05-54 | Whether a view is also editable depends on user, view type and content. | adopt | | interaction |
| w95-05-55 | Re-running the command that opened a window activates the existing one rather than opening another. | adopt | | interaction, popover-dialog |
| w95-05-56 | Closing a window need not end the object's processes; quitting closes windows; do not treat Close as Cancel. | adopt | | interaction, popover-dialog |
| w95-05-57 | When closing with unapplied changes that would be lost, ask: apply, discard or cancel; otherwise just close. | adopt | A dialog with Save, Don't Save and Cancel, in Apple's wording (apple-foundations/modality.md). | popover-dialog, messages |
| w95-05-58 | View shortcuts: CTRL+O opens, ALT+F4 closes, F1 Help, SHIFT+F1 context Help mode, double-click or ENTER the default command, ALT+double-click or ALT+ENTER Properties. | adapt | Command+O, Command+W, Command+? for Help, Return for the default command, Command+I for Get Info (apple-desktop/2009-keyboard-shortcuts.md). | menu, interaction |
| w95-05-59 | Double-click and ENTER open a view only when that view is the object's default command. | adopt | | interaction |
| w95-05-60 | Editing changes composition; changing a view (outline, zoom) is not editing. | adopt | | interaction |
| w95-05-61 | Target text editing at the input focus: pointer on button-down, navigation keys for keyboard, shown by the insertion point. | adopt | | text-field |
| w95-05-62 | Typing moves the insertion point one character along; multiline fields wrap automatically. | adopt | | text-field |
| w95-05-63 | Offer optional overtype mode with a block cursor, toggled by INSERT. | adapt | Optional, and only for code or data-entry fields; a block caret and an Overtype indicator in the status line; the Apple notes describe no overtype mode. | text-field |
| w95-05-64 | DELETE removes the character to the right, BACKSPACE to the left, text closes the gap; deleted text does not go to the Clipboard; provide at least single-level undo. | adapt | Delete removes left and Fn+Delete right on macOS (apple-desktop/2009-user-input.md); undo is multi-level (apple-foundations/undo-and-redo.md). | text-field, interaction |
| w95-05-65 | Deleting or typing over a text selection removes the whole block and replaces it with the input. | adopt | | text-field |
| w95-05-66 | Use handles (move, size, scale, crop, shape, auto-fill) suited to the object; title bar is a move handle, borders are sizing handles, a selected icon moves itself. | adapt | Square handles on selected drawing and chart objects; windows are the operating system's. | interaction, chart, images |
| w95-05-67 | A square box at an object's edge is the common handle; a solid handle can act, a hollow handle cannot. | adapt | Solid square for active handles; hollow outlined square for inactive, so shape and fill (not colour) carry the meaning. | interaction, shape |
| w95-05-68 | Ideal transactions apply immediately and can be undone; where impractical, use commit conventions. | adopt | | interaction, form |
| w95-05-69 | Always prompt apply or discard if a window closes with pending transactions. | adopt | | popover-dialog |
| w95-05-70 | A commit at one level may not be permanent (a text change needs a saved file). | adopt | | form, interaction |
| w95-05-71 | File-level commit commands: Save, Save As, Close with a save prompt. | adopt | | menu |
| w95-05-72 | Within a file: Repeat, Undo, Redo; in dialogs: OK commits and closes, Apply commits and stays, Cancel discards and closes. | adapt | Undo and Redo per apple-foundations/undo-and-redo.md; OK, Apply and Cancel as button roles in the dialog (apple-desktop/2009-panels-and-dialogs.md). | menu, popover-dialog, button |
| w95-05-73 | Process commands: Pause, Resume, Stop; Cancel implies restoring the prior state. | adopt | | progress, button |
| w95-05-74 | Turn commands like Options, Info, Summary Info and Format into properties of an object; Properties opens a secondary window. | adapt | A properties panel or dialog titled with the object's name; Get Info in Apple naming. | panel, popover-dialog |
| w95-05-75 | Reach properties of intangible objects by implication, a representation of the object, an entry on the related object's pop-up menu, or a Properties submenu (only if not otherwise easy). | adopt | | panel, menu |
| w95-05-76 | Properties is not the only route: views and toolbar controls can show properties too. | adopt | | panel, top-bar |
| w95-05-77 | Pen systems add a writing tool button, selection handle and editing window to text controls; size controls for the button; allow for the window taking focus. | leave | outside the desktop-only scope: pen writing tool | - |
| w95-05-78 | Pen editing gestures (circled-check, -c, -d, -m, -n, -p, -s, -t, -u, -x, -caret) and their targeting rules. | leave | outside the desktop-only scope: pen gestures | - |
| w95-05-79 | A transfer has an object, a destination and an operation; the destination decides the operation, and may reject, accept or accept a transformed subset. | adopt | | interaction |
| w95-05-80 | Move relocates without changing identity; Copy makes an independent duplicate that may differ in name or date; Link makes a connection. | adopt | | interaction |
| w95-05-81 | Offer both a command method and a direct manipulation method of transfer. | adopt | | interaction |
| w95-05-82 | Command method: select, Cut or Copy, navigate, Paste, with Cut, Copy and Paste on the Edit menu, the pop-up menu and optionally the toolbar. | adopt | | menu, interaction |
| w95-05-83 | Cut removes and Copy duplicates to the Clipboard; Paste completes; Copy and Paste Link inserts a linked object. | adopt | | interaction |
| w95-05-84 | Name Paste forms as `Paste [type name] [as type name \| to object name]`; use Paste alone for native content. | adapt | Paste and Paste and Match Style as Apple names them (apple-desktop/1992-standard-menus.md); typed forms only where a type conversion exists. | menu |
| w95-05-85 | Table of Paste forms: Paste, Paste [type], as Icon, Paste Link, Paste Link to, Paste Shortcut, Paste Special. | leave | outside the desktop-only scope: OLE embedding and linking | - |
| w95-05-86 | Offer only the Paste forms the destination can use; typically Paste and Paste Special; add a quick specialised form if the context warrants. | adopt | | menu |
| w95-05-87 | Replace the selection on paste where the destination has a specific insertion location; with only an insertion point, place it after the inserted object. | adopt | | text-field, interaction |
| w95-05-88 | In unordered or layered destinations make the pasted object the active selection and place it by context (pointer position for a pop-up paste, otherwise the next grid position). | adopt | | interaction |
| w95-05-89 | A pasted object linked to the selection (table data and graph) may be added beside it and become the selection. | adopt | | chart, interaction |
| w95-05-90 | Choose content or icon presentation of OLE objects from the Paste form; documents default to content. | leave | outside the desktop-only scope: OLE embedding and linking | - |
| w95-05-91 | Paste never changes the Clipboard, so it can be repeated; a later Cut or Copy replaces the entry. | adopt | | interaction |
| w95-05-92 | Direct manipulation moves the object by selecting and dragging; never make it the only transfer method; offer commands for basic transfers. | adopt | Matches apple-foundations/drag-and-drop.md: offer alternative ways. | interaction |
| w95-05-93 | The pen follows button 1 dragging conventions; barrel-drag equals button 2; there is no keyboard interface for direct manipulation. | leave | outside the desktop-only scope: pen input; the keyboard-alternative rule is replaced by apple-foundations/drag-and-drop.md, which asks for keyboard-reachable alternatives | - |
| w95-05-94 | Support drops onto any visible object, including inactive windows (the drop activates it); an object that cannot accept gives feedback. | adapt | Apple lets users drag from an inactive window without activating it (apple-foundations/drag-and-drop.md); drops on inactive windows are accepted. | interaction |
| w95-05-95 | The destination's context decides how dropped content is integrated and whether it adds to or replaces a selection. | adopt | | interaction |
| w95-05-96 | Default drag and drop uses button 1; the destination decides; never make a destructive operation the default, or confirm in a message box. | adopt | | interaction, messages |
| w95-05-97 | Press button 1, move, release at the destination; for pen the lift point. | adapt | Mouse only; the pen lift rule is out of scope. | interaction |
| w95-05-98 | Move is the usual default but the destination can reinterpret it as Copy, Link, Print, Send To or Copy Properties. | adapt | Apple: within one container move, across containers copy (apple-foundations/drag-and-drop.md). | interaction |
| w95-05-99 | Nondefault drag and drop uses button 2 and shows a pop-up of completion commands chosen by the destination. | adapt | Option-drag copies and Command-Option-drag makes an alias on macOS (apple-foundations/drag-and-drop.md); an optional context menu on secondary-button drop. | interaction, menu |
| w95-05-100 | Use the verbs Move Here, Copy Here, Link Here for native data; add the type name otherwise; use destination verbs (Print Here) and descriptive ones (Copy Properties Here). | adopt | | menu |
| w95-05-101 | General form `[Command Name] [type name \| object name] Here [as type name]`. | adopt | | menu |
| w95-05-102 | Table of completion commands incl. Move [type] Here, Link [type] Here, as Icon, Create Shortcut Here. | adapt | Keep Move Here, Copy Here, Link Here (Make Alias Here); the OLE forms are out of scope. | menu |
| w95-05-103 | One completion command is the default drag and drop command and is marked as such. | adopt | The default item is set in the heavier weight; no extra colour. | menu |
| w95-05-104 | Dropping on itself, pressing ESC, or choosing Cancel from the pop-up cancels a drag. | adopt | | interaction |
| w95-05-105 | Tell transfer from selection when dragging: a drag starting inside a selection transfers; outside, on white space, it selects. | adopt | | interaction, data-table |
| w95-05-106 | Autoscroll when an object is dragged to the edge of a scrollable area, depending on drag velocity: slow scrolls, fast does not. | adapt | Apple scrolls the destination automatically when over it and stops outside (apple-foundations/drag-and-drop.md); velocity gating kept as optional. | interaction, data-table |
| w95-05-107 | Sample the pointer on movement and on a 100 ms timer, keep at least 3 samples, compute velocity from at least the last two. | adapt | Implementation guidance: use the pointermove timestamps; 100 ms tick. | interaction |
| w95-05-108 | Velocity is (abs(x1-x2) + abs(y1-y2)) * 1024 / elapsed time. | adapt | Implementation detail; a plain pixels-per-second value is enough in a browser. | interaction |
| w95-05-109 | Hot zone for autoscroll is twice the width of a vertical scroll bar or height of a horizontal one. | adapt | A hot zone of twice the scroll bar thickness token along each scrolling edge. | interaction |
| w95-05-110 | Autoscroll only when the pointer is in the hot zone, velocity is below the threshold of 20 pixels per second, and the area can scroll that way. | adopt | Threshold 20 px per second. | interaction |
| w95-05-111 | Scroll by a natural unit (one line for text, the scroll arrow step) at a set frequency (for example four lines per second) with a 100 ms timer. | adopt | | interaction |
| w95-05-112 | Give consistent, sufficient feedback for transfers. | adopt | | interaction |
| w95-05-113 | On Cut remove the object from view, or show a checkerboard dither for pending cut; restore if another Cut or Copy comes first; weigh the inconsistency. | adapt | Pending Cut shown as a 50 percent opacity item (no dither pattern); removal on Paste. | interaction |
| w95-05-114 | Copy needs no special feedback; Paste needs only the inserted object, plus removing any alternate Cut look. | adopt | | interaction |
| w95-05-115 | During a drag show selected appearance on the object while its view has focus; optionally a transfer-state look; keep the original in place until the drop. | adopt | The origin shows a dimmed ghost until the drop completes. | interaction |
| w95-05-116 | Show a moving representation of the object that does not hide the insertion location: translucent or outline. | adopt | Translucent copy (apple-foundations/drag-and-drop.md). | interaction |
| w95-05-117 | Shape the representation by how the destination will take the object (icon for embed, outline table, translucent text for conversion). | adopt | | interaction |
| w95-05-118 | Show the destination's pointer (I-beam when inserting between characters). | adopt | | interaction |
| w95-05-119 | Show the operation at the pointer's lower right: nothing for move, plus for copy, the shortcut arrow for link. | adapt | CSS cursors `copy` and `alias`; Apple badges (apple-foundations/drag-and-drop.md). | interaction |
| w95-05-120 | Show destination receptivity with selection highlighting, optional animation, and a no-drop pointer. | adopt | Drop target highlight plus `no-drop` cursor, never colour alone. | interaction |
| w95-05-121 | Add specialised transfer commands when a form is frequent (Duplicate). | adopt | | menu |
| w95-05-122 | Delete removes an object from its container (a file goes to the Recycle Bin); Clear removes a container's content; Duplicate copies; Print prints on the default printer; Send To lists destinations. | adapt | Move to Trash for files; Delete for objects, Clear for container content; Share for Send To (apple-foundations/collaboration-and-sharing.md). | menu |
| w95-05-123 | Differentiate Delete (object) from Clear (container). | adopt | | menu |
| w95-05-124 | Shortcut keys CTRL+X, CTRL+C, CTRL+V for Cut, Copy and Paste; do not reassign them. | adapt | Command+X, Command+C, Command+V (apple-desktop/2009-keyboard-shortcuts.md). | menu, interaction |
| w95-05-125 | CTRL+drag toggles the default drag to a copy, with either button; ESC cancels a drag. | adapt | Option-drag copies on macOS; Escape cancels. | interaction |
| w95-05-126 | Do not treat the application interface as the only way to create objects. | adopt | | interaction |
| w95-05-127 | Copy and Paste is the basic creation paradigm; copies can serve as prototypes. | adopt | | interaction |
| w95-05-128 | New applies to an object type and creates an instance in one command. | adopt | | menu |
| w95-05-129 | Insert applies to a container and creates an object of a given type in it. | adopt | | menu |
| w95-05-130 | Support OLE so a wide range of objects can be created and inserted. | leave | outside the desktop-only scope: OLE programming interface | - |
| w95-05-131 | Use controls (tool buttons) to set a creation tool or mode. | adopt | A pressed tool button with a status line naming the mode. | button, interaction |
| w95-05-132 | A template is an object that automates creation; draw its icon as a pad with the small icon of the created type. | adapt | A template shown as a card or icon with the small type icon overlay, cut corner not rounded. | icons, card |
| w95-05-133 | New is the default operation of a template; place the new object beside the template's container, else in a common place or prompt, and tell the user where it appeared. | adopt | | interaction, messages |
| w95-05-134 | A link has a source and a reference; the reference has its own operations and properties (update frequency, source path, appearance) handled by its container. | adopt | | interaction |
| w95-05-135 | Present links in the right form: data link, jump (hyperlink), OLE linked object, shortcut icon. | adapt | Hyperlinks and shortcut/alias items; OLE and data links are out of scope as programming interfaces. | link |
| w95-05-136 | When a linked object is transferred store both an absolute and a relative path to its source; the destination chooses, relative is the usual default, fall back to the other on failure. | leave | outside the desktop-only scope: file path and link resolution plumbing | - |
| w95-05-137 | Optionally let the user choose absolute or relative path in the linked object's property sheet. | leave | outside the desktop-only scope: link resolution plumbing | - |
| w95-05-138 | A link operation on a linked object links to the linked object; if invalid, disable link commands when it is selected. | adopt | | menu |
| w95-05-139 | A single click may activate a jump but only selects a data link or OLE linked object; if a click does more than select, present the object as a button, show a hand pointer, or both. | adapt | Links are underlined text with the `pointer` cursor; items that act on click look like buttons. | link, button |
