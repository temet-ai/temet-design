---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Microsoft Windows User Experience: Chapter 6 General Interaction Techniques"
document: windows-1999
chapters:
  - "Chapter 6 General Interaction Techniques"
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 86-137 (printed pages 65-114; the chapter title page is PDF page 87, printed 65; PDF 137 is the Part 2 divider)
read: in full
---

# Chapter 6 General Interaction Techniques (Windows 1999)

## What it covers
The chapter covers the basic object-action interaction techniques for mouse and keyboard. Sections in order: Navigation; Selection (feedback, scope, hierarchical, mouse, auto-selection, keyboard, shortcuts); Common Conventions for Supporting Operations (multiple selection, default operations, viewing, editing, transfer, creation, linked objects, record processing). The real title is "General Interaction Techniques".

## Principles
- Techniques rest on an object-action paradigm: the user identifies an object, then an action to apply to it. Use them consistently so users transfer skills.
- Support the basic techniques for mouse and keyboard; tailor each technique to the strengths of the device (access keys rather than arrow keys imitating the mouse); make it easy to switch devices mid-interaction.
- Selection is the primary way users identify objects; the selection model is one of the most important parts of the interface.
- Design operations to be contextual: related to the selected object and its context.
- Shortcut techniques are efficient for experienced users but must never be the exclusive way to do a basic operation.
- The destination of a transfer determines its default operation.
- Commands are the base for transfers; direct manipulation is the shortcut. Avoid making direct manipulation the exclusive method.
- Avoid destructive defaults; give feedback for every selection and transfer.
- Applying an operation to a linked object applies to the link, not its source.

## Rules and values
### Navigation
- Navigating to an object is one of the most common ways to identify or reach it.

### Mouse Navigation
- Moving the mouse left or right moves the pointer left or right; moving it away from or toward the user moves the pointer up or down. The user can reach any screen location.

### Keyboard Navigation
- Keyboard navigation moves the input focus, the indication of where input goes. In text it is a text cursor or insertion point; in most other contexts it is a dotted rectangle. Display the input focus location in any active window.

### Basic Navigation Keys
- Navigation keys: the four arrow keys, HOME, END, PAGE UP, PAGE DOWN, TAB. With CTRL a navigation key increases the movement increment (RIGHT ARROW moves one character; CTRL+RIGHT ARROW moves one word). More keys may be defined.

| Press this key | To move the cursor | Press CTRL+this key to move the cursor |
|---|---|---|
| LEFT ARROW | Left one unit | Left one (larger) unit |
| RIGHT ARROW | Right one unit | Right one (larger) unit |
| UP ARROW | Up one unit or line | Up one (larger) unit |
| DOWN ARROW | Down one unit or line | Down one (larger) unit |
| HOME | Beginning of line | Beginning of data or file (top-most position) |
| END | End of line | End of data or file (bottom-most position) |
| PAGE UP | Up one screen (previous screen, same position) | Left one screen (or previous unit, if left is not meaningful) |
| PAGE DOWN | Down one screen (next screen, same position) | Right one screen (or next unit, if right is not meaningful) |
| TAB | Next field (SHIFT+TAB moves in reverse order) | Next larger field |

- Unlike mouse navigation, keyboard navigation typically affects existing selections. Optionally support the SCROLL LOCK key to scroll without affecting selections; the keys then scroll the appropriate increment.

### Other Forms of Navigation
- Commands or interface elements can navigate: opening a document, clicking a link and switching windows each move from one context to another; viewing operations can be navigation.

### Selection
- Selection is how the user identifies objects. An explicit selection is an action by the user; the user then specifies an action for it.
- An implicit selection is inferred or implied by context; it works best where the object-action association is simple and visible (dragging a scroll box selects and moves it at once; selecting a character may implicitly select its paragraph).
- A selection can be a single object or multiple objects. Multiple selections are contiguous (logically adjacent, also a range selection) or disjoint (spatially or logically separated).
- Multiple selections are also homogeneous (all same type or property settings) or heterogeneous. A homogeneous set can be heterogeneous in some aspects (bold and italic text is homogeneous in object type, heterogeneous in font values). Homogeneity affects which operations or properties you expose.

### Selection Feedback
- Always give visual feedback for explicit selections when the user makes them, so the effect is visible; show the right selection appearance for each object; the form depends on the object and context.
- Immediate feedback for implicit selection is not always needed; show effects in other ways (the scroll box moves with the pointer; a word selection that implies the paragraph is reflected by including paragraph properties when the user chooses Properties, not by highlighting the paragraph).

### Scope of Selection
- The scope is the area within which other selections count as part of the same selection set. Two icons in one folder window are one set; they are independent of the window's scroll bar, a menu, the window itself and selections in other windows. Selections in different scopes are independent.
- Scope defines the operations available for the selected items and how they apply.

### Hierarchical Selection
- Range selections normally include objects at the same level. A user may elevate a range selection to the next higher level when that level extends beyond the immediate containment of the object but is within the same window. When the user adjusts the range back within the containment of the start, return to the original level.
- Figure 6.1: a table cell. 1: user selects within a cell (character level). 2: user extends the selection into the next cell, selecting both cells (cell level). 3: user returns to the original cell, back to character selection.

### Mouse Selection
- Selection with the mouse relies on clicking and dragging. Clicking selects a single item or location. Dragging selects one range of all objects logically included from button-down to button-up.
- If dragging also moves objects, use keyboard-modified mouse selection or region selection for multiple selection.

#### Basic Selection
- Support selection with either mouse button. On button press, set the starting (anchor) point. If the user drags while pressing, extend the selection to the object nearest the pointer hot spot; if the user drags back inside the selection, reduce it to the object nearest the pointer. Track the selection with the pointer so the user can adjust a range dynamically. Show selection feedback for included objects.
- Release of the primary button ends the selection and sets the active end. If the user selects with the secondary button, show the shortcut menu for the selection when the button is released.
- Optimise for a single object or single range: a new selection within the scope of an existing one cancels the previous selection.
- Reset the selection when the user presses the button with the hot spot outside, not on, any existing selection. If the pointer is over a selected item, do not cancel the selection; decide by whether the primary or secondary button was pressed.
- If the primary button is pressed and the pointer does not move from the button-down point, the effect of release depends on context. Support what fits the task: no effect on the existing selection (most common and safest); the object under the pointer gets a special designation (next anchor point, or a subselection); the selection is reset to only the object under the pointer.
- If the secondary button is pressed, the selection is not affected but its shortcut menu is shown.
- Selection can be inferred from logical proximity (pointer on blank space beyond the end of a line selects to the end of the line).

#### Selection Adjustment
- Adjust selections (add or remove elements) with keyboard modifiers plus the mouse.
- CTRL is the disjoint (toggle) modifier. With CTRL held on a new selection: keep existing selections in that scope; reset the anchor point to the new button-down point; toggle the selection state of the object under the pointer (select if unselected, cancel if selected). Disjoint techniques may not apply everywhere.
- A CTRL-modified drag applies one state to every object included from the anchor point to the current pointer location: if the first included object is not selected, select all in the range; if it was selected, cancel it and all in the range regardless of their state.
- Figures (text sequences): drag to make an initial selection (anchor at button-down, active end at button-up); then CTRL+drag creates a disjoint selection and resets the anchor.
- The user must press CTRL before the mouse button for a toggle selection; the toggle selection continues until the button is released even if CTRL is released first.
- SHIFT adjusts (extends) a single or range selection. When the user presses the button holding SHIFT, move the active end from the anchor point to the pointer; keep tracking while dragging, like a range drag. On release set the active end to the object nearest the release point. Do not reset the anchor point.
- Only the selection made from the current anchor point is adjusted; other disjoint selections are untouched unless the extent overlaps one.
- The effect on each object depends on the first item in the range: if the first item is already selected, select (do not toggle) all in the range; otherwise cancel (do not toggle) the selection of all in the range.
- The user must hold SHIFT before pressing the button; adjustment continues until release even if SHIFT is released first.
- SHIFT always adjusts from the current anchor point, so the user can adjust a single selection or a CTRL-modified disjoint selection. Figures show: drag then SHIFT+drag gives the same result as an initial selection; drag, CTRL+drag, then SHIFT+drag adjusts from the anchor to button-down and tracks to button-up.
- Figure 6.2: spreadsheet. 1: drag from A2 to B3 selects four cells. 2: SHIFT+click C4 extends. 3: CTRL+click A6 starts a disjoint selection. 4: SHIFT+click C6 extends from the new anchor.
- Figure 6.3: objects. 1: click the first item. 2: SHIFT+click the next item to extend. 3: CTRL+click another item to make a disjoint selection.

| Operation | Mouse action |
|---|---|
| Select object (range of objects) | Click (drag) |
| Make disjoint selection of noncontiguous objects (range of objects) | CTRL+click (drag) |
| Adjust current selection to object (or range of objects) | SHIFT+click (drag) |

#### Region Selection
- In Z-ordered (layered) contexts where objects overlap, selection can start on the background (white space). Draw a bounding outline (marquee) to set the range; usually a rectangle, but other shapes including free-form are possible.
- On button press and pointer movement display the bounding outline; objects included take their selection state by the rules above, including SHIFT and CTRL.
- Decide by context whether an object must be fully enclosed or merely intersected; always give selection feedback that shows which method applies. On release remove the bounding region but keep the selection feedback.

### Auto-Selection
- Web-style or hover selection: the user points at an object and pauses briefly for a system-defined time-out; the object is selected, and one click carries out the action.
- Use it to simplify selecting and activating, or to emulate Web-style interfaces. Always give feedback that cues the different functionality, such as the recommended link visual feedback, and play the system selection sound.
- For non-text objects such as icons, check whether the current system setting is conventional or hover selection. Hover selection is automatic for system List View controls when the user sets the option in Control Panel.

### Keyboard Selection
- With keyboard selection, selected objects are defined by the input focus: an insertion point, a dotted outline box or another visual indication.
- In some contexts selection is implicit with navigation: on a navigation key move the focus and automatically select the object there.
- In others, move the focus and require an explicit selection with the Select key. The recommended Select key is the SPACEBAR, or CTRL+SPACEBAR if the spacebar conflicts; otherwise define a fitting key. The Select key may toggle selection state.

#### Contiguous Selection
- In text, the user moves the insertion point with navigation keys; set the anchor there. On SHIFT with any navigation key or combination (such as CTRL+END), set that location as the active end and select all characters between anchor and active end; do not move the anchor.
- A following navigation key cancels the selection and moves the insertion point. LEFT or RIGHT ARROW moves the insertion point to the end of the former selection range; UP or DOWN ARROW moves it to the previous or next line at the same relative location.
- In lists where objects are logically contiguous, the state of objects from anchor to active end depends on the object at (or first traversed from) the anchor: if selected, select all in the range regardless of state; if not selected, cancel selection of all in the range.

#### Disjoint Selection
- Use the Select key for disjoint selection: establish the initial selection with navigation keys or SHIFT+navigation, move to a new location with navigation keys, then press the Select key to add a selection.
- To optimise for a single object or range, reset the selection to the new location on each navigation key. Disjoint selection then needs the Add mode key (SHIFT+F8): navigation keys move the insertion point without affecting selections or anchor; the Select key toggles the selection at the new location and resets the anchor there; SHIFT+navigation always adjusts from the current anchor.
- Pressing Add mode a second time toggles out of the mode and keeps the selections made. Then a new selection in that scope returns to the single-selection behaviour: cancel existing selections and reset to only the new one.

### Selection Shortcuts
- Double-click with the primary button is a shortcut for the default operation of an object. In text it commonly selects a word; select the word and the space following it, but not punctuation marks. Double-click as a selection shortcut applies only to text; in other contexts it may do other things.
- Specialised shortcuts are allowed (selecting a column label selects the whole column). Because they do not generalise, never make them the only way to select.

### Common Conventions for Supporting Operations
- Operations can be supported by direct manipulation of the object or its control point (handle), menu commands, buttons, dialog boxes, tools or programming; supporting one does not exclude others (a window can be sized with the Size command and by dragging a border).
- Make operations contextual: determine which commands, properties and other aspects are available from the object's characteristics and context (relationships); context may add or suppress traits.

### Operations for a Multiple Selection
- Show the intersection of the operations that apply to the members; the selection's context may add or filter out operations.
- The effect of an operation on a multiple selection can be relative to a particular member (an alignment command relative to one identified object).
- Limit operations to the scope of the selected objects (deleting a word in one window does not delete selections in other windows, unless they show the same selected objects).

### Default Operations and Shortcut Techniques
- A default operation is the one assumed when the user uses a shortcut technique such as double-click or drag-and-drop. Double-clicking a folder opens it (default command Open); in text it selects the word (default Select Word).
- For drag-and-drop with the primary button a default operation must be defined; the drop destination determines it (move, copy, link or other).
- Shortcut techniques give efficiency for experienced users but need more skill and not all objects define a default; avoid them as the exclusive way to perform basic operations (double-click opens a folder, yet Open is on a menu).

### Viewing Operations
| Operation | Action |
|---|---|
| Open | Opens an object in its primary viewer. For containers such as folders and documents it shows the content. Whether the view allows modification depends on the object's properties. |
| Close | Closes a window. |
| Edit | Opens a container object for modification. Where possible the object should be editable in the existing view; if not, open it in another window. |
| Go | Displays another location, typically in the same window. |
| Refresh | Updates the view of the information in a window. |
| Browse | Browses folders, tree structures or Internet sites. |
| Find | Locates a specific file, object, computer, Web site, server, term or phrase. |
| New Window | Opens another primary window for the object or data being viewed. |
| Properties | Shows the properties of an object, typically in a property sheet window. |

- When the user opens a new window, show it at the top of the Z order of its peer windows and activate it. Primary windows are usually peers. Show an application's supplemental or secondary windows at the top of that application's local Z order, not of other primary windows.
- If the user interacts with another window before the new window opens, the new window does not take the top: it appears where it would if the user had activated another window. Figure: opening A then B puts B on top of A; if the user clicks back in A before B shows, A stays active and on top and B appears behind A.
- Whether the view is editable depends on user permissions, the view type and the content.
- Re-running the command that opened a window activates the existing window instead of opening another (choosing Properties for an object whose property sheet is open activates it). Per user desktop.
- Closing a window does not necessarily quit the processes for the object (closing a printer window does not cancel queued prints). Quitting an application closes its windows, but closing a window does not necessarily quit the application. Commands such as OK and Cancel also close a secondary window; avoid assuming Close equals Cancel.
- If the user closes a window with changes that would be lost unless applied, show a message asking whether to apply, discard or cancel the close. If there are no outstanding changes, or pending changes are kept for next time, remove the window.

#### Shortcuts for Viewing Commands
| Shortcut | Operation |
|---|---|
| Double-click (primary mouse button) or ENTER | Performs the default command. Opens a primary window for an object; for containers shows the content. |
| ALT+F4 | Closes a window. |
| F1 | Displays a window with contextual Help information. |
| SHIFT+F1 | Starts context-sensitive Help mode. |
| ALT+double-click or ALT+ENTER | Shows the properties of an object in a window, typically a property sheet. |

- Use double-click and ENTER to open a view only when that view command is the object's default: double-clicking a folder opens it; double-clicking a sound plays it (Open is the default for folders, Play for sounds).

### Scrolling
- When a view holds more than fits, support scrolling or panning or both. Scrolling is movement back and forth in any data stream: slide shows (Next Slide, Previous Slide), forms (Next Record, Previous Record), calendars (Next Day, Previous Day, or Week, Month, Year).
- Data always moves relative to its frame: scrolling up moves toward the beginning of the data and moves the data downward in the view; scrolling down moves toward the end and the data upward; scrolling left moves toward the left side of the data and the data rightward; scrolling right moves toward the right side and the data leftward.
- With the mouse, scroll with a scroll bar or similar control that supports clicking or dragging. Scrolling typically does not change selection (unless SHIFT or CTRL is also pressed) or move the input focus.
- Wheel button support: rotate forward (toward the monitor) scrolls up; rotate backward (toward the user) scrolls down. In horizontally scrolling documents, forward scrolls left (same as the left scroll arrow) and backward scrolls right (the right arrow); selection is not affected.
- For long documents consider scrolling three lines of text per wheel notch by default; very short documents or lists may scroll one line at a time. Never scroll more than the number of lines showing in the window.
- With the keyboard use the arrow keys and optional HOME, END, PAGE UP, PAGE DOWN; these typically also move the input focus and change selection (unless SHIFT or CTRL is also pressed).

### Panning
- Panning is continuous scrolling: data scrolls until the user reaches the place and ends the operation; the user controls speed and direction; the selected object does not change.
- Panning starts when the user presses the button to set the origin; data moves relative to it as the user drags. Support it with a special panning tool or command.
- Use the pointer's distance from the origin to set speed. Optionally show an origin mark bitmap at the origin throughout and remove it on completion. Origin marks: two-dimensional panning, vertical-only one-dimensional, horizontal-only one-dimensional (three images).
- With a wheel button: press the wheel to set the origin, then drag; drag up moves toward data above the origin; drag left moves toward data left of the origin.
- Change the pointer during panning by direction:

| Screen location | Use |
|---|---|
| Over the origin mark | Two-dimensional panning |
| Over the origin mark | Vertical-only one-dimensional panning |
| Over the origin mark | Horizontal-only one-dimensional panning |
| Over the drag location | Pan up |
| Over the drag location | Pan down |
| Over the drag location | Pan left |
| Over the drag location | Pan right |
| Over the drag location | Pan up-left |
| Over the drag location | Pan up-right |
| Over the drag location | Pan down-left |
| Over the drag location | Pan down-right |

(The pointer glyphs did not survive OCR, PDF page 110.)
- The relation between panning speed and the distance from the origin has a large effect on usability. Three zones: a neutral zone four pixels wide around the origin where no panning occurs; a delayed panning zone where speed is slow and usually scrolls by the smallest logical unit; an accelerated panning zone where speed grows exponentially, increasing the scrolled area up to a maximum as the user moves away (the maximum scroll unit is generally the amount of data visible in the frame at once). With faster panning the user may not be able to follow the data.

### Automatic Scrolling
- With a wheel button, optionally support an automatic scrolling mode where the document scrolls by itself, good for reading and skimming. The user controls direction and speed, with a flatter acceleration curve for finer control when reading.
- Start when the user clicks the wheel button. Cancel when the user clicks the wheel again or any other mouse button, or presses any key; ignore the function assigned to that key and return to the state before automatic scrolling. The same origin marks and pointers as panning can be used unless you supply your own controls.

### Zooming
- Zooming changes the magnification of a document or data; use a special control or command.
- With a wheel mouse: CTRL plus wheel rotation. Forward (toward the monitor) increases the zoom percentage (zoom in); backward decreases it. Mouse properties in Control Panel may reverse the direction.
- Set the increment by range and granularity of zoom levels; typical change is 10 to 20 percent per wheel notch. If the typical working level is 100 percent, make it the upper or lower bound so users can return without counting notches. Applications with no typical level (such as maps) should make it easy to move between maximum and minimum. Target a range of no more than seven levels.
- Zooming can also move between representations of data (outline levels, hierarchies, more or less detail). With a wheel mouse use SHIFT plus wheel: forward shows more detail (expands an outline or hierarchy), backward shows less (collapses). Set the zoom relative to the item the pointer is on, not the current selection, so a hierarchy can be traversed without selecting at each level.

### Editing Operations
- Editing changes (adds, removes, replaces) a fundamental aspect of an object's composition. Changing the view (outline or magnified view) is not editing.

### Editing Text
- Target the input focus at the text to edit. With the mouse the focus follows the click or drag location; with the keyboard, the navigation keys. The visual sign that a text field has focus is the text cursor (insertion point).

#### Inserting Text
- Place the insertion point and type; move the insertion point one character right (or left, depending on the language) per character typed.
- In multi-line fields, wordwrap: text moves to the next line automatically when input exceeds the width of the text entry area.

#### Overtype Mode
- An optional mode that replaces existing characters one for one as new text is typed. Show it with a block cursor at the current character position (it looks like a selection of that character), giving a visual cue (Figure 6.4). Use the INSERT key to toggle between normal insert and overtype.

#### Deleting Text
- DELETE removes the character to the right of the insertion point; BACKSPACE removes the character to the left. In both, move text in the direction of the deletion to fill the gap (auto-joining). Do not place deleted text on the Clipboard; provide at least a single-level undo.
- With a text selection, DELETE or BACKSPACE removes the whole selected block. Delete a text selection when new text is typed directly or transferred in, replacing it with the new input.

### Handles
- Objects may have control points called handles for moving, sizing, scaling, cropping, shaping or auto-filling. The type depends on the object: the title bar is a window's move handle; window borders are sizing handles; a selected icon is its own move handle.
- A common handle is a square box at the edge of an object (Figure 6.5). A solid interior implies the handle can perform an operation (sizing, cropping, scaling). A hollow handle means no operation is currently supported; it can show selection even when no operation is available.
- Handles must never be smaller than a resizable window border, so they are visible and easy to target. As handles are mostly dragged with the mouse, provide a separate keyboard mechanism to move or resize (a property sheet for location and size values, and nudging with the arrow keys).

### Transactions
- A transaction is a unit of change to an object, from one operation to a set of operations. Ideally transactions apply immediately and can be rolled back (undone). Where that is impractical, use the established commit conventions.
- If a window is closed with pending transactions, always ask whether to apply or discard them.
- A commit at one level may not be permanent (font changes may need the file saved).

| Command | Function (file level) |
|---|---|
| Save | Saves all interim edits (checkpoints) and begins a new editing session. If the document has no name, prompts for one, as Save As does. |
| Save As | Saves the file with all interim edits to a new file name and begins a new editing session. |
| Close | Prompts the user to save uncommitted edits. If confirmed, saves the interim edits and removes the window. |

Use Save where file transactions apply to an entire file and commit at once; it may not apply to individually committed transactions such as record processing.

| Command | Function (within a file) |
|---|---|
| Repeat | Duplicates the last or latest user transaction. |
| Undo | Reverses the last, or a specified, transaction. |
| Redo | Restores the most recent, or a specified, undone transaction. |
| OK | Commits pending transactions and removes the window. |
| Apply | Commits pending transactions but does not remove the window. |
| Cancel | Discards pending transactions and removes the window. |

| Command | Function (process transactions) |
|---|---|
| Pause | Suspends a process. |
| Resume | Resumes a suspended process. |
| Stop | Halts a process. |

Cancel can halt a process but implies the state is restored to what it was before the process began.

### Properties
- Define and organise the properties of an application's components; commands such as Options, Info, Summary Info and Format often describe features that can be properties of an object. Properties is the common command; on choosing it show a secondary window with the object's properties.
- For visible objects (selected text, cells, drawing objects) access is straightforward. For less tangible objects such as paragraphs: include them by implication (properties of a text selection also give the containing paragraph's); or represent the object (a page graphic in a special area such as the status bar); or add property entries to the menu of a related object (a text selection's shortcut menu gets a paragraph entry); or use the cascading submenu of the Properties command for individual entries, only if properties are not easily reached otherwise, since many entries clutter a menu.
- Properties is not the only route: folder views show properties of stored objects; toolbar controls can show properties of the selection.

### Transfer Operations
- Transfers move, copy or link objects between locations; printing is a transfer (copy to a printer).
- A transfer has three components: the object, the destination and the operation; they may be explicit or implicit.
- The destination determines the operation. A default and other operations are defined from the source information and the destination's compatibility and capabilities. A destination can: reject the object; accept it; accept a subset or transformed form (extract content or properties, discard the container, or convert to a new type).

| Operation | Description |
|---|---|
| Move | Relocates or repositions the selected object. Not the same as copying and deleting the original, since a move does not change identity. |
| Copy | Makes a duplicate that is independent of the original. It may differ in some properties (name, creation date); if a component restricts copying, only the unrestricted parts are copied. |
| Link | Creates a connection between two objects; the result is usually an object in the destination that gives access to the original. |

- Two methods support transfers: the command method and the direct manipulation method.

### Command Method
- Use Cut, Copy and Paste on the Edit drop-down menu and on the shortcut menu of a selected object, with the standard shortcut keys; toolbar buttons are optional.
- Steps: make a selection; choose Cut (removes the selection and transfers it, or a reference to it, to the Clipboard) or Copy (duplicates it to the Clipboard); navigate to the destination and set the insertion location if appropriate; choose Paste.
- Cut and Paste removes the selection from the source and relocates it. Copy and Paste inserts an independent duplicate and leaves the original. Copy and Paste Link or Paste Shortcut inserts an object linked to the source.
- Choose a Paste form that shows how the object will arrive. Plain Paste means native content. Other forms use: Paste [type name] [as type name | to object name]; for example Paste Cells as Word Table.

| Command | Function |
|---|---|
| Paste | Inserts the Clipboard object as native content (data). |
| Paste [type name] | Inserts it as an embedded object that can be activated directly in the destination. |
| Paste [type name] as Icon | Inserts it as an embedded object displayed as an icon. |
| Paste Link | Inserts a data link; the value is integrated or transformed as native content and stays linked to the original so changes show in the destination. |
| Paste Link to [object name] | Inserts a linked object displayed as a picture of the copied object, linked so changes to the source show in the destination. |
| Paste as Hyperlink | Inserts a hyperlink that supports navigating to the copied object. |
| Paste Shortcut | Inserts a linked object displayed as a shortcut icon, linked to the source. |
| Paste Special | Shows a dialog box that gives explicit control over how to insert the Clipboard object. |

- Use the destination's context to choose which paste forms to offer, based on its options, the forms the source provides and the destination's purpose (a printer defines its own context). Typically only Paste and Paste Special are needed. Paste can change dynamically to show the destination's default or preferred form. Paste Special handles special forms; add Paste Link when fast access to a specialised form is reasonable.
- Use the destination's context for side effects:
  - A destination with a specific insertion location: replace the destination's selection with the transferred data. In text with an insertion point but no selection, put the insertion point after the inserted object.
  - Destinations with non-ordered or Z-ordered contexts and no explicit insertion point: add the object and make it the active selection; place it by context. With a shortcut menu Paste, use the pointer location at the click; with no clue, use the best-fitting spot, such as the next grid position.
  - If the new object is automatically linked to the active selection (table data and a graph), you may insert it in addition to the selection and make it the new selection.
- Use context to decide between showing an embedded or linked object as content (a view or picture of its data) or as an icon. Paste Shortcut implies a link as an icon; Paste Special has options for display. With no user preference the destination decides. For documents show the inserted object as content; if icons fit your application better, make the default paste display an icon.
- Executing Paste must not change the Clipboard content. Data can be pasted repeatedly, each paste producing copies of the original. A later Cut or Copy replaces the last Clipboard entry.
- Optionally support Move To and Copy To; supply a dialog listing possible destinations to choose from.

### Direct Manipulation Method
- The command method suits transfers that need navigation between source and destination. Direct manipulation (select and drag to the destination) is natural and quick for many transfers but needs motor skills some users lack, so avoid it as the exclusive method. Best: commands for basic transfers and direct manipulation as the shortcut.
- Support drop onto any visible object, even inactive (a window or icon); the drop activates the window. If an inactive object cannot accept a drop, it or its container must give feedback.
- The destination's context decides how a dropped object is integrated and shown: native data, an object, a partial form (its properties) or a transformed object; and whether it replaces or adds to a selection (formats available, the destination's purpose, the drop location, selected modes or tools, such as a tool for copying properties).

#### Default Drag-and-Drop Transfers
- A default drag-and-drop uses the primary button; the destination's default operation applies, decided from the object (and formats) and the destination context. Avoid a destructive operation as the default; if unavoidable, show a message box to confirm.
- Users can transfer between your documents and to system resources such as folders and printers. Follow the system convention: press the primary button on an object, move with the button down, release at the destination.
- Move is the most common default, but the destination can choose another: Copy, Link, a destination command such as Print or Send To, or a specialised transfer such as Copy Properties.

#### Nondefault Drag-and-Drop Transfers
- A nondefault drag-and-drop uses the secondary button. On release the destination shows a shortcut menu of completion commands (Figure 6.6: Move Here, Copy Here, Link Here, separator, Cancel). The destination decides which commands to show, usually using source information.
- Use Move Here, Copy Here and Link Here when the object is native data of the destination; otherwise name the type. Use context-specific verbs (a printer shows Print Here); use more descriptive verbs for partial or transformed results (Copy Properties Here, Transpose Here).
- General form: [Command Name] [type name | object name] Here [as type name].

| Command | Function |
|---|---|
| Move Here | Moves the object to the destination as native content (data). |
| Copy Here | Copies the object into the destination as native content. |
| Link Here | Creates a data link; the value is integrated or transformed as native data and stays linked so changes show in the destination. |
| Move [type name] Here / Copy [type name] Here | Moves or copies the object as an embedded object shown in its content presentation, activatable in the destination. |
| Link [type name] Here | Creates a linked object shown as a picture of the selected object, linked so changes show in the destination. |
| Move [type name] Here as Icon / Copy [type name] Here as Icon | Moves or copies it as an embedded object displayed as an icon. |
| Create Shortcut Here | Creates an object linked to the selected object, shown as a shortcut icon. |

- Define and show one command in the shortcut menu as the default drag-and-drop command; it matches dragging with the primary button.

#### Canceling a Drag-and-Drop Transfer
- Dropping an object back onto itself cancels the transfer. ESC during a drag cancels. A nondefault transfer's shortcut menu includes Cancel.

#### Differentiating Transfer and Selection When Dragging
- Dragging does both selection and transfer, so give a convention to tell them apart; choose by context or give specialised handles. The common technique: if the pointer starts within an existing selection, the drag is a transfer; if it starts outside, on white space, the drag is a selection.

#### Scrolling When Transferring by Dragging
- When dragging between scrollable areas (window, pane, list box), the target may be outside the area or off-screen. Auto-scroll when the object is dragged to the edge of the scrollable area; use drag velocity to tell the cases: slow at the edge scrolls; fast does not.
- Sample the pointer position at the start of the drag, each time the mouse moves and on an application timer (every 100 milliseconds recommended; no timer needed if using drag-and-drop support). Keep at least three samples, newest replacing oldest. Compute velocity from at least the last two positions.
- Velocity: sum the distances between adjacent samples and divide by the sum of elapsed times. Distance is abs(x1 - x2) + abs(y1 - y2) (an approximation, not the square root of the sum of squares, for speed). Multiply by 1024 and divide by elapsed time; the 1024 multiplier avoids integer-division loss.
- Define a hot zone along the edges of the scrollable area and a scroll time-out value. Use twice the width of a vertical scroll bar or the height of a horizontal scroll bar for the hot zone width.
- Scroll if all hold: the pointer is in the hot zone; the current velocity is below a threshold; the area can scroll in the direction of that hot zone. Recommended threshold velocity: 20 pixels per second. Figure 6.7: auto-scroll hot zone at the area edge.
- Scroll by a unit suited to the data (text: one line vertically; use the same granularity as the scroll bar arrows). For continuous scrolling pick a frequency (for example four lines per second); after the velocity check starts auto-scroll, set a timer (for example 100 milliseconds); on expiry, if the time since the last scroll exceeds the scrolling period scroll one more unit, otherwise reset the timer and check again.

### Transfer Feedback
- Transfers are very common, so consistent, sufficient feedback matters.

#### Command Method Transfers
- On Cut, remove the selected object visually. If that is impractical, show the object with a special appearance meaning cut but pending (the system shows icons in a checkerboard dither). Restore its look if the user cuts or copies another object before pasting (cancels the pending cut). Weigh the cost of inconsistency before using the alternate feedback.
- Copy needs no special feedback. Paste needs none beyond showing the inserted object; if you showed a pending-cut look, remove it now.

#### Direct Manipulation Transfers
- Provide feedback for the object, the pointer and the destination:
  - Object: show its selected appearance while the view has focus. Optionally add a transfer-state look (for a move, the checkerboard dither used for cut icons); change it with the default completion operation of the destination under the pointer. Keep the object's image at the original location until the transfer completes, as a visual cue and reference.
  - Show a representation of the object that moves with the pointer, telling how it will appear at the destination without hiding the insertion location. A translucent or outline form works (Figure 6.8). The source gives its initial appearance but any destination may change it: embed as an icon shows an icon; native content shows content (a table becoming a table shows an outline or translucent table; a table becoming text shows a translucent presentation of the first few words).
  - Pointer: show the pointer for the destination context, usually the insertion pointer (the I-beam when dropping between characters). Show the transfer operation at the lower right of the pointer (Figure 6.9): no extra glyph for move, a plus sign (+) for copy, the shortcut arrow graphic for link.
  - Destination: show receptivity with selection highlighting and optionally animation or a representation of the object; show the "no drop" pointer over a destination that cannot accept the object (Figure 6.10).

### Specialized Transfer Commands
| Command | Function |
|---|---|
| Delete | Removes an object from its container. A file goes to the Recycle Bin. |
| Clear | Removes the content of a container. |
| Duplicate | Copies the selected object. |
| Print | Prints the selected object on the default printer. |
| Send To | Shows a list of possible destinations and transfers the object to the one chosen. |

Delete and Clear are often used synonymously; differentiate them by applying Delete to an object and Clear to the container of an object.

### Shortcut Keys for Transfer Operations
| Shortcut | Operation |
|---|---|
| CTRL+X | Cut. |
| CTRL+C | Copy. |
| CTRL+V | Paste. |
| CTRL+drag | Toggles the meaning of the default direct manipulation transfer to Copy, if the destination supports it; works with either mouse button. |
| ESC | Cancels a drag-and-drop transfer. |

- Do not reassign these keys to other commands.

### Creation Operations
- Creation is common. Avoid treating an application's interface as the only way to create objects. Creation usually starts from a predefined object or specification.

### Copy Command
- Copying an existing object is the basic way to create new ones; copies can be edited and serve as prototypes. Copy and Paste and drag-and-drop supply it.

### New Command
- New is a command applied to a specific object that automatically creates a new instance of its type. It differs from Copy and Paste in being one command that generates a new object.

### Insert Command
- Insert is like New but applies to a container to create a new object, usually of a given type, in it. Use it for native data types and for objects of other types; support Microsoft COM to allow many kinds of objects, and to insert your objects into files from other COM and OLE applications.

### Using Controls
- Controls can create objects automatically: buttons in a drawing application choose tools or modes for creating shapes or controls; buttons can also insert COM objects.

### Using Templates
- A template is an object that automates creating a new object. Show a template icon as a pad bearing a small icon of the type to be created (Figure 6.11).
- Make New the template's default operation; it starts creation, either automatic or asking for input. Place the new object in the same location as the template's container; if impractical, use a common location such as the desktop, or prompt for a destination during creation. In the former case show a message box saying where the object will appear.

### Operations on Linked Objects
- A link connects two objects, representing or giving access to another object in the same or another container. Parts: the link source (referent) and the link or linked object (reference). A linked object often has its own operations and properties (update frequency, source path, appearance), provided by its container.
- Links appear in different ways: a data link propagates a value between objects (two worksheet cells, a table and a chart); hyperlinks (jumps) navigate; a Web link (URL) is a hyperlink; an OLE linked object gives access to any operation of its source and a presentation of it; a shortcut icon is a link shown as an icon.
- When a linked object is transferred, store both the absolute path (precise location from the root) and the relative path (location relative to the current container) to the link source.
- The destination decides which path to use when the user reaches the source; relative is the most common default. If the chosen path fails, use the other. Example: copying a linked object and its source to another place gives a duplicate whose relative path leads to the duplicate source and whose absolute path leads to the original source. Accessing the duplicate should infer the duplicate source; if that fails (the duplicate source was deleted), use the absolute path to the original.
- Optionally make the preferred path a field in the linked object's property sheet.
- An operation applied to a linked object applies to the linked object, not its source: linking a linked object gives a linked object linked to a linked object. If invalid or inappropriate (the linked object gives no meaningful context), disable link commands or options when a linked object is selected.
- Activation depends on the link kind: one click navigates a hyperlink, but one click only selects a data link or linked object. If a single click does anything other than select, mark the object as a button control, show the hand pointer when over it (Figure 6.12), or both.

### Record Processing
- Record-processing (transaction-based) applications focus on records through multiple views, forms and reports instead of opening and saving files; how records are structured decides what can be stored and in what format.
- Much of the guide applies: principles and methodology, and the conventions for input, navigation and layout in forms and reports. Data-entry conventions:
  - Provide reasonable default values for fields.
  - Use the appropriate controls (drop-down list boxes instead of long lists of option buttons).
  - Distinguish text entry fields from read-only text fields.
  - Design logical, smooth navigation: order fields as the user moves through them; auto-exit text boxes are often good for predefined formats such as time or currency.
  - Validate data as close to the point of entry as possible; use input masks to restrict data types or list boxes to restrict the range of choices.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-06-01 | Use an object-action paradigm: the user identifies an object, then the action. | adopt | Select first, then act through the toolbar, context menu or keyboard. | interaction, principles |
| w99-06-02 | Support mouse and keyboard techniques; tailor each to its device; let the user switch devices mid-interaction. | adopt | | interaction, accessibility |
| w99-06-03 | Keyboard navigation moves the input focus; show the focus location in any active window; focus is a text cursor in text and a dotted rectangle elsewhere. | adapt | A 2 px focus ring token on every focusable element instead of a dotted rectangle; text cursor in text. | accessibility, interaction |
| w99-06-04 | Arrow keys, HOME, END, PAGE UP, PAGE DOWN and TAB navigate; CTRL enlarges the increment (character to word, line start to text start). | adapt | Same keys; Option and Command replace Ctrl as the larger-increment modifier on Apple desktop. | interaction |
| w99-06-05 | TAB moves to the next field, SHIFT+TAB reverses, CTRL+TAB to the next larger field. | adapt | Tab and Shift+Tab in DOM order; Ctrl+Tab belongs to the browser or window and is not claimed. | accessibility, form |
| w99-06-06 | Keyboard navigation typically affects selection; optionally a SCROLL LOCK mode scrolls without changing selection. | leave | outside the desktop-only scope: SCROLL LOCK is absent on current keyboards, especially Apple ones. | - |
| w99-06-07 | Opening a document, following a link or switching windows is navigation too. | adopt | | interaction |
| w99-06-08 | Explicit selection is a user action; implicit selection is inferred where the association is simple and visible. | adopt | | interaction |
| w99-06-09 | Selection can be single or multiple, contiguous (range) or disjoint, homogeneous or heterogeneous; heterogeneity affects the operations exposed. | adopt | | interaction, data-table |
| w99-06-10 | Always give visual feedback for explicit selections at the moment of selection; immediate feedback for implicit selection is optional. | adopt | A selected state on rows, cards and items; implicit effects shown in context. | interaction, data-table |
| w99-06-11 | A selection has a scope; selections in different scopes (windows, lists, panes) are independent; scope defines available operations. | adopt | | interaction |
| w99-06-12 | Hierarchical selection: a range can rise to the next level when it passes the container boundary and falls back when it returns. | adopt | | interaction, data-table |
| w99-06-13 | Click selects one item; drag selects one range from button-down to button-up; if dragging also moves objects, use modifier or region selection for multiple. | adopt | | interaction |
| w99-06-14 | Allow selection with either mouse button; the press sets the anchor, dragging extends and shrinks the selection, tracking the pointer. | adapt | Primary button selects; secondary button opens the context menu without losing the selection, as the next row says. | interaction |
| w99-06-15 | Release of the primary button ends the selection; a secondary-button selection shows the shortcut menu on release. | adapt | Context menu opens on contextmenu event and keeps the selection when pressed on a selected item. | menu, interaction |
| w99-06-16 | A new selection in the scope of an existing one cancels the old one; reset only when the press is outside any selection. | adopt | | interaction |
| w99-06-17 | A click without movement on a selected item has no effect on the selection (safest), or sets a designation, or resets to that item. | adopt | A click on one item of a multiple selection resets to that item on release; a press on a selection never cancels it. | interaction |
| w99-06-18 | Infer selection from proximity (blank space beyond the end of a line selects to line end). | adopt | | text-field, interaction |
| w99-06-19 | CTRL+click toggles an object and keeps the existing selection; CTRL+drag applies the state of the first included item to the whole range. | adapt | Command+click on Apple desktop (as in reference/apple-desktop/2014-drag-keyboard-pointers.md), Ctrl+click elsewhere. | interaction, data-table |
| w99-06-20 | The modifier must be held before the press; the selection action continues to release even if the modifier is released first. | adopt | | interaction |
| w99-06-21 | SHIFT+click or SHIFT+drag extends from the anchor to the pointer; the anchor does not move; first-item state decides select or cancel (no toggling). | adopt | | interaction, data-table |
| w99-06-22 | SHIFT always adjusts from the current anchor, including after a CTRL disjoint selection; only the selection from the current anchor is adjusted. | adopt | | interaction |
| w99-06-23 | Mouse selection summary: click or drag selects; CTRL+click or drag makes a disjoint selection; SHIFT+click or drag adjusts. | adopt | | interaction |
| w99-06-24 | Region selection: drag a marquee from the background in layered contexts; rectangle usual; decide whole enclosure or intersection by context and make the rule visible; keep the selection feedback after release. | adopt | Marquee drawn with a 1 px outline token and tint; releasing removes the marquee, keeps the selected state. | interaction, chart |
| w99-06-25 | Hover (auto) selection: pausing over an item selects it so one click acts; give distinct feedback and a sound. | leave | Apple says otherwise: reference/apple-desktop/1987-input-and-editing.md: moving the pointer alone changes nothing but the pointer and hover feedback; hover shows state only. | - |
| w99-06-26 | Keyboard selection is defined by the input focus; navigation keys may select implicitly. | adopt | Arrow keys move focus and select in lists. | interaction, accessibility |
| w99-06-27 | Where selection is explicit, use SPACEBAR as the Select key (CTRL+SPACEBAR if it conflicts); it may toggle. | adopt | Space toggles a focused row or checkbox-like item. | interaction, accessibility |
| w99-06-28 | In text, SHIFT plus a navigation key extends from the anchor; a following plain navigation key cancels and moves the insertion point (LEFT or RIGHT to the range end, UP or DOWN by line at the same position). | adapt | Native text field behaviour; do not override it. | text-field |
| w99-06-29 | In lists, SHIFT plus navigation selects or cancels the range according to the state of the anchor item. | adopt | | interaction, data-table |
| w99-06-30 | Disjoint keyboard selection with the Select key; the Add mode key (SHIFT+F8) toggles a mode in which navigation does not alter selections. | adapt | Ctrl or Option plus arrow moves focus without selecting, Space adds; no Add mode key. | interaction, accessibility |
| w99-06-31 | Double-click is the shortcut for the default operation; in text it selects a word and the following space but not punctuation. | adapt | Double-click selects the word as the platform does; do not add the trailing space on Apple desktop. | interaction, text-field |
| w99-06-32 | Never make a selection shortcut (select a column by its header) the only way to select. | adopt | | interaction, data-table |
| w99-06-33 | Offer several routes to an operation: direct manipulation, handle, menu command, button, dialog, tool. | adopt | | interaction |
| w99-06-34 | Make operations contextual to the selected object and its context. | adopt | | interaction, menu |
| w99-06-35 | For a multiple selection show the intersection of the operations of its members; the context may add or filter. | adopt | | interaction, menu |
| w99-06-36 | An operation on a multiple selection can be relative to one member (align to an identified object). | adopt | | interaction |
| w99-06-37 | Limit an operation to the scope of the selected objects. | adopt | | interaction |
| w99-06-38 | A default operation is assumed by double-click and drag-and-drop; the drop destination decides the default for a drop. | adopt | | interaction |
| w99-06-39 | Never use a shortcut technique as the only way to do a basic operation (Open stays on the menu). | adopt | | interaction, menu |
| w99-06-40 | Common viewing operations (Open, Close, Edit, Go, Refresh, Browse, Find, New Window, Properties) follow similar conventions where supported. | adopt | Use these verbs for the same actions across the system. | menu, writing |
| w99-06-41 | Edit opens a container for modification, in the existing view where possible. | adopt | Edit in place first; open a separate view only when the view cannot support editing. | interaction, tool-page |
| w99-06-42 | A new window is shown on top of its peers and activated; secondary windows go to the top of their own application's order. | adapt | A new dialog or panel opens focused on top of its parent; a new page is one window. | popover-dialog, interaction |
| w99-06-43 | If the user interacts with another window before the new one opens, the new window does not steal the top. | adopt | Never steal focus from what the user is doing: a late-arriving panel opens without taking focus. | interaction, popover-dialog |
| w99-06-44 | Editability of an open view depends on permissions, view type and content. | adopt | Read-only views look and read as read-only. | text-field, form |
| w99-06-45 | Re-running a command that opened a window activates the existing window. | adopt | One properties panel per object; the command focuses it. | panel, interaction |
| w99-06-46 | Closing a window need not quit the processes of its object; quitting an application closes its windows; Close is not Cancel. | adopt | | popover-dialog, interaction |
| w99-06-47 | If closing would lose changes, ask whether to apply, discard or cancel the close; skip the question when nothing is pending or pending changes are retained. | adapt | Apply, discard, cancel dialog only without autosave, per reference/apple-foundations/file-management.md. | popover-dialog, messages |
| w99-06-48 | Recommended shortcuts: double-click or ENTER performs the default command; ALT+double-click or ALT+ENTER opens properties; ALT+F4 closes; F1 help; SHIFT+F1 context help mode. | adapt | Enter and double-click default; properties opened from a menu command (Command+I is Italic in Apple's set, so it is not used); Command+W or Ctrl+W closes (reference/apple-desktop/1992-standard-menus.md); no Alt+F4 or Shift+F1. | menu, interaction |
| w99-06-49 | Use double-click or ENTER to open a view only when that view is the object's default command (open a folder; play a sound). | adopt | | interaction |
| w99-06-50 | Scrolling is movement back and forth in any data stream (slides, records, calendar periods), and data moves relative to its frame (scroll down moves the data up). | adopt | | interaction |
| w99-06-51 | Scrolling does not change selection or move the focus (unless SHIFT or CTRL is held); keyboard scroll keys typically move focus and selection. | adopt | | interaction |
| w99-06-52 | Wheel forward scrolls up; backward scrolls down; in horizontal-only documents forward scrolls left and backward right; selection unaffected. | adapt | Follow the system natural-scroll setting; never reverse it. | interaction |
| w99-06-53 | Wheel notch scrolls about three lines for long documents, one line for short lists; never more than the visible lines. | adapt | Use the browser default wheel distance; page scroll never exceeds the viewport. | interaction |
| w99-06-54 | Panning is continuous scrolling controlled by the distance from an origin; show an origin mark and direction pointers; wheel-press sets the origin. | leave | outside the desktop-only scope: IntelliMouse wheel-button panning and origin marks. | - |
| w99-06-55 | Panning zones: a 4 px neutral zone, a slow delayed zone and an exponentially accelerating zone up to a maximum of one viewport. | leave | outside the desktop-only scope: wheel-button panning. | - |
| w99-06-56 | Optional automatic scrolling mode: wheel click starts, any click or key cancels (the key's own function is ignored), flatter acceleration for reading. | leave | outside the desktop-only scope: wheel-button auto-scroll. | - |
| w99-06-57 | Zoom through a control or command, and with CTRL plus wheel (forward zooms in). | adapt | Ctrl or Command plus wheel and the standard zoom shortcuts; a zoom control in image and chart tools. | images, chart, interaction |
| w99-06-58 | Zoom increments of 10 to 20 percent per notch; make 100 percent a range bound; at most seven zoom levels. | adapt | Zoom steps as tokens: 10 to 20 percent per step, a fixed set of no more than seven levels, with a one-action reset to 100 percent. | images, chart |
| w99-06-59 | SHIFT plus wheel changes detail level (expand or collapse an outline), relative to the item under the pointer, not the selection. | leave | outside the desktop-only scope: wheel-button semantic zoom; expand and collapse use the header click instead. | - |
| w99-06-60 | Editing changes the composition of an object; changing the view is not editing. | adopt | | interaction |
| w99-06-61 | Text editing: input focus follows click, drag or navigation keys; the text cursor is the visual focus sign. | adopt | | text-field |
| w99-06-62 | Typing moves the insertion point one character; multi-line fields wordwrap. | adopt | | text-field |
| w99-06-63 | Overtype mode with a block cursor, toggled with INSERT. | leave | outside the desktop-only scope: overtype is a text-editor mode; browser inputs have none. | - |
| w99-06-64 | DELETE removes the character to the right, BACKSPACE the one to the left, text closes the gap; deleted text does not go to the Clipboard; provide at least single-level undo. | adopt | | text-field, interaction |
| w99-06-65 | Deleting a selection removes the whole block; typing or pasting over a selection replaces it. | adopt | | text-field |
| w99-06-66 | Handles are control points for moving, sizing, scaling, cropping, shaping and auto-filling; the title bar is the move handle and borders are size handles. | adopt | | interaction, panel |
| w99-06-67 | A solid handle means it can act; a hollow handle means selected but not currently operable. | adopt | Filled handle for active, outlined for inactive, with a disabled cursor. | interaction |
| w99-06-68 | Handles are never smaller than a resizable window border, so they are visible and easy to target. | adapt | Handle hit area at least the minimum target size in the spacing page. | spacing, interaction |
| w99-06-69 | Provide a keyboard route to move and resize (a properties panel with values; nudging with arrow keys). | adopt | | accessibility, interaction |
| w99-06-70 | A transaction is a unit of change; apply immediately where possible and support undo. | adopt | Per reference/apple-foundations/undo-and-redo.md. | interaction |
| w99-06-71 | If pending transactions exist when a window closes, always ask whether to apply or discard. | adopt | | popover-dialog |
| w99-06-72 | File-level commands: Save (checkpoint and new session; prompts for a name if unnamed), Save As (new file name), Close (prompts to save uncommitted edits). | adapt | Autosave with a visible saved state; Save As kept as Duplicate or Export; Close asks only if autosave is off. | tool-page, menu |
| w99-06-73 | Within-file commands: Repeat, Undo, Redo, OK (commit and close), Apply (commit, stay open), Cancel (discard and close). | adapt | Undo and Redo; OK, Apply and Cancel for settings dialogs only; Apply is optional with live preview. | menu, popover-dialog, button |
| w99-06-74 | Process commands: Pause, Resume, Stop; Cancel implies restoring the earlier state. | adopt | Use Pause, Resume and Stop for processes; Cancel only when the earlier state is restored. | progress, button |
| w99-06-75 | The Properties command opens a secondary window with an object's properties; Options, Info, Summary Info and Format are properties of an object. | adapt | A properties panel or inspector for the selected object, as in reference/apple-desktop/2009-windows.md. | panel, form |
| w99-06-76 | Reach properties of less tangible objects by implication, by a representation, by an entry on a related object's menu, or sparingly by a cascading Properties submenu. | adapt | Prefer the first three; avoid cascading submenus. | menu, panel |
| w99-06-77 | Properties can also show in folder views or toolbar controls; Properties is not the only route. | adopt | | data-table, top-bar |
| w99-06-78 | A transfer has an object, a destination and an operation; the destination decides the default, and may reject, accept, or accept a subset or transformed form. | adopt | | interaction |
| w99-06-79 | Move relocates without changing identity; Copy makes an independent duplicate that may differ in name or date; Link makes a connection. | adopt | | interaction |
| w99-06-80 | The command method uses Cut, Copy, Paste on the Edit menu, shortcut menu, standard keys, optional toolbar buttons. | adopt | | menu, interaction |
| w99-06-81 | Cut removes and sends to the Clipboard; Copy duplicates; Paste completes at the destination; Copy and Paste Link or Shortcut inserts a linked object. | adopt | | menu, interaction |
| w99-06-82 | Paste forms use the pattern Paste [type name] [as type name or to object name]; plain Paste means native content. | adapt | Keep plain Paste and Paste Special; typed forms only where the destination offers several. | menu, writing |
| w99-06-83 | Paste family: Paste, Paste [type], Paste [type] as Icon, Paste Link, Paste Link to [object], Paste as Hyperlink, Paste Shortcut, Paste Special. | leave | outside the desktop-only scope: OLE embedded and linked paste forms. Paste and Paste Special remain. | - |
| w99-06-84 | Offer the paste forms the destination supports; typically only Paste and Paste Special; Paste changes dynamically to the destination's default. | adopt | | menu |
| w99-06-85 | Paste into a destination with an insertion location replaces the selection; with only an insertion point it places the insertion point after the pasted object. | adopt | | interaction, text-field |
| w99-06-86 | In non-ordered or layered destinations, the pasted object becomes the selection; place it at the pointer for a context-menu paste, else at the next grid position. | adopt | | interaction |
| w99-06-87 | If the new object is automatically linked to the selection, add it and make it the selection. | adopt | | interaction |
| w99-06-88 | Show an embedded or linked object as content or as an icon by context; documents default to content, icon contexts to icons. | adapt | Show a pasted object as content by default; an icon or chip where the destination is a list. | interaction, icons |
| w99-06-89 | Paste does not change the Clipboard; data can be pasted repeatedly as copies; a later Cut or Copy replaces it. | adopt | | interaction |
| w99-06-90 | Optionally offer Move To and Copy To with a destination-list dialog. | adopt | A destination picker dialog; also the accessible alternative to dragging. | popover-dialog, menu |
| w99-06-91 | Direct manipulation transfer suits many tasks but needs motor skill; avoid it as the exclusive method; commands for basics, dragging as the shortcut. | adopt | Every drag has a command or keyboard route, per reference/apple-foundations/drag-and-drop.md. | interaction, accessibility |
| w99-06-92 | Support drops on any visible object, even inactive; the drop activates the window; an inactive object that cannot accept a drop gives feedback. | adopt | | interaction |
| w99-06-93 | The destination's context decides how a dropped object is integrated (native data, object, partial form, transformed) and whether it adds or replaces. | adopt | | interaction |
| w99-06-94 | Default drag-and-drop uses the primary button and the destination's default; avoid a destructive default and confirm if unavoidable. | adopt | | interaction, messages |
| w99-06-95 | The most common default is Move; a destination may choose Copy, Link, Print, Send To or Copy Properties. | leave | Apple says otherwise: reference/apple-foundations/drag-and-drop.md: dropping within the same container moves; into a different container copies; between apps always copies. | - |
| w99-06-96 | Nondefault drag-and-drop uses the secondary button and shows a menu of completion commands on release, ending with Cancel. | adapt | Option or Alt-drag copies; a drag-end menu appears only where several outcomes are possible. | menu, interaction |
| w99-06-97 | Completion verbs: Move Here, Copy Here, Link Here, with type names for non-native data, context verbs (Print Here) and descriptive verbs (Copy Properties Here, Transpose Here); general form [Command Name] [type name or object name] Here [as type name]. | adapt | Use [Verb] Here for drag-end menus; omit type forms. | menu, writing |
| w99-06-98 | One completion command is shown as the default and matches a primary-button drop. | adopt | | menu |
| w99-06-99 | Dropping an object back on itself, ESC, or Cancel in the menu cancels the transfer. | adopt | | interaction |
| w99-06-100 | A drag that starts inside the selection transfers; a drag that starts on white space selects. | adopt | | interaction |
| w99-06-101 | Auto-scroll when dragging slowly at a scrollable area's edge; do not scroll when dragging quickly. | adopt | | interaction |
| w99-06-102 | Auto-scroll detection: sample pointer positions on move and every 100 ms; keep at least three samples; velocity from the last two or more using abs(dx) + abs(dy), times 1024, over elapsed time. | adapt | Implement as a pointer-speed check; the arithmetic is not part of the system, the thresholds are. | interaction |
| w99-06-103 | Hot zone width is twice a vertical scroll bar width (or horizontal bar height); scroll when in the zone, below the threshold speed and able to scroll that way; threshold 20 pixels per second. | adapt | Edge zone as a token (twice the scroll bar width); threshold 20 px per second. | interaction, spacing |
| w99-06-104 | Scroll by the granularity of the scroll arrows (one text line); a continuous rate such as four lines per second checked on a 100 ms timer. | adapt | Auto-scroll rate token of four lines per second at 100 ms steps. | interaction |
| w99-06-105 | On Cut, remove the object visually; if impractical, show a pending-cut look (checkerboard dither) and restore it if the user cuts or copies something else. | adapt | A dimmed, reduced-opacity pending state instead of a dither; restore when the cut is cancelled. | interaction |
| w99-06-106 | Copy needs no special feedback; Paste needs only the inserted object (remove the pending-cut look). | adopt | | interaction |
| w99-06-107 | During a drag, show the object with its selected look while the view has focus; optionally a transfer look; keep the original image in place until completion. | adopt | The source stays in place, dimmed, until the drop. | interaction |
| w99-06-108 | Show a translucent or outline representation that follows the pointer and does not hide the insertion location; its form reflects how the destination will integrate it. | adopt | Translucent drag image, per reference/apple-foundations/drag-and-drop.md. | interaction |
| w99-06-109 | Show the pointer for the destination context (I-beam for text insertion). | adopt | | interaction |
| w99-06-110 | Show the transfer operation at the lower right of the pointer: nothing for move, a plus sign for copy, the shortcut arrow for link. | adopt | cursor: copy and alias values; nothing extra for move. | interaction |
| w99-06-111 | Show destination receptivity with selection highlighting, optional animation, and the no-drop pointer where an object cannot be accepted. | adopt | Valid drop targets take a highlight; invalid ones show not-allowed. | interaction |
| w99-06-112 | Specialised transfer commands: Delete (object; files go to the Recycle Bin), Clear (container content), Duplicate, Print, Send To. | adapt | Delete moves to Trash with undo; Clear for container content; Duplicate, Print, Share replace Send To. | menu |
| w99-06-113 | Differentiate Delete (object) from Clear (container's content). | adopt | | menu, writing |
| w99-06-114 | Transfer shortcuts: CTRL+X, CTRL+C, CTRL+V; CTRL+drag toggles to copy; ESC cancels; do not reassign them. | adapt | Command+X, C, V on Apple desktop, Ctrl elsewhere; Option or Alt-drag copies, per reference/apple-foundations/drag-and-drop.md. | interaction, menu |
| w99-06-115 | Do not treat the application's interface as the only way to create objects. | adopt | | interaction |
| w99-06-116 | Copy and Paste or drag-and-drop make new objects from existing ones, which become prototypes. | adopt | | interaction |
| w99-06-117 | New is one command on a specific object that creates a new instance of its type. | adopt | | menu |
| w99-06-118 | Insert acts on a container to create a new object of a given type inside it. | adopt | | menu |
| w99-06-119 | Insert COM objects and let others insert yours. | leave | outside the desktop-only scope: Microsoft COM and OLE programming interfaces. | - |
| w99-06-120 | Controls (tool and mode buttons) create objects automatically. | adopt | | button, tool-page |
| w99-06-121 | A template automates creation; its icon is a pad bearing the small type icon; New is its default; the object is created beside the template, else in a common place, with a message saying where. | adapt | A template card with a New action; the result opens in place and says where it is saved. | card, messages |
| w99-06-122 | A link connects objects; the link source (referent) and the linked object (reference); a linked object has its own properties such as update frequency, source path and appearance. | adopt | | interaction |
| w99-06-123 | Link kinds: data link, hyperlink (jump), Web link (URL), OLE linked object, shortcut icon. | adapt | Data links and hyperlinks apply; OLE linked objects do not. | link |
| w99-06-124 | Store both absolute and relative paths to the link source; use the relative path by default and fall back to the other if it fails; optionally expose the choice in the properties. | leave | outside the desktop-only scope: file-system link paths of OLE and shortcuts. | - |
| w99-06-125 | An operation on a linked object applies to the link, not to its source; disable link commands when they make no sense. | adopt | | interaction, menu |
| w99-06-126 | One click activates a hyperlink but only selects a data link or linked object; if a click does more than select, show the object as a button or use the hand pointer, or both. | adopt | Links look like links and show cursor: pointer. | link, interaction |
| w99-06-127 | Record-processing applications focus on records, views, forms and reports; the record structure decides what is stored. | adopt | | data-table, form |
| w99-06-128 | In data entry: reasonable default values; the right control (drop-down list instead of long option-button lists); distinguish editable from read-only fields; field order follows the user's path; auto-exit boxes for fixed formats; validate near the point of entry with masks or restricted lists. | adapt | Defaults, select instead of long radio groups, read-only fields styled differently, DOM order as the path, inline validation at the field; no auto-exit that moves focus unprompted. | form, text-field, select |
