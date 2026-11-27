---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: GNOME Human Interface Guidelines 3.0: Controls
document: gnome-3-0
chapters:
  - Controls
source: https://aresluna.org/ui-style-guides/GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html
pages: 20
read: in full
---

# Controls (GNOME HIG 3.0)

## What it covers
Chapter 6 says how each standard control behaves, is labelled and is laid out, so that users can predict what it does. It runs in this order: using controls effectively, terminology, sensitivity (with locked controls), text entry fields, spin boxes, sliders, buttons, check boxes, radio buttons, toggle buttons, drop-down lists, drop-down combination boxes, scrollbars, lists, trees, tabbed notebooks, progress bars, statusbars, frames and separators.

## Principles
- Use controls appropriately and do not alter their standard behaviour: users then predict the effect of their actions and learn the application faster.
- Controls that behave in non-standard ways break the user's mental model and dilute the meaning of the interface's visual language.
- Make a control insensitive rather than hide it, so users learn about functionality that is not available right now.
- Do not initiate an action from a check box, radio button or drop-down list; they hold settings (in an instant-apply window they update the setting at once).
- Prefer space, bold headings and indentation to bordered frames and separators.

## Rules and values
### Controls (chapter index)
- The chapter lists 19 sections: Using Controls Effectively, Terminology, Sensitivity, Text Entry Fields, Spin Boxes, Sliders, Buttons, Check Boxes, Radio Buttons, Toggle Buttons, Drop-down Lists, Drop-down Combination Boxes, Scrollbars, Lists, Trees, Tabbed Notebooks, Progress Bars, Statusbars, Frames and Separators.

### Using Controls Effectively
- GNOME provides a set of controls ("widgets"). Use them appropriately and do not alter their standard behaviour.

### Terminology
- Do not use the word "widgets" in the user interface or user documentation. Use the specific name ("buttons", "menus") or the generic name "controls".

### Sensitivity
- When it makes no sense to interact with a control in the current context (for example a Paste button when the clipboard is empty), make the control insensitive to reduce the risk of error.
- An insensitive control appears dimmed and cannot receive focus; assistive technologies can still detect and report it.
- It is usually better to make a control insensitive than to hide it.
- Figure 6-1: two check boxes, sensitive (top) and insensitive (bottom).

### 6.3.1. Locked Controls
- In a managed environment, administrators lock settings by restricting write access to the GConf key behind each setting.
- Consider which settings an administrator may want to make unavailable: settings that, set wrongly, stop the application working (for example proxy settings); settings that refer to networked resources (for example a shared Templates directory); settings that customise the user interface, other than those needed for accessibility (menu, keyboard or toolbar customisation).
- Each time the controls are displayed, decide whether they are editable from the writeable state of the key. Example 6-1: `if (!gconf_key_is_writable (http_proxy)) gtk_widget_set_sensitive (http_proxy_field, FALSE);`
- Include a section for system administrators in the user guide, listing lockable settings and their GConf keys.
- Explain to the user why a control cannot be edited now, with static text, a tooltip or online help.
- Figure 6-2: a dialog with locked controls.
- Locked settings are still visible and selectable and may be copied to the clipboard.

### Text Entry Fields
- Text entry fields take one or more lines of plain text (GtkEntry single line, GtkTextView multiple lines). Figure 6-3: single and multi-line entry fields.
- Label the field with a text label above it or to its left, in sentence capitalization, with an access key in the label that focuses the field.
- Right-justify the contents of fields used only for numbers, unless the locale demands otherwise; where values are compared in a column, align the right edges of the controls too.
- When the user focuses a field by keyboard, put the cursor at the end of the existing text and highlight the contents (without overwriting the PRIMARY selection), so overtyping and appending are both easy.
- Size fields to the likely size of the input; do not make all fields in a dialog the same width just to line up.
- In an instant-apply window, validate when the field loses focus or the window closes, not after each keypress. Exception: a field with a fixed number of characters (a hexadecimal colour code) validates and applies as soon as that many characters are entered.
- Provide a static text prompt for fields that need a particular format or unit. Figure 6-4: a field with a static text prompt.
- Where possible provide an additional or alternative control that limits input to the valid range: a spin box or slider for a fixed range of integers; a calendar control for a date. Keep the entry field too for expert users. Figure 6-5: a date field with a button that pops up a calendar.
- If a field accepts only keystrokes valid in the task (digits), play the system warning beep on an invalid character; after three invalid characters in a row, display an alert explaining the valid inputs.
- The cursor blink rate is global (XSettings "gtk-cursor-blink" and "gtk-cursor-blink-time"); applications must not alter it; new controls with cursors must respect it.

### 6.4.1. Behavior of Return key
- Return in a dialog normally activates the default button, unless the focused control uses Return itself. Set activates-default to TRUE on most entry fields. A multi-line text view always inserts a new line on Return.
- If a dialog has several fields usually filled in order (Name, Address, Telephone Number), consider activates-default FALSE so Return moves focus to the next control; this prevents closing the window early.
- Do not set the default button until the minimum required information is entered (for example both username and password in a login dialog); meanwhile Return moves focus to the next control, not nothing.
- To activate the default button while a multi-line text view has focus, use Ctrl+Return.
- Note: the toolkit does not move focus on Return when activates-default is FALSE or there is no default button, so implement the focus change yourself.

### 6.4.2. Behavior of Tab key
- Tab in a single-line field moves focus to the next control; in a multi-line field it inserts a tab character. Ctrl+Tab in a multi-line field moves focus to the next control.
- To insert a tab character into a single-line field, use Ctrl+Tab (rarely useful).

### Spin Boxes
- A spin box is a text box for a range of values with two arrow buttons that change the value by a fixed amount. Figure 6-6: a spin box.
- Use spin boxes for numerical input only; use a list or drop-down list for other fixed data sets.
- Use a spin box when the number is meaningful to the user and the valid range is unlimited or fixed at one end only (iterations, a timeout). If the range is fixed at both ends, or the numbers are arbitrary (a volume), use a slider.
- Label above or to the left, sentence capitalization, with an access key.
- Right-justify the contents, unless the locale demands otherwise; align right edges where values are compared in a column.

### Sliders
- A slider selects from a fixed, ordered range, or raises or lowers the current value (horizontal or vertical). Figure 6-7: a simple slider.
- Use a slider when adjusting relative to the current value matters more than an absolute value (a volume), or when controlling the rate of change in real time is useful (RGB sliders with a live preview).
- Label above or to the left, sentence capitalization, with an access key.
- Mark significant values along the length with text or tick marks (left, right and centre on a balance control).
- For ranges of more than about 20 integers, and for floating point ranges, consider a linked text box or spin box. Figure 6-8: sliders with linked spin boxes.

### Buttons
- A button initiates an action when clicked. Figure 6-9: typical buttons in a modal dialog.
- Label every button with an imperative verb in header capitalization (Save, Sort, Update Now), with an access key.
- The result of pressing a button should appear within 1 second (see Feedback).
- Add an ellipsis (...) when the action needs further input (Save As..., Find...). Do not add one to Properties, Preferences or Settings.
- Once a dialog is displayed, do not change the default button from one button to another; adding or removing default status from the same button is allowed.
- If a button can show text, an icon or both, choose at runtime from the user's Menus and Toolbars preference; override it when no suitable icon exists.
- Use no more than one or two different button widths in a window, and the same height for all.
- Do not assign actions to double-clicking or right-clicking a button.
- Make invalid buttons insensitive instead of popping up an error on click.
- In a dialog one button may be the default, shown with a different border and activated by Return, often OK. If pressing it by mistake could lose data, set no default button; do not make Cancel the default instead.
- Do not set the default button until required fields (username and password) are complete.

### Check Boxes
- A check box shows or changes a setting; its two states are a checkmark present or absent in the labelled box. Figure 6-10: a typical group.
- Do not initiate an action on click; in an instant-apply window update the setting at once.
- A click must not change other controls' values; it may sensitise, insensitise, hide or show other controls.
- If a check box controls the sensitivity of other controls, put it immediately above or to the left of them.
- Sentence capitalization for labels (Use custom font).
- Label so both states are clear (Show icons in menus). Where that is hard, use two radio buttons. Figure 6-11: an ambiguous check box (top) versus radio buttons (bottom).
- Give every check box label an access key.
- Mixed state: if a setting is set for some objects of a multiple selection and unset for others, show the mixed state. Figure 6-12: check boxes showing properties of a multiple selection of files (the Readable box is mixed).
- From mixed: first click checks (applies to all selected, when confirmed); second click unchecks (removes from all); third click returns to mixed (restores each object's original value).
- Label a group with a descriptive heading above or to the left.
- Use a frame around the group only if necessary; blank space often works as well with less clutter.
- No more than about eight check boxes under one group heading; split with space, headings or frames, or consider a check box list (and simplify the UI).
- Align groups vertically rather than horizontally; use horizontal or rectangular alignment only if it greatly improves the layout.

### Radio Buttons
- Radio buttons select from a mutually exclusive set; only one in a group is set. Do not use them to start actions. Figure 6-13: a typical group.
- Use only in groups of at least two; for one setting use a check box or two radio buttons.
- Exactly one is set at all times, except when showing a multiple selection, where one or more may be mixed.
- No action on click; update the setting at once in an instant-apply window.
- A click must not affect other controls' values (may sensitise, insensitise, hide, show).
- If a radio button controls sensitivity of other controls, place it immediately to the left of them.
- Sentence capitalization (Switched movement), with an access key.
- Mixed state for a multiple selection: Figure 6-14 shows properties of a multiple selection of shapes. Clicking any radio button sets it and unsets the others, and the group then behaves normally; a mixed state cannot be restored by clicking. Provide a Reset button or equivalent that restores the previous mixed settings without closing the window or cancelling.
- Label a group with a descriptive heading above or to the left.
- Frame only if necessary; blank space often works as well.
- No more than about eight radio buttons under one heading; beyond that consider a single-selection list.
- Align groups vertically rather than horizontally.

### Toggle Buttons
- Toggle buttons look like buttons but show or change a state: set appears "pushed in", unset "popped out". Figure 6-15: a typical group.
- Do not use groups of toggle buttons in dialogs unless space forces it or consistency with a toolbar requires it; check boxes or radio buttons allow more descriptive labels.
- Use only in groups, so they are not mistaken for regular buttons; make the group behave like check boxes or like radio buttons.
- Access key in every label.
- Label a group with a heading above or to the left.
- Frame only if necessary.
- Align horizontally rather than vertically (as on a toolbar).
- Leave no space between toggle buttons in a group.
- Header capitalization for labels (No Wallpaper, Embossed Logo).
- Choose text, icon or both at runtime from the user's Menus and Toolbars setting.
- Use the same text or graphic label whether set or unset.
- Mixed state for a multiple selection. Figure 6-16: toggle buttons showing properties of a multiple selection of shapes.

### Drop-down Lists
- Drop-down lists select from a mutually exclusive set and are functionally equivalent to radio buttons or a single-selection list when space is short. Figure 6-17: a drop-down list closed (left) and open (right).
- Do not use with fewer than three items or more than about ten. For two options use radio buttons or toggle buttons; for more than ten use a list.
- No action on selection; update the setting at once in an instant-apply window.
- Selection must not change other controls' values (may sensitise, insensitise, hide, show).
- Label above or to the left, sentence capitalization, with an access key.
- Sentence capitalization for items (Switched movement).
- Give every item an access key, unique within the whole window or dialog, not just the menu.
- Do not assign shortcut keys to items by default.
- Do not use where a multiple selection may need a mixed state; use radio or toggle buttons.
- Do not use submenus on a drop-down list.
- Normally use radio buttons or a list, which show all options at once. A drop-down list may be preferable when space is short, the options may change over time, or the hidden contents are obvious from the label and selected item (a "Month:" menu showing "January").
- Drop-down lists can replace a group of mutually-exclusive toggle buttons on toolbars.

### Drop-down Combination Boxes
- A combination box joins a text entry field and a drop-down list of predefined values; choosing one fills the field. Figure 6-18: before and after the list opens.
- Use it instead of a list, drop-down list or radio group only when users must be able to enter a value not in the list.
- No action on selection; in an instant-apply window update the setting at once if possible, otherwise when the box loses focus (the typed text may be invalid while typing).
- A typed value not in the list is added to the list when the box loses focus, so it can be selected next time.
- Interpret input case-insensitively (blue, Blue, BLUE stored once) unless the application distinguishes them (usually a bad idea).
- Label above or to the left, sentence capitalization, with an access key.
- Sentence capitalization for list items.

### Scrollbars
- A scrollbar slides the view across an object that does not fit its viewer, along one axis.
- Display scrollbars only when required; if the object fits, draw none (GTK_POLICY_AUTOMATIC).
- Do not use a scrollbar in place of a slider; scrollbars only act on a view they are affixed to.
- Affix to the right side (vertical) or the bottom (horizontal); never top or left.
- Scrollbars span the full length or height of the viewer. Where both appear, the small rectangle in the lower right corner stays blank.
- Scrollbars affect the view in real time, as the user drags or clicks; lag is disconcerting.

### Lists
- A list inspects, manipulates or selects from items, with one or more columns of text, graphics or simple controls. Figure 6-19: a simple two column list.
- Always label a list, above or to the left, sentence capitalization, with an access key.
- Make it large enough to show at least four items without scrolling; for ten or more items increase the minimum.
- In a dialog or utility window, consider making window and list resizable, and restore the size the user last chose.
- Do not use lists with fewer than about five items unless the count may grow; use check boxes, radio buttons or a drop-down list.
- Use column headers only when the list has more than one column, or one column the user may want to re-order. Otherwise they add clutter.
- Always label column headers when used; if the column is too narrow, give a tooltip (also lets assistive technology describe it).
- Consider a check box list for multiple selection (Figure 6-20); then normally set the list itself single-selection.
- For multiple selection show the count in static text below the list (Names selected: 3).
- Consider Select All and Deselect All buttons beside multiple-selection lists.

### 6.14.1. Sortable Lists
- Allow sorting of long or multi-column lists by clicking a column header.
- Show the sorted column with an arrow in its header:

| Sort order | Arrow | Example |
|---|---|---|
| Natural | Down | Alphabetical; smallest number first; earliest date first; checked items first |
| Reverse | Up | Reverse alphabetical; largest number first; most recent date first; unchecked items first |

- Clicking an unsorted header sorts in natural order (down arrow); clicking a header in natural order re-sorts in reverse (up arrow).
- Un-sorting (for example to show items in the order added): clicking a column in reverse order un-sorts it and removes the arrow. Usually better: add a column (such as a sequence number) the user can sort normally.

### Trees
- A tree inspects, manipulates or selects from a hierarchical list, with one or more columns. Use with care: novice and some intermediate users struggle with trees; consider the Nautilus list or icon view, or hierarchical browser lists. Figure 6-21: a tree with one level.
- Always label a tree, above or to the left, sentence capitalization, with an access key.
- Column headers only when more than one column, or one column the user may re-order (rarely).
- Always label column headers; use a tooltip if too narrow.
- Consider a check box tree for multiple selection (Figure 6-22); the tree itself is normally single-selection.
- Show the number selected in static text below the tree (Names selected: 3).
- Consider Select All and Deselect All buttons where appropriate.

### 6.15.1. Sortable Trees
- As with lists, long or multi-column trees may be sortable; follow the list sorting rules.

### Tabbed Notebooks
- A notebook presents related information in one window without showing it all at once, like divider tabs. Figure 6-23: a notebook with three tabs.
- If you cannot see all tabs without scrolling or multiple rows, there are too many; use a list control. With more than about six tabs use a list control, placed on the left with the dynamic portion of the window immediately to its right (Figure 6-25).
- Label tabs in header capitalization with nouns, not verbs (Font, Alignment); keep labels a similar length.
- Do not assign access keys to tab labels (conflicts with controls on pages and with translation); do assign access keys to every other control on each page.
- Do not let controls on one page affect controls on another page.
- A control that affects one page goes on that page; one that affects every page goes outside the notebook, beside the OK and Cancel buttons.
- Make tab widths proportional to label widths, not all equal. Figure 6-24: fixed and proportional width tabs (proportional preferred).
- Do not use larger spacing around controls on emptier pages and do not centre controls on a page.
- If tab labels include icons, show them per the user's Menus and Toolbars preference; always show the text.

### 6.16.1. Status Indicators
- In tabbed windows (such as preferences) a tab may show status: a page still loading or loaded, a new message in a conversation, an unsaved document.
- The indicator should be an icon directly to the left of the tab label; the label colour may also change. Do not rely on a different colour scheme alone.

### Progress Bars
- Progress bars show task progress and are important feedback. Two main types: measured and indeterminate (bouncing). There are three types of measured bar in this guide's sections.
- Always use a measured bar when the task length can be predicted precisely or approximately; otherwise an indeterminate indicator or a checklist window.
- A measured bar measures the whole operation's time or work, not one step; exception: the current step's bar in a progress checklist.

### 6.17.1. Time-remaining Progress Indicator
- A bar whose length shows how much time remains, with text stating the time remaining. The most useful type. Figure 6-26.
- Use when showing an initial estimate and periodic updates; updated estimates may be greater than before.

### 6.17.2. Typical-time Progress Indicator
- A bar showing time remaining if the operation takes as long as usual; less precise than time-remaining but better than indeterminate. Figure 6-27.
- If the application overestimates the completed work, the bar may read "almost complete" until the end; if it underestimates, fill the remainder on completion.

### 6.17.3. Indeterminate-progress indicator
- An animated bar (a "throbber") showing only that an operation is ongoing; the least precise. Figure 6-28: the slider moves left to right and back.
- Use only for operations whose duration cannot be estimated at all.

### Statusbars
- A statusbar is an area at the bottom of a window for brief status. Figure 6-29: a simple statusbar.
- Only in application or document windows; not in dialogs, alerts or other secondary windows.
- Only along the bottom of a window.
- Only non-critical information: general document or application information (connection status, document size); the task in progress ("Hold Shift to extend the selection"); background progress ("Sending to printer", "Printing page 10 of 20", "Printing Complete"); a description of what is under the pointer ("Drop files here to upload them"). It sits in peripheral vision and can be turned off (View > Status Bar).
- When there is nothing to report, leave the panel blank instead of "Ready".
- Interactive areas: inlaid appearance for areas that respond to double-click, flat appearance for non-interactive areas. Figure 6-30. Double-click must not offer anything not available from the menu bar or other accessible means.
- Resizeable windows: provide a drag handle in the bottom right corner of the statusbar.

### Frames and Separators
- A frame is a titled box that groups controls; a separator is a single horizontal or vertical line dividing a window.
- Bordered frames add visual noise and slow scanning. Use frames without borders, bold labels and indented contents with good spacing. Figure 6-31: preferred (bold labels, spacing, indentation). Figure 6-32: traditional bordered frames (deprecated).
- Before adding a bordered frame or separator, consider whether space alone can separate the groups. Do not use them to compensate for poor layout or alignment.
- Do not mix framed and unframed groups in one window.
- Do not nest frames.
- If all items in a group are disabled, disable the group title too.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| g30-06-01 | Use standard controls and keep their standard behaviour so users can predict outcomes | adopt | | principles, interaction |
| g30-06-02 | Do not call controls "widgets" in the interface or documentation | adopt | | writing |
| g30-06-03 | Make a control insensitive (dimmed, not focusable, still announced by assistive technology) rather than hiding it | adapt | Disabled uses `aria-disabled` and a dimmed token pair; the control stays in the tab order only if it needs an explanation | interaction, accessibility |
| g30-06-04 | Say why a locked or unavailable control cannot be edited, in static text, a tooltip or help | adapt | A hint line under the control or a tooltip; the value stays selectable and copyable | text-field, tooltip |
| g30-06-05 | GConf key write-access locking and an administrator section in the user guide | leave | outside the desktop-only scope: GConf and GTK programming interfaces | - |
| g30-06-06 | Label a text field above or to its left in sentence case with an access key | adapt | Label above the field in sentence case; web access keys only where the app defines shortcuts | text-field, form |
| g30-06-07 | Right-justify numeric fields and spin boxes; align right edges when values are compared in a column | adopt | Numeric inputs use right text alignment and tabular figures | text-field, data-table |
| g30-06-08 | On keyboard focus into a field put the caret at the end and select the contents | adapt | Select-all on tab-focus only; a click places the caret where clicked | text-field |
| g30-06-09 | Size fields to the likely input; do not equalise widths | adopt | Field width tokens by expected length | text-field, form |
| g30-06-10 | Validate on blur or close, not each keypress; fixed-length input applies when complete | adopt | | text-field, form |
| g30-06-11 | Show a static prompt for a required format or unit | adopt | Hint text or a unit suffix beside the field | text-field |
| g30-06-12 | Offer a constrained control (spin box, slider, calendar) alongside or instead of free text for ranged input | adopt | | text-field, select |
| g30-06-13 | Warn on an invalid keystroke: system beep, and after three in a row an alert listing valid inputs | adapt | No beep; show an inline message naming the valid inputs after three rejected characters | text-field, inline-message |
| g30-06-14 | Respect the system cursor blink rate; do not alter it | adopt | Use the browser caret; never restyle its blink | text-field |
| g30-06-15 | Return activates the dialog default button except where the control uses Return; in multi-step entry Return moves focus on | adopt | | popover-dialog, form |
| g30-06-16 | Set no default button until the minimum required fields are filled | adopt | Primary button stays disabled until the form is valid | form, button |
| g30-06-17 | Ctrl+Return activates the default button from a multi-line field | adapt | Primary modifier plus Return (Command on macOS) | text-field, interaction |
| g30-06-18 | Tab moves out of single-line fields and inserts a tab in multi-line ones; Ctrl+Tab moves out of multi-line | adapt | Tab always moves focus; Escape then Tab for multi-line editors that capture it | text-field, accessibility |
| g30-06-19 | Use a spin box for meaningful numbers with an open or one-ended range; use a slider when both ends are fixed or the number is arbitrary | adapt | Spin box becomes a numeric field with a stepper pair; slider as drawn | text-field, select |
| g30-06-20 | Use a slider for relative adjustment or live-preview control; mark significant values with ticks or text | adopt | | select |
| g30-06-21 | For slider ranges over about 20 integers or floats, link a text or spin box to the slider | adopt | | select, text-field |
| g30-06-22 | Label buttons with imperative verbs in header capitalization | adapt | Imperative verb, sentence case (Apple says title style for buttons; this system's writing rule is sentence case) | button, writing |
| g30-06-23 | Show a button's result within 1 second | adopt | | progress, button |
| g30-06-24 | Add an ellipsis when a button needs more input; none for Properties, Preferences or Settings | adopt | Matches Apple: trailing ellipsis when the action opens another window or needs input | button, menu |
| g30-06-25 | Never move the default from one button to another in a displayed dialog | adopt | | popover-dialog, button |
| g30-06-26 | Choose icon, text or both from the user's toolbar preference | leave | outside the desktop-only scope: a GNOME desktop preference that a web design system does not read | - |
| g30-06-27 | Use at most one or two button widths in a window, all the same height | adapt | Buttons share one height token; width follows the label with a minimum width token | button, spacing |
| g30-06-28 | No actions on double-click or right-click of a button | adopt | | button, interaction |
| g30-06-29 | Make invalid buttons insensitive rather than showing an error on click | adapt | Disabled with a visible reason nearby, never an error on click | button, inline-message |
| g30-06-30 | With a data-losing default, set no default button, and never make Cancel the default | adapt | Destructive confirmation dialogs have no default-focused destructive button; focus goes to the safe action | popover-dialog, button |
| g30-06-31 | A check box shows a setting and starts no action; in instant apply it updates at once | adopt | | checkbox-radio |
| g30-06-32 | A check box click must not change other controls' values; it may enable, disable, show or hide them | adopt | | checkbox-radio |
| g30-06-33 | Place a check box immediately above or left of the controls it enables | adopt | | checkbox-radio, form |
| g30-06-34 | Check box labels are sentence case and make both states clear; if not, use two radio buttons | adopt | | checkbox-radio, writing |
| g30-06-35 | Give every check box label an access key | adapt | Only where the app defines keyboard shortcuts; the label is always clickable | checkbox-radio, accessibility |
| g30-06-36 | Show a mixed state for a partly-set multiple selection; clicks cycle checked, unchecked, mixed | adapt | Mixed is a dash mark (shape, not colour); mixed on a checkbox only, never a radio (Apple: reference/components/checkbox-radio.md) | checkbox-radio |
| g30-06-37 | Label a group of check boxes with a heading above or to its left | adopt | | checkbox-radio, form |
| g30-06-38 | Frame a group only if needed; blank space often works | adopt | Group with space and a heading, no border | checkbox-radio, form |
| g30-06-39 | No more than about eight check boxes per group heading | adopt | | checkbox-radio |
| g30-06-40 | Align check box groups vertically rather than horizontally | adopt | | checkbox-radio, layout |
| g30-06-41 | Radio buttons only in groups of two or more, exactly one set at all times | adopt | | checkbox-radio |
| g30-06-42 | A radio button starts no action and changes no other control's value; in instant apply it updates at once | adopt | | checkbox-radio |
| g30-06-43 | Place a radio button immediately left of the controls it enables | adopt | | checkbox-radio, form |
| g30-06-44 | Radio labels are sentence case with an access key | adapt | Sentence case; access key only where the app defines shortcuts | checkbox-radio |
| g30-06-45 | Mixed radio state for a multiple selection, with a Reset button to restore mixed settings | adapt | Apple: reference/components/checkbox-radio.md: mixed state is for a parent checkbox only; show a "Mixed values" note and a Reset button instead of a mixed radio | checkbox-radio, form |
| g30-06-46 | Label a radio group with a heading, frame only if needed, no more than about eight, align vertically | adopt | A single-selection list above about eight | checkbox-radio |
| g30-06-47 | Avoid toggle button groups in dialogs; prefer check boxes or radio buttons | adopt | | button, checkbox-radio |
| g30-06-48 | Toggle buttons only in groups, with no gap between them, aligned horizontally | adapt | A segmented group with shared edges; pressed state shown by fill and a check mark, not colour alone | button, tabs |
| g30-06-49 | Toggle buttons use header capitalization and the same label when set or unset | adapt | Sentence case; one label, state shown by the pressed look | button, writing |
| g30-06-50 | Choose icon or text for toggle buttons from the user's toolbar preference | leave | outside the desktop-only scope: a GNOME desktop preference | - |
| g30-06-51 | Drop-down lists hold three to about ten items; two use radio buttons, more than ten a list | adopt | | select |
| g30-06-52 | A drop-down list starts no action and changes no other control's value; instant apply updates at once | adopt | | select |
| g30-06-53 | Label a drop-down list above or left, sentence case; items sentence case | adopt | | select, writing |
| g30-06-54 | Give each drop-down item an access key unique in the window; no default shortcut keys on items | leave | outside the desktop-only scope: access keys on web select options are not a browser feature | - |
| g30-06-55 | No drop-down list for a multiple-selection property (it has no mixed state) | adopt | | select |
| g30-06-56 | No submenus on a drop-down list | adopt | | select, menu |
| g30-06-57 | Prefer radio buttons or a list; use a drop-down when space is short, options change, or the label makes the hidden items obvious | adopt | | select |
| g30-06-58 | A drop-down list can replace a group of exclusive toggle buttons on a toolbar | adopt | | select, top-bar |
| g30-06-59 | Use a combination box only when users must be able to enter a value outside the list | adopt | | text-field, select |
| g30-06-60 | A combination box starts no action; apply on selection if possible, otherwise on blur | adopt | | text-field |
| g30-06-61 | Add a typed value to the combination list on blur; match case-insensitively | adapt | Apple wins (reference/components/text-field.md: a typed custom value is not added to the list): match case-insensitively, keep the list fixed and show the typed value in the field | text-field |
| g30-06-62 | Combination box label above or left in sentence case; items sentence case | adopt | | text-field, writing |
| g30-06-63 | Show scrollbars only when required | adopt | | layout |
| g30-06-64 | Scrollbars act only on the view they are affixed to, not as a slider | adopt | | layout |
| g30-06-65 | Scrollbars go on the right (vertical) or bottom (horizontal), full length, never top or left | adopt | Corner square between two bars stays blank | layout |
| g30-06-66 | Scrollbars change the view in real time | adopt | | layout, interaction |
| g30-06-67 | Always label a list, above or left, sentence case | adopt | | data-table, form |
| g30-06-68 | Size a list to show at least four items, more for ten or more | adopt | | data-table |
| g30-06-69 | Resizable list dialog remembers the size the user chose | adapt | Remember panel width and list height per user | panel, popover-dialog |
| g30-06-70 | Avoid lists of fewer than about five items; use check boxes, radios or a drop-down | adopt | | select, checkbox-radio |
| g30-06-71 | Column headers only for multi-column lists or when re-ordering is useful; always labelled, tooltip if narrow | adopt | | data-table, tooltip |
| g30-06-72 | Check box list for multiple selection; show a "Names selected: 3" count; Select All and Deselect All | adopt | | data-table, checkbox-radio |
| g30-06-73 | Sort by clicking a column header; down arrow for natural order, up arrow for reverse | adapt | Arrow glyph in the header plus the word "sorted ascending" for assistive technology; not colour alone | data-table |
| g30-06-74 | A third click on a reverse-sorted column un-sorts it; usually add a sequence column instead | adopt | | data-table |
| g30-06-75 | Use trees with care; consider list or icon views for novice users | adopt | | data-table |
| g30-06-76 | Tree labelling, headers, check box trees, selection counts and Select All follow the list rules | adopt | | data-table |
| g30-06-77 | Expanding and collapsing tree nodes with an expander | leave | Dawid's rule: no chevrons for expand and collapse: clicking the row opens or closes the node; no triangle, chevron or +/- box | - |
| g30-06-78 | Trees are sortable by the list rules | adopt | | data-table |
| g30-06-79 | Notebook tabs: not too many (about six at most); beyond that use a list on the left | adopt | A left nav list replaces tabs above about six | tabs, nav-item |
| g30-06-80 | Tab labels are nouns in header capitalization, similar lengths | adapt | Nouns in sentence case | tabs, writing |
| g30-06-81 | No access keys on tab labels; give every other control on each page one | adapt | Tabs use arrow-key navigation (no mnemonics) | tabs, accessibility |
| g30-06-82 | Controls on one tab must not affect another tab; shared controls sit outside the notebook beside OK and Cancel | adopt | | tabs, form |
| g30-06-83 | Tab widths proportional to labels, not fixed | adopt | | tabs |
| g30-06-84 | Do not enlarge spacing or centre controls on emptier tab pages | adopt | | tabs, spacing |
| g30-06-85 | If tab labels carry icons, text always shows | adopt | | tabs, icons |
| g30-06-86 | Tab status indicator: an icon left of the label, never colour alone | adopt | Icon plus word (for example "Unsaved") plus colour | tabs, status-label |
| g30-06-87 | Use a measured progress bar when length can be predicted, otherwise indeterminate or a checklist | adopt | | progress |
| g30-06-88 | A measured bar covers the whole operation, not one step (except a checklist step's own bar) | adopt | | progress |
| g30-06-89 | Time-remaining bar with text of the time left; estimates may grow | adopt | | progress |
| g30-06-90 | Typical-time bar: "almost complete" if overestimated, fill at the end if underestimated | adapt | Use a determinate bar with a "Nearly done" label; never leave a full bar waiting | progress |
| g30-06-91 | Indeterminate bar only when duration cannot be estimated at all | adopt | | progress |
| g30-06-92 | Statusbar only in application or document windows, never dialogs, alerts or secondary windows | adopt | | app-shell |
| g30-06-93 | Statusbar only along the bottom of a window | adopt | | app-shell |
| g30-06-94 | Statusbar holds only non-critical information (document info, current task hint, background progress, description under the pointer) | adopt | | app-shell |
| g30-06-95 | Leave the status area blank instead of "Ready" | adopt | | app-shell |
| g30-06-96 | Inlaid appearance for double-click areas, flat for inert areas; double-click offers nothing absent elsewhere | adapt | Interactive status areas are buttons with a visible border and hover fill, flat text otherwise; no inlaid bevel | app-shell, button |
| g30-06-97 | Provide a drag handle in the statusbar's bottom right corner of a resizeable window | leave | outside the desktop-only scope: a native window resize grip; the web window is resized by the browser | - |
| g30-06-98 | Group with borderless frames: bold labels, spacing and indentation; no bordered frames | adapt | A heading in the label weight token plus space; no coloured left border | form, panel, divider |
| g30-06-99 | Do not add frames or separators to compensate for poor layout or alignment | adopt | | layout, divider |
| g30-06-100 | Do not mix framed and unframed groups, and do not nest frames | adopt | | panel, divider |
| g30-06-101 | Disable the group title when all items in the group are disabled | adopt | | form |
