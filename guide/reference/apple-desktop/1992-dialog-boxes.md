---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Macintosh Human Interface Guidelines (1992): Dialog Boxes"
document: "Macintosh Human Interface Guidelines (1992)"
source: https://aresluna.org/ui-style-guides/Apple%20historic/Macintosh%20Human%20Interface%20Guidelines%20%281992%29.pdf
pdf_pages: "199-226"
printed_pages: "175-202"
chapters: [Dialog Boxes]
read: in full
guide_pages: [popover-dialog, menu, button, writing, messages, text-styles, typography, app-shell, colour, principles, tool-page, layout, form, accessibility, panel, interaction, status-label, checkbox-radio, progress, surface, elevation, text-field, icons, inline-message, spacing, select, data-table]
---

# Macintosh Human Interface Guidelines (1992): Dialog Boxes

## Chapter structure

Chapter 6 covers the four kinds of dialog box (modeless, movable modal, modal, and alert boxes as a kind of modal),
when to use each, how each looks and behaves, the basic layout of dialog boxes, keyboard navigation, dialog box
messages, the standard file dialog boxes and the save changes alert box. Its sections in order: introduction,
Modeless Dialog Boxes (appearance; behaviors: menu bar access, accepting changes, completing commands), Movable Modal
Dialog Boxes (appearance; behaviors: menu bar access), Modal Dialog Boxes (appearance; behaviors: menu bar access,
stacking), Alert Boxes (appearance; note, caution and stop alert boxes), Basic Dialog Box Layout, Keyboard Navigation
in Dialog Boxes, Dialog Box Messages, Standard File Dialog Boxes, Save Changes Alert Box.

Figures 6-1 to 6-25 are screenshots of real dialog boxes (Find, Info windows, Finder copy progress, Page Setup, the
three alert types, the Chooser, the Open dialog, the save changes alert) and one spacing diagram (Figure 6-21; its
measurements, read from the page image, are in the Basic Dialog Box Layout table). Wrong-way examples are captioned "Incorrect absence of a close box in
a modeless dialog box" and "Close box used incorrectly in a movable modal dialog box". Rules are in prose with one
bulleted list of the four dialog types.

## Rules

### Dialog Boxes

#### Introduction (printed 176-177)

- Dialog boxes give a standard frame in which the computer presents alternatives; their purpose is to get responses,
  often several at once (the Print dialog: copies, pages, title page).
- A menu item followed by an ellipsis (...) opens a dialog box. A dialog box does not always mean its item needs an
  ellipsis.
- Phrase every request for information in plain language and in a nonthreatening manner.
- Alert boxes tell the user about errors and warn of hazardous situations or actions; they are a kind of dialog box and
  follow the same guidelines.
- Each dialog box has text saying which command or condition caused it and what it is for; sometimes this is a title.
- Dialog text is in the system font size, normally 12-point. Smaller text sometimes cannot be localized.
- Controls are in Chapter 7; text entry fields follow Chapter 10.
- Four types: modeless (input and document changes, open until closed), movable modal (input while allowing switching
  to another application, and seeing the document a modal box would hide), modal (forces necessary information before
  the operation goes on), alert (a modal box for error conditions, blocking other activity until the user responds).
- Users can change dialog colours in the Color control panel; custom dialogs use the default window colour table.
  Implementation is in "Dialog Manager", *Inside Macintosh: Macintosh Toolbox Essentials*.

#### Modeless Dialog Boxes (printed 178-179)

- A modeless dialog box looks like a window without size box, zoom box or scroll bars. It can be moved, deactivated,
  reactivated and closed like a document window.
- It gives the most flexibility: people do any task in any order; it doesn't lock out other actions.
- It lets people repeat an action while it stays open (find and replace).
- Use a modeless dialog box instead of a movable modal one whenever possible.
- Because it is movable, people put it out of the way and can keep several open to compare (Finder Info windows).
- On display, preset controls to logical values; whenever possible fill text fields with appropriate text so people
  verify rather than type from scratch; show a selection or insertion point in one text field, usually the first.

#### Modeless Dialog Box Appearance (printed 179-181)

- It has a title bar with a title that is the name of the menu item that opens it, without the item's ellipsis.
- It behaves like a document window: close box or Close; if you support menu keyboard equivalents, Command-W closes it.
- A modeless dialog box always has a close box; don't use buttons to make it disappear. People expect it to stay until
  they close it with the close box. A closing button confuses it with modal dialogs; without a close box it looks like
  a movable modal box (Figure 6-5).
- When another window is activated, that window comes in front of the dialog box.

#### Modeless Dialog Box Behaviors: Menu Bar Access (printed 181)

- The system leaves the Help, Keyboard and Application menus enabled; the application manages the rest.
- Disable only menus whose commands are invalid in context. With editable text items, enable Cut, Copy, Paste and Clear
  and other suitable Edit commands. A find-and-replace box keeps Edit and File (to open another file to search)
  enabled; disable menus whose commands cannot be used there.
- After removing a modeless dialog box, always restore menus to their previous states.

#### Accepting Changes in a Modeless Dialog Box (printed 182-184)

- All changes should appear to take effect immediately whenever possible.
- There are three stages: input entered, input accepted or checked, input takes effect. Make all three as clear as
  possible.
- Update checkboxes and radio buttons immediately and show the result as they are clicked.
- People expect an action (a button, closing the window) to make input take effect. The close box means "I'm done with
  this task"; Revert means "Go back to the previous state"; an action button such as Apply means "Do this task now".
- People expect pending changes entered and applied with an action button to take effect when they switch to another
  application.
- Decide when to check input. Checking on Tab between fields isn't clear to the user, who clicked no button. Queuing
  input until a button, close or switch risks finding an error only at the end and forcing a modal error and a restart.
  Checking during entry costs time but warns at once.
- Decide when input takes effect. A pending intermediate state can be a security problem (file server permissions
  half set); weigh that danger against the inconvenience of waiting.
- Checking on entry, on leaving a field, or on an action button can each work if feedback tells people what to expect
  and how to handle errors.
- Decide whether the operation starts on its own or by a button or the close box. An operation that returns control
  within a couple of seconds may run on its own. The user starts any long operation; warn that it will take a while,
  with an estimate when possible.
- Example: the Info window's Locked checkbox takes effect at once; the memory size field shows input at once and is
  verified when the window closes (0 restores the previous value).
- Evaluate each modeless dialog box and do usability testing to check the choices.

#### Completing Commands (printed 184)

- A modeless dialog box can complete a menu command with extra parameters or information, such as the text to find
  (Figure 6-6).
- Modeless dialog boxes should be dynamic, updating the document while open. If a feature's dialog box is not
  dynamic, consider a modal dialog box.

#### Movable Modal Dialog Boxes (printed 185-186)

- A movable modal dialog box is a modal dialog box with a title bar so it can be moved. It suspends other actions in
  the application but the user can switch applications.
- A click in another window of the same application plays the system alert sound; a click in another application or
  the desktop brings that to the front.
- It typically has no close box; the user closes it with a button. Button naming is in Chapter 7, "Button Names".
- Use it when people may need to see the document a modal box would hide (style changes to a selection).
- Also use it when the application needs information but not before the user acts in another application, and to show
  the status of a long operation that can run in the background.

#### Movable Modal Dialog Box Appearance (printed 186-187)

- It adds a title bar with racing stripes to the modal frame; no close box or zoom box. This says it is modal but
  movable.
- Don't use a close box in a movable modal dialog box: the only way to close it is a button. A close box confuses it
  with a modeless one, and people can't tell whether it means "accept the changes" or "close without using the input"
  (Figure 6-9).

#### Movable Modal Dialog Box Behaviors (printed 187-188)

- It responds like a modal dialog box in most ways and must be modal within the application: no switching to another
  of the application's windows.
- Let the application run in the background while it is shown (the Finder's copy progress, Figure 6-10).
- Menu bar access: the system enables the Application, Help and Keyboard menus. Leave the Apple menu enabled so people
  can open other applications. With editable text, enable Cut, Copy and Paste and other suitable commands. Always
  restore menus afterwards.

#### Modal Dialog Boxes (printed 188-190)

- A modal dialog box puts the user in a mode of working only inside it, suspending other actions, until they decide.
  People cancel it, respond to a message, or set parameters for the active document.
- It cannot be moved and is dismissed only by its buttons. A click elsewhere beeps and does nothing else.
- An alert box is a special case: use it to get attention for an immediate need, warn of an impending situation, or
  force a necessary decision (the unsaved changes alert).
- Modal dialog boxes give unambiguous state changes: the action buttons confirm and say when changes take effect,
  avoiding the intermediate states of modeless boxes.
- Use one when input must come in a certain order, when the application needs information before it can continue.
  Being easy to implement is no reason to use them freely: rarely restrict the user by forcing a mode.
- Use one when the application must preserve a selection to act on it: a task-specific, limited interaction affecting
  only the current task.
- Good for short, simple tasks completed and dismissed with one button click.
- Use one for actions done infrequently (Page Setup, set once per document).
- Useful for temporal status: a document made by another version, or conversion progress (Figure 6-13).

#### Modal Dialog Box Appearance (printed 190)

- Framed by a double-outline border with no drag region: outer line 1 pixel, inner line 2 pixels. It cannot be moved or
  resized.

#### Modal Dialog Box Behaviors: Menu Bar Access (printed 191-192)

- Most menus are inaccessible; Help and Edit are usually active, and some commands may be enabled.
- Without editable text the system handles menu access. With editable text, the application disables the Apple menu
  (or its first item) to take control, disables all its menus except Edit, and disables unsuitable Edit commands.
  Edit lets people copy and paste between fields rather than retype.
- On dismissal the menus return to their previous states (the application restores them if it took control).
  Toolbox detail is in *Inside Macintosh: Macintosh Toolbox Essentials*.

#### Stacking Modal Dialog Boxes (printed 192-193)

- Ideally show only one modal dialog box at a time; never more than two.
- Example: saving under an existing name shows a Replace alert over the save dialog. Replace closes both and completes
  the action; Cancel closes the alert and leaves the save dialog to choose another name.
- If a second one can't be avoided, obscure as little of the first as possible and dim the first (border, buttons,
  unhighlighted text selection, which is stored and restored), so attention is on the one to click (Figure 6-16).
- Avoid closing a modal dialog box and opening another in response to a user action: "tunneling modal dialog box"
  syndrome. With no previous box for context people can't predict what comes next or go back. Don't trap people in a
  maze of dialog boxes.

#### Alert Boxes (printed 193-194)

- Alert boxes tell people of situations from interesting to dangerous. Each type has its icon.
- An alert box contains only an icon, text and buttons; no other controls.
- Alert boxes are modal to the application and don't allow switching applications. The only way to close one is to
  click a button. Use them by the same guidelines as modal dialog boxes.

#### Alert Box Appearance (printed 194)

- The standard modal frame plus an icon for the severity of the message (Figure 6-17). Writing messages is in Chapter
  11, "Dialog Box Messages".

#### Note Alert Boxes (printed 194-195)

- First level; the talking face icon. Nonthreatening information. Usually one button, OK; the user can only
  acknowledge.
- Use it for useful information with no threat such as data loss.

#### Caution Alert Boxes (printed 195)

- Second level; the triangle with an exclamation point. Warns in advance of a potentially dangerous action, a safety
  net.
- Always two buttons: OK or Continue, and Cancel. OK or Continue is the default unless the user must do something else
  to prevent losing data.
- Use it whenever the user is about to complete an action that causes irretrievable data loss or another dangerous
  situation.

#### Stop Alert Boxes (printed 196)

- Third and most severe level; the hexagon with an open hand, like a stop sign in some locales. Replace the icon when
  localizing where it is offensive.
- Says an action cannot be completed. Typically one button, OK; the user can only acknowledge.
- Use it when the user tries an action that is impossible in the current context.

#### Basic Dialog Box Layout (printed 196-197)

- Place buttons consistently within your application and across your applications; alert boxes follow the same layout.
- Put the action button in the lower-right corner with Cancel to its left.
- The default button is the action people most likely want, not necessarily the lower-right one; this keeps the action
  and Cancel buttons in fixed places instead of moving with the default (default buttons: Chapter 7, "Button
  Behavior").
- Use a consistent amount of white space between the border and the elements, for a balanced look.
- Figure 6-21 gives recommended spacing of buttons, text and the alert icon (visual measures on screen, not ResEdit values). The values below were read from the page image (PDF 221): A = 13 white pixels, B = 23 white pixels.

| Distance in Figure 6-21 | Value |
|---|---|
| Top border to top of the alert icon | A, 13 px |
| Left border to left edge of the alert icon | B, 23 px |
| Right edge of the alert icon to left edge of the message text | B, 23 px |
| Right edge of the message text (and of the rightmost button) to the right border | A, 13 px |
| Bottom of the message text to top of the buttons | A, 13 px |
| Bottom of the buttons to the bottom border | A, 13 px |
| Gap between Cancel and the action button | A, 13 px |
| Button order | Cancel, then the default action button (bold outline) at the lower right |

- The Western eye moves from upper left to lower right: put the first impression (the alert icon) at the upper left and
  the buttons at the lower right.
- Localized text grows or shrinks and alignment can change; right-to-left scripts such as Arabic and Hebrew align items
  on the right. Make dialog items the same size so they align when the script reads right to left.

#### Keyboard Navigation in Dialog Boxes (printed 198-199)

- People move between elements that take keyboard input (text boxes, scrolling lists) by clicking, Tab forward and
  Shift-Tab backward.
- In a scrolling list, the arrow keys move one item in the arrow's direction; typing the first character or characters
  of a name selects it (type selection), in all lists in System 7.
- With more than one element that accepts keyboard input, show which one has it. A text box shows a blinking insertion
  point or a selected range.
- An active scrolling list has a rectangular border two black pixels thick, separated from the list by one pixel of
  white (Figure 6-22).
- All typing goes to the active window, so there is only one active area and one indicator at a time. A dialog box with
  one list and nothing else that takes keys needs no outline (the Open dialog's file list).

#### Dialog Box Messages (printed 199)

- Write messages that make sense to the user, in simple, nontechnical language; don't give system-oriented
  information the user can't act on. When possible, say how to correct the problem (Figure 6-23 replaces "The
  application is busy or missing").
- Use the name of the document or application: "Save changes to the TeachText document "Annual Report" before
  quitting?", not "Save changes before quitting?". It helps people working with several documents decide about each.

#### Standard File Dialog Boxes (printed 200)

- The standard file (directory) dialog boxes let people work with files on storage media: browse folders, open and
  save, see the desktop as the top level (Desktop button). Save As has a New Folder button.
- If you don't use the system's open and save dialogs, at least replicate their organization and appearance. Details
  are in *Inside Macintosh: Files*.

#### Save Changes Alert Box (printed 201-202)

- The standard alert when the user closes a document, or quits, with unsaved changes. Its standard look and button
  placement let people quickly spot a dangerous situation.
- Use the caution alert box, with the caution icon in the upper-left corner, always in the same place, so people read
  the message before clicking the default button or pressing Return.
- The buttons are Save, Don't Save and Cancel: verbs for the action. "Don't Save" gives more context than "No".
- Always keep safe buttons apart from buttons that could cause data loss. Save is at the lower right with Cancel to its
  left; Don't Save is left-aligned with the message text.
- Save is the default button, linked to Return or Enter, so people are less likely to hit Don't Save and lose data.
- Include the application name and the document name in the message; at shutdown several such alerts may appear and
  each must say which document it is about.

## What still holds

- Prefer modeless work: changes take effect at once, can be repeated, and nothing is locked out. Use a mode rarely.
- A modal dialog is for short, simple, ordered tasks that need an answer before going on; its buttons make the state
  change unambiguous.
- Modeless surfaces close by their close control, not by an action button; a modal one closes by its buttons.
- Preset sensible values and put the caret in the first field.
- Make clear when input is checked and when it takes effect; let people start long operations and warn how long.
- Never more than two modal surfaces at once, the second only over the first; no chains of dialogs replacing each
  other.
- Buttons in fixed places: action at the trailing end with Cancel before it; the default is the likely action, not a
  position.
- Keep destructive choices apart from safe ones and never the default.
- Button labels are verbs for their result ("Don't Save", not "No").
- Messages in plain, nontechnical words, saying how to fix it and naming the document.
- Tab and Shift-Tab order, arrow keys and type selection in lists, one visible focus at a time.
- Text in dialogs at body size; layouts that survive longer translations and right-to-left mirroring.
- Not taken: the period frames (double outlines, racing stripes), movable modal dialogs, the note/caution/stop icon
  art, menu bar enabling rules, the system beep, and OK-only informational alerts.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1992-dialog-boxes-01 | A dialog presents alternatives and gathers several responses at once | adopt | Form dialog variant | popover-dialog |
| 1992-dialog-boxes-02 | A menu item that opens a dialog ends in an ellipsis; a dialog doesn't always need one | adopt | Ellipsis only when more input is needed (button-25) | menu, button |
| 1992-dialog-boxes-03 | Phrase requests in plain, nonthreatening language | adopt | | writing |
| 1992-dialog-boxes-04 | Alerts report errors and warn of hazards and follow dialog guidelines | adapt | Alert dialog only for destructive, irreversible actions; other errors are messages (popover-dialog-46, popover-dialog-47) | popover-dialog, messages |
| 1992-dialog-boxes-05 | Each dialog says which command or condition caused it and what it is for | adopt | Every dialog has a title naming its task (popover-dialog-30) | popover-dialog |
| 1992-dialog-boxes-06 | Dialog text at the system font size, 12-point; smaller text may not localize | adapt | Body text style; nothing smaller than caption | text-styles, typography |
| 1992-dialog-boxes-07 | Four types: modeless, movable modal, modal, alert | adapt | Side pane and popover for modeless, dialog for modal, alert dialog for alerts; no movable modal | popover-dialog, app-shell |
| 1992-dialog-boxes-08 | Custom dialogs use the default colour table so user colours apply | leave | outside the desktop-only scope; Color control panel | colour |
| 1992-dialog-boxes-09 | Modeless dialog looks like a window without size, zoom or scroll controls, moved and closed like one | adapt | Modeless supporting content is the side pane, a region of the shell (popover-dialog-23) | app-shell |
| 1992-dialog-boxes-10 | Modeless boxes keep user control: any task in any order, nothing locked out | adopt | | principles |
| 1992-dialog-boxes-11 | Modeless boxes let people repeat an action while open (find and replace) | adopt | Find stays open in the side pane or a bar while results update | app-shell, tool-page |
| 1992-dialog-boxes-12 | Use modeless instead of movable modal whenever possible | adopt | Prefer the side pane to a dialog (app-shell-40) | app-shell |
| 1992-dialog-boxes-13 | Several modeless boxes can stay open to compare | adapt | One side pane at a time; comparison uses a Split of the main area | app-shell, layout |
| 1992-dialog-boxes-14 | Preset controls to logical values; prefill fields so people verify | adopt | | form |
| 1992-dialog-boxes-15 | Show a selection or insertion point in the first text field on open | adopt | Initial focus on the first field (popover-dialog-62) | accessibility, form |
| 1992-dialog-boxes-16 | Title of a modeless box is its menu item's name without the ellipsis | adopt | Side pane and dialog titles repeat the command name without "..." | writing, panel |
| 1992-dialog-boxes-17 | Command-W closes a modeless box like a window | adapt | Escape or the close button closes the side pane (app-shell-19) | app-shell |
| 1992-dialog-boxes-18 | A modeless box always has a close box; no buttons to make it disappear | adapt | The side pane always has a close button; its actions never close it (popover-dialog-79) | panel, app-shell |
| 1992-dialog-boxes-19 | Activating another window brings it in front of a modeless box | leave | outside the desktop-only scope; OS window stacking | app-shell |
| 1992-dialog-boxes-20 | Menu bar access under modeless boxes: disable only invalid menus, enable Edit commands for text, restore after | adapt | Commands stay available while the side pane is open; Cut, Copy and Paste always work in fields | menu |
| 1992-dialog-boxes-21 | Changes appear to take effect immediately whenever possible | adopt | Side pane and popover controls apply at once | interaction |
| 1992-dialog-boxes-22 | Make the three stages (entered, checked, in effect) clear | adopt | Saved state shown after a change takes effect | status-label, form |
| 1992-dialog-boxes-23 | Update checkboxes and radio buttons immediately and show the result | adopt | | checkbox-radio |
| 1992-dialog-boxes-24 | Close means "done", Revert "go back", Apply "do this now" | adapt | Close button means done; Apply only on a filter popover (popover-dialog-05); Revert is "Undo" | popover-dialog, button |
| 1992-dialog-boxes-25 | Pending applied changes take effect when people switch applications | adopt | Nothing pending is lost when the page is hidden | app-shell |
| 1992-dialog-boxes-26 | Choose when to check input; checking during entry warns at once | adapt | Fields are checked when focus leaves them and on submit; errors inline (form owns timing) | form |
| 1992-dialog-boxes-27 | Weigh the risk of a pending half-set state (security) against the cost of waiting | adopt | Permission changes apply as one submit, never half at a time | form |
| 1992-dialog-boxes-28 | Any timing works if feedback says what to expect and how to handle errors | adopt | | form, writing |
| 1992-dialog-boxes-29 | Operations of a couple of seconds may start on their own; long ones are started by the user with a time warning | adopt | Long work starts from a button and shows progress with an estimate | progress, button |
| 1992-dialog-boxes-30 | Usability-test the choice for each modeless box | adopt | | principles |
| 1992-dialog-boxes-31 | A modeless box completes a command with parameters (text to find) | adopt | | tool-page |
| 1992-dialog-boxes-32 | Modeless boxes are dynamic; a non-dynamic feature may be a modal dialog | adopt | Static settings that need a confirm go in a dialog | popover-dialog |
| 1992-dialog-boxes-33 | Movable modal dialog: a modal box with a title bar, movable, application switching allowed | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; dialogs are centred and fixed (popover-dialog-27) | popover-dialog |
| 1992-dialog-boxes-34 | A click in another window of the app under a movable modal plays the alert sound | adapt | A click on the scrim does nothing; no sound | popover-dialog |
| 1992-dialog-boxes-35 | A movable modal closes only by its buttons, no close box | adapt | A form dialog has a close button and Cancel; an alert dialog has none (popover-dialog-76) | popover-dialog |
| 1992-dialog-boxes-36 | Use movable modal when people need to see the document the dialog would hide | adapt | Settings people preview on the content go in the side pane or a popover, not a dialog | app-shell, popover-dialog |
| 1992-dialog-boxes-37 | Use movable modal for status of a long background operation | adapt | Long operations show progress in place or in a toast, not a dialog (multitasking-05) | progress, messages |
| 1992-dialog-boxes-38 | Movable modal frame: title bar with racing stripes, no close or zoom box | leave | superseded by the current HIG: reference/apple-foundations/materials.md; period frame | popover-dialog |
| 1992-dialog-boxes-39 | A close box on a dialog is ambiguous: accept or discard? | adopt | A dialog's close button always means Cancel | popover-dialog |
| 1992-dialog-boxes-40 | A movable modal is modal within the application | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; no movable modal (popover-dialog-95) | popover-dialog |
| 1992-dialog-boxes-41 | Let the application keep working in the background while it is shown | adopt | Background work continues behind a dialog | app-shell |
| 1992-dialog-boxes-42 | Menu bar access under movable modal: Apple, Application, Help menus enabled; Edit for text; restore after | leave | outside the desktop-only scope; Mac menu bar management | menu |
| 1992-dialog-boxes-43 | A modal dialog suspends everything until people decide | adopt | Dialog dims and blocks the page (modality-01) | popover-dialog |
| 1992-dialog-boxes-44 | A modal dialog can't be moved and is dismissed only by its buttons | adapt | Fixed and centred; closes by its buttons, its close button or Escape (popover-dialog-45) | popover-dialog |
| 1992-dialog-boxes-45 | A click outside a modal dialog beeps and does nothing | adapt | A click on the scrim does nothing; no sound | popover-dialog |
| 1992-dialog-boxes-46 | Use an alert to get attention for an immediate need, warn of what's coming, or force a decision | adapt | Only for uncommon destructive, irreversible actions (popover-dialog-46) | popover-dialog |
| 1992-dialog-boxes-47 | Modal buttons make state changes unambiguous; no intermediate states | adopt | | popover-dialog |
| 1992-dialog-boxes-48 | Use a modal dialog when information is needed before going on, in order | adopt | | popover-dialog |
| 1992-dialog-boxes-49 | Rarely force a mode; ease of implementation is no reason | adopt | Present modally only with a clear benefit (popover-dialog-17) | popover-dialog |
| 1992-dialog-boxes-50 | Use a modal dialog to preserve a selection to act on, for a limited task | adopt | | popover-dialog |
| 1992-dialog-boxes-51 | Modal dialogs suit short, simple tasks done with one click | adopt | modality-04 | popover-dialog |
| 1992-dialog-boxes-52 | Modal dialogs suit infrequent settings (Page Setup) | adopt | | popover-dialog |
| 1992-dialog-boxes-53 | A modal dialog for temporal status (version notice, conversion progress) | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; informational dialogs are messages (popover-dialog-47) | messages, progress |
| 1992-dialog-boxes-54 | Modal frame: double outline, 1 px outer and 2 px inner, no drag region | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; dialog container from surface, cut corners and elevation (popover-dialog-70) | surface, elevation |
| 1992-dialog-boxes-55 | A modal dialog cannot be moved or resized | adopt | popover-dialog-25 | popover-dialog |
| 1992-dialog-boxes-56 | Under a modal dialog with text fields, Edit commands stay available to copy and paste between fields | adapt | Clipboard shortcuts work in every field of a dialog | text-field, accessibility |
| 1992-dialog-boxes-57 | Menu enabling and restoring under modal dialogs (Apple menu, Menu Manager) | leave | outside the desktop-only scope; Mac menu bar management | menu |
| 1992-dialog-boxes-58 | Only one modal dialog at a time; never more than two | adopt | An alert dialog may sit over a dialog; never more (popover-dialog-20) | popover-dialog |
| 1992-dialog-boxes-59 | Replace alert over the save dialog: Replace closes both, Cancel returns to the save dialog | adopt | The discard or replace alert returns to its dialog on Cancel | popover-dialog |
| 1992-dialog-boxes-60 | A second modal obscures little of the first and dims the first | adapt | The second sits centred over the first, which stays under the scrim; the text selection is restored on return | popover-dialog, elevation |
| 1992-dialog-boxes-61 | No tunneling: never close a dialog and open another in response | adopt | No popout opens another (popover-dialog-07) | popover-dialog |
| 1992-dialog-boxes-62 | Each alert type has its icon | adapt | A warning status icon beside the title only for unexpected data loss (popover-dialog-50) | status-label, popover-dialog |
| 1992-dialog-boxes-63 | An alert holds only an icon, text and buttons | adapt | Plus a field or "Don't ask again" checkbox only when it resolves the situation (popover-dialog-36, popover-dialog-51) | popover-dialog |
| 1992-dialog-boxes-64 | Alerts are modal and close only by a button | adapt | Buttons or Escape, which cancels (popover-dialog-45) | popover-dialog |
| 1992-dialog-boxes-65 | Alert icon shows the severity | adapt | Severity shown by icon, word and colour together | status-label |
| 1992-dialog-boxes-66 | Note alert: talking face icon, nonthreatening information, one OK button | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; information is a message, and there is no OK (popover-dialog-38, popover-dialog-47) | messages |
| 1992-dialog-boxes-67 | Caution alert: triangle with exclamation point, warns before a dangerous action | adapt | Warning icon from status-label, beside the title, only for unexpected loss | status-label, popover-dialog |
| 1992-dialog-boxes-68 | Caution alert always has OK or Continue and Cancel | adapt | Cancel plus a button named for the result ("Delete session"), never OK (popover-dialog-37) | popover-dialog, writing |
| 1992-dialog-boxes-69 | OK or Continue is the default in a caution alert | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; an alert dialog has no Enter default and focus starts on Cancel (popover-dialog-42) | popover-dialog |
| 1992-dialog-boxes-70 | Use a caution alert before irretrievable data loss | adopt | popover-dialog-46 | popover-dialog |
| 1992-dialog-boxes-71 | Stop alert: hexagon with open hand; replace the icon where offensive | leave | superseded by the current HIG: reference/apple-foundations/icons.md; icons come from the system set | icons |
| 1992-dialog-boxes-72 | Stop alert says an action can't be completed; one OK button | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; a failure is an inline message saying what to do (popover-dialog-56) | messages, inline-message |
| 1992-dialog-boxes-73 | Use a stop alert when an action is impossible in context | adapt | Disable or explain the impossible action before it is tried; an error that happens says what to do | interaction, writing |
| 1992-dialog-boxes-74 | Place buttons consistently within and across applications | adopt | | popover-dialog, button |
| 1992-dialog-boxes-75 | Action button at the lower right, Cancel to its left | adopt | popover-dialog-40; primary last (button) | button, popover-dialog |
| 1992-dialog-boxes-76 | The default is the likely action, not a position; buttons don't move with the default | adopt | | button |
| 1992-dialog-boxes-77 | Consistent white space between the border and elements (13 px in Figure 6-21) | adapt | One padding token on all four sides: --s5 (24 px) (popover-dialog-70) | spacing |
| 1992-dialog-boxes-78 | Figure 6-21 spacing: 13 px from the top, right and bottom borders and between buttons and text, 13 px between buttons, 23 px from the left border to the icon and from the icon to the text | adapt | Padding --s5 (24 px) on every side, 16 px (--s4) title to body, 24 px body to actions, 8 px (--s2) between buttons (popover-dialog-70); a status icon sits inline before the title with the 8 px icon-to-text gap from icons, not in a 23 px column | spacing, popover-dialog, icons |
| 1992-dialog-boxes-79 | First impression at the upper left, buttons at the lower right | adopt | Title and icon at the top left; buttons at the bottom right; nothing centred (popover-dialog-72) | popover-dialog |
| 1992-dialog-boxes-80 | Layouts survive longer localized text | adopt | Buttons hug labels and never truncate (button-12) | button, layout |
| 1992-dialog-boxes-81 | Right-to-left scripts align dialog items on the right; same-size items mirror cleanly | adopt | Dialog buttons mirror (popover-dialog-81) | layout |
| 1992-dialog-boxes-82 | Tab forward and Shift-Tab back through elements that take input | adopt | Tab cycles inside the dialog (popover-dialog-61) | accessibility |
| 1992-dialog-boxes-83 | Arrow keys move one item in a list | adopt | | select, menu, data-table |
| 1992-dialog-boxes-84 | Type selection: typing the start of a name selects it in a list | adopt | Lists, menus and selects jump to the typed prefix | select, menu |
| 1992-dialog-boxes-85 | Show which element takes keyboard input; caret or selected range in text boxes | adopt | Visible focus ring (button-40) | accessibility |
| 1992-dialog-boxes-86 | Active list border two black pixels with one white pixel gap | adapt | The 2 px accent focus ring with a 2 px offset | accessibility, colour |
| 1992-dialog-boxes-87 | Only one active area and one focus indicator at a time | adopt | | accessibility |
| 1992-dialog-boxes-88 | A lone list with nothing else taking keys needs no outline | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; focus is always visible on keyboard focus | accessibility |
| 1992-dialog-boxes-89 | Messages in simple, nontechnical language; no system information people can't act on | adopt | | writing |
| 1992-dialog-boxes-90 | Say how to correct the problem when possible | adopt | Errors say what happened and what to do | writing |
| 1992-dialog-boxes-91 | Name the document or application in the message | adopt | "Delete session "fleet-7"?" names the item | writing |
| 1992-dialog-boxes-92 | Standard file dialogs for open and save; browse folders, desktop at the top, New Folder in Save As | adapt | Use the native file picker (file-management-07) | tool-page |
| 1992-dialog-boxes-93 | A custom open or save dialog replicates the standard one's organization | adopt | file-management-08 and file-management-09 | popover-dialog, form |
| 1992-dialog-boxes-94 | A standard save changes alert on close or quit with unsaved changes | adapt | Autosave removes it (file-management-03); a dialog with unsaved input asks to discard (popover-dialog-54) | popover-dialog |
| 1992-dialog-boxes-95 | Save changes alert uses the caution icon at the upper left | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; no caution icon for a save (popover-dialog-50) | popover-dialog |
| 1992-dialog-boxes-96 | Buttons Save, Don't Save, Cancel: verbs, not Yes and No | adapt | "Keep editing" and "Discard changes" for the discard alert (popover-dialog-55); never Yes or No | writing, popover-dialog |
| 1992-dialog-boxes-97 | Keep safe buttons apart from buttons that lose data | adopt | The danger button is never next to the button people press most | button, popover-dialog |
| 1992-dialog-boxes-98 | Save at the lower right, Cancel to its left, Don't Save left-aligned with the text | adapt | One trailing row: Cancel, then the actions; the danger action styled danger (popover-dialog-40, popover-dialog-49) | popover-dialog |
| 1992-dialog-boxes-99 | Save is the default, on Return or Enter | adapt | No Enter default in an alert dialog; focus starts on the safe button (popover-dialog-42) | popover-dialog, accessibility |
| 1992-dialog-boxes-100 | Include the application and document names in the save changes message | adapt | Name the item; the app name only when several apps could be meant (messages-39) | writing |
