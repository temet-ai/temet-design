---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Macintosh Human Interface Guidelines (1992): Controls"
document: "Macintosh Human Interface Guidelines (1992)"
source: https://aresluna.org/ui-style-guides/Apple%20historic/Macintosh%20Human%20Interface%20Guidelines%20%281992%29.pdf
pdf_pages: "227-246"
printed_pages: "203-222"
chapters: [Controls]
read: in full
guide_pages: [interaction, popover-dialog, button, motion, text-field, menu, writing, typography, progress, checkbox-radio, select, spacing, form, layout, data-table, nav-item, accessibility]
---

# Macintosh Human Interface Guidelines (1992): Controls

## Chapter structure

Chapter 7 opens with a definition of controls (graphic objects that cause instant actions or audible results when
manipulated with the mouse) and then has three parts. "Standard Toolbox Controls" covers buttons (behaviour, default
button, names), radio buttons and checkboxes; pop-up menus are referred to Chapter 4. "Controls Not Supported by the
Macintosh Toolbox" covers sliders, little arrows and outline triangles. "Other Elements for User Interaction" covers
text entry fields and scrolling lists. Figures are screenshots of System 7 dialog boxes (Find, General Controls, a
Revert confirmation, a progress box with Stop), one right and wrong pair (scroll bar used as a slider, a slider), and
close-ups of each control. Rules are given in running prose with imperative sentences ("Don't use a default button
if ..."); there are no checklists or key tables. PDF page 246 is blank.

## Rules

### Controls

#### Introduction

- Controls cause instant actions or visible results when the user manipulates them with the mouse.
- Controls that change settings modify future actions; controls also let users choose or set parameters in a range.
- Controls display the existing choices so they are visible to users, which supports direct manipulation.
- When an operation needs more than one object or more information before it runs, use a dialog box or alert box
  with controls to gather it. Controls also appear in windows.
- You may design your own controls, following the guidelines in the chapter.

#### Buttons

- A button is a rounded rectangle named with text. Clicking it performs the action its name describes.
- Buttons usually perform instantaneous actions, such as completing the operation a dialog box defines or
  acknowledging an error.
- A button's width is sized to fit its name. Standard width for OK and Cancel is 59 pixels. Standard height is
  20 pixels.

#### Button Behavior

- When clicked, the button highlights (inverts) to show which item was clicked. A custom dialog mechanism must
  include this.
- A button activated from the keyboard is inverted for eight ticks (8/60 s), long enough to see that the key took
  effect. Invert Cancel when the user presses Command-period or Escape.
- Pressing on a button keeps it inverted until release or until the pointer leaves it; the button tracks the pointer
  while the mouse button is down and highlights again when the pointer returns. Releasing outside the button does
  nothing.
- The default button is the one for the action the user is most likely to perform, if that action is not
  potentially dangerous. Mark it with an extra border of three black pixels, separated from the button by one white
  pixel.
- Return and Enter act as a click on the default button.
- Don't use a default button if the most likely action is dangerous (for example, it loses user data). With no
  default, Return and Enter do nothing; the user must click a button. A safe default such as Cancel may be used.
- Don't show a default border on any button if Return is used in text entry boxes: two behaviours for one key
  confuse users.
- Include a Cancel button beside the action buttons. It returns the computer to the state before the dialog box
  appeared ("forget I mentioned it").
- Always map Command-period and Escape to Cancel. These, with Return and Enter, are the accelerator keys of a dialog.
- In general don't give other buttons keyboard equivalents; if you do for very frequent buttons, follow the menu
  keyboard-equivalent guidelines (Chapter 4).
- Implementation is in the Dialog Manager chapter of Inside Macintosh (Toolbox detail, one line).

#### Button Names

- Name a button with a verb that describes its action whenever possible.
- Limit names to one word where possible; never more than three words.
- Use caps/lowercase (title) capitalisation: capitalise every word except articles, coordinating conjunctions and
  prepositions of three or fewer letters; always capitalise the first and last word.
- Button names usually appear in 12-point Chicago, which stays legible when dimmed; Geneva becomes illegible when
  dithered.
- An unavailable button appears dimmed: dithered to 50 percent gray in black and white, true gray in colour.
- Put an ellipsis in a button name when the button opens another dialog box. Do not use it when that dialog only
  asks the user to confirm.
- A second dialog from a button suits a modeless dialog that needs more information on a limited basis; see
  "Stacking Modal Dialog Boxes" for the dangers.
- Users learn a dialog's text and then respond by button names and positions. Specific names (Save, Quit, Erase Disk)
  are clearer than OK, Yes and No. Use OK and Cancel or Yes and No only when the action cannot be put in a word or
  two, and then word the dialog so the button's action is clear.
- Cancel closes the box and returns to the previous state with no side effects. It does not mean "I've read this" or
  "stop regardless".
- Never leave users unable to return to the prior state; if unavoidable, use OK or Stop instead of Cancel.
- Use Done instead of OK for a button that closes the box and keeps changes made while it was open, especially where
  the user defines several items (fields) without closing; there is then often no Cancel.
- Use Stop for a button that halts an operation midstream and accepts partial results. Change Cancel to Stop
  mid-operation once cancelling is no longer possible.
- In a confirmation alert, name the button for the result: "Revert to the last saved version of this document?" gets
  Revert, not OK.
- A modal dialog hides the area that changes. Either update the document immediately as choices are made, or show a
  sample area in the dialog. With immediate update, OK means "accept this change" and Cancel means "undo all changes
  done by this dialog box".
- An Apply button is not recommended: it confuses OK and Cancel. If used, include Cancel, which undoes the Apply and
  dismisses; OK applies the settings and dismisses even if Apply was not clicked.
- The user must always be able to undo any action caused by the dialog box.

#### Radio Buttons

- A radio button shows a setting, on or off, in a group where only one can be on. The active one has a dot. Clicking
  one turns off the one that was on.
- Radio buttons never initiate an action.
- A set has two to about seven items; slightly more is possible; never fewer than two.
- A group usually has a label naming the kind of choice; each button usually has its own label. For a range of
  incremental options only the two ends are labelled. A label can be a few words or a phrase.
- A set always has the same choices; it is never dynamic.
- Clicking the button or its text activates it.
- Choices are related but not necessarily opposite (left, right, centred alignment).
- Several visible groups must be visually separate; a dotted line around a group may separate it.

#### Checkboxes

- A checkbox is a square with label text. Click toggles it; on shows an x, off is empty.
- Use checkboxes for options that are on or off. They are independent, even when related; any number can be on.
- One checkbox or as many as needed. Group related checkboxes and separate the groups from other checkbox and radio
  groups.
- Each checkbox has a label that implies two clearly opposite states (Read-Only: off means read and write).
- If no label implies its opposite clearly, use two radio buttons with a label each. Don't pick a checkbox only to
  save space when it is ambiguous.
- A single checkbox emphasises the choice: the user must click it or its label to enable the option. The System 7
  Find dialog uses an "all at once" checkbox so that the normal state (one at a time) needs no action and the unusual
  one is a deliberate choice.

#### Controls Not Supported by the Macintosh Toolbox

- Sliders, little arrows and the outline triangle can be implemented by the application to these descriptions.

#### Sliders

- A slider (dial) shows a range of values, magnitude or position; an indicator marks the current setting; some let
  the user move the indicator.
- Include meaningful labels for range and direction; numbers alone (Speaker Volume 0 to 7) are less clear than
  relative words at the ends.
- Give clues to the direction of increase, with graphics or words (brightness symbols at the ends).
- Don't use a scroll bar as a slider. Scroll bars are only for the position of the visible part of a document and in
  scrolling lists.

#### Little Arrows

- Two arrows in opposite directions increase or decrease a value in a series.
- The control has a label naming its content. The value is in a box, often a type-in box so the user can type
  instead.
- A click changes the value by one unit; pressing repeats until release. The arrow highlights while clicked or
  pressed.
- The unit depends on the content (years step by one year).
- If possible show what up and down will do; it works best with numbers where up means one more and down one less.

#### Outline Triangles

- In a Finder list view a triangle sits beside folders. Clicking it lists the folder's contents without opening it;
  the triangle rotates to point down to show the contents are listed.

#### Other Elements for User Interaction

- Text entry fields and scrolling lists are not necessarily controls.

#### Text Entry Fields

- A text entry (editable text) field is a rectangular box, typically in a dialog, where the user types text, such as
  a document name in Save As.
- Any level of text editing must be upward compatible with full editing. At least: select the whole field and type
  over it, delete text, select and replace a substring, double-click to select a word; Undo, Cut, Copy, Paste and
  Clear.
- Intelligent cut and paste may be added (TextEdit detail, one line).
- Perform edit checks. If a field takes only digits, alert on nondigits (for example the letters l and o in place of
  1 and 0), or check when the user is done: when they click outside the field or press Return, Enter or Tab.

#### Scrolling Lists

- A scrolling list is a list of items plus a scroll bar. The box size depends on the space available; the list holds
  as many items as needed.
- Truncate a name that is too long in the middle with an ellipsis, keeping the beginning and end, since users add
  version numbers at the end.
- Click selects an item; Shift-click and other multiple-selection techniques select more; the user can scroll without
  selecting; folders open by standard techniques; keyboard navigation selects items.
- Scrolling lists are not for a limited range of choices, because the full range is not visible; use a slider.

## What still holds

- A button names its action with a verb, one to three words; specific names beat OK, Yes and No.
- One default button for the most likely safe action, answering Return; no default when the likely action destroys
  data.
- Cancel means no side effects and answers Escape; Stop and Done are distinct from Cancel and OK.
- Ellipsis only when the button asks for more input before acting, not for a confirmation.
- Confirmation buttons are named for their result (Revert, Delete).
- Press tracking: release outside the button does nothing.
- Radio sets are fixed, two to about seven options; checkboxes have labels with a clear opposite; use radios when a
  checkbox label is ambiguous.
- Label slider ends in words and show the direction of increase; never use a scroll bar as a slider.
- Validate a field when the user leaves it; text fields support the full edit commands.
- Middle truncation for long names in lists.
- Not taken: 59 x 20 px sizes, the inverted highlight, the three-pixel default ring, Chicago, dithered gray, rounded
  rectangles, title-case names, the rotating triangle.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1992-controls-01 | Controls show the existing choices so they are visible, supporting direct manipulation | adopt | | interaction |
| 1992-controls-02 | When an operation needs more input before it runs, gather it in a dialog with controls | adopt | | popover-dialog |
| 1992-controls-03 | Designing your own control is allowed if it follows the standard controls' behaviour | adopt | Custom controls reuse the interaction states | interaction |
| 1992-controls-04 | A button is a rounded rectangle | leave | Dawid's rule: cut corners | button |
| 1992-controls-05 | Clicking a button performs the action its name describes, usually instantly | adopt | | button |
| 1992-controls-06 | A button's width fits its name | adopt | Matches button-13 | button |
| 1992-controls-07 | OK and Cancel are 59 px wide; buttons are 20 px high | adapt | Use the system's button sizes and minimum 28 px target (reference/components/button.md, button-45) | button, interaction |
| 1992-controls-08 | A clicked button inverts as feedback | adapt | Pressed state uses the system's pressed fill, not inversion (reference/components/button.md, button-39) | interaction |
| 1992-controls-09 | A keyboard-activated button shows its pressed look for eight ticks (about 133 ms) | adapt | Show the pressed state briefly when Return or Escape activates a button, on a motion token | button, motion |
| 1992-controls-10 | Pressing tracks the pointer: the button stays pressed only while the pointer is over it; release outside does nothing | adopt | | interaction |
| 1992-controls-11 | The default button is the most likely action, if not dangerous | adopt | The primary button (reference/components/button.md, button-17) | button |
| 1992-controls-12 | Mark the default with a 3 px black ring separated by 1 px white | leave | superseded by the current HIG: reference/components/button.md; the default is the primary (accent) style | button |
| 1992-controls-13 | Return and Enter act as a click on the default button | adopt | | button, popover-dialog |
| 1992-controls-14 | No default button when the most likely action is dangerous; Return then does nothing | adopt | Matches button-18 | button |
| 1992-controls-15 | Cancel may be the safe default | adapt | The system keeps primary on the action and gives a destructive action no Return; Cancel stays quiet (reference/components/button.md, button-18) | button |
| 1992-controls-16 | No default button when Return is used inside text entry boxes in the dialog | adopt | A multi-line field takes Return; the dialog then has no Return default | popover-dialog, text-field |
| 1992-controls-17 | Include a Cancel button that returns to the state before the dialog appeared | adopt | | popover-dialog, button |
| 1992-controls-18 | Escape (and Command-period) always maps to Cancel | adapt | Escape closes and cancels; Command-period is a Mac-only key and is not used in web apps | popover-dialog |
| 1992-controls-19 | Don't give other buttons keyboard equivalents, except very frequent ones following the menu rules | adopt | | button, menu |
| 1992-controls-20 | Name a button with a verb that describes its action | adopt | Actions are a verb and its object | writing, button |
| 1992-controls-21 | One word where possible; never more than three | adopt | Matches button-12 | writing, button |
| 1992-controls-22 | Use title capitalisation for button names | leave | superseded by the current HIG: reference/components/button.md; the system writes sentence case (button-11) | writing |
| 1992-controls-23 | Button names in 12-point Chicago, a face legible when dimmed | adapt | The principle holds: the button face must stay legible in the disabled state; use the system's label size | typography, button |
| 1992-controls-24 | An unavailable button is dimmed (50 percent gray dither, true gray in colour) | adapt | Disabled look from the interaction states (reference/components/button.md, button-38) | interaction |
| 1992-controls-25 | Ellipsis in a name when the button opens another dialog for more input | adopt | Matches button-25 | writing, button |
| 1992-controls-26 | No ellipsis when the next dialog only asks for confirmation | adopt | | writing |
| 1992-controls-27 | Avoid dialogs that open further modal dialogs | adopt | No popout opens another | popover-dialog |
| 1992-controls-28 | Specific action names (Save, Quit, Erase Disk) over OK, Yes and No | adopt | | writing, button |
| 1992-controls-29 | Use OK and Cancel only when the action cannot be named in a word or two, and word the dialog so the action is clear | adopt | | writing, popover-dialog |
| 1992-controls-30 | Users respond by button names and positions once a dialog is familiar | adopt | Keep button order stable: primary last (button-23) | button |
| 1992-controls-31 | Cancel means dismiss the operation with no side effects | adopt | | button, popover-dialog |
| 1992-controls-32 | Never leave users unable to return to the prior state; if unavoidable use OK or Stop, not Cancel | adopt | | popover-dialog, writing |
| 1992-controls-33 | Use Done for a button that closes and keeps changes made while open | adopt | | writing, popover-dialog |
| 1992-controls-34 | Use Stop to halt an operation midstream and keep partial results | adopt | | writing, progress |
| 1992-controls-35 | Change Cancel to Stop once cancelling is no longer possible | adopt | | progress, writing |
| 1992-controls-36 | Name a confirmation button for its result (Revert, not OK) | adopt | | writing, popover-dialog |
| 1992-controls-37 | A modal dialog's choices update the document immediately or show a sample area | adopt | | popover-dialog |
| 1992-controls-38 | With immediate update, OK accepts and Cancel undoes every change the dialog made | adopt | | popover-dialog |
| 1992-controls-39 | Don't use an Apply button | adopt | | popover-dialog, button |
| 1992-controls-40 | If Apply is used, Cancel undoes the Apply and dismisses; OK applies and dismisses | adopt | | popover-dialog |
| 1992-controls-41 | The user can always undo any action a dialog caused | adopt | | popover-dialog |
| 1992-controls-42 | Radio buttons: one on at a time; clicking one turns the other off | adopt | | checkbox-radio |
| 1992-controls-43 | The active radio shows a dot in a circle | leave | Dawid's rule: no pills or fully rounded shapes; the radio is an octagon (checkbox-radio-32) | checkbox-radio |
| 1992-controls-44 | Radio buttons never start an action | adopt | | checkbox-radio |
| 1992-controls-45 | A radio set has two to about seven items, never fewer than two | adopt | More than seven goes in a select | checkbox-radio, select |
| 1992-controls-46 | A radio group has a group label naming the choice; each button has its own label | adopt | | checkbox-radio |
| 1992-controls-47 | For a range of incremental options label only the two ends | adapt | Give every radio its own label (reference/components/checkbox-radio.md, checkbox-radio-16); an unlabelled range is a slider | checkbox-radio |
| 1992-controls-48 | A radio set's choices are fixed, never dynamic | adopt | | checkbox-radio |
| 1992-controls-49 | Clicking the label activates the radio or checkbox | adopt | Matches checkbox-radio-19 | checkbox-radio, interaction |
| 1992-controls-50 | Several visible radio groups are visually separate | adopt | Group gap on the spacing scale | checkbox-radio, spacing |
| 1992-controls-51 | A dotted line around a radio group may separate it | adapt | Separate groups with space and a group label, not a dotted box | checkbox-radio, spacing |
| 1992-controls-52 | A checkbox is a square showing an x when on | adapt | Cut-corner box with a check mark (checkbox-radio-31) | checkbox-radio |
| 1992-controls-53 | Checkboxes are independent; any number can be on | adopt | | checkbox-radio |
| 1992-controls-54 | Group related checkboxes and separate the groups from other groups | adopt | | checkbox-radio, spacing |
| 1992-controls-55 | Each checkbox label implies two clearly opposite states | adopt | | checkbox-radio, writing |
| 1992-controls-56 | If no checkbox label implies its opposite, use two radios | adopt | Matches checkbox-radio-03 | checkbox-radio |
| 1992-controls-57 | Don't use a checkbox only to save space when it is ambiguous | adopt | | checkbox-radio |
| 1992-controls-58 | Make the usual state the unchecked one so the unusual choice is deliberate (Find "all at once") | adopt | | checkbox-radio |
| 1992-controls-59 | A slider shows a range and the current setting with an indicator | adopt | No slider component yet; a form control on the form page | form |
| 1992-controls-60 | Label a slider's range and direction with meaningful words, not numbers alone | adopt | | form, writing |
| 1992-controls-61 | Show the direction of increase with graphics or words | adopt | | form |
| 1992-controls-62 | Never use a scroll bar as a slider; scroll bars only show position in a document or list | adopt | | form, layout |
| 1992-controls-63 | Little arrows (stepper) beside a value box change the value in a series | adopt | Stepper buttons on a number field | text-field |
| 1992-controls-64 | The stepper has a label naming its content | adopt | | text-field |
| 1992-controls-65 | The value box is a type-in field so users can type instead of stepping | adopt | | text-field |
| 1992-controls-66 | A click changes the value by one unit; pressing repeats until release | adopt | | text-field, interaction |
| 1992-controls-67 | The arrow shows its pressed state while clicked or held | adopt | | interaction |
| 1992-controls-68 | The step unit depends on the content (one year for years) | adopt | | text-field |
| 1992-controls-69 | Show what up and down do; steppers suit numbers where up is one more | adopt | | text-field |
| 1992-controls-70 | An outline triangle beside a folder lists its contents without opening it, rotating to point down | leave | Dawid's rule: no chevrons for expand and collapse; the row header opens the item | data-table, nav-item |
| 1992-controls-71 | A text entry field is a rectangular box for typing a short identifying value | adopt | | text-field |
| 1992-controls-72 | Any text editing in fields is upward compatible with full editing | adopt | Use the platform's native text input | text-field |
| 1992-controls-73 | Fields support select-all and type over, delete, replace a substring, double-click a word | adopt | | text-field |
| 1992-controls-74 | Fields support Undo, Cut, Copy, Paste and Clear | adopt | | text-field |
| 1992-controls-75 | Check field contents; a digits-only field rejects nondigits | adopt | | text-field |
| 1992-controls-76 | Interrupt with an alert on an invalid keystroke | leave | superseded by the current HIG: reference/components/text-field.md; errors show inline under the field (text-field-13) | text-field |
| 1992-controls-77 | Or check when the user is done: on click elsewhere, Return, Enter or Tab | adopt | Matches text-field-20 | text-field |
| 1992-controls-78 | A scrolling list is a list plus a scroll bar, sized to the space and holding as many items as needed | adopt | | data-table, layout |
| 1992-controls-79 | Truncate long names in the middle with an ellipsis, keeping start and end | adopt | For file names and identifiers with versions | data-table, writing |
| 1992-controls-80 | Click selects; Shift-click extends; scrolling does not select | adopt | | data-table, interaction |
| 1992-controls-81 | Keyboard navigation selects items in a list | adopt | | accessibility, data-table |
| 1992-controls-82 | Don't use a scrolling list for a limited range of choices; use a slider | adopt | | form, select |
