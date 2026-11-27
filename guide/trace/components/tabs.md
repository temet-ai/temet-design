---
session_id:
  - 1e090cc2-cff5-4dc8-a6d1-c298005750f3
---

# Trace: Tabs

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| tabs-01: Tabs show views of one thing | reference/components/tabs.md | yes | Usage: "Two to six views of one session, fleet or project"; Best practices: "Use tabs for views of one thing" |
| tabs-02: A tab only switches the panel, never an action | reference/components/tabs.md | yes | Usage: "Starting an action, such as running the checks: Button" |
| tabs-03: No tabs for steps in order | reference/components/tabs.md | yes | Usage: "Steps that must be done in order: a Form with Back and Next buttons"; Do and don't: "Steps in order move forward with buttons" |
| tabs-04: Main pages are nav items, not tabs | reference/components/tabs.md | yes | Owned by nav-bar; linked from Usage: "The main pages of the app: Navigation item in the Nav bar" |
| tabs-05: Panel controls affect only that panel | reference/components/tabs.md | yes | Best practices: "Keep each panel's controls to that panel" |
| tabs-06: Label with a noun naming the panel | reference/components/tabs.md | yes | Best practices: "Name each tab with a short noun"; Do and don't: "Each tab is a short noun that names a part of the session" |
| tabs-07: One or two words, one line, never wrap | reference/components/tabs.md | yes | Best practices: "Name each tab with a short noun" (each stays on one line) |
| tabs-08: Labels in sentence case | reference/components/tabs.md | yes | Owned by writing; linked from Best practices: "Name each tab with a short noun" (see Writing) |
| tabs-09: Two to six tabs | reference/components/tabs.md | yes | Usage: "Two to six views of one session, fleet or project" |
| tabs-10: More than six: merge panels, no scrolling or overflow | reference/components/tabs.md | yes | Best practices: "Keep all tabs in one row" (merge panels; a scrolling row or an overflow tab hides tabs) |
| tabs-11: No pop-up or select for a few tabs | reference/components/tabs.md | yes | Do and don't: "A select hides the other views behind a click" |
| tabs-12: One row of tabs only | reference/components/tabs.md | yes | Best practices: "Keep all tabs in one row" (a second row hides tabs) |
| tabs-13: Secondary-tab style: text label, 2 px line, no fill | reference/components/tabs.md | yes | Anatomy: Indicator and Divider; Specs: Label colour row, Indicator row |
| tabs-14: Always show the tab row | reference/components/tabs.md | yes | Best practices: "Keep the row and every tab, even when a panel is empty" |
| tabs-15: Row on the top edge of the panel, nothing between | reference/components/tabs.md | yes | Best practices: "Put the row directly above its panel"; Specs: Row to panel (12 px) |
| tabs-16: Left-aligned at content width, not equal fifths | reference/components/tabs.md | yes | Anatomy: "Each tab is as wide as its label"; Specs: Gap between tabs (24 px) |
| tabs-17: Inset the tab view with a margin of page area | reference/components/tabs.md | yes | Owned by layout |
| tabs-18: 1 px --rule divider under the row, panel not boxed | reference/components/tabs.md | yes | Anatomy: Divider and Panel ("no box of its own"); Specs: Divider under the row |
| tabs-19: Divider is in the row height; indicator overlaps it | reference/components/tabs.md | yes | Anatomy: "Indicator: a 2 px --accent line under the chosen tab, lying over the divider" |
| tabs-20: Chosen tab: line plus colour change | reference/components/tabs.md | yes | States: "the chosen tab is --text with the indicator under it"; Anatomy: Indicator (the chosen tab keeps the same weight now) |
| tabs-21: Indicator 2 px --accent, full tab width | reference/components/tabs.md | yes | Anatomy: Indicator; Specs: Indicator row (2 px, --accent; --line-2 replaces --size-indicator) |
| tabs-22: Indicator marks current place; accent owned by colour | reference/components/tabs.md | yes | Owned by colour; linked from States: "The indicator marks the current place: see Colour" |
| tabs-23: Indicator has square ends | reference/components/tabs.md | no | Dawid's rule: no pills or fully rounded shapes |
| tabs-24: Segmented control with fully rounded outer shape | reference/components/tabs.md | no | Dawid's rule: no pills or fully rounded shapes |
| tabs-25: Chosen weight must not shift neighbours | reference/components/tabs.md | yes | States: "Every tab keeps one weight, so nothing in the row shifts when the choice moves" |
| tabs-26: Rest --text-muted, hover and chosen --text | reference/components/tabs.md | yes | States: rest, hover and chosen colours; Specs: Label colour row |
| tabs-27: Rest, hover, focus, chosen and pressed looks | reference/components/tabs.md | yes | States: Rest, Hover, Focus, Pressed and Chosen drawings; Owned by interaction; linked from States |
| tabs-28: No ripple, state layers or elevation | reference/components/tabs.md | yes | Owned by interaction; linked from States: "Hover, focus and pressed come from Interaction states" |
| tabs-29: Visible focus ring on the focused tab | reference/components/tabs.md | yes | States: Focus drawing |
| tabs-30: Never disable or hide a tab; explain an empty panel | reference/components/tabs.md | yes | Best practices: "Keep the row and every tab, even when a panel is empty" |
| tabs-31: Optional count in --type-caption, 8 px after label | reference/components/tabs.md | yes | Anatomy: Count; Specs: Count and Label to count (8 px); Variants: With counts |
| tabs-32: Count limited to four characters; kept current | reference/components/tabs.md | yes | Anatomy: "up to four characters, such as 99+"; Variants: "The count changes as the panel does" |
| tabs-33: A count is not a red badge | reference/components/tabs.md | yes | Specs: Count row (--text-muted, plain text); Owned by colour |
| tabs-34: Count only where the number tells something | reference/components/tabs.md | yes | Variants: With counts ("Only on panels that list items") |
| tabs-35: Tab icons optional, 16 px, on every tab or none | reference/components/tabs.md | yes | Best practices: "Keep tabs to words" (a 16 px icon before the label when every tab has one) |
| tabs-36: No icon-only tabs | reference/components/tabs.md | yes | Best practices: "Keep tabs to words" (a tab is never an icon alone) |
| tabs-37: 40 px row (--size-control-lg) | reference/components/tabs.md | yes | Specs: Tab height (--size-control-lg, 40 px) |
| tabs-38: Whole tab is the click target | reference/components/tabs.md | yes | Anatomy: Tab ("The whole tab, the full height of the row, is clickable") |
| tabs-39: No density on tabs by default | reference/components/tabs.md | yes | Owned by layout |
| tabs-40: Click chooses the tab; panel changes at once | reference/components/tabs.md | yes | Behaviour: table row "Click a tab"; "The panel changes at once" |
| tabs-41: Indicator slides in --d-small with an ease | reference/components/tabs.md | yes | Behaviour: "The indicator slides to the chosen tab in --d-small on --ease-spatial"; Specs: Indicator slide (now 200 ms, spatial curve) |
| tabs-42: Reduced motion: indicator jumps | reference/components/tabs.md | yes | Behaviour: "jumps there with reduced motion"; Specs: Indicator slide |
| tabs-43: Arrow keys move between tabs; roving tabindex | reference/components/tabs.md | yes | Behaviour: table row "Left and Right arrows on a tab"; Accessibility: "Only the chosen tab is in the tab order" |
| tabs-44: Arrows also choose; slow panels use Enter or Space | reference/components/tabs.md | yes | Behaviour: table rows "Left and Right arrows on a tab" and "Arrows where a panel is slow to fill" |
| tabs-45: Arrows wrap at the ends | reference/components/tabs.md | yes | Behaviour: table row "Left and Right arrows on a tab" ("at the ends it wraps") |
| tabs-46: Home and End go to first and last tab | reference/components/tabs.md | yes | Behaviour: table row "Home and End" |
| tabs-47: Tab goes from a tab into the panel | reference/components/tabs.md | yes | Behaviour: table row "Tab key"; Accessibility: "The panel has tabindex=0" |
| tabs-48: Space or Enter chooses a focused tab | reference/components/tabs.md | yes | Behaviour: table row "Arrows where a panel is slow to fill" (Enter or Space chooses the tab that has focus) |
| tabs-49: Tab roles and aria attributes | reference/components/tabs.md | yes | Accessibility: "Use the tab roles"; "Name the row" |
| tabs-50: Accessible name is the visible label | reference/components/tabs.md | yes | Accessibility: "Use the label as the tab's name" (add words only when the label alone is unclear) |
| tabs-51: Count is read with the label | reference/components/tabs.md | yes | Accessibility: "Use the label as the tab's name" (the count is read with it, as "Agents, 4") |
| tabs-52: Keep the selected tab visible; scrolling row is a fallback | reference/components/tabs.md | yes | Best practices: "Keep all tabs in one row" (the row does not scroll; panels are merged) |
| tabs-53: Tabs scroll away with the page | reference/components/tabs.md | yes | Behaviour: "The row scrolls with the page" |
| tabs-54: Each panel keeps its own state | reference/components/tabs.md | yes | Behaviour: "Each panel keeps its scroll, filters and open items when people leave it and come back" |
| tabs-55: No swipeable content in a tab panel; no swipe to switch | reference/components/tabs.md | yes | Best practices: "Switch panels by click and key" (no swipe; nothing that scrolls sideways) |
| tabs-56: Segmented control chooses a mode; tabs switch a panel | reference/components/tabs.md | yes | Owned by button; Variants, Groups: "A connected group chooses how one view is shown, such as the span of a cost chart"; Tabs Usage points to it |
| tabs-57: Segmented control holds two to five segments | reference/components/tabs.md | yes | Owned by button; Variants, Groups: "It holds two to five segments" |
| tabs-58: One control type in a segmented control | reference/components/tabs.md | yes | Owned by button; Variants, Groups: "every one a choice or every one an action" |
| tabs-59: Equal width, one label type, short nouns, no wrap | reference/components/tabs.md | yes | Owned by button; Variants, Groups: "Every segment takes the width of the widest one" |
| tabs-60: Segmented labels in sentence case | reference/components/tabs.md | yes | Owned by button; Variants, Groups: the group's labels are short words; sentence case from Writing |
| tabs-61: Icon-only segment has a tooltip and a name | reference/components/tabs.md | yes | Owned by button; Variants, Groups: "An icon segment has a name and a Tooltip" |
| tabs-62: Segmented control is as wide as its labels | reference/components/tabs.md | yes | Owned by button; Variants, Groups: "the group is never stretched to fill its row" |
| tabs-63: Segmented height and 1 px --rule-strong outline | reference/components/tabs.md | yes | Owned by button; Variants, Groups: "It takes the button heights below"; Specs: Connected group, shared edge |
| tabs-64: Selected segment: fill and check mark | reference/components/tabs.md | yes | Owned by button; Variants, Toggle buttons: a fill and a doubled edge mark the chosen segment (no check mark) |
| tabs-65: Segmented control radiogroup roles and keys | reference/components/tabs.md | yes | Owned by button; Accessibility: "Make a connected group one stop in the tab order" (radiogroup, arrows move and choose) |
| tabs-66: Spring loading for segments | reference/components/tabs.md | no | outside the desktop-only scope: Apple's spring loading needs a Magic Trackpad drag and force click |
| tabs-67: Swipe, touch ripple, touch scrolling, 48 dp targets | reference/components/tabs.md | no | outside the desktop-only scope: touch-first gestures from Material tabs |
| tabs-68: iOS tab bar, iPadOS, tvOS and visionOS tab bars | reference/components/tabs.md | no | outside the desktop-only scope: phone, tablet, TV and headset navigation |

## Older desktop guides

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| 2009-controls-92: A segmented control acts as radio buttons or checkboxes; a click acts immediately. | reference/apple-desktop/2009-controls.md | yes | Owned by button; Variants, Groups: "A connected group chooses how one view is shown"; Accessibility: "Make a connected group one stop in the tab order" |
| 2009-controls-93: Use a segmented control for a few closely related choices on a selected object, or to switch views; it is not attached to panes like tabs. | reference/apple-desktop/2009-controls.md | yes | Owned by button; Variants, Groups: "A connected group chooses how one view is shown ... switches no panel; Tabs do that"; Tabs Usage points to it |
| 2009-controls-95: Segments hold icons or text, never both; text labels below icon segments are allowed. | reference/apple-desktop/2009-controls.md | yes | Owned by button; Variants, Groups: "all words or all icons" |
| 2009-controls-97: Every segment has the same width. | reference/apple-desktop/2009-controls.md | yes | Owned by button; Variants, Groups: "Every segment takes the width of the widest one" |
| 2009-indicators-text-view-controls-97: Tab view: tabs centred across the top of the content area. | reference/apple-desktop/2009-indicators-text-view-controls.md | yes | Anatomy: Tab ("as wide as its label"); Specs: Gap between tabs |
| 2009-indicators-text-view-controls-98: Two to about six tabs. | reference/apple-desktop/2009-indicators-text-view-controls.md | yes | Usage: "Two to six views of one session, fleet or project" |
| 2009-indicators-text-view-controls-99: Each tab is attached to its pane; controls in a pane affect only that pane. | reference/apple-desktop/2009-indicators-text-view-controls.md | yes | Best practices: "Keep each panel's controls to that panel" |
| 2009-indicators-text-view-controls-101: No multiple rows of tabs. | reference/apple-desktop/2009-indicators-text-view-controls.md | yes | Best practices: "Keep all tabs in one row" (merge panels; no overflow menu) |
| 2009-indicators-text-view-controls-109: Tab view look (rounded bezel tabs). | reference/apple-desktop/2009-indicators-text-view-controls.md | no | superseded by the current HIG; components/tabs.md; underline tabs, not bezel tabs |
| 2009-indicators-text-view-controls-110: A pop-up atop a group box is centred along its top. | reference/apple-desktop/2009-indicators-text-view-controls.md | no | superseded by the current HIG; components/tabs.md; panes switch with tabs or a connected group, not a pop-up |
| 2009-panels-and-dialogs-80: A preferences toolbar is not customisable and has no show/hide control. | reference/apple-desktop/2009-panels-and-dialogs.md | yes | Best practices: "Keep the order fixed"; "Keep the row and every tab" |
| 2009-panels-and-dialogs-83: Preferences remember the last selected pane. | reference/apple-desktop/2009-panels-and-dialogs.md | yes | Behaviour: "the page opens again on the tab chosen last" |
| 2009-windows-32: Preferences toolbars: items aren't menu commands and aren't customisable. | reference/apple-desktop/2009-windows.md | yes | Best practices: "Keep the order fixed"; "Keep the row and every tab" |
| 2009-windows-76: Changeable-pane windows reopen in their previous pane during a session and return to defaults after quit; show the last-selected pane when all panes are visible. | reference/apple-desktop/2009-windows.md | yes | Behaviour: "the page opens again on the tab chosen last" |
| 2009-68: A pane is changeable content in a window, switched by a button or pop-up menu. | reference/apple-desktop/2009.md | yes | Usage: "Two to six views of one session, fleet or project" |
| 2009-82: A segmented control changes modes or views; each segment is a state. | reference/apple-desktop/2009.md | yes | Owned by button; Variants, Groups: "A connected group chooses how one view is shown"; Accessibility: "Make a connected group one stop in the tab order" |
| 2009-92: A tab view presents information in several panes. | reference/apple-desktop/2009.md | yes | Usage; Best practices: "Use tabs for views of one thing" |
| 2014-controls-and-views-65: Segmented control: two or more segments for a few related choices or to switch views; exclusive or inclusive | reference/apple-desktop/2014-controls-and-views.md | yes | Owned by button; Variants, Groups: "A connected group chooses how one view is shown"; Accessibility: "Make a connected group one stop in the tab order" |
| 2014-controls-and-views-68: All segments the same width | reference/apple-desktop/2014-controls-and-views.md | yes | Owned by button; Variants, Groups: "Every segment takes the width of the widest one" |
| 2014-controls-and-views-135: Tab view for two to about six closely related peer panes; switching doesn't resize the window | reference/apple-desktop/2014-controls-and-views.md | yes | Usage: "Two to six views of one session, fleet or project" |
| 2014-controls-and-views-136: Tab control centred on the top edge of an outlined, inset pane | reference/apple-desktop/2014-controls-and-views.md | no | superseded by the current HIG; components/tabs.md; the row sits at the start above the panel, which has no box of its own |
| 2014-controls-and-views-137: Each pane's controls affect only that pane; window-wide controls sit outside the tab view | reference/apple-desktop/2014-controls-and-views.md | yes | Best practices: "Keep each panel's controls to that panel" |
| 2014-controls-and-views-140: No pop-up menu as a tab switcher; too many tabs means refactoring the hierarchy | reference/apple-desktop/2014-controls-and-views.md | yes | Do and don't: "A select hides the other views behind a click"; Best practices: "Keep all tabs in one row" (merge panels) |
| 2014-panels-dialogs-alerts-63: Pane switcher is not customizable or hideable | reference/apple-desktop/2014-panels-dialogs-alerts.md | yes | Best practices: "Keep the order fixed"; "Keep the row and every tab" |
| 2014-windows-21: A toolbar showing a subset defaults to all options; one showing all defaults to the last pane | reference/apple-desktop/2014-windows.md | yes | Behaviour: "the page opens again on the tab chosen last" |
| g30-06-83: Tab widths proportional to labels, not fixed | reference/desktop-guides/gnome-3-0-controls.md | yes | Anatomy: Tab ("as wide as its label") |
| gnc-03-10: Tabs hold a mutable set of items (pages, documents, images). | reference/desktop-guides/gnome-current-patterns-navigation.md | no | superseded by the current HIG; components/tabs.md; tabs are a fixed set of views of one thing, not documents that come and go |
| gnc-03-13: Tab bar always shown if tabs are integral, else hidden until more than one tab. | reference/desktop-guides/gnome-current-patterns-navigation.md | yes | Best practices: "Keep the row and every tab, even when a panel is empty" (the row is always shown) |
| jlf-07-17: Tabbed pane: tabs at top (or any side), extra rows made automatically, tabs do not move when activated, no separator under the active tab. | reference/desktop-guides/java-2001-ch07-windows-and-panes.md | yes | Best practices: "Keep all tabs in one row"; Anatomy: "Indicator ... lying over the divider", Panel with "no box of its own" |
| jlf-07-18: Use tabbed panes for preferences and for different views of the same information or different parts of one unit. | reference/desktop-guides/java-2001-ch07-windows-and-panes.md | yes | Usage: "Two to six views of one session, fleet or project"; Best practices: "Use tabs for views of one thing" |
| o06-08-02: Contextual tabs follow every rule for ordinary tabs | reference/desktop-guides/office-2006-contextual-tabs.md | no | superseded by the current HIG; components/tabs.md; the system has no contextual tabs; the set of tabs is fixed |
| o06-08-03: If an object's controls do not fit one tab, split them over several contextual tabs | reference/desktop-guides/office-2006-contextual-tabs.md | no | superseded by the current HIG; components/tabs.md; the system has no contextual tabs; the set of tabs is fixed |
| o06-08-05: If there are several, the leftmost contextual tab is selected | reference/desktop-guides/office-2006-contextual-tabs.md | no | superseded by the current HIG; components/tabs.md; the system has no contextual tabs; the set of tabs is fixed |
| o06-08-06: Once shown, contextual tabs behave like normal tabs | reference/desktop-guides/office-2006-contextual-tabs.md | no | superseded by the current HIG; components/tabs.md; the system has no contextual tabs; the set of tabs is fixed |
| o06-08-07: Contextual tabs disappear when the object is no longer selected | reference/desktop-guides/office-2006-contextual-tabs.md | no | superseded by the current HIG; components/tabs.md; a tab never disappears |
| o06-08-08: After they disappear, the first tab is selected, not the last-used one | reference/desktop-guides/office-2006-contextual-tabs.md | no | superseded by the current HIG; components/tabs.md; the system has no contextual tabs; the set of tabs is fixed |
| o06-08-09: If several object types with contextual tabs are selected at once, all their tabs show | reference/desktop-guides/office-2006-contextual-tabs.md | no | superseded by the current HIG; components/tabs.md; the system has no contextual tabs; the set of tabs is fixed |
| o06-08-11: Contextual tabs are not selected automatically when an existing object is selected | reference/desktop-guides/office-2006-contextual-tabs.md | no | superseded by the current HIG; components/tabs.md; the system has no contextual tabs; the set of tabs is fixed |
| o06-08-13: Deselecting and reselecting the same object restores the selected contextual tab | reference/desktop-guides/office-2006-contextual-tabs.md | no | superseded by the current HIG; components/tabs.md; the system has no contextual tabs; the set of tabs is fixed |
| o06-08-15: The label spans the full width of the object's contextual tabs | reference/desktop-guides/office-2006-contextual-tabs.md | no | superseded by the current HIG; components/tabs.md; the system has no contextual tabs; the set of tabs is fixed |
| o06-08-17: Labels have no icons | reference/desktop-guides/office-2006-contextual-tabs.md | no | superseded by the current HIG; components/tabs.md; a tab may carry an icon when every tab has one |
| o06-08-21: The number of contextual tabs varies with the object's control count | reference/desktop-guides/office-2006-contextual-tabs.md | no | superseded by the current HIG; components/tabs.md; the system has no contextual tabs; the set of tabs is fixed |
| o06-08-22: Keep contextual tabs per object few; one where possible | reference/desktop-guides/office-2006-contextual-tabs.md | no | superseded by the current HIG; components/tabs.md; the system has no contextual tabs; the set of tabs is fixed |
| o06-08-23: Do not repeat core-tab controls on contextual tabs | reference/desktop-guides/office-2006-contextual-tabs.md | no | superseded by the current HIG; components/tabs.md; the system has no contextual tabs; the set of tabs is fixed |
| o06-03-25: A control exists on one tab only | reference/desktop-guides/office-2006-ribbon-controls.md | yes | Best practices: "Keep each panel's controls to that panel" |
| o06-02-15: Every other tab is specific to the application's activities | reference/desktop-guides/office-2006-ribbon.md | yes | Usage: "Two to six views of one session, fleet or project"; Best practices: "Use tabs for views of one thing" |
| o06-02-16: The leftmost tab is selected every time the application starts | reference/desktop-guides/office-2006-ribbon.md | yes | Behaviour: "the page opens again on the tab chosen last" |
| o06-02-17: The tab selected at last close is not selected at next start | reference/desktop-guides/office-2006-ribbon.md | yes | Behaviour: "the page opens again on the tab chosen last" |
| o06-02-18: Clicking a tab selects it and shows its controls | reference/desktop-guides/office-2006-ribbon.md | yes | Behaviour: table row "Click a tab" |
| o06-02-19: The selected tab does not change automatically from document selection (except contextual tabs) | reference/desktop-guides/office-2006-ribbon.md | yes | Best practices: "Switch panels by click and key" |
| o06-02-20: Controls of one tab at a time | reference/desktop-guides/office-2006-ribbon.md | yes | Behaviour: "Click a tab": "its panel replaces the one shown" |
| o06-02-21: Only one tab can be selected | reference/desktop-guides/office-2006-ribbon.md | yes | Behaviour: "Click a tab": "its panel replaces the one shown" |
| o06-02-22: Tabs sit on one row, never wrapped | reference/desktop-guides/office-2006-ribbon.md | yes | Best practices: "Keep all tabs in one row" |
| o06-02-23: Tab height does not change when switching tabs | reference/desktop-guides/office-2006-ribbon.md | yes | Specs: Tab height (--size-control-lg, 40 px) |
| o06-02-24: Tab width follows the label length | reference/desktop-guides/office-2006-ribbon.md | yes | Anatomy: Tab ("as wide as its label") |
| o06-02-25: Selecting a tab does not change its width or height | reference/desktop-guides/office-2006-ribbon.md | yes | States: "Every tab keeps one weight" |
| o06-02-29: Only tabs show when minimised | reference/desktop-guides/office-2006-ribbon.md | no | superseded by the current HIG; components/tabs.md; the row is always shown; there is no minimised state |
| o06-02-32: No tab is selected while minimised | reference/desktop-guides/office-2006-ribbon.md | no | superseded by the current HIG; components/tabs.md; the row is always shown; there is no minimised state |
| o06-02-41: Wheel down goes to the tab on the right, up to the left | reference/desktop-guides/office-2006-ribbon.md | no | superseded by the current HIG; components/tabs.md; panels switch by click and key only |
| o06-02-43: Tab scrolling does not wrap | reference/desktop-guides/office-2006-ribbon.md | no | superseded by the current HIG; components/tabs.md; the row never scrolls |
| o06-02-44: Tab scrolling is off while minimised | reference/desktop-guides/office-2006-ribbon.md | no | superseded by the current HIG; components/tabs.md; the row never scrolls |
| o06-02-45: Keep the number of tabs small, about five to nine | reference/desktop-guides/office-2006-ribbon.md | no | superseded by the current HIG; components/tabs.md; two to six tabs |
| o06-02-46: Each control lives on one tab only | reference/desktop-guides/office-2006-ribbon.md | yes | Best practices: "Keep each panel's controls to that panel" |
| o06-02-48: Most basic activities work from the first tab alone | reference/desktop-guides/office-2006-ribbon.md | no | superseded by the current HIG; components/tabs.md; tabs are not ranked by use; the order is fixed |
| o06-02-49: The most used controls go on the first tab | reference/desktop-guides/office-2006-ribbon.md | no | superseded by the current HIG; components/tabs.md; tabs are not ranked by use; the order is fixed |
| o06-02-50: Frequency alone does not decide the first tab; logical organisation counts | reference/desktop-guides/office-2006-ribbon.md | no | superseded by the current HIG; components/tabs.md; tabs are not ranked by use; the order is fixed |
| o06-02-69: Keep four to seven groups per tab | reference/desktop-guides/office-2006-ribbon.md | no | superseded by the current HIG; components/tabs.md; ribbon groups do not exist; a panel is the page's own layout |
| o06-06-49: The selected tab curves at its lower corners where it meets the Ribbon | reference/desktop-guides/office-2006-visual-appearance.md | yes | Anatomy: Indicator "lying over the divider"; Panel with "no box of its own" |
| o06-06-54: Normal tab: no demarcation lines | reference/desktop-guides/office-2006-visual-appearance.md | yes | Anatomy: Tab, Divider (a line under the whole row, none between tabs) |
| o06-06-56: Selected tab: a lighter background than the unselected tabs | reference/desktop-guides/office-2006-visual-appearance.md | no | superseded by the current HIG; components/tabs.md; the chosen tab is marked by the indicator line, with no fill |
| o06-06-58: Unselected tabs look flat, not like tabs | reference/desktop-guides/office-2006-visual-appearance.md | yes | States: Rest ("--text-muted") |
| w95-07-169: A tab control divides one window into logical pages. | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Usage; Best practices: "Use tabs for views of one thing" |
| w95-07-171: Use one row of tabs; avoid multiple rows or scrolling tabs; consider sets of pages instead. | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Best practices: "Keep all tabs in one row" (merge panels) |
| w95-09-29: Use a workbook for ordered content; optionally add a contents section listing the content, usable as navigation. | reference/desktop-guides/windows-1995-ch09-window-management.md | no | superseded by the current HIG; components/tabs.md; tabs are not used for steps that must be done in order |
| w95-11-72: An open object stays a working member of its container; any number can be open; closing the container closes their windows. | reference/desktop-guides/windows-1995-ch11-ole-objects.md | yes | Behaviour: "the tabs go when the page goes" |
| w95-12-48: The browser has Contents, Index and Find tabs by default and can have more. | reference/desktop-guides/windows-1995-ch12-user-assistance.md | yes | Best practices: "Name each tab with a short noun" (Contents, Index and Find are nouns) |
| w95-13-56: Keep tabs a consistent width in a window; size an oversized tab larger; truncate variable labels with an ellipsis after a maximum. | reference/desktop-guides/windows-1995-ch13-visual-design.md | no | superseded by the current HIG; components/tabs.md; labels are short nouns and never truncate; width follows the label |
| w95-gl-19: Tab control navigates between pages of information. | reference/desktop-guides/windows-1995-glossary.md | yes | Usage: "Two to six views of one session, fleet or project"; Best practices: "Use tabs for views of one thing" |
| w99-08-213: A tab control groups several logical pages in one window, like file dividers. | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Usage: "Two to six views of one session, fleet or project"; Best practices: "Use tabs for views of one thing" |
| w99-08-215: With no suitable control on the page, leave focus on the tab. | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Accessibility: "The panel has tabindex=\"0\", so Tab goes straight into it" |
| w99-08-216: Tabs are text labels sized to the label or a fixed width, in the system font. | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Best practices: "Keep tabs to words"; Specs: Label size and weight |
| w99-08-218: Use one row of tabs; avoid multiple rows and scrolling tab rows; split into sets with another control or use subordinate dialogs. | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Best practices: "Keep all tabs in one row" |
| w99-08-219: Tabs can sit at the top, left, right or bottom; the top is the default. | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Best practices: "Put the row directly above its panel" |
| w99-10-19: Workbook: views as sections of one window, navigated by tabs | reference/desktop-guides/windows-1999-ch10-window-management.md | yes | Usage: "Two to six views of one session, fleet or project"; Best practices: "Use tabs for views of one thing" |
| w99-14-153: Tabs share one width; an oversized label gets a larger tab; variable labels size to fit up to a maximum then truncate with an ellipsis | reference/desktop-guides/windows-1999-ch14-visual-design.md | no | superseded by the current HIG; components/tabs.md; labels are short nouns and never truncate; width follows the label |
