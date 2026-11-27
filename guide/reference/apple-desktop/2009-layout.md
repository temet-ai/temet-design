---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Apple Human Interface Guidelines (2009): Layout guidelines"
document: "Apple Human Interface Guidelines (2009)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/Apple%20Human%20Interface%20Guidelines%20%282009%29.pdf
pdf_pages: "347-366"
printed_pages: "347-366"
chapters: [Layout Guidelines]
read: in full
guide_pages: [app-shell, button, checkbox-radio, data-table, divider, form, layout, nav-item, panel, popover-dialog, principles, spacing, surface, tabs, text-styles, writing]
---

# Apple Human Interface Guidelines (2009): Layout guidelines

## Chapter structure

Chapter 16, "Layout Guidelines", printed and PDF pages 347-366. It opens with the layout principles (centre
equalisation, alignment, white space, visual balance, consistency), then gives worked examples: regular-size controls
(a simple preferences window, a tabbed window, a standard alert, a dialog with a list view, with and without an icon),
small and mini controls (two panels), three ways to group the same controls (white space, separators, group boxes) and
the placement of text and controls in a bottom bar (regular and small).

Each example is a screenshot followed by an overlay figure with callouts ("Equal space on three sides", "Right-align
labels and label colons", "Left-align stacked items", "Control widths consistent"). The pixel values are stated in the
text as the values the example window uses, not as fixed rules, except the bottom-bar values and the 64 x 64 alert
icon. The grouping figures (16-19 to 16-24) were viewed as rendered pages: they print callouts but no pixel values. Interface Builder guidance
(Aqua guides, layout rectangles, Content Border settings) is tool detail.

## Rules

### Layout Guidelines

#### Introduction

- The guidelines mostly do not dictate exact pixel values; they describe centre equalisation, text and control
  alignment, white space and visual balance.
- Be consistent; bend a guideline only in a consistent way. People ignore symmetry and balance but notice
  inconsistency, and assume a difference has a function. Any inconsistency should be there to call attention to an
  element.
- Inconsistency also reads as poor design: users won't notice 18 px margins instead of the typical 20 px, but will
  notice a left margin wider than the right.
- Use Interface Builder and its Aqua guides to get the spacing (tool detail).

#### Positioning Regular-Size Controls in a Window Body

- Follow these guidelines for a clean, balanced look; most apply to all windows, though some are specific to the
  examples.

##### A Simple Preferences Window

- An application with extensive preferences would use a toolbar of categories instead.
- Centre equalisation: visual weight balanced left and right of the content area. It is not centre justification (equal
  items or characters each side of a centre line). Content is always centre-equalised in windows and panes; category
  labels on the left balance more controls on the right.
- Stacked labels and controls line up vertically; aligned controls read as equal in importance and independent. A
  dependent control is indented under the control it depends on.
- Category labels and their colons are right-aligned; checkboxes and radio buttons left-aligned. Right-aligned labels
  show which controls each label describes.
- Adequate, consistent margins and spaces show the relationships between groups and the flow of the window.
- Spacing between members of a set (radio buttons in a group) is given in each control's own section.

| Measurement (preferences window, regular controls, Figure 16-4) | Pixels |
|---|---|
| Above and below each horizontal separator (equal) | 12 |
| Margin at left, right and bottom window edges (equal on three sides) | 20 |
| Between individual controls | 8 |
| Bottom of title bar (or toolbar) to the top controls | 14 |
| Main controls to the Help button at the lower edge | 18 (at least 16 recommended) |

##### A Tabbed Window

- Same guidelines as the preferences window, plus more.
- Centre-equalised overall; controls also balanced within each group box, so the farthest control on each side is the
  same distance from the box's sides.
- Always centre a tab view within a window.
- Colons of stacked labels right-aligned; stacked controls left-aligned when appropriate; similar controls have
  consistent widths (Font pop-ups and Size combo boxes the same size in each group box).

| Measurement (tabbed window, regular controls, Figure 16-8) | Pixels |
|---|---|
| Sides of group boxes to the tab pane's side edges (equal both sides) | 16 |
| Sides and bottom of the tab pane to the window edges (equal on three sides) | 20 |
| Bottom control in each group box to the box's lower edge | 16 |
| Upper edge of each group box to its top control | 10 |
| Bottom of the title bar (or toolbar) to the top of the tab bar | 12 |

##### A Standard Alert

- Standard alerts lay themselves out; you are responsible for: a 64 x 64 px application icon; both main message text
  and informative text (an alert with only message text is incomplete); the action button always in the bottom-right
  corner.
- The action button completes the action the user started before the alert. It is not always the default (the default
  has colour, pulses and takes Return or Enter). Where the action is dangerous (data loss) the default may be Cancel,
  but then Cancel is not in the action-button position.

| Measurement (standard alert, Figure 16-10) | Pixels |
|---|---|
| Application icon | 64 x 64 |
| Bottom margin (same as other windows and dialogs) | 20 |
| Side margins (equal both sides) | 24 |

##### A Dialog with a List View

- Applies to any dialog type that holds a list view for a large set of items.
- Without an icon: left-align the list with any introductory text above it; left-align the leftmost button (or Help)
  with the list; right-align the rightmost button with the list.
- With an icon: icon left of the introductory text (or of the list if there is no text); left-align introductory text,
  list and leftmost button; a Help button is left-aligned with the icon and is the only element directly below the
  icon.

| Measurement (dialog with list view, Figures 16-11 and 16-12) | Pixels |
|---|---|
| Side margins, no icon (equal both sides) | 20 |
| Side margins, with icon (equal both sides) | 20 |
| Buttons below the list | aligned with the list's side edges |

#### Positioning Small and Mini Controls in a Window Body

- Use smaller controls only when necessary; regular size is the first choice.
- Smaller controls suit tight space: tool panels, other panels, Automator actions.
- Avoid mixing control sizes in one window. In a multi-pane window, small or mini inside the pane and regular outside
  is acceptable, but all panes use the same size.

##### Layout Example for Small Controls

- Centre-equalised; stacked controls aligned vertically; similar controls consistent in width and aligned; labels and
  colons right-aligned, stacked items left-aligned.
- Sections are labelled in bold instead of separators or group boxes, to save space.

| Measurement (panel with small controls, Figure 16-16) | Pixels |
|---|---|
| Margin at window sides and bottom (equal on three sides) | 20 |
| Same margin when the panel uses group boxes | narrower, such as 10 |
| Between groups of controls | 12 |
| Section label (such as "Icon labels") to the first control in the section | 8 |
| Title bar to the top item | 14 |

##### Layout Example for Mini Controls

- Stacked controls left-aligned; similar controls the same width; overall centre-equalised and balanced.
- Sections labelled in bold, no separators or group boxes.

| Measurement (panel with mini controls, Figure 16-18) | Pixels |
|---|---|
| Margin at window sides and bottom (equal on three sides) | 20 |
| Between groups of controls | 12 |
| Section label (such as "Slideshow settings") to the first control | 8 |
| Title bar to the top item | 10 |

##### Spacing by control size (from the examples)

| Measurement | Regular | Small | Mini |
|---|---|---|---|
| Side and bottom window margins | 20 | 20 (10 with group boxes) | 20 |
| Title bar to first item | 14 (12 to a tab bar) | 14 | 10 |
| Between individual controls | 8 | not stated | not stated |
| Between groups | 12 above and below a separator | 12 | 12 |
| Section label to first control | not stated | 8 | 8 |
| Controls to Help button | 18 (at least 16) | not stated | not stated |

#### Grouping Controls in a Window Body

- Grouping related controls helps users understand them and find the ones for an action. Three ways, for the same
  controls in a tabbed window: white space, separators, group boxes. None is more correct; choose by the aesthetic of
  your other windows and your workflow.
- White space: especially useful for small groups. Callouts: equal width both sides, equal height between section
  labels and first controls, equal space on three sides.
- Separators: a very efficient use of space; most useful when space is at a premium. Callouts: equal height between
  separator lines and controls, equal space on three sides.
- Group boxes: the strongest indication of distinct groups, but need the most space. Callouts: equal width both sides,
  equal height between the group box top edge and first controls, equal space on three sides.

##### Grouping figures: callouts and values

Viewed on rendered PDF pages 362-364. The same Preferences window (tabs General, Images, PDF; sections Thumbnails and
Background Colors) is drawn three ways. No figure prints a pixel value; the overlays mark equal spaces only.

| Figure | Callouts shown | Pixel values printed |
|---|---|---|
| 16-19 Example of grouping with white space | none (screenshot only) | none |
| 16-20 Example layout using white space | "Equal width on both sides" (left and right of the content); "Equal height between section labels and first controls" (Thumbnails and Background Colors labels to their first controls); "Equal space on three sides" (sides and bottom of the tab pane) | none |
| 16-21 Example of grouping with separators | none (screenshot only; section label followed by a separator line) | none |
| 16-22 Example layout using separators | "Equal height between separator lines and controls"; "Equal space on three sides" (twice: inside the tab pane, and between tab pane and window edges) | none |
| 16-23 Example of grouping with group boxes | none (screenshot only; small section titles above two boxes) | none |
| 16-24 Example layout using group boxes | "Equal width on both sides"; "Equal height between group box top edge and first controls"; "Equal space on three sides" | none |

Figures 16-7, 16-8 and 16-12 (viewed, PDF 352, 353, 355) print no pixel values. Figure 16-7 callouts: "Right-align
labels and label colons", "Left-align stacked items", "Control widths consistent" (twice: Font pop-ups; Size combo
boxes). Figure 16-8 callouts: "Equal width on both sides", "Equal height for top and bottom margins" (inside each group
box; the text gives 10 px top and 16 px bottom for the same window), "Equal space on three sides". Figure 16-12
callout: "Equal width on both sides"; it shows the Help button under the icon, the leftmost button (Other...) aligned
with the text and list, and Cancel then Join (default) at the right edge of the list.

Other figures checked for missing values: 16-17 (screenshot, no callouts) and 16-18 (callouts "Equal height between
section labels and first controls", "Equal space on three sides", no numbers; values come from the text and are in
the mini-controls table). 16-25 and 16-26 print 4 px, 2 px, 19 px and 14 px, all in the bottom-bar table.

#### Positioning Text and Controls in a Bottom Bar

- Bottom-bar controls are frequently used, less than toolbar controls, and closely related to the view directly above.
- Make the bar with a standard (not textured) window and a Large Bottom Border (regular controls) or Small Bottom
  Border (small controls); this draws a dark line separating bar from content and a light gradient (tool detail).
- Guidelines favour visual balance and consistent spacing: fewer pixels above a control than below, because precisely
  centred controls sit too close to the bottom edge.
- If the window has a source list and controls relate to the view it controls, left-align those controls with the
  source list's splitter.
- Text uses the small system font.

| Measurement | Regular controls (Figure 16-25) | Small controls (Figure 16-26) |
|---|---|---|
| Bar height (from "Bottom Bars", p. 214) | 32 | 22 |
| Dark separating line to tops of controls (excluding line and control edge) | 4 | 2 |
| Between individual controls or sets | 8 (consistent) | 8 |
| Left edge of bar to leftmost control | 8 (same as between controls) | 8 |
| Dark line to text baseline (including baseline, excluding line) | 19 | 14 |
| Bottom of label layout rectangle to bottom of bar | 6 | 1 |
| Controls for the view beside a source list | left-aligned with the splitter | left-aligned with the splitter |

## What still holds

- Consistency first: an inconsistency in spacing or alignment reads as meaningful, so it must be deliberate.
- Equal margins on both sides and the bottom; users notice unequal sides more than an off-by-two margin.
- Centre equalisation (balanced visual weight), not centre justification.
- Right-aligned labels beside left-aligned stacked controls in settings forms; indent dependent controls.
- Similar controls share a width.
- Equal space above and below a separator; tighter space inside groups than between them.
- Group with white space, separators or boxes by how much room there is; boxes cost the most.
- Prefer one control size per window; smaller sizes only where space demands, and the same in every pane.
- Alerts must carry both message and informative text, with the action button bottom right.
- Bottom-bar controls align with the pane edge above them and sit slightly above centre.
- Do not take the exact pixels as is: the system uses its own scale (--s1 4, --s2 8, --s3 12, --s4 16, --s5 24,
  --s6 32, --s7 48, --s8 64). Most 2009 values (8, 12, 16, 20, 24) map onto it or near it. Gradients, the dark bottom
  bar line as gel, and group-box bevels are period style.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2009-layout-01 | Lay out by centre equalisation, alignment, white space and visual balance, not fixed pixels. | adopt | | layout, spacing |
| 2009-layout-02 | Be consistent; bend a rule only consistently; an inconsistency must call attention on purpose. | adopt | | principles, spacing |
| 2009-layout-03 | Users notice a left margin wider than the right more than 18 px instead of 20 px. | adopt | Left and right margins of a container are always the same token. | spacing |
| 2009-layout-04 | Use the layout tool's guides to get standard spacing. | adapt | Use the spacing tokens; layout items set space, never the items they hold. | spacing, layout |
| 2009-layout-05 | Use a category toolbar when preferences are extensive. | adapt | Settings with several categories use tabs or nav items. | tabs, nav-item |
| 2009-layout-06 | Content is always centre-equalised in windows and panes: balance visual weight, not item count. | adapt | In a dialog or narrow form, balance the label column against the control column; full-width pages align to the grid start instead. | layout |
| 2009-layout-07 | Stacked labels and controls line up vertically. | adopt | | form, layout |
| 2009-layout-08 | Indent a dependent control under the control it depends on. | adopt | Indent by --s5 (24 px), the checkbox's box plus gap. | form, spacing |
| 2009-layout-09 | Right-align labels and their colons; left-align stacked checkboxes and radios. | adapt | Labels sit above fields (no colons) by default; a two-column settings form right-aligns labels, without colons. | form, writing |
| 2009-layout-10 | Adequate, consistent margins and spacing show the relationships between groups and the flow. | adopt | | spacing |
| 2009-layout-11 | Same space above and below a horizontal separator: 12 px. | adopt | --s3 above and below a divider between groups. | divider, spacing |
| 2009-layout-12 | Equal margins on the sides and bottom of a window: 20 px. | adapt | Dialog padding --s5 (24 px) on all sides. | popover-dialog, spacing |
| 2009-layout-13 | 8 px between individual controls. | adopt | --s2 between controls in a group. | spacing |
| 2009-layout-14 | Spacing between members of a set (radio group) comes from each control's own rule. | adopt | | checkbox-radio |
| 2009-layout-15 | 14 px from the title bar or toolbar to the top controls. | adapt | --s4 (16 px) from a header to the first content. | spacing |
| 2009-layout-16 | 18 px (at least 16) between controls and the Help button row at the bottom. | adapt | --s5 (24 px) from the last field to the dialog footer. | popover-dialog, spacing |
| 2009-layout-17 | Balance controls inside each group box so the farthest control on each side is equally far from the box's sides. | adapt | Panel padding is equal on both sides (--s4). | panel, spacing |
| 2009-layout-18 | Always centre a tab view in a window. | adapt | Tabs start at the content's leading edge, aligned with the page title; the panel under them spans the width. | tabs, layout |
| 2009-layout-19 | Similar controls have consistent widths. | adopt | Fields in one form share a width from the grid. | form, layout |
| 2009-layout-20 | 16 px from group box sides to tab pane sides. | adopt | --s4 panel padding. | panel, spacing |
| 2009-layout-21 | 20 px from tab pane sides and bottom to window edges. | adapt | Page margin token, not 20. | spacing |
| 2009-layout-22 | 16 px from bottom control to group box bottom; 10 px from box top to top control. | adapt | Equal top and bottom padding (--s4); the 10 px came from the box's title overlap. | panel, spacing |
| 2009-layout-23 | 12 px from the title bar or toolbar to the top of the tab bar. | adapt | --s3 above a tab row under a page header. | tabs, spacing |
| 2009-layout-24 | Alert application icon is 64 x 64 px. | leave | outside the desktop-only scope; the app icon is not shown in in-app alerts. | popover-dialog |
| 2009-layout-25 | Include both message text and informative text in every alert. | adopt | | popover-dialog, writing |
| 2009-layout-26 | Always put the action button in the bottom-right corner of an alert. | adopt | Primary last. | button, popover-dialog |
| 2009-layout-27 | When the default is Cancel for a dangerous action, Cancel is not placed in the action-button position. | adopt | | popover-dialog, button |
| 2009-layout-28 | Default button has colour, pulses and takes Return. | adapt | Accent fill, no pulse. | button |
| 2009-layout-29 | Alert bottom margin the same as other windows (20 px); equal side margins (24 px). | adapt | Alert dialog uses the dialog's --s5 padding on all sides. | popover-dialog, spacing |
| 2009-layout-30 | List view in a dialog: left-align the list with introductory text above it. | adopt | | popover-dialog, data-table |
| 2009-layout-31 | Left-align the leftmost button with the list and right-align the rightmost button with it. | adopt | Footer buttons align with the content edges, not inset. | popover-dialog |
| 2009-layout-32 | Equal 20 px side margins in a list dialog. | adapt | --s5. | popover-dialog, spacing |
| 2009-layout-33 | With an icon, place it left of the text or list; align text, list and leftmost button; only Help under the icon. | adapt | Dialog icons are not used; the alignment rule for text, list and buttons holds. | popover-dialog |
| 2009-layout-34 | Use smaller controls only when necessary; regular size first. | adopt | Comfortable density by default; compact only for dense tools. | layout |
| 2009-layout-35 | Small or mini controls for tight space such as tool panels. | adapt | Compact density (32 px rows) in the side pane and dense tables. | layout, app-shell |
| 2009-layout-36 | Don't mix control sizes in one window; small inside a pane with regular outside is allowed; all panes the same. | adapt | One density per region; every pane of a set shares one. | layout |
| 2009-layout-37 | Panels with small controls are centre-equalised and aligned like regular ones. | adopt | | layout |
| 2009-layout-38 | Label sections in bold instead of separators or boxes to save space. | adopt | Section labels in the subsection text style. | text-styles, panel |
| 2009-layout-39 | Small-control panel: 20 px margins on sides and bottom; about 10 px if using group boxes. | adapt | Side pane padding --s4; nested panels --s3. | spacing, panel |
| 2009-layout-40 | 12 px between groups of controls (small and mini). | adapt | --s5 between groups at comfortable density, --s4 at compact; inside groups --s2. | spacing |
| 2009-layout-41 | 8 px from a section label to its first control (small and mini). | adopt | --s2. | spacing, text-styles |
| 2009-layout-42 | 14 px (small) and 10 px (mini) from title bar to top item. | adapt | --s4 at comfortable, --s3 at compact. | spacing |
| 2009-layout-43 | Mini panels: stacked controls left-aligned, similar controls the same width, balanced overall. | adopt | | layout |
| 2009-layout-44 | Grouping related controls helps users find and understand them. | adopt | | spacing, form |
| 2009-layout-45 | Group by white space, separators or group boxes; none is more correct; choose by your other windows and workflow. | adapt | Default is white space; dividers where space is tight; panels for distinct groups. Pick one per page. | spacing, divider, panel |
| 2009-layout-46 | White space suits small groups. | adopt | | spacing |
| 2009-layout-47 | Separators use space efficiently, when space is at a premium; equal space above and below. | adopt | | divider |
| 2009-layout-48 | Group boxes give the strongest grouping but need the most space. | adapt | A panel (surface with 1 px border and cut corner) is the group box. | panel, surface |
| 2009-layout-49 | Equal space between a group's top edge and its first control; equal on three sides. | adopt | | panel, spacing |
| 2009-layout-50 | Bottom-bar controls are closely related to the view directly above. | adopt | A bottom action row acts only on its own region. | app-shell |
| 2009-layout-51 | A dark line separates the bottom bar from content; light gradient below. | adapt | 1 px divider above the row; flat surface, no gradient. | divider, surface |
| 2009-layout-52 | Put fewer pixels above a bottom-bar control than below; exact centring looks too low. | leave | superseded by the current HIG: reference/apple-foundations/layout.md; the row centres controls on its height. | layout |
| 2009-layout-53 | Bottom bar heights 32 px (regular) and 22 px (small). | adapt | 40 px comfortable, 32 px compact. | layout, app-shell |
| 2009-layout-54 | 4 px (regular) or 2 px (small) from the dark line to control tops. | adapt | Controls centred in the row height. | layout |
| 2009-layout-55 | 8 px between bottom-bar controls, consistent. | adopt | --s2. | spacing |
| 2009-layout-56 | 8 px from bar's left edge to the leftmost control, same as between controls. | adapt | Row padding matches the region's padding (--s4) so controls align with the content above. | spacing, app-shell |
| 2009-layout-57 | Text baseline 19 px (regular) or 14 px (small) below the line; 6 px or 1 px from the label rectangle to the bar's bottom. | adapt | Text centred in the row; caption style. | text-styles, layout |
| 2009-layout-58 | Bottom-bar text uses the small system font. | adapt | Caption text style. | text-styles |
| 2009-layout-59 | Controls that relate to the view beside a source list align with the source list's splitter. | adopt | Row controls start at the region's content edge, next to the nav bar divider. | app-shell, layout |
| 2009-layout-60 | Grouping by white space, separators or group boxes keeps equal width on both sides and equal space on three sides (Figures 16-20, 16-22, 16-24; no pixel values printed). | adopt | Same padding token left, right and bottom of a grouped region. | spacing, panel |
| 2009-layout-61 | With separators, equal height between each separator line and the controls under it (Figure 16-22). | adopt | --s3 below every divider in a form. | divider, spacing |
