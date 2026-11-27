---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: 2007 Microsoft Office System User Interface Design Guidelines: Application Menu (Required)
document: office-2006
chapters:
  - Application Menu (Required)
source: https://aresluna.org/ui-style-guides/Windows%20Office/2007%20Microsoft%20Office%20System%20User%20Interface%20Design%20Guidelines%20(2006).pdf
pages: PDF pages 11-16 (printed pages 11-16)
read: in full
---

# Application Menu (Required) (Office 2007 UI guidelines)

## What it covers
The Application Menu opens from the Application Button in the upper-left corner of the window. It holds actions on the
whole document (New, Open, Save, Print, Send, Close), a list of recent documents, application options and exit. The
chapter gives the requirements for the menu in two sections: Displaying the Application Menu, and Application Menu
Controls. It must be implemented if any of Ribbon, Tabs, Groups, Controls, Ribbon Resizing, Quick Access Toolbar, Visual
Appearance or Keyboard Access is.

## Principles
- Document-wide actions live in one place, the Application Menu, not in the Ribbon.
- All figures in the document are for illustration only.

## Rules and values
### Requirements for the Application Menu
- MUST be implemented if any of these is: Ribbon, Tabs, Groups, Controls, Ribbon Resizing, Quick Access Toolbar, Visual
  Appearance, Keyboard Access.
- Figure 11.1: the Application Button in the upper-left corner with the open menu: a left pane of commands and a right
  pane of recent documents.

### Displaying the Application Menu
- The Application Button MUST be displayed in the upper-left corner of the application window.
- The Application Button MUST NOT be part of the Ribbon tabs or the Quick Access Toolbar.
- Clicking the Application Button MUST display the Application Menu.
- The menu MUST display controls for actions on the entire document, like New, Open, Save, Save As, Print, Send and
  Close.
- The menu MUST have two vertical panes.
- The left pane MUST be able to display controls for actions on the entire document.
- The right pane SHOULD display a list of recent documents, if applicable.
- The menu's width SHOULD be fixed. It SHOULD NOT change when the length of file names in the recent documents changes.
- The menu's height MUST be no larger than the controls need. Empty space MUST NOT show at the bottom of the left pane.
- Vertical scrollbars MUST NOT be displayed for either pane.

### Application Menu Controls
- The menu MUST be able to display four types of controls: menus, galleries, split buttons and buttons.
- It is NOT REQUIRED to display all four types if they are not applicable.
- Menu controls SHOULD open automatically when the pointer hovers over the menu anchor for more than 300 ms. (Figure:
  the "Send a copy of the document to other people" items appear when the pointer rests on the Send anchor for more than
  300 ms.)
- Menu items MUST be displayed over the right pane of the Application Menu.
- Menu items MUST be aligned with the top of the Application Menu, not with the top of the menu anchor.
- Menu items MUST completely occlude the right pane, whatever the number of items. (Figure: four items still cover the
  whole right pane.)
- Menu options SHOULD be no larger than the right pane and SHOULD NOT extend outside the Application Menu.
- If more items exist than fit the vertical space, a scroll button MUST appear at the bottom of the menu. (Figure: the
  scroll button at the bottom of the menu options.)
- Horizontal scrollbars MUST NOT be displayed for menu items.
- Split buttons are NOT REQUIRED in the Application Menu.
- If split buttons are shown, the menu part MUST open automatically when the pointer hovers over any part of the split
  button for more than 300 ms.
- Menu items MUST appear when users hover over either the menu part or the button part of a split button. Users MUST NOT
  have to hover over the menu part. (Figure: the "Save a copy to the document" items open when the pointer is over the
  button part of the Save As split button.)

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| o06-01-01 | The application button sits in the upper-left corner of the window | adapt | A menu trigger at the top left of the top bar, square with a cut corner, not a round button | top-bar, menu |
| o06-01-02 | The application button is not part of the tabs or the quick access toolbar | adopt | The trigger stands apart from tabs and toolbar buttons | top-bar |
| o06-01-03 | Clicking the application button opens the application menu | adopt | | menu |
| o06-01-04 | The menu holds actions on the whole document: New, Open, Save, Save As, Print, Send, Close | adopt | Whole-document actions group in one menu; Apple's File menu order applies inside it | menu |
| o06-01-05 | The menu has two vertical panes | adapt | A command list plus a recent-items list in one popover; use a divider between them | menu, popover-dialog |
| o06-01-06 | The left pane holds actions on the entire document | adopt | | menu |
| o06-01-07 | The right pane shows recent documents when applicable | adopt | | menu |
| o06-01-08 | The menu has a fixed width that does not change with file-name length | adopt | A fixed width token; long names truncate in the middle | menu, layout |
| o06-01-09 | The menu is no taller than its controls need; no empty space at the bottom of the left pane | adopt | | menu |
| o06-01-10 | No vertical scrollbars in either pane | adapt | Cap the recent list at a count that fits; scroll only when the viewport is shorter than the menu | menu |
| o06-01-11 | The menu can hold menus, galleries, split buttons and buttons | adapt | Menus, split buttons and buttons; a gallery only where the gallery page applies | menu, button |
| o06-01-12 | Not every control type has to be present | adopt | | menu |
| o06-01-13 | A sub-menu opens when the pointer rests on its anchor for more than 300 ms | adapt | Open on click and on a 300 ms rest; keyboard opens it with the arrow key | menu, interaction |
| o06-01-14 | Sub-menu items show over the right pane | adapt | The sub-menu replaces the right pane's content inside the same popover | menu |
| o06-01-15 | Sub-menu items align with the top of the application menu, not with their anchor | adopt | | menu |
| o06-01-16 | Sub-menu items completely cover the right pane even with few items | adopt | | menu |
| o06-01-17 | Sub-menu options stay inside the application menu | adopt | | menu |
| o06-01-18 | A scroll button shows at the bottom when items exceed the space | adapt | A scroll fade and standard scrollbar instead of a scroll button | menu |
| o06-01-19 | No horizontal scrollbars for menu items | adopt | Long labels truncate | menu |
| o06-01-20 | Split buttons are not required in the application menu | adopt | | menu, button |
| o06-01-21 | The menu part of a split button opens on hover over any part for more than 300 ms | adapt | Opens on click of the menu part and on a 300 ms rest over the button | button, menu |
| o06-01-22 | Hovering the button part of a split button shows the items; the user need not hover the menu part | adapt | Same 300 ms rest rule on the whole split button | button, menu |
