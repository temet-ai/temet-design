---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: 2007 Microsoft Office System User Interface Design Guidelines: Ribbon (Required)
document: office-2006
chapters:
  - Ribbon (Required)
  - Tabs (Required)
  - Groups (Required)
source: https://aresluna.org/ui-style-guides/Windows%20Office/2007%20Microsoft%20Office%20System%20User%20Interface%20Design%20Guidelines%20(2006).pdf
pages: PDF pages 17-27 (printed pages 17-27)
read: in full
---

# Ribbon (Required) (Office 2007 UI guidelines)

## What it covers
These three chapters define the Ribbon, the command surface that replaces menus and toolbars. The Ribbon chapter says
it has tabs, groups and controls and gives its placement and size rules. The Tabs chapter covers displaying tabs,
minimizing the Ribbon, tab scrolling and best practices. The Groups chapter covers displaying groups, Dialog Box
Launchers and best practices.

## Principles
- The Ribbon is the primary replacement for menus and toolbars; it contains three elements: tabs, groups, controls.
- Tabs organise controls around the activities users perform; every application has its own tabs, except the leftmost
  tab, which holds the most frequent actions and SHOULD be labelled "Home".
- Groups relate controls on a tab, make the Ribbon easier to browse, and offer a Dialog Box Launcher to less common
  controls with closely related functionality.
- Frequency of use is not the only test for what goes on the Home tab; the logical organisation of the tabs counts too.

## Rules and values
### Ribbon (Required)
- The Ribbon MUST contain three elements: tabs (organise controls around core scenarios and tasks), groups (each tab
  holds one or more groups of related controls), controls (menus, split buttons, combo boxes, spinner controls and
  others).
- Figure 17.1: the Ribbon with its tabs across the top, groups on the selected tab, and controls in the groups.

### Requirements for the Ribbon
- The Ribbon MUST replace all top-level menus and toolbars (File, Edit, View, Insert, Window and so on).
- The Ribbon MUST NOT coexist with top-level menus and toolbars; it is not an add-on to a menu-and-toolbar interface.
- The Ribbon MUST contain tabs, groups and controls.
- The Ribbon MUST be at the top of the application window, in a space dedicated to it.
- The Ribbon MUST NOT be displayed on either side of the window or at the bottom.
- The Ribbon MUST NOT float over the document workspace so that users can drag it anywhere.
- Users MUST NOT be able to dock the Ribbon at either side or at the bottom of the window.
- The Ribbon MUST NOT be displayed over the top of the document by default (see Minimizing the Ribbon).
- The Ribbon MUST NOT auto-hide or auto-appear when the pointer moves away from or toward the top edge of the window.
- The Ribbon MUST NOT display application logos or images that cannot be clicked or are not part of a control.
- The Ribbon MUST extend the full width of the window at all times. It MUST resize horizontally when the window is
  resized and MUST NOT resize vertically (see Ribbon Resizing).
- Users MUST NOT be able to resize the Ribbon.
- Resize handles MUST NOT appear anywhere on the Ribbon. It resizes only horizontally, with the window.
- The Ribbon MUST be exactly tall enough to display three vertically stacked controls that use 16x16 pixel icons at 96
  dpi.
- The Ribbon MUST NOT be taller than that.
- Figure 18.1: the Ribbon's height, three stacked small controls.

### Tabs (Required)
- The leftmost tab MUST include the controls for the most frequently performed actions and SHOULD be labelled "Home".
  Every other tab is specific to the application.
- Figure 19.1: a Ribbon with tabs such as Home, Insert, Page Layout across the top.
- The Tabs requirements MUST be implemented if Application Menu, Ribbon, Groups, Controls, Ribbon Resizing, Quick Access
  Toolbar, Visual Appearance or Keyboard Access is.

### Displaying Tabs
- The leftmost tab (the Home tab) MUST be selected every time the application starts.
- The tab selected when the application was last closed MUST NOT be selected the next time it starts.
- Clicking a tab MUST select it and display its controls on the Ribbon.
- The selected tab MUST NOT switch automatically because of selections in the document (except as the Contextual Tabs
  chapter allows).
- Controls for only one tab MUST be displayed at a time.
- Users MUST NOT be able to select more than one tab at a time.
- Tabs MUST be on one row across the top of the Ribbon, never on more than one row (see Ribbon Resizing for small
  windows).
- The height of tabs MUST NOT change when you switch tabs.
- The width of tabs MUST vary with the label's length: long names make wider tabs. (Figure: Insert and Page Layout are
  the same height; Page Layout is wider.)
- Selecting a tab MUST NOT change its height or width.
- The width of each tab MUST include a uniform amount of padding on each side of the label, for the REQUIRED tab states
  such as hover and selected (see Visual Appearance).

### Minimizing the Ribbon
Users SHOULD be able to minimize the Ribbon. These requirements are REQUIRED if minimizing is implemented.
- The Ribbon MUST be minimized when users double-click the selected tab, choose "Minimize the Ribbon" from the tab
  right-click menu, or type CTRL+F1. (Figure: a minimized Ribbon, showing only the tabs.)
- Only the tabs MUST be displayed when the Ribbon is minimized.
- The Ribbon MUST stay minimized until users double-click a tab, clear "Minimize the Ribbon" in the tab right-click
  menu, or type CTRL+F1.
- The Ribbon MUST NOT show automatically when the pointer hovers over the tabs.
- No tab MUST be selected while the Ribbon is minimized.
- Clicking any tab MUST show that tab's controls over the document workspace, not by shifting the workspace down.
  (Figure: the Ribbon shown over the workspace after a click on Home.)
- The Ribbon MUST stay displayed wherever the pointer is, and MUST NOT close or open automatically as the pointer moves
  away from or toward the top of the Ribbon.
- The Ribbon MUST return to minimized after a control on it or a menu item is chosen.
- The Ribbon MUST return to minimized when users click anywhere other than a control on the Ribbon.
- Clicking below the Ribbon on the document workspace MUST NOT dismiss or clear the current selection of objects or
  text.
- The Ribbon MUST open minimized if it was minimized when the application was last closed.
- The Ribbon MUST NOT be minimized the very first time the application opens.

### Tab Scrolling
Users SHOULD be able to use the mouse scroll wheel to move from one tab to another while the pointer is over the Ribbon.
These requirements are REQUIRED if tab scrolling is implemented.
- The pointer MUST be over the Ribbon for tab scrolling to be enabled.
- Scrolling down MUST go to the tab to the right of the selected tab; scrolling up MUST go to the tab to the left.
- Scrolling MUST go to the next tab whatever control the pointer is over. Only when mouse focus is inside a control does
  the wheel work for that control.
- Scrolling MUST NOT wrap from the last tab to the first or the reverse. (Figure: with View selected, scrolling down does
  not go to Home.)
- Scrolling MUST NOT be enabled while the Ribbon is minimized.
- Keyboard navigation of the Ribbon is covered in Keyboard Access.

### Best Practices for Tabs
- The number of tabs SHOULD be kept small to afford browsing and learning: about five to nine.
- Each control SHOULD be on only one tab; controls SHOULD NOT repeat across tabs, so users learn locations faster.
- Control frequency and the sequence of controls in core activities SHOULD decide what goes on each tab, to minimise tab
  switching. Controls often used together SHOULD be on the same tab.
- Users SHOULD be able to do most basic activities with only the controls on the Home tab.
- The most frequently used controls SHOULD be on the Home tab to minimise tab switching.
- Frequency of use SHOULD NOT be the sole test for the Home tab. Example: Insert Picture is among the most used controls
  in Word but belongs on the Insert tab, which matches the logical organisation of the tabs.

### Groups (Required)
- Groups organise related controls on a tab and formalise their relationship so the Ribbon is easier to browse.
- A Dialog Box Launcher in a group gives quick access to less common controls with closely related functionality; it
  opens a related dialog box or task pane with more advanced functionality.
- Figure 24.1: a tab with several labelled groups, each with a launcher at its lower right.
- The Groups requirements MUST be implemented if Application Menu, Ribbon, Tab, Controls, Ribbon Resizing, Quick Access
  Toolbar, Visual Appearance or Keyboard Access is.

### Displaying Groups
- Controls MUST be organised into groups.
- Every control on the Ribbon MUST be in a group, even when it is the only control in the group.
- Controls in a group MUST NOT change as a result of selection. An inactive control MUST be grayed out, not removed, so
  the experience is predictable and the layout does not shift and distract users.
- Every group MUST have a label.
- Group labels MUST be as short and descriptive as possible.
- Group labels MUST NOT change as a result of selection.
- Group labels MUST be below the group and horizontally centred. (Figure: "Page Setup" centred in the group's width.)
- Group labels MUST have a background colour visually distinct from the group's background.
- The label's background colour MUST extend the entire width of the group. (Figure: the dark blue strip of the Pages
  group runs the group's full width.)
- The group label MUST be displayed at all times and MUST NOT appear or disappear as the pointer hovers over the Ribbon.
- Groups SHOULD have two states, normal and hover. The hover state SHOULD be independent of the hover state of controls
  in the group. Both states are OPTIONAL.

| Group state | Description |
|---|---|
| Normal (also "rest") | Drawn with the default background colour. |
| Hover | The group and group label are drawn with a background colour slightly lighter than normal, for a glow. The appearance of controls in the group SHOULD NOT change; only the group's background colour SHOULD change. The group hover state SHOULD persist while the pointer is over controls in the group, but those controls SHOULD have their own hover state, shown only when the pointer is over the control. |

### Dialog Box Launchers
- Groups MUST be able to display Dialog Box Launchers.
- Launchers are NOT REQUIRED for every group.
- Not every dialog box has to map to a launcher; many SHOULD NOT. Launchers SHOULD only open dialog boxes with more
  advanced functionality related to the group.
- A launcher MUST be a small diagonal arrow in the lower-right corner of the group. (Figure: the launcher in the lower
  right of the Font group.)
- A launcher MUST NOT run a command that modifies a selection in the document. It MUST only open a dialog box or task
  pane with more controls.
- The group label MUST NOT behave like a hyperlink; clicking it MUST NOT open the group's dialog box.
- Launchers MUST have two states, normal and hover, and the hover state MUST be independent of group hover.

| Launcher state | Description |
|---|---|
| Normal (also "rest") | Displayed with the default background colour. |
| Hover | Displayed with the glow colour used for hover on controls in the interface; independent of the group's hover. |

### Best Practices for Groups
- Keep the number of groups on a tab small to afford browsing and learning: about four to seven per tab.
- Controls often reached through dialog boxes SHOULD be on the Ribbon, to reduce how often users open dialogs.
- Ribbon controls SHOULD NOT usually just launch dialog boxes; they SHOULD use Galleries where possible to give
  results-oriented choices.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| o06-02-01 | The command surface has three levels: tabs, groups of related controls, controls | adapt | Tabs, labelled groups and controls inside a tool page's top area | tool-page, tabs |
| o06-02-02 | The Ribbon replaces all top-level menus and toolbars | leave | Apple says otherwise: reference/apple-desktop/2014-menus.md: make app commands available in menus; the menu bar is the first place people look | - |
| o06-02-03 | The Ribbon never coexists with top-level menus and toolbars | leave | Apple says otherwise: reference/apple-desktop/2014-menus.md: the menu bar lists every command and a toolbar holds the most used ones | - |
| o06-02-04 | The Ribbon is at the top of the window in a space reserved for it | adopt | The command area is fixed at the top, below the top bar | top-bar, app-shell |
| o06-02-05 | Never at the sides or bottom of the window | adopt | | app-shell |
| o06-02-06 | It does not float or get dragged over the workspace | adopt | | app-shell |
| o06-02-07 | Users cannot dock it at a side or the bottom | adopt | | app-shell |
| o06-02-08 | It does not overlay the document by default | adopt | | app-shell |
| o06-02-09 | It does not auto-hide or auto-show with the pointer near the top edge | adopt | | app-shell, interaction |
| o06-02-10 | No non-clickable logos or images inside it | adopt | | top-bar, images |
| o06-02-11 | It spans the full window width and resizes only horizontally | adapt | Full width of the 1440 px page; fixed height | app-shell, layout |
| o06-02-12 | Users cannot resize it, and no resize handles appear | adopt | | app-shell |
| o06-02-13 | Its height is exactly three stacked rows of 16 px controls | adapt | One height token for the command area, sized for three rows of small controls | spacing, layout |
| o06-02-14 | The leftmost tab holds the most frequent actions and is labelled "Home" | adapt | First tab holds the common actions; call it by a plain task name that suits the app, "Home" if nothing fits better | tabs, writing |
| o06-02-15 | Every other tab is specific to the application's activities | adopt | | tabs |
| o06-02-16 | The leftmost tab is selected every time the application starts | adopt | The first tab is the default; the last-used tab is not restored | tabs |
| o06-02-17 | The tab selected at last close is not selected at next start | adopt | | tabs |
| o06-02-18 | Clicking a tab selects it and shows its controls | adopt | | tabs |
| o06-02-19 | The selected tab does not change automatically from document selection (except contextual tabs) | adopt | | tabs |
| o06-02-20 | Controls of one tab at a time | adopt | | tabs |
| o06-02-21 | Only one tab can be selected | adopt | | tabs |
| o06-02-22 | Tabs sit on one row, never wrapped | adopt | | tabs |
| o06-02-23 | Tab height does not change when switching tabs | adopt | | tabs |
| o06-02-24 | Tab width follows the label length | adopt | | tabs |
| o06-02-25 | Selecting a tab does not change its width or height | adopt | | tabs |
| o06-02-26 | Uniform padding each side of the label, enough for hover and selected states | adopt | Padding comes from a spacing token | tabs, spacing |
| o06-02-27 | Users should be able to minimise the Ribbon | adapt | A collapse control for the command area; it uses a button, not a double-click on a tab | tool-page, interaction |
| o06-02-28 | Minimise by double-clicking the selected tab, a tab context menu item, or CTRL+F1 | adapt | A visible toggle button plus a keyboard shortcut; no hidden double-click as the only route | interaction, button |
| o06-02-29 | Only tabs show when minimised | adopt | | tabs |
| o06-02-30 | It stays minimised until the user restores it with the same actions | adopt | | interaction |
| o06-02-31 | Hovering the tabs does not open a minimised Ribbon | adopt | | interaction |
| o06-02-32 | No tab is selected while minimised | adopt | | tabs |
| o06-02-33 | Clicking a tab while minimised shows the controls over the workspace, not shifting it | adopt | The panel overlays the content with an elevation token | elevation, tabs |
| o06-02-34 | The overlaid Ribbon stays open wherever the pointer goes | adopt | | interaction |
| o06-02-35 | It returns to minimised after a control or menu item is chosen | adopt | | interaction |
| o06-02-36 | It returns to minimised when the user clicks anywhere except a control on it | adopt | | interaction |
| o06-02-37 | Clicking the workspace below does not clear the current selection | adopt | | interaction |
| o06-02-38 | It reopens minimised if closed minimised | adopt | | interaction |
| o06-02-39 | It is not minimised on the very first run | adopt | | interaction |
| o06-02-40 | The mouse wheel over the Ribbon moves between tabs (optional) | adapt | Wheel over the tab strip only, never over other controls | tabs, interaction |
| o06-02-41 | Wheel down goes to the tab on the right, up to the left | adopt | | tabs |
| o06-02-42 | The wheel changes tab whatever control the pointer is over; only focus inside a control sends the wheel to it | adapt | Limited to the tab strip so wheel scrolling elsewhere is not hijacked | tabs, interaction |
| o06-02-43 | Tab scrolling does not wrap | adopt | | tabs |
| o06-02-44 | Tab scrolling is off while minimised | adopt | | tabs |
| o06-02-45 | Keep the number of tabs small, about five to nine | adopt | | tabs |
| o06-02-46 | Each control lives on one tab only | adopt | | tabs |
| o06-02-47 | Frequency and sequence of use decide the tab for a control; related controls share a tab | adopt | | tabs, principles |
| o06-02-48 | Most basic activities work from the first tab alone | adopt | | tabs |
| o06-02-49 | The most used controls go on the first tab | adopt | | tabs |
| o06-02-50 | Frequency alone does not decide the first tab; logical organisation counts | adopt | | tabs |
| o06-02-51 | Controls are organised into groups | adopt | | tool-page |
| o06-02-52 | Every control is in a group, even a lone one | adopt | | tool-page |
| o06-02-53 | Controls in a group never change with selection; inactive controls are grayed out, not removed | adopt | Disabled state, never hidden | interaction, button |
| o06-02-54 | Every group has a label | adopt | | tool-page, writing |
| o06-02-55 | Group labels are short and descriptive | adopt | | writing |
| o06-02-56 | Group labels do not change with selection | adopt | | writing |
| o06-02-57 | The label is below the group and centred | adapt | Group label under the controls, centred; sentence case, no tracked caps | typography, tool-page |
| o06-02-58 | The label's background is distinct from the group's | adapt | A flat label strip in a surface token | surface, colour |
| o06-02-59 | The label background spans the group's full width | adopt | | surface |
| o06-02-60 | The label is always visible, not shown on hover | adopt | | accessibility |
| o06-02-61 | A group has normal and hover states, independent of its controls (optional) | adapt | An optional light surface change on group hover; controls keep their own hover | interaction, surface |
| o06-02-62 | A group can show a dialog box launcher | adopt | | tool-page |
| o06-02-63 | A launcher is not required on every group | adopt | | tool-page |
| o06-02-64 | Many dialogs should not map to a launcher; use it for advanced settings of the group | adopt | | popover-dialog |
| o06-02-65 | The launcher is a small diagonal arrow in the group's lower-right corner | adapt | A small icon button in the group's lower-right corner with an accessible name | icons, button |
| o06-02-66 | A launcher only opens a dialog or pane; it never changes the document selection | adopt | | popover-dialog |
| o06-02-67 | The group label is not a link and does not open the dialog | adopt | | link |
| o06-02-68 | The launcher has normal and hover states independent of the group | adopt | | interaction |
| o06-02-69 | Keep four to seven groups per tab | adopt | | tabs |
| o06-02-70 | Controls commonly reached through dialogs go on the Ribbon itself | adopt | | popover-dialog |
| o06-02-71 | Ribbon controls should not merely launch dialogs; prefer galleries of results | adapt | Show choices as previews where the result can be seen, otherwise a menu | button, menu |
