---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Human Interface Guidelines: The Apple Desktop Interface (1987): Menus"
document: "Human Interface Guidelines: The Apple Desktop Interface (1987)"
source: https://aresluna.org/ui-style-guides/Apple%20historic/Apple%20Human%20Interface%20Guidelines%20-%20The%20Apple%20Desktop%20Interface%20%281987%29.pdf
pdf_pages: "79-106"
printed_pages: "65-92"
chapters: [Specifications]
read: in full
guide_pages: [top-bar, menu, interaction, writing, button, motion, popover-dialog, divider, typography, icons, accessibility, progress, form, messages, principles, text-field, data-table, select, checkbox-radio, tool-page, panel]
---

# Human Interface Guidelines: The Apple Desktop Interface (1987): Menus

## Chapter structure

This note covers the Menus part of Chapter 3, Specifications (printed pages 65-92): the menu bar, menu items,
choosing a menu item, appearance (grouping, toggled items, special visual features), scrolling menus, keyboard
equivalents, interrupting an operation, the standard menus (Apple, File with each command, Edit with the Clipboard
and each command, Font, FontSize and Style) and special menu types (hierarchical, pop-up, palettes, tear-off).
Figures 3-18 to 3-48 are screen captures of menus with callouts (enabled and disabled titles, dividers, check marks,
ellipses, keyboard equivalents, scroll indicators, standard File and Edit menus, Open, Close, Save As, Revert, Page
Setup and Print dialogs, submenus with the diagonal drag, a pop-up menu, palettes and torn-off menus). Rules are
prose with "should", "must" and "never"; reserved keyboard equivalents are given as lists, kept here as tables.

## Rules

### Specifications

#### Menus

- The menu structure is the menu bar (titles), the menus and each menu's items (commands). Menus let the user browse
  and choose among the whole range of operations.

#### The menu bar

- The menu bar runs across the top of the screen; pressing a title shows its menu.
- Nothing but menu titles can appear in the menu bar. Titles should stay constant within an application.
- If every item in a menu is disabled, its title is dimmed but stays visible; the user must always be able to pull
  down the menu and read the items.

#### Menu items

- Items are verbs (Copy, Find, Show Page: what can be done) or adjectives (Chicago, Underline, Double Space: an
  attribute of the selection; shorthand for "change the selection to ..."). Items usually apply to the selection,
  some to the whole document or window.
- Don't assume everything goes through menus: direct manipulation of a control or icon may suit better, or one item
  may open a dialog box.

#### Choosing a menu item

- Press the title (highlighted, menu shown), drag through the items (each highlights in turn), release to choose.
  The item blinks briefly, the menu disappears, the operation runs; the title stays highlighted until it completes.
- Nothing happens until the user chooses; the user can look at any menu without commitment. Returning to the menu bar
  or moving off the menu and releasing closes it without choosing.

#### Appearance of menu items

- Items are logically related to the menu title. Items must be terse, preferably one word with a capital first
  letter; with more words (Save As, Page Setup) capitalize all important words.

#### Grouping operations in menus

- Most frequently used operations at the top; least used (Quit) at the bottom.
- Actions are grouped together and attributes grouped together, separated by dotted lines (disabled items "named"
  with a line).
- Logically related but independent actions are grouped to make the menu easier to read (Cut, Copy, Paste, Clear).
- Interdependent attributes form mutually exclusive groups (one in effect, marked with a check mark that moves; the
  Finder View menu) or accumulating groups (any number in effect, one item cancels all: Plain Text in the Style menu).

#### Toggled menu items

- A two-state attribute can toggle with a check mark or by changing the wording (Hide Rulers / Show Rulers). Change
  the wording only when the items are obviously opposite states; use verbs (Turn on/Turn off, Hide/Show) rather than
  nouns. Undo and Redo is another example.

#### Special visual features

- An ellipsis (...) means the user will be asked for more information before the operation runs. Don't use it when
  the dialog box is merely a confirmation or warning ("Save changes before quitting?").
- Check marks show attributes in effect.
- Figure 3-22 (page image) shows these features: the File menu with Apple-N, Apple-O, Apple-S, Apple-Q and ellipses
  on Open..., Save As..., Page Setup..., Print...; the Edit menu with dimmed Undo, Cut, Copy, Paste, Clear; the
  Finder View menu: by Small Icon, by Icon (checked), by Name, by Date, by Size, by Kind. Figure 3-23 is a Fill
  pattern palette whose first cell is None.
- Items that can't be chosen now are in gray; a dimmed item is not highlighted under the pointer.
- A keyboard equivalent is shown after the name as the Apple (cloverleaf) symbol and a character.
- Only the Style menu shows items in their own style (Bold, Italic, Outline, Underline, Shadow).
- An item may be preceded by a special character to show it is in effect. Icons in menus take two menu lines.
- A pull-down menu can be a palette that can be torn off.

#### Scrolling menus

- A menu too long for the screen shows an indicator at the bottom; dragging over it scrolls; it disappears at the
  last item. Once scrolling starts, an indicator appears at the top. Reopened, the menu is back in its original
  position.

#### Keyboard equivalents for menu items

- They are for people who prefer to keep their hands on the keyboard.
- The letter should be mnemonic: the first letter of the command or an important word, or with other relevance (X
  for Cut).
- Keyboard equivalents are case independent (Apple-S and Apple-s both mean Save); shown as capitals. Apple-? for Help
  needs no Shift. Other modifier combinations should also be case independent.
- Reserved; never to be used for any other purpose:

| Menu | Keys | Command |
|---|---|---|
| Apple | Apple-? | Help |
| File | Apple-N | New |
| File | Apple-O | Open |
| File | Apple-S | Save |
| File | Apple-Q | Quit |
| Edit | Apple-Z | Undo |
| Edit | Apple-X | Cut |
| Edit | Apple-C | Copy |
| Edit | Apple-V | Paste |

- Desk accessories depend on the Undo, Cut, Copy and Paste equivalents. The Quit equivalent matters if the mouse
  fails (the save dialog accepts Return as Yes). The four Edit keys sit close together for one-hand use.
- Style menu equivalents are less strictly reserved: an app with a Style menu must not use them otherwise; an app
  without one may. Different meanings across applications risk confusing users.

| Menu | Keys | Command |
|---|---|---|
| Style | Apple-P | Plain text |
| Style | Apple-B | Bold |
| Style | Apple-I | Italic |
| Style | Apple-U | Underline |

#### Interrupting an operation

- Apple-period stops the current operation before it completes; Escape does the same.

#### The standard menus

- Apple, File and Edit appear in almost every application; Font, FontSize and Style only where relevant.

#### The Apple menu

- Lists installed desk accessories, usually alphabetized, expanded or reduced to what is available.
- Contains About... (name, version number, copyright and other information); Help is commonly here too; some apps
  combine Help and About.

#### The File menu

- Simple filing without returning to the Finder, plus Print and Quit. Figure 3-28 (read from the page image), in
  order, with dividers as "---": New (Apple-N), Open... (Apple-O), ---, Close (no equivalent), Save (Apple-S), Save
  As..., Revert to Saved, ---, Page Setup..., Print..., ---, Quit (Apple-Q).
- New: opens a new untitled document, named at first save; disabled when the maximum number of documents is open.
- Open: a dialog lists the documents the application can handle (MFS one flat list; HFS browse folders; Eject and
  Drive buttons dimmed when no disk). From the Finder any document opens with its application. An empty untitled
  document is closed and replaced when Open is chosen.
- Close: closes the active window; same as the close box. If the document changed, the Close dialog asks "Save
  changes before closing?" All applications should use the same standard Close dialog; much work is lost by clicking
  No for Yes. Yes and No sit together on the left; Yes is the default; Cancel is to the right, apart. Text: "Save
  changes before closing?", after Quit "Save changes before quitting?", with multiple windows "Save changes to
  [document name] before closing?" The box always looks the same and appears in the same place.
- Save: saves the active document, which stays open; users appreciate a message that it is being saved. An untitled
  document gets the Save As dialog. Not enough disk space: say so and suggest Save As to another disk.
- Save As: saves a copy under a new name; the active document becomes the new one; the original is unchanged. With
  stationery support, the dialog has a Stationery option; opening stationery "Memo" creates "Memo #1", "Memo #2", and
  saving asks for a name.
- Revert to Saved: discards all changes since the last save or open, after a confirming dialog (users make informed
  decisions and can change their minds).
- Page Setup: printing parameters such as paper size and orientation, saved with the document.
- Print: parameters such as quality and copies for this print only, not saved.
- Quit: returns to the Finder; for each changed document, the "Save changes?" dialog once.

#### The Edit menu

- Principles: anything the user can do can be undone; data moves easily within and between documents and
  applications through the Clipboard.
- Figure 3-36 (read from the page image), in order: Undo (Apple-Z), ---, Cut (Apple-X), Copy (Apple-C), Paste
  (Apple-V), Clear, Select All, ---, Show Clipboard. Figure 3-22 shows the same menu with Select All as Apple-A, and
  Undo, Cut, Copy, Paste and Clear dimmed.
- Other items may be added if related to the standard ones. All applications should support Undo, Cut and Paste; the
  first five lines must be exactly Undo, a dotted line, Cut, Copy, Paste, Clear; then Select All and Show Clipboard.

#### The Clipboard

- Holds what is cut or copied; survives changing documents, opening a desk accessory or leaving the application. Its
  window looks like a document window and cannot be edited. Each Copy replaces the contents; the previous contents
  stay available for Undo. Show Clipboard and Hide Clipboard are one toggled item.

#### Undo

- Reverses the previous operation. Operations that change document content can be undone; ones that don't cannot.
- Most menu items can be undone, and a typing sequence (including Backspace, Return and Tab, not keyboard
  equivalents).
- Selecting, scrolling, splitting, resizing or moving a window cannot be undone and do not interrupt a typing
  sequence.
- If the affected place is off screen, scroll so the user sees the effect of Undo.
- The item reads Undo Typing, Undo Cut and so on; if nothing can be undone it reads Undo, dimmed. After an Undo it
  reads Redo xxx. Apple-Z is reserved for Undo/Redo.

#### Cut, Copy, Paste, Clear, Select All, Show Clipboard

- Cut removes the selection into the Clipboard; the place it was becomes the new selection (an insertion point in
  text, an empty highlighted cell in an array). Paste right after Cut restores the document. Apple-X reserved.
- Copy puts a duplicate in the Clipboard; the selection stays. Apple-C reserved.
- Paste inserts the Clipboard, replacing the selection, or at the insertion point; can repeat for multiple copies.
  Afterwards the pasted object is selected, except in text, where the insertion point is just after it. The
  Clipboard is unchanged. Apple-V reserved.
- Clear (or Backspace, Delete, Clear key) deletes the selection without touching the Clipboard; the new selection is
  as after a Cut.
- Select All selects every object, in a word processor every character and graphic.
- Show Clipboard toggles to Hide Clipboard.

#### Font-related menus

- Font sets the font of the selection or of characters about to be typed; FontSize the size in points; Style the
  styles. Fonts may be fixed-width or proportional, so an application can't assume how many characters fit an area.
- Font menu lists available fonts with a check mark on the current one. Figure 3-38 (page image): Athens, Chicago,
  Geneva, London, Monaco, New York (checked), Venice.
- FontSize lists nine standard sizes; Figure 3-39 (page image), in order: 9 point, 10, 12 (checked and outlined),
  14, 18, 24, 36, 48, 72. A point is 1/72 inch. The book's own text is 10-point and its chapter title 18-point. A check
  mark shows the current size; installed sizes are shown outlined; scaled sizes look worse. Without room it is titled
  Size; without room for both, sizes go at the end of the Style menu.
- Figure 3-40 (page image), in order: Plain Text (checked, Apple-P), Bold (Apple-B, set in bold), Italic (Apple-I,
  set in italic), Underline (Apple-U, underlined), Outline (drawn outlined, no equivalent), Shadow (drawn shadowed, no
  equivalent).
- Style: Plain Text, Bold, Italic, Underline, Outline, Shadow; possibly superscript, subscript, small caps,
  uppercase, lowercase. All but Plain Text accumulate, each toggled individually; the user must not have to choose
  Plain and start over. Check marks show attributes in effect; Plain Text cancels the others. Other menus use plain
  12-point Chicago; the Style menu may show each item in its style.

#### Special menu types

- Four types: hierarchical, pop-up, palettes, tear-off.

#### Hierarchical menus

- An item can be the title of a submenu, which appears after a brief delay; it has an indicator at the right edge.
- Both levels can have Command-key equivalents; the submenu title cannot. Key combinations don't pull down menus.
- Two delays: the submenu delay (before it appears, prevents flashing) and the drag delay (lets the pointer cross the
  main menu diagonally into the submenu without it closing).
- Other behaviour (blink and so on) is as in standard menus.
- Keep the menu bar's at-a-glance browsing as much as possible: hierarchical menus only for lists of related items
  (fonts, sizes), with a title that says what they contain; only one level of hierarchy.

#### Pop-up menus

- Not in the menu bar; appears where the user clicks, usually in a dialog. For setting values or choosing from lists
  of related items.
- Shown by a box around the current value with a one-pixel drop shadow. Pressing it opens the menu with the current
  value checked and highlighted under the pointer; its title highlights (inverts) while open, which removes
  ambiguity between neighbouring pop-ups.
- Acts like other menus; moving outside keeps the current value; scrolls at screen edges.
- Only for values or related items, never commands. Always draw the box: pop-up menus are never invisible. The current
  value appears under the pointer so a click doesn't change it. No hierarchical pop-ups. No Command-key equivalents.
  Consider whether a standard menu or a scrolling list is simpler.

#### Palettes

- A collection of small symbols (icon, pattern, character, drawing) in rectangles; the chosen one is highlighted and
  the previous one returns to normal.
- Choosing a tool puts the user in a mode. Modes are generally discouraged; justified when switching is almost
  instant and the current mode is always visible (pointer shape is one way). Use palettes only when they are the most
  natural structure.
- A palette in the window may be hidden when the window shrinks; a separate palette takes space and should at least
  be movable. With several documents and one palette, it reflects the active window.

#### Tear-off menus

- A (usually graphic) menu dragged off the menu bar and moved like a window: hold Apple while opening and move the
  pointer more than 10 pixels from any edge of the menu; an outline follows; release places it.
- It stays available from the menu bar; the two show the same state. A menu exists torn off only once; tearing again
  removes the first instance.
- Torn-off menus have a close box, don't look exactly like document windows, and are always in front of document
  windows; with several, the application sets their order.

## What still holds

- Menu titles fixed; disabled items stay visible and dimmed so commands can be discovered.
- Items are verbs or attributes; actions and attributes grouped and divided; frequent first, rare last.
- Check marks for attributes in effect; toggled wording only for obvious opposites, as verbs.
- Ellipsis means more input is needed, not a mere confirmation.
- Standard shortcuts are reserved and mnemonic; shortcuts shown at the item end; case independent.
- Escape stops an operation in progress.
- Undo for everything that changes content; label says what will be undone; show the effect on screen.
- Paste leaves the pasted thing selected (caret after it in text); Clear never touches the Clipboard.
- One level of submenu, only for related lists, with a delay and a diagonal-drag allowance.
- Selects (pop-ups) are for values, not commands; always visibly drawn; current value under the pointer.
- Modes only when instant and always visible; one tool palette reflects the active document.
- Not taken: title-style capitalisation, Chicago 12, dotted dividers, one-pixel drop shadows, the Apple menu and
  desk accessories, MFS and HFS dialogs, Page Setup, the Clipboard window, tear-off palettes.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1987-menus-01 | A menu bar of titles is the home of all commands | leave | outside the desktop-only scope; the OS draws the app menu bar; the system uses a top bar and button menus | top-bar |
| 1987-menus-02 | Nothing but menu titles in the menu bar | leave | outside the desktop-only scope; OS menu bar | top-bar |
| 1987-menus-03 | Menu titles stay constant within the application | adopt | Top-bar and toolbar menu triggers keep their names and places | top-bar, menu |
| 1987-menus-04 | A menu whose items are all disabled keeps its title visible, dimmed, and can still open | adapt | A menu trigger stays; its items show dimmed with reasons | menu, interaction |
| 1987-menus-05 | Items are verbs for actions or adjectives for attributes | adapt | Actions are a verb and its object; attributes are checkable items | menu, writing |
| 1987-menus-06 | Items usually act on the current selection | adopt | | menu |
| 1987-menus-07 | Not everything goes through menus; direct manipulation or a dialog may suit better | adopt | Primary actions stay visible as buttons | menu, button |
| 1987-menus-08 | Press, drag and release to choose; nothing happens until release | adapt | Click opens, click chooses; press-drag-release also works | menu |
| 1987-menus-09 | The chosen item blinks briefly before the menu closes | leave | superseded by the current HIG: reference/apple-foundations/motion.md; no confirming blink | motion |
| 1987-menus-10 | Browsing a menu commits to nothing; leaving it closes without acting | adopt | Click outside or Escape closes without running anything | menu, popover-dialog |
| 1987-menus-11 | Items are logically related to the menu title | adopt | | menu |
| 1987-menus-12 | Items terse, ideally one word | adopt | | menu, writing |
| 1987-menus-13 | Capitalize all important words in a multi-word item | leave | superseded by the current HIG: reference/components/menu.md; sentence case | writing |
| 1987-menus-14 | Most used items at the top, least used (Quit) at the bottom | adopt | | menu |
| 1987-menus-15 | Group actions together and attributes together, separated by dividers | adopt | 1 px divider between groups | menu, divider |
| 1987-menus-16 | Dotted-line dividers drawn as disabled items | leave | superseded by the current HIG: reference/components/menu.md; 1 px rule | divider |
| 1987-menus-17 | Break up a long menu into logical groups for reading | adopt | | menu |
| 1987-menus-18 | Mutually exclusive attribute group: one item checked, the check moves | adopt | Radio-style items with a check mark | menu |
| 1987-menus-19 | Accumulating attribute group: any number checked, one item clears all | adopt | Checkbox-style items; a "Clear all" item | menu |
| 1987-menus-20 | Toggle a two-state item with a check mark or by changing its wording | adopt | | menu |
| 1987-menus-21 | Change wording only for obvious opposites, as verbs (Hide/Show, Turn on/Turn off) | adopt | "Show sidebar" / "Hide sidebar" | menu, writing |
| 1987-menus-22 | Ellipsis means more input follows before the action runs | adopt | | menu, writing |
| 1987-menus-23 | No ellipsis for a mere confirmation or warning | adopt | | menu, writing |
| 1987-menus-24 | Check marks show attributes in effect | adopt | | menu |
| 1987-menus-25 | Unavailable items shown dimmed and not highlighted under the pointer | adapt | Dimmed with the disabled look; still focusable for screen readers (menu.md) | menu, interaction |
| 1987-menus-26 | Show the keyboard equivalent after the item name | adopt | Right-aligned, muted, in mono | menu |
| 1987-menus-27 | Only a style menu shows items in their own style | adapt | A font or style picker may preview its options; other menus use the body face | menu, typography |
| 1987-menus-28 | Icons in menus take two lines | leave | superseded by the current HIG: reference/components/menu.md; 16 px icon on the item's single row | icons |
| 1987-menus-29 | A menu can be a palette that tears off | leave | superseded by the current HIG: reference/components/menu.md; no tear-off menus | menu |
| 1987-menus-30 | A menu too long for the screen scrolls with indicators at top and bottom | adapt | Menus are shortened or split; only content lists (projects, history) scroll | menu |
| 1987-menus-31 | A reopened scrolled menu starts at its original position | adopt | | menu |
| 1987-menus-32 | Shortcuts exist for people who keep their hands on the keyboard | adopt | | menu, accessibility |
| 1987-menus-33 | Shortcut letters are mnemonic: first letter or a known relevance | adopt | | menu |
| 1987-menus-34 | Shortcuts are case independent and shown as capitals | adopt | Written "Ctrl+S" | menu |
| 1987-menus-35 | Reserved Apple-key shortcuts (N, O, S, Q, Z, X, C, V, ?) used only for their commands | adapt | Platform standard keys (Ctrl or Cmd) for New, Open, Save, Undo, Cut, Copy, Paste; never reassigned | menu |
| 1987-menus-36 | Edit keys sit together for one-hand use | adopt | Keep Z, X, C, V for undo and clipboard | menu |
| 1987-menus-37 | Style keys B, I, U used only for styles where styles exist | adopt | | menu |
| 1987-menus-38 | Don't give a key combination different meanings across apps | adopt | | menu |
| 1987-menus-39 | Apple-period or Escape stops an operation in progress | adapt | Escape cancels a running task where cancellable; progress shows a Cancel button | progress, accessibility |
| 1987-menus-40 | Apple menu of desk accessories and About | leave | outside the desktop-only scope; OS menu | menu |
| 1987-menus-41 | About shows name, version and copyright | adapt | An About or Help entry in the account menu shows name and version | menu |
| 1987-menus-42 | Standard File menu order and commands | leave | outside the desktop-only scope; the system's apps have no File menu | menu |
| 1987-menus-43 | New is disabled when the maximum number of documents is open | adapt | A create action is disabled, with a reason, at a limit | button, interaction |
| 1987-menus-44 | Open shows only documents the app can handle | leave | outside the desktop-only scope; OS file dialog | form |
| 1987-menus-45 | Use one standard close-without-saving dialog everywhere, same look and place | adopt | One discard-changes alert dialog for the whole system | popover-dialog |
| 1987-menus-46 | Close dialog: Yes and No on the left, Yes default, Cancel apart on the right | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; Cancel leading, action last, no Yes or No | popover-dialog |
| 1987-menus-47 | Question names the document and the action ("Save changes to [name] before closing?") | adapt | Title names the item: "Discard changes to Fleet A?" | writing, popover-dialog |
| 1987-menus-48 | Tell the user when a save is happening | adopt | Saving and Saved status in place | messages, progress |
| 1987-menus-49 | When saving fails for lack of space, say so and suggest an alternative | adopt | Errors say what happened and what to do | writing, messages |
| 1987-menus-50 | Save As makes a copy; the copy becomes the active document | leave | outside the desktop-only scope; document file model | principles |
| 1987-menus-51 | Stationery templates named "Memo #1", "Memo #2" | leave | outside the desktop-only scope; Finder stationery | principles |
| 1987-menus-52 | Revert to Saved discards changes after a confirmation | adapt | Revert-all action beside save, with an alert dialog | popover-dialog, menu |
| 1987-menus-53 | Users make informed decisions and can change their minds | adopt | | principles |
| 1987-menus-54 | Page Setup and Print dialogs | leave | outside the desktop-only scope; OS print dialogs | principles |
| 1987-menus-55 | Quit asks once for each changed document | leave | outside the desktop-only scope; app lifecycle | popover-dialog |
| 1987-menus-56 | Anything the user can do can be undone | adopt | Undoable deletes show a toast with Undo | principles, messages |
| 1987-menus-57 | Data moves between documents and apps through the Clipboard | adopt | Copy buttons and standard clipboard everywhere | principles |
| 1987-menus-58 | Edit menu: Undo, divider, Cut, Copy, Paste, Clear, then Select All | leave | outside the desktop-only scope; the OS or browser supplies the Edit menu | menu |
| 1987-menus-59 | Clipboard window, Show and Hide Clipboard | leave | outside the desktop-only scope; OS feature | menu |
| 1987-menus-60 | Each Copy replaces the Clipboard; the previous contents stay for Undo | leave | outside the desktop-only scope; OS clipboard | principles |
| 1987-menus-61 | Changes to content are undoable; selecting, scrolling and resizing are not | adopt | | principles |
| 1987-menus-62 | A typing sequence undoes as one step | adopt | Native field undo | text-field |
| 1987-menus-63 | Scroll to show the effect of Undo | adopt | | interaction |
| 1987-menus-64 | The Undo label names what it undoes ("Undo Typing"); dimmed when nothing to undo; Redo after Undo | adapt | Sentence case "Undo delete"; Ctrl+Z / Ctrl+Shift+Z (undo-and-redo.md) | menu, writing |
| 1987-menus-65 | After Cut, the place of the selection becomes the new selection | adopt | | interaction |
| 1987-menus-66 | Paste replaces the selection; after it the pasted thing is selected, in text a caret after it | adopt | | interaction, text-field |
| 1987-menus-67 | Clear deletes without touching the Clipboard | adopt | Delete key on a selection | interaction |
| 1987-menus-68 | Select All selects every object | adopt | Ctrl+A in lists and tables | data-table |
| 1987-menus-69 | Don't assume how many characters fit; fonts vary in width | adopt | Labels wrap or truncate with a tooltip | typography, writing |
| 1987-menus-70 | Font menu with a check on the current font | leave | outside the desktop-only scope; text-editor font menus | typography |
| 1987-menus-71 | Nine standard sizes 9-72 pt, installed sizes outlined | leave | superseded by the current HIG: reference/apple-foundations/typography.md; the size tokens | typography |
| 1987-menus-72 | Each style toggles on and off alone; no need to clear all and start over | adopt | Toggle buttons in any formatting toolbar | button |
| 1987-menus-73 | Menus set in plain 12-point Chicago | leave | superseded by the current HIG: reference/apple-foundations/typography.md; system faces and tokens | typography |
| 1987-menus-74 | A submenu item shows an indicator at the right edge | adapt | A small right-pointing triangle, not a chevron (menu.md) | menu, icons |
| 1987-menus-75 | Submenu appears after a brief delay | adopt | A short open delay from the motion tokens | menu, motion |
| 1987-menus-76 | A drag delay lets the pointer cross diagonally into the submenu | adopt | Submenu stays open while the pointer moves toward it | menu |
| 1987-menus-77 | Submenu items may have shortcuts; the submenu title may not | adopt | | menu |
| 1987-menus-78 | Submenus only for lists of related items, titled to say what they hold | adopt | "Sort by" | menu |
| 1987-menus-79 | Only one level of submenu | adopt | | menu |
| 1987-menus-80 | Pop-up menus are for values or related items, never commands | adopt | Select stores a value; menu runs actions | select |
| 1987-menus-81 | A pop-up is drawn as a box around the current value; never invisible | adopt | The select field always shows its value | select |
| 1987-menus-82 | Pop-up marked with a one-pixel drop shadow | leave | superseded by the current HIG: reference/components/select.md; 1 px border and an open marker | select |
| 1987-menus-83 | The open pop-up shows the current value checked and under the pointer | adapt | The current value is checked and scrolled into view in the list | select |
| 1987-menus-84 | While open, the pop-up's label highlights, removing ambiguity between neighbours | adapt | The open select shows its focus state | select, interaction |
| 1987-menus-85 | Moving outside the pop-up keeps the current value | adopt | | select |
| 1987-menus-86 | No hierarchical pop-ups | adopt | | select |
| 1987-menus-87 | Pop-ups have no command-key equivalents | adopt | | select |
| 1987-menus-88 | Ask whether a standard menu or a scrolling list is simpler than a pop-up | adopt | Radios for few options; a list for many | select, checkbox-radio |
| 1987-menus-89 | A palette highlights the chosen symbol and unhighlights the previous one | adopt | Segmented tool buttons with a selected state | button, interaction |
| 1987-menus-90 | Modes only when switching is instant and the current mode is always visible | adopt | | principles |
| 1987-menus-91 | Change the pointer shape to show a mode | adopt | | interaction |
| 1987-menus-92 | A detached palette should be movable | leave | superseded by the current HIG: reference/patterns/tool-page.md; tool palettes dock in the page frame | tool-page |
| 1987-menus-93 | With one palette and several documents, it reflects the active one | adopt | An inspector pane shows the current selection | panel |
| 1987-menus-94 | Tear-off menus: Apple-drag beyond 10 px, one instance, always in front | leave | superseded by the current HIG: reference/components/menu.md; no tear-off menus | menu |
| 1987-menus-95 | A torn-off menu and its menu-bar copy show the same state | adopt | Any action shown in two places shows the same state in both | interaction |
| 1987-menus-96 | Select All has the Apple-A equivalent (Figure 3-22, page image) | adapt | Ctrl+A (Cmd+A on macOS) selects all in lists, tables and fields | menu, data-table |
| 1987-menus-97 | Close has no keyboard equivalent in the 1987 File menu (Figure 3-28) | leave | superseded by the current HIG: reference/components/menu.md; platform standard shortcuts apply | menu |
