---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: 2007 Microsoft Office System User Interface Design Guidelines: Controls (Required)
document: office-2006
chapters:
  - Controls (Required)
source: https://aresluna.org/ui-style-guides/Windows%20Office/2007%20Microsoft%20Office%20System%20User%20Interface%20Design%20Guidelines%20(2006).pdf
pages: PDF pages 28-34 (printed pages 28-34)
read: in full
---

# Controls (Required) (Office 2007 UI guidelines)

## What it covers
This chapter says which controls the Ribbon shows and how they are laid out, labelled and behave. A mix of large and
small controls, organised in groups, shows the relative importance and relationship of controls. Its sections are
Requirements for Controls, Displaying Controls, Control Layouts, Control Labels, Control Behaviors and Best Practices
for Controls.

## Principles
- Large and small controls in groups convey importance and relationship, so users can browse the Ribbon and discover
  new features.
- A control's label does not change; the control toggles using its normal and selected states.
- A control that cannot be used is disabled, not hidden.

## Rules and values
### Requirements for Controls
- MUST be implemented if Application Menu, Ribbon, Tab, Groups, Ribbon Resizing, Quick Access Toolbar, Visual Appearance
  or Keyboard Access is.
- Figure 28.1: a Ribbon group showing large and small controls together.

### Displaying Controls
- The Ribbon MUST be able to display buttons, split buttons, combo boxes, Galleries, menus, spinners and check boxes, and
  is not limited to these.
- Custom controls SHOULD be consistent with the overall visual appearance and behaviour of the interface. Standard
  Windows controls on the Ribbon MUST follow the Windows XP or Windows Vista theme. Windows 95 ("classic style")
  controls MUST NOT be displayed on the Ribbon.
- The Ribbon MUST be able to display text labels for all types of controls.
- Controls MUST NOT appear or disappear on the Ribbon as a result of selection in the document.
- Text labels for controls MUST NOT change. The control MUST toggle on and off using the normal and selected states.
- Controls MUST be disabled (grayed out) if the criteria for activating them are not met.
- Both the menu and button part of a split button MUST be disabled on the Ribbon if all items in its menu are inactive.

### Control Layouts
- The Ribbon MUST be able to show large and small versions of controls in the same group. The large version SHOULD use
  32x32 pixel icons at 96 dpi; the small version SHOULD use 16x16 pixel icons at 96 dpi. (Figure: a large Paste control
  and small Cut, Copy and Format Painter controls.)
- The Ribbon MUST be able to show several control types in one group. (Figure: combo boxes, split buttons and small
  buttons in the same group.)
- The Ribbon MUST be able to show three vertically stacked small controls.
- The Ribbon MUST be able to show two vertically distributed controls. (Figure: Previous and Next spread over the full
  height.)
- The Ribbon MUST be able to top-align two small controls. (Figure: Add Text and Update Table aligned to the top, not
  distributed.)
- The Ribbon MUST be able to show a button group of controls within a group. (Figure: Bold, Italic and Underline as one
  button group.)

### Control Labels
- The Ribbon MUST be able to display text labels for all controls.
- Large controls MUST contain text labels; they MUST NOT appear without them. Only small controls MAY appear without
  text labels.
- Text labels for Ribbon controls MUST NOT use ellipses to show that a dialog box will open. (Figure: "Hyperlink" has no
  ellipsis though it opens a dialog.)
- Text labels MUST be centred below the icon of large controls and SHOULD use two lines when needed to keep the control
  as narrow as possible. (Figure: "Page Number" on two lines.)
- Text labels MUST be to the right of the icon of small controls. Labels of vertically stacked small controls MUST be
  left aligned. (Figure: Find, Replace and Select left aligned.)
- Menus and split buttons MUST have a dropdown arrow. For large controls with a one-line label, the arrow MUST be
  centred below the label. (Figure: arrows under Margins, Orientation, Size and Columns.)
- For large menus and split buttons with a two-line label, the dropdown arrow MUST be in line with the second line of
  text. (Figure: the arrow in line with the second line of "Table of Contents".)
- Text labels for small controls MUST NOT use two lines. (Figure: "Update Table" on one line.)
- Six control states SHOULD be represented: disabled, normal, hover, pressed, selected, hover selected.

| Control state | Description |
|---|---|
| Disabled | Displayed when the control is inactive. |
| Normal | Displayed when the control is active and the pointer is not over it. |
| Hover | Displayed when the pointer is over the control. |
| Pressed | Displayed while the left mouse button is held down. |
| Selected | Displayed when a control is selected; also called "depressed" for toggle buttons. |
| Hover Selected | Displayed when the pointer is over a selected control. |

### Control Behaviors
- For large split buttons, clicking the icon MUST always run the control's default action (the first menu item or the
  most recently used one). Clicking the text label with the dropdown arrow MUST always display the menu. (Figure: the two
  parts of the Paste split button.)

### Best Practices for Controls
- Controls SHOULD exist on only one tab and SHOULD NOT repeat across tabs where possible.
- Text labels SHOULD be used wherever possible to describe the control.
- Labels SHOULD be as short as possible, to keep the control and its group narrow.
- Large and small controls SHOULD convey relative importance or frequency of use inside a group. Example: Margins is used
  more than the other controls in the Page Setup group, so it is a large control and the rest are small. (Figure: Margins
  large, the others small.)
- For small split buttons, the text label SHOULD go with the more used part. If the button part is used most, the label
  goes with the icon for a large target; if the menu part is used most, the label goes with the dropdown arrow. (Figure:
  the label is with the icon in Reject, with the arrow in Shape Fill.)

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| o06-03-01 | The command area can host buttons, split buttons, combo boxes, galleries, menus, spinners and check boxes | adopt | Button, select, menu and checkbox components | button, select, menu, checkbox-radio |
| o06-03-02 | Custom controls match the look and behaviour of the rest | adopt | | principles |
| o06-03-03 | Standard controls follow the Windows XP or Vista theme; no classic-style controls | adapt | Every control uses the `c-*` classes and tokens; no unstyled browser defaults | button, interaction |
| o06-03-04 | Every control type can show a text label | adopt | | button, writing |
| o06-03-05 | Controls do not appear or disappear with document selection | adopt | | interaction |
| o06-03-06 | A label never changes; the control toggles through normal and selected | adopt | A toggle keeps its label and shows a selected state | button, interaction |
| o06-03-07 | A control is disabled when its conditions are unmet | adopt | Disabled state with the reason in a tooltip | button, tooltip |
| o06-03-08 | A split button is disabled in both parts if all its items are inactive | adopt | | button, menu |
| o06-03-09 | Large and small versions of a control can share a group; large 32x32, small 16x16 at 96 dpi | adapt | Two icon sizes from the icon scale: 32 px and 16 px | icons, button |
| o06-03-10 | Several control types can share one group | adopt | | tool-page |
| o06-03-11 | Three small controls can stack vertically | adopt | | layout |
| o06-03-12 | Two controls can be distributed over the full height | adopt | | layout |
| o06-03-13 | Two small controls can be top aligned | adopt | | layout |
| o06-03-14 | A button group of related controls can sit inside a group | adopt | A segmented set of toggle buttons | button |
| o06-03-15 | Large controls always have a text label | adopt | | button |
| o06-03-16 | Only small controls may go without a label | adapt | An icon-only control needs an accessible name and a tooltip | button, accessibility, tooltip |
| o06-03-17 | Ribbon labels do not use an ellipsis for controls that open a dialog | leave | Apple says otherwise: reference/apple-desktop/2014-menus.md: an ellipsis marks an item that opens a dialog or window needing more input (2014-menus-15) | - |
| o06-03-18 | A large control's label is centred below its icon and wraps to two lines to stay narrow | adopt | | button, typography |
| o06-03-19 | A small control's label is to the right of its icon and left aligned when stacked | adopt | | button, layout |
| o06-03-20 | Menus and split buttons carry a dropdown arrow; centred under a one-line large label | adapt | A small down arrow icon on the menu trigger; arrow glyph only on menu and select triggers, not for expand and collapse | menu, button, icons |
| o06-03-21 | The arrow sits in line with the second line of a two-line large label | adapt | Arrow after the last line of the label | menu, button |
| o06-03-22 | Small control labels never use two lines | adopt | | button |
| o06-03-23 | Six control states: disabled, normal, hover, pressed, selected, hover selected | adopt | Plus a focus ring token for keyboard focus | interaction, button |
| o06-03-24 | On a large split button the icon runs the default action; the label and arrow open the menu | adapt | The main part runs the default (last used or first) action; the arrow part opens the menu | button, menu |
| o06-03-25 | A control exists on one tab only | adopt | | tabs |
| o06-03-26 | Use text labels wherever possible | adopt | | button, writing |
| o06-03-27 | Keep labels as short as possible | adopt | | writing |
| o06-03-28 | Use large and small sizes to show importance or frequency inside a group | adopt | | button, layout |
| o06-03-29 | On a small split button the label goes with the more used part, for a larger target | adopt | | button, interaction |
