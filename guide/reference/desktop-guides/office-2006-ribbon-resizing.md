---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: 2007 Microsoft Office System User Interface Design Guidelines: Ribbon Resizing (Required)
document: office-2006
chapters:
  - Ribbon Resizing (Required)
source: https://aresluna.org/ui-style-guides/Windows%20Office/2007%20Microsoft%20Office%20System%20User%20Interface%20Design%20Guidelines%20(2006).pdf
pages: PDF pages 35-48 (printed pages 35-48)
read: in full
---

# Ribbon Resizing (Required) (Office 2007 UI guidelines)

## What it covers
The Ribbon is not built for one display resolution: when the window gets narrower, controls change from large to small,
lose labels, and groups collapse into single buttons. The chapter defines this with group variants and predefined
combinations of variants per tab. Its sections are Defining Groups for Ribbon Resizing, Collapsed Group Behavior,
Defining Group Combinations for Ribbon Resizing and Best Practices for Ribbon Resizing. Pages 41 to 43 hold only the
fifteen numbered layout screenshots of the Insert tab (figures 1 to 15, no text).

## Principles
- The Ribbon provides the best arrangement of controls for the application and shows it appropriately at every window
  size.
- A smaller window changes the layout (large to small controls, labels dropped, groups collapsed) but never the set of
  controls in a group.
- Show the largest variants for the most groups that fit.

## Rules and values
### Ribbon Resizing (Required)
- When displayed on a large monitor the Ribbon shows the "large versions" of groups; on a small monitor, or when the
  user narrows the window, it shows the "small versions".
- Figure 35.1 to 35.3: Word's Insert tab at three window widths; some controls change from large to small and some labels
  are removed as the Ribbon narrows.

### Requirements for Ribbon Resizing
- MUST be implemented if Application Menu, Ribbon, Tab, Groups, Controls, Quick Access Toolbar, Visual Appearance or
  Keyboard Access is.

### Defining Groups for Ribbon Resizing
- Resizing the width of the window MUST change the layout of controls on the Ribbon.
- The layout MUST change in real time as the window is resized by dragging. It MUST NOT wait until the mouse button is
  released.
- The layout change MUST be achieved by substituting variants of each group that differ in width. (Figure: two variants
  of the Illustrations group, different layouts and widths.)
- Each variant MUST have a unique layout for the controls in the group.
- Each variant MUST contain all the controls of the group. Controls MUST NOT be added or deleted between variants of the
  same group.
- Groups MUST have at least two predefined variants, "Large" and "Collapsed". (Figure: the large and collapsed
  Illustrations group.)
- Groups SHOULD have three to four predefined variants, for a smooth change as the window is resized.

| Variant (Illustrations group, five controls) | Layout |
|---|---|
| Large | All five controls use large icons (32x32 pixels at 96 dpi). |
| Medium | First two controls use large icons; last three use small icons (16x16 pixels at 96 dpi), stacked vertically to narrow the group. |
| Small | First two controls use large icons; last three use small icons with their text labels dropped, to narrow the group. |
| Collapsed | The group collapses into one item showing the group label, "Illustrations". |

### Collapsed Group Behavior
- Collapsed groups MUST use the same text as the group label.
- Clicking a collapsed group MUST show the largest variant of that group below the Ribbon, if the group has no
  in-Ribbon gallery. For a group with an in-Ribbon gallery, the smallest variant MUST be shown below the Ribbon.
  (Figure: the collapsed Page Setup group shown below the Ribbon.)
- All controls MUST behave the same way below the Ribbon, from a collapsed group, as they do on the Ribbon.
- A collapsed group shown below the Ribbon MUST disappear immediately after a control in it is chosen.
- It MUST disappear immediately if the user clicks anywhere outside the group.
- Clicking outside it MUST NOT dismiss or clear the current selection of objects or text in the document.
- For controls that take input, like spinners and combo boxes, the group MUST stay displayed until the user types ENTER
  or clicks outside the group. (Figure: the collapsed group stays open while text is selected in the Indent Left combo
  box.)

### Defining Group Combinations for Ribbon Resizing
- Each tab MUST have several predefined combinations of group variants for a sample of possible window widths. The
  fifteen combinations for Word's Insert tab:

| Step | Pages | Tables | Illustrations | Links | Headers & Footers | Text | Symbols |
|---|---|---|---|---|---|---|---|
| 1 | Large | Large | Large | Large | Large | Large | Large |
| 2 | Large | Large | Large | Medium | Large | Large | Large |
| 3 | Large | Large | Large | Medium | Large | Large | Medium |
| 4 | Medium | Large | Large | Medium | Large | Large | Medium |
| 5 | Medium | Large | Large | Medium | Large | Medium | Medium |
| 6 | Medium | Large | Large | Medium | Medium | Medium | Medium |
| 7 | Medium | Large | Medium | Medium | Medium | Medium | Medium |
| 8 | Medium | Large | Medium | Medium | Medium | Small | Medium |
| 9 | Medium | Large | Medium | Collapsed | Medium | Small | Medium |
| 10 | Collapsed | Large | Medium | Collapsed | Medium | Small | Medium |
| 11 | Collapsed | Large | Medium | Collapsed | Medium | Small | Collapsed |
| 12 | Collapsed | Large | Small | Collapsed | Medium | Small | Collapsed |
| 13 | Collapsed | Large | Collapsed | Collapsed | Medium | Collapsed | Collapsed |
| 14 | Collapsed | Large | Collapsed | Collapsed | Collapsed | Collapsed | Collapsed |
| 15 | Collapsed | Large | Collapsed | Collapsed | Collapsed | Collapsed | Collapsed |

- Figures 1 to 15 (pages 41 to 43): the Insert tab drawn at each of the fifteen combinations.
- When the window is resized, the combination that lets the most groups be at their largest variants MUST be displayed.
- If the window is too wide for a combination to fill the Ribbon, groups MUST be left aligned with the empty space on the
  right. (Figure: empty space on the right because there is no room for a group's next larger size.)
- Each group's width MUST come from the width of its controls, not from the length of its label.
- If the label is wider than the controls, it MUST be truncated, so other groups can show larger variants. Group labels
  MUST be kept short. (Figure: "Table of Authorities" truncated.)
- If empty space is free at the right of the Ribbon, the group's width SHOULD grow automatically so the label is no
  longer truncated. The label and controls SHOULD be horizontally centred when this happens.
- A horizontal scroll button MUST be displayed when the window is too narrow for the groups at their smallest variants.
  (Figure: the scroll arrow on the right of the Ribbon.)
- The scroll button MUST first appear on the right edge and the right side of the Ribbon MUST be cropped.
- Hovering over the scroll button MUST NOT scroll the Ribbon.
- Clicking the scroll button MUST page (not scroll) the Ribbon to the left. When the tab is paged all the way, the scroll
  arrow MUST be shown on the left side. (Figure: the left side cropped after a click.)
- The scrolled state of each tab MUST be independent of the other tabs.
- The scrolled state MUST be remembered per tab: going from tab A to B and back to A MUST NOT lose A's position.
  Resizing the window SHOULD discard all scroll positions.
- The whole Ribbon SHOULD disappear when the window is less than 300 pixels wide and 250 pixels tall, to give the document
  more space.
- Tabs MUST compress to fit the available width, in these steps:

| Step | Tab compression |
|---|---|
| 1 | Gradually remove empty space to the right of the tabs. |
| 2 | Gradually and uniformly remove padding from both sides of all tabs until the minimum padding for the selection and hover states is reached. |
| 3 | Add separator lines between tabs to help reading. |
| 4 | Reduce the width of the tab with the longest name by truncating its label; continue with the widest tab (or tabs, in a tie) until all tabs are the same width. Tooltips MUST show the complete name of any truncated tab. The minimum padding for the selection and hover states MUST be kept. |
| 5 | Reduce the width of all core tabs equally down to a minimum of about three characters. Contextual tab names SHOULD NOT be truncated until step 6. |
| 6 | Display a horizontal scroll button. |

- Figure 47.1 to 47.6: the tab strip at each of the six steps.

### Best Practices for Ribbon Resizing
- Every group with more than one control SHOULD have a collapsed variant as its smallest size.
- Groups with less frequently used controls SHOULD shrink before groups with more frequently used controls.
- Groups whose 16x16 icons are better known SHOULD lose labels before lesser-known controls.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| o06-04-01 | The command layout changes with window width: large controls, then small, then labels dropped, then collapsed groups | leave | outside the desktop-only scope: widths other than 1440; the guide is drawn at 1440 px | - |
| o06-04-02 | Resizing the window width always changes the layout of controls | leave | outside the desktop-only scope: widths other than 1440 | - |
| o06-04-03 | The layout changes in real time while dragging, not after the mouse is released | leave | outside the desktop-only scope: live window resizing is not drawn at 1440 | - |
| o06-04-04 | Layout changes are made by swapping group variants of different widths | adapt | A dense tab may define a large and a compact variant of a group, chosen by content, not by window width | tool-page, layout |
| o06-04-05 | Each variant has a unique layout | adopt | | layout |
| o06-04-06 | Each variant holds every control of the group; none added or removed | adopt | | tool-page |
| o06-04-07 | Every group has at least a Large and a Collapsed variant | adapt | Groups of several controls may have a compact form that opens as a panel from a single button | tool-page, popover-dialog |
| o06-04-08 | Three to four variants per group for a smooth transition | leave | outside the desktop-only scope: smooth transitions over window widths other than 1440 | - |
| o06-04-09 | Variant layouts: Large (all 32 px), Medium (two large, three small stacked), Small (small without labels), Collapsed (label only) | adapt | Large, compact (stacked small controls with labels), icon-only, and one labelled button | button, layout |
| o06-04-10 | A collapsed group uses the group's label as its text | adopt | | button, writing |
| o06-04-11 | Clicking a collapsed group shows its largest variant below it (smallest if it holds a gallery) | adapt | The panel shows the group's controls in the large layout under the button; a gallery group shows its compact layout | popover-dialog |
| o06-04-12 | Controls in a collapsed group's panel behave as on the Ribbon | adopt | | popover-dialog |
| o06-04-13 | The panel closes immediately after a control is chosen | adopt | | popover-dialog |
| o06-04-14 | The panel closes immediately on a click outside | adopt | | popover-dialog |
| o06-04-15 | Clicking outside does not clear the document selection | adopt | | popover-dialog, interaction |
| o06-04-16 | For spinners and combo boxes the panel stays open until ENTER or a click outside | adopt | | popover-dialog, text-field |
| o06-04-17 | Each tab has predefined combinations of group variants for sample widths (fifteen for Insert) | leave | outside the desktop-only scope: widths other than 1440 | - |
| o06-04-18 | On resize, show the combination with the most groups at their largest variants | leave | outside the desktop-only scope: widths other than 1440 | - |
| o06-04-19 | Groups are left aligned with leftover space on the right | adopt | | layout |
| o06-04-20 | A group's width follows its controls, not its label | adopt | | layout |
| o06-04-21 | A label wider than its controls is truncated; keep labels short | adapt | End truncation with the full text in a tooltip | typography, tooltip |
| o06-04-22 | Spare space on the right widens a group so the label is no longer truncated, centring label and controls | adapt | Allowed; the label is no longer truncated if there is room | layout |
| o06-04-23 | A horizontal scroll button shows when even the smallest variants do not fit | leave | outside the desktop-only scope: windows narrower than 1440 | - |
| o06-04-24 | The scroll button first appears on the right edge with the right side cropped | leave | outside the desktop-only scope: windows narrower than 1440 | - |
| o06-04-25 | Hovering the scroll button does not scroll the Ribbon | leave | outside the desktop-only scope: windows narrower than 1440 | - |
| o06-04-26 | Clicking the scroll button pages, not scrolls, and the arrow moves to the left at the end | leave | outside the desktop-only scope: windows narrower than 1440 | - |
| o06-04-27 | Each tab has its own scroll state | leave | outside the desktop-only scope: windows narrower than 1440 | - |
| o06-04-28 | Scroll position is remembered per tab and discarded on window resize | leave | outside the desktop-only scope: windows narrower than 1440 | - |
| o06-04-29 | The whole Ribbon disappears below 300 x 250 pixels | leave | outside the desktop-only scope: small windows | - |
| o06-04-30 | Tabs compress in six steps: drop space, drop padding, add separators, truncate the longest names, shrink core tabs to about three characters, then scroll | leave | outside the desktop-only scope: widths other than 1440 | - |
| o06-04-31 | A truncated tab shows its full name in a tooltip | adopt | | tabs, tooltip |
| o06-04-32 | Every multi-control group has a collapsed variant as its smallest | adapt | A compact one-button form for crowded tabs | tool-page |
| o06-04-33 | Groups of less used controls shrink first | adopt | | tool-page, principles |
| o06-04-34 | Groups with better-known 16 px icons lose labels before lesser-known ones | adapt | Drop labels first from familiar icons; each icon-only control keeps a tooltip | icons, button, tooltip |
