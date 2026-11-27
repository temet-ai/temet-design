---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Macintosh Human Interface Guidelines (1992): Standard Menus and Keyboard Equivalents"
document: Macintosh Human Interface Guidelines (1992)
source: https://aresluna.org/ui-style-guides/Apple%20historic/Macintosh%20Human%20Interface%20Guidelines%20%281992%29.pdf
pdf_pages: "122-154"
printed_pages: "98-130"
chapters: [Menus]
read: in full
guide_pages: [app-shell, writing, popover-dialog, menu, messages, form, interaction, principles, accessibility, status-label, button, progress, motion, text-field, typography, select, tooltip, icons]
---

# Macintosh Human Interface Guidelines (1992): Standard Menus and Keyboard Equivalents

## Chapter structure

The second half of Chapter 4, Menus. "Standard Macintosh Menus" walks the standard menus in order: Apple (About),
File (New, Open, Close, Save, Save As, Revert, Page Setup…, Print…, Quit), Edit (the Clipboard, Undo/Redo, Cut, Copy,
Paste, Clear, Select All, Show Clipboard/Hide Clipboard, Create Publisher…, Subscribe To…, Publisher/Subscriber
Options…), Font, Size, Style, Help, Keyboard and Application. "Keyboard Equivalents" closes the chapter with three
tables of key combinations. Printed page 130 (PDF 154) is blank.

Figures show each menu, the dialog or alert each command opens (About box, standard file dialog, save changes alert,
disk-full alert, Page Setup and Print dialogs, Publisher and Subscriber Options dialogs, the font size dialog), and
"Don't" examples (Figure 4-84, a Font menu combined with other menus). Rules are prose per command; the keys are in
Tables 4-1 to 4-3.

## Rules

### Menus

#### Standard Macintosh Menus

- This section describes the style and contents of the standard menus.

#### The Apple Menu

- The Apple menu holds every item the user puts in the Apple Menu Items folder, in alphabetical order with small icons,
  separated from the About item by a gray line (Figure 4-59).

#### About

- You can include an About item. Choosing it shows a dialog with the application's name, version number and copyright,
  plus other information if needed.
- Include an OK button to dismiss it; without one, remove the dialog automatically after a few seconds (Figure 4-60).

#### File Menu

- The File menu holds housekeeping commands for documents, and Quit. Added commands must fit the category of taking
  care of documents (Figure 4-61).

#### New

- New opens a new, untitled document; the user names it the first time it is saved.
- If there isn't enough memory for another window, show a dialog that explains why and suggests a solution.
- Always title the first new window "untitled" (Chapter 5).
- Some specialized applications (a database) require a name at creation; show the standard save dialog then
  (Figure 4-62).

#### Open

- Open opens an existing document through the standard file dialog. A filter can show only the document types the
  application handles (Figure 4-63).
- The user can browse every level of the file system and back. Eject ejects removable media (3.5-inch disk, CD-ROM)
  and is disabled when none is selected; Desktop goes to the top level and is disabled when already there.
- Selecting a document and clicking Open, or double-clicking its name, opens it.
- An application that starts with an empty untitled document keeps Open enabled even if it allows only one document.
  Then Open shows an alert saying only one window can be open and asking if it is OK to close the current one. On OK,
  close an empty document or show the save changes alert for one with contents, then open the chosen one. On Cancel,
  the current document stays as it was.
- Don't set a maximum number of open documents; base the limit on available memory.

#### Close

- Close closes the active window: document, modeless dialog, folder or any other window. The close box is the mouse
  route; Command-W the keyboard route.
- If the active document changed since the last save, show the standard save changes alert, which prevents accidental
  data loss; its standard look and layout help users spot a dangerous situation ("Basic Dialog Box Layout", printed
  page 196).
- Use the caution alert, with the caution icon in the upper-left corner, always in the same place, so users recognise
  a warning before clicking the default button or pressing Return.
- Buttons read Save, Don't Save and Cancel: verbs that name each action. "Don't Save" gives more context than "No".
- Keep safe buttons apart from buttons that can lose data. Save is in the lower-right corner with Cancel to its left;
  Don't Save is left-aligned with the message text. Save is the button linked to Return or Enter (Figure 4-64: message "Save changes to the TeachText document
  "Special Memo" before closing?", caution icon at upper left, buttons from left Don't Save, Cancel, Save with Save
  outlined as default; callouts "A button that causes data loss" and "Buttons that are 'safe' for data").
- Name the application and the document in the message: "Save changes to the . . . document . . . before closing?",
  and "before quitting?" when it comes from Shut Down or Quit. Several alerts may appear at shut down, one per unsaved
  document; the names show which each refers to.
- Center the alert horizontally on the screen, or over the active window on a large screen (Figure 4-65: on a 9-inch or 13-inch screen the alert is
  centered horizontally on the screen, near the top; on a 19-inch screen it is centered horizontally over the active
  window, near that window's top. The figure prints no pixel values).

#### Save

- Save writes the active document, with changes since the last save, to disk (Figure 4-66). The document stays open.
- Give feedback while saving: the animated watch cursor if it takes about one or two seconds; a status bar or other
  message box if much longer.
- Save on a new untitled document shows the Save As dialog.
- If the disk is full, show a caution alert saying so and suggesting Save As to another disk. Don't destroy the
  document because the disk is full (Figure 4-67).

#### Save As

- Save As saves a copy of the active document under a new name the user gives, and lets the user choose where
  (Figure 4-68). Leave the document open and active.
- If the user changed the document and then chooses Save As, don't change the original: save the changed version
  under the new name. The active document is now the new one.
- If nothing changed, create a second document exactly like the first: two identical documents with different names.
- If the application supports stationery, include a Stationery option in the Save As dialog. Opening a stationery
  document opens a copy named untitled; saving it shows Save As so the user can name it.
- Don't use a Save a Copy command; people may not understand how it differs from Save As.

#### Revert

- Revert discards all changes since the last save or open and reopens the saved document.
- Show an alert that warns of the data loss, with a cancel button to back out (Figure 4-69).

#### Page Setup…

- Page Setup sets printing parameters such as paper size and orientation, plus other application options. They are
  saved with the document (Figure 4-70).

#### Print…

- Print sets parameters such as print quality and number of copies, then prints. They apply only to this print and are
  not saved with the document (Figure 4-71).
- If no printer is selected in the Chooser, show a dialog that says so and directs the user to the Chooser.
- Printing from the Finder opens the document and shows the Print dialog. An application launched only to print quits
  when printing completes or is canceled; one already running stays active, so it is in the same state as before.
- Add items to the Print dialog at the bottom.

#### Quit

- Quit leaves the application for the Finder or another open application. Show the save changes alert once for each
  open document changed since its last save.

#### The Edit Menu

- The Edit menu holds commands that change the document's contents and share data within and between applications via
  the Clipboard or the Edition Manager.
- All applications should support Undo, Cut, Copy, Paste and Clear. These must be available in modal dialogs such as
  Save As even if the application itself does not use them. Include Select All and its shortcut if it makes sense
  (Figure 4-72).
- Add other commands only if essential and they change user content; add them after the standard commands without
  changing their order (Figure 4-73).
- Edition Manager commands go in the Edit menu, separated from the standard commands by a gray line (Figure 4-74). If
  the Edit menu is full, put them in a submenu titled Publishing, with the standard hierarchical indicator; use this
  only when there is no other choice (Figure 4-75).

#### The Clipboard

- The Clipboard holds whatever was last cut or copied until a new cut or copy replaces it. It survives switching
  documents or applications, so it moves data between applications. Moving the Clipboard file to another disk moves
  its contents.
- An application may show the Clipboard in a window that looks and acts like a document window; its contents are
  visible but not editable (Figure 4-76).
- Each Cut or Copy stores the selection on the Clipboard, replacing its contents. Keep the previous contents in case
  the user chooses Undo.
- Implement Show Clipboard/Hide Clipboard in the Edit menu as one toggled item; the close box or Close also closes the
  window.
- Let the user decide when the Clipboard window is open: if it was open when the user quit, open it on the next start.
- Hide the application's Clipboard window when the application is not active. Each application has a local Clipboard,
  converted to a standard format when the user switches applications.

#### Undo/Redo

- Undo reverses the previous operation; Redo reverses the last Undo. They are one toggled item. Most applications have
  one level of undo; the application decides which operations can be undone.
- Simple operations need little stored state (for a cut word: size, location, content, style); some need the whole
  document state. Weigh the audience's needs when deciding what supports Undo. The application must be able to redo
  every undo.
- Support Undo for operations that change the document's contents; for others it is nice but not necessary. Actions
  that take effort to recreate (several minutes arranging windows, then an accidental Tile) are the ones users most
  expect to undo.
- Most menu items, however invoked, should be undoable, and so should most keyboard input, including Delete
  (Backspace), Return and Tab.
- Selecting, scrolling, splitting a window and resizing or moving a window may not be undoable; none of them interrupts
  a typing sequence (typing, then scrolling: Undo undoes the typing).
- If the place the Undo affects is off screen, scroll so the user sees the effect.
- Add the last operation's name to the item ("Undo Typing"). If it can't be undone, show "Can't Undo", dimmed. After
  Undo the item becomes Redo, with the operation name when possible (Figure 4-77).
- Warn before an operation that could harm data and can't be undone (replacing every fifth word with a space): "You
  are about to change a lot of your document. You can't undo this operation." Buttons Replace and Cancel. No warning
  for changes that affect only the environment, such as moving a window.
- Command-Z is reserved for Undo/Redo and shouldn't be used for anything else.

#### Cut

- Cut removes the selection, to delete or move it, and stores it on the Clipboard, replacing its contents.
- Make the area where the selection was active: an insertion point in text, an empty highlighted cell in an array.
- Paste right after Cut restores the document to its state before the cut.
- Command-X is reserved for Cut.

#### Copy

- Copy puts a duplicate of the selection on the Clipboard and leaves the selection in the document; used with Paste to
  duplicate data elsewhere.
- Command-C is reserved for Copy.

#### Paste

- Paste inserts the Clipboard at the insertion point, replacing any selection. It can be repeated to insert several
  copies.
- After pasting, make the pasted object the new selection, except text: then put the insertion point after the
  inserted text. Either way the Clipboard is unchanged (Figure 4-78).
- Paste is the last stage of a move or copy. Command-V is reserved for Paste.

#### Clear

- Clear removes the selection without putting it on the Clipboard; the Clipboard is unchanged and the new selection
  shows as after a cut.
- Delete (Backspace) or the Clear key does the same as Clear (the book says "from the File menu"; Clear is in the Edit
  menu). Backspace and Clear keys are not on all keyboards.

#### Select All

- Select All highlights every object in the document; in a word processor, every character and graphic. Useful to copy
  or reformat a whole document.
- Command-A is reserved for Select All.

#### Show Clipboard/Hide Clipboard

- Show Clipboard displays the Clipboard window and changes to Hide Clipboard while it is shown; one toggled item. The
  close box or Close also hides it.
- Hide the window when the application isn't active; show it again when the user activates the application by clicking
  a window or using the Application menu.

#### Create Publisher…

- Create Publisher makes an edition from the selected data, stored in an edition file, updated automatically when the
  user saves the document with the publisher (Figure 4-79). The Edition Manager interface is in Inside Macintosh:
  Interapplication Communication.

#### Subscribe To…

- Subscribe To lets the user choose an edition to insert, through the Subscribe To dialog (Figure 4-80).

#### Publisher/Subscriber Options…

- A context-sensitive toggled command: Publisher Options when a publisher is selected, Subscriber Options when a
  subscriber is; with nothing selected it appears unavailable in its last state.
- Publisher Options (Figure 4-81): Cancel Publisher stops sending to the edition, leaving the data and removing the
  publisher border. Send Editions radio buttons choose On Save or Manually; Send Edition Now becomes available with
  Manually. Information on the latest edition sent appears below the radio buttons. Extra options go in the bottom area
  of the dialog.
- Subscriber Options (Figure 4-82): subscribers can't be edited directly, because new editions can arrive at any time
  and would replace edits. To change one, the user edits the publisher: Open Publisher finds and opens its document,
  launching the application if needed, and scrolls to the publisher. Saving updates the edition and all subscribers.
  The user needs access privileges; if a file can't be opened, show an alert saying the publisher couldn't be opened
  and why.
- Cancel Subscriber breaks the link: the data stays, no new editions arrive and the subscriber border goes.
- Get Editions radio buttons: Automatically (as they become available, or on open) or Manually (select, Subscriber
  Options, Get Edition Now). Information on the latest edition appears below them. Extra options go in the bottom
  area.

#### The Font Menu

- A font is a set of characters of one consistent design (stroke thickness, curves, serifs) at any size.
- Include a Font menu if the application supports text; all word processors should.
- List every available font (in the System Folder) in alphabetical order, grouped by script system when more than one
  is installed; international font names appear in their own script when localized (Figure 4-83).
- Check the font in effect; use dashes when more than one font applies to the selection.
- Never put the font list in one menu with other items; have a Font menu and separate menus for style and size
  (Figure 4-84: wrong, one Font menu holding Plain Text Command-T, Bold Command-B, Italic Command-I, Underline
  Command-U, Outline, Condense, Extend, then Chicago, Courier, Geneva (checked), Helvetica, Monaco, New York, Palatino,
  Symbol, Times; right, a separate Font menu with only the nine fonts).

#### The Size Menu

- Sizes are in points; a point is 1/72 inch. Check the current size; use dashes when several sizes apply (Figure 4-85).
- Support all font sizes; don't set an upper limit. Outline sizes present in the System file; plain type for others;
  for a TrueType font outline all sizes shown. Provide a way to choose any size.
- One way: an Other command at the end of the Size menu opening a dialog with a text box for any size. If the chosen
  size isn't on the menu, check Other and show the size in parentheses, "Other (14)". If the selection has more than
  one nonstandard size, show "Other (Mixed)" and leave the dialog's text box blank (Figure 4-86).
- Size and Style may be submenus, with the tradeoffs in "Hierarchical Menus".

#### The Style Menu

- Standard items: Plain Text, Bold, Italic, Underline, Outline, Shadow, Condense and Extend, which may be shown in their
  own styles (Figure 4-87). Others may be added: Superscript, Subscript, Small Caps, Uppercase and Lowercase.
- Most styles are accumulating (any combination); the exceptions are Plain Text, Uppercase and Lowercase, and Condense
  and Extend. Plain Text cancels all other styles.
- Check each item in effect; no check means not in effect. Toggle each attribute on and off individually, so the user
  can drop one (underline) and keep the others (bold, italic).
- Style items may have keyboard equivalents.

#### The Help Menu

- Balloon Help, implemented with the Help Manager, is turned on from the Help menu (Figure 4-88).
- Put any additional help commands of the application in the Help menu, with the application's name ("WaveWriter
  Help").

#### The Keyboard Menu

- Appears when more than one script system is installed or a localizable resource flag is set; gives access to script
  systems, keyboard layouts and input methods. Its icon sits between the Help and Application menu icons; each layout
  or method has a keyboard icon; the active one's icon shows in the menu bar (Figure 4-89).
- Layouts are grouped by script, separated by dotted or gray lines. One layout or method and one physical keyboard are
  active at a time, marked with a checkmark.
- Command–Space bar cycles scripts; Command–Option–Space bar cycles layouts or input methods within a script. Don't use
  these in an application; they are reserved for the Script Manager.
- Keyboard icons are 16 by 16 pixels in 1-bit, 4-bit and 8-bit color. Use a symbol for a region larger or smaller than
  a country (a diamond for the Roman Script System); a flag, in its real colors, for a layout used only in one country
  or province (the Union Jack for Great Britain); a superscript diamond marks a QWERTY transliteration (Chapter 8).

#### The Application Menu

- Lists running applications; the application's name and small icon appear when it opens. Users switch applications
  and hide windows of the active or other applications from it (Chapter 5).

#### Keyboard Equivalents

Apple reserves these key combinations across all applications. Even if an application doesn't support one of the
commands in Table 4-1, it shouldn't use the keys for another function. (The book's "x" is the Command key symbol.)

Table 4-1, Apple-reserved keyboard equivalents for all systems:

| Menu | Keys | Command |
|---|---|---|
| File | Command-N | New |
| File | Command-O | Open… |
| File | Command-W | Close |
| File | Command-S | Save |
| File | Command-P | Print… |
| File | Command-Q | Quit |
| Edit | Command-Z | Undo |
| Edit | Command-X | Cut |
| Edit | Command-C | Copy |
| Edit | Command-V | Paste |
| Edit | Command-A | Select All |
| Edit | Command-period | Terminate an operation |

Table 4-2, additional reserved keyboard equivalents for worldwide systems (these don't correspond to menu commands):

| Keys | Action |
|---|---|
| Command–Space bar | Rotate through enabled script systems |
| Command–Option–Space bar | Rotate through keyboard layouts and input methods within a script |
| Command–modifier key–Space bar | Apple reserved |
| Command–Right Arrow | Changes keyboard layout to current layout of Roman script |
| Command–Left Arrow | Changes keyboard layout to current layout of system script |

Handling equivalents in other script systems is in Inside Macintosh: Overview.

Table 4-3, common keyboard equivalents that are not reserved (secondary to Tables 4-1 and 4-2; if the product doesn't
support the function, use the keys as you wish):

| Menu | Keys | Command |
|---|---|---|
| File | Command-F | Find |
| File | Command-G | Find Again |
| Style | Command-T | Plain Text |
| Style | Command-B | Bold |
| Style | Command-I | Italic |
| Style | Command-U | Underline |

- Don't assign keyboard equivalents to infrequently used commands; add them only for the commands used most.

## What still holds

- The document commands and their meanings: New (untitled), Open, Close, Save, Save As (a renamed copy becomes the
  active document; the original is untouched), Revert (with a warning), Print, Quit.
- Closing or quitting with unsaved changes asks, naming the document, with verb buttons (Save, Don't Save, Cancel); the
  data-losing button sits apart from the safe ones and the safe action is the default.
- Never destroy work because a save failed; say why and offer another route.
- Edit commands are always available in text fields, including inside dialogs, in a fixed order; custom commands come
  after them.
- Undo names the operation, is reversible by Redo, covers typing and most commands, scrolls to show its effect, and
  ignores selection and scrolling. Irreversible, destructive operations warn first with a verb button.
- Cut, Copy, Paste, Clear and Select All semantics, including what is selected after a paste.
- Reserved shortcuts are never reused for something else; shortcuts go only to the most-used commands.
- An About box gives name, version and copyright.
- Not taken: the Chooser, the Edition Manager, Balloon Help, the Keyboard and Application menus, the Clipboard window,
  stationery, bitmapped font outlines, watch cursors and the Command key letter forms (this system writes Ctrl).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1992-standard-menus-01 | Apple menu lists the user's Apple Menu Items alphabetically with icons | leave | outside the desktop-only scope; OS menu | app-shell |
| 1992-standard-menus-02 | An About item shows the app's name, version number and copyright | adopt | In the app menu or a help menu of a desktop app | app-shell, writing |
| 1992-standard-menus-03 | The About dialog has an OK button, or closes itself after a few seconds | adapt | A dialog with a Close button and Escape; no self-closing dialog (patterns/popover-dialog.md) | popover-dialog |
| 1992-standard-menus-04 | The File menu holds only document housekeeping commands, and Quit | adapt | Current HIG puts Quit in the app menu (components/menu.md menu-92) | app-shell, menu |
| 1992-standard-menus-05 | New opens an untitled document named on first save | adopt | | writing |
| 1992-standard-menus-06 | When a new window can't open, say why and suggest a fix | adopt | Error says what happened and what to do | writing, messages |
| 1992-standard-menus-07 | The first new window is titled "untitled" | adapt | Current HIG: "Untitled", then "Untitled 2" (apple-foundations/file-management.md); sentence case | writing |
| 1992-standard-menus-08 | Apps whose documents must be named at creation ask for a name then | adopt | | form |
| 1992-standard-menus-09 | Open uses the standard file dialog, filtered to openable types | adopt | Use the OS or browser file picker; do not draw one | form |
| 1992-standard-menus-10 | Eject and Desktop buttons in the file dialog | leave | outside the desktop-only scope; removable media and OS file dialog | form |
| 1992-standard-menus-11 | Double-clicking a document name in the open dialog opens it | adopt | Double-click on a list item runs its default action | interaction |
| 1992-standard-menus-12 | A one-document app keeps Open enabled and asks before replacing the current document | adopt | Confirm with the save changes alert when the current one has changes | popover-dialog |
| 1992-standard-menus-13 | No fixed maximum of open documents | adopt | | principles |
| 1992-standard-menus-14 | Close closes the active window by close button, command or Ctrl+W | adapt | Ctrl+W for a desktop app; Escape for a dialog (popover-dialog) | app-shell, accessibility |
| 1992-standard-menus-15 | Closing a changed document shows the save changes alert | adapt | Current HIG: autosave where possible, alert only where changes would be lost (apple-foundations/file-management.md) | popover-dialog |
| 1992-standard-menus-16 | The caution icon in the alert's upper-left corner, always in the same place | adapt | Alert dialog shows a warning icon plus a word in the title, in one fixed place (Dawid's status rule) | popover-dialog, status-label |
| 1992-standard-menus-17 | Alert buttons are verbs: Save, Don't Save, Cancel, never Yes or No | adopt | | button, writing |
| 1992-standard-menus-18 | Keep the data-losing button apart from the safe ones | adopt | Don't save sits at the left of the button row | popover-dialog, button |
| 1992-standard-menus-19 | Save at bottom right, Cancel to its left, Don't Save left-aligned with the message | adopt | Primary last (button page) | popover-dialog, button |
| 1992-standard-menus-20 | Return or Enter triggers Save, never Don't Save | adopt | Default button is the safe primary | popover-dialog, accessibility |
| 1992-standard-menus-21 | The message names the app and the document and says "before closing" or "before quitting" | adopt | Sentence case: Save changes to "Report" before closing? | writing |
| 1992-standard-menus-22 | Center the alert on the screen or over the active window | adapt | Alert dialog is centred in the window over a scrim (popover-dialog) | popover-dialog |
| 1992-standard-menus-23 | Save writes the document and leaves it open | adopt | | writing |
| 1992-standard-menus-24 | Show save progress: cursor at 1-2 s, a status bar for longer | adapt | Progress per the motion page's waiting rule; no watch cursor | progress, motion |
| 1992-standard-menus-25 | Save on an untitled document opens Save As | adopt | | form |
| 1992-standard-menus-26 | A full disk gets a caution alert suggesting another place; never destroy the document | adopt | Error says what happened and what to do | messages, writing |
| 1992-standard-menus-27 | Save As saves under a new name and place; the document stays open and the new copy becomes active | adopt | | writing |
| 1992-standard-menus-28 | Save As never changes the original | adopt | | principles |
| 1992-standard-menus-29 | Save As with no changes makes an identical second document | adopt | | writing |
| 1992-standard-menus-30 | Stationery option in Save As; stationery opens as an untitled copy | adapt | Templates open as an untitled copy (apple-foundations/file-management.md) | form |
| 1992-standard-menus-31 | Don't offer Save a Copy beside Save As | adapt | Current HIG uses Duplicate with autosave (apple-foundations/file-management.md); offer one copy command, not two | menu |
| 1992-standard-menus-32 | Revert discards changes after an alert with Cancel | adapt | Current HIG: Revert To lists versions; still confirm data loss (apple-foundations/file-management.md) | popover-dialog |
| 1992-standard-menus-33 | Page Setup settings are saved with the document | leave | outside the desktop-only scope; printer setup is the OS's (apple-foundations/printing.md) | menu |
| 1992-standard-menus-34 | Print settings apply only to this print | leave | outside the desktop-only scope; OS print dialog | menu |
| 1992-standard-menus-35 | No printer chosen: direct the user to the Chooser | leave | outside the desktop-only scope; the Chooser | menu |
| 1992-standard-menus-36 | An app launched only to print quits afterwards | leave | outside the desktop-only scope; Finder printing | menu |
| 1992-standard-menus-37 | Extra Print dialog items go at the bottom | leave | outside the desktop-only scope; OS print dialog | menu |
| 1992-standard-menus-38 | Quit asks once per changed document | adapt | Autosave where possible; otherwise one alert per unsaved document, naming it | popover-dialog |
| 1992-standard-menus-39 | Edit menu changes content and shares data through the Clipboard | adopt | | menu |
| 1992-standard-menus-40 | Undo, Cut, Copy, Paste and Clear work everywhere, including text fields in dialogs | adopt | Never block the browser's edit commands in fields | text-field, accessibility |
| 1992-standard-menus-41 | Select All is included where it makes sense | adopt | | menu |
| 1992-standard-menus-42 | Added Edit commands come after the standard ones, without reordering them | adopt | menu-60 | menu |
| 1992-standard-menus-43 | Edition Manager commands after a divider, or in a Publishing submenu | leave | outside the desktop-only scope; the Edition Manager | menu |
| 1992-standard-menus-44 | The Clipboard holds the last cut or copy until replaced, across apps | adopt | Use the system clipboard | menu |
| 1992-standard-menus-45 | A read-only Clipboard window with Show/Hide Clipboard | leave | outside the desktop-only scope; OS clipboard viewer | menu |
| 1992-standard-menus-46 | Keep the previous Clipboard contents so Undo can restore them | adopt | | menu |
| 1992-standard-menus-47 | Undo reverses the last operation; Redo reverses the Undo | adapt | Current HIG: multiple undo levels, separate Undo and Redo items (apple-foundations/undo-and-redo.md) | menu |
| 1992-standard-menus-48 | Every undo can be redone | adopt | | menu |
| 1992-standard-menus-49 | Support Undo for every change to content; most commands and typing are undoable | adopt | | principles, menu |
| 1992-standard-menus-50 | Effortful actions (arranging a layout) are the ones people most expect to undo | adopt | | principles |
| 1992-standard-menus-51 | Selecting, scrolling and resizing are not undone and don't break a typing sequence | adopt | | menu |
| 1992-standard-menus-52 | Scroll to show where an Undo took effect | adopt | | menu |
| 1992-standard-menus-53 | Name the operation in the item ("Undo Typing", "Redo Typing") | adopt | Sentence case: "Undo typing" (apple-foundations/undo-and-redo.md) | menu, writing |
| 1992-standard-menus-54 | Show "Can't Undo", dimmed, when nothing can be undone | adapt | Current HIG: Undo stays, dimmed, with no operation name | menu |
| 1992-standard-menus-55 | Warn before an irreversible operation that harms data, with a verb button and Cancel | adopt | Alert dialog, e.g. Replace and Cancel | popover-dialog, button |
| 1992-standard-menus-56 | No warning for changes that only affect the environment | adopt | | popover-dialog |
| 1992-standard-menus-57 | Cut removes the selection to the Clipboard and leaves an insertion point or empty cell | adopt | | menu |
| 1992-standard-menus-58 | Paste right after Cut restores the document | adopt | | menu |
| 1992-standard-menus-59 | Copy duplicates the selection to the Clipboard and leaves it selected | adopt | | menu |
| 1992-standard-menus-60 | Paste replaces the selection, can repeat, and leaves the Clipboard unchanged | adopt | | menu |
| 1992-standard-menus-61 | After Paste, the pasted object is selected; for text, the insertion point follows it | adopt | | menu |
| 1992-standard-menus-62 | Clear removes the selection without touching the Clipboard; Delete does the same | adopt | The current HIG names it Delete | menu, writing |
| 1992-standard-menus-63 | Select All selects every object in the document | adopt | | menu |
| 1992-standard-menus-64 | Create Publisher, Subscribe To and their Options dialogs | leave | outside the desktop-only scope; the Edition Manager | menu |
| 1992-standard-menus-65 | A command with nothing selected appears unavailable in its last state | adopt | Dim, don't rename to a blank state | menu |
| 1992-standard-menus-66 | When a linked source can't be opened for lack of access, say so and why | adopt | Error says what happened and what to do | messages, writing |
| 1992-standard-menus-67 | Extra options in a standard dialog go at its bottom | adopt | | popover-dialog, form |
| 1992-standard-menus-68 | Apps that handle text offer a Font menu; fonts in alphabetical order | adopt | Only for apps with font choice | menu |
| 1992-standard-menus-69 | Fonts grouped by script and named in their own script | adopt | | typography |
| 1992-standard-menus-70 | Check the font in effect; dashes when several apply | adopt | Mixed state (menu-47) | menu |
| 1992-standard-menus-71 | Never mix the font list with other items | adopt | | menu |
| 1992-standard-menus-72 | Size menu checks the current size; dashes when several apply | adopt | | menu |
| 1992-standard-menus-73 | Support any size, no upper limit, with an Other… item opening a text field | adapt | A size combo box: presets plus a typed value (components/select.md select-07) | select, text-field |
| 1992-standard-menus-74 | Show the custom size as "Other (14)" and "Other (Mixed)" for several | adapt | Show the typed value in the field; "Mixed" when several apply | select, writing |
| 1992-standard-menus-75 | Outline installed bitmapped sizes in the Size menu | leave | outside the desktop-only scope; bitmapped fonts | typography |
| 1992-standard-menus-76 | Style menu items: Plain Text, Bold, Italic, Underline, Outline, Shadow, Condense, Extend | adapt | Current Format menu: Bold, Italic, Underline, Strikethrough; no Outline or Shadow (apple-foundations/typography.md) | menu |
| 1992-standard-menus-77 | Most styles accumulate; Plain Text cancels them all | adopt | | menu |
| 1992-standard-menus-78 | Toggle each style on and off on its own, without clearing the others | adopt | | menu |
| 1992-standard-menus-79 | Balloon Help turned on from the Help menu | leave | superseded by the current HIG: reference/components/tooltip.md; help tags are tooltips | tooltip |
| 1992-standard-menus-80 | App help commands go in the Help menu, named with the app's name | adopt | "temet-work help" (apple-foundations/offering-help.md) | app-shell, writing |
| 1992-standard-menus-81 | The Keyboard menu and its icons, flags and 16-by-16 icon sizes | leave | outside the desktop-only scope; OS input methods | icons |
| 1992-standard-menus-82 | Never use Command–Space bar or Command–Option–Space bar in an app | adapt | Don't bind keys the OS reserves for input switching (Ctrl+Space, Super+Space on Linux) | accessibility |
| 1992-standard-menus-83 | The Application menu lists running apps | leave | outside the desktop-only scope; OS app switcher | app-shell |
| 1992-standard-menus-84 | Reserved keys: New, Open, Close, Save, Print, Quit, Undo, Cut, Copy, Paste, Select All, period to stop | adapt | Same letters with Ctrl on Linux and Windows (Ctrl+N, O, W, S, P, Q, Z, X, C, V, A); Escape stops an operation instead of Command-period | menu, accessibility |
| 1992-standard-menus-85 | Never reuse a reserved key for another function, even if the command is not supported | adopt | Also never override a browser's own shortcut in a site | accessibility |
| 1992-standard-menus-86 | Script-switching keys (Table 4-2) are reserved | leave | outside the desktop-only scope; Script Manager keys | accessibility |
| 1992-standard-menus-87 | Common unreserved keys: Find (F), Find Again (G), Plain (T), Bold (B), Italic (I), Underline (U) | adapt | Ctrl+F, Ctrl+G, Ctrl+B, Ctrl+I, Ctrl+U; current Plain is not Ctrl+T, which browsers reserve for a new tab | menu |
| 1992-standard-menus-88 | Shortcuts only for the most-used commands, never for rare ones | adopt | menu-51 | menu |
| 1992-standard-menus-89 | Offer a preset size list such as 9, 10, 12, 14, 18, 24, 36, 48, 72 and 96 | adapt | Presets in the size combo box; the system's own type scale comes from the typography page | select, typography |
