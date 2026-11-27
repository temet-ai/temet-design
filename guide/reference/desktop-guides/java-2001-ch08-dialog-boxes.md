---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Java Look and Feel Design Guidelines, second edition: Dialog Boxes and Alert Boxes"
document: java-2001
chapters:
  - "Dialog Boxes and Alert Boxes"
source: https://aresluna.org/ui-style-guides/Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html
pages: 5
read: in full
---

# Dialog Boxes and Alert Boxes (Java L&F 2001)

## What it covers
Chapter 8 defines dialog boxes (supplemental tasks) and alert boxes (brief interaction), modal and modeless behaviour, dialog design (mnemonics, initial focus, tab order, single-use and multiple-use, command buttons), four common dialogs (find, login, preferences, progress), the colour chooser and the four alert box types. Sections in order: Modal and Modeless Dialog Boxes, Dialog Box Design, Common Dialog Boxes, Color Choosers, Alert Boxes.

The pages read contain no pixel or dialog-unit spacing values. The source points to its Layout and Visual Alignment chapter ("Between-Component Spacing Guidelines", "Command Button Spacing and Padding") for spacing; that chapter is outside this slice and therefore not in this note.

## Principles
- A dialog box handles a task supplemental to the primary window; an alert box gives brief interaction (error, warning, a small amount of information, a message).
- Prefer modeless dialogs; use modal only when the application cannot proceed meanwhile.
- A command that could lose data is never the default button.
- Name buttons by the action they perform (Print, Find, Replace) rather than OK where possible.

## Rules and values
### 8: Dialog Boxes and Alert Boxes
- A dialog box is a secondary window for a task supplemental to the primary window (set preferences, choose a file). It can hold panes and panels, text, graphics, controls (checkboxes, radio buttons, sliders) and one or more command buttons. It uses the native window frame in both non-MDI and MDI applications.
- An alert box is a secondary window for brief interaction: error messages, warnings of potentially harmful actions, a small amount of information, messages. The basic alert box has a symbol identifying the type, a text message and one or more command buttons. The JFC decides the layout. Figure 108: dialog box and alert box.
- In an MDI application use the JFC-supplied dialog and alert boxes: they use native windows and can move outside the backing window.

### Modal and Modeless Dialog Boxes
- A modal dialog box stops users interacting with the application until it is dismissed. Users can still move it and use other applications ("application-modal").
- A modeless dialog box does not stop interaction with its application or any other; users go back and forth.
- Use modeless dialog boxes whenever possible (task order may vary, users may check other windows first).
- Use modal dialog boxes when interaction cannot proceed while the dialog is displayed, for example a progress dialog while loading data when users can do nothing useful.

### Dialog Box Design
- Figure 109 (sample dialog): title in the title bar, interface elements, a row of command buttons; the default button (OK) has a heavy border; underlined letters are mnemonics (Alt plus the character); the Ruler Units noneditable combo box has initial keyboard focus.
- Include mnemonics for all interface elements except the default button and the Cancel button.
- On opening a dialog box give initial keyboard focus to the component users are expected to operate first (especially important for keyboard users).
- Allow for internationalisation: use a layout manager so text can grow or shrink when translated.
- See Layout and Visual Alignment for spacing, Table 23 for dialog keyboard navigation, Text in the Interface for capitalisation.

### Tab Traversal Order
- Tab traversal order is the order components receive focus on successive Tab presses. When Tab is pressed on the last component, return focus to the first.
- Specify a logical order matching the reading order of the locale (English: left to right, top to bottom). The default is the order components were added. setNextFocusableComponent sets the next component; unavailable components are skipped. Figure 110: order in the sample preferences dialog.

### Single-Use and Multiple-Use Dialog Boxes
- Single-use: users perform one operation then dismiss. Every command button except Help performs its operation then closes the window (example: a system settings dialog).
- Multiple-use: users perform several operations before dismissing. Every command button except Close performs its operation and leaves the window open (example: find and replace with Find, Find Next, Replace, Replace All).

### Command Buttons in Dialog Boxes
- Place buttons that apply to the dialog as a whole, including all that dismiss it, in the command button row at the bottom.
- Align the command button row along the lower-right edge of the dialog box. (Alert boxes, including JFC ones, align differently.)
- Place buttons that apply to one or a few components next to them, for example a Browse button at the trailing edge of the text field it fills in.
- See Command Buttons, Command Button Spacing and Padding, Table 17 (button keyboard).

### OK and Cancel Buttons
- Suited to single-use dialogs (options, settings). OK applies and saves settings; Cancel ignores changes. OK is usually the default. Both work in modal and modeless dialogs. Figure 111: preferences dialog with OK, Cancel and Help.
- On OK: save the settings or carry out the commands and close. Prefer a command name that describes the action (Print, Find) instead of OK.
- On Cancel: close the window and restore the settings to their state when the dialog opened.
- Do not add a mnemonic to Cancel.
- Cancel is activated by the Escape key without needing focus. Cancel and Escape are not built into the JFC; implement them.

### Apply and Close Buttons
- Suited to multiple-use dialogs that stay open; often together in modeless dialogs (Figure 112).
- Apply carries out changes without closing. In an action dialog use a specific action name ("Find") instead of "Apply"; more than one action button can appear ("Find" and "Replace").
- Reset restores the values to those of the last Apply, or to those at open if Apply was not used. It does not close the dialog. Place Reset between Apply and Close.
- Include a Close button in a dialog with Apply (or another action button); Close dismisses without applying.
- Do not use Cancel in a dialog that has Apply: Cancel implies changes can be applied temporarily and rescinded. Use Close.
- If users changed values and click Close before Apply, show a Warning alert box asking whether to apply the changes before closing, discard them, or cancel the close.

### Close Buttons
- Close dismisses simple secondary windows such as an Info alert box and dialogs where actions take effect immediately; works in modal and modeless dialogs. Figure 113: properties dialog (rectangle width and height, immediate effect) with Close.
- Close has a mnemonic (usually C) and may also respond to Escape.
- Never use an OK button in a window that has a Close button.
- On Close, dismiss the dialog and make no additional changes.

### Help Buttons
- Any dialog box may include Help. It opens an additional window with more information (for example the cause of an error in the Figure 124 Error alert box).
- On Help open a new window; avoid removing or obscuring information in the window where Help was clicked.
- Place Help at the trailing edge of the button group; in left-to-right languages it is the rightmost button.

### Default Command Buttons
- The default button is activated by Enter (Return). The JFC draws it with a heavier border. Normally make the most likely action the default (the OK in Figure 114). The default does not need focus when Enter is pressed.
- When focus is on a component that accepts Enter (such as a multiline text area), Enter does not activate the default; the insertion point moves to a new line. Users must move focus to a component that does not accept Enter, or press Ctrl-Enter.
- If a dialog has a default button, make it the first button in the group (leftmost in left-to-right languages).
- Do not add a mnemonic for the default button, since Enter is supplied.
- A default button is not required in every dialog or alert box. A command that might lose data is never the default, even if it is the most likely. Figure 115: replace-file alert with Replace and Cancel and no default; Replace has focus but cannot be activated with Enter, only with the spacebar, giving users time to reconsider.

### Common Dialog Boxes
- Find, login, preferences and progress dialogs are common; the JFC does not supply them. The source shows simple versions to adapt.

### Find Dialog Boxes
- A multiple-use window for searching a text string. Usually make it modeless so users can search repeatedly (Figure 116).

### Login Dialog Boxes
- A single-use dialog to identify the user and enter a password; modal or modeless depending on where it is used (Figure 117). See Design for Smooth Interaction.

### Preferences Dialog Boxes
- A single-use dialog to view and modify application characteristics; generally modeless (Figure 118). If very complex, use a tabbed pane to organise options.

### Progress Dialog Boxes
- Feedback for long operations that tells users the system is working. Figure 119: file copy with the JFC progress bar, a stop button and explanatory labels. If users can do other tasks meanwhile, make it modeless.
- Show a progress dialog (or a progress bar elsewhere) if an operation takes longer than 6 seconds.
- A stop button goes after the progress bar (to its right in left-to-right languages). If state remains as before the process, label it Cancel. If the process may alter state as it goes (deleted records not restored), label it Stop. If stopping could lose data, confirm with a Warning alert box.
- Close the progress dialog automatically when the operation completes.
- If delays are common (a web browser), build a progress bar into the primary window rather than showing a dialog each time.
- Tell translators that Stop means the system may be left altered, whereas Cancel means no change occurs.

### Color Choosers
- A colour chooser gives one or more content panes to select colours and a preview to see them in context; shown in a dialog box (Figure 120). OK, Cancel and Help belong to the dialog, not the chooser; it can also sit in a multiple-use dialog.
- JFC methods: Swatches (palette), HSB (hue, saturation, brightness), RGB (red, green, blue), plus a preview panel.
- Content panes can be added or removed; with only one pane the tabs disappear. The preview panel can be replaced or altered.
- It is a panel placed in a JDialog via JColorChooser.CreateDialog or ShowDialog.

### Alert Boxes
- The JFC provides four types: Info, Warning, Error, Question, each with a symbol. You supply title, message, buttons and labels. Layout (spacing, alignment of message, symbol, buttons) is in the JFC; added components follow the Between-Component Spacing Guidelines. Alert boxes can be modal or modeless. Figure 121: standard components.
- Begin the message with a brief boldface heading; start the body on a separate line (<B>...</B> and <BR> in the message string).
- Where appropriate provide a Help button that opens an additional window; do not close the alert box on Help.
- Implemented with JOptionPane. Title text: see Title Text in Secondary Windows.

### Info Alert Boxes
- General information; symbol a blue circle with the letter i (Figure 122: meeting reminder).
- Provide a Close button to dismiss it; add others such as Help if needed.

### Warning Alert Boxes
- Warns of possible consequences of an action and asks for a response; symbol a yellow triangle with an exclamation point (Figure 123: save will replace an existing file).
- Keep the message brief, in familiar terms.
- Include at least two buttons: one to perform the action, one to cancel it, labelled by what they do.
- Never make a data-losing button the default (users may press Enter without reading). If the data-losing action is the most common one, provide no default (Figure 115).

### Error Alert Boxes
- Reports system and application errors; symbol a red octagon with a rectangle (Figure 124: printer out of paper with Continue, Cancel, Help; Continue resumes and dismisses, Cancel ends the print job and dismisses, Help opens a window with background).
- Include an error number in the title bar (helps technical assistance, especially when the message is localised into a language support staff do not speak).
- The message explains what happened, the cause, and what the user can do; brief, familiar terms.
- Where appropriate provide Help opening a separate window; do not close the alert on Help.
- If possible provide buttons or controls to resolve the error, labelled by action. If users cannot resolve it from the alert, provide a Close button.

### Question Alert Boxes
- Requests information; may hold added components (text field, list box, combo box). Symbol a green rectangle with a question mark. Standard layout from the JFC; added components follow the spacing guidelines (Figure 125: label and text field added).
- Align added components with the leading edge of the message (left edge in left-to-right languages).

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| jlf-08-01 | A dialog box is a secondary window for a task supplemental to the primary task; an alert is a brief interaction (error, warning, small input, message). | adopt | | popover-dialog, messages |
| jlf-08-02 | Use modeless dialogs whenever possible; use modal only when work cannot continue meanwhile. | adapt | Keep modeless as the default and modal for blocking alerts; see reference/apple-foundations/modality.md for when modality is warranted. | popover-dialog, interaction |
| jlf-08-03 | Dialog and alert boxes move outside the main window (native windows) in MDI. | leave | outside the desktop-only scope: operating-system window behaviour; guide draws a dialog as a layer over the page | - |
| jlf-08-04 | Give every dialog element a mnemonic except the default and Cancel buttons. | adapt | Show an underlined access letter where the platform uses one; default and Cancel stay without. Keyboard access is also documented in accessibility. | popover-dialog, accessibility |
| jlf-08-05 | Give initial keyboard focus to the component users operate first. | adopt | A visible focus ring token on it when the dialog opens. | popover-dialog, accessibility |
| jlf-08-06 | Allow text to grow when translated: lay out with a layout manager, not fixed pixels. | adopt | | layout, writing |
| jlf-08-07 | Tab order follows reading order of the locale; Tab from the last component returns to the first; unavailable components are skipped. | adopt | | accessibility, popover-dialog |
| jlf-08-08 | Single-use dialog: all buttons except Help perform and close. | adopt | | popover-dialog |
| jlf-08-09 | Multiple-use dialog: all buttons except Close perform and stay open. | adopt | | popover-dialog |
| jlf-08-10 | Buttons that apply to the whole dialog go in a row at the bottom, aligned to the lower-right edge. | adapt | Right-aligned row; Apple says the default is usually the rightmost button (reference/apple-desktop/2014-panels-dialogs-alerts.md), so the default sits at the trailing end. | popover-dialog, button |
| jlf-08-11 | A button that applies to one or a few components sits next to them (Browse at the trailing edge of its text field). | adopt | | form, button |
| jlf-08-12 | OK applies and closes, Cancel restores the opening state and closes; OK is usually the default. | adopt | | popover-dialog, button |
| jlf-08-13 | Name the confirm button after the action (Print, Find) rather than OK. | adopt | | button, writing |
| jlf-08-14 | No mnemonic on Cancel; Escape activates Cancel without focus. | adopt | | popover-dialog, accessibility |
| jlf-08-15 | Apply keeps the dialog open; use a specific action name where the dialog performs an action. | adopt | | popover-dialog, button |
| jlf-08-16 | Reset restores the last-applied (or opening) values without closing, placed between Apply and Close. | adapt | Offer "Revert" in settings forms only; keep the order Apply, Revert, Close. | form, popover-dialog |
| jlf-08-17 | Dialog with Apply gets Close, not Cancel. | adopt | | popover-dialog |
| jlf-08-18 | Closing with unapplied changes shows a Warning alert: apply, discard or cancel the close. | adopt | | popover-dialog, messages |
| jlf-08-19 | Close button for simple secondary windows and dialogs whose actions apply immediately; never pair OK with Close; Close makes no further change. | adopt | | popover-dialog, button |
| jlf-08-20 | Any dialog may have a Help button that opens a new window without hiding the current one, placed at the trailing end of the buttons. | adapt | Help opens a link or panel beside the dialog; the button sits at the row's trailing end. | popover-dialog, link |
| jlf-08-21 | Default button activated by Enter without needing focus; heavier border; usually the most likely action. | adapt | Default button drawn as the filled primary button (not a heavier border); Enter activates it. | button, popover-dialog |
| jlf-08-22 | When focus is in a multiline text area Enter adds a line; Ctrl-Enter or moving focus operates the default. | adopt | | text-field, interaction |
| jlf-08-23 | Default button is the first in the group (leftmost in left-to-right languages), with no mnemonic. | adapt | Apple says the default is usually the rightmost button (reference/apple-desktop/2014-panels-dialogs-alerts.md); put the default at the trailing end, not the first position. | popover-dialog |
| jlf-08-24 | A default is optional; never make a data-losing action the default, even when most likely; then offer none (Enter does not activate the focused button, space does). | adopt | | popover-dialog, button |
| jlf-08-25 | Find dialog: multiple-use, usually modeless. | adopt | | popover-dialog |
| jlf-08-26 | Login dialog: single-use, modal or modeless as placed. | adopt | | popover-dialog, form |
| jlf-08-27 | Preferences dialog: single-use, generally modeless; tabbed when complex. | adapt | Apple uses a settings window with a toolbar of panes; use tabs for panes. | form, tabs |
| jlf-08-28 | Progress dialog for operations over 6 seconds; modeless if other work is possible; closes by itself on completion. | adopt | 6 s threshold as the rule for showing progress. | progress, popover-dialog |
| jlf-08-29 | Stop button goes after the progress bar; Cancel when state is unchanged, Stop when state may be altered; confirm Stop with a Warning if data could be lost. | adopt | | progress, button |
| jlf-08-30 | Where delays are common build a progress bar into the primary window. | adopt | | progress |
| jlf-08-31 | Tell translators that Stop means altered state and Cancel means no change. | adopt | | writing |
| jlf-08-32 | Colour chooser: swatches, HSB and RGB content panes plus a preview; buttons belong to the dialog; one pane removes the tabs. | adapt | A colour picker popover with a swatch grid and hue, saturation, brightness sliders and a live preview. | popover-dialog, colour |
| jlf-08-33 | Four alert types (Info, Warning, Error, Question), each with a type symbol; you supply title, message, buttons. | adapt | Types shown as icon plus word plus colour, never colour alone. | messages, inline-message |
| jlf-08-34 | Alert layout (spacing of symbol, message, buttons) is fixed by the toolkit; added components follow the spacing guidelines. | adopt | | messages, spacing |
| jlf-08-35 | Alert message starts with a brief boldface heading, body on a separate line. | adopt | | messages, writing |
| jlf-08-36 | Alert Help button opens an additional window without closing the alert. | adopt | | messages |
| jlf-08-37 | Info alert: blue circle with i; Close button to dismiss. | adapt | Info icon plus the word Information, with a Close button; colour is not the only cue. | messages, status-label |
| jlf-08-38 | Warning alert: yellow triangle with exclamation mark; brief familiar message; at least two buttons named by action. | adapt | Warning icon, word and colour; colour-blind-safe amber. | messages, status-label |
| jlf-08-39 | Error alert: red octagon with a rectangle; error number in the title bar; message says what happened, why and what to do; resolve buttons named by action; Close if unresolvable. | adapt | Error icon, word and colour; error code placed in the title or a quiet line. | messages, status-label |
| jlf-08-40 | Question alert: green rectangle with a question mark; added field, list or combo aligned with the message's leading edge. | adapt | Question icon plus label; the added control aligns with the message text. | messages, form |
