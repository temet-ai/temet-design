---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Human Interface Guidelines: The Apple Desktop Interface (1987): Elements of the Desktop Interface"
document: "Human Interface Guidelines: The Apple Desktop Interface (1987)"
source: https://aresluna.org/ui-style-guides/Apple%20historic/Apple%20Human%20Interface%20Guidelines%20-%20The%20Apple%20Desktop%20Interface%20%281987%29.pdf
pdf_pages: "33-52"
printed_pages: "19-38"
chapters: [Elements of the Desktop Interface]
read: in full
guide_pages: [principles, app-shell, surface, interaction, popover-dialog, layout, motion, form, menu, button, writing, status-label, messages, text-field, top-bar, divider, progress, data-table, colour, accessibility, chart, typography, shape, elevation]
---

# Human Interface Guidelines: The Apple Desktop Interface (1987): Elements of the Desktop Interface

## Chapter structure

Chapter 2 introduces the standard elements: the "look" (screen elements) and the "feel" (interaction conventions),
then gives guidance on colour and sound. Sections: Screen elements (The desktop, Windows, Window manipulation, Dialog
boxes, alert boxes, and controls, Menus, The menu bar, Menu items); Human-computer interaction (Pointing, Mouse
actions, Pointers, Selecting, Keyboard actions); Color (What is color?, Standard uses of color, Color coding, General
principles of color design, Design in black and white, Limit color use, Contrast and discrimination, Colors on grays,
Colored text, Beware of blue, Small objects, Specific recommendations: Backgrounds, Outlines, Highlighting and
selection, Menus, Windows, Dialog and alert boxes, Pointers); Sound (When to use sound, Getting attention, Alerts,
Modes, General guidelines: Restraint, Redundancy, Unobtrusiveness, Significant differences, User control); Summary.
Figures are labelled screenshots: 2-1 the Finder desktop, 2-2 standard document window, 2-3 dialog box (ImageWriter
print dialog), 2-4 alert box, 2-5 menu bar, 2-6 menu, 2-7 the Apple menu, 2-8 File and Edit menus. Table 2-1 lists
pointers. Rules are prose with bulleted lists; the colour section ends with a "Don't do this" example. The OCR of
the figures is garbled; their captions are readable.

## Rules

### Elements of the Desktop Interface

Two classes of standard element: screen elements (the "look") and conventions for interaction (the "feel").

#### Screen elements

- The look gives a basic visual context used consistently across applications. Three fundamental screen elements:
  the desktop, windows and menus.

#### The desktop

- The desktop establishes the metaphor and gives a stable, personalised background; it is the launching pad for all
  activities.
- It is a gray background with a default pattern the user can change with the Control Panel. The user controls where
  objects sit and the size of some of them.
- Icons stand for disks, folders, applications and documents; the user selects an icon instead of typing a name.
- A disk icon opens to a window that shows its contents; several can be open at once.
- The Finder organises, copies, moves, renames and deletes files and launches applications (by opening an application
  icon or a document or stationery created with it).
- The trash can starts in the lower-right corner and can be moved. Deleting is dragging an icon to the trash: a
  deliberate action that random keystrokes can't trigger, and reversible up to a point.
- Users can return to the desktop directly from any application.

#### Windows

- A window is a frame for viewing something. Windows are highly standardised (Figure 2-2: close box, title bar, zoom
  box, size box, scroll bars, scroll box, scroll arrows).
- Several windows can be viewed at once and can overlap, so users can set information aside yet reach it.
- Moving, overlapping or resizing a window changes only the view, never the content.

#### Window manipulation

- Standard conventions for opening, closing, moving, sizing, scrolling and zooming windows hold in every application.
- Feedback is immediate: a moved window keeps up with the pointer; opening and closing show an illusion of the window
  opening or closing; the scroll box shows the position of the view within the whole document.

#### Dialog boxes, alert boxes, and controls

- Dialog boxes elicit responses, typically several at once (print dialog: copies, pages, cover page, paper source).
- A dialog box appears whenever the user chooses a menu item followed by an ellipsis (...).
- Standard dialogs suspend the system until the user provides the information or cancels.
- All requests in dialogs are phrased in plain language, friendly and nonthreatening.
- The user dismisses a dialog by clicking a button in it, not the way windows are closed. Modal dialogs can't be
  moved or resized.
- Alert boxes tell the user, in plain and polite language, when an unusual situation occurs: warn of danger,
  recommend corrective actions, or give information that may change plans. The user is always in charge.
- There are different levels of alerts, according to severity.
- Alerts are dismissed by a button and can't be moved or resized. Figure 2-4: "Are you sure you want to erase all
  changes to your document?"
- Standard controls (buttons, check boxes, radio buttons, text entry fields) have standard looks and functions.

#### Menus

- Menus carry the noun-verb principle: select an object, then choose the operation from a menu.
- Menus show the full range of available activities: recognition, not recall, and an overview of what is possible.
- Pull-down menus keep details out of sight until needed; the rest of the time they are rolled up into the menu bar
  at the top of the screen.
- Three parts: the menu bar with each menu's title, the pull-down menus, and the menu items.

#### The menu bar

- The menu bar is always visible at the top of the screen, a stabilising element even when the user switches
  applications.
- The Apple menu, File menu and Edit menu are standard menus and appear as the first three in almost every
  application. Don't give your own menus the same names as standard menus.
- Application-specific menus go to the right of the standard ones.
- Figure 2-5 shows titles of enabled and of disabled (dimmed) menus.

#### Menu items

- Within an application, menu items don't usually vary (except "integrated" applications with modules).
- Unavailable items stay in the menu, dimmed.
- Browse by holding the mouse button and moving across the menu bar, which pulls down one menu at a time.
- Choosing is deliberate: drag down to the item and release the button.
- Items are grouped by type, separated by dividing lines. Figure 2-6 (read from the page image): menu bar Apple, File,
  Edit, Search, Format, Font, Style; the Edit menu is open with eight items, two of them dividing lines: Undo
  (Command-Z, dimmed), a line, Cut (Command-X, dimmed), Copy (Command-C, dimmed), Paste (Command-V, highlighted under
  the arrow pointer), Clear (dimmed), a line, Show Clipboard.
- The Apple menu (desk accessory menu) is always leftmost and lists installed desk accessories (Figure 2-7: About
  MacPaint..., Alarm Clock, Calculator, Control Panel, Key Caps, Note Pad, Puzzle, Scrapbook).
- The File menu is second and acts on whole documents: opening, closing, saving, printing. Its Quit item lets the
  user quit at any time, with no step back to a "Main Menu".
- Figure 2-8, File and Edit menus (printed p27; read from the page image, not the OCR). Groups are separated by
  dotted dividing lines.

| Menu | Group | Item | Keyboard equivalent |
|---|---|---|---|
| File | 1 | New | Command-N |
| File | 1 | Open... | Command-O |
| File | 2 | Close | none |
| File | 2 | Save | Command-S |
| File | 2 | Save As... | none |
| File | 2 | Revert to Saved | none |
| File | 3 | Page Setup... | none |
| File | 3 | Print... | none |
| File | 4 | Quit | Command-Q |
| Edit | 1 | Undo | Command-Z |
| Edit | 2 | Cut | Command-X |
| Edit | 2 | Copy | Command-C |
| Edit | 2 | Paste | Command-V |
| Edit | 2 | Clear | none |
| Edit | 2 | Select All | none |
| Edit | 3 | Show Clipboard | none |
- The Edit menu makes it explicit that anything the user can do can be undone, and lets the user move information
  within and between documents, even of different applications.
- Every application should include an Edit menu with Undo, Cut, Copy, Paste and Clear, in that order, even if it
  doesn't use them, for desk accessories.

#### Human-computer interaction

- Direct manipulation of graphic objects is central: point to objects, select with a click, move them, choose
  actions for the selection.
- Pointing indicates what is relevant; until something is selected, pointing is just browsing.
- The keyboard is essential for text entry and gives alternatives for some tasks, but is not part of the
  direct-manipulation interface.

#### Pointing

- The standard pointing device is the one-button mouse; track balls, joysticks and styluses can do the same.

#### Mouse actions

- Moving the mouse only moves the pointer; screen changes happen only when the button is used.
- Three actions: click (press and quickly release, mouse stationary), press (hold the button, mouse stationary), drag
  (press, move, release).

#### Pointers

- Pointer shapes change with context and give feedback. The changing pointer is one of the few truly modal aspects;
  the user must easily tell the modes apart.
- Arrow: general purpose (icons, menus, items). I-beam: moves the insertion point (the blinking vertical bar) by a
  click, directly, with no intermediate states. Wristwatch: input is disabled while the computer does something that
  takes a few moments.

Table 2-1 Pointers (printed p29; read from the page image, not the OCR)

| Pointer picture | Name | Used for |
|---|---|---|
| Solid black arrow pointing up and to the left | Arrow | Scroll bar and other controls, size box, title bar, menu bar, desktop |
| Thin vertical bar with short serifs top and bottom | I-beam | Selecting and inserting text |
| Thin plus of two crossing lines | Crosshairs | Drawing, shrinking, or stretching graphic objects |
| Thick outlined plus (a white cross with a black outline) | Plus sign | Selecting fields in an array |
| Small round watch face with hands and a strap stub top and bottom | Wristwatch | Showing that a lengthy operation is in progress |
| Circle divided into black and white quarters | Spinning beachball | Showing that the system is still alive during a lengthy operation |

#### Selecting

- Select an object before operating on it, by clicking it or dragging through a range or text. Selection before
  action is the noun-verb paradigm.
- There is always a visual cue that something is selected (text and icons in inverse video). Feedback must be
  immediate so the user knows the click or drag had an effect.
- Selecting commits the user to nothing; there is no penalty for a wrong selection; selecting a document doesn't
  change it.
- In most cases any other selection undoes a selection. When that is not possible, warn with an alert or provide
  cancel or undo commands.

#### Keyboard actions

- The keyboard is required for text (naming objects, document content), but commands, files, questions and
  acknowledgements must all be possible without it.
- Character keys and modifier keys (Shift, Option, Caps Lock, Control, Apple or Command). Modifiers also change how a
  click is read. Not all keyboards have all keys.
- The Command key gives keyboard equivalents for menu operations (Apple-Q for Quit). Access them consistently. Each
  modifier has a general meaning in all applications; certain modifier-and-character combinations are reserved.

#### Color

- Colour is added to add meaning, not to make things "look good". Used carelessly it overwhelms or looks gamelike.
- Colour is ultimately the user's domain: the user should be able to change or remove any colouring the application
  imposes. Unless it is a colour application (paint, draw), use colour only for the data, not the interface.

#### What is color?

- Hue (red, blue...), saturation (purity: pink is low-saturation red, navy high-saturation blue), brightness (how much
  white; yellow the lightest hue, violet the darkest). Bright colours attract the eye.

#### Standard uses of color

- Discriminate between areas; show functional relationships; show relationships among things; identify crucial
  features.

#### Color coding

- Meanings are cultural. Most universal: red for stop, error or failure (and disk access in progress); yellow for
  warning, caution or delay; green for go, ready or power on.
- Reds, oranges, yellows read hot; blues, greens cool. Disciplines add meanings (finance: red loss, black gain;
  maps: green woods, blue water, yellow desert).
- In a specialised application use the field's meanings; in a general application let users change colours and turn
  off any default colour coding.
- More than one colour coding scheme at once is very confusing.
- Orange and red attract attention best but connote warning or danger. Don't colour "dangerous" menu items red: the
  eye is drawn to them and they get chosen by mistake.
- The eye discriminates about 128 pure hues; the mind can follow only four to seven colour assignments on a screen at
  once.

#### General principles of color design

- Begin the design in black and white; limit colour, especially in the standard interface.

#### Design in black and white

- Colour is supplementary. Colour must never be the only thing that distinguishes two objects; add shape, location,
  pattern or sound.
- Reasons: many monochrome monitors; colour printing varies between media; colour blindness (about 8% of men and
  0.5% of women in Europe and America; most commonly red and green can't be told from gray; another form confuses
  yellow, blue and gray); dim lighting washes colours out, so differences must be larger and colours fewer.

#### Limit color use

- In the standard interface (menus, window frames) use colour minimally or not at all, to keep attention on content.
- Graphics applications give the full palette. Information applications limit colour: a small initial set of distinct
  colours, four to seven at most, that the user can change or add to.

#### Contrast and discrimination

- Maintain readability and graphic clarity when adding colour contrasts.

#### Colors on grays

- Colours look best on neutral gray; they stand out more when the surroundings (frame, menus) are black and white or
  gray.

#### Colored text

- Coloured text is harder to read than black on white.

#### Beware of blue

- Light blue is the most illegible colour; avoid it for text, thin lines and small shapes. Avoid adjacent colours that
  differ only in blue. Blue suits unobtrusive things such as grid lines.

#### Small objects

- Small areas of colour are hard to identify; a coloured object must be large enough to see without effort, and colour
  changes on small objects must be obvious.

#### Specific recommendations

- Colour is never the only distinguishing cue.

#### Backgrounds

- Interface elements (menus, window frames) keep a white background; colour replaces only pixels that are black in
  the black-and-white interface.

#### Outlines

- Outlines of menus, windows, alerts and dialogs stay black; edges formed by colour differences alone are hard to
  focus on.

#### Highlighting and selection

- Highlight by reversing: an item red on white highlights to white on red. Text highlight bar defaults to black; the
  user may change it when text has several colours.

#### Menus

- The only colour in menus should be in menus that choose colours (and possibly to lead a learner through a tutorial).

#### Windows

- Colour only in the content region, not scroll bars or title bar (exception: a window title may take its Finder
  icon's colour).

#### Dialog and alert boxes

- Don't colour controls or text in dialogs except for colour pickers; lay them out clearly enough not to need colour.
- Alerts must be as clear as possible. Don't make OK green and Cancel red (or the reverse) in an Erase Disk alert.
  "Don't do this."

#### Pointers

- The pointer is always visible and usually black; when drawing or typing in colour it takes the colour in use. A
  pointer has at most one colour (except multicoloured paintbrushes).

#### Sound

- Covers sound as part of a standard interface, not sound as data.

#### When to use sound

- To make the user aware of the state of the computer or application, or to alert when something happens
  unexpectedly, in the background or behind the user's back (mail arrived, a process finished).

#### Getting attention

- When a long process finishes or needs attention and the user may have looked away, sound tells them; there should
  also be an indication on screen.

#### Alerts

- Common alerts can use sounds other than the system beep for their first stage or two before an alert box (paste
  with an empty Clipboard; backspace past the top of a field).

#### Modes

- Each mode can have its own sound on entry or exit.

#### General guidelines

- Restraint: overused sound adds no meaning and annoys.
- Redundancy: sound is never the only indication; there is always a visible one (sound off, out of range, hard of
  hearing).
- Unobtrusiveness: subtle sounds work; loud harsh ones offend. Use a sound yourself and test it on users for a week
  or two, not twenty minutes; if you turn it off after a day, others will too. Avoid tunes or jingles; more than two
  or three notes becomes annoying.
- Significant differences: different sounds must be significantly different.
- User control: users set volume or turn sound off in the Control Panel; never override this. Store sounds as
  resources so users can change and add them.

#### Summary

- A few basic objects (desktop, windows, menus) and a few basic actions (pointing, selecting, keyboard input) keep the
  interface approachable for new and experienced users.

## What still holds

- A few standard elements, used the same way everywhere, keep users on their task.
- Window operations change the view, never the content.
- An ellipsis on a command means it opens a dialog for more input.
- Dialogs and alerts are dismissed by a button and speak plainly; alerts have severity levels.
- Menus show every action; unavailable items are dimmed; standard menu names and order (File, Edit with Undo, Cut,
  Copy, Paste, Clear) and standard shortcuts.
- Selection gives immediate visible feedback, commits to nothing, and is undone by another selection.
- Everything except text entry is possible without the keyboard, and everything is possible with it (current HIG).
- Colour adds meaning, never alone; four to seven colour assignments at most; one colour scheme at a time; keep
  interface chrome neutral and colour in content; no red-green pairing on alert buttons.
- Sound is never the only signal.
- Not taken: gray desktop patterns, inverse-video highlight, black 1-bit outlines, the Finder, trash and desk
  accessories, the busy wristwatch and beachball pointers, and interface sounds.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1987-elements-01 | Define standard elements for look and feel and use them consistently across applications. | adopt | | principles |
| 1987-elements-02 | Few fundamental screen elements (desktop, windows, menus) as a stable frame. | adapt | The app shell's regions (top bar, nav bar, main area, side pane) play this part. | app-shell |
| 1987-elements-03 | Gray desktop with a user-changeable pattern. | leave | superseded by the current HIG: reference/apple-foundations/materials.md; period visual style. | surface |
| 1987-elements-04 | Finder icons, disk windows, trash can, launching applications. | leave | outside the desktop-only scope; the Finder's own internals. | app-shell |
| 1987-elements-05 | Make deletion a deliberate action that random keystrokes can't trigger, and reversible up to a point. | adopt | | interaction, popover-dialog |
| 1987-elements-06 | Users can return to a familiar home from anywhere. | adapt | The nav bar always reaches the start page. | app-shell |
| 1987-elements-07 | Windows are highly standardised frames for viewing content. | adapt | Regions and panels share one surface treatment. | surface, app-shell |
| 1987-elements-08 | Several views can be open at once so users can set information aside and still reach it. | adapt | The side pane holds a second view beside the main area. | app-shell |
| 1987-elements-09 | Moving, overlapping or resizing a view changes only the view, never the content. | adopt | | layout |
| 1987-elements-10 | Standard conventions for opening, closing, moving, sizing, scrolling and zooming hold in every application. | adopt | | app-shell |
| 1987-elements-11 | Window manipulation feedback is immediate and keeps up with the pointer. | adopt | | interaction |
| 1987-elements-12 | Show an illusion of a window opening or closing. | adapt | Short open and close transitions from the motion tokens. | motion |
| 1987-elements-13 | The scroll position shows where the view sits within the whole document. | adopt | | layout |
| 1987-elements-14 | Dialogs ask for several responses at once. | adopt | | popover-dialog, form |
| 1987-elements-15 | A command followed by an ellipsis opens a dialog that asks for more information. | adopt | | menu, button, writing |
| 1987-elements-16 | A dialog suspends the system until the user supplies the information or cancels. | adapt | Modal only when the task needs it; otherwise a popover or side pane. See reference/apple-foundations/modality.md. | popover-dialog |
| 1987-elements-17 | Phrase dialog requests in plain, friendly, nonthreatening language. | adopt | | writing |
| 1987-elements-18 | Dismiss dialogs and alerts with a button. | adopt | Escape also closes and focus returns. | popover-dialog, button |
| 1987-elements-19 | Modal dialogs and alerts can't be moved or resized. | adopt | | popover-dialog |
| 1987-elements-20 | Alerts warn of danger, recommend a corrective action or give plan-changing information in plain, polite language; the user stays in charge. | adopt | | popover-dialog, writing |
| 1987-elements-21 | Alerts have levels according to severity. | adapt | Severity is an icon, a word and a colour. | status-label, messages |
| 1987-elements-22 | Standard controls (buttons, check boxes, radio buttons, text fields) have standard looks and functions. | adopt | | button, text-field |
| 1987-elements-23 | Menus carry noun-verb: select, then choose the operation. | adopt | | menu |
| 1987-elements-24 | Menus show the full range of available activities for overview and recognition. | adopt | | menu |
| 1987-elements-25 | Keep details out of sight until needed (pull-down menus). | adopt | | menu |
| 1987-elements-26 | A menu bar always visible at the top of the screen. | adapt | The top bar stays fixed; the system's apps have no global menu bar of their own. | top-bar, app-shell |
| 1987-elements-27 | Standard menus come first in a fixed order; application menus go to their right. | adapt | On macOS follow the current menu bar order. See reference/patterns/top-bar.md. | menu |
| 1987-elements-28 | Don't give your own menus the names of standard menus. | adopt | | menu, writing |
| 1987-elements-29 | Menu items within an application don't vary. | adopt | | menu |
| 1987-elements-30 | Unavailable menu items stay in the menu, dimmed. | adopt | | menu, interaction |
| 1987-elements-31 | Browse menus by holding the button and sweeping across the bar; choose by releasing on an item. | adapt | Click opens a menu; hover moves between open menus; click or Enter chooses. | menu |
| 1987-elements-32 | Group menu items by type with dividing lines. | adopt | | menu, divider |
| 1987-elements-33 | The Apple menu of desk accessories is leftmost. | leave | outside the desktop-only scope; OS menu. | menu |
| 1987-elements-34 | The File menu acts on whole documents; Quit is always available with no return to a main menu. | adopt | | menu |
| 1987-elements-35 | File menu order and groups: New, Open... \| Close, Save, Save As..., Revert to Saved \| Page Setup..., Print... \| Quit. | adopt | Divider between each group. | menu |
| 1987-elements-36 | Standard shortcuts: Command-N New, Command-O Open, Command-S Save, Command-Q Quit, Command-Z Undo, Command-X Cut, Command-C Copy, Command-V Paste; Close, Save As, Revert, Page Setup, Print, Clear, Select All and Show Clipboard have none. | adapt | Same letters with Ctrl on Linux and Windows; current HIG adds Command-W Close, Command-P Print, Command-A Select All. See reference/components/menu.md. | menu |
| 1987-elements-37 | Anything the user can do can be undone. | adopt | See reference/apple-foundations/undo-and-redo.md. | principles |
| 1987-elements-38 | Edit menu Undo, Cut, Copy, Paste, Clear in that order, then Select All. | adapt | Current order: Undo, Redo, Cut, Copy, Paste, Delete, Select All. See reference/components/menu.md. | menu |
| 1987-elements-39 | Include the Edit commands even if the application doesn't use them, for desk accessories. | leave | outside the desktop-only scope; desk accessories. | menu |
| 1987-elements-40 | Direct manipulation: point, click to select, drag to move, choose actions for the selection. | adopt | | interaction |
| 1987-elements-41 | Pointing alone only browses; nothing changes until a button is used. | adopt | Hover may show a state, never change data. | interaction |
| 1987-elements-42 | One-button mouse as the standard device; other devices do the same. | leave | outside the desktop-only scope; hardware. | interaction |
| 1987-elements-43 | Three mouse actions: click, press, drag. | adopt | | interaction |
| 1987-elements-44 | Pointer shape changes with context; the modes must be easy to tell apart. | adopt | CSS cursors: default, text, crosshair, grab, not-allowed. | interaction |
| 1987-elements-45 | I-beam places the insertion point directly by a click. | adopt | | text-field |
| 1987-elements-46 | Wristwatch or spinning beachball pointer during a lengthy operation. | leave | superseded by the current HIG: reference/apple-foundations/loading.md; show progress in the content. | progress |
| 1987-elements-47 | Pointer table: arrow for scroll bar and other controls, size box, title bar, menu bar, desktop; I-beam for selecting and inserting text; crosshairs for drawing, shrinking or stretching graphics; thick plus sign for selecting fields in an array. | adopt | CSS cursors default, text, crosshair, cell. | interaction, data-table |
| 1987-elements-48 | Select an object before acting on it, by click or drag. | adopt | | interaction |
| 1987-elements-49 | There is always a visual cue that something is selected, shown immediately. | adopt | Selected state uses the accent. | interaction, colour |
| 1987-elements-50 | Text and icons appear in inverse video when selected. | leave | superseded by the current HIG: reference/apple-foundations/color.md; selection uses the accent tint. | colour |
| 1987-elements-51 | Selecting commits to nothing and never changes the object. | adopt | | interaction |
| 1987-elements-52 | Another selection undoes a selection; where it can't, warn or offer cancel or undo. | adopt | | interaction |
| 1987-elements-53 | Commands, files, questions and acknowledgements are all possible without the keyboard. | adopt | | interaction |
| 1987-elements-54 | The keyboard is not part of the direct-manipulation interface. | adapt | Everything is also reachable by keyboard. See reference/apple-foundations/accessibility.md. | accessibility |
| 1987-elements-55 | Each modifier key has one general meaning in all applications; some combinations are reserved. | adopt | | menu, accessibility |
| 1987-elements-56 | Use colour to add meaning, not to make things look good. | adopt | | colour |
| 1987-elements-57 | The user can change or remove any application colouring. | adapt | Colours come from tokens with a high-contrast variant; no per-user palette. | colour |
| 1987-elements-58 | Use colour for the data, not the interface, outside colour applications. | adapt | Chrome stays neutral; the accent's five uses are the only colour in chrome. | colour |
| 1987-elements-59 | Hue, saturation, brightness; bright colours attract the eye. | adopt | | colour |
| 1987-elements-60 | Use colour to separate areas, show related things and mark crucial features. | adopt | | colour |
| 1987-elements-61 | Red stop or error, yellow warning, green go or ready. | adopt | Always with an icon and a word. | status-label, colour |
| 1987-elements-62 | Use a field's own colour meanings in a specialised app; let users change or turn off default colour coding. | adopt | | colour, chart |
| 1987-elements-63 | Never run more than one colour coding scheme at once. | adopt | Status colours mean status only. | colour |
| 1987-elements-64 | Don't colour dangerous menu items red; it draws the eye and invites mistakes. | adopt | | menu, colour |
| 1987-elements-65 | Use at most four to seven colour assignments on a screen at once. | adopt | | colour, chart |
| 1987-elements-66 | Design in black and white first; colour is supplementary. | adopt | Check every screen in grayscale. | colour |
| 1987-elements-67 | Colour is never the only thing that distinguishes two objects; add shape, location, pattern or text. | adopt | | colour, accessibility |
| 1987-elements-68 | Allow for colour blindness (about 8% of men, 0.5% of women; red-green most common). | adopt | Check through a red-green simulation. | colour, accessibility |
| 1987-elements-69 | Allow for dim lighting: larger differences, fewer colours. | adopt | | colour |
| 1987-elements-70 | Monochrome monitors and colour printing as reasons. | leave | outside the desktop-only scope; period hardware. | colour |
| 1987-elements-71 | Use colour minimally or not at all in menus and window frames; keep attention on content. | adopt | | colour, surface |
| 1987-elements-72 | Information apps give a small set of four to seven distinct colours that users can change or add to. | adapt | A fixed chart order of distinct tokens. | chart, colour |
| 1987-elements-73 | Keep readability and clarity when adding colour. | adopt | | colour |
| 1987-elements-74 | Colours look best on neutral gray and stand out more in neutral surroundings. | adopt | | colour, surface |
| 1987-elements-75 | Coloured text is harder to read than black on white. | adopt | Body text is near-black on white; the accent only on links. | colour, typography |
| 1987-elements-76 | Avoid light blue for text, thin lines and small shapes; avoid neighbours that differ only in blue; blue suits unobtrusive grid lines. | adapt | No light blue for text or thin lines; grid lines use the neutral divider token. | colour, chart |
| 1987-elements-77 | Coloured objects must be large enough to see; colour changes on small objects must be obvious. | adopt | | colour |
| 1987-elements-78 | Interface elements keep a white background; colour replaces only black pixels. | adapt | Light theme with white surfaces; neutral greys for depth. | surface |
| 1987-elements-79 | Outlines of menus, windows and dialogs stay black. | leave | superseded by the current HIG: reference/apple-foundations/materials.md; 1 px neutral borders and elevation. | shape, elevation |
| 1987-elements-80 | Highlight by reversing colours (red on white becomes white on red). | leave | superseded by the current HIG: reference/apple-foundations/color.md; selection uses the accent tint. | interaction |
| 1987-elements-81 | Colour in menus only for choosing colours. | adopt | | menu |
| 1987-elements-82 | Colour only in a window's content region, not scroll bars or title bar. | adopt | | colour, app-shell |
| 1987-elements-83 | Don't colour controls or text in dialogs; lay them out clearly enough not to need it. | adopt | Except the primary button's accent. | popover-dialog |
| 1987-elements-84 | Don't make OK green and Cancel red in an alert. | adopt | A destructive action uses the danger button with its label. | button, popover-dialog |
| 1987-elements-85 | The pointer is always visible; it takes the drawing colour only while drawing; one colour at most. | leave | outside the desktop-only scope; the OS draws the pointer. | interaction |
| 1987-elements-86 | Use sound to signal state or something happening in the background. | leave | outside the desktop-only scope; the system's apps play no interface sounds. | messages |
| 1987-elements-87 | When a long process finishes or needs attention, tell the user, with an indication on screen as well. | adapt | An on-screen message when it finishes; a system notification if the window is in the background. See reference/apple-foundations/managing-notifications.md. | messages, progress |
| 1987-elements-88 | Different sounds for common alerts before an alert box; a sound per mode. | leave | outside the desktop-only scope; no interface sounds. | messages |
| 1987-elements-89 | Sound is never the only indication; always a visible one too. | adopt | | accessibility |
| 1987-elements-90 | Sound restraint, subtlety, a week of testing, no jingles, clearly different sounds, user volume control, sounds as resources. | leave | outside the desktop-only scope; no interface sounds. | messages |
| 1987-elements-91 | A few basic objects and actions keep the interface approachable. | adopt | | principles |
| 1987-elements-92 | Edit menu groups: Undo \| Cut, Copy, Paste, Clear, Select All \| Show Clipboard. | adopt | Divider after Undo and before Show Clipboard. | menu, divider |
| 1987-elements-93 | Show unavailable items dimmed with their shortcuts still shown (Figure 2-6). | adopt | | menu, interaction |
