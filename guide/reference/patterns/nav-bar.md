---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# Nav bar: reference note

Guide page: `nav-bar` (patterns). The nav bar lists the pages of the current section down the left side of the screen, and shows where you are and how many things wait on each page.

The single item (icon, label, count, current look) has its own note, `reference/components/nav-item.md`. This note covers the bar as a whole: what it lists, grouping, headers, width, collapse, counts, the current place, scrolling and keyboard. Region widths and the keyboard order between regions belong to `app-shell.md`.

## Sources read

| Source | Page | URL |
|---|---|---|
| Apple | Sidebars | https://developer.apple.com/design/human-interface-guidelines/sidebars |
| Apple | Outline views | https://developer.apple.com/design/human-interface-guidelines/outline-views |
| Apple | Tab bars (sidebar-related parts) | https://developer.apple.com/design/human-interface-guidelines/tab-bars |
| Apple | Column views (sidebar-related parts) | https://developer.apple.com/design/human-interface-guidelines/column-views |
| Apple | Split views (sidebar parts; rest in app-shell.md) | https://developer.apple.com/design/human-interface-guidelines/split-views |
| Apple | Layout (sidebar parts; rest in app-shell.md) | https://developer.apple.com/design/human-interface-guidelines/layout |
| Material 3 | Navigation rail: overview | https://m3.material.io/components/navigation-rail/overview |
| Material 3 | Navigation rail: specs | https://m3.material.io/components/navigation-rail/specs |
| Material 3 | Navigation rail: guidelines | https://m3.material.io/components/navigation-rail/guidelines |
| Material 3 | Navigation rail: accessibility | https://m3.material.io/components/navigation-rail/accessibility |
| Material 3 | Navigation drawer: overview | https://m3.material.io/components/navigation-drawer/overview |
| Material 3 | Navigation drawer: specs | https://m3.material.io/components/navigation-drawer/specs |
| Material 3 | Navigation drawer: guidelines | https://m3.material.io/components/navigation-drawer/guidelines |
| Material 3 | Navigation drawer: accessibility | https://m3.material.io/components/navigation-drawer/accessibility |
| Material 3 | Navigation bar: overview | https://m3.material.io/components/navigation-bar/overview |
| Material 3 | Navigation bar: guidelines | https://m3.material.io/components/navigation-bar/guidelines |
| Material 3 | Badges: overview | https://m3.material.io/components/badges/overview |
| Material 3 | Badges: specs | https://m3.material.io/components/badges/specs |
| Material 3 | Badges: guidelines | https://m3.material.io/components/badges/guidelines |
| Material 3 | Badges: accessibility | https://m3.material.io/components/badges/accessibility |

## Apple

### Sidebars (https://developer.apple.com/design/human-interface-guidelines/sidebars)

What it is: appears on the leading side of a view; lets people move between areas of the app or top-level collections (folders, playlists). Figure: top of a window's sidebar showing a section header and some folders.

When to use / not: a sidebar needs a lot of vertical and horizontal space. When space is short, or more of the screen should go to other content, a more compact control (a tab bar) may navigate better. Many apps can use a tab bar style that converts to a sidebar (see Tab bars, Layout).

Best practices:
- **Extend visually rich content beneath the sidebar.** Sidebars can float above content in the Liquid Glass layer; extend content under it by horizontal scroll or a background extension effect (mirrors adjacent content, flipped and blurred). Figures: don't, an image stopping at the sidebar edge; do, the image flipped, blurred and extended under the sidebar to the window edge.
- **When possible, let people customise the contents of a sidebar.** People decide which areas matter most and in what order.
- **Group hierarchy with disclosure controls if the app has a lot of content.** Keeps the sidebar's vertical space manageable.
- **Consider familiar symbols to represent items.** Use SF Symbols; for a custom icon make a custom symbol, not a bitmap.
- **Consider letting people hide the sidebar.** For more room or less distraction. Use familiar interactions: in macOS a show/hide button, or Show Sidebar and Hide Sidebar commands in the View menu. Don't hide the sidebar by default, so it stays discoverable.
- **In general, show no more than two levels of hierarchy in a sidebar.** For deeper data use a split view with a content list between the sidebar and the detail view.
- **With two levels, title each group with a succinct, descriptive label.** Omit unnecessary words.
- **Make sure sidebar icon colours serve a clear purpose.** Icons use the app accent colour by default; in macOS people can change the system accent and expect all sidebar icons to follow it. Fixed colours, used sparingly, can clarify meaning or draw attention (Mail's VIP icon is yellow).

Platform considerations:
- macOS (in full): a sidebar's row height, text and glyph size depend on its overall size: small, medium or large. The app can set it; people can change it with the sidebar icon size in General settings.
  - **Consider automatically hiding and revealing the sidebar when its window resizes.** Making a Mail viewer window smaller can collapse the sidebar to make room for message content.
  - **Avoid putting critical information or actions at the bottom of a sidebar.** People often move a window so its bottom edge is hidden.
- iOS, iPadOS: the sidebarAdaptable tab view style lets an app open as a sidebar or tab bar with a button to switch; "consider using a tab bar first"; apply the sidebar list appearance. Touch/tablet only.
- visionOS: for deep hierarchy, a sidebar inside a tab; selections in the sidebar must not change which tab is open. Headset only.
- tvOS: no additional considerations. watchOS: not supported.

### Outline views (https://developer.apple.com/design/human-interface-guidelines/outline-views)

What it is: hierarchical data in a scrolling list of cells in columns and rows. At least one column holds the primary hierarchy (parents and children); other columns hold attributes (size, date). Parents have disclosure triangles. Finder's list view is the example. Figure: folder list with Name, Date Modified, Size, Kind columns.

The sidebar-relevant rules (an outline view often sits in the leading side of a split view, which is where the nav bar's nesting comes from):
- Outline views suit text-based content and often appear in the leading side of a split view with related content on the other side.
- **Use a table instead of an outline view for data that is not hierarchical.**
- **Expose hierarchy in the first column only.**
- **Use descriptive column headings**: nouns or short noun phrases, title-style capitals, no punctuation, no trailing colon. Always give headings in a multi-column outline; in a single-column one without a heading, give context with a label.
- **Consider letting people click column headings to sort.** Clicking the primary heading sorts at each level; clicking a sorted heading reverses it.
- **Let people resize columns.**
- **Make it easy to expand or collapse nested containers.** Clicking a disclosure triangle expands only that folder; Option-click expands all its subfolders.
- **Retain people's expansion choices.** Store the expanded state and show it again next time.
- **Consider alternating row colours in multi-column outline views.**
- **Let people edit data if it makes sense.** Single click edits a cell; double click can open the item. Reordering, adding and removing rows can help.
- **Consider a centred ellipsis to truncate cell text instead of clipping it.** Keeps the start and end of the text.
- **Consider a search field for a long outline view**, usually in the toolbar.

Platform: macOS only (not supported in iOS, iPadOS, tvOS, visionOS, watchOS). The column, sorting and editing rules belong to the data-table and tree pages; here they matter only as the model for nested groups.

### Tab bars (https://developer.apple.com/design/human-interface-guidelines/tab-bars): parts that bear on a desktop sidebar

The tab bar is a phone and tablet control; macOS has no additional considerations. What carries over to a list of sections down the side:
- **Use it for navigation, not actions.** Controls that act on the current view go in a toolbar.
- **Keep it visible when people move between sections.** Hiding it makes people forget where they are; the exception is a modal view covering it.
- **Use the number of items people need.** Fewer items are easier; for a complex structure use a sidebar.
- **Avoid overflow.** A "More" item hides content and makes it harder to reach.
- **Don't disable or hide items, even when their content is unavailable.** Items that come and go make the interface look unstable. If a section is empty, explain why.
- **Include labels.** Single words where possible.
- **Use familiar, scalable symbols.** In regular width icon and label sit side by side. Prefer filled symbols.
- **Use a badge to show critical information is available.** A red oval with white text, a number or an exclamation point, for new or updated information that warrants attention. Reserve badges for critical information so they keep their impact. Figure: two tabs with red circular badges.
- **Avoid a colour for labels that is similar to the content background.**
- Platform lines: iOS floats the bar at the bottom on Liquid Glass and can minimise it on scroll (phone); iPadOS puts it near the top, convertible to a sidebar, customisable, five or fewer by default (tablet); tvOS 68 pt high, 46 pt from the top, fades for overflow, Menu returns focus to the bar (TV); visionOS vertical on the leading side, expands on look, symbol plus short label, sidebar within a tab (headset).

### Column views (https://developer.apple.com/design/human-interface-guidelines/column-views): parts that bear on it

A browser of vertical columns, one per hierarchy level; a parent is marked with a triangle and selecting it shows its children in the next column. Rules: use it for deep hierarchies people move up and down often without needing sorting; show the root level in the first column; show information about a selected item with no children; let people resize columns. macOS only. For the nav bar it marks the limit: a hierarchy deeper than two levels leaves the nav bar for a column or split layout in the main area.

### Split views and Layout: sidebar parts

See app-shell.md for the rest of these pages.
- Split views: a split view commonly shows a sidebar in its leading pane listing top-level items or collections. **Persistently highlight the current selection in each pane that leads to the detail view.** The selected look clarifies how panes relate and keeps people oriented. macOS: **consider letting people hide a pane**; **provide several ways to reveal a hidden pane** (toolbar button, menu command with a keyboard shortcut).
- Layout: **Keep functionality the same as the space changes**; larger spaces can switch a tab bar to a sidebar. Full-screen background content extends under sidebars. macOS: avoid controls or critical information at the bottom of a window.

## Material 3

### Navigation rail: overview (https://m3.material.io/components/navigation-rail/overview)

Layout of the page: a short bullet summary, a figure, availability table, an "Expressive update" section with variants and configurations, a "Differences from M2" section with a before/after figure pair.

- Use rails in medium, expanded, large or extra-large window sizes. 3 to 7 destinations plus an optional FAB.
- **Always put the rail in the same place, even on different screens of an app.**
- Collapsed and expanded rails can transition into each other on any window size.
- Expressive update (May 2025): baseline rail no longer recommended. Two variants: collapsed (replaces baseline rail) and expanded (replaces the navigation drawer). Expanded modality: non-modal (standard) or modal. Expanded behaviour: transition to collapsed, or hide when collapsed. Colour: active label on vertical items changed from on surface variant to secondary. Figure: collapsed and expanded rails match visually and can transition into each other.
- Differences from M2: predictive back; new colour mappings and dynamic colour; active destination can be shown with a pill shape in a contrasting colour. Figures: M2 used icon colour, weight and fill for the active item; M3 uses a pill-shaped active indicator.

### Navigation rail: specs (https://m3.material.io/components/navigation-rail/specs)

Layout of the page: variants figure, configurations table, tokens, anatomy with numbered parts, colour roles, states, measurements figure, common layouts, then a baseline section repeating anatomy, colour, states, measurements and configurations.

- Variants: 1 collapsed, 2 expanded. Baseline rail: available in M3, not recommended in Expressive.
- Configurations: expanded layout standard (default) or modal; expanded behaviour "hide when collapsed".
- Anatomy (collapsed and expanded): 1 Container, 2 Menu (optional), 3 FAB or extended FAB (optional), 4 Icon, 5 Active indicator, 6 Label text, 7 Large badge (optional), 8 Large badge label (optional), 9 Small badge (optional).
- Colour roles: 1 surface container (optional), 2 on secondary container, 3 secondary container, 4 secondary (vertical) / on secondary container (horizontal), 5 on surface variant, 6 on surface variant, 7 error, 8 on error, 9 error.
- States: enabled, hovered, focused, pressed. **The item's target area always spans the full width of the rail, even when the item container hugs its contents.**
- Measurements: given only as a figure ("padding and size measurements"); no values in the text.
- Common layouts: three items; three items with a menu; with a FAB; with a menu and FAB.
- Baseline anatomy: container, menu icon, icon, active indicator, label text, large badge label, large badge, badge. Baseline colour: on secondary container, secondary container, on surface, on surface variant ×2, error, on error, error. Baseline states: enabled, hovered, focused, pressed, each on active and inactive destinations (8). Baseline configurations: with a menu; with a FAB; menu and FAB without labels; all with labels; menu, FAB and labels.

### Navigation rail: guidelines (https://m3.material.io/components/navigation-rail/guidelines)

Layout of the page: Usage (collapsed, expanded), Anatomy with numbered parts and a subsection per part each with do/don't or caution figures, Placement, Adaptive design (resizing, presentation), Behaviour (scrolling, selection, back), mostly video figures in behaviour.

Usage:
- The rail holds navigation items, a menu and a FAB, vertically. Collapsed and expanded transform into each other from the menu button. Hero caption: use the menu icon to move between collapsed and expanded.
- Collapsed: runs along the leading edge, 3 to 7 items, **should not be hidden**. Medium (600 to 839 dp) to extra-large (1600 dp and up), tablets and desktop. Compact always uses a navigation bar.
- **A navigation rail should be the only visible navigation element.**
- Expanded: standard or modal, **always opens from a menu icon**, can reveal secondary destinations not shown when collapsed. Standard sits beside body content, best for large windows with space. Modal overlaps body content; use it for dense layouts where space is limited and for products with many items. Figure: expanded by default on large screens, or expanded over content on smaller ones.
- In immersive experiences the expanded rail can be hidden entirely, appearing from the menu icon. The collapsed rail should not be hidden.

Anatomy: 1 Container, 2 Menu (optional), 3 FAB (optional), 4 Icon active, 5 Label text active, 6 Active indicator, 7 Icon inactive, 8 Large badge (optional), 9 Large badge label, 10 Small badge, 11 Label text inactive (the page says "10 elements" but lists 11).
- Container: **on the leading edge of the window** (left for LTR, right for RTL). The container fill can be turned off so the rail sits on the surface; then all items need at least 3:1 contrast. **Always vertical; don't make it horizontal** (don't figure: a horizontal rail on a timer screen; use a navigation bar). Items align as a group to the top or centre; centre on tablets for reach. **Menu icon and FAB are always top-aligned.**
- Menu: switches collapsed and expanded; expanded can reveal secondary destinations; **the menu icon changes to show it can collapse** when expanded.
- FAB: the rail is ideal for anchoring the FAB at the top, above destinations; nested FAB rests at elevation level 0. Do: top-aligned FAB. Don't: FAB below the items. The top can hold a logo, but avoid one that looks like a button; **don't use a logo as the menu button**. Caution figure: a logo in the rail that could be taken for an action or destination.
- Active indicator: **shows which page is displayed**. Do: only on the current open page. Don't: on more than one item at a time. In the expanded rail it hugs the label; it can be changed to fill the container to resemble the old drawer; **the target area always spans the full width**.
- Icons: **must symbolise the content of their page**. When selected the icon fills and changes colour, with the indicator behind it. Figure: selected items have an indicator, a filled icon and a more prominent colour.
- Label text: short, meaningful; another way to understand the icon. **All items need a one-word label.** Do: clear, concise labels. Avoid wrapping; if needed break between words or hyphenate (caution figure). **Labels short enough not to truncate; don't shrink the type to fit.** Don'ts: truncated label with ellipsis; reduced type size.
- Badges: icons can carry badges for dynamic information (counts, status). **In collapsed rails the badge sits at the upper right of the icon; in expanded rails it sits next to the label.** Figure: 1 small badge, 2 large badge with a number, 3 large badge at the maximum characters.
- Divider (optional): a vertical divider can separate the rail from content, **on the edge adjacent to the content area**.

Placement: in adaptive layouts the rail sits **outside any panes, along the leading edge; never within body content**. When the rail is hidden, body content can fill the space as long as the menu icon stays reachable. **Tabs can be used alongside the rail** for an extra layer of navigation.

Adaptive design:
- Resizing: large to small, a rail can become a navigation bar; **never use rail and navigation bar at once**. Compact: no standard rail. Medium: rail, if persistent vertical navigation matters more than vertical space. **Expanded to extra-large: use a rail, not a navigation bar; choose standard or modal by horizontal space and number of destinations.** More than five destinations: consider a modal expanded rail.
- Presentation: **when the rail expands, page content adjusts to fit**; rail contents expand too (FAB becomes extended FAB); extra destinations can appear in the expanded rail. Video caption: use a standard expanded rail when there are secondary destinations or actions of lower priority than the main items.

Behaviour:
- Scrolling: **destinations stay visible and fixed when content scrolls vertically.** If the layout scrolls horizontally the rail may scroll off or stay fixed; **to show content scrolling under it, use a divider or elevate the rail** (video captions: a divider and fill change; elevation level 1).
- Selection: the destination screen uses a top-level transition; the icon fills and the indicator expands from the icon's centre.
- Back: Android predictive back applies only to the modal expanded rail; the rail pops off the window edge. Touch gesture.

### Navigation rail: accessibility (https://m3.material.io/components/navigation-rail/accessibility)

Layout of the page: use cases, interaction and style with figures, do/don't pairs, text scaling, initial focus, visual indicators, keyboard table, labelling.

- Use cases: move between destinations, select one from a set, get feedback for the input type.
- On selection: a ripple passes through the indicator, the icon goes from outlined to filled, icon and text change colour. **On hover the hover state shows the destination is interactive.** Figures: touch tap; cursor hover and click.
- **The expanded rail's target area spans the full container width though the indicator hugs the content.**
- **Filled icon for the active destination, outlined for inactive.** **Active and inactive icon colours need enough contrast with the container.** Do: default colours for contrast and emphasis on the active item. Don't: more than two colours for destinations, or low-contrast colours. An icon without a filled style uses semibold weight when active (figure).
- Text scaling: items grow vertically for larger text, keep padding, may wrap; the full label stays visible up to 2× text size; beyond that it may truncate. Figures at 1.5× and 2×.
- **Initial focus lands on the first interactive item** (menu, FAB or first item). From the FAB or menu, Tab reaches the items; Tab or arrows move between items; Space or Enter activates. Figures: arrows move between items; Space/Enter chooses.
- Visual indicators: icons give the dominant cue. Do: filled icon on the selected item. Don't: same unfilled style for selected and unselected.
- Keyboard: Tab / Arrows navigate; Space / Enter select.
- Labelling: **the accessible label is usually the visible label; when it is ambiguous make it more descriptive** ("Recent" becomes "Recent images"). MDC-Android cannot set a longer label nor announce the role.

### Navigation drawer: overview (https://m3.material.io/components/navigation-drawer/overview)

Layout of the page: bullet summary, variants figure, availability, Expressive note, Differences from M2 with a before/after pair.

- **Standard drawers in expanded (840 to 1199 dp), large (1200 to 1599 dp) and extra-large (1600 dp and up)**; modal drawers in compact and medium.
- Can be open or closed by default. Two variants: 1 standard, 2 modal.
- **Put the most frequent destinations at the top and group related destinations together.**
- Expressive (May 2025): drawer no longer recommended; use the expanded rail.
- Differences from M2: new colour mappings; standard and modal variants; rounded corners on the ending edge; new selected look. Figures: M2 square corners and rectangular indicator; M3 rounded corners.

### Navigation drawer: specs (https://m3.material.io/components/navigation-drawer/specs)

Layout of the page: anatomy figure, tokens, colour roles, states, measurement tables for standard and modal.

- Anatomy: 1 Container, 2 Headline, 3 Label text, 4 Active indicator, 5 Badge label text, 6 Scrim, 7 Icon.
- Colour roles: 1 surface container low, 2 on surface variant, 3 on secondary container, 4 on secondary container, 5 secondary container, 6 on secondary container, 7 on surface variant, 8 on surface variant, 9 scrim.
- States: enabled, hovered, focused, pressed.
- Standard measurements: container height 100%; **container width 360 dp**; container shape corner radii 0, 16, 16, 0 dp; icon 24 dp; active indicator height 56 dp, shape 28 dp, width 336 dp; label start-aligned; left padding 28 dp; right padding 28 dp; active indicator padding 12 dp; padding between elements 0 dp.
- Modal: the same values without the container shape row.

### Navigation drawer: guidelines (https://m3.material.io/components/navigation-drawer/guidelines)

Layout of the page: Usage with do and caution figures, the two variants, Anatomy with numbered parts and a subsection per part with do/don't figures, Responsive layout per breakpoint, Behaviour (scrolling, visibility, appearing).

Usage:
- Gives access to destinations and app functions (switching accounts). Permanently on screen, or opened and closed from a menu icon. **One destination is always active.**
- Recommended for: **5 or more top-level destinations; 2 or more levels of hierarchy; quick navigation between unrelated destinations**; replacing rail or bar on large screens. Do figure: a drawer for 5 or more primary destinations or more than one level.
- **Avoid using a drawer with another primary navigation component** (caution: drawer plus navigation bar on one screen). Choose one by breakpoint: bar for compact; rail for medium and expanded; standard drawer for expanded, large and extra-large.
- Standard drawer: beside content in expanded, large, extra-large. **Permanently visible is best for frequent switching; menu-icon toggled is best for focusing on content.** Medium and compact use modal drawers.
- Modal drawer: a scrim blocks the rest of the app; it does not affect the layout grid. Any breakpoint, mainly compact and medium; can replace standard drawers on larger ones. Always opened by an action outside it (a menu icon in a rail). Dismissed by selecting an item, tapping the scrim, or swiping toward its anchoring edge. Figures: opened by a menu icon (1); dismiss by scrim (1) or swipe (2).

Anatomy: a drawer is essentially a list inside a side sheet; it can include headers, subheads and dividers to organise longer lists. Parts: 1 Active indicator, 2 Icon, 3 Label, 4 Badge label, 5 Sheet, 6 Divider, 7 Section label (optional), 8 Scrim.
- Sheet: holds all elements; **always on the start edge** (left for LTR). Do figure: opens from the left.
- Divider: **use full-width dividers to separate groups of destinations** (do). **Don't use dividers between individual destinations** (don't).
- Active indicator: a background shape showing which destination is displayed.
- Label and icons: destinations are actionable list items with required label and optional icon. **Labels clear and short enough not to be cut off.** Text-only drawers are allowed (figure). Do: keep labels concise, truncate if they pass the container width. Don't: wrap label text. Don't: shrink text to fit one line. **Icons go before text; other parts of the app should reuse these icons.** Do: recognisable icons where conventions exist. **Don't give icons to some destinations and not others: all or none.**
- Section label (optional): **short subhead labels group related destinations** (figure).
- Scrim (modal only): behind the sheet, click or tap to dismiss.

Responsive layout:
- Navigation changes with breakpoint and form factor. Modal drawers any breakpoint, mostly compact and medium; standard drawers best for expanded, large, extra-large. **Use a transition when swapping components** (rail becomes drawer from portrait to landscape). Figure: standard drawers change size to suit the screen.
- Compact: modal drawer or swap to a navigation bar; on web under 320 CSS px swap the drawer for a navigation bar. Phone.
- Medium and expanded: modal drawer alone or with a rail; when used together the drawer can repeat rail destinations if it separates the hierarchy levels clearly. A standard drawer can be used in single-pane layouts at expanded.
- **Large and extra-large: for web on laptop and desktop use a standard drawer, or a rail that turns into a modal drawer.** Figure: standard drawer on large and desktop screens.

Behaviour:
- Scrolling: **the drawer scrolls vertically on its own, independent of the rest of the screen; when it scrolls, the body content stays still.**
- Visibility: **dismissible standard drawers** suit content-first layouts or apps where people rarely switch; they use a visible menu icon that opens and closes it and it stays open until the icon is pressed again (figure 1, 2). **Permanently visible standard drawers** allow quick moves between unrelated destinations and can't be closed (figure: permanent drawer on desktop).
- Appearing: enter and exit transition pattern.

### Navigation drawer: accessibility (https://m3.material.io/components/navigation-drawer/accessibility)

Layout of the page: use cases, interaction and style, initial focus, closing, visual indicators with do/don't, keyboard table, labelling with figures.

- Use cases: as for the rail.
- Touch: indicator appears in place, ripple, outlined to filled icon, icon darkens. Cursor: **hover indicator shows the destination is interactive**; click ripples; icon fills and changes colour (darker in light theme) to increase contrast.
- **Initial focus lands on the first navigation item.** Figure: Tab lands on Inbox, Down arrow reaches Outbox.
- Closing: the modal drawer closes by selecting the scrim.
- Visual indicators: icons give the dominant state cue; filled for selected, outlined otherwise. Do: filled icon for the selected destination. Don't: same icon style for selected and unselected. Figure: when selected the icon fills, darkens in light theme, and sits on the indicator shape. Space/Enter selects (figure).
- Keyboard: **Tab: focus lands on the first destination. Space or Enter: selects the focused destination and focus moves to the newly opened section (if applicable). Arrow: moves between destinations.**
- Labelling: label usually the destination name; **assistive tech reads the label then the role** (figure: "Photos", role "tab"). When ambiguous, more descriptive ("Recents" becomes "Recent images").

### Navigation bar: overview and guidelines (https://m3.material.io/components/navigation-bar/overview, https://m3.material.io/components/navigation-bar/guidelines)

The bottom navigation bar is for compact and medium windows and **is not intended for desktop**: "Don't use navigation bars for desktop layouts. Instead, use a navigation rail or tabs" (don't figure: a bar spanning an expanded window). Layout of the pages: overview bullets with Expressive and M2 notes; guidelines with Usage, Anatomy (container, items, icons, indicator, label, badges), Placement, Adaptive design, Behaviour, each with do/don't figures. Rules that carry over to any navigation list:
- 3 to 5 destinations of equal importance; **destinations don't change and are consistent across screens**; one destination always active. Don't use it for single tasks (viewing one email). Fewer than three: use tabs. More than five: tabs or a modal expanded rail.
- **Don't remove labels** (don't figure). Labels 1 to 2 words; **don't wrap or truncate; don't shrink text to fit** (don'ts).
- **Use navigation for distinct pages and tabs for related content within a page** (figure: library page with tabs for playlists, artists, albums, songs).
- **Destinations have fixed positions; don't scroll them or change their order** (don't figure).
- Icons: filled for active, outlined for inactive; semibold if no filled version (caution). **Minimum 3:1 contrast between icons and container**; don't use multiple or low-contrast colours (don't).
- Active indicator only on the active destination (do / don't).
- Badges at the icon's upper right; small badge for an update, large badge for the number of updates.
- May be temporarily covered by dialogs, sheets, drawers or keyboard to finish a flow; never permanently obstructed.
- Behaviour: selecting a destination uses a top-level transition and either **preserves state** (scroll position, tab, in-line search) or **resets** it; apps with frequent switching should preserve state. **Re-selecting the active destination resets scroll to the top.** Don't swipe between destinations. The bar may hide on scroll but not when a screen reader is active. Indicator animation on one axis.
- Expressive: flexible bar, shorter, horizontal items in medium; active label colour secondary. M2: shadow, renamed from bottom navigation.

### Badges: overview (https://m3.material.io/components/badges/overview)

Layout of the page: bullet summary with a three-part figure, availability, Differences from M2.

- Show notifications, counts or status on navigation items and icons. Labels or numbers. Two variants: small (a dot for an unread notification) and large (label text with a count).
- **Anchor badges inside the icon bounding box, at the upper trailing edge.**
- **Limit content to four characters, including a +.**
- **Keep the default colour mapping.**
- Figure: 1 small badge, 2 large badge, 3 large badge with max characters, each on a navigation item. M2 difference: new colour mappings (bright red badges figure).

### Badges: specs (https://m3.material.io/components/badges/specs)

Layout of the page: anatomy on a navigation bar and on a rail, tokens, colour roles for each, measurements table, configuration grid.

- Anatomy: 1 Small badge, 2 Large badge container, 3 Large badge label, 4 Large badge max character count container, 5 Large badge max character count label.
- Colour: navigation bar 1 error, 2 error, 3 on error, 4 on error, 5 error; rail 1 error, 2 on error, 3 error, 4 on error, 5 error.
- Measurements: small badge shape 3 dp radius, size 6 dp; large badge shape 8 dp radius; large one-digit size 16 dp; large max characters 16 × 34 dp; small badge offset from top trailing icon corner to bottom leading badge corner 6 × 6 dp; large badge offset 14 × 12 dp; large badge padding between badge and text 4 dp.
- Configuration: badges on destinations in states: inactive with label (small, large, large max), inactive (small, large, max), active with label (three), active bar no label (three), active rail no label (three): 15 cells.

### Badges: guidelines (https://m3.material.io/components/badges/guidelines)

Layout of the page: Usage, with-other-components, Anatomy, Container with do/don't, Label text with do/don't, Placement with do, caution and don't figures.

- Indicate a notification, item count or other information about a destination; placed on the ending edge of icons, inside other components (navigation bar, rail, app bars, tabs).
- Small badge: a simple circle for an unread notification. Large badge: label text with a count; holds 4 characters, grows in width not height.
- **In navigation bars, hide the badge once the destination has been selected** (figure).
- Anatomy: 1 small badge, 2 large badge container, 3 large badge label.
- Container: small badge uses shape only to show a status change or new notification; large badge shows a number for a quantifiable change. **Anchored inside the icon box; as the count grows the width expands but placement stays.** **Badges use a colour meant to stand out against labels, icons and navigation; keep the default mapping.** Do: move the badge for RTL. Don't: change its position arbitrarily or place it over the icon. Do: default colour. Don't: custom colour roles; if needed, at least 3:1 contrast.
- Label text: counts or a status; **max four characters including a + for more** (figure: "999+"). Do: truncate badge labels as needed (4-digit numbers shown as 3 digits and +). Don't: let the badge be cut off or collide with another element.
- Placement: Do: **use a large badge for counts where collisions are not a problem, such as a rail** (large badge to the right of a rail item). Caution: use a small badge where space is tight (app bars). Do: **when an icon with a badge is followed by text, put a large badge at the trailing edge.** Don't: a large badge overlapping a trailing element; place it at the trailing edge or use a small badge.

### Badges: accessibility (https://m3.material.io/components/badges/accessibility)

Layout of the page: use cases, interaction, visual indicators with do/don't, labelling with two figures.

- Use cases: understand the dynamic information in badges; act on it by selecting the destination.
- **A badge for an unread notification is hidden once its destination is selected** (video).
- Visual: **default colour with at least 3:1 contrast** (do); custom roles below 3:1 (don't).
- Labelling: **the badge is read after its destination's label; a number badge reads its number; a non-counting badge announces "New notification".**

## Where they agree

- The bar sits on the leading (left) edge, vertical, outside the content panes, and stays in the same place on every screen.
- It is for moving between places, not for actions.
- Exactly one item is current and marked persistently; the mark shows where you are.
- Labels are short and always present; icons are familiar, symbolise their page, and are given to all items or none.
- Group related items, put the most used first, title groups with short labels.
- Hierarchy is shallow: Apple says two levels at most; Material's drawer is for two or more levels and uses section labels and dividers between groups.
- Counts and new-item markers attach to the item, are reserved for what matters, and stay readable (3:1 contrast, a short number).
- The bar can be hidden or collapsed by the person, with a visible control to bring it back, but is not hidden by default.
- The bar scrolls on its own; the content beside it does not move when it scrolls, and it stays fixed when the content scrolls.
- Keyboard: focus reaches the first item, keys move between items, Enter or Space opens; each item has an accessible name.

## Where they differ

- Colour of icons: Apple tints sidebar icons with the accent (following the person's accent setting), fixed colours sparingly. Material keeps inactive icons neutral and gives the active one a filled icon on a coloured indicator. This system follows Apple in spirit only where the accent marks the current place (its fixed rule: the accent's five uses; icons take the text colour, see `icons`); see row nav-bar-19.
- Nesting: Apple groups hierarchy with disclosure triangles and caps it at two levels. Material's drawer shows headers, section labels and dividers, no disclosure. This system follows Apple's two-level cap and its collapsible groups, without the triangle (Dawid's rule: no chevrons for expand and collapse).
- Count style: Apple's badge is a red oval for critical information. Material has small (dot) and large (number, up to 4 characters) badges in the error colour, beside the label in an expanded rail. This system follows Apple's "reserve it for what matters" and places a plain count at the right end of the row, in text colour, not status red.
- Collapse: Apple hides the sidebar entirely (button, View menu command) and may do so automatically on window resize. Material collapses to an icons-only rail from a menu icon, and the collapsed rail must not hide. This system follows Apple (hide and show with a button and a shortcut), and keeps the icons-only rail as a variant.
- Width: Apple sets row and glyph size by sidebar size (small, medium, large) and gives no width. Material's drawer is 360 dp with 28 dp side padding and 56 dp indicator. This system uses its own 232 px bar and 28 px items (owned by app-shell and layout).
- Label overflow: Apple's outline view truncates with a centred ellipsis. Material's rail and bar forbid truncation; the drawer allows truncation and forbids wrapping. This system follows Apple: one line, truncate with an ellipsis and give the full label in a tooltip, and prefer a shorter name.

## Source rules, word for word

Every rule on the source pages this note carries, in the source's own words: each Apple paragraph that opens with a bold rule, and each Material do, don't and caution caption. After each, the rows of the "For this system" table that decide it. `check.py --live` reads the pages again and fails a rule that is missing here or has no row.

### Sidebars (https://developer.apple.com/design/human-interface-guidelines/sidebars)

Best practices:

- **Extend visually rich content beneath the sidebar.** → 54
- **When possible, let people customize the contents of a sidebar.** → 13
- **Group hierarchy with disclosure controls if your app has a lot of content.** → 17
- **Consider using familiar symbols to represent items in the sidebar.** → 22
- **Consider letting people hide the sidebar.** → 08
- **In general, show no more than two levels of hierarchy in a sidebar.** → 16
- **If you need to include two levels of hierarchy in a sidebar, use succinct, descriptive labels to title each group.** → 15
- **Make sure any sidebar icon colors you choose serve a clear purpose.** → 25

Platform considerations > iOS, iPadOS:

- **Consider using a tab bar first.** → 80
- **If necessary, apply the correct appearance to a sidebar.** → 80

Platform considerations > macOS:

- **Consider automatically hiding and revealing a sidebar when its container window resizes.** → 12
- **Avoid putting critical information or actions at the bottom of a sidebar.** → 51

Platform considerations > visionOS:

- **If your app’s hierarchy is deep, consider using a sidebar within a tab in a tab bar.** → 79

### Tab bars (https://developer.apple.com/design/human-interface-guidelines/tab-bars)

Best practices:

- **Use a tab bar to support navigation, not to provide actions.** → 01
- **Make sure the tab bar is visible when people navigate to different sections of your app.** → 04
- **Use the appropriate number of tabs required to help people navigate your app.** → 35
- **Avoid overflow tabs.** → 35
- **Don’t disable or hide tab bar buttons, even when their content is unavailable.** → 34
- **Include tab labels to help with navigation.** → 27
- **Consider using SF Symbols to provide familiar, scalable tab bar icons.** → 22
- **Use a badge to indicate that critical information is available.** → 36
- **Avoid applying a similar color to tab labels and content layer backgrounds.** → 26

Platform considerations > iPadOS:

- **Prefer a tab bar for navigation.** → 81
- **Let people customize the tab bar.** → 81

Platform considerations > tvOS:

- **Be aware of tab bar scrolling behaviors.** → 82
- **In a live-viewing app, organize tabs in a consistent way.** → 82

Platform considerations > visionOS:

- **Supply a symbol and a text label for each tab.** → 83
- **If it makes sense in your app, consider using a sidebar within a tab.** → 79

### Navigation rail: accessibility (https://m3.material.io/components/navigation-rail/accessibility)

- Do: Use the default color scheme to ensure proper contrast and emphasis on the active destination → 19, 26
- Don't: Don’t use more than two colors for destinations or low-contrast colors in the navigation rail. This will make distinguishing active items difficult. → 26
- Do: Use a filled icon variant on the selected navigation item to differentiate from inactive navigation items → 21
- Don't: Avoid using the same unfilled icon style for both selected and unselected items because it lacks important visual feedback cue → 21

### Navigation rail: guidelines (https://m3.material.io/components/navigation-rail/guidelines)

- Don't: Don’t use the navigation rail horizontally. Use a navigation bar instead. → 02
- Do: A top-aligned FAB in the navigation rail → 57
- Don't: Avoid placing the FAB below navigation items → 57
- Caution: Use caution when placing logos in the rail where they might be confused with an action or destination → 56
- Do: Use the active indicator only for the current open page → 20
- Don't: Don’t use the active indicator for more than one navigation item at a time → 20
- Do: Write clear and concise labels that describe the destination page → 28
- Caution: Break up longer phrases into two text lines if necessary → 29
- Don't: Don’t truncate or display an ellipsis in place of label text → 29
- Don't: Don’t reduce the type size to fit more characters into a destination label → 30

### Navigation drawer: accessibility (https://m3.material.io/components/navigation-drawer/accessibility)

- Do: Use a filled icon for the selected navigation destination to differentiate from the other destinations → 21
- Don't: Avoid keeping the icon style for the selected navigation destination the same as unselected destination's icons. This removes an important visual indicator of which destination is active. → 21

### Navigation drawer: guidelines (https://m3.material.io/components/navigation-drawer/guidelines)

- Caution: Avoid using two navigation components on the same screen → 05
- Do: A navigation drawer opens from the left side of the screen for left-to-right languages → 02, 69
- Do: Use full-width dividers (1) to separate groups of destinations → 31
- Don't: Don’t use dividers to separate individual destinations → 31
- Do: Keep text labels concise, but truncate them if they extend beyond the container width → 29
- Don't: Don’t wrap label text → 28, 29
- Don't: Don’t shrink text size in order to fit a text label on a single line → 30
- Do: Use recognizable icons when conventions exist → 22
- Don't: Don’t apply icons to some destinations and not others. Icons should be used for all destinations, or none. → 23

### Navigation bar: guidelines (https://m3.material.io/components/navigation-bar/guidelines)

- Don't: Avoid putting more than five navigation items in a navigation bar → 72
- Don't: Don’t remove the labels from navigation items → 27
- Don't: Don’t use a navigation bar for fewer than three destinations. Instead, use tabs. → 72
- Don't: Navigation bar destinations have fixed positions. Don’t scroll them or modify their positions. → 72
- Do: Use filled icons when the navigation item is active → 21
- Caution: If a filled version of an icon is unavailable, the icon’s weight must increase → 21
- Don't: Don’t use multiple or low-contrast colors in a navigation bar, as they make it harder for people to distinguish the active item and navigate to other destinations → 26
- Do: Use the active indicator only for the active destination → 20
- Don't: Don’t use the active indicator for more than one destination at a time → 20
- Do: Use brief text labels to identify the purpose of a destination → 28
- Don't: Don’t wrap or truncate text as it can make the label hard to understand → 29
- Don't: Don’t shrink longer text to fit on a single line → 30
- Do: The FAB should be right-aligned above the navigation bar → 57
- Don't: Don’t cover the navigation bar with a FAB → 57
- Don't: Don’t use navigation bars for desktop layouts. Instead, use a navigation rail or tabs. → 09, 72

### Badge: accessibility (https://m3.material.io/components/badges/accessibility)

- Do: Badges must use default color with at least 3:1 contrast → 45
- Don't: Avoid using custom color roles for the badge container and label text. If custom roles are necessary, make sure they have contrast of at least 3:1. → 38, 45

### Badge: guidelines (https://m3.material.io/components/badges/guidelines)

- Do: Change the position of the badge for right-to-left languages → 69
- Don't: Badges have fixed positions. Don’t change the position of the badge arbitrarily or place the badge over the icon. → 43, 44
- Do: Use the default badge color → 38
- Don't: Avoid using custom color roles for the badge container and label text. If custom roles are necessary, make sure they have contrast of at least 3:1. → 38, 45
- Do: Truncate badge labels as needed → 41
- Don't: Don’t let the badge get cut off or collide with another element → 42
- Do: Use a large badge to show count information when visual collisions aren’t an issue, such as in a navigation rail → 44
- Caution: Use a small badge when spaces are tightly constrained, such as app bars. Small badges won’t run into the edge of the screen. → 38
- Do: When an icon with a badge is followed by text or another element, place a large badge at the trailing edge → 43
- Don't: Avoid using a large badge when it might overlap with a trailing element. Either place it at the trailing edge or use a small badge instead. → 42, 43

## Page sections

Source page format: Material splits each navigation component into four tabs: overview (bullet summary, variants figure, change notes), specs (numbered anatomy figure, colour roles, states figure, measurement tables), guidelines (usage, a subsection per anatomy part with do, don't and caution figures, placement, adaptive design, behaviour videos) and accessibility (use cases, focus, keyboard table, labelling figures). Apple's Sidebars page is an abstract, best practices with one do/don't figure pair, and platform considerations. The guide page copies Material's section order on one page: usage, anatomy with numbered parts, variants, behaviour, best practices, do and don't, specs, accessibility. It uses Apple's best practices where the two differ.

| Guide section | Rows |
|---|---|
| Usage | 01, 03, 05, 06, 08, 13, 14, 16, 35 |
| Anatomy | 15, 19, 22-24, 27, 31, 37, 43, 52, 53 |
| Variants | 08, 09, 44, 65 |
| States | 19, 21, 32, 33 |
| Behaviour | 04, 07, 08, 10-12, 17, 18, 40, 46, 49, 50, 58-61 |
| Best practices | 14, 20, 23, 25, 26, 28-30, 34, 36, 41, 42, 51, 54-57 |
| Do and don't | 20, 23, 28, 29, 31, 36, 38, 39 |
| Specs | 02, 38, 45, 52, 53, 70 |
| Accessibility | 47, 48, 62-69 |
| Left out | 71-83 |

### Anatomy

1. **Group label**: a caption naming a group of items, which is also the button that opens and closes the group. Source: Material drawer section label (part 7 of the guidelines figure) and headline (part 2 of the specs figure); Apple's group titles.
2. **Item**: an icon and a label; the whole row is the link. Source: Material rail parts 4 and 11 (icon, label text), drawer parts 2 and 3.
3. **Current item**: the item for the page on screen, with an accent subtle fill and accent strong text at weight 600. Source: Material rail part 6 and drawer part 1 (active indicator); Apple's persistent selection highlight.
4. **Count**, optional: a number at the right end of the row. Source: Material rail parts 8 and 9 (large badge and its label), drawer part 4 (badge label).
5. **Divider between groups**: a full-width 1 px line. Source: Material drawer part 6. Not drawn yet.
6. **Container**: a surface the height of the window, with a 1 px line on the side that meets the main area. Source: Material rail part 1 and the optional rail divider, drawer part 5 (sheet).

### Do and don't

1. **Do:** one item is current. **Don't:** two items carry the current look. Source: Material rail and bar active indicator do/don't; rows 19, 20.
2. **Do:** short one-line labels with counts at the right end. **Don't:** a wrapping label with its count in brackets. Source: Material rail, drawer and bar label don'ts (wrap, shrink); rows 28, 29, 37, 43.
3. **Do:** every item has an icon. **Don't:** two items have icons and two do not. Source: Material drawer "icons for all destinations, or none" don't; row 23.
4. **Do:** a full-width divider between two groups. **Don't:** a divider under every item. Source: Material drawer divider do/don't; row 31.
5. **Do:** counts only on "Waiting for you" and "Running". **Don't:** a count on every item, including totals nobody acts on. Source: Apple's "reserve badges for critical information"; row 36.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| nav-bar-01 | Use the nav bar to move between the pages of the current section, not for actions | adopt | Usage: actions go to button or menu, sections to the top bar | nav-bar |
| nav-bar-02 | Put the nav bar on the leading (left) edge of the window, vertical, outside the content regions | adopt | Region placement is owned by the app shell; the nav bar page links to it | app-shell |
| nav-bar-03 | Keep the nav bar in the same place and with the same items on every screen of the section | adopt | Best practices: items do not change from page to page | nav-bar |
| nav-bar-04 | Keep the nav bar visible while people move between its pages | adopt | Behaviour: only a dialog may cover it, and only for its own task | nav-bar |
| nav-bar-05 | Use one navigation list per screen; never a second list of pages inside the main area | adopt | Best practice "Keep one nav bar", linked to app-shell's do and don't | app-shell |
| nav-bar-06 | Use tabs, not the nav bar, for views of the same page | adopt | Usage "Not for": views of the same page, link to tabs | nav-bar |
| nav-bar-07 | Don't hide the nav bar by default, so it stays discoverable | adopt | Behaviour: the bar is shown on first open; hiding is the person's choice | nav-bar |
| nav-bar-08 | Let people hide and show the nav bar with a visible button and a menu command with a shortcut | adapt | A "Hide nav bar" icon button with a tooltip in the top bar and a keyboard shortcut; the main area takes the width. Material collapses to a rail from a menu icon instead | nav-bar |
| nav-bar-09 | Collapse to an icons-only rail where the layout gives the nav less width | adopt | Variant "Rail", --size-rail, every icon with a name and tooltip | nav-bar |
| nav-bar-10 | The menu or hide control changes its icon to show it will now collapse or expand | adopt | The toggle button swaps between "Hide nav bar" and "Show nav bar" icons and names | nav-bar |
| nav-bar-11 | When the nav bar opens or closes, the main area resizes to fit; nothing is covered | adopt | Behaviour; widths owned by app shell | app-shell |
| nav-bar-12 | Hide the nav bar automatically when the window becomes too narrow | adapt | Desktop at 1440 px only: what a narrower window drops is set on the layout page, not here | layout |
| nav-bar-13 | Let people customise which items appear and in what order | adapt | Saved views and pinned projects form a group people add to, remove from and reorder by dragging; the section's fixed pages do not move | nav-bar |
| nav-bar-14 | Put the most used items first and group related items | adopt | Best practice "Order groups by use": live work first, history after, settings last | nav-bar |
| nav-bar-15 | Title each group with a short, descriptive label; omit needless words | adopt | Anatomy part 1, group label in the caption text style, sentence case | nav-bar |
| nav-bar-16 | Show at most two levels of hierarchy; deeper data goes to a split or column layout in the main area | adopt | Best practice; deeper levels link to layout's Split | nav-bar |
| nav-bar-17 | Let a group collapse to keep a long bar manageable | adapt | Clicking the group label opens and closes the group, with no triangle or chevron; the label is a button with aria-expanded | nav-bar |
| nav-bar-18 | Remember which groups people opened or closed and show them that way next time | adopt | Behaviour: the open state of each group is kept between visits | nav-bar |
| nav-bar-19 | Show the current item with a persistent mark that only it carries | adopt | The current item takes the accent subtle fill and accent strong text; accent uses are owned by colour | colour |
| nav-bar-20 | Mark exactly one item as current; never two | adopt | Best practice and do/don't pair "One item is current" | nav-bar |
| nav-bar-21 | Give the current item a second cue besides colour (Material: filled icon, heavier weight) | adapt | Current label at weight 600 plus aria-current; the icon set has no filled forms, so weight carries the cue | nav-item |
| nav-bar-22 | Use icons that are familiar and symbolise each page's content | adopt | Icons from the system set; one icon per kind of page | icons |
| nav-bar-23 | Give every item an icon, or none | adopt | Best practice "Give every item an icon, or none" | nav-bar |
| nav-bar-24 | Use the same icon for a page wherever the app refers to it | adopt | Best practice: the item's icon is reused in page headers and links to that page | nav-bar |
| nav-bar-25 | Tint sidebar icons with the accent, fixed colours sparingly to carry meaning | adapt | Icons take the text colour; only the current item uses the accent (colour owns the accent's five uses); no per-item colours. Material keeps icons neutral too | icons |
| nav-bar-26 | Don't use more than two colours or low-contrast colours among the items | adopt | Items are hueless text and icons; the accent appears once | colour |
| nav-bar-27 | Every item has a text label | adopt | Anatomy part 2: icon and label; only the rail hides labels, and then names them | nav-bar |
| nav-bar-28 | Keep labels to one line, one to three words | adopt | Best practice "Keep labels to one line" | nav-bar |
| nav-bar-29 | Don't wrap labels; truncate an over-long one with an ellipsis rather than clip it | adapt | One line; a label that would not fit is truncated with an ellipsis and its full text is in a tooltip. Material's rail forbids truncation | nav-item |
| nav-bar-30 | Don't shrink the type to fit a long label | adopt | Labels use the body size always; a long name is shortened | nav-item |
| nav-bar-31 | Use dividers between groups, never between single items | adopt | Anatomy: a full-width divider between groups; the container draws them | divider |
| nav-bar-32 | The whole width of the row is the click target, even when the visible mark is narrower | adopt | Item spans the bar's width less its padding; whole visible shape is clickable (interaction) | interaction |
| nav-bar-33 | Show hover on items so they read as clickable | adopt | Item hover look from interaction states | interaction |
| nav-bar-34 | Don't disable or hide items when their page is empty; the page says why it is empty | adopt | Best practice: an empty page keeps its item, with count 0 hidden; the page shows an empty state (writing) | nav-bar |
| nav-bar-35 | Avoid overflow ("More") items that hide pages | adopt | Best practice: a section with more pages than fit needs fewer pages, or a group | nav-bar |
| nav-bar-36 | Use a count only for information that needs attention; keep it rare so it keeps its weight | adopt | Best practice "Show a count only where it changes what people do" | nav-bar |
| nav-bar-37 | Show a count of items waiting on a page, attached to its item | adopt | Anatomy part 4: count at the right end of the row | nav-bar |
| nav-bar-38 | Badges are red ovals with white text (Apple) or error-coloured circles (Material) | adapt | Counts are plain tabular figures in the caption style at the row's right end, in text colour; status red means status only (colour) and status needs icon, word and colour | colour |
| nav-bar-39 | Use a dot (small badge) for "something new" without a number | adapt | No dot alone: Dawid's rule that status is icon, word and colour; a new item is shown by a count instead | status-label |
| nav-bar-40 | Keep the count's place fixed; it grows in width without moving the label | adopt | Behaviour: counts update in place and do not move the label; tabular figures | nav-bar |
| nav-bar-41 | Limit a count to four characters including a + (999+) | adopt | Counts over 999 show "999+"; the full number is in the accessible name | nav-bar |
| nav-bar-42 | Never let a count be cut off or collide with the label | adopt | The label truncates before the count; the count never wraps | nav-item |
| nav-bar-43 | Place the count after the label at the trailing edge when the icon is followed by text | adopt | Count at the right end of the row | nav-bar |
| nav-bar-44 | In a rail, put the count at the upper right of the icon | adapt | In the rail variant a count shows as a small number at the icon's top right, given in the item's name too | nav-bar |
| nav-bar-45 | Counts need at least 3:1 contrast with the bar | adopt | Count in --text-muted on --surface meets 4.5:1 | colour |
| nav-bar-46 | Clear a "new" count once people open the page | adopt | Behaviour: a count of unseen items resets when its page is opened; counts of waiting work stay until the work is done | nav-bar |
| nav-bar-47 | Read the count after the item's label; a number is read as a number | adopt | Accessibility: "Waiting for you, 2" | nav-bar |
| nav-bar-48 | Don't announce a changing count on its own | adopt | Accessibility: the count is read with its label, no live region | accessibility |
| nav-bar-49 | Items stay fixed while the main area scrolls | adopt | Behaviour; what scrolls is owned by app shell | app-shell |
| nav-bar-50 | When items are taller than the window, the bar scrolls on its own and the main area stays still | adopt | Behaviour: the bar scrolls on its own and keeps its scroll position from page to page | nav-bar |
| nav-bar-51 | Keep critical items and actions out of the bottom of the bar | adopt | Best practice: settings may sit last, nothing critical at the bottom | nav-bar |
| nav-bar-52 | Separate the bar from the content with a divider on the edge that meets it | adopt | Specs: 1 px --rule on the side that meets the main area | nav-bar |
| nav-bar-53 | The bar can sit on the surface with no fill if items keep 3:1 contrast | adapt | The bar is a --surface region beside the --ground main area; the line, not a fill change, separates them | surface |
| nav-bar-54 | Extend rich background content beneath the sidebar (Liquid Glass) | adapt | The bar is opaque --surface; the main area's content stops at its line. The glass material has no counterpart in a light, opaque system | surface |
| nav-bar-55 | Top-align the items as a group, with any menu control at the top | adopt | Items start at the top under the top bar's line; the hide control sits in the top bar | nav-bar |
| nav-bar-56 | Don't place a logo in the bar where it could be taken for a destination or the menu button | adopt | The product mark lives in the top bar, not the nav bar | top-bar |
| nav-bar-57 | Don't anchor a primary action (FAB) in the navigation | adapt | No action button in the nav bar; the page's primary action is in the page header. Material puts a FAB at the rail's top | page-header |
| nav-bar-58 | Choose whether returning to a page keeps its state or resets it; keep state where people switch often | adopt | Behaviour: each page keeps its scroll, tab and filter when people come back | nav-bar |
| nav-bar-59 | Choosing the current item again takes the page back to its top | adopt | Behaviour: clicking the current item scrolls the main area to the top | nav-bar |
| nav-bar-60 | Opening a page uses the top-level transition | adapt | The main area swaps without animation; motion owns what does not animate | motion |
| nav-bar-61 | Use a transition when the nav bar changes form (bar to rail, open to closed) | adopt | Width change uses the panel duration; owned by motion | motion |
| nav-bar-62 | The bar is a navigation landmark named for its section | adopt | Accessibility: nav element named "Sessions" | nav-bar |
| nav-bar-63 | The current item is exposed to assistive tech, not just drawn | adopt | Accessibility: aria-current="page" | nav-bar |
| nav-bar-64 | Each item's accessible name is its label; make it fuller when the label is ambiguous | adopt | Accessibility: "Today" reads "Today's sessions" where needed | nav-bar |
| nav-bar-65 | Rail items have names and tooltips for the labels they hide | adopt | Accessibility: aria-label and tooltip on each rail icon | nav-bar |
| nav-bar-66 | Tab reaches the first item; arrow keys move between items; Enter opens | adapt | Items are links in tab order (Tab moves item to item); Up and Down arrows also move within the bar; Enter opens the page and focus moves to the main area's heading. Order between regions is owned by accessibility and app-shell | accessibility |
| nav-bar-67 | Focus is visible on items | adopt | Focus ring from accessibility | accessibility |
| nav-bar-68 | Labels stay fully visible when people enlarge text, and rows grow to fit | adapt | Browser zoom to 200 % keeps every label on one line by truncation with tooltip; the bar does not reflow | accessibility |
| nav-bar-69 | Place the bar on the right and mirror badges for right-to-left languages | adopt | The bar mirrors to the right edge with the count on the left when the page is right-to-left | nav-bar |
| nav-bar-70 | Sidebar row height and glyph size follow a small, medium or large setting | adapt | One size: 28 px items with 16 px icons; density is owned by layout | layout |
| nav-bar-71 | Use a modal drawer with a scrim on narrow windows | leave | outside the desktop-only scope; modal drawers serve compact and medium windows | nav-bar |
| nav-bar-72 | Swap the rail for a bottom navigation bar on small screens | leave | outside the desktop-only scope; phones and tablets | nav-bar |
| nav-bar-73 | Centre-align rail items on tablets for reach | leave | outside the desktop-only scope; touch reach on tablets | nav-bar |
| nav-bar-74 | Dismiss the drawer or rail with a swipe or predictive back gesture | leave | outside the desktop-only scope; touch gestures | nav-bar |
| nav-bar-75 | Hide the navigation on scroll | leave | outside the desktop-only scope; a phone pattern, and the system keeps the bar fixed | nav-bar |
| nav-bar-76 | Use a pill-shaped active indicator, and a drawer with rounded ending corners | leave | Dawid's rule: no pills or fully rounded shapes; the current item takes the item's cut corner (shape) | shape |
| nav-bar-77 | Draw badges as circles and ovals | leave | Dawid's rule: no pills or fully rounded shapes; counts are plain figures with no container | nav-bar |
| nav-bar-78 | Show nesting with disclosure triangles | leave | Dawid's rule: no chevrons for expand and collapse; clicking the group label opens it (row nav-bar-17) | nav-bar |
| nav-bar-79 | Use a sidebar within a tab, or a vertical tab bar that expands on look | leave | outside the desktop-only scope; headset | nav-bar |
| nav-bar-80 | Sidebar guidance for iOS and iPadOS: use a tab bar first; apply the correct appearance | leave | outside the desktop-only scope; iOS and iPadOS | nav-bar |
| nav-bar-81 | Tab bar guidance for iPadOS: prefer a tab bar; let people customise it | leave | outside the desktop-only scope; iPadOS | nav-bar |
| nav-bar-82 | Tab bar guidance for tvOS: scrolling behaviours and consistent tab order in live-viewing apps | leave | outside the desktop-only scope; tvOS | nav-bar |
| nav-bar-83 | Tab bar guidance for visionOS: a symbol and a text label for each tab | leave | outside the desktop-only scope; visionOS | nav-bar |
