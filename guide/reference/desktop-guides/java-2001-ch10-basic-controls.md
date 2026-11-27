---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Java Look and Feel Design Guidelines, second edition: Basic Controls"
document: java-2001
chapters:
  - "Basic Controls"
source: https://aresluna.org/ui-style-guides/Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html
pages: 7
read: in full
---

# Basic Controls (Java L&F 2001)

## What it covers
Chapter 10 describes the controls users manipulate to act, choose or set a value: buttons (command, toggle, toolbar, checkbox, radio), combo boxes, list boxes and sliders. Sections in order: Command Buttons (default buttons, graphics with text, ellipses), Toggle Buttons, Checkboxes, Radio Buttons, List Boxes (scrolling, selection models), Combo Boxes (noneditable, editable), Sliders. Pixel spacing for these controls is in the Layout chapter, outside this slice.

## Principles
- A control either performs an action, selects an option or sets a value.
- A default or unsafe-choice rule protects data: never make an unsafe choice the default.
- Every control gets keyboard access (mnemonic on its label) and room for longer translated text.

## Rules and values
### 10: Basic Controls
- Control: an element users manipulate to perform an action, select an option or set a value. Button: click to perform an action, set or toggle a state, or set an option; includes command and toggle buttons, toolbar buttons, checkboxes, radio buttons. Combo box: select one option from an associated list; the editable kind also takes typing. List box: a set of choices to select one or more of; items text, graphics or both (selectable list is in Chapter 12). Slider: set a value in a range. Figure 148: buttons, combo box, list box, slider.
- Use headline capitalisation for text in buttons, sliders and combo boxes.
- Lay out controls with layout managers so longer localised strings fit.

### Command Buttons
- A command button has a rectangular border holding text, a graphic or both; the text, often one word, names the action or setting. Common names and use: see Command Buttons in Dialog Boxes.
- In a dialog box they stand alone or in a row (Figure 149). In toolbars they are called toolbar buttons and usually carry graphics (Figure 150). See Toolbar Buttons and Using Badges in Button Graphics.
- An unavailable button looks dimmed. Figure 151: available, pressed and unavailable command buttons.
- Clicking specifies a command or starts an action (Save, Cancel, Submit Changes). Keyboard: Table 17.
- Show mnemonics in button text except on default command buttons and the Cancel button in dialog boxes.
- For buttons without text, create tool tips describing or naming the function.
- Keep button text in resource bundles so localisers need not change source code. Tool tip display: Table 31. Spacing: see Command Button Spacing and Padding.

### Default Command Buttons
- One button in a window can be the default; the JFC draws a heavier border. Usually in dialog boxes. Enter (Return) activates it.
- It should represent the most frequent action, unless that action risks data loss (Save in Figure 152).
- Enter and Return activate it unless focus is on a component that accepts Enter. In a multiline text area Enter starts a new line; users press Ctrl-Enter to activate the default, or press Ctrl-Tab to leave the component and then Enter.
- A default button is not required in every case; use discretion.
- In most situations make OK the default.
- Never make an unsafe choice the default (a button that loses unsaved changes).
- Escape is not mapped to Cancel by the JFC; implement it. Like Enter for the default, Cancel must not need keyboard focus to be activated by Escape.

### Combining Graphics With Text in Command Buttons
- Figure 153: a Print button with a graphic at the leading edge of the text, and a Delete button with the graphic above the text.
- In buttons with text and graphic, place the text after or below the image.
- In buttons that usually take text (dialog command buttons), put the graphic at the leading edge of the text (left in left-to-right locales); include it if it reminds users of the toolbar button that opened the dialog.
- In contexts that usually use graphic buttons (toolbars) put the text beneath the graphic or at the trailing edge (right in left-to-right locales); consider letting users choose what shows and where.
- Use mnemonics in command buttons, except the default and Cancel buttons.
- Provide a way to show text in command buttons, for low-vision users.
- Common mnemonics by menu: Table 9; alphabetical: Table 13. Use them where possible; do not duplicate mnemonics.

### Using Ellipses in Command Buttons
- When a button does not fully specify an operation and a dialog box completes it, put an ellipsis after the button text. Example: Print... opens a dialog for printer, copies and so on; a Print that prints one copy to the default printer without a dialog has no ellipsis.
- Applies only to text in buttons; no ellipsis in graphics-only buttons. No ellipsis when the button text fully specifies the command.
- The ellipsis consists of three periods.

### Toggle Buttons
- A toggle button represents a two-state setting (on, off). It looks like a command button and shows a graphic, text or both. The graphic or text stays the same in both states; the state is shown by highlighting the background.
- Click to turn the setting on or off (italic versus plain in selected text).
- Can represent an independent choice (like a checkbox) or an exclusive choice in a set (like radio buttons). Placed in a button group they behave as radio buttons.

### Independent Choice
- An independent toggle button behaves like a checkbox and does not depend on other controls. Figure 154: Bold button on a toolbar. Clicking highlights it (bold applied to the selection or to text to be entered); clicking again restores the normal look and removes bold.
- Use checkboxes in dialog boxes and menus; use toggle buttons with a graphic in toolbars.
- Use toggle buttons instead of checkboxes in dialog boxes if consistency with a toolbar is needed. Spacing: see Toggle Button Spacing.

### Exclusive Choice
- A toggle button can be part of a group for an exclusive choice; common case: toolbar buttons for left, centre, right alignment (Figure 155). Clicking Align Left highlights it; clicking Centre returns Align Left to normal and highlights Centre.
- Grouped toggle buttons with labels work in toolbars or dialog boxes (Figure 156: label identifying abbreviations in the button text). Spacing: see Checkbox and Radio Button Layout and Spacing.

### Checkboxes
- A checkbox is an on or off setting independent of other checkboxes; more than one in a set can be checked. A check mark inside means selected. Figure 157: available and unavailable, selected and unselected. Click switches the state; an unavailable checkbox cannot be changed. Keyboard: Table 15.
- Use the checkbox graphic supplied with the component (square box, with or without a check mark).
- Checkboxes in dialogs and menus; toggle buttons with a graphic in toolbars.
- Text to the right of the graphic; to the left in right-to-left locales (Arabic, Hebrew).
- setMnemonic sets a checkbox mnemonic.
- A matching checkbox menu item component exists for menus (see Checkbox Menu Items). Measurements: see Checkbox and Radio Button Layout and Spacing.

### Radio Buttons
- A radio button is an exclusive choice in a set of related options; only one in a set is on at a time. Figure 158: active and inactive, on and off.
- Click always turns the clicked button on; an inner filled circle shows selection; a previously selected one turns off. An unavailable one cannot be changed. Keyboard: Table 21.
- Use the supplied graphics (open round buttons with filled or unfilled inner circle).
- Provide a mnemonic for each radio choice, or on the label of the group (then users move among buttons with Tab and Shift-Tab). A mnemonic on each choice is preferred as it makes navigation easier.
- Radio buttons in dialog boxes; grouped toggle buttons with graphics in toolbars; grouped toggle buttons with text work in either.
- Text to the right of the graphic; to the left in right-to-left locales.
- A matching radio button menu item exists (Radio Button Menu Items). Spacing: see Checkbox and Radio Button Layout and Spacing.

### List Boxes
- A list box is a one-column arrangement of items (text, graphics or both) that lets users set a variable or property. An alternative to combo boxes, radio buttons and checkboxes. A selectable list is a similar control also made with JList (Selectable Lists).
- It can offer exclusive or nonexclusive choices: days of the week (pick one day for the calendar start, Figure 159); pizza toppings (several, Figure 160).
- "List components" below means list boxes and selectable lists when behaviour and look are the same.
- Use headline capitalisation in list components.
- Provide a label with a mnemonic for keyboard navigation into list components.
- When resizing a list component make sure it always shows a whole number of lines.

### Scrolling
- Put the list in a scroll pane for vertical and horizontal scrolling (see Scroll Panes).
- Set both scrollbars to appear only when needed (the default). If possible make the list wide enough that horizontal scrolling is unnecessary.

### Selection Models for List Components
- Three models: single item, single range, multiple ranges. Single item is an exclusive choice; the others are nonexclusive.
- In a list box a clicked item is chosen and the choice persists after users move to the next component. In a selectable list a clicked item is selected and the selection disappears when another object is selected.
- Methods for choosing are the same; "selection" covers both. Keyboard: Table 19.

### Single Item
- Click an item: it gets keyboard focus and any prior selection is deselected (Figure 161: Thursday).

### Single Range of Items
- Click selects an item; it gets keyboard focus and becomes the anchor. Extend by dragging or by moving the pointer to another item and Shift-clicking (Figure 162: Pineapple then Shift-click Sausage).

### Multiple Ranges of Items
- Also called discontinuous, discontiguous or disjoint ranges. Click selects one item, Shift-click extends. Control-click an item to start another range: the item gets focus and becomes the anchor of the new range, and its selection toggles (selected becomes deselected and back). Shift-click extends the new range.
- Figure 163: Bell Pepper then Shift-click Mushroom; Control-click Pepperoni and Shift-click Sausage; Control-click Pineapple to deselect it.

### Combo Boxes
- A combo box has a drop-down arrow that shows a list of choices; a vertical scrollbar appears if the list is too long. The current selection shows in an editable or noneditable text field beside the arrow. Click or drag the arrow to show the list. While the pointer moves over the list each option under it is highlighted; choosing one replaces the current selection (Figure 164: Vanilla currently, Guanabana replaces it when the mouse button is lifted or space pressed).
- Close by clicking the arrow again, selecting an item, or clicking anywhere outside. Keyboard: Table 16.
- Use for mutually exclusive options. Noneditable: pick one from a limited set. Editable: also type an item that may not be listed.
- Headline capitalisation for the list text.
- Provide labels with mnemonics for combo boxes.
- The number of items before a scrollbar appears is settable. Default 8; if the list has 9 or 10 items show them all so users need not scroll for one or two extra.
- In the JFC "combo box" covers what Microsoft Windows calls "list boxes" and "combo boxes".

### Noneditable Combo Boxes
- Also called "list boxes" or "pop-up menus": pick one item from a list. Drop-down arrow right of the current item; grey background in the default theme shows text cannot be edited (Figure 165).
- Two ways to select: click to post the list, hover to highlight, click; or press in the box (posts the list), drag to the choice and release. The selected item then changes.
- Use a noneditable combo box instead of a group of radio buttons or a list box if space is limited.

### Editable Combo Boxes
- An editable text field with a drop-down arrow; white background shows users can type, select and edit (Figure 166).
- Three ways to select: click the arrow, hover, click; drag from the arrow and release; type text and press Enter (or move focus away), which closes an open list.
- Use to save time by offering likely choices while allowing other values: font size currently 11, list 8, 9, 10, 12, 14, 16, 18 points, or type 22.
- Interpret input case-insensitively where possible (Blue, blue, BLUE).

### Sliders
- A slider selects a value from a continuous or discontinuous range; indicator position shows the value. Major ticks mark large divisions (every ten units), minor ticks smaller ones (every five units).
- Default is a nonfilling slider (left-right balance, Figure 167). A filling slider fills the channel below the current value (percentage of pay to retirement savings, Figure 168).
- Drag the indicator to a value or click the channel to move one unit back or forth. Discrete sliders snap the indicator to the value nearest the drag end. Keyboard: Table 24.
- If the range is continuous or has many discrete values and the exact value matters, provide a text field showing it; consider making it editable (for example 2.35%). Link slider and field so each updates the other.
- JSlider.isFilled enables the filling slider.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| jlf-10-01 | Headline capitalisation for text in buttons, sliders, combo boxes and list components. | adapt | Title case for buttons as Apple does; combo and list items follow the writing page's rule. | button, select, writing |
| jlf-10-02 | Lay out controls so longer translated strings fit. | adopt | | layout, writing |
| jlf-10-03 | Command button: rectangular border, short text (often one word) naming the action, optional graphic. | adopt | | button |
| jlf-10-04 | Button states: available, pressed, unavailable (dimmed). | adopt | Plus hover and focus-ring states. | button, interaction |
| jlf-10-05 | Mnemonic shown in button text, except on the default and Cancel buttons. | adapt | Underlined access letter where the platform shows one; none on default and Cancel. | button, accessibility |
| jlf-10-06 | Buttons without text have a tool tip naming the function. | adopt | | button, tooltip, accessibility |
| jlf-10-07 | Keep button text in resource files for translation. | adopt | | writing |
| jlf-10-08 | Default button: heavier border, Enter activates it, most frequent action, OK by default. | adapt | Default drawn as the filled primary button; one per window. | button |
| jlf-10-09 | In a multiline text area Enter adds a line; Ctrl-Enter or Ctrl-Tab then Enter operates the default. | adopt | | text-field, interaction |
| jlf-10-10 | A default is optional and never an unsafe choice such as loss of unsaved changes. | adopt | | button, popover-dialog |
| jlf-10-11 | Escape activates Cancel without focus. | adopt | | button, interaction |
| jlf-10-12 | Button with text and graphic: graphic at the leading edge (dialog buttons) or text below or trailing the graphic (toolbars). | adapt | Icon before the label in buttons; in toolbars the label sits beside or below the icon. | button, icons |
| jlf-10-13 | Offer a way to show text in command buttons for low-vision users. | adapt | Labels on by default; icon-only is the option. | button, accessibility |
| jlf-10-14 | Do not duplicate mnemonics; use the common ones from the tables. | adopt | | accessibility |
| jlf-10-15 | An ellipsis (three periods) on a text button whose command needs a dialog to finish; none on icon-only buttons or on complete commands. | adopt | | button, writing |
| jlf-10-16 | Toggle button: two states, graphic or text unchanged between states, state shown by highlighted background. | adapt | Pressed state as a filled background token plus a pressed outline, not colour alone. | button, switch |
| jlf-10-17 | Toggle buttons can be independent (like checkboxes) or exclusive in a group (like radio buttons). | adopt | | button, checkbox-radio |
| jlf-10-18 | Checkboxes in dialogs and menus; graphic toggle buttons in toolbars; toggle buttons in a dialog only for toolbar consistency. | adopt | | checkbox-radio, top-bar |
| jlf-10-19 | Grouped toggle buttons with labels work in toolbars or dialogs. | adopt | | button, form |
| jlf-10-20 | Checkbox: independent on-off setting; more than one may be on; check mark when selected; unavailable cannot change. | adopt | | checkbox-radio |
| jlf-10-21 | Checkbox and radio text to the right of the graphic (left in right-to-left locales). | adapt | Text to the right only; right-to-left is not drawn at 1440 px left-to-right. | checkbox-radio |
| jlf-10-22 | Radio button: exclusive choice, one on at a time; click always turns on; inner filled circle; unavailable cannot change. | adopt | | checkbox-radio |
| jlf-10-23 | Mnemonic on each radio choice (preferred) or on the group label with Tab and Shift-Tab between choices. | adapt | Arrow keys move among radios in a group; Tab enters and leaves the group. | checkbox-radio, accessibility |
| jlf-10-24 | Radio buttons in dialogs; grouped graphic toggle buttons in toolbars; grouped text toggle buttons in either. | adopt | | checkbox-radio, button |
| jlf-10-25 | List box: one-column list of text and graphics to set a value; alternative to combo box, radio buttons, checkboxes; exclusive or nonexclusive. | adopt | | select, data-table |
| jlf-10-26 | List components have a label with a mnemonic and headline capitalisation. | adapt | A visible label above or beside the list; title-case items follow the writing page. | select, form |
| jlf-10-27 | A resized list always shows a whole number of rows. | adopt | | select, data-table |
| jlf-10-28 | List in a scroll pane, scrollbars only when needed; make it wide enough to avoid horizontal scrolling. | adopt | | select, data-table |
| jlf-10-29 | Selection models: single item, single range, multiple ranges. | adopt | | select, data-table |
| jlf-10-30 | A list-box choice persists after focus leaves; a selectable-list selection disappears when another object is selected. | adopt | | select, interaction |
| jlf-10-31 | Click selects one item and gives it focus and deselects the previous one. | adopt | | interaction, data-table |
| jlf-10-32 | Click sets the anchor; drag or Shift-click extends a range. | adopt | | interaction, data-table |
| jlf-10-33 | Control-click starts another range and toggles the item; Shift-click extends the new range. | adapt | Command-click on macOS, Ctrl-click elsewhere. | interaction, data-table |
| jlf-10-34 | Combo box: drop-down arrow, current value in a text field, scrollbar when long; hover highlights; selection replaces the current value; closes on arrow, choice or outside click. | adapt | A select with a chevron-free affordance: the field itself opens the list; no separate arrow button chevron is required. | select |
| jlf-10-35 | Noneditable combo box (pop-up menu): grey field, choose one from a limited set; press-drag-release or click-click. | adopt | | select |
| jlf-10-36 | Use a noneditable combo box instead of radio buttons or a list box when space is limited. | adopt | | select, checkbox-radio |
| jlf-10-37 | Editable combo box: white text field plus arrow; pick from the list or type a value and press Enter or leave the field; offers likely values (font size 8 to 18, type 22). | adopt | | select, text-field |
| jlf-10-38 | Interpret typed input in an editable combo box case-insensitively. | adopt | | select, text-field |
| jlf-10-39 | Maximum visible items before a scrollbar: default 8; show all if the list has 9 or 10. | adopt | 8 as the default visible-rows token. | select |
| jlf-10-40 | Slider: indicator position shows value; major ticks every ten units, minor every five; nonfilling by default, filling optional (fill below the value). | adopt | | switch, form |
| jlf-10-41 | Slider drag sets a value, channel click moves one unit; discrete sliders snap to the nearest value. | adopt | | form, interaction |
| jlf-10-42 | When the exact value matters, pair the slider with a linked, editable text field (for example 2.35%). | adopt | | form, text-field |
| jlf-10-43 | JFC client properties and classes (JSlider.isFilled, setMnemonic, resource bundles, JList). | leave | outside the desktop-only scope: Swing programming interface | - |
