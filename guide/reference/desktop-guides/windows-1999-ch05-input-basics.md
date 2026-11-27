---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Microsoft Windows User Experience: Chapter 5 Input Basics"
document: windows-1999
chapters:
  - "Chapter 5 Input Basics"
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 76-85 (printed pages 55-63; the chapter title page is PDF page 77, printed 55)
read: in full
---

# Chapter 5 Input Basics (Windows 1999)

## What it covers
The chapter defines the basic behaviour of the mouse and the keyboard. Sections in order: Mouse Input (Mouse Pointers, Mouse Actions); Keyboard Input (Text Keys, Access Keys, Mode Keys, Shortcut Keys). The real title is "Input Basics".

## Principles
- Pointer shape shows location, operation or state.
- For most mouse interactions, pressing only identifies an operation (with feedback); releasing carries it out. Auto-repeat is the exception.
- Secondary-button actions duplicate functions reachable with the primary button, as an easier shortcut.
- Navigating the interface by keyboard as well as mouse is a fundamental principle of the Windows interface.
- Spring-loaded modes (modifier keys) are preferable to locked modes.
- A shortcut key is the keyboard equivalent of functionality supported adequately elsewhere; never the only way.

## Rules and values
### Mouse Input
- The term "mouse" covers pointing devices that emulate a mouse, such as trackballs. The mouse is the primary device for interacting with objects.

### Mouse Pointers
- The pointer (also cursor) is the on-screen graphic linked to the mouse; the user selects objects and operations by positioning it and clicking the primary and secondary buttons.
- Its appearance changes to show a location, operation or state:

| Shape | Screen location | Available or current action |
|---|---|---|
| Arrow | Over most objects | Pointing, selecting or moving |
| I-beam | Over text | Selecting text |
| Hourglass | Over any object or location | Processing an operation |
| Arrow with hourglass | Over any screen location | Processing in the background (application loading), but the pointer is still interactive |
| Arrow with question mark | Over most objects | Context-sensitive Help mode |
| Magnifier | Inside a window | Zoom-in view |
| Vertical double arrow | Over a sizable edge | Resizing an edge vertically |
| Horizontal double arrow | Over a sizable edge | Resizing an edge horizontally |
| Diagonal double arrow (two orientations) | Over a sizable edge | Resizing an edge diagonally |
| Column resize | Along column gridlines | Resizing a column |
| Row resize | Along row gridlines | Resizing a row |
| Split pointer | Over split box in vertical scroll bar | Splitting a window (or adjusting a split) horizontally |
| Split pointer | Over split box in horizontal scroll bar | Splitting a window (or adjusting a split) vertically |
| No-drop (circle with slash) | Over any object | Not available as a drop target |
| Hand | Over any object | Navigate to linked reference |

(The pointer glyphs did not survive OCR; shape names are inferred from the action column, PDF page 78.)
- Each pointer has a hot spot, the exact screen location of the mouse, which decides which object mouse actions affect.
- A screen object may define a hot zone, the area where the hot spot counts as over the object. It usually matches the object's borders but may be larger or smaller to ease interaction.

### Mouse Actions
- By default the primary button is the left and the secondary the right; the system lets the user swap them. On a three-button mouse the secondary button is the right, not the centre button.
- Secondary-button actions duplicate functions reachable with the primary button but as an easier shortcut.

| Action | Description |
|---|---|
| Pointing | Positioning the pointer so it points to an object without using the button. Usually preparation for another interaction; often an opportunity for visual cues or feedback. |
| Clicking | Positioning the pointer over an object, then pressing and releasing the button. The mouse is generally not moved during the click and the button is released quickly. Identifies (selects) or activates objects or hyperlinks. |
| Double-clicking | Pressing and releasing the button twice in rapid succession over an object. Typically invokes the default operation, such as selecting text or opening an icon. |
| Pressing | Positioning the pointer over an object, then holding down the button. Often the beginning of a drag-and-drop. |
| Dragging | Positioning the pointer over an object, pressing and holding the button while moving the mouse. Use for selecting and directly manipulating an object. |

- For most mouse interactions, pressing the button only identifies an operation; user feedback is usually given at this point. Releasing the button activates (carries out) the operation. An auto-repeat function, such as pressing a scroll arrow to scroll continuously, is the exception.
- The guide does not cover chording (several buttons at once) or multiple-clicking (triple or quadruple); they need more skill, so are not generally recommended for basic operations but may be considered for special shortcuts.
- No basic action is defined for a third (middle) button, since not every mouse has one. Assign operations to it only where a third button can be assumed, or to give shortcut access to operations supported elsewhere. If used, define pointing, clicking, dragging and double-clicking behaviour.
- Some mice have a wheel button that supports click-and-drag and a rolling action. Assign viewing operations (scrolling, panning, zooming) to the wheel button.

### Keyboard Input
- The keyboard is used mainly for entering and editing text, but also to navigate, toggle modes, modify input and, as a shortcut, invoke operations.
- Navigating the interface by keyboard as well as mouse is a fundamental principle and a key advantage of the Windows interface.

| Action | Description |
|---|---|
| Pressing | Pressing and releasing a key. Unlike the mouse, keyboard interaction occurs on the downstroke of the key. Typical for invoking commands or navigating. |
| Holding | Pressing and holding a key. Typical for ALT, SHIFT and CTRL, which modify the behaviour of other input such as another key press or a mouse action. |
| Typing | Typing text with the keyboard. |

### Text Keys
- Text keys are: alphanumeric keys (a-z, A-Z, 0-9); punctuation and symbol keys; TAB and ENTER; the SPACEBAR.
- Most keyboards have two ENTER keys (main keyboard and numeric keypad). Because they carry the same label, give both the same function.
- Pressing a text key enters the character and typically shows it. Except in special views, the characters produced by TAB and ENTER are not visible. In some contexts text keys also navigate or invoke operations.

### Access Keys
- An access key (mnemonic) is an alphanumeric key which, combined with ALT, navigates to and activates a control. It matches one of the characters in the control's text label: ALT+O activates a control labelled "Open" with access key "O". Access keys are typically not case sensitive; the effect depends on the control type.
- In Windows 2000, access keys are hidden by default to simplify the interface, and shown whenever the user starts a keyboard command, for example by pressing ALT.
- Assign access keys in this order of preference: the first letter of the label, unless another letter is a better mnemonic; a distinctive consonant in the label; a vowel in the label.
- Avoid a character whose visual indication cannot be told apart from the character (access keys may not be visible if a menu item uses underlined text).
- Avoid a character usually assigned to a common function: with an Apply button, reserve "A" (or its localised equivalent) for it.
- Do not assign access keys to OK and Cancel when they map to ENTER and ESC.
- An access key must be unique within the scope of its interaction (the area where the control exists and where keyboard input is directed). With duplicates in one scope, the first control is activated; a second press may or may not activate another control with the same key, depending on the control.
- A control without an explicit label can use a static text control as a label with an access key.
- For writing systems other than roman (such as Kanji) on a standard keyboard, prefix each control label with a roman alphabetic character as its access key.

### Mode Keys
- Mode keys change the actions of other keys or devices. Two kinds:
  - Toggle keys switch a mode on or off with each press: CAPS LOCK (upper and lower case), NUM LOCK (numeric versus directional keypad input).
  - Modifier keys establish modes only while held: SHIFT, CTRL, ALT. A "spring-loaded" mode is often preferable to a "locked" mode because it makes the modifier a conscious choice and the user cancels it by releasing the key.
- The StickyKeys accessibility feature lets users simulate key combinations by pressing keys one at a time; it supports only SHIFT, CTRL and ALT, so do not require multiple-key combinations that lack one of the three.
- Because remembering several modifier assignments is hard, avoid multiple modifier keys as the primary way to reach basic operations.
- The keyboard may be unavailable in some contexts, so use modifier-based actions only for quick access to operations supported adequately elsewhere.

### Shortcut Keys
- Shortcut keys (accelerator keys) give quick access to frequent actions. CTRL+letter combinations and function keys (F1 to F12) are usually the best choices. A shortcut key is the keyboard equivalent of functionality supported adequately elsewhere, so avoid making it the only way to reach an operation.
- In international versions there may be no mnemonic link between a command and its shortcut letter; function keys may then be more useful although harder to remember.
- Guidelines:
  - Assign single keys whenever possible; they are the easiest to perform.
  - Do not make modified letter+key combinations case sensitive.
  - Use SHIFT+key for actions that extend or complement the unshifted key. ALT+TAB switches windows top to bottom; SHIFT+ALT+TAB reverses. Avoid SHIFT+text-key combinations because SHIFT may differ on some international keyboards.
  - Use CTRL+key for actions of larger scale. In text, HOME moves to the start of the line and CTRL+HOME to the start of the text. Use CTRL+letter for commands (CTRL+B for bold); such mnemonics may mean something only to English speakers.
  - Avoid ALT+key combinations; they may conflict with standard keyboard access to menus and controls. ALT+TAB, ALT+ESC and ALT+SPACEBAR are reserved for the system. ALT+number combinations enter special characters.
  - Avoid assigning the shortcut keys defined in this guide to other operations: if CTRL+C is Copy and the application supports standard copy, do not give CTRL+C another meaning.
  - Whenever possible let the user change the shortcut key assignments.
  - Use ESC to stop a function in process or cancel a direct manipulation operation; it is usually also the shortcut for a Cancel button.
- The Application key and two Windows keys exist on some keyboards. The Application key mainly shows the shortcut menu for the current selection (same as SHIFT+F10); it may be used with modifiers for application-specific functions. Either Windows key shows the Start menu; the system also uses them as modifiers for system functions. Do not use them as modifiers for non-system functions.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-05-01 | The pointer shape shows a location, operation or state (arrow, I-beam, wait, help, resize, no-drop, hand and so on). | adapt | CSS cursor values: default, text, wait, progress, help, col-resize, row-resize, ns/ew/nesw/nwse-resize, not-allowed, pointer. Match Apple pointer meanings in reference/apple-desktop/2014-drag-keyboard-pointers.md. | interaction |
| w99-05-02 | Over text, show the I-beam to select text. | adopt | cursor: text over selectable text. | text-field, interaction |
| w99-05-03 | Show a busy pointer while an operation processes, and a busy-but-interactive pointer for background loading. | adapt | cursor: wait versus progress; prefer an inline progress indicator, per reference/apple-foundations/loading.md. | progress, interaction |
| w99-05-04 | A help pointer marks context-sensitive Help mode. | leave | outside the desktop-only scope: a Help mode toggled by SHIFT+F1 is not used; help is shown by tooltips and links. | - |
| w99-05-05 | A magnifier pointer inside a window means zoom-in view. | adopt | cursor: zoom-in / zoom-out in zoomable images and canvases. | images, interaction |
| w99-05-06 | Resize pointers over sizable edges, column gridlines and row gridlines. | adopt | | data-table, panel, interaction |
| w99-05-07 | Split-box pointers over scroll-bar split boxes. | leave | outside the desktop-only scope: scroll-bar split boxes are not a web pattern; panel dividers use resize pointers instead. | - |
| w99-05-08 | A no-drop pointer over objects that are not drop targets. | adopt | cursor: not-allowed over invalid drop targets. | interaction |
| w99-05-09 | A hand pointer navigates to a linked reference. | adopt | cursor: pointer on links and link-like controls. | link, interaction |
| w99-05-10 | Each pointer has a hot spot; objects may have a hot zone larger or smaller than their borders. | adapt | Hit area may exceed the visible border (padding or pseudo-element) so small controls are easy to hit; no target smaller than the minimum in the spacing page. | spacing, interaction |
| w99-05-11 | Primary button is left, secondary is right by default; the user can swap them. | adapt | Use the browser's primary and secondary button events; never assume handedness. | interaction |
| w99-05-12 | The secondary button never carries the only route to a function; it gives a shortcut to what the primary button reaches. | adopt | Context menus duplicate visible commands. | menu, interaction |
| w99-05-13 | Pointing is preparation and an opportunity for visual cues, never an action. | adopt | Hover shows state only, per reference/apple-desktop/1992-behaviors.md. | interaction |
| w99-05-14 | Click selects or activates; double-click invokes the default operation (for example open or select word). | adopt | | interaction |
| w99-05-15 | Pressing only identifies the operation and gives feedback; releasing carries it out; auto-repeat (holding a scroll arrow) is the exception. | adopt | Pressed state on mousedown, action on mouseup (click); auto-repeat for steppers and scroll arrows. | button, interaction |
| w99-05-16 | Dragging selects and directly manipulates an object. | adopt | | interaction |
| w99-05-17 | Do not rely on chording or triple and quadruple clicks for basic operations. | adopt | Triple-click selects a paragraph in text only, as a shortcut. | interaction |
| w99-05-18 | Give no basic action to the middle button; use it only as a shortcut to operations available elsewhere. | adopt | | interaction |
| w99-05-19 | Assign wheel-button viewing operations: scrolling, panning, zooming. | adopt | Wheel scrolls; Ctrl+wheel zooms; middle-button auto-scroll is optional. | interaction |
| w99-05-20 | Keyboard use alongside the mouse is a fundamental principle; every operation is reachable by keyboard. | adopt | | accessibility, interaction |
| w99-05-21 | Keyboard actions fire on the key down. | adapt | Commands fire on keydown; Space and Enter on buttons follow the browser default (Enter on keydown, Space on keyup) and are not overridden. | interaction, button |
| w99-05-22 | Holding keys (ALT, SHIFT, CTRL) modifies other input. | adopt | | interaction |
| w99-05-23 | Both ENTER keys (main and keypad) have the same function. | adopt | Treat Enter and NumpadEnter alike. | interaction, text-field |
| w99-05-24 | TAB and ENTER characters are not visible except in special views. | adopt | | text-field |
| w99-05-25 | An access key is ALT plus a letter in the label that activates the control; not case sensitive. | adapt | Use access keys only for desktop-style menus and dialogs where Apple conventions allow; Apple uses menu shortcuts (Command) rather than mnemonics: reference/apple-desktop/1987-menus.md. Keep underlined mnemonics out of the visual style. | menu, interaction |
| w99-05-26 | Hide access keys by default and show them when the user starts a keyboard command (presses ALT). | adapt | If shown at all, reveal key hints on Alt press. | menu, accessibility |
| w99-05-27 | Choose an access key in order: first letter unless another letter is a better mnemonic, a distinctive consonant, a vowel. | adapt | Same order for any mnemonic letters used. | menu |
| w99-05-28 | Avoid an access letter the visual indication cannot distinguish; avoid letters tied to common functions (A for Apply). | adopt | | menu |
| w99-05-29 | Do not assign access keys to OK and Cancel when they map to ENTER and ESC. | adopt | | popover-dialog, button |
| w99-05-30 | An access key is unique within its scope; with duplicates the first control is activated. | adopt | | menu, form |
| w99-05-31 | Label an unlabeled control with a static text control that carries the access key. | adopt | Every control has a visible or accessible label. | form, accessibility |
| w99-05-32 | Prefix labels with a roman letter as access key for non-roman writing systems on a standard keyboard. | leave | outside the desktop-only scope: localisation for Kanji and other non-roman scripts; the guide is English only. | - |
| w99-05-33 | Toggle keys (CAPS LOCK, NUM LOCK) switch a mode on or off per press. | adopt | Show a caps lock warning in password fields. | text-field |
| w99-05-34 | Modifier keys make spring-loaded modes, preferable to locked modes; releasing cancels. | adopt | | interaction |
| w99-05-35 | Do not require key combinations that lack SHIFT, CTRL or ALT, so StickyKeys can simulate them. | adapt | Do not require simultaneous multi-key chords beyond one modifier plus a key; Apple Sticky Keys behave the same: reference/apple-foundations/accessibility.md. | accessibility, interaction |
| w99-05-36 | Avoid multiple modifier keys as the primary way to reach basic operations. | adopt | | interaction |
| w99-05-37 | Use modifier-based actions only for quick access to operations supported elsewhere (the keyboard may be unavailable). | adopt | | interaction |
| w99-05-38 | Prefer CTRL+letter and function keys F1 to F12 for shortcut keys. | adapt | Command+letter on Apple desktop; Ctrl+letter elsewhere; function keys avoided as primary shortcuts since system keys use them: reference/apple-desktop/1987-menus.md. | menu, interaction |
| w99-05-39 | A shortcut key is never the only way to reach an operation. | adopt | | menu, interaction |
| w99-05-40 | Function keys may replace mnemonic shortcut letters in international versions. | leave | outside the desktop-only scope: international keyboard versions; the guide is English only. | - |
| w99-05-41 | Assign single keys whenever possible. | adopt | Single-key shortcuts only when focus is in a list or canvas and not in a text field. | interaction |
| w99-05-42 | Do not make modified letter shortcuts case sensitive. | adopt | | interaction |
| w99-05-43 | Use SHIFT+key to extend or complement the unshifted key (SHIFT+ALT+TAB reverses ALT+TAB); avoid SHIFT+text key. | adopt | Shift reverses or extends direction. | interaction |
| w99-05-44 | Use CTRL+key for larger-scale effect (CTRL+HOME text start versus HOME line start). | adapt | Command or Ctrl as the larger-scale modifier. | interaction |
| w99-05-45 | Avoid ALT+key combinations (conflict with menu and control access); ALT+TAB, ALT+ESC and ALT+SPACEBAR are system-reserved. | adapt | Do not claim browser or operating-system shortcuts; ALT+number enters special characters and stays free. | interaction |
| w99-05-46 | Do not reassign the guide's defined shortcut keys (for example CTRL+C) to other operations. | adopt | | interaction, menu |
| w99-05-47 | Let users change shortcut assignments where possible. | adopt | | interaction, menu |
| w99-05-48 | ESC stops a running function or cancels a drag, and is the shortcut for Cancel. | adopt | | interaction, popover-dialog |
| w99-05-49 | The Application key shows the shortcut menu for the current selection (same as SHIFT+F10); do not use Windows keys as modifiers for non-system functions. | adapt | Context-menu key and Shift+F10 open the context menu; never use the OS key as a modifier. | menu, accessibility |
