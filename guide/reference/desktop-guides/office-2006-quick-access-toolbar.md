---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: 2007 Microsoft Office System User Interface Design Guidelines: Quick Access Toolbar (Required)
document: office-2006
chapters:
  - Quick Access Toolbar (Required)
source: https://aresluna.org/ui-style-guides/Windows%20Office/2007%20Microsoft%20Office%20System%20User%20Interface%20Design%20Guidelines%20(2006).pdf
pages: PDF pages 49-54 (printed pages 49-54)
read: in full
---

# Quick Access Toolbar (Required) (Office 2007 UI guidelines)

## What it covers
The Quick Access Toolbar holds the controls that must always be quickly available, whichever Ribbon tab is selected, and
users can add any control to it. The chapter covers Displaying the Quick Access Toolbar, Customizing the Quick Access
Toolbar, Displaying Many Controls in the Quick Access Toolbar and Best Practices for the Quick Access Toolbar.

## Principles
- It is the single place for controls that must always be quickly available.
- Users can customise it to fit their working style.
- Its contents never change by themselves.

## Rules and values
### Requirements for Quick Access Toolbar
- MUST be implemented if Application Menu, Ribbon, Tab, Groups, Controls, Ribbon Resizing, Visual Appearance or Keyboard
  Access is.
- Figure 49.1: the Quick Access Toolbar above the tabs, at the left.

### Displaying the Quick Access Toolbar
- It MUST be displayed above the tabs and left aligned when the application first starts.
- Its height MUST be no taller than needed for one 16 x 16 pixel icon at 96 dpi.
- It MUST show only one row of controls, never more.
- It MUST always be displayed, whichever tab is selected.
- Its controls MUST NOT change when different tabs or different document objects are selected.
- Controls MUST NOT appear or disappear on it automatically.
- Its controls MUST support the control states from the Controls chapter. Example: Undo MUST use the disabled state when
  its activation criteria are not met. (Figure: Undo disabled.)
- It MUST be able to display every control type the Ribbon can: buttons, menus, split buttons, combo boxes, Galleries,
  spinner controls and check boxes, and more.
- Its controls MUST be no taller than the toolbar: roughly 22 pixels at 96 dpi.
- Text labels SHOULD NOT be displayed for its controls.
- Users MUST NOT be able to resize it.
- It MUST be displayed while the Ribbon is minimized. (Figure: the toolbar with the Ribbon minimized.)
- Right-clicking anywhere on the Ribbon SHOULD offer "Show Quick Access Toolbar Below the Ribbon". (Figure: the menu
  option.)
- Choosing it SHOULD show the toolbar below the Ribbon. (Figure: the toolbar below the Ribbon.)
- Below the Ribbon, it MUST extend the entire length of the window.
- Below the Ribbon, its height MUST be no taller than one row of small controls with 16 x 16 pixel icons at 96 dpi.
- Below the Ribbon, it MUST show one row of controls only.
- If it was below the Ribbon when the application closed, it MUST be below the Ribbon when the application next opens.

### Customizing the Quick Access Toolbar
Users SHOULD be able to customise the toolbar. These requirements are REQUIRED if customisation is implemented.
- A dropdown arrow MUST be shown on the right side of the toolbar. Clicking it MUST display the "Customize Quick Access
  Toolbar" menu, which MUST list controls users often add. (Figure: the menu's options.)
- Right-clicking any Ribbon control MUST offer "Add to Quick Access Toolbar", which MUST add the control. (Figure: the
  option in the right-click menu.)
- Right-clicking any group label MUST offer to add the whole group. A group added MUST appear as a small button control.
- Clicking the group control on the toolbar MUST show the whole group in the layout it would have if collapsed in the
  Ribbon. (Figure: the Font group layout after clicking the Font group icon.)

### Displaying Many Controls in the Quick Access Toolbar
- When the window is too narrow for all controls on one row, a right-pointing double arrow MUST appear on the right of
  the toolbar. (Figure: the double arrow.)
- Clicking it MUST show an overflow toolbar with the controls that do not fit. (Figure: the overflow toolbar.)

### Best Practices for the Quick Access Toolbar
- By default, show only the controls users need most often.
- More than five controls SHOULD NOT be shown by default.
- More than ten controls SHOULD NOT be in the Customize Quick Access Toolbar menu.
- The menu SHOULD include a "More Controls..." option that opens a dialog box where users can add any control in the
  application.
- The menu SHOULD include "Show Below the Ribbon" and "Minimize the Ribbon".

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| o06-05-01 | A single always-available toolbar for controls needed whichever tab is selected | adopt | A top-bar action strip that does not change with the tab | top-bar, tool-page |
| o06-05-02 | It is above the tabs and left aligned by default | adopt | | top-bar |
| o06-05-03 | Its height fits one 16 px icon (about 22 px at 96 dpi) | adapt | One compact toolbar height token, sized for 16 px icons | spacing, top-bar |
| o06-05-04 | One row only | adopt | | top-bar |
| o06-05-05 | Always shown, whichever tab is selected | adopt | | top-bar |
| o06-05-06 | Its controls never change with tab or document selection | adopt | | top-bar, interaction |
| o06-05-07 | Controls never appear or disappear automatically | adopt | | interaction |
| o06-05-08 | Its controls show the standard control states, for example Undo disabled when nothing can be undone | adopt | | button, interaction |
| o06-05-09 | It can hold every control type the Ribbon holds | adopt | | top-bar, button |
| o06-05-10 | Controls are no taller than the toolbar, about 22 px | adapt | Same toolbar height token | spacing, button |
| o06-05-11 | No text labels on its controls | adapt | Icon buttons with an accessible name and a tooltip | button, tooltip, accessibility |
| o06-05-12 | Users cannot resize it | adopt | | top-bar |
| o06-05-13 | It stays visible while the Ribbon is minimised | adopt | | top-bar |
| o06-05-14 | Right-click on the Ribbon offers "Show Quick Access Toolbar Below the Ribbon" | adapt | A visible menu item in the customise menu, not only a hidden right-click | menu |
| o06-05-15 | Choosing it moves the toolbar below the Ribbon | adopt | | top-bar |
| o06-05-16 | Below the Ribbon it spans the full window length | adopt | | top-bar, layout |
| o06-05-17 | Below the Ribbon its height is one row of small controls | adopt | | top-bar |
| o06-05-18 | Below the Ribbon it still has one row | adopt | | top-bar |
| o06-05-19 | The toolbar's position is remembered between sessions | adopt | | top-bar, interaction |
| o06-05-20 | A dropdown arrow on the right opens "Customize Quick Access Toolbar", listing frequent additions | adopt | A menu button at the right end of the toolbar | menu, top-bar |
| o06-05-21 | Right-click on a Ribbon control offers "Add to Quick Access Toolbar" | adapt | A visible menu item on the control's overflow menu as well as the right-click | menu |
| o06-05-22 | Right-click on a group label offers to add the whole group, shown as a small button | adopt | | menu, top-bar |
| o06-05-23 | Clicking the group button shows the group in its collapsed-panel layout | adopt | | popover-dialog |
| o06-05-24 | A double arrow appears when the toolbar overflows the window width | leave | outside the desktop-only scope: widths other than 1440 | - |
| o06-05-25 | Clicking it opens an overflow toolbar with the controls that do not fit | adapt | An overflow menu button, used only when the toolbar exceeds its container | menu, top-bar |
| o06-05-26 | Show by default only the most needed controls | adopt | | principles, top-bar |
| o06-05-27 | No more than five controls by default | adopt | | top-bar |
| o06-05-28 | No more than ten controls in the customise menu | adopt | | menu |
| o06-05-29 | The customise menu has a "More Controls..." item opening a dialog to add any control | adopt | | menu, popover-dialog |
| o06-05-30 | The customise menu includes "Show Below the Ribbon" and "Minimize the Ribbon" | adopt | | menu |
