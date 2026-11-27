---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: The Windows Interface Guidelines for Software Design: Chapter 4 Input Basics
document: windows-1995
chapters:
  - Chapter 4 Input Basics
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 51-64 (printed pages 29-42)
read: in full
---

# Chapter 4 Input Basics (Windows 1995)

## What it covers
The chapter defines the basic behaviour of the three common input devices: mouse, keyboard and pen. Sections in order: Mouse Input (Mouse Pointers, Mouse Actions), Keyboard Input (Text Keys, Access Keys, Mode Keys, Shortcut Keys), Pen Input (Pen Pointers, Pen Gestures, Pen Recognition, Ink Input, Targeting). Real title: Input Basics. Pointer pictures are lost in the OCR, so Table 4.1 rows list location and meaning only.

## Principles
- Other forms of input are not excluded; these are the three most common.
- Mouse buttons: pressing identifies an operation (with feedback); releasing carries it out.
- Keyboard interaction occurs on the down transition of the key.
- Shortcut keys are only a keyboard equivalent of something supported adequately elsewhere; never the only route.
- Spring-loaded modes (modifier keys held down) are preferable to locked modes.
- Pen use must keep working with other input; gestures and recognition are shortcuts, not the primary route.

## Rules and values
### Mouse Input
- The mouse is a primary device; other pointing devices that emulate a mouse (such as trackballs) fall under the term "mouse".

### Mouse Pointers
- The pointer (also called the cursor) is linked to the mouse; positioning it and clicking selects objects and their operations.
- The pointer's appearance can change to give feedback about location, operation or state.
- The system does not provide all the pointers in Table 4.1; designing your own is covered in Chapter 13.

Table 4.1 Common Pointers

| Screen location | Available or current action |
|---|---|
| Over most objects | Pointing, selecting, or moving |
| Over text | Selecting text |
| Over any object or location | Processing an operation |
| Over any screen location | Processing in the background (application loading), but the pointer is still interactive |
| Over most objects | Context-sensitive Help mode |
| Inside a window | Zooming a view |
| Over a sizable edge | Resizing an edge vertically |
| Over a sizable edge | Resizing an edge horizontally |
| Over a sizable edge | Resizing an edge diagonally (two diagonal directions) |
| Along column gridlines | Resizing a column |
| Along row gridlines | Resizing a row |
| Over split box in vertical scroll bar | Splitting a window (or adjusting a split) horizontally |
| Over split box in horizontal scroll bar | Splitting a window (or adjusting a split) vertically |
| Over any object | Not available as a drop target |

- Each pointer has a hot spot that defines the exact screen location; the hot spot determines which object mouse actions affect.
- Screen objects can define a hot zone, the area the hot spot must be within to count as over the object. It usually matches the object's borders but may be larger or smaller to make interaction easier.

### Mouse Actions
- Basic actions use mouse button 1 or button 2. By default button 1 is leftmost and button 2 rightmost; the system lets the user swap them. On a three-button mouse button 2 is the rightmost, not the centre.
- Button 2 actions typically duplicate functions already available with button 1 but give them more efficiently.

| Action | Description |
|---|---|
| Pointing | Positioning the pointer over an object without using the button; usually preparation, and an opportunity for visual cues or feedback |
| Clicking | Positioning over an object, then pressing and releasing the button; the mouse is generally not moved and the button is released quickly; identifies (selects) or activates objects |
| Double-clicking | Pressing and releasing the button twice in rapid succession; typically invokes the object's default operation |
| Pressing | Positioning over an object and holding the button down; often the start of a click or drag |
| Dragging | Pressing and holding while moving the mouse; use for selection and direct manipulation |

- For most mouse interactions, pressing only identifies an operation and gives feedback; releasing activates (carries out) it.
- Auto-repeat is the exception (pressing a scroll arrow to scroll continuously).
- The guide does not cover chording (several buttons at once) or multiple-clicking (triple or quadruple); they take more skill so are not recommended for basic operations, but may be considered for special shortcuts.
- There is no basic action for a third (middle) button because not every mouse has one. Limit its assignments to environments where it can be assumed and to redundant or shortcut access to operations supported elsewhere; when assigning actions to it, define pointing, clicking, dragging and double-clicking.

### Keyboard Input
- The keyboard is a primary means of entering and editing text; it also navigates, toggles modes, modifies input and, as a shortcut, invokes operations (see Chapter 5).

| Action | Description |
|---|---|
| Pressing | Pressing and releasing a key; keyboard interaction occurs on the down transition (unlike the mouse); typically invokes commands or navigates |
| Holding | Pressing and holding a key such as ALT, SHIFT, CTRL that modifies other input |
| Typing | Entering text from the keyboard |

### Text Keys
- Text keys: alphanumerics (a-z, A-Z, 0-9), punctuation and symbol keys, TAB and ENTER, the SPACEBAR.
- In text entry a text key enters and usually shows its character; except in special views, TAB and ENTER characters are not visible. In some contexts text keys also navigate or invoke operations.
- Most keyboards have two ENTER keys (main and numeric keypad); give both the same functionality.

### Access Keys
- An access key (mnemonic) used with ALT navigates to and activates a control; it matches a character in the control's text label (ALT+O activates "Open" with access key "O"). Usually not case sensitive.
- Assignment order of choice: 1. the first letter of the label, unless another letter is a better mnemonic; 2. a distinctive consonant; 3. a vowel.
- Avoid a character whose visual indication cannot be told from the character.
- Avoid a character normally assigned to a common function: when there is an Apply button, reserve "A" (or its localised equivalent) for it.
- Do not assign access keys to OK and Cancel when they map to ENTER and ESC.
- A non-unique access key in the same scope reaches the first control; a second press may or may not reach another; so make an access key unique within its scope (the area where the control exists and keyboard input is directed).
- Controls without explicit labels can use static text controls to create labels with access keys.
- Software for a non-roman writing system (such as Kanji) on a standard keyboard can prefix each label with a roman letter as its access key.

### Mode Keys
- Mode keys change the actions of other keys or devices: toggle keys and modifier keys.
- A toggle key switches a mode on or off each press (CAPS LOCK toggles uppercase; NUM LOCK toggles numeric versus directional keypad input).
- Modifier keys (SHIFT, CTRL, ALT) hold a mode only while held down: a "spring-loaded" mode, preferable to a locked mode because it is a conscious choice and easy to cancel by releasing.
- Avoid multiple modifier keys as the primary access to basic operations, because users forget assignments and the keyboard may be unavailable (for example pen-only environments). Use modifier-based actions only for quick access to operations supported adequately elsewhere.

### Shortcut Keys
- Shortcut (accelerator) keys give quick access to frequent operations. CTRL+letter combinations and function keys (F1 to F12) are usually the best choices. Function keys may be easier for international users (no mnemonic) but harder to remember and reach.
- By definition a shortcut key is a keyboard equivalent of functionality supported adequately elsewhere; avoid using one as the only way to reach an operation.
- Assign single keys where possible (easiest to perform).
- Make modified-letter combinations case insensitive.
- Use SHIFT+key for actions that extend or complement the unshifted key (ALT+TAB switches windows top to bottom; SHIFT+ALT+TAB in reverse). Avoid SHIFT+text keys because SHIFT may differ on international keyboards.
- Use CTRL+key for larger-scale effects (HOME to line start, CTRL+HOME to start of text); use CTRL+letter for commands (CTRL+B for bold), noting these may mean something only to English speakers.
- Avoid ALT+key combinations: they may conflict with menu and control keyboard access. ALT+TAB, ALT+ESC and ALT+SPACEBAR are reserved for the system; ALT+number combinations enter special characters.
- Do not assign a shortcut defined in this guide to another operation (if CTRL+C is Copy and the application supports copy, do not use it for something else).
- Let users change shortcut assignments when possible.
- Use ESC to stop a function in process or cancel a direct manipulation operation; it is also usually the shortcut for a Cancel button.
- Application key (new on some keyboards): displays the pop-up menu for the current selection (same as SHIFT+F10); may also be combined with modifiers for application-specific functions.
- The two Windows keys display the Start menu; the system also uses them as modifiers for system functions. Do not use them as modifiers for non-system functions.

### Pen Input
- With a Windows pen driver installed, input is by tapping or writing on a screen or tablet with a pen, sometimes a finger. The `SM_PENWINDOWS` metric (GetSystemMetrics) tells when a pen is installed.
- Over menus or most controls the pen is a pointing device, so most mouse operations work. Over a text-entry or drawing area it becomes a writing or drawing tool and the pointer changes to a pen shape.
- Touching the tip to the surface starts inking: tracing lines. Ink stays as drawn or is recognised, interpreted and redisplayed.
- To keep pointing functions in writing contexts, a timing method (holding the tip still for a set time) may be used but is often unreliable or inefficient; better to use toolbar buttons to switch between entering information and pointing.
- An action handle (a special graphic shown for a selection) supports direct manipulation or access to pop-up menus.

| Pen action | Description |
|---|---|
| Pressing | Positioning and pressing the tip; equivalent to a mouse press |
| Tapping | Pressing and lifting without moving; equivalent to clicking button 1; selects an object, sets an insertion point or activates a button |
| Double-tapping | Pressing and lifting twice in rapid succession; equivalent to double-clicking button 1 |
| Dragging | Pressing and keeping pressed while moving; in inking contexts for strokes (writing, drawing, gestures) or direct manipulation; in non-inking contexts a mouse drag |
| Barrel-tapping | Holding the barrel button while tapping; equivalent to clicking button 2 |
| Barrel-dragging | Holding the barrel button while dragging; equivalent to dragging with button 2 |

- A pen user may move more between taps than a mouse user between clicks; consider slightly larger hot zones for double-tap detection when a pen is installed.
- Not all pens have barrel buttons; support any barrel-button behaviour through other techniques as well.
- Pen input ends when the tip lifts, on an explicit termination tap (tapping another window, or finishing a gesture), or on a time-out; an application may set its own recognition time-out.
- Proximity (detecting the pen position without touch) is supported by Windows, but do not depend on it as the only access to basic functions: not all hardware supports it, and some allows other input such as touch.

### Pen Pointers
- Pointers still matter on a pen screen: they help select small targets faster and change to show what the object under the pen supports (a pen shape changes to a resizing pointer over a resizable border).
- Include this feedback in pen-enabled applications.
- Table 4.2: two common pen pointers: arrow shape for pointing, selecting, moving and resizing; pen shape for writing and drawing.
- When the screen is the input surface, the hand or pen may hide the pointer; add other feedback such as toolbar button states or status bar information.

### Pen Gestures
- Certain ink patterns while writing are gestures: they invoke an operation (delete text) or produce a non-printing character (carriage return, tab). A circled X is equivalent to Cut. The gesture's ink is removed once interpreted.
- All gestures include a circular stroke to distinguish them from ordinary characters. Most act positionally on the objects they are drawn on, by the enclosed area or the gesture's hot spot.
- Gestures usually cannot be combined with ink in the same recognition sequence.
- Do not rely on gestures as the only or primary way to do commands (they must be memorised); treat them as shortcuts for operations supported in menus or buttons. With pen extensions installed, a gesture bitmap may be shown next to the command in place of the keyboard shortcut text.
- Avoid gestures that interfere with common functionality or make mouse or keyboard operation more cumbersome (writing a character gesture to scroll a list box would clash with selecting items; offer a text input field instead that scrolls the list from the letters written).

### Pen Recognition
- Recognition interprets pen strokes into standard meaning; treat it as a means to an end; do not use it if unnecessary or not the best interface (a date control may beat writing a date).
- Improve recognition interfaces with a fast, easy way to correct errors (overwrite characters, choose alternatives), and with context and constraints (a checkbook field constrained to numbers).

### Ink Input
- Where recognition is unnecessary (signatures) the ink itself is enough. Ink is a standard Clipboard data type.
- Consider accepting ink wherever normal text input is accepted, unless the input must be interpreted for searching or sorting.

### Targeting
- Targeting: deciding where pen input goes. Use the context of the input. For gestures on objects:
  - If the gesture is drawn on any part of a selection, apply it to the selection.
  - If drawn on an unselected object, select that object and apply the gesture to it.
  - If drawn on no object or selection but a selection exists, apply it to that selection.
  - Otherwise ignore the gesture.
- For handwriting, use proximity of the text to the text boxes to decide the destination (Figure 4.1: handwritten "Share Name" and "Comment" entries routed to the nearest field).
- System pen services provide basic targeting; an application can enlarge the inking rectangle beyond the control's and use its knowledge of expected input.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-04-01 | Treat trackballs and other mouse-emulating devices as a mouse. | adopt | Pointer events cover all pointing devices. | interaction |
| w95-04-02 | Change the pointer's appearance to show location, operation or state. | adopt | CSS cursors: arrow, text, wait/progress, help, zoom, resize, no-drop. | interaction |
| w95-04-03 | Use the table of pointers: arrow for pointing and moving, I-beam over text, busy while processing, busy-but-interactive in the background, help mode, zoom, resize in four directions, column and row resize, split box, not-a-drop-target. | adapt | Map to CSS cursor values (`default`, `text`, `wait`, `progress`, `help`, `zoom-in`, `ns-resize`, `ew-resize`, `nesw-resize`, `nwse-resize`, `col-resize`, `row-resize`, `no-drop`); Apple pointer shapes win where they differ (apple-desktop/2014-drag-keyboard-pointers.md). | interaction |
| w95-04-04 | Each pointer has a hot spot that decides which object an action affects; objects may define a larger or smaller hot zone to ease use. | adapt | The target area of a control may exceed its drawn bounds; a minimum click target for small icons. | interaction, accessibility |
| w95-04-05 | Basic actions use button 1 or 2; button 2 duplicates button 1 functions more efficiently; honour a swapped mapping. | adapt | Primary click and secondary click via pointer events; secondary click opens the context menu and is never the only route. | interaction, menu |
| w95-04-06 | Pointing is an opportunity for visual cues and feedback (hover). | adopt | Hover state on every interactive element. | interaction |
| w95-04-07 | Clicking selects or activates; double-clicking invokes the default operation; dragging selects or directly manipulates. | adopt | Apple note on double-click timing is the user's system setting; do not hard-code it (apple-desktop/2009-user-input.md). | interaction |
| w95-04-08 | Pressing identifies the operation and gives feedback; releasing carries it out; auto-repeat is the exception. | adopt | Pressed state on mouse down, action on mouse up; scroll arrows repeat. | button, interaction |
| w95-04-09 | Do not use chording or triple and quadruple clicks for basic operations; consider them only for special shortcuts. | adopt | Triple click only to select a paragraph. | interaction |
| w95-04-10 | Do not rely on the middle button; use it only for redundant or shortcut access, and define all four actions if assigned. | adopt | | interaction |
| w95-04-11 | Keyboard actions occur on the down transition of the key. | adopt | | interaction |
| w95-04-12 | Pressing, holding and typing are the three keyboard actions; holding applies to ALT, SHIFT and CTRL as modifiers. | adapt | On macOS keyboards the modifiers are Command, Option, Shift and Control; Apple wins (apple-desktop/2009-keyboard-shortcuts.md). | interaction |
| w95-04-13 | Text keys enter characters; TAB and ENTER characters are normally invisible. | adopt | | text-field |
| w95-04-14 | Give both ENTER keys (main and keypad) the same function. | adopt | The Return and Enter keys behave the same. | interaction |
| w95-04-15 | Access keys: ALT plus a label letter navigates to and activates a control, not case sensitive. | leave | Apple says otherwise: reference/apple-desktop/2009-keyboard-shortcuts.md: controls are reached with Full Keyboard Access and Tab, menus with the Command key equivalents; there are no ALT mnemonic letters | - |
| w95-04-16 | Assign access key letters in order: first letter, distinctive consonant, vowel; avoid indistinguishable letters; reserve "A" for Apply; none for OK and Cancel mapped to ENTER and ESC. | leave | Apple says otherwise: reference/apple-desktop/2009-keyboard-shortcuts.md: no access-key letters; the default button answers Return and Cancel answers Escape | - |
| w95-04-17 | An access key must be unique within its scope. | leave | Apple says otherwise: reference/apple-desktop/2009-keyboard-shortcuts.md: no access-key letters to keep unique | - |
| w95-04-18 | Use static text controls to label controls that have no label, with access keys. | adapt | Every control gets a visible or accessible label (label element or aria-label); no access key letter. | form, accessibility |
| w95-04-19 | Prefix control labels with a roman letter as access key for non-roman writing systems. | leave | outside the desktop-only scope: Kanji keyboard localisation of access keys | - |
| w95-04-20 | Toggle keys (CAPS LOCK, NUM LOCK) switch modes each press. | adopt | Show an indicator when Caps Lock is on in a password field. | text-field |
| w95-04-21 | Modifier keys make spring-loaded modes, preferable to locked modes. | adopt | | interaction |
| w95-04-22 | Avoid multiple modifier keys as the primary access to basic operations; use modifier actions only for quick access to operations supported elsewhere. | adopt | | interaction |
| w95-04-23 | Use CTRL+letter and function keys as shortcut keys; make modified letters case insensitive. | adapt | Command+letter on macOS, with a visible shortcut hint on the menu item (apple-desktop/2009-keyboard-shortcuts.md). | menu, interaction |
| w95-04-24 | A shortcut key is never the only way to reach an operation. | adopt | | menu, interaction |
| w95-04-25 | Assign single keys where possible. | adopt | Single keys only where no text field has focus. | interaction |
| w95-04-26 | Use SHIFT+key for actions that extend or reverse the unshifted key; avoid SHIFT+text keys. | adopt | Shift reverses direction (Shift+Tab); Shift extends selection. | interaction |
| w95-04-27 | Use CTRL+key for larger-scale effects (CTRL+HOME). | adapt | Command+Up and Command+Down for document start and end on macOS (apple-desktop/2009-keyboard-shortcuts.md). | interaction |
| w95-04-28 | Avoid ALT+key combinations; ALT+TAB, ALT+ESC, ALT+SPACEBAR are system-reserved. | adapt | Do not override system shortcuts of the host operating system; avoid Option+key for commands. | interaction |
| w95-04-29 | Do not reassign shortcut keys defined in the guide to other operations. | adopt | | interaction, menu |
| w95-04-30 | Allow users to change shortcut assignments when possible. | adapt | A keyboard shortcuts settings list where an app defines many shortcuts. | interaction |
| w95-04-31 | ESC stops a function in process, cancels a direct manipulation and acts as Cancel. | adopt | Escape closes popovers, menus and dialogs and cancels a drag. | interaction, popover-dialog |
| w95-04-32 | The Application key shows the pop-up menu for the selection (same as SHIFT+F10); do not use it for non-system modifiers. | adapt | Control-click and the Menu key open the context menu. | menu, interaction |
| w95-04-33 | The Windows keys show the Start menu and modify system functions; do not use them as modifiers for non-system functions. | leave | outside the desktop-only scope: Windows keyboard keys and Start menu | - |
| w95-04-34 | Detect an installed pen with the `SM_PENWINDOWS` metric. | leave | outside the desktop-only scope: pen input and a Win32 programming interface | - |
| w95-04-35 | The pen acts as a pointing device over menus and controls, and as a writing or drawing tool over text and drawing areas, with a pen pointer. | leave | outside the desktop-only scope: pen input | - |
| w95-04-36 | Use toolbar buttons rather than timing to switch the pen between writing and pointing. | leave | outside the desktop-only scope: pen input | - |
| w95-04-37 | Offer an action handle on a selection for direct manipulation or a pop-up menu. | leave | outside the desktop-only scope: pen input | - |
| w95-04-38 | Define pressing, tapping, double-tapping, dragging, barrel-tapping and barrel-dragging for the pen, equal to mouse button 1 and 2 actions. | leave | outside the desktop-only scope: pen input | - |
| w95-04-39 | Enlarge double-tap hot zones for pen devices; support barrel-button behaviours another way too. | leave | outside the desktop-only scope: pen input | - |
| w95-04-40 | End pen input on tip lift, a termination tap or a time-out; allow an application-set recognition time-out. | leave | outside the desktop-only scope: pen input | - |
| w95-04-41 | Do not depend on pen proximity for basic functions. | leave | outside the desktop-only scope: pen input | - |
| w95-04-42 | Keep pen pointers meaningful (pen, arrow, resize) and add button-state or status bar feedback when the hand hides the pointer. | leave | outside the desktop-only scope: pen input | - |
| w95-04-43 | Gestures contain a circular stroke, act positionally, are removed after interpretation, and are never the only or primary way to run a command. | leave | outside the desktop-only scope: pen gestures | - |
| w95-04-44 | Avoid gestures that interfere with common functions or with mouse and keyboard use. | leave | outside the desktop-only scope: pen gestures | - |
| w95-04-45 | Use recognition only when it is the best interface; provide fast error correction and use context and constraints. | leave | outside the desktop-only scope: pen recognition | - |
| w95-04-46 | Accept ink wherever normal text is accepted, unless the text must be searched or sorted. | leave | outside the desktop-only scope: pen ink | - |
| w95-04-47 | Target gestures: on a selection, apply to it; on an unselected object, select and apply; on empty space with a selection, apply to the selection; else ignore. | leave | outside the desktop-only scope: pen targeting | - |
| w95-04-48 | Target handwriting by proximity to the text box; allow a larger inking rectangle. | leave | outside the desktop-only scope: pen targeting | - |
