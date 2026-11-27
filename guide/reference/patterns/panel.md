---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# Panel and section stack: reference note

Guide page: `panel` (patterns). A panel is a surface that groups the parts of one thing; inside it a section stack splits those parts into sections that open and close when their header is clicked. The side pane, showing the selected item, is a panel.

## Sources read

| Source | Page | URL |
|---|---|---|
| Apple | Disclosure controls | https://developer.apple.com/design/human-interface-guidelines/disclosure-controls |
| Apple | Panels | https://developer.apple.com/design/human-interface-guidelines/panels |
| Apple | Outline views | https://developer.apple.com/design/human-interface-guidelines/outline-views |
| Apple | Split views | https://developer.apple.com/design/human-interface-guidelines/split-views |
| Apple | Boxes (grouping parts only; see card.md for the rest of this page) | https://developer.apple.com/design/human-interface-guidelines/boxes |
| Material 3 | Side sheets: overview | https://m3.material.io/components/side-sheets/overview |
| Material 3 | Side sheets: specs | https://m3.material.io/components/side-sheets/specs |
| Material 3 | Side sheets: guidelines | https://m3.material.io/components/side-sheets/guidelines |
| Material 3 | Side sheets: accessibility | https://m3.material.io/components/side-sheets/accessibility |
| Material 3 | Lists: overview | https://m3.material.io/components/lists/overview |
| Material 3 | Lists: specs | https://m3.material.io/components/lists/specs |
| Material 3 | Lists: guidelines | https://m3.material.io/components/lists/guidelines |
| Material 3 | Lists: accessibility | https://m3.material.io/components/lists/accessibility |
| Material 3 | Divider: guidelines | https://m3.material.io/components/divider/guidelines |

## Apple

### Disclosure controls (https://developer.apple.com/design/human-interface-guidelines/disclosure-controls)

- What: disclosure controls reveal and hide information and functionality related to a control or view.
- **Use a disclosure control to hide details until they're relevant.** Put the controls people use most at the top of the hierarchy, always visible; hide advanced function by default, so people find the essentials without being overwhelmed.
- Disclosure triangles: show and hide information tied to a view or a list of items (Keynote's advanced export options; Finder's folders in list view). It points inward from the leading edge when closed and down when open; clicking toggles, and the view grows or shrinks to fit. Figures: three folders collapsed; then the second expanded showing three subfolders.
- **Give a disclosure triangle a descriptive label** saying what is shown or hidden, e.g. "Advanced Options".
- Disclosure buttons: show and hide functionality tied to one control (the Save sheet's button beside Save As expands the dialog). Points down when closed, up when open. Figures: collapsed and expanded Save dialog.
- **Place a disclosure button near the content it shows and hides**, so the relation is clear.
- **Use no more than one disclosure button in a view.** Several add complexity and confuse.
- macOS: no additional considerations. iOS, iPadOS, visionOS: available through DisclosureGroup. tvOS, watchOS: not supported.

### Panels (https://developer.apple.com/design/human-interface-guidelines/panels)

- What (macOS): a panel floats above other windows with supplementary controls, options or information for the active window or selection. It looks less prominent than a main window. It can use a dark translucent HUD style. On other platforms use a modal view.
- **Use a panel for quick access to important controls or information about the content people are working with**, e.g. settings for the selected item.
- **Consider a panel for inspector functionality.** An inspector shows the details of the current selection and updates when the selection changes. An Info window keeps the same contents whatever is selected and is a regular window. A split view pane can also hold an inspector.
- **Prefer simple adjustment controls in a panel.** Avoid controls that need typing or selecting items to act on, which take several steps; sliders and steppers give direct control.
- **Write a brief title that says the panel's purpose.** A floating panel needs a title bar to be moved. A noun or noun phrase, title-style capitalisation ("Fonts", "Colors", "Inspector").
- **Show and hide panels appropriately.** When the app becomes active bring all its open panels to the front; when inactive hide them.
- **Keep panels out of the Window menu's document list**; commands to show or hide them may go in the Window menu.
- **Generally don't offer a minimise button on a panel**; it shows only when needed.
- **Refer to panels by title.** Menu items "Show Fonts", "Show Inspector", without the word panel; in help, the title or "Fonts window".
- HUD-style panels: same function, darker and translucent, for media and immersive apps (QuickTime inspector figure: filename, format, frames per second, data rate, size). **Prefer standard panels**; use a HUD only in media apps, when a standard panel would hide essential content, and when no controls are needed (except the disclosure triangle). **Keep one panel style when the app switches modes. Use colour sparingly in HUDs**, small amounts of high-contrast colour for important information. **Keep HUDs small**; don't obscure the content they adjust or compete for attention.
- Not supported on iOS, iPadOS, tvOS, visionOS or watchOS.

### Outline views (https://developer.apple.com/design/human-interface-guidelines/outline-views)

- What (macOS): hierarchical data in a scrolling list of cells in columns and rows. At least one column holds the primary hierarchy (parents and children); other columns hold attributes such as size and date. Parents have disclosure triangles that reveal children. Finder's list view is one.
- Works well for text and often sits on the leading side of a split view, with related content opposite.
- **Use a table, not an outline view, for data that isn't hierarchical.**
- **Show the hierarchy in the first column only**; other columns show attributes.
- **Use descriptive column headings**: nouns or short noun phrases, title-style capitalisation, no punctuation, no trailing colon. Always give headings in a multi-column view; in a single-column view without a heading, give context another way.
- **Consider letting people sort by clicking a column heading**, ascending or descending; sorting the primary column sorts each level; clicking again reverses.
- **Let people resize columns.**
- **Make it easy to expand and collapse nested containers.** Clicking expands only that item; Option-click expands all its descendants.
- **Retain people's expansion choices** and show them again next time, so people don't navigate back to the same place.
- **Consider alternating row colours in multi-column views** to track values across wide rows.
- **Let people edit data where it makes sense.** Single click edits a cell; double click may open; reorder, add and remove rows if useful.
- **Truncate cell text with a centred ellipsis rather than clipping**, keeping the start and end.
- **Consider a search field** (in the toolbar) for long outline views.
- Not supported on iOS, iPadOS, tvOS, visionOS or watchOS.

### Split views (https://developer.apple.com/design/human-interface-guidelines/split-views)

- What: several adjacent panes, each with tables, collections, images or custom views. Typically selecting an item in the primary pane shows its contents in the secondary pane; a tertiary pane can show more. Common: a sidebar leading pane, then child collections and item details. Rarely, panes hold supplementary function (Keynote's navigator, presenter notes and inspector around the canvas). Figure: sidebar, canvas and inspector.
- **Persistently highlight the current selection in each pane that leads to the detail view**, so the relation between panes is clear and people stay oriented.
- **Consider drag and drop between panes.**
- macOS: panes vertical, horizontal or both; dividers between them can be dragged to resize. Figures: two panes stacked, two side by side (narrow left, wide right), three panes split both ways.
- **Set reasonable minimum and maximum pane sizes** so the divider stays visible; a pane too small makes the divider seem to disappear.
- **Let people hide a pane when it makes sense**, e.g. to give more room for editing.
- **Provide several ways to reveal a hidden pane**: a toolbar button, a menu command with a keyboard shortcut.
- **Prefer the thin divider: 1 pt wide.** Thicker only when both sides have strong linear elements that hide a thin one.
- iOS: prefer split views in regular width. iPadOS: two or three panes; account for narrow, compact and intermediate widths. tvOS: filter categories in the primary pane; one-third and two-thirds default, or half and half; one title above the split, aligned by content. visionOS: prefer a split view to a new window for supplementary information. watchOS: list or detail full screen; show the most relevant detail; several details in a vertical tab view.

### Boxes (grouping parts) (https://developer.apple.com/design/human-interface-guidelines/boxes)

- A box groups related information with a border or background and an optional title shown above it on macOS. Keep it small relative to its container. Use padding and alignment, not nested boxes, for subgroups. A title is a brief phrase in sentence case, no end punctuation (a colon in settings panes); it helps VoiceOver users predict the contents. See card.md for the rest of this page.

## Material 3

Page layout. Side sheets: overview (summary bullets, numbered variant figure, availability, differences from M2), specs (per variant: numbered element diagram, colour roles, measurements table), guidelines (Usage with a do and don't on placement, Anatomy with numbered figures and a subsection per part, Adaptive design, Behavior with do and don't), accessibility (use cases, interaction and style with do and don't, initial focus figure, keyboard table, labeling). Lists: overview (bullets, expressive update, M2 differences), specs (variants, configurations, anatomy, colour, states, measurements, baseline tables), guidelines (usage, anatomy subsections, adaptive design, behaviour by selection mode, with do, don't and caution figures), accessibility (use cases, selection cues, interaction, focus figures, keyboard table, platform label tables). Divider guidelines: usage, anatomy, full-width, inset, vertical, with do and caution figures.

### Side sheets: overview (https://m3.material.io/components/side-sheets/overview)

- Side sheets show secondary content anchored to the side of the screen; use them for optional content and actions without interrupting the main content.
- Two variants: standard (doesn't block the primary content, e.g. an audio player beside a music app; medium and expanded windows, tablet and desktop) and modal (in front of content, disables the rest of the app until confirmed, dismissed or a required action is taken; compact windows).
- People can navigate to another region inside the sheet; a sheet can have a back icon.
- Figure 1: 1 standard side sheet, 2 modal side sheet.
- Differences from M2: RTL support with a left sheet; new colour mappings; modal sheets have a 16 dp corner radius (figure 3).

### Side sheets: specs (https://m3.material.io/components/side-sheets/specs)

- Standard side sheet anatomy: 1 divider (optional), 2 headline, 3 container, 4 close icon button. Colour roles: 1 outline variant (divider), 2 on surface variant (headline), 3 surface (container), 4 on surface variant (close icon).
- Standard measurements: start and end padding 24 dp; padding between top elements 12 dp; bottom actions height 72 dp; bottom actions top padding 16 dp, bottom padding 24 dp; bottom actions left-aligned; max width 400 dp; margins when detached 16 dp.
- Modal side sheet anatomy: 1 back icon button (optional), 2 headline, 3 container, 4 close icon button, 5 divider (optional), 6 action buttons (optional), 7 scrim. Colour roles: on surface variant for back, headline and close; surface container low for the container.
- Modal measurements: as standard, plus start padding with an icon 16 dp.

### Side sheets: guidelines (https://m3.material.io/components/side-sheets/guidelines)

Usage
- Standard sheets are supplementary surfaces for medium and expanded windows; a consistent, predictable surface for contextual actions and information; they complement the primary content and stay visible while people work with it. Common uses: actions that affect the primary content (filters); supplemental content and features. Figure 2: information about a photo.
- Modal sheets are preferred in compact windows; same content but must be dismissed to reach the content beneath (figure 3: filter controls).
- Side sheets have a fixed width and usually span the screen height; dimensions depend on how the layout is split into regions.
- **Do: place side sheets along the screen edge, usually the right, away from navigation on the left; they can be inset by 16 dp. Don't: inset a sheet far beyond that margin; its position and scrolling become unclear and it hides primary content.**

Anatomy (numbered as in specs)
- Container: holds all elements; size from its contents; the only required element.
- Back icon button (optional): ways to leave the sheet or move to another experience; because the primary content stays visible, give a clear way back to it.
- Close icon button (optional): a consistent way to dismiss; highly recommended, improves accessibility and makes focused sheets easier to close; upper right (figure 10).
- Action buttons (optional): e.g. Save, Edit, Download; use elevation, fill and tone to call attention to specific actions (figure 11: Save and Cancel at the bottom).
- Divider (optional): separate kinds of content and create regions; use one to separate action buttons from content, and user-generated from system-generated content.
- Content (optional): anything from a list of actions to tabular supplemental content (figure 13: form controls for app settings). Modal sheets on small screens can become standard sheets on large ones.

Adaptive design
- Default width, resizable to the layout's needs. When a standard sheet opens, the body area shrinks to make room, keeping a margin on the body's trailing edge.
- RTL: the sheet appears on the left with all elements reversed.

Behavior
- **Side sheets scroll vertically, independently of the rest of the UI**, so their scroll position and content persist while the page scrolls and vice versa. Do: scroll internally when content is taller than the screen.
- **Don't allow horizontal scrolling or a layout that suggests it**; the narrow width leaves no room.
- Predictive back (Android swipe): sheet detaches from the edges, previous screen previews, sheet scales with the gesture.

### Side sheets: accessibility (https://m3.material.io/components/side-sheets/accessibility)

- Use case: people can dismiss the sheet with assistive technology.
- A close affordance such as a close icon button must always be present. Do: a close icon button makes the sheet easy to dismiss. Don't: without one people can't predict the opening and closing flow, or whether the sheet is transient or permanent.
- Initial focus: actions in the sheet are reached in tab order by keyboard or switch control. Figure: focus order 1 headline, 2 close, 3 cancel, 4 save.
- Keyboard: Tab lands on each non-disabled icon button; Space or Enter activates it.
- Labeling: the role of a side sheet is Dialog.

### Lists: overview (https://m3.material.io/components/lists/overview)

- Use lists to help people find a specific item and act on it. Order items logically (alphabetical, numerical). Keep items short and scannable. Show icons, text and actions in a consistent format. Standard or segmented style.
- Expressive update (December 2025): expressive list recommended; segmented style, highlighted selection, flexible slots; baseline still available.
- M2 to M3 baseline: consistent padding; **the tallest element sets the item height: 56, 72 or 88 dp**; elements middle-aligned in most cases; **top-aligned when the item is 88 dp or taller or has three or more lines**.

### Lists: specs (https://m3.material.io/components/lists/specs)

- Variants: expressive (segmented, round corners); baseline (square corners, standard colours). Styles standard and segmented are visual only.
- Selection: one mode at a time: single-action (each item one target), multi-action (primary plus secondary actions), single-select, multi-select.
- Interactions: an item can expand to include several items; swipe to reveal actions (Android Views only).
- Anatomy: container and label text required; 1 container, 2 overline, 3 label text, 4 trailing text, 5 supporting text, 6 trailing icon, 7 divider, 8 leading avatar, 9 leading icon, 10 leading media.
- Slots: leading, content, trailing. Slot accessibility: follow list structure; standard padding; **targets at least 48 x 48 dp**; don't add interactive elements that make items hard to navigate. Caution: reserve slots for cases that keep accessibility. Leading and trailing slots narrower than the content slot; content slot largest, in the middle; avoid long lines. Leading: avatar, icon, image, selection control, badge. Trailing: icon, icon button, trailing text, selection control.
- Selection lists: Do: one selection interaction per item. Don't: several (checkmark plus bookmark).
- Colour roles: surface container; on surface variant and on surface for text; outline variant for divider; primary container and on primary container for selected.
- States, default and selected: enabled, disabled, hovered, focused, pressed, dragged.
- Measurements: icon button height fills the item height. Shape morphing (expressive): unselected 4 dp inner and 16 dp outer radius; selected 16 dp all round.
- Baseline layout table: label centred, top-aligned at 88 dp or taller; label left padding 16 dp; leading element centred (top at 88 dp+), left padding 16 dp; leading icon top-aligned, top padding 8 dp (12 dp at 88 dp+); trailing element centred (top at 88 dp+), left padding 16 dp, right padding 24 dp; padding above and below divider 0 dp; targets 48 dp; divider full width 100 percent; inset divider left padding 16 dp, right 24 dp.
- Configurations: leading avatar, image, video, icon, text only, leading checkbox, leading radio, trailing switch, each in 1, 2 and 3 lines.

### Lists: guidelines (https://m3.material.io/components/lists/guidelines)

Usage
- Lists are vertical groups of text, icons, images and other elements, optimised for reading. Items can hold several actions. A clear hierarchy makes them easy to scan. Use them for communicating or selecting discrete items.
- **Place supporting visuals and primary text in the same position in every item; don't vary element positions in a list** (figure 4: aligned visuals and aligned text).
- Label only, or label with supporting text; both can wrap or truncate.

Anatomy: 1 container, 2 label text, 3 supporting text, 4 trailing text, 5 trailing icon, 6 trailing selection control, 7 leading avatar container, 8 leading avatar text, 9 leading icon, 10 leading media.
- Container: item size from its tallest element. With images, a content-based colour can be used.
- **Keep label text brief; limit supporting text to 1 to 3 lines; truncate.**
- Leading icon: a quick cue tied to the label. **Trailing icon: often communicates status or an action ("Show more").**
- Leading media at the leading edge. Do: visuals at the leading edge. Caution: visuals in the centre of a row make scanning hard. Avatars circular for people; square for other content.
- Primary and secondary actions: **use space to draw attention to the primary action area or key content**; align content by importance, more distinguishing content first.
- **Trailing text gives meta-information such as a price, count or date.**
- Selection controls at the leading or trailing end: checkboxes for several, switches for settings, radio buttons for one.
- Gaps and dividers: gaps for contained lists; **limit dividers to uncontained or complex lists, where stronger separation is needed**. Do: segmented gaps with filled items. Caution: limit dividers to uncontained lists.

Adaptive design
- Line length: avoid very long lines as containers widen; adjust margins and type. Do: adjust margins for comfortable reading; a multi-column layout. **Ideal line 40 to 60 characters, up to 120 on large screens; near 120, increase line height.** Don't: scale components without adjusting text length.
- Lists can join a two-column layout at expanded widths, changing the information per item; adapt margins, spacing and density; show more content (supporting text, larger images) on larger screens.
- Swap components: at larger sizes a list may become cards or a carousel (see card.md).
- Compact: edge to edge; selecting an item opens a detail page. Medium and expanded: **list and detail side by side** (figure 21).
- Items can reveal more content when the component expands.

Behavior
- **The selected state applies to the whole item**, the item and its control both show it.
- Single-select: radio buttons; no multi-actions or nested actions; no checkboxes. Multi-select: checkboxes or switches; no nested actions; no radio buttons. Single-action: the whole item does one thing (navigate); no nested actions; no persistent selected state. Multi-action: primary action takes most of the leading and content space; supplementary actions (bookmark, menu) in the trailing position. Non-interactive: information only, scannable, no actions or selection.
- **Expand and collapse: items that contain items expand and collapse folder-like to show or hide content**; tapping expands with a parent-child (container transform) transition.
- Swipe (Android): reveal buttons; primary action last, end-aligned; full swipe triggers it; give alternatives such as a more icon.

### Lists: accessibility (https://m3.material.io/components/lists/accessibility)

- Use cases: navigate to and select an item with assistive technology.
- **Indicate selection with more than colour**: radio or checkbox, leading or trailing icon, or a non-colour style such as underline. Figure: selected item with a coloured fill and a leading check.
- Touch: ripple. Cursor: hover state is a cue the item is interactive (figure: darker fill); selected figure with fill and checked box.
- Keyboard and switch: Tab to a single-action list shows focus on the first item; Space or Enter performs the action.
- Swipe alternatives: single tap, double tap, long press, other single-point interactions; a more button.
- Focus, single-action: **the first item receives focus, unless an item is selected, then that item; arrow keys move within the list.** Space or Enter activates.
- Focus, multi-action: the item itself isn't selectable, only its actions; Tab focuses the first element; Up, Down, Left, Right move between all focusable elements; Down and Right go to the next action or the first action of the next item; Up and Left to the previous; from an item's first action, Up and Left go to the last action of the previous item; Space or Enter activates.
- Keyboard table: Tab moves focus to the first item, the last item, or out of the list; Down and Right to the next element, wrapping to the top; Up and Left to the previous, wrapping to the bottom; Space or Enter selects an unselected item.
- Labels: an item's accessible label is usually its label text and supporting text. If not selectable, the label is read without a role. Web, single and multi-select: container label describes the selection type, role list box; item label matches visible text, role option, state selected or not selected. Android and Compose: item role radio button or checkbox, state checked.

### Divider: guidelines (https://m3.material.io/components/divider/guidelines)

- Dividers visually group components and create hierarchy; they can imply parent and child relations. Two uses: 1 full width, 2 inset. Figures: inbox with full-width dividers; music playlist with inset dividers.
- Anatomy: 1 divider, a simple line.
- Full-width: **separate larger sections of unrelated content**, directly on a surface or inside cards and lists; also separate interactive from non-interactive areas; group elements and show which relate in interaction. Do: full-width line between a card's information and its "read more" link (see card.md). **Caution: use full-width dividers sparingly; too many lines clutter** (figure 11: a divider after every piece of content).
- Inset: **separate related content within a section**; equally indented from both sides by default; used with anchoring elements (icons, avatars) and aligned to the leading edge; can sit mid-layout between body text and chips.
- Both ways on one screen: they must reinforce hierarchy: full width for a different kind of content, inset for nested items. Do: combine them to reflect hierarchy. **Items with a repeating format may need no divider; margins alone are acceptable.** Do: content may not need a divider line.
- Vertical divider: arrange content on larger screens, e.g. text beside media.

## Where they agree

- A side surface shows the details of the current selection and supplements the main content without blocking it (inspector panel and split-view inspector; standard side sheet).
- It sits at the trailing (right) edge, away from navigation on the left (split view inspector pane; side sheet placement).
- The main content gives way to make room rather than being covered (split view panes; standard sheet shrinks the body).
- It has a short title naming its content and a clear way to close or hide it (panel title, hide panes and reveal them again; headline and close button).
- Hide detail until it is relevant; keep the most used parts visible (disclosure controls; lists expand and collapse).
- The control says what it opens (descriptive disclosure label; label text as accessible name).
- Remember people's open and closed choices (outline views retain expansion; side sheet keeps its scroll position).
- Thin dividers, used sparingly; spacing alone can separate repeating rows (1 pt split divider; divider caution).
- Highlight the current selection persistently, and not by colour alone (split views; lists accessibility).
- The pane scrolls on its own and never sideways (split panes; side sheet behaviour).

## Where they differ

- Disclosure affordance: Apple draws a triangle or button that rotates; Material lists expand an item with a container transform. This system follows neither drawing: Dawid's rule, no chevrons; the whole header is the control, and expansion follows the motion expand pattern.
- Floating versus docked: Apple's panels float above windows (and HUDs are dark); Material's standard sheet is docked. This system follows Apple's split-view inspector (a docked pane), which Apple names as the alternative for an inspector.
- Width: Material gives 400 dp maximum and 24 dp side padding; Apple sets no width but asks for sensible minimum and maximum sizes. This system follows Apple: the side pane width is set by the app shell (--size-pane, 360 px) with 16 px padding.
- Role: Material gives a side sheet the dialog role; Apple's inspector is a pane of the window. This system follows Apple: the side pane is a complementary region, not a dialog.
- Close: Material requires a close button always; Apple offers hiding a pane plus several ways to bring it back. This system follows Apple and keeps Material's close button in the panel header, adding a menu command and shortcut to reopen.
- Number of disclosure controls: Apple allows one disclosure button per view (triangles may repeat); Material lists allow any number of expandable items. This system follows Apple's triangle model: each section header is one, and repeats per section.

## Source rules, word for word

Every rule on the source pages this note carries, in the source's own words: each Apple paragraph that opens with a bold rule, and each Material do, don't and caution caption. After each, the rows of the "For this system" table that decide it. `check.py --live` reads the pages again and fails a rule that is missing here or has no row.

### Disclosure controls (https://developer.apple.com/design/human-interface-guidelines/disclosure-controls)

Best practices:

- **Use a disclosure control to hide details until they’re relevant.** → 40

Disclosure triangles:

- **Provide a descriptive label when using a disclosure triangle.** → 43

Disclosure buttons:

- **Place a disclosure button near the content that it shows and hides.** → 44
- **Use no more than one disclosure button in a single view.** → 45

### Panels (https://developer.apple.com/design/human-interface-guidelines/panels)

Best practices:

- **Use a panel to give people quick access to important controls or information related to the content they’re working with.** → 01
- **Consider using a panel to present inspector functionality.** → 02, 04
- **Prefer simple adjustment controls in a panel.** → 26
- **Write a brief title that describes the panel’s purpose.** → 21
- **Show and hide panels appropriately.** → 29
- **Avoid including panels in the Window menu’s documents list.** → 30
- **In general, avoid making a panel’s minimize button available.** → 30
- **Refer to panels by title in your interface and in help documentation.** → 23

HUD-style panels:

- **Prefer standard panels.** → 31
- **Maintain one panel style when your app switches modes.** → 31
- **Use color sparingly in HUDs.** → 31
- **Keep HUDs small.** → 31

### Side sheets: accessibility (https://m3.material.io/components/side-sheets/accessibility)

- Do: A close icon button makes the side sheet easy to dismiss → 17
- Don't: Without a close icon button, people can’t predict the opening and closing flow of side sheets, or know if the sheet is transient or permanent → 17

### Side sheets: guidelines (https://m3.material.io/components/side-sheets/guidelines)

- Do: Place side sheets along the edge of the screen, usually on the right side to avoid interference with any navigational components on the left edge. They can be slightly inset by 16dp. → 08, 09
- Don't: Don’t inset a side sheet from the screen edges far beyond the recommended margin. This makes the sheet’s position and scroll behavior unclear, while obscuring primary content. → 09
- Do: Side sheets can vertically scroll internally when their content exceeds the screen height → 32
- Don't: Don’t allow horizontal scrolling or lay out the side sheet in a way that suggests horizontal scrolling. A side sheet’s narrow width leaves limited space to fully view items. → 33

### Divider: guidelines (https://m3.material.io/components/divider/guidelines)

- Do: Use full-width divider lines to separate interactive and non-interactive areas of a container such as a card → 28
- Do: Use a combination of inset and full-width dividers to reflect the hierarchy of information → 54, 56
- Do: Content may not require a divider line → 55

## Page sections

Source page format: Material's side sheets and lists each run over four tabs. Overview has summary bullets and a numbered variant figure. Specs has numbered element diagrams, colour roles, state lists and measurement tables. Guidelines has usage, anatomy with a subsection per numbered part, adaptive design and behaviour, with do, don't and caution figures. Accessibility has use cases, focus-order figures, keyboard tables and labeling. Divider guidelines adds usage, anatomy and do and caution figures. Apple's disclosure controls, panels, outline views and split views each open with an abstract, then best practices, sections per control type, and platform considerations, macOS in full. The guide page copies Material's order (usage, anatomy with numbered parts, variants, states, behaviour, best practices, do and don't, specs, accessibility), and states its rules the way Apple's best practices do: a bold lead sentence and its reason.

| Guide section | Rows |
|---|---|
| Usage | 01-04, 06, 26, 48, 79 |
| Anatomy | 21, 24, 36, 37, 43, 57, 62-64 |
| Variants | 05, 09, 20 |
| States | 71-75 |
| Behaviour | 10, 13-16, 29, 30, 32-34, 40, 42, 46, 47, 52, 66, 67 |
| Best practices | 08, 11, 17, 18, 22, 23, 27, 28, 31, 39, 44, 45, 49-51, 53-56, 58, 60, 65, 68-70, 78 |
| Do and don't | 17, 33, 40, 50, 57, 62 |
| Specs | 12, 25, 59, 61 |
| Accessibility | 19, 81-88 |
| Left out | 07, 35, 38, 41, 76, 77, 80, 89 |

### Anatomy

1. **Panel**: a card-level surface with a 1 px border and a 9 px cut. Source: Material's part 3 of the side sheet figure (container); Apple's box.
2. **Panel header, optional**: the item's name, its status and a close button named by the item, with a 1 px line under it. Source: Material's parts 2 (headline), 4 (close icon button) and 1 (divider); Apple's panel title.
3. **Section header**: the whole row opens and closes the section. Source: Apple's disclosure triangle and its descriptive label; Material's expandable list item.
4. **Count**: the number of lines inside. Source: Material's lists, trailing text as a count.
5. **Summary**: at the right end, what the closed section would show first. Source: Material's lists, trailing text as meta-information.
6. **Lines**: label at the left, value or status at the right. Source: Material's list item, parts 2 (label text) and 4 (trailing text).

### Do and don't

1. **Do:** closed sections that still show a count and a summary. **Don't:** closed sections with names only, so the failed check is hidden. Source: Material's trailing text for counts; Apple's rule to keep the most used information visible; rows 40, 62.
2. **Do:** the section with the failed check is open. **Don't:** Agents is open and the failed check is closed. Source: Apple's disclosure rule, hide details until they are relevant; rows 40.
3. **Do:** a panel header with the item's name and a "Close temet-work" button. **Don't:** a panel with no way to close it. Source: Material's side sheet do and don't on the close icon button; rows 17.
4. **Do:** a long file path cut in the middle with an ellipsis, inside the 360 px pane. **Don't:** a line that runs past the edge and scrolls sideways. Source: Material's don't, no horizontal scrolling in a side sheet; Apple's centred ellipsis; rows 33, 50.
5. **Do:** every line has its label at the left and its value or status at the right. **Don't:** lines whose status jumps between left and right. Source: Material's lists, same position for elements in every item; rows 57.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| panel-01 | Use a panel for quick access to information and controls about the current selection | adopt | The side pane shows the selected item | panel |
| panel-02 | Make it an inspector: contents update when the selection changes | adopt | Selecting another row replaces the panel's contents | panel |
| panel-03 | Use a regular page, not a panel, for an info view whose contents never change with selection | adopt | Fixed details live on the item's page | panel |
| panel-04 | Present the inspector as a split-view pane beside the content | adopt | The side pane is a region of the app shell | app-shell |
| panel-05 | Floating panels and HUDs above windows | adapt | Apple's docked inspector pane is followed; nothing floats; HUD is dark and left out | panel |
| panel-06 | Supplement the main content without blocking it; it stays visible while people work | adopt | The side pane sits beside the main area | panel |
| panel-07 | Modal side sheet with scrim for compact windows | leave | outside the desktop-only scope; compact windows | panel |
| panel-08 | Put the pane at the trailing (right) edge, away from navigation | adopt | Side pane is the rightmost region | app-shell |
| panel-09 | Inset a detached sheet no more than 16 from the edge; never far inset | adapt | The pane is docked with no inset; a panel in the main area keeps the page margin | spacing |
| panel-10 | When the pane opens, the main content shrinks to make room and keeps its margin | adopt | Main area narrows; nothing is covered | app-shell |
| panel-11 | Fixed width, spanning the full height | adopt | Width --size-pane, 360 px, full height below the top bar | app-shell |
| panel-12 | Max width 400 dp; side padding 24 dp | adapt | Apple's sensible-size rule is followed: 360 px pane, 16 px (--s4) padding | panel |
| panel-13 | Set minimum and maximum pane sizes so the divider stays visible | adopt | The pane has a minimum and maximum if resizable | app-shell |
| panel-14 | Let people resize panes by dragging the divider | adopt | The divider between main area and side pane can be dragged | app-shell |
| panel-15 | Let people hide the pane when it makes sense | adopt | The panel header's close button hides the side pane | panel |
| panel-16 | Provide several ways to reveal a hidden pane: a button, a menu command and a shortcut | adopt | A top-bar button and a shortcut reopen the side pane | app-shell |
| panel-17 | Always give a close affordance; people then know the panel is transient | adopt | Close button at the right of the panel header | panel |
| panel-18 | Put the close button in the upper right | adopt | Last item in the panel header | panel |
| panel-19 | Name the close button by its item | adopt | "Close temet-work" | accessibility |
| panel-20 | Back button for moving between regions inside the sheet | adapt | No navigation inside a panel; sections open in place | panel |
| panel-21 | Write a brief title naming the panel's content | adopt | Panel header shows the item's name | panel |
| panel-22 | Title style: noun phrase in title case | adapt | Sentence case, per writing; the title is the item's own name | writing |
| panel-23 | Refer to a panel by its title in menus: "Show Inspector", not "panel" | adopt | Commands say "Show details", never "Show panel" | writing |
| panel-24 | Panel header holds headline, optional divider, close button | adopt | Header: name, status, close; a 1 px --rule under it | panel |
| panel-25 | Padding between top elements 12 | adopt | Header padding --s3, 12 px top and bottom | panel |
| panel-26 | Prefer simple adjustment controls; avoid multi-step typing and selecting | adopt | Panels hold lines and at most a few buttons; editing happens on the item's page | panel |
| panel-27 | Action buttons at the bottom, left-aligned, 72 high with 16 top and 24 bottom padding | adapt | Actions sit in the last section or under the header; one primary per area, primary last | button |
| panel-28 | Separate actions from content, and user from system content, with a divider | adopt | A 1 px --rule above an actions row | divider |
| panel-29 | Bring all panels forward when the app activates; hide them when inactive | adapt | The side pane is docked inside the window, so it shows and hides with its window and never floats over another app | panel |
| panel-30 | Keep panels out of the Window menu list; no minimise button | adapt | The side pane is a region of the window, not a window: it has a Close action and no minimise; reopening it is the app shell's job | app-shell |
| panel-31 | Prefer standard panels to HUDs; one style across modes; colour sparingly; keep them small | adopt | The side pane is a standard light panel with no dark HUD style; colour only for status and the accent's uses; its width is the app shell's side pane width | panel |
| panel-32 | The pane scrolls vertically on its own, keeping its scroll while the page scrolls | adopt | Side pane scrolls independently | app-shell |
| panel-33 | Never scroll horizontally or suggest it | adopt | Lines wrap or truncate within 360 px | panel |
| panel-34 | RTL: sheet on the left with elements reversed | adapt | The side pane is placed at the end edge and its parts by start and end, so a right-to-left layout mirrors it without new rules | app-shell |
| panel-35 | Predictive back gesture | leave | outside the desktop-only scope; touch gesture | panel |
| panel-36 | Container is the only required part; size from contents | adopt | Panel surface is required; header and sections optional | panel |
| panel-37 | Panel surface: border or background sets it apart | adopt | Card-level surface, 1 px --rule, --cut-m | surface |
| panel-38 | Rounded corners on the sheet (16 dp) | leave | Dawid's rule: cut corners; --cut-m top left and bottom right | shape |
| panel-39 | Don't nest boxes; use padding and alignment for subgroups | adopt | Keep one level of sections; no panel inside a panel | panel |
| panel-40 | Hide details until relevant; most used parts on top, always visible | adopt | Sections closed by default; the panel header always shows | panel |
| panel-41 | Disclosure triangle or button that rotates to show state | leave | Dawid's rule: no chevrons for expand and collapse; the whole header row is the control | panel |
| panel-42 | The control toggles on click and the view grows or shrinks to fit | adopt | Click or Enter or Space on the header opens and closes; expand pattern | motion |
| panel-43 | Give the disclosure a descriptive label saying what it shows | adopt | Section title names its contents: "Checks", "Changed files" | panel |
| panel-44 | Place the control next to the content it opens | adopt | The header sits directly above its body | panel |
| panel-45 | Use only one disclosure button per view | adapt | Apple's triangle model is followed: each section has one header, repeated per section; no extra "show more" buttons | panel |
| panel-46 | Make expanding easy; expand only that item; a modifier expands all | adapt | Click opens one section; others stay as they are; no expand-all modifier | panel |
| panel-47 | Retain people's expansion choices | adopt | The panel remembers open sections while the page stays open | panel |
| panel-48 | Show hierarchy in one column only; use a table for flat data | adopt | One level of sections; rows to compare go in a data table | panel |
| panel-49 | Column headings, sorting, resizing columns, alternating rows, editable cells, search | adapt | These belong to data tables, not panels | data-table |
| panel-50 | Truncate with a centred ellipsis, not clipping | adopt | Long file paths in lines truncate in the middle | panel |
| panel-51 | Highlight the current selection persistently in the pane that leads to the detail | adopt | The selected row stays highlighted while the side pane shows it | colour |
| panel-52 | Drag and drop between panes | adapt | Not offered; nothing in a panel is dragged | panel |
| panel-53 | Thin 1 pt dividers; thicker only beside strong lines | adopt | 1 px --rule between sections and lines | divider |
| panel-54 | Full-width dividers between unrelated sections; inset between related items | adapt | Full-width lines between sections; lines inside a section also run full width of the body | divider |
| panel-55 | Use dividers sparingly; repeated rows may need only margins | adopt | The container draws lines only between members; no lines around single items | divider |
| panel-56 | Dividers together must reinforce hierarchy | adopt | Section lines and line separators use one 1 px weight; hierarchy comes from header fill | divider |
| panel-57 | Rows keep a consistent format: same parts in the same positions | adopt | Each line: label left, value or status right | panel |
| panel-58 | Keep labels brief; supporting text 1 to 3 lines, truncated | adopt | Line labels are one line | panel |
| panel-59 | The tallest element sets row height: 56, 72 or 88 | adapt | Section header --size-row 40 px; lines --size-row-compact 32 px | layout |
| panel-60 | Middle-align elements; top-align when rows are tall or 3+ lines | adopt | Header and line contents are vertically centred | panel |
| panel-61 | Label padding 16 left; trailing padding 24 right | adapt | --s4, 16 px on both sides | panel |
| panel-62 | Trailing text gives meta-information: count, price, date | adopt | Count and summary at the right of the header; values at the right of lines | panel |
| panel-63 | Trailing icon communicates status | adapt | Status at a line's right end is a status label: icon, word, colour | status-label |
| panel-64 | Leading icon or media that relates to the label | adapt | Lines have no leading icons; status carries its icon | panel |
| panel-65 | Use space to draw attention to the primary area; align content by importance | adopt | Title at the left, summary at the right in caption type | panel |
| panel-66 | Items that contain items expand and collapse folder-like | adopt | A section header opens to show its lines | panel |
| panel-67 | Expansion with a container transform | adapt | Height grows per the expand pattern, 260 ms open, 173 ms close | motion |
| panel-68 | One selection mode per list; one selection interaction per item | adopt | Lines in a panel are not selectable; a header does one thing | panel |
| panel-69 | Non-interactive lists for scannable information | adopt | Lines are information only | panel |
| panel-70 | Multi-action items: primary action takes most space; secondary at the trailing end | adopt | Any button on a line sits at its right end | panel |
| panel-71 | Selected state covers the whole item | adopt | An open header keeps the ground fill across the row | interaction |
| panel-72 | Show selection by more than colour | adopt | Open sections show their body; selected rows have a mark as well as fill | accessibility |
| panel-73 | Hover state shows that an item is interactive | adopt | Section header hover fill --ground | interaction |
| panel-74 | Enabled, disabled, hovered, focused, pressed, dragged states | adapt | From interaction; headers are not dragged | interaction |
| panel-75 | Targets at least 48 dp | adapt | Minimum 28 px target; headers are 40 px | interaction |
| panel-76 | Swipe to reveal actions, with alternatives | leave | outside the desktop-only scope; touch gesture | panel |
| panel-77 | Segmented, expressive shapes and shape morphing on selection | leave | Dawid's rule: cut corners; rounded segments and radius morphing on selection | shape |
| panel-78 | Line length 40 to 60 characters, up to 120 on large screens | adopt | Panel text stays within --measure | text-styles |
| panel-79 | Show list and detail side by side on wide screens | adopt | Data table in the main area, its item in the side pane | app-shell |
| panel-80 | Compact: lists edge to edge, details on their own page | leave | outside the desktop-only scope; compact windows | panel |
| panel-81 | Each disclosure control is a button with its expanded state | adopt | c-sec-head is a button with aria-expanded and aria-controls | accessibility |
| panel-82 | The accessible label is the label text plus supporting text | adopt | Header name includes count and summary: "Checks, 3, 1 failed" | panel |
| panel-83 | Tab order through the panel: headline, close, then actions | adopt | Region order: header, close, section headers in order | accessibility |
| panel-84 | Tab reaches each control; Space or Enter activates | adopt | Each header and button is a tab stop | accessibility |
| panel-85 | Arrow keys move within a list; first or selected item gets focus | adapt | Headers are separate tab stops; Up and Down also move between headers | accessibility |
| panel-86 | Content of a closed section is not reached | adopt | Closed bodies are hidden from screen readers and Tab | accessibility |
| panel-87 | The side sheet's role is dialog | adapt | Apple's pane model is followed: the side pane is a complementary landmark named by its item, not a dialog | accessibility |
| panel-88 | Give the box a short title; it helps screen reader users predict the contents | adopt | Panel header name is a heading | panel |
| panel-89 | Split view platform cases for iPad, tvOS, visionOS, watchOS | leave | outside the desktop-only scope; phones, TV, headset, watch | panel |
