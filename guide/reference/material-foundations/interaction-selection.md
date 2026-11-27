---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Selection
source: https://m3.material.io/foundations/interaction/selection
section: Foundations
read: in full
applies_to_desktop: partly
guide_pages: [interaction, checkbox-radio, switch, tabs, nav-item, data-table, card, menu]
---

# Selection

> Selection is how people interact with UI elements or choose which items to act on

## Page structure

A single page, no tabs. It opens with three summary bullets, then a Resources table (one row: Design Kit, Figma, Available). "On this page" sections: Resources, Selection indicators, Types of selection (sub-sections Touch, Entering and exiting selection mode, Larger selections, Click). Two numbered figures (annotated component sheets: seven selected components; a tab and a navigation drawer with an active indicator). Five videos with captions. One Do / Don't pair under Larger selections, captioned "check Do" and "close Don't" with bold gesture names. No token widget.

## Rules, guidance and values

Summary bullets:
- Selection is shown by a change of surface colour or other visible elements.
- A whole component can be selected, or only some parts of it.
- Selection can be made by tap, cursor, keyboard or voice.

### Selection indicators

- Selection is shown with a check mark icon, a checkbox component, a change in surface colour, or a combination of these.
- Components that carry selection: cards, checkboxes, chips, data tables, icon buttons, list items, menu items, pickers, radio buttons, segmented buttons, sliders, switch.
- Figure 1, selected components: 1 segmented buttons, 2 chips, 3 list items, 4 checkboxes, 5 radio buttons, 6 switch, 7 slider.
- Components that show the current item with an active indicator: navigation bar, navigation drawer, navigation rail, tabs. The indicator's colour and shape vary between components. In these, only one item is selected at a time.
- Figure 2, active indicators: 1 tab, 2 navigation drawer, each with one destination selected.

### Types of selection

**Touch.** On touch devices select with a long press or two-finger touch, or a selection shortcut if there is one (tapping an avatar). Video: items in a list selected by touch.

**Entering and exiting selection mode.** Long press an item or use a shortcut (tap its avatar) to select it and enter selection mode; tap further items to add them. Leave the mode by tapping each selected item until none is selected, or by tapping an action in the toolbar.

**Larger selections.** Long press and drag across items to select many at once. Do not use this gesture if long press and drag already picks up and moves items, such as cards.
- Do: long press and drag can be used together to select items in batches.
- Don't: if long press and drag already picks up and moves components like cards, it cannot also select in batches.

**Click.** On desktop, checkboxes are always visible when selection is the main activity. When selection is secondary, the checkbox (or other indicator) shows:
- for one item, on hover;
- for all items, once one item is selected.
To select, hover an item to reveal its checkbox, then click it. Video caption: checkboxes are visible by default in this table because selection is a primary activity.

## Where Apple's guidance differs

- Material lets a change of surface colour alone show selection. Apple says state changes must not rely on colour alone (apple-foundations/accessibility.md#accessibility-11, and color.md#color-26 for focus). Follow Apple: a selected item always also shows a check mark, a checkbox, a weight change or an indicator shape as well as the surface change.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| interaction-selection-01 | Show selection through a visible change to the element (surface colour or another element). | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-11): follow Apple: the selected look is `--accent-subtle` surface plus a non-colour cue (check mark, checkbox, bold label or indicator bar shape), never the fill alone. | interaction |
| interaction-selection-02 | A whole component or only part of it can be selected. | adopt | Interaction page states which part carries the selected look per component (row, chip, segment). | interaction |
| interaction-selection-03 | Selection must work by pointer, keyboard and voice, not one input only. | adapt | Desktop scope: click and keyboard (Space toggles, arrow keys move in single-select groups); voice follows from proper roles (`aria-selected`, `aria-checked`). | interaction, accessibility |
| interaction-selection-04 | Indicate selection with a check mark, a checkbox, a surface change, or a combination. | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-11): follow Apple: always a combination, check mark or checkbox plus surface, using the system's angular check icon. | interaction, checkbox-radio |
| interaction-selection-05 | Cards, checkboxes, chips, data tables, icon buttons, list items, menu items, pickers, radios, segmented buttons, sliders and switches carry a selected state. | adapt | The system's equivalents (`c-card`, checkbox-radio, `c-table` rows, menu items, switch, toggle buttons) each list their selected look; components the system lacks are skipped. | card, checkbox-radio, data-table, menu, switch, button |
| interaction-selection-06 | Navigation and tabs mark the current item with an active indicator. | adapt | Nav item and tab show the current item with an accent indicator bar (not a left-border highlight on a card) plus accent icon and label. | nav-item, tabs |
| interaction-selection-07 | The active indicator's colour and shape may differ by component. | adapt | One indicator per component, drawn with cut corners, nothing rounded: tab underline bar, nav item filled `--accent-subtle` block with `--cut-s`. | tabs, nav-item |
| interaction-selection-08 | Only one item is selected at a time in navigation and tabs. | adopt | `aria-current="page"` on one nav item; one `aria-selected` tab. | nav-item, tabs |
| interaction-selection-09 | Select on touch by long press, two-finger touch or a shortcut such as tapping an avatar. | leave | outside the desktop-only scope: touch gestures. | - |
| interaction-selection-10 | Enter selection mode by long press or shortcut, add with taps, exit by deselecting all or by a toolbar action. | adapt | Desktop equivalent: selecting the first row's checkbox enters selection mode and shows a bulk-action bar; Escape or a "Clear selection" action exits. | data-table, interaction |
| interaction-selection-11 | Long press and drag to select in batches, unless that gesture already moves items. | adapt | Desktop equivalent: Shift-click selects a range, Ctrl/Cmd-click adds one; drag is never both move and select on the same items. | data-table, interaction |
| interaction-selection-12 | On desktop, checkboxes are always visible when selection is the main activity. | adopt | Tables whose job is bulk action show the checkbox column at rest. | data-table, tool-page |
| interaction-selection-13 | When selection is secondary, show an item's checkbox on hover, and all checkboxes once one item is selected. | adapt | Show on hover and on keyboard focus of the row (Apple accessibility-25: no hover-only actions); after the first selection all checkboxes stay visible. The checkbox slot is reserved so nothing moves when it appears. | data-table, interaction |
