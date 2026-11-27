---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Human Interface Guidelines: The Apple Desktop Interface (1987): Windows and dialogs"
document: "Human Interface Guidelines: The Apple Desktop Interface (1987)"
source: https://aresluna.org/ui-style-guides/Apple%20historic/Apple%20Human%20Interface%20Guidelines%20-%20The%20Apple%20Desktop%20Interface%20%281987%29.pdf
pdf_pages: "53-78"
printed_pages: "39-64"
chapters: [Specifications]
read: in full
guide_pages: [principles, app-shell, icons, layout, popover-dialog, button, accessibility, interaction, data-table, surface, reading-page, text-field, motion, divider, panel, progress, chart, writing, checkbox-radio, spacing, menu, form, messages, status-label]
---

# Human Interface Guidelines: The Apple Desktop Interface (1987): Windows and dialogs

## Chapter structure

This note covers the first part of Chapter 3, Specifications (printed pages 39-64): Introduction, The desktop,
Windows (document windows, opening and closing, multiple windows, the active window, moving, changing size, window
zooming), Scroll bars (scroll arrows, by windowful, dragging the scroll box, proportional scroll boxes, automatic
scrolling), Splitting a window, Panels, Controls, dialog boxes and alerts (buttons, check boxes and radio buttons,
dials, dialog boxes, alerts, beeps, alert boxes) and Desk accessories. Figures 3-1 to 3-17 are labelled diagrams of
the Finder desktop, icon kinds, a standard document window with its parts named, multiple windows, the zoom states,
a vertical scroll bar, split windows, buttons, check boxes and radio buttons, dials, a modal and a modeless dialog,
an alert box, the three alert icons and desk accessories. Rules are stated in running prose, with "should",
"must" and "never"; there are no Don't captions or checklists in this part.

## Rules

### Specifications

#### Introduction

- The active application controls all communication between user and computer; to have the look and feel of the
  Apple Desktop Interface it must include the standard interface elements.
- Each document has a principal application (usually the one that created it); others that can process it are
  secondary applications. Opening a document, from a menu or by double-clicking its icon, launches the application
  that created it.

#### The desktop

- The desktop is the primary unifying metaphor; it gives apparent stability, staying constant while its content
  changes.
- An item is easier to remember when it is shown by an icon with text than by an icon alone or text alone. "Wherever
  an explanation or label is needed, consider using an icon." Icons can ease translation, except where they mean
  different things in different cultures.
- The two subsystems of the desktop are windows (flexible display of information) and menus, including palettes
  (operations immediately available).

#### Windows

- A window is a view into the document; if the document is larger, a view of a portion of it.
- Generally it is unwise to allow multiple windows for the same document ("Which window do I close to close the
  document?"). If multiple views are wanted, split the window.
- Dialog and alert boxes are technically windows too. The window frame of a standard document window is the title
  bar, size box, close box, zoom box and scroll bars; the application decides the content.

#### Document windows

- Windows are usually, but not necessarily, rectangles (Figure 3-3 names close box, title bar, zoom box, scroll bar,
  scroll box, scroll arrow, size box).

#### Opening and closing windows

- The application controls at least the initial size and placement of its windows.
- Clicking the close box makes the window go away. If an application does not support closing a window with a close
  box, it should not include a close box.
- The application decides what closing means: usually the information is saved and still there when reopened;
  otherwise the window is empty each time.
- When closing a document, the user must be able to choose whether to save changes made since the last save.

#### Multiple windows

- Each window is in its own plane; windows overlap and keep their front-to-back order even when they don't overlap.
- Multiple windows can be separate documents, related parts of a whole, or different views of the same information.
- The cost is clutter; a Windows menu lets the user choose a window hidden under others.

#### The active window

- The user works in one window at a time, the active window; only it can be manipulated directly (Close closes only
  the active window).
- Clicking anywhere inside a window makes it active: its title bar is striped, its scroll bars, close box, zoom box
  and size box appear, and it moves to the front plane.
- Clicking in an inactive window activates it and makes no other change; a second click is needed to make a
  selection.
- A reactivated window must be reinstated exactly as it was: scroll position and selection.
- On deactivation the changes reverse; content stays visible but any selection is deselected (shown unhighlighted).

#### Moving a window

- The user moves a window by dragging its title bar; a dotted outline follows the pointer and the window is redrawn
  at release.
- Moving an inactive window makes it active, unless the Apple key is held, which moves it in the same plane.
- The application should ensure a window can never be moved completely off the screen.

#### Changing the size of a window

- Dragging the size box (lower-right corner) drags an outline; the upper-left corner stays fixed.
- A window that can be moved but not resized makes users move it on and off screen; resizing keeps the scroll bars
  usable.
- Resizing changes only how much of the view shows, not its position or scale; exception: a command such as Reduce
  to Fit, after which resizing rescales the view.
- The application sets minimum and maximum size, which should depend on the display's physical size; an attempt to
  shrink below the minimum is ignored.

#### Window zooming

- One click in the zoom box (right end of the title bar) toggles between the standard state and the user-selected
  state.
- The application supplies the standard state (generally the full screen or close to it, the size best suited to
  working on the document) and the initial user-selected state. The user cannot change the standard state; the
  application may change it in context (for example to fit a page width set in Page Setup).
- The user must drag or resize a window at least 7 pixels to change the user-selected state.
- Windows open into the user-selected state if possible; if it would not fit the current screen, the application
  changes size and location so the whole window is visible.
- Application programs must check ROM for the feature and bypass it if absent (Toolbox detail).

#### Scroll bars

- Only the active window can be scrolled. Vertical scroll bar on the right; horizontal along the bottom. The scroll
  box shows the relative location of the visible part, and may show the relative amount visible.
- If the document is no larger than the window, the scroll bars are inactive (no scroll box); in an inactive window
  they are not shown.

#### Scrolling with the scroll arrows

- Each click moves one unit suited to the application: one line in a word processor, one row or column in a
  spreadsheet. Units should be the same size for smooth scrolling. Pressing an arrow scrolls continuously.

#### Scrolling by windowful

- A click in the gray area moves one windowful toward the click; pressing repeats until release or until the scroll
  box reaches the pointer.
- A windowful is the window's height or width minus one unit of overlap, so a little of the previous view stays as a
  reference point.

#### Scrolling by dragging the scroll box

- The scroll box position has nothing to do with the pointer or the insertion point.
- If the pointer moves a certain distance outside the scroll bar during a drag, the scroll box snaps back and no
  scrolling occurs on release; moving back in resumes the drag.
- A fixed-size document may show a light gray background beyond its edge. Some applications show the page number
  inside the scroll box.

#### Proportional scroll boxes

- The scroll box fills the whole bar when all of the document is visible and shrinks proportionally as content
  grows, never below a minimum size.

#### Automatic scrolling

- The application scrolls when: typing reaches the window edge (one line, or one field); the pointer is dragged past
  the edge with the button down (same rate as pressing the scroll arrow); an operation acts on a selection not in
  view (scroll to show it first); an operation makes a new selection or moves the insertion point, such as Find or
  Paste.
- Primary rule: avoid unnecessary automatic scrolling; users prefer to keep control of position.
- If part of the new selection is showing, don't scroll (unless the hidden part matters more).
- If scrolling in one orientation reveals the selection, don't scroll in both.
- Position a selection smaller than the window with context on each side, near the middle rather than against a
  corner; even a selection too large for the window may be better shown with some context.

#### Splitting a window

- Split bars sit at the top of the vertical scroll bar and left of the horizontal one; dragging and releasing splits
  the window and divides the scroll bar.
- Panes scroll together in the orientation of the split and independently in the other.
- With one split allowed, the split bar moves; with several, more are peeled off the original. Dragging a split bar
  back to the end removes the split.
- There is still one selection or insertion point; a change shows in every pane showing that part. Automatic
  scrolling scrolls the pane last clicked; if the selection shows in any pane, no scroll.

#### Panels

- Panels are permanent areas of a window with different functions (for example a graphic and a text view of the same
  data); they can have scroll bars and be split. They are more compact than separate windows but open, move and
  close as a unit.

#### Controls, dialog boxes, and alerts

- Dialog boxes gather the extra information a command needs; alerts notify of unusual situations.
- Most dialog and alert boxes should be centered in the upper third of the screen, on any screen size. Exception: a
  box linked to something on screen, such as one whose default button appears where the menu item was.

#### Controls

- Controls are graphic objects that, manipulated with the mouse, cause instant action with visible or audible
  results, or change settings for future actions. Custom controls (thermometer, gauge) are allowed.

#### Buttons

- Clicking or pressing a button performs the action its label describes. Labels should be unambiguous; a label
  describing the result (Erase, Revert, Don't Save) is often clearer than Yes, No or OK.
- The default button (Return or Enter does the same) is doubly outlined.
- Buttons usually act instantly; a continuous-action button repeats while pressed.

#### Check boxes and radio buttons

- Check boxes are toggles for an option that is either on or off; boxes in a group are independent.
- Radio buttons are mutually exclusive: exactly one in a group is on at any time; clicking one turns off the other.
- If more than one radio group is visible, the groups must be made distinct from one another.
- Both are accompanied by text that says what each does.

#### Dials

- A dial displays a value, magnitude or position, sometimes lets the user drag an indicator to change it, and may
  have a digital display. The scroll bar is the most common dial.

#### Dialog boxes

- Commands that present a dialog box are followed by an ellipsis (...) in the menu.
- Text in the box should say which command opened it and what it is for.
- Set controls and fields to default values where possible. Highlight the first text field so typing replaces it; if
  all fields are blank, put an insertion point in the first field.
- Lay out with the most important information and controls at the top left, working down to less important, ending
  with the default button (the most likely choice) at the lower right.
- Text editing in fields follows "Editing Text". Tab accepts the change and selects the next field; clicking another
  field accepts the change and selects it.
- Modal dialog boxes must be explicitly dismissed before anything else; use them sparingly, mainly when the user must
  complete an operation first. No menu items can be chosen while one is up.
- A modal box usually has OK and Cancel. OK can be given a more descriptive name ("Start printing"). Cancel dismisses
  and cancels the command; "It should always be called Cancel."
- The default button is doubly outlined, usually in the lower-right corner; Return or Enter activates it. With no
  default button, Return and Enter do nothing.
- A modal box with no buttons reports progress and then disappears; it must stay up long enough to be read.
- A modeless dialog box lets the user do other things; it is dismissed by its close box, Close or Quit. Its contents
  should be remembered and restored exactly. Its buttons never dismiss it: OK means "do it and leave the box up";
  Cancel usually stops an ongoing operation. Its text fields are editable with the Edit menu.

#### Alerts

- Alerts respond to problems consistently and in stages according to severity, user expertise and the history of the
  problem. The two kinds are beeps and alert boxes.

#### Beeps

- Beeps are for errors that are both minor and immediately obvious (backspacing past the start of a field).
- So that people who can't hear don't miss it, every beep should be accompanied by a flash of the menu bar.

#### Alert boxes

- The user responds only by clicking buttons or pressing Return or Enter. Alert boxes may contain dials and buttons,
  usually not text fields, radio buttons or check boxes.
- Arrangement: icon at the left, message to its right, buttons below, default button boldly outlined at the lower
  right. The default is the likeliest or safest response.
- To make sure the default is really safe, word the message carefully. Messages must be brief, informative and
  friendly without misleading. A serious situation must be made clear, not hidden in a polite phrase. Phrase it so the
  user can easily answer, from the user's point of view, not the programmer's.
- Three classes, each with its own icon: Note (no drastic effects, usually OK), Caution (an operation that may have
  undesirable results; choice to continue or not), Stop (a serious problem; choose among alternatives).
- Stages: a typical sequence is a beep for the first two consecutive occurrences of a mistake and an alert box after,
  especially for likely accidents (Cut with no selection).
- No alternatives: a single OK button ("I've read the alert"). With alternatives: a Yes or No question with Yes and
  No buttons, or Save and Don't Save; OK and Cancel if not ambiguous.
- Better polite than abrupt, even if longer; make constructive suggestions, not orders; help solve the problem, not
  describe it academically.
- Make messages self-explanatory; the user should never need a manual. Test them to be sure they say exactly what to
  do. Think the error through: can the application avoid it, is it specific enough to fix, what are the solutions,
  can the exact item causing it be shown?

#### Desk accessories

- Small programs opened from the Apple menu while another application runs. Don't build a full application as a desk
  accessory.
- Desk accessories that are windows should behave like windows: movable, closed by a close box.
- A desk accessory may add one menu, which goes when it closes, and must never interfere with the application's
  menus. Install with the standard Font/DA Mover.
- A desk accessory window stays open until the user closes it or quits; "the user is in control": the application
  should not close it because document windows open or close (a help window survives).

## What still holds

- Icon with a text label beats either alone; translation-safe icons.
- One window per document; split or use panels for more views.
- A reactivated window or view comes back exactly as left: scroll position and selection.
- Windows never go fully off screen; reopened windows fit the current screen.
- Avoid needless automatic scrolling; scroll the minimum, in one direction, with context around the target.
- Page-by-page scrolling keeps one unit of overlap.
- Labels name the result ("Don't save", "Revert"); Cancel is always Cancel; one default button on Return.
- Dialogs prefill defaults and focus the first field; Tab moves to the next field.
- Use modal dialogs sparingly; modeless panels remember their state.
- Alerts: brief, specific, user's point of view, say what to do, show the item at fault, never need a manual.
- Feedback in more than one channel (beep plus flash) for people who can't hear.
- Not taken: the striped title bar, gray scroll bar patterns, double-outlined default button, dotted drag outlines,
  zoom ROM checks, beeps as the main error signal, desk accessories and the Font/DA Mover.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1987-windows-and-dialogs-01 | Include the standard interface elements so the app feels like the platform | adapt | The system's components are the standard set; build from them, not custom controls | principles |
| 1987-windows-and-dialogs-02 | Opening a document opens the application that made it | leave | outside the desktop-only scope; OS file association | principles |
| 1987-windows-and-dialogs-03 | The desktop stays constant while its content changes (stable frame) | adapt | The app shell frame stays fixed while the main area changes | app-shell |
| 1987-windows-and-dialogs-04 | An icon with text is easier to remember than either alone; consider an icon wherever a label is needed | adapt | Icons sit beside labels; an icon that acts has a label; no icon-only commands without a tooltip | icons |
| 1987-windows-and-dialogs-05 | Avoid icons whose meaning differs between cultures | adopt | | icons |
| 1987-windows-and-dialogs-06 | Finder icon kinds (disk, folder, stationery, trash) | leave | outside the desktop-only scope; Finder internals | icons |
| 1987-windows-and-dialogs-07 | Do not open several windows on one document; split the view instead | adapt | One view per record; side-by-side views use Split in layout | layout |
| 1987-windows-and-dialogs-08 | Window frame parts: title bar, close, zoom, size box, scroll bars | leave | outside the desktop-only scope; the OS or browser draws window chrome | app-shell |
| 1987-windows-and-dialogs-09 | The application sets the initial size and placement of its windows | leave | outside the desktop-only scope; the window is the browser or OS window, drawn at 1440 | app-shell |
| 1987-windows-and-dialogs-10 | Offer a close control only where closing is supported | adopt | A panel, tab or dialog shows a close button only when it can close | popover-dialog, button |
| 1987-windows-and-dialogs-11 | Closing a document lets the user choose whether to save changes | adapt | Unsaved changes on leave or close prompt a discard alert; autosave where possible (current HIG) | popover-dialog |
| 1987-windows-and-dialogs-12 | Overlapping windows in planes with a Windows menu to find hidden ones | leave | outside the desktop-only scope; window management is the OS's | app-shell |
| 1987-windows-and-dialogs-13 | Only one area is active at a time and only it takes direct input | adapt | One focused region; focus is visible (accessibility owns the ring) | accessibility |
| 1987-windows-and-dialogs-14 | Active window marked by a striped title bar and visible scroll controls | leave | superseded by the current HIG: reference/apple-foundations/materials.md; period chrome | app-shell |
| 1987-windows-and-dialogs-15 | A click that activates an inactive window does nothing else | leave | outside the desktop-only scope; OS window activation | app-shell |
| 1987-windows-and-dialogs-16 | A reactivated view comes back exactly as left: scroll position and selection | adopt | Switching nav items or tabs restores each view's scroll and selection | app-shell |
| 1987-windows-and-dialogs-17 | An inactive window shows its selection deselected | leave | outside the desktop-only scope; OS window state | interaction |
| 1987-windows-and-dialogs-18 | Move a window by dragging its title bar with a dotted outline | leave | outside the desktop-only scope; OS window chrome | app-shell |
| 1987-windows-and-dialogs-19 | A window can never be moved fully off screen | adapt | A movable panel or dialog is kept inside the viewport | popover-dialog |
| 1987-windows-and-dialogs-20 | Resizing keeps the upper-left fixed and changes only how much shows, not the scale | adapt | A resizable pane shows more or less content; text never rescales (narrower windows show less) | layout |
| 1987-windows-and-dialogs-21 | Minimum and maximum sizes; shrinking below the minimum is ignored | adapt | Resizable splits and panes have a minimum width in tokens and stop there | layout, app-shell |
| 1987-windows-and-dialogs-22 | Zoom box toggles standard and user-selected states; 7 px drag threshold | leave | outside the desktop-only scope; OS window zoom | app-shell |
| 1987-windows-and-dialogs-23 | Windows reopen in their last state and are refitted to a smaller screen | adapt | Remember pane widths and collapsed state; clamp to the current window | app-shell |
| 1987-windows-and-dialogs-24 | Only the active window scrolls | leave | outside the desktop-only scope; OS scroll routing | app-shell |
| 1987-windows-and-dialogs-25 | Vertical scroll bar on the right, horizontal along the bottom | adopt | Native scroll bars in each scrolling region | app-shell |
| 1987-windows-and-dialogs-26 | Scroll controls inactive when content fits | adopt | Overflow auto: no scroll bar when content fits | app-shell |
| 1987-windows-and-dialogs-27 | Gray-pattern scroll bar and white scroll box | leave | superseded by the current HIG: reference/apple-foundations/materials.md; native scroll bars | app-shell |
| 1987-windows-and-dialogs-28 | Each arrow click scrolls one unit suited to the content (line, row); units the same size | adapt | Native scroll steps; row heights uniform per density (40 px or 32 px) | layout, data-table |
| 1987-windows-and-dialogs-29 | Page scrolling moves a windowful minus one unit of overlap | adopt | Page Up and Page Down in custom scrollers keep one row of overlap | app-shell |
| 1987-windows-and-dialogs-30 | A scroll-box drag snaps back if the pointer strays too far | leave | outside the desktop-only scope; native scroll bar behaviour | app-shell |
| 1987-windows-and-dialogs-31 | Light gray background beyond a fixed-size document's edge | adapt | A fixed-size canvas sits on the sunken surface | surface |
| 1987-windows-and-dialogs-32 | Show the page number while scrolling a long document | adapt | Optional position readout in a reading page's header; not in the scroll bar | reading-page |
| 1987-windows-and-dialogs-33 | Proportional scroll box with a minimum size | adopt | Native scroll bars are proportional | app-shell |
| 1987-windows-and-dialogs-34 | Typing at the edge scrolls one line or one field | adopt | Fields and editors keep the caret in view | text-field |
| 1987-windows-and-dialogs-35 | Dragging past the edge auto-scrolls at the arrow rate | adopt | Drag-select and drag-reorder auto-scroll the region | data-table |
| 1987-windows-and-dialogs-36 | Before acting on an off-screen selection, scroll it into view | adopt | | interaction |
| 1987-windows-and-dialogs-37 | After Find or Paste, scroll to show the new selection | adopt | Search result rows scroll into view and are selected | interaction |
| 1987-windows-and-dialogs-38 | Avoid unnecessary automatic scrolling; users keep control of position | adopt | Never jump the page on data refresh | motion, interaction |
| 1987-windows-and-dialogs-39 | If part of the selection shows, don't scroll | adopt | scrollIntoView with block nearest | interaction |
| 1987-windows-and-dialogs-40 | If one orientation reveals the selection, don't scroll both | adopt | | interaction |
| 1987-windows-and-dialogs-41 | Place a revealed selection near the middle with context, not at a corner | adopt | | interaction |
| 1987-windows-and-dialogs-42 | Split bars on the scroll bars split a window into panes | adapt | A resizable Split with a 1 px divider handle, not a scroll-bar split bar | layout, divider |
| 1987-windows-and-dialogs-43 | Panes scroll together in the split's orientation, independently in the other | adapt | Split panes scroll independently; a compare view may lock scroll explicitly | layout |
| 1987-windows-and-dialogs-44 | Dragging a split bar to the end removes the split | adapt | Collapsing a pane is a button or drag to its minimum | layout |
| 1987-windows-and-dialogs-45 | One selection across all panes; a change shows in every pane | adopt | | interaction |
| 1987-windows-and-dialogs-46 | Automatic scrolling scrolls the pane last clicked; none if the selection shows anywhere | adopt | | interaction |
| 1987-windows-and-dialogs-47 | Panels: permanent areas with different functions, opened, moved and closed as a unit | adopt | Side pane and section stack; app shell owns region widths | panel, app-shell |
| 1987-windows-and-dialogs-48 | Dialogs gather extra information a command needs; alerts notify of unusual situations | adopt | | popover-dialog |
| 1987-windows-and-dialogs-49 | Center dialogs and alerts in the upper third of the screen | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; dialogs are centred in the window | popover-dialog |
| 1987-windows-and-dialogs-50 | Place a linked dialog so its default button is under the pointer | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; a popover anchors to its trigger instead | popover-dialog |
| 1987-windows-and-dialogs-51 | Controls act instantly with visible results, or change settings for later | adopt | | interaction |
| 1987-windows-and-dialogs-52 | Custom controls (thermometer, gauge) allowed | adapt | Use system components first; a custom display goes in chart or progress | progress, chart |
| 1987-windows-and-dialogs-53 | A button performs the action its label describes; labels unambiguous | adopt | | button, writing |
| 1987-windows-and-dialogs-54 | Label buttons with the result (Erase, Revert, Don't Save) rather than Yes, No or OK | adopt | Verb and object in sentence case ("Discard changes") | writing, button |
| 1987-windows-and-dialogs-55 | The default button (Return) is doubly outlined | adapt | The primary button (accent fill) is the Return default | button |
| 1987-windows-and-dialogs-56 | A continuous-action button repeats while pressed | adopt | Stepper buttons repeat on hold | button |
| 1987-windows-and-dialogs-57 | Check boxes for independent on or off options | adopt | | checkbox-radio |
| 1987-windows-and-dialogs-58 | Radio buttons: exactly one on in a group; clicking one turns the other off | adopt | | checkbox-radio |
| 1987-windows-and-dialogs-59 | Several visible radio groups must be made distinct | adopt | Each group has its own label and group gap | checkbox-radio, spacing |
| 1987-windows-and-dialogs-60 | Check boxes and radios carry text saying what each does | adopt | | checkbox-radio, writing |
| 1987-windows-and-dialogs-61 | A dial shows a value graphically, may be dragged, may add a digital readout | adapt | Progress and meters show the number beside the bar | progress |
| 1987-windows-and-dialogs-62 | A command that opens a dialog ends with an ellipsis | adopt | Menu items and buttons that ask for more input end in "…" | menu, button |
| 1987-windows-and-dialogs-63 | Dialog text says which command opened it and what it is for | adopt | The dialog title repeats the command ("Rename project") | popover-dialog, writing |
| 1987-windows-and-dialogs-64 | Prefill defaults; focus the first field with its text selected, or a caret if blank | adopt | | popover-dialog, form |
| 1987-windows-and-dialogs-65 | Most important at top left, down to the default button at the lower right | adopt | Form fields top to bottom; actions trailing, primary last | form, button |
| 1987-windows-and-dialogs-66 | Tab accepts the field and selects the next; clicking another field accepts the change | adopt | | form, accessibility |
| 1987-windows-and-dialogs-67 | Use modal dialogs sparingly, when the user must finish first | adopt | | popover-dialog |
| 1987-windows-and-dialogs-68 | A modal dialog has OK and Cancel; OK may carry a descriptive name | adapt | The confirming button is named by its action ("Start export"), never OK | popover-dialog, writing |
| 1987-windows-and-dialogs-69 | Cancel should always be called Cancel | adopt | | writing, popover-dialog |
| 1987-windows-and-dialogs-70 | The default button is in the lower-right corner and answers Return or Enter; none means Return does nothing | adapt | Primary last on the trailing edge answers Enter; an alert dialog has no Enter default | button, popover-dialog |
| 1987-windows-and-dialogs-71 | A buttonless modal box reports progress and stays long enough to read | leave | superseded by the current HIG: reference/components/progress.md; progress shows inline, with cancel where possible | progress |
| 1987-windows-and-dialogs-72 | A modeless dialog lets the user keep working; closed by close box, Close or Quit | adapt | Non-blocking panel or side pane with a close button | panel |
| 1987-windows-and-dialogs-73 | A modeless dialog remembers its contents and is restored exactly | adopt | Side panes keep their inputs across opens | panel |
| 1987-windows-and-dialogs-74 | Buttons in a modeless dialog never dismiss it | adopt | A side-pane action applies and leaves the pane open | panel |
| 1987-windows-and-dialogs-75 | Respond to problems in stages by severity, expertise and history | adapt | Inline message, then banner, then alert dialog by severity | messages |
| 1987-windows-and-dialogs-76 | Beep for minor, immediately obvious errors | leave | superseded by the current HIG: reference/apple-foundations/feedback.md; visible feedback, sound optional | messages |
| 1987-windows-and-dialogs-77 | Accompany every beep with a visual flash for people who can't hear | adopt | Never signal by sound alone | accessibility |
| 1987-windows-and-dialogs-78 | Alert boxes take only button or Return/Enter responses; no fields or check boxes | adopt | Alert dialogs hold text and buttons only | popover-dialog |
| 1987-windows-and-dialogs-79 | Alert layout: icon left, message right, buttons below, default lower right | adapt | Status icon inline before the title; buttons trailing, primary last | popover-dialog, button |
| 1987-windows-and-dialogs-80 | The default is the likeliest or safest response | adapt | Never a destructive default; focus starts on the safe button | popover-dialog, button |
| 1987-windows-and-dialogs-81 | Messages brief, informative, friendly without misleading | adopt | | writing |
| 1987-windows-and-dialogs-82 | A serious situation is stated plainly, not hidden in a polite phrase | adopt | | writing |
| 1987-windows-and-dialogs-83 | Word messages from the user's point of view, not the programmer's | adopt | | writing |
| 1987-windows-and-dialogs-84 | Three alert classes: Note, Caution, Stop, each with its own icon | adapt | Info, warning and error status icons with a word and colour | status-label |
| 1987-windows-and-dialogs-85 | Beep the first two times a mistake repeats, then show an alert | leave | superseded by the current HIG: reference/apple-foundations/feedback.md; feedback is visible each time | messages |
| 1987-windows-and-dialogs-86 | No alternatives: a single OK button | adapt | A single acknowledging button named for its result ("Close") | popover-dialog, writing |
| 1987-windows-and-dialogs-87 | Alternatives phrased as a Yes or No question with Yes and No buttons | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; avoid Yes and No, name the action | popover-dialog |
| 1987-windows-and-dialogs-88 | Polite and constructive, not orders; help solve, don't lecture | adopt | | writing |
| 1987-windows-and-dialogs-89 | Self-explanatory messages; never need a manual; test them | adopt | Errors say what happened and what to do | writing |
| 1987-windows-and-dialogs-90 | Avoid the error if possible; make it specific; give solutions; name the item at fault | adopt | | writing, messages |
| 1987-windows-and-dialogs-91 | Desk accessories, Apple menu installation, Font/DA Mover | leave | outside the desktop-only scope; OS utilities | principles |
| 1987-windows-and-dialogs-92 | An auxiliary window behaves like a window: movable, closable | adapt | Side panes and dialogs have a close button and Escape | panel, popover-dialog |
| 1987-windows-and-dialogs-93 | An add-on may add one menu and must never interfere with the app's menus | leave | outside the desktop-only scope; desk accessory menus | menu |
| 1987-windows-and-dialogs-94 | The user is in control: don't close a helper pane because documents open or close | adopt | A help or detail pane stays open across navigation until closed | principles, panel |
