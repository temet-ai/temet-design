---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: 2007 Microsoft Office System User Interface Design Guidelines: Galleries (Optional)
document: office-2006
chapters:
  - Galleries (Optional)
source: https://aresluna.org/ui-style-guides/Windows%20Office/2007%20Microsoft%20Office%20System%20User%20Interface%20Design%20Guidelines%20(2006).pdf
pages: PDF pages 94-106 (printed pages 94-106)
read: in full
---

# Galleries (Optional) (Office 2007 UI guidelines)

## What it covers
A Gallery is a control that behaves like a menu but shows a visual list of results instead of a list of actions. The
chapter has these sections: Requirements for Galleries, Displaying Galleries, In-Ribbon Gallery Navigation Arrows,
Displaying Expanded In-Ribbon Galleries, Resizing Expanded In-Ribbon Galleries and Gallery Filters.

## Principles
- A menu lists individual actions; a Gallery lists visible results, for example the Margins gallery shows margin
  settings instead of controls for the margin properties.
- Each Gallery item often combines several actions to reach its result; the Picture Styles gallery shows richly
  formatted picture results.

## Rules and values
### Galleries (Optional)
- Figure 94.1: the Margins gallery. Figure 94.2: the Picture Styles gallery with formatted pictures.

### Requirements for Galleries
- Galleries are OPTIONAL. If implemented, the rules in this chapter are REQUIRED and all nine required elements MUST
  also be implemented (Application Menu, Ribbon, Tabs, Groups, Controls, Ribbon Resizing, Quick Access Toolbar, Visual
  Appearance, Keyboard Access).

### Displaying Galleries
- The Ribbon MUST be able to display both dropdown and in-Ribbon Gallery controls. (Figure: A, a dropdown gallery; B, an
  in-Ribbon gallery.)
- Gallery controls SHOULD be able to show zoom mouse-hover feedback: an item grows when the pointer is over it. (Figure:
  the third item shown zoomed.)
- Gallery controls MUST be able to show different content as a result of actions by other controls. Example: choosing a
  different style set in the Change Styles menu changes the items in the Styles gallery. (Figure: the items before and
  after.)
- Each Gallery MUST be able to be shown as an in-Ribbon Gallery or a dropdown Gallery. A Gallery often changes from
  in-Ribbon to dropdown when the Ribbon is resized horizontally. (Figure: the WordArt Quick Styles gallery changes from
  in-Ribbon to dropdown; see Ribbon Resizing.)
- Dropdown Galleries MUST be accessed like menus: clicking the anchor on the Ribbon MUST expand the Gallery and show its
  contents. (Figure: the Position dropdown gallery opened from the Position control.)
- Clicking an item in an expanded Gallery MUST immediately run its action and close the Gallery.
- In-Ribbon Gallery controls MUST show the Gallery's contents in the Ribbon. Clicking an item MUST immediately run its
  action.
- Users MUST NOT be forced to expand an in-Ribbon Gallery to choose an item. (Figure: Picture Styles items can be
  clicked without opening the Gallery.)
- In-Ribbon Galleries MUST be in a unique container within each group, so other controls can share the group. (Figure:
  the Shape Styles gallery in its container, with Shape Fill, Shape Outline and Shape Effects in the same group.)
- In-Ribbon Galleries MUST extend the whole height of the group, from the top of the group label to the base of the tabs.
  (Figure: the height of the Layouts and SmartArt Styles galleries.)
- In-Ribbon Galleries MUST NOT show partial items.
- In-Ribbon Galleries MUST NOT show category headings. (Figure: A, the headings "No Transition", "Fades and Dissolves"
  and "Wipes" are not shown in the Ribbon; B, they appear only when the Gallery is expanded.)

### In-Ribbon Gallery Navigation Arrows
- In-Ribbon Galleries MUST have three navigation arrows: two for paging up and down within the Gallery, and one for
  expanding the whole Gallery like a menu. (Figure: the three arrows.)
- The arrows MUST be on the right side of the gallery container.
- The arrows MUST be vertically stacked: the up arrow at the top, the down arrow in the middle, the dropdown arrow at the
  bottom.
- Four arrow states MUST be represented, and SHOULD be: disabled, active, hover and pressed. (Figure: the four states.)
- Clicking the down arrow MUST page down to the next full row of items; the up arrow MUST page up to the previous full
  row. The Gallery MUST NOT expand when the up or down arrow is clicked.

| Navigation arrow state | |
|---|---|
| Disabled | Shown in the figure only. |
| Active | Shown in the figure only. |
| Hover | Shown in the figure only. |
| Pressed | Shown in the figure only. |

### Displaying Expanded In-Ribbon Galleries
- Clicking the dropdown arrow MUST expand the entire Gallery like a menu. (Figure: the dropdown arrow in the bottom right
  corner of the in-Ribbon Gallery.)
- The top row of the expanded Gallery MUST be displayed over the Ribbon. (Figure: the expanded Gallery over the Ribbon.)
- Expanded in-Ribbon Galleries MUST be locked in position; users MUST NOT be able to drag or move them.
- They MUST be at least as wide as the in-Ribbon Gallery before expansion, so the whole in-Ribbon control is covered.
- They MUST NOT default to be taller than needed for all the items; no extra empty white space at the bottom.
- They MUST NOT default to a height greater than two-thirds the height of the display, so the document is not
  completely covered.
- They MUST show a scrollbar with scroll arrows on the right when more items exist than fit the current height.
- They MUST NOT show horizontal scrollbars.

### Resizing Expanded In-Ribbon Galleries
- Both dropdown and in-Ribbon Galleries SHOULD be resizable.
- Expanded in-Ribbon Galleries SHOULD show resize handles in the bottom right corner to show they can be resized.
  (Figure: the resize handle.)
- Users MUST NOT be able to resize an expanded Gallery narrower than the in-Ribbon Gallery was before expanding.
- Users SHOULD be able to resize an expanded Gallery wider than the in-Ribbon Gallery.

### Gallery Filters
Galleries SHOULD be able to host filters. These requirements are REQUIRED if a filter is implemented.
- A filter MUST be at the top of the expanded Gallery. (Figure: the option "All" with a dropdown arrow at the top.)
- Filters MUST NOT be shown when the Gallery is in the Ribbon; only when it is expanded.
- A dropdown arrow MUST be to the right of the filter label.
- The filter label's background colour MUST be visually distinct from that of the Gallery category headings.
- The filter label's background MUST extend the entire width of the Gallery.
- Filter labels MUST give hover feedback: both the text and the dropdown arrow are highlighted in a different colour.
  (Figure: the hovered filter label.)
- Clicking the label MUST show a menu of the categories to filter by. (Figure: the filter menu.)
- Clicking a filter option MUST dismiss the menu and refresh the expanded Gallery to show only the items in that
  category.
- When a filter changes the number of items, the expanded Gallery MUST shrink or grow to fit, unless the user has
  already resized it (then the size MUST NOT change).
- The filter label text MUST change to show the current filter category. (Figure: "All" changes to "List Library".)

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| o06-09-01 | A gallery lists visible results, not individual actions | adopt | A choice control whose items are previews of the result | menu, select, images |
| o06-09-02 | The command area can show dropdown and in-Ribbon galleries | adopt | | menu, tool-page |
| o06-09-03 | A gallery item grows on hover (zoom feedback) | adapt | A hover outline and a live preview of the result instead of a zoom | interaction, images |
| o06-09-04 | A gallery's items can change when another control is used | adopt | | interaction |
| o06-09-05 | Any gallery can be in-place or dropdown; it switches as the width changes | adapt | In-place when there is room, dropdown otherwise, decided by space in the group, not window resizing | tool-page, menu |
| o06-09-06 | A dropdown gallery opens from its anchor like a menu | adopt | | menu |
| o06-09-07 | Clicking an item in an expanded gallery runs its action and closes the gallery | adopt | | menu, interaction |
| o06-09-08 | An in-place gallery shows its items in the command area; clicking one runs it | adopt | | interaction |
| o06-09-09 | Users never have to expand an in-place gallery to choose an item | adopt | | interaction |
| o06-09-10 | An in-place gallery sits in its own container in a group so other controls share the group | adopt | | tool-page, layout |
| o06-09-11 | An in-place gallery spans the whole group height, from the label to the tab base | adopt | | tool-page, layout |
| o06-09-12 | An in-place gallery never shows partial items | adopt | | layout |
| o06-09-13 | An in-place gallery shows no category headings; they appear only when expanded | adopt | | layout |
| o06-09-14 | An in-place gallery has three arrows: page up, page down, expand | adapt | Page up, page down and expand buttons, each with an accessible name | button, accessibility |
| o06-09-15 | The arrows are on the right side of the gallery container | adopt | | layout |
| o06-09-16 | The arrows are stacked: up on top, down in the middle, dropdown at the bottom | adopt | | layout |
| o06-09-17 | Four arrow states: disabled, active, hover, pressed | adopt | | interaction, button |
| o06-09-18 | Down pages to the next full row, up to the previous; neither expands the gallery | adopt | | interaction |
| o06-09-19 | The dropdown arrow expands the whole gallery like a menu | adopt | | menu |
| o06-09-20 | The top row of the expanded gallery sits over the command area | adopt | | popover-dialog |
| o06-09-21 | An expanded gallery is locked in place and cannot be dragged | adopt | | popover-dialog |
| o06-09-22 | An expanded gallery is at least as wide as the in-place gallery | adopt | | popover-dialog |
| o06-09-23 | By default it is no taller than its items need; no empty space at the bottom | adopt | | popover-dialog |
| o06-09-24 | By default it is at most two-thirds of the display height | adapt | At most two-thirds of the viewport height | popover-dialog, layout |
| o06-09-25 | It shows a vertical scrollbar with arrows when items exceed the height | adapt | A vertical scrollbar, no scroll arrows | popover-dialog |
| o06-09-26 | It never shows horizontal scrollbars | adopt | | popover-dialog |
| o06-09-27 | Dropdown and in-place galleries are resizable | adapt | Optional; a resize handle on an expanded gallery only | popover-dialog |
| o06-09-28 | An expanded gallery shows resize handles in its bottom right corner | adopt | | popover-dialog |
| o06-09-29 | An expanded gallery cannot be resized narrower than the in-place gallery | adopt | | popover-dialog |
| o06-09-30 | An expanded gallery can be resized wider | adopt | | popover-dialog |
| o06-09-31 | A gallery can host a filter | adopt | | menu, select |
| o06-09-32 | The filter is at the top of the expanded gallery | adopt | | menu |
| o06-09-33 | The filter is shown only when the gallery is expanded | adopt | | menu |
| o06-09-34 | A dropdown arrow sits right of the filter label | adopt | | select |
| o06-09-35 | The filter label's background differs from the category headings' | adopt | | surface |
| o06-09-36 | The filter label's background spans the gallery's full width | adopt | | surface |
| o06-09-37 | The filter label gives hover feedback on both text and arrow | adopt | | interaction |
| o06-09-38 | Clicking the filter label shows a menu of categories | adopt | | menu |
| o06-09-39 | Choosing a category closes the menu and refreshes the gallery | adopt | | menu, interaction |
| o06-09-40 | The gallery resizes to fit the new item count, unless the user resized it | adopt | | popover-dialog |
| o06-09-41 | The filter label changes to show the chosen category | adopt | | select, interaction |
