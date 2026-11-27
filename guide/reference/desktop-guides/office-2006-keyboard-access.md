---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: 2007 Microsoft Office System User Interface Design Guidelines: Keyboard Access (Required)
document: office-2006
chapters:
  - Keyboard Access (Required)
source: https://aresluna.org/ui-style-guides/Windows%20Office/2007%20Microsoft%20Office%20System%20User%20Interface%20Design%20Guidelines%20(2006).pdf
pages: PDF pages 80-88 (printed pages 80-88)
read: in full
---

# Keyboard Access (Required) (Office 2007 UI guidelines)

## What it covers
KeyTips give keyboard access to every control in the Ribbon. Typing ALT shows a KeyTip (a small letter or number badge)
on each tab; typing a tab's key shows KeyTips on its controls; typing a control's key performs its action. The chapter
covers Requirements for Keyboard Access with Displaying KeyTips, Dismissing KeyTips, Keyboard Navigation, KeyTip Size
and Positioning and KeyTips for Collapsed Groups, then Best Practices for KeyTips.

## Principles
- Every control, including the Application Button and Quick Access Toolbar controls, is reachable from the keyboard.
- The key sequence for a control never changes when the Ribbon is resized or a group collapses.
- Users who hold ALT while looking at the Ribbon (as they did in earlier Office versions) should see the KeyTips
  without losing their place.

## Rules and values
### Keyboard Access (Required)
- Worked example, Figure 80.1 to 80.3 (removing a heading style in Word): press ALT to show the KeyTips; press R to
  select the Review tab; press S to select the Spelling & Grammar button in the Proofing group.

### Requirements for Keyboard Access
- MUST be implemented if Application Menu, Ribbon, Tabs, Groups, Controls, Ribbon Resizing, Quick Access Toolbar or
  Visual Appearance is.

### Displaying KeyTips
- Keyboard focus MUST move from the document to the Ribbon when ALT or F10 is pressed and released. Focus MUST NOT move
  until the key is released.
- The currently displayed tab MUST be selected and get focus when ALT or F10 is pressed and released. Selection and focus
  MUST NOT go to the first tab by default.
- KeyTips MUST appear for all tabs, all controls on the Quick Access Toolbar and the Application Button when ALT or F10
  is pressed and released. (Figure: the Home tab selected and KeyTips on all tabs, the toolbar controls and the
  Application Button.)
- Pressing a tab's KeyTip key MUST select that tab, move focus to it and show the KeyTips of every control on it.
  (Figure: after ALT, N, the KeyTips of every control on the Insert tab.)
- Every control MUST have a KeyTip unique within its tab; no duplicate KeyTips on one tab.
- Typing a control's KeyTip MUST immediately perform the control's action (for a simple button) or move focus and
  selection to a non-button control so the user can continue (for example a menu).
- Focus MUST return to the document (or wherever it was before) immediately after a control used through KeyTips runs.
  Focus MUST NOT stay in the Ribbon after the action runs.
- Pressing any key that is not shown as a KeyTip, while KeyTips are shown, MUST produce the default error sound and the
  KeyTips MUST stay displayed (exceptions under Dismissing KeyTips).
- Pressing ESC while control KeyTips are shown MUST dismiss them and show the tab KeyTips again, with focus and selection
  on the currently displayed tab. (Figure: tab KeyTips shown and the Insert tab selected after ESC.)
- Pressing ESC after a menu has been opened through KeyTips MUST close the menu and show the KeyTips of all Ribbon
  controls again, with focus and selection on the closed menu's anchor.

### Dismissing KeyTips
- Pressing ALT or F10 while KeyTips are shown MUST dismiss them and return focus to the document.
- Pressing ESC while the tab KeyTips are shown MUST dismiss them at once and return focus to the document.
- Clicking anywhere on the Ribbon or the document while KeyTips are shown MUST dismiss them and return focus to the
  document.

### Keyboard Navigation
- ALT or F10 MUST both show the KeyTips and move focus to the Ribbon by selecting the displayed tab. If ALT or F10 is
  typed while focus is in the Ribbon and KeyTips are shown, focus MUST return to the document workspace.
- Pressing any typical navigation key (TAB, SHIFT+TAB, ARROW RIGHT, ALT+ARROW DOWN, SPACE BAR) MUST immediately dismiss the
  KeyTips and perform the associated action in the document.
- When typical navigation keys move within the Ribbon, KeyTips MUST NOT be displayed.
- Using the mouse scroll wheel to change tabs MUST be disabled while the Ribbon has keyboard focus.

### KeyTip Size and Positioning
- KeyTips MUST be wide enough to fit the letter "O": that is the minimum width. They MUST grow wider for longer strings.
- A KeyTip for a Quick Access Toolbar control MUST be horizontally centred on the control and placed below it so that the
  top two-thirds of the control stay visible. (Figure: the KeyTip positions on the toolbar.)
- KeyTips for tabs MUST be horizontally centred on each tab and below the label so the top edge of the KeyTip touches the
  baseline of the tab label. (Figure: KeyTips below each tab's label.)
- KeyTips for Ribbon controls MUST be vertically centred on one of four possible rows, A, B, C and D, by the rules below.
  (Figure: the four row positions A to D.)
- KeyTips for collapsed groups MUST be in row D, horizontally centred below the group. (Figure: the KeyTip for the
  collapsed Illustrations group.)
- KeyTips for Dialog Box Launchers MUST be in row D, horizontally centred below the launcher. (Figure: "SP" for the Page
  Setup launcher.)
- KeyTips for controls with small icons (16x16 pixels) MUST be aligned so their left edge is at the centre of the icon.
- KeyTips for controls with large icons (32x32 pixels) MUST be in row C, horizontally centred below the icon.
- KeyTips for in-Ribbon galleries MUST be in row C with the left edge aligned with the centre of the More Options
  dropdown control. (Figure: the "L" KeyTip for the Styles gallery.)
- KeyTips for combo boxes, list boxes and spinners MUST be horizontally centred on the control only when it has no icon.
  If it has an icon, the KeyTip MUST be above or below the icon. (Figure: "FF" for the Font combo box against "FG" for
  the Grow Font button.)
- KeyTips for check boxes MUST have their left edge aligned with the centre of the check box, the same alignment as for
  small icons. (Figure: the check box KeyTips.)

### KeyTips for Collapsed Groups
- KeyTips assigned to a control MUST NOT change when the Ribbon is resized, even when the group changes size. (Figure: a
  control's KeyTip stays the same through the group's variants.)
- KeyTips MUST be displayed for collapsed groups. (Figure: "ZI" for the collapsed Illustrations group.)
- Users MUST NOT have to type a collapsed group's KeyTip to reach controls in it. The sequence for every Ribbon control
  MUST NOT change when the group is collapsed. Example: ALT+N+P MUST open the Insert Picture dialog when the
  Illustrations group is collapsed; users MUST NOT be required to type ALT+N+ZI+P, but that sequence MUST also work.
  (Figure A: group expanded; figure B: group collapsed.)

### Best Practices for KeyTips
- KeyTips SHOULD appear after a 500 ms delay when ALT is held down, but focus SHOULD NOT move to the Ribbon and no tab
  SHOULD be selected until ALT is released. (Reason: users used to shortcuts from earlier Office versions often hold ALT
  while looking at the Ribbon for guidance.) (Figure: KeyTips shown with the Home tab not selected.)
- KeyTips for inactive controls SHOULD be displayed as inactive, because KeyTips partly cover the controls. This is better
  than omitting them. (Figure: inactive KeyTips for Cut and Copy.)
- On typing the first character of a multi-character KeyTip, all KeyTips that do not begin with it SHOULD disappear, so
  the user sees what was typed and which characters are still valid. (Figure: after ALT+H+F only KeyTips beginning with F
  remain.)
- Pressing ESC while typing a multi-character KeyTip SHOULD immediately dismiss the control KeyTips and show the tab
  KeyTips, so users can recover from a mistaken first character.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| o06-07-01 | Every control in the command area is reachable by keyboard, including the menu button and toolbar controls | adapt | Every control is reachable by Tab and arrow keys with a visible 2 px focus ring token | accessibility, interaction |
| o06-07-02 | Focus moves from the document to the command area on ALT or F10 released | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: let people use the keyboard alone and avoid overriding system-defined keyboard shortcuts; check the app works with Full Keyboard Access | - |
| o06-07-03 | Focus goes to the current tab, never the first tab by default | adapt | Entering the tab strip lands on the selected tab | tabs, accessibility |
| o06-07-04 | KeyTips appear on all tabs, toolbar controls and the application button when ALT or F10 is released | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system shortcuts; use system keyboard shortcuts and Full Keyboard Access | - |
| o06-07-05 | A tab's KeyTip selects it, moves focus and shows its controls' KeyTips | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: use the system's keyboard navigation (Full Keyboard Access), not a second key layer | - |
| o06-07-06 | Every control has a KeyTip unique within its tab | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: use the system's keyboard shortcuts and avoid overriding them | - |
| o06-07-07 | Typing a control's KeyTip runs a button or moves focus to a non-button control | adapt | Pressing Return or Space on a focused button runs it; a menu or combo box takes focus and opens | button, interaction |
| o06-07-08 | Focus returns to the document right after a control is used by keyboard | adopt | | accessibility, interaction |
| o06-07-09 | A key that is not a KeyTip plays the error sound and leaves KeyTips shown | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: use the system's keyboard handling, not an app-made key layer with its own error sound | - |
| o06-07-10 | ESC with control KeyTips shown returns to the tab KeyTips, focus on the current tab | adapt | ESC steps back one level: from a control to the tab strip | interaction, accessibility |
| o06-07-11 | ESC after a menu opened by keyboard closes it and returns focus to its anchor | adopt | | menu, accessibility |
| o06-07-12 | ALT or F10 while KeyTips show dismisses them and returns focus to the document | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts, so no ALT-key mode | - |
| o06-07-13 | ESC with the tab KeyTips shown dismisses them and returns focus to the document | adapt | ESC from the tab strip returns focus to the content | interaction, accessibility |
| o06-07-14 | Clicking the Ribbon or the document dismisses KeyTips and returns focus to the document | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts, so there is no KeyTip mode to dismiss | - |
| o06-07-15 | ALT or F10 toggles between the Ribbon and the document | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system shortcuts | - |
| o06-07-16 | Ordinary navigation keys (TAB, SHIFT+TAB, ARROW RIGHT, ALT+ARROW DOWN, SPACE BAR) dismiss KeyTips and act normally | adapt | Ordinary navigation keys always act normally | accessibility |
| o06-07-17 | KeyTips are not shown while navigating the Ribbon with ordinary keys | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts; use Full Keyboard Access instead of a KeyTip layer | - |
| o06-07-18 | The mouse wheel does not change tabs while the Ribbon has keyboard focus | adopt | | tabs, interaction |
| o06-07-19 | A KeyTip is at least as wide as the letter "O" and grows for longer strings | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts; use Full Keyboard Access instead of a KeyTip layer | - |
| o06-07-20 | Toolbar KeyTips are centred below the control, leaving the top two-thirds visible | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts; use Full Keyboard Access instead of a KeyTip layer | - |
| o06-07-21 | Tab KeyTips are centred under the tab, top edge on the label baseline | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts; use Full Keyboard Access instead of a KeyTip layer | - |
| o06-07-22 | Ribbon KeyTips sit on one of four rows A to D | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts; use Full Keyboard Access instead of a KeyTip layer | - |
| o06-07-23 | Collapsed group KeyTips go in row D, centred below the group | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts; use Full Keyboard Access instead of a KeyTip layer | - |
| o06-07-24 | Dialog box launcher KeyTips go in row D, centred below the launcher | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts; use Full Keyboard Access instead of a KeyTip layer | - |
| o06-07-25 | Small-icon control KeyTips align their left edge with the icon centre | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts; use Full Keyboard Access instead of a KeyTip layer | - |
| o06-07-26 | Large-icon control KeyTips go in row C, centred below the icon | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts; use Full Keyboard Access instead of a KeyTip layer | - |
| o06-07-27 | In-Ribbon gallery KeyTips go in row C, left edge at the centre of the More Options control | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts; use Full Keyboard Access instead of a KeyTip layer | - |
| o06-07-28 | Combo box, list box and spinner KeyTips are centred only when there is no icon; otherwise above or below the icon | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts; use Full Keyboard Access instead of a KeyTip layer | - |
| o06-07-29 | Check box KeyTips align their left edge with the check box centre | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts; use Full Keyboard Access instead of a KeyTip layer | - |
| o06-07-30 | A control's key sequence never changes when the group is resized | adapt | A control's keyboard shortcut stays the same whatever layout the group uses | accessibility, interaction |
| o06-07-31 | Collapsed groups have their own KeyTip | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts; use Full Keyboard Access instead of a KeyTip layer | - |
| o06-07-32 | Controls in a collapsed group are reached by the same sequence as when expanded; the group's own key also works | adapt | A shortcut works whether the group is compact or expanded | accessibility, interaction |
| o06-07-33 | KeyTips appear after a 500 ms delay when ALT is held, without moving focus until it is released | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts, so no ALT-key mode | - |
| o06-07-34 | KeyTips of inactive controls look inactive | adapt | Shortcut hints in tooltips and menus show as disabled when the command is disabled | tooltip, menu |
| o06-07-35 | After the first character of a multi-character KeyTip, other KeyTips disappear | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: do not override system-defined keyboard shortcuts; use Full Keyboard Access instead of a KeyTip layer | - |
| o06-07-36 | ESC during a multi-character KeyTip returns to the tab KeyTips | adapt | ESC cancels a partly typed key sequence | interaction |
