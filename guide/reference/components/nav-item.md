---
session_id:
  - 702eec7a-648c-49b5-bac2-3e5dde9cdd4a
component: nav-item
title: Navigation item
sources:
  apple:
    - title: Sidebars
      url: https://developer.apple.com/design/human-interface-guidelines/sidebars
    - title: Outline views
      url: https://developer.apple.com/design/human-interface-guidelines/outline-views
    - title: Disclosure controls
      url: https://developer.apple.com/design/human-interface-guidelines/disclosure-controls
    - title: Tab bars
      url: https://developer.apple.com/design/human-interface-guidelines/tab-bars
  material:
    - title: Navigation drawer – overview
      url: https://m3.material.io/components/navigation-drawer/overview
    - title: Navigation drawer – specs
      url: https://m3.material.io/components/navigation-drawer/specs
    - title: Navigation drawer – guidelines
      url: https://m3.material.io/components/navigation-drawer/guidelines
    - title: Navigation drawer – accessibility
      url: https://m3.material.io/components/navigation-drawer/accessibility
    - title: Navigation rail – overview
      url: https://m3.material.io/components/navigation-rail/overview
    - title: Navigation rail – specs
      url: https://m3.material.io/components/navigation-rail/specs
    - title: Navigation rail – guidelines
      url: https://m3.material.io/components/navigation-rail/guidelines
    - title: Navigation rail – accessibility
      url: https://m3.material.io/components/navigation-rail/accessibility
    - title: Navigation bar – overview
      url: https://m3.material.io/components/navigation-bar/overview
    - title: Navigation bar – specs
      url: https://m3.material.io/components/navigation-bar/specs
    - title: Navigation bar – guidelines
      url: https://m3.material.io/components/navigation-bar/guidelines
    - title: Navigation bar – accessibility
      url: https://m3.material.io/components/navigation-bar/accessibility
    - title: Lists – overview
      url: https://m3.material.io/components/lists/overview
    - title: Lists – specs
      url: https://m3.material.io/components/lists/specs
    - title: Lists – guidelines
      url: https://m3.material.io/components/lists/guidelines
    - title: Lists – accessibility
      url: https://m3.material.io/components/lists/accessibility
    - title: Navigation drawer tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-navigation-drawer.scss
    - title: Navigation rail tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-navigation-rail.scss
    - title: Navigation bar tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-navigation-bar.scss
    - title: List tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-list.scss
---

# Navigation item: reference notes

A navigation item is one row in the system's nav bar: an optional 16 px icon, a label, an optional count, and a current look when its page is on screen. It is an `<a href>` inside a `<nav aria-label>` (`page("nav-item")` and the `_nav` helper in `pages_components.py`; the `c-nav` rules in `tokens-components.css`; `c-rail` for the icon-only rail). The nav bar itself is the pattern page `nav-bar` (and `app-shell` for the regions); bar-level practices are recorded here with those as the Guide page. Sources: Apple's Sidebars (the match), Outline views and Disclosure controls (nesting, expand and collapse), the item-level parts of Tab bars; Material's Navigation drawer (the match for a persistent sidebar on desktop; since May 2025 Material recommends the expanded navigation rail instead), Navigation rail, Navigation bar (a phone bottom bar, mostly out of scope, kept for item rules), and the list-item parts of Lists.

Units: Material gives dp; on the web tokens these are px.

## Apple

### Usage
- A sidebar "appears on the leading side of a view and lets people navigate between areas of your app or top-level collections of content, like folders and playlists."
- A sidebar needs a lot of vertical and horizontal space; when space is limited or content should get more of the screen, a more compact control such as a tab bar may be better. A style of tab bar exists that provides both.
- Outline view: "presents hierarchical data in a scrolling list of cells that are organized into columns and rows." Parent containers have disclosure triangles that expand to reveal children. Finder offers one for navigating the file system. Outline views work well for text-based content, often on the leading side of a split view.
- Disclosure controls: "reveal and hide information and functionality related to specific controls or views." Use one to hide details until they are relevant: put what people use most at the top of the disclosure hierarchy, always visible, with advanced functionality hidden by default.
- Tab bar: navigate between top-level sections of an app; do not use it for actions.

### Anatomy
- Sidebar: sections (groups) with titles, items with a symbol and a label, disclosure controls for nested items; items sit in a list on the leading side.
- Outline view: at least one column with hierarchical data (parents and children), optional extra columns (Name, Date Modified, Size, Kind); disclosure triangles on parent rows.
- Disclosure triangle: points inward from the leading edge when content is hidden and down when it is visible. Disclosure button: points down when hidden and up when visible.
- Tab bar item: an icon with a label beneath or beside it (stacked in compact views, side by side in regular views); optional badge.

### Variants and styles
- Sidebar sizes in macOS: small, medium, large (row height, text and glyph size depend on it).
- Sidebar in iOS and iPadOS: sidebarAdaptable tab view (convertible tab bar and sidebar) or a split view's primary pane; the list-based `sidebar` appearance.
- Disclosure: triangle (in lists and outlines), button (on a control, such as the Save sheet's expander).
- Outline views: single-column or multi-column, sortable, editable.

### States
- The pages describe no hover, focus, pressed or selected looks. Sidebar icons use the accent colour by default; a fixed colour can single out an item (Mail's VIP in yellow).
- Disclosure: collapsed and expanded.
- Tab bar: do not disable or hide tab bar buttons even when content is unavailable; explain an empty section.

### Behaviour
- Clicking a disclosure triangle or button switches it between hidden and shown; the view grows or shrinks to fit.
- Outline view: clicking a folder's disclosure triangle expands only that folder; Option-click expands all its subfolders. Expansion state is stored and restored.
- Outline view sorting: click a column heading for ascending or descending sort; clicking the primary column sorts at every hierarchy level; clicking again reverses. People can resize columns, and can edit (single click to edit a name, double click to open), reorder, add and remove rows where it makes sense.
- Sidebar hide and show: macOS show/hide button or Show Sidebar and Hide Sidebar commands in the View menu; iPadOS edge swipe.
- macOS: a sidebar can hide and reveal automatically when its window resizes (a smaller Mail viewer collapses the sidebar).
- No keyboard behaviour (arrows, Return) is stated on these pages.

### Best practices
- **Sidebar: extend visually rich content beneath the sidebar** (iOS, iPadOS, macOS). Sidebars can float above content in the Liquid Glass layer; extend content beneath by horizontal scrolling or by a background extension effect that mirrors adjacent content.
- **When possible, let people customise the contents of a sidebar.** A sidebar lets people reach important areas, so let them decide which areas matter most and in what order they appear.
- **Group hierarchy with disclosure controls if your app has a lot of content.** This keeps vertical space manageable.
- **Consider familiar symbols to represent items.** SF Symbols; if custom, make a custom symbol, not a bitmap.
- **Consider letting people hide the sidebar** to make room for content or reduce distraction, using platform interactions they know. Avoid hiding it by default so it stays discoverable.
- **In general, show no more than two levels of hierarchy in a sidebar.** For a deeper hierarchy use a split view with a content list between the sidebar items and the detail view.
- **For two levels, use succinct, descriptive labels for each group;** omit unnecessary words.
- **Make sure any sidebar icon colours serve a clear purpose.** By default sidebar icons use the app accent colour; in macOS people can change the system accent colour and expect all sidebar icons to follow it. Fixed colours, used sparingly, can clarify an icon's meaning or draw attention (Mail's yellow VIP icon).
- **macOS: consider automatically hiding and revealing a sidebar when its window resizes.**
- **macOS: avoid putting critical information or actions at the bottom of a sidebar,** since people often move a window so its bottom edge is hidden.
- **iOS and iPadOS: consider a tab bar first;** it gives more space to content. Apply the sidebar appearance correctly if not using SwiftUI.
- **visionOS: for a deep hierarchy use a sidebar within a tab,** and make sure selections in the sidebar do not change the open tab.
- **Outline views: use a table instead of an outline view for non-hierarchical data.** Expose the hierarchy in the first column only. Use descriptive column headings (nouns, title-style capitalisation, no trailing colon; always in a multi-column view).
- **Outline views: make it easy to expand and collapse nested containers; retain people's expansion choices** so they need not navigate back to the same place.
- **Outline views: consider alternating row colours in multi-column views.**
- **Outline views: consider a centred (middle) ellipsis to truncate cell text instead of clipping it,** which keeps the beginning and end and makes content more recognisable.
- **Outline views: consider a search field to find values in a lengthy outline,** often in the toolbar.
- **Disclosure triangle: provide a descriptive label** that says what is disclosed or hidden ("Advanced Options").
- **Disclosure button: place it near the content it shows and hides; use no more than one per view.**
- **Tab bar items: include labels (single words whenever possible);** use a badge only for critical information; avoid a label colour similar to the content layer.

### Do and don't
- Do: group a large sidebar with disclosure controls; label each group briefly; keep to two levels; use familiar icons; let people hide the sidebar; keep the expansion state; truncate in the middle.
- Don't: hide the sidebar by default; put critical actions at the bottom of a sidebar; use an outline view for flat data; show hierarchy in more than the first column; use more than one disclosure button in a view; disable or hide tab bar buttons; give icons colours with no purpose.

### Measurements
- Sidebar row height, text size and glyph size follow the macOS sidebar size (small, medium, large); no px values are given.
- No more than two levels of hierarchy; no more than one disclosure button per view.
- Tab bar: no px sizes for items (custom icon dimensions are in Apple Design Resources); tvOS tab bar 68 points high, 46 points from the top; default list of five or fewer when customisable (iPadOS).

### Accessibility
- The four Apple pages carry no accessibility section. Rules with an accessibility effect: labels on tab bar items and disclosure triangles; icons do not stand alone in a tab bar (label beside or beneath); an unavailable section is explained, not disabled; colours with a clear purpose.

### macOS
- Sidebar size small, medium or large follows the General settings sidebar icon size; automatic hide and reveal on window resize; show/hide button or View menu commands; avoid critical items at the bottom.
- Outline view is macOS only (NSOutlineView); Finder is the example; Option-click on a triangle expands all subfolders.
- Disclosure triangles and disclosure buttons (NSButton disclosure and pushDisclosure bezel styles) are standard in macOS.
- Tab bars: no additional considerations for macOS.

### Other platforms
- iOS and iPadOS: sidebarAdaptable tab view or split view; consider a tab bar first; tab bar floats at the bottom on Liquid Glass (iOS) or sits near the top with a convert-to-sidebar button (iPadOS); customisable tab bar; edge swipe to hide the sidebar. Outline views are not supported. DisclosureGroup in SwiftUI.
- tvOS: sidebars have no additional considerations; tab bar customisable, 68 pt high, scrolls offscreen, fades the rightmost item.
- visionOS: the window expands to fit a sidebar so people rarely hide it; vertical tab bar that expands on look, symbol plus label per tab; a sidebar within a tab for deep hierarchies.
- watchOS: sidebars, outline views, disclosure controls and tab bars are not supported.

### Rules in full

Every rule the page states as a bold lead, word for word with its explanation, from the page body and its macOS section (other platforms are summarised above).

#### Sidebars (https://developer.apple.com/design/human-interface-guidelines/sidebars)

*Best practices*

- **Extend visually rich content beneath the sidebar.** In iOS, iPadOS, and macOS, as with other controls such as toolbars and tab bars, sidebars can float above content in the Liquid Glass layer. To reinforce the separation, you can extend content beneath the sidebar either by letting it horizontally scroll or by applying a *background extension effect*. A background extension effect mirrors adjacent content to give the impression of stretching it under the sidebar. For developer guidance, see backgroundExtensionEffect().
- **When possible, let people customize the contents of a sidebar.** A sidebar lets people navigate to important areas in your app, so it works well when people can decide which areas are most important and in what order they appear.
- **Group hierarchy with disclosure controls if your app has a lot of content.** Using disclosure controls helps keep the sidebar’s vertical space to a manageable level.
- **Consider using familiar symbols to represent items in the sidebar.** SF Symbols provides a wide range of customizable symbols you can use to represent items in your app. If you need to use a custom icon, consider creating a custom symbol rather than using a bitmap image. Download the SF Symbols app from Apple Design Resources.
- **Consider letting people hide the sidebar.** People sometimes want to hide the sidebar to create more room for content details or to reduce distraction. When possible, let people hide and show the sidebar using the platform-specific interactions they already know. For example, in iPadOS, people expect to use the built-in edge swipe gesture; in macOS, you can include a show/hide button or add Show Sidebar and Hide Sidebar commands to your app’s View menu. In visionOS, a window typically expands to accommodate a sidebar, so people rarely need to hide it. Avoid hiding the sidebar by default to ensure that it remains discoverable.
- **In general, show no more than two levels of hierarchy in a sidebar.** When a data hierarchy is deeper than two levels, consider using a split view interface that includes a content list between the sidebar items and detail view.
- **If you need to include two levels of hierarchy in a sidebar, use succinct, descriptive labels to title each group.** To help keep labels short, omit unnecessary words.
- **Make sure any sidebar icon colors you choose serve a clear purpose.** By default, sidebar icons use your app’s accent color. In macOS, people can change the system accent color, which applies to all apps. When they do this, they expect all sidebar icons to appear in that color, so make sure your sidebar icons display the color people choose. However, if you use them sparingly, fixed colors can help clarify the meaning of an icon or draw attention to it. For example, the VIP icon in Mail uses a yellow color to set it apart from other sidebar icons, providing a visual cue about its importance.

*Platform considerations > macOS*

- **Consider automatically hiding and revealing a sidebar when its container window resizes.** For example, reducing the size of a Mail viewer window can automatically collapse its sidebar, making more room for message content.
- **Avoid putting critical information or actions at the bottom of a sidebar.** People often relocate a window in a way that hides its bottom edge.

#### Outline views (https://developer.apple.com/design/human-interface-guidelines/outline-views)

*Best practices*

- **Use a table instead of an outline view to present data that’s not hierarchical.** For guidance, see Lists and tables.
- **Expose data hierarchy in the first column only.** Other columns can display attributes that apply to the hierarchical data in the primary column.
- **Use descriptive column headings to provide context.** Use nouns or short noun phrases with title-style capitalization and no punctuation; in particular, avoid adding a trailing colon. Always provide column headings in a multi-column outline view. If you don’t include a column heading in a single-column outline view, use a label or other means to make sure there’s enough context.
- **Consider letting people click column headings to sort an outline view.** In a sortable outline view, people can click a column heading to perform an ascending or descending sort based on that column. You can implement additional sorting based on secondary columns behind the scenes, if necessary. If people click the primary column heading, sorting occurs at each hierarchy level. For example, in the Finder, all top-level folders are sorted, then the items within each folder are sorted. If people click the heading of a column that’s already sorted, the folders and their contents are sorted again in the opposite direction.
- **Let people resize columns.** Data displayed in an outline view often varies in width. It’s important to let people adjust column width as needed to reveal data that’s wider than the column.
- **Make it easy for people to expand or collapse nested containers.** For example, clicking a disclosure triangle for a folder in a Finder window expands only that folder. However, Option-clicking the disclosure triangle expands all of its subfolders.
- **Retain people’s expansion choices.** If people expand various levels of an outline view to reach a specific item, store the state so you can display it again the next time. This way, people won’t need to navigate back to the same place again.
- **Consider using alternating row colors in multi-column outline views.** Alternating colors can make it easier for people to track row values across columns, especially in wide outline views.
- **Let people edit data if it makes sense in your app.** In an editable outline view cell, people expect to be able to single-click a cell to edit its contents. Note that a cell can respond differently to a double click. For example, an outline view listing files might let people single-click a file’s name to edit it, but double-click a file’s name to open the file. You can also let people reorder, add, and remove rows if it would be useful.
- **Consider using a centered ellipsis to truncate cell text instead of clipping it.** An ellipsis in the middle preserves the beginning and end of the cell text, which can make the content more distinct and recognizable than clipped text.
- **Consider offering a search field to help people find values quickly in a lengthy outline view.** Windows with an outline view as the primary feature often include a search field in the toolbar. For guidance, see Search fields.

#### Disclosure controls (https://developer.apple.com/design/human-interface-guidelines/disclosure-controls)

*Best practices*

- **Use a disclosure control to hide details until they’re relevant.** Place controls that people are most likely to use at the top of the disclosure hierarchy so they’re always visible, with more advanced functionality hidden by default. This organization helps people quickly find the most essential information without overwhelming them with too many detailed options.

*Disclosure triangles*

- **Provide a descriptive label when using a disclosure triangle.** Make sure your labels indicate what is disclosed or hidden, like “Advanced Options.”

*Disclosure buttons*

- **Place a disclosure button near the content that it shows and hides.** Establish a clear relationship between the control and the expanded choices that appear when a person clicks or taps a button.
- **Use no more than one disclosure button in a single view.** Multiple disclosure buttons add complexity and can be confusing.

## Material

### Usage
- Navigation drawers provide access to destinations and app functionality (such as switching accounts); they can be permanently on screen or opened and closed by a menu icon. One destination is always active.
- Recommended for: apps with five or more top-level destinations; two or more levels of navigation hierarchy; quick navigation between unrelated destinations; replacing the rail or bar on large screens.
- Do not use two navigation components on one screen (the drawer with a bar, for example). Choose one by breakpoint: bar for compact (under 600dp), rail for medium (600 to 839dp) and expanded (840 to 1199dp), standard drawer for expanded, large (1200 to 1599dp) and extra-large (1600dp and up).
- Variants: standard (beside content, 840dp and wider, permanently visible or dismissible) and modal (scrim over content, any width, mainly compact and medium).
- May 2025 (M3 Expressive): the navigation drawer is no longer recommended; use the expanded navigation rail instead. The rail's collapsed and expanded forms transform into each other from a menu button.
- Navigation rail: for medium to extra-large windows; 3 to 7 destinations plus an optional FAB; always in the same place across screens; collapsed (should not be hidden) and expanded (standard or modal; can reveal secondary destinations; may be hidden in immersive layouts).
- Navigation bar: three to five destinations of equal importance at the bottom of a compact or medium window; destinations do not change between screens. For products with more than five items use tabs or a modal expanded rail; fewer than three destinations use tabs; not for single tasks (viewing one email).
- Lists: a list item is a row with leading, content and trailing slots; used for finding and acting on discrete items. A single-action list item performs one action such as navigating to a page.

### Anatomy
- Drawer (specs): container, headline, label text, active indicator, badge label text, scrim, icon. Guidelines: active indicator, icon, label, badge label, sheet, divider, section label (optional), scrim.
- Rail: container, menu (optional), FAB (optional), icon, active indicator, label text, large badge and its label (optional), small badge (optional). Guidelines add: divider (optional).
- Bar: container, icon, label text, active indicator, small badge, large badge, large badge label.
- List item: container, overline, label text, supporting text, trailing text, trailing icon, trailing selection control, divider, leading avatar, leading icon, leading media (container and label text required, the rest optional).

### Variants and styles
- Drawer: standard and modal. Rail: collapsed and expanded (baseline rail no longer recommended); expanded standard or modal; expanded may hide when collapsed. Bar: flexible bar with vertical items (compact) or horizontal items (medium); baseline bar no longer recommended.
- Navigation items can be vertical (icon above label, in the bar and collapsed rail) or horizontal (icon beside label, in the drawer, expanded rail and medium bar).
- Lists: standard and segmented styles; expressive list (rounded segmented items with highlighted selection) recommended for new designs, baseline lists (square corners) still available.
- Differences from M2: drawer corners rounded at the ending edge, new colour and an updated active destination shape (M2 rectangular, M3 rounded); the rail's active destination can be a pill in a contrasting colour (M2 used icon colour, weight and fill); the bar has no shadow and is taller, active destination can be a pill.

### States
- Drawer: enabled, hovered, focused, pressed. Rail: the same four; the item's target area always spans the full width of the rail, even if the container hugs its content. Bar: enabled, hovered (8% state layer), focused (10%), pressed (10%). Baseline rail shows these for active and inactive destinations. Lists: enabled, disabled, hovered, focused, pressed, dragged, each default and selected.
- Selected look: the drawer's selected item has a background active indicator; the rail and bar show a filled icon, a more prominent colour and an active indicator behind the icon.
- Hover: the drawer shows a hover indicator; the bar shows the active indicator in a reduced state on hover.
- Click: a ripple passes through the indicator; the icon switches from outlined to filled and darkens in light theme (lightens in dark).

### Behaviour
- Drawer: scrolls vertically on its own while body content stays still. Permanently visible standard drawers suit quick navigation between unrelated destinations and cannot be closed by the user; dismissible standard drawers suit content-first layouts and apps where people rarely switch destinations, with a visible menu icon to open and close. Modal drawers close by selecting an item, tapping the scrim, or swiping toward the anchoring edge. Enter and exit use the enter-and-exit transition pattern.
- Drawer placement: always on the start edge (left in LTR).
- Rail: destinations stay visible and fixed while content scrolls vertically; if the layout scrolls horizontally the rail may scroll off or stay fixed, with a divider or level 1 elevation to separate it. A destination selected uses the top-level transition pattern; the icon fills and the active indicator expands from the centre of the icon. Predictive back (Android) applies to the modal expanded rail only. Expanded rail contents adapt as it opens; the menu icon changes to show it can collapse.
- Bar: selecting a different item navigates with the top-level transition. It either preserves state (scroll position, current tab, in-line search) or resets it; choose by product (preserve for frequent switching). Re-selecting the current item resets scroll to the top. Do not swipe between destinations. The bar can hide on scroll down and return on scroll up; do not hide it while a screen reader is active. Active indicator animation applies on one axis only.
- Lists: expand and collapse list items that contain other list items, folder-like. Single-action list items cannot have secondary nested actions and cannot be toggled into a persistent selected state. Selected state applies to the whole list item.

### Best practices
- **Drawer: put the most frequent destinations at the top and group related destinations together.**
- **Drawer dividers:** full-width dividers separate groups of destinations; do not use dividers between individual destinations.
- **Section labels (optional):** short subheads group related destinations.
- **Drawer active indicator:** a background shape showing which destination is on screen.
- **Drawer label text and icons:** each item has label text (required) and an optional icon, placed before the text. Keep labels concise and truncate them if they exceed the container width; do not wrap label text; do not shrink the text to fit. Use recognisable icons when conventions exist. Do not give icons to some destinations and not others: all or none. Icons are referenced by other components and content.
- **Rail and bar icons:** icons symbolise the content of the destination page. A selected destination uses a filled icon (outlined when not selected); if an icon has no filled form, use a heavier (semibold) weight when active.
- **Rail and bar active indicator:** use it only for the current open page and never for more than one item at a time. In the expanded rail the indicator hugs the label text; it can be overridden to fill the container, resembling the baseline drawer; the target area always spans the full width.
- **Labels:** rail items require a one-word label; the bar's label is one or two words. Rail: avoid wrapping; if needed break between words or hyphenate; a longer phrase may use two lines; do not truncate or ellipsise rail labels; do not reduce type size. Bar: do not wrap or truncate; do not shrink text; do not remove labels.
- **Colour:** rail and bar destinations use the default colour scheme so the active item is distinct; no more than two colours; no low-contrast colours; active and inactive icons need at least 3:1 contrast with the container (also when the container fill is turned off).
- **Badges:** rail and bar items may carry a small badge (an update, a dot) or a large badge (a count, with a maximum character count). In the compact rail and in the bar the badge is at the upper right of the icon; in the expanded rail it goes next to the label. In the drawer a badge label sits in the item. On tabs a badge holds four characters at most including a "+" (Tabs guidelines).
- **Rail container:** on the leading edge of the window, vertical only (use a bar for horizontal); can be turned off so items sit directly on the surface; items align to the top or centre (centre on tablets); the menu icon and FAB are top-aligned. A vertical divider on the content-facing edge separates the rail from content. The FAB is anchored at the top, above destinations, at level 0 elevation when nested in the rail; do not put the FAB below the items; avoid logos that look like buttons and do not use a logo as the menu button.
- **Rail placement:** outside any panes, always on the leading edge; not within body content; tabs can sit alongside a rail as an extra layer of navigation; use a divider to separate the rail from the app's content area.
- **Navigation versus tabs:** navigation for distinct pages, tabs for related content within a page.
- **Bar:** fixed positions for destinations; do not scroll or reorder them; only compact and medium breakpoints; not for desktop (use a rail or tabs); may be covered temporarily by dialogs, sheets, drawers and the keyboard but never permanently; the FAB goes above the bar, right-aligned, not covering it.
- **List items:** keep label text brief; limit supporting text to one to three lines; place supporting visuals and primary text in the same position in every item; leading icons relate to the label; trailing text carries supplemental detail such as a price, count or date; use gaps for contained lists and limit dividers to uncontained or complex lists; one selection interaction per item.
- **Responsive:** transform components when swapping (a rail becomes a drawer on a larger screen). On web with fewer than 320 CSS px, swap the drawer for a bar. On large and extra-large web layouts use a standard drawer or a rail that turns into a modal drawer.
- **Initial focus:** lands directly on the first navigation item (drawer) or on the first interactive element (rail: menu, FAB or first item; list: the selected item if there is one).
- **Selection must not rely on colour alone:** use two cues, such as a leading checkmark and a filled colour, an icon, or underlined text (Lists accessibility).

### Do and don't
- Do: a drawer for five or more destinations or more than one level; full-width dividers between groups; concise labels truncated if too long; recognisable icons; a filled icon for the selected item; one active indicator; the default colour scheme; the first item focused first.
- Don't: a drawer alongside a bar; dividers between single destinations; wrapped or shrunk labels; icons on some items only; the same icon style for selected and unselected items; an active indicator on more than one item; a horizontal rail; more than five bar items; fewer than three bar items; removing labels; more than two colours; hiding the bar permanently.

### Measurements
Drawer (specs tab, dp):

| Attribute | Value |
|---|---|
| Container width; height | 360dp; 100% |
| Container shape | 0, 16, 16, 0dp corner radii (standard only; the modal list has no shape line) |
| Icon size | 24dp |
| Active indicator | height 56dp; width 336dp; shape 28dp (fully rounded) |
| Left and right padding | 28dp |
| Active indicator padding | 12dp |
| Padding between elements | 0dp |
| Label alignment | start-aligned |

Rail (token file; the specs tab's measurement images did not come through as text): container width 80 px; icon 24 px; active indicator 56 px by 32 px, fully rounded; indicator with no label 56 px high; container colour `surface`, elevation level 0, shape `corner-none`; the item's target spans the full rail width.

Bar (token file): container height 80 px; indicator 64 px by 32 px, fully rounded; icon 24 px; container colour `surface-container`, elevation level 2 (the overview text says "no shadow"); shape `corner-none`. Navigation bar 100% of the window width; vertical items share the width equally, horizontal items have a fixed width with extra space at the ends.

Lists (specs tab and tokens): one-line item 56dp, two-line 72dp, three-line 88dp; leading space 16dp; trailing space 16dp (trailing right padding 24dp in the baseline table); leading icon 24dp; trailing icon 24dp; avatar 40dp; targets 48dp; divider inset left 16dp and right 24dp (token file: leading and trailing space 16 px); label alignment centre (top when 88dp or taller); slot targets at least 48 x 48dp; supporting text one to three lines; expressive list corner radius: unselected 4dp inner and 16dp outer, selected 16dp all round.

Other counts: rail 3 to 7 destinations; bar 3 to 5; drawer 5 or more; labels one word (rail), one or two words (bar); text scaled to 2x must stay fully visible.

### Accessibility
- Users should be able to move between destinations and select one with assistive technology, and get feedback suited to the input.
- The label for a navigation item is typically the destination name; the accessible label can incorporate the adjacent UI text; the screen reader reads the text then the role. When the visible text is ambiguous the accessible label must say more (visible "Recents", accessible "Recent images"; "Library" and "Music library"). On Android Views the more descriptive label cannot be set and the role is not announced (platform note).
- Initial focus: first navigation item; Tab lands there, Down arrow moves to the second item (drawer).
- Keyboard table, drawer: Tab lands on the first destination; Space or Enter selects the focused destination and focus moves to the newly opened section if there is one; arrows move between destinations. Rail: Tab or arrows move between interactive elements; Space or Enter selects. Bar: Tab moves between items; Space or Enter selects. List: Tab goes to the first or selected item; arrows move up and down (and left and right in multi-action lists); Space or Enter activate; at the ends focus wraps.
- Visual indicators: icons are the dominant cue of state; the selected destination uses a filled icon and the unselected ones outlined icons; the selected icon fills, darkens in light theme and lightens in dark; the bar uses a bold label for the selected item and a medium label for the others; an icon with no filled style uses a heavier weight.
- Text scaling: items grow vertically at larger text sizes keeping the default padding; scaled text may wrap; the full label must stay visible up to 2x; beyond that it can truncate.
- Targets: rail target spans the full width; list slot targets at least 48 x 48dp; do not let a modal scrim trap focus.
- Do not hide the bar on scroll when a screen reader is active.
- Lists on web: a selectable list container has role listbox with an accessible name describing the selection type, list items role option with `aria-selected`; list item names match the visible label; a non-selectable list reads the label text without a role.

### Tokens
Navigation drawer (navigation-drawer): container width 360 px, height 100%; standard container `surface`, elevation level 0; modal container `surface-container-low`, elevation level 1; container shape `corner-large-end` (0, 16, 16, 0); bottom container shape `corner-large-top`. Active indicator: `secondary-container`, 56 px by 336 px, shape `corner-full`. Active label, icon and state layer: `on-secondary-container`; active label weight prominent (700). Inactive label and icon: `on-surface-variant`; hover and focus: `on-surface`; pressed label and icon `on-surface`, pressed state layer `on-secondary-container`. Icon 24 px. Label type `label-large` (14 px / 20 px, weight 500, tracking 0.1 px). Headline `title-small` in `on-surface-variant`. Large badge label `label-large` in `on-surface-variant`. State-layer opacity hover 8%, focus 12%, pressed 12%.

Navigation rail (navigation-rail): container `surface`, width 80 px, elevation 0, `corner-none`. Indicator `secondary-container`, 56 px by 32 px, `corner-full`; no-label indicator 56 px high. Active icon `on-secondary-container`; active label `on-surface`, weight prominent; inactive label and icon `on-surface-variant`, hover, focus, pressed `on-surface`. Icon 24 px. Label `label-medium` (12 px / 16 px, weight 500, tracking 0.5 px). State layers `on-surface`, hover 8%, focus 12%, pressed 12%.

Navigation bar (navigation-bar): container `surface-container`, height 80 px, elevation level 2, `corner-none`. Indicator `secondary-container`, 64 px by 32 px, `corner-full`. Active icon `on-secondary-container`; active label `on-surface`, weight prominent; inactive `on-surface-variant`, hover, focus, pressed `on-surface`. Icon 24 px. Label `label-medium`. State layers `on-surface`, hover 8%, focus 12%, pressed 12% (the specs tab text says 8%, 10%, 10%).

List (list): item container `surface`, elevation 0, `corner-none`; one-line 56 px, two-line 72 px, three-line 88 px; label `body-large` (16 px / 24 px, weight 400, tracking 0.5 px) in `on-surface`; supporting text `body-medium` (14 px / 20 px) in `on-surface-variant`; overline and trailing supporting text `label-small` (11 px / 16 px, weight 500, tracking 0.5 px) in `on-surface-variant`; leading icon 24 px `on-surface-variant`; trailing icon 24 px; leading and trailing space 16 px; avatar 40 px `primary-container`, `corner-full`; image 56 px, video 100 px; divider leading and trailing space 16 px. State layers `on-surface`, hover 8%, focus 12%, pressed 12%, dragged 16%; dragged elevation level 4; disabled label 30%, icons 38%; selected trailing icon `primary`, unselected `on-surface`.

Shared sys values: state layers hover 8%, focus 12%, pressed 12%, dragged 16%; elevation level 0 to 4 = 0, 1, 3, 6, 8 dp; `corner-full` 9999 px, `corner-large` 16 px, `corner-extra-small` 4 px.

### Do, don't and caution in full

Every Do, Don't and Caution caption on the tabs this note reads in full, word for word.

#### navigation-drawer/guidelines (https://m3.material.io/components/navigation-drawer/guidelines)

- Caution: Avoid using two navigation components on the same screen
- Do: A navigation drawer opens from the left side of the screen for left-to-right languages
- Do: Use full-width dividers (1) to separate groups of destinations
- Don't: Don’t use dividers to separate individual destinations
- Do: Keep text labels concise, but truncate them if they extend beyond the container width
- Don't: Don’t wrap label text
- Don't: Don’t shrink text size in order to fit a text label on a single line
- Do: Use recognizable icons when conventions exist
- Don't: Don’t apply icons to some destinations and not others. Icons should be used for all destinations, or none.

#### navigation-drawer/accessibility (https://m3.material.io/components/navigation-drawer/accessibility)

- Do: Use a filled icon for the selected navigation destination to differentiate from the other destinations
- Don't: Avoid keeping the icon style for the selected navigation destination the same as unselected destination's icons. This removes an important visual indicator of which destination is active.

#### navigation-rail/guidelines (https://m3.material.io/components/navigation-rail/guidelines)

- Don't: Don’t use the navigation rail horizontally. Use a navigation bar instead.
- Do: A top-aligned FAB in the navigation rail
- Don't: Avoid placing the FAB below navigation items
- Caution: Use caution when placing logos in the rail where they might be confused with an action or destination
- Do: Use the active indicator only for the current open page
- Don't: Don’t use the active indicator for more than one navigation item at a time
- Do: Write clear and concise labels that describe the destination page
- Caution: Break up longer phrases into two text lines if necessary
- Don't: Don’t truncate or display an ellipsis in place of label text
- Don't: Don’t reduce the type size to fit more characters into a destination label

#### navigation-rail/accessibility (https://m3.material.io/components/navigation-rail/accessibility)

- Do: Use the default color scheme to ensure proper contrast and emphasis on the active destination
- Don't: Don’t use more than two colors for destinations or low-contrast colors in the navigation rail. This will make distinguishing active items difficult.
- Do: Use a filled icon variant on the selected navigation item to differentiate from inactive navigation items
- Don't: Avoid using the same unfilled icon style for both selected and unselected items because it lacks important visual feedback cue

#### navigation-bar/guidelines (https://m3.material.io/components/navigation-bar/guidelines)

- Don't: Avoid putting more than five navigation items in a navigation bar
- Don't: Don’t remove the labels from navigation items
- Don't: Don’t use a navigation bar for fewer than three destinations. Instead, use tabs.
- Don't: Navigation bar destinations have fixed positions. Don’t scroll them or modify their positions.
- Do: Use filled icons when the navigation item is active
- Caution: If a filled version of an icon is unavailable, the icon’s weight must increase
- Don't: Don’t use multiple or low-contrast colors in a navigation bar, as they make it harder for people to distinguish the active item and navigate to other destinations
- Do: Use the active indicator only for the active destination
- Don't: Don’t use the active indicator for more than one destination at a time
- Do: Use brief text labels to identify the purpose of a destination
- Don't: Don’t wrap or truncate text as it can make the label hard to understand
- Don't: Don’t shrink longer text to fit on a single line
- Do: The FAB should be right-aligned above the navigation bar
- Don't: Don’t cover the navigation bar with a FAB
- Don't: Don’t use navigation bars for desktop layouts. Instead, use a navigation rail or tabs.

#### navigation-bar/accessibility (https://m3.material.io/components/navigation-bar/accessibility)

- Do: Use a filled icon for the selected navigation destination to differentiate from the other destinations
- Don't: Don’t use outlined icons on selected nav items

#### lists/specs (https://m3.material.io/components/lists/specs)

- Caution: Reserve the use of slots for use cases that maintain the list’s accessibility and functionality
- Do: Use only one selection interaction per list item
- Don't: Don't use multiple selection interactions in one item

#### lists/guidelines (https://m3.material.io/components/lists/guidelines)

- Do: Place supporting visuals, like thumbnails, at the leading edge of a row to improve scannability
- Caution: Avoid placing visuals in the center of a row because it makes the list difficult to scan
- Do: Use **segmented gaps** and filled list items to define a list group
- Caution: Limit the use of **dividers** to uncontained lists
- Do: Adjust margins to create a more comfortable line length for reading
- Do: A multi-column layout can help break up content when needed
- Don't: Don’t scale components without adjusting other affected areas of the screen, such as text length. This can result in line lengths that make reading difficult.

## Where they agree
- A navigation item is a link to one destination, with a label (icon optional), and exactly one item shows as current.
- Group related destinations; label groups briefly; keep the hierarchy shallow (Apple two levels; Material a second level in the drawer with section labels).
- Use familiar icons; all items have icons or none (Material states it; Apple's Sidebars page asks for familiar symbols).
- Navigation items are not actions (Apple tab bars; Material: navigation for distinct pages, tabs for related content within one).
- Let people reach the nav at all times: do not hide it permanently or by default (Apple: avoid hiding the sidebar by default; Material: the rail must not be hidden, the bar never permanently covered).
- Counts and badges are for information that changes and matters; keep them rare (Apple: badge only for critical information).
- Labels stay short; Material and Apple both prefer single words in tab and rail items.

## Where they differ
- **Selected look:** Apple's pages give none (the macOS selection is a system highlight and the icons take the accent colour); Material uses a pill-shaped `secondary-container` indicator, filled icon and bold label. The system uses a cut-corner `--accent-subtle` fill, `--accent-strong` label at weight 600 and an `--accent` icon, no pill, no left border.
- **Icon colour:** Apple: accent colour by default with fixed colours used sparingly with a purpose; Material: `on-surface-variant` at rest, `on-secondary-container` when active. The system: `--text-muted` at rest, `--accent` when current.
- **Filled icon for selected:** Material (rail, bar, drawer) asks for a filled icon; Apple says to prefer filled symbols in tab bars. The system has one outline icon set with no filled variants; it marks the current item with fill, colour and weight instead.
- **Expand and collapse:** Apple uses disclosure triangles on the leading edge, pointing inward when hidden and down when shown; Material expands list items folder-like with a container-transform. Both are chevron-like; the system bans chevrons and keeps groups open today.
- **Depth:** Apple: no more than two levels. Material: two or more levels is a reason for a drawer but no depth limit is stated. The system follows Apple.
- **Labels too long:** Apple's outline views: middle ellipsis; Material drawer: truncate (do not wrap or shrink); rail and bar: do not truncate at all. The system keeps names short and truncates user-named items in the middle.
- **Customising:** Apple: let people customise the sidebar; Material: fixed positions (bar) and no customisation. The system keeps its pages fixed.
- **Size:** Apple sidebar sizes (small, medium, large) follow a user setting and give no px; Material drawer indicator rows are 56 dp, bar items 64 by 32 indicators. The system uses 28 px rows with an 8 px side padding (the 28 px minimum target), below the 32 px compact row; this is the system's only fixed nav row height.
- **Keys:** Material: Tab to the first item, arrows between items, Space or Enter select. Apple states none. The system's items are plain links: each is a Tab stop and Enter follows.
- **Shape:** Material drawer: 0, 16, 16, 0dp corners with a 28dp fully rounded indicator; the list's expressive form rounds each item (4 dp inner, 16 dp outer; 16 dp selected). The system uses cut corners at top left and bottom right.
- **Badges:** Apple: red oval with white text for critical information; Material: small dot badge or large number badge in the error colour. The system shows a muted count at the end of the row.
- **Labels in a narrow bar:** Material and Apple want visible labels; the system's icon-only rail is allowed in a narrow layout with an accessible name and a tooltip.

## Pages read
- Apple Sidebars: https://developer.apple.com/design/human-interface-guidelines/sidebars (read in full)
- Apple Outline views: https://developer.apple.com/design/human-interface-guidelines/outline-views (read in full)
- Apple Disclosure controls: https://developer.apple.com/design/human-interface-guidelines/disclosure-controls (read in full)
- Apple Tab bars: https://developer.apple.com/design/human-interface-guidelines/tab-bars (read in full; item-level parts used)
- Material Navigation drawer overview, specs, guidelines, accessibility: https://m3.material.io/components/navigation-drawer/{overview,specs,guidelines,accessibility} (each read in full; the specs tab's measurement images did not come through, the measurements table did)
- Material Navigation rail overview, specs, guidelines, accessibility: https://m3.material.io/components/navigation-rail/{overview,specs,guidelines,accessibility} (each read in full; the specs tab's token and measurement images did not come through as text, so rail sizes come from the token file)
- Material Navigation bar overview, specs, guidelines, accessibility: https://m3.material.io/components/navigation-bar/{overview,specs,guidelines,accessibility} (each read in full; sizes come from the token file)
- Material Lists overview, specs, guidelines, accessibility: https://m3.material.io/components/lists/{overview,specs,guidelines,accessibility} (each read in full; list-item parts used)
- Token files navigation-drawer, navigation-rail, navigation-bar, list, sys-state, sys-typescale, sys-shape, sys-elevation (read in full)
- The system today: `page("nav-item")` and `_nav` in `pages_components.py`, the `c-nav`, `c-navbar` and `c-rail` rules in `tokens-components.css`, the nav click handler in `components.extra.js`, the nav-bar page in `pages_patterns.py`, the icon ids in `sprite.html` (read)

## For this system

| ID | Practice | Verdict | How, or why left | Source | Guide page |
|---|---|---|---|---|---|
| nav-item-01 | A navigation item is one entry in the nav bar that goes to one page; it is a link (`<a href>`), not a button | adopt | Usage already says it | Apple sidebars (intro); Material navigation-drawer/guidelines#Usage; lists/guidelines#Single-action | nav-item |
| nav-item-02 | Put the nav items inside one `<nav>` landmark with an `aria-label` naming it | adopt | `<nav aria-label>` in the hero and `_nav` | Material navigation-drawer/accessibility#Labeling elements | accessibility |
| nav-item-03 | Exactly one item is current at a time | adopt | Best practice and the do and don't pair | Material navigation-rail/guidelines#Active indicator; navigation-bar/guidelines#Active indicator | nav-item |
| nav-item-04 | On a page below an item's page (one session under Sessions) the parent item stays current | adopt | Behaviour paragraph already says it | Material navigation-drawer/guidelines#Usage (one destination is always active) | nav-item |
| nav-item-05 | Mark the current item with `aria-current="page"`, drawn and read aloud | adopt | Accessibility section | Material lists/accessibility#Indicate selection with more than color | accessibility |
| nav-item-06 | Mark the current item with a cut-corner fill (`--accent-subtle`), `--accent-strong` label at weight 600 and an `--accent` icon; this is the accent's current-place use | adapt | Material draws a `secondary-container` pill with a filled icon and bold label; the system keeps the fill and weight and cuts the corner. The accent's current-place rule belongs to colour | Material navigation-drawer/specs; navigation-rail/guidelines#Active indicator | colour |
| nav-item-07 | Mark the current item with a coloured bar on its left edge | leave | Dawid's rule: no coloured left border as a highlight. The current look is the fill, never a border; `c-nav a[aria-current]` has none and must not get one | Common web sidebar pattern (not in the sources) | nav-item |
| nav-item-08 | Pill-shaped active indicator (56 x 32, 64 x 32 or 336 x 56 with `corner-full`) | leave | Dawid's rule: no pills or fully rounded shapes. Adapted as a cut-corner fill (`--cut-s` at top left and bottom right) filling the row | Material navigation-rail/specs; navigation-bar/specs; navigation-drawer/specs; tokens `active-indicator-shape: corner-full` | nav-item |
| nav-item-09 | Rounded item and list shapes (drawer 16 dp ending corners, expressive list 4 dp and 16 dp radii, avatar circles) | leave | Dawid's rule: cut corners. Items use the `--cut-s` cut at top left and bottom right; nothing is rounded | Material navigation-drawer/specs; lists/specs#Shape morphing | shape |
| nav-item-10 | The current indicator fills the whole row width; the whole row is the target | adapt | Material: in the rail the indicator can hug the label, the target always spans the full width; the system's `<a>` is the full row | Material navigation-rail/guidelines#Active indicator; navigation-rail/specs#States | nav-item |
| nav-item-11 | Use a filled icon when current | adapt | The icon set has no filled variants; the icon takes `--accent` and the label goes to weight 600 and gets the fill; a heavier-stroke icon is an icons-page decision | Material navigation-drawer/accessibility#Visual indicators; navigation-bar/guidelines#Icons | icons |
| nav-item-12 | Current is not shown by colour alone: the fill, the weight 600 and `aria-current` together | adopt | Existing current look | Material lists/accessibility#Indicate selection with more than color | accessibility |
| nav-item-13 | Item states: rest, hover, focus, pressed and current, each distinct; the pressed look is missing today (no `:active` rule on `.c-nav a`) | adapt | Hover fill `--sunken`; focus is the global 2 px `--accent` ring; add a pressed fill from the interaction page; Material uses 8% hover, 12% focus and 12% pressed state layers | Material navigation-drawer/specs#States; navigation-bar/specs#States | interaction |
| nav-item-14 | Hover shows a fill (`--sunken`), never moving or resizing the item | adopt | `.c-nav a:hover` | Material navigation-drawer/accessibility#Interaction & style | interaction |
| nav-item-15 | The state change eases in 100 ms (`--d-state`, `--ease-state`) with no ripple and no expanding indicator animation | adapt | Material: ripple through the indicator and an indicator that expands from the icon centre on one axis on selection; the system uses a fill change | Material navigation-rail/guidelines#Selection; navigation-bar/guidelines#Selection | motion |
| nav-item-16 | Item anatomy: icon (optional), label, count (optional), in that order; icon before the text | adopt | Anatomy section | Material navigation-drawer/guidelines#Label text and icons; lists/guidelines#Anatomy | nav-item |
| nav-item-17 | The label is the title of the page it goes to | adopt | Best practices | Material navigation-drawer/accessibility#Labeling elements (label is the destination name); Apple tab-bars#Best practices | nav-item |
| nav-item-18 | Keep labels short, ideally one to two words, in sentence case | adopt | Nav-bar page says two or three words; Material rail one word, bar one or two words; Apple single words in tab bars | Apple tab-bars#Best practices; Material navigation-bar/guidelines#Label text; navigation-rail/guidelines#Label text | writing |
| nav-item-19 | A label stays on one line: do not wrap it, shrink the type, or reduce it to fit | adopt | `.c-nav a` is one flex row at one type size | Material navigation-drawer/guidelines#Label text and icons; navigation-bar/guidelines#Label text | nav-item |
| nav-item-20 | Names the person made (projects, saved views) that are too long truncate in the middle with an ellipsis, keeping the start and end; page titles are never truncated | adapt | Apple's centred ellipsis for outline cells; Material says truncate at the container width. The full name shows in a tooltip | Apple outline-views#Best practices; Material navigation-drawer/guidelines#Label text and icons | nav-item |
| nav-item-21 | A row grows with larger text: use `min-height`, not a fixed `height`, so a label scaled to 200% stays fully visible and may wrap | adapt | `.c-nav a` has a fixed `height: var(--size-nav-item)` today; Material: items grow vertically, scaled text may wrap, full label visible up to 2x | Material navigation-rail/accessibility#Text scaling and truncation; navigation-bar/accessibility | accessibility |
| nav-item-22 | Give every item an icon, or none | adopt | Best practices; the Variants row "Label only" | Material navigation-drawer/guidelines#Label text and icons | nav-item |
| nav-item-23 | Icons come from the one angular set at 16 px with an 8 px gap to the label, `--text-muted` at rest | adapt | Material icons are 24 dp; the icons page owns sizes and the gap | Material navigation-drawer/specs; Apple sidebars#Best practices | icons |
| nav-item-24 | Sidebar icons are monochrome: `--text-muted`, and `--accent` only for the current item; no other colour on an icon, no status colour | adapt | Apple's icons take the accent by default and may carry a fixed colour with a purpose; the system gives the accent a single meaning (current place) | Apple sidebars#Best practices (icon colours) | colour |
| nav-item-25 | Use familiar symbols for items; the icon set has no bitmaps | adopt | Icons come from `sprite.html` | Apple sidebars#Best practices; Material navigation-drawer/guidelines#Label text and icons | icons |
| nav-item-26 | An icon-only item (in the rail) keeps an `aria-label` and a tooltip with the page title | adapt | Material rail and bar items always have a visible label, Apple's tab bar says to include labels; the system allows icon-only in a narrow rail | Material navigation-bar/guidelines#Usage (do not remove labels); navigation-rail/guidelines#Label text | nav-item |
| nav-item-27 | When the visible label is ambiguous, give the link a fuller accessible name ("Recents" with `aria-label="Recent images"`) | adopt | Add to Accessibility | Material navigation-drawer/accessibility#Labeling elements | accessibility |
| nav-item-28 | A count is optional: a number that changes and matters, in `--type-caption` `--text-muted` with tabular figures, at the end of the row | adopt | Anatomy and specs | Material navigation-drawer/specs (badge label text); lists/guidelines#Trailing text; Apple tab-bars#Best practices | nav-item |
| nav-item-29 | Show a count only where the number tells people something; one count among many items stands out, a count on every item stands out nowhere | adopt | Existing do and don't pair | Apple tab-bars#Best practices (badge for critical information only) | nav-item |
| nav-item-30 | A count is plain text, not a red oval or badge container; red is for status | adapt | Apple draws a red oval with white text; Material a large badge in the error colour; the colour page keeps status colours for status | Apple tab-bars#Best practices; Material navigation-rail/guidelines#Badges | colour |
| nav-item-31 | A dot badge with no number (Material's small badge) | leave | Dawid's rule: status always icon plus word plus colour. A bare coloured dot is colour alone; use a count, or a status label with icon and word | Material navigation-rail/guidelines#Badges; navigation-bar/guidelines#Badges | nav-item |
| nav-item-32 | Cap a count at four characters including a "+" (99+ and the like) and update or remove it once the page has been seen | adapt | Material states four characters for tab badges and a maximum character count for rail badges | Material tabs/guidelines#Badges; navigation-rail/guidelines#Badges | nav-item |
| nav-item-33 | The count sits at the right end of the row, not on the icon corner; in an icon-only rail the count is dropped or moves into the tooltip | adapt | Material puts badges at the upper right of the icon in the compact rail and bar and next to the label in the expanded rail and drawer | Material navigation-rail/guidelines#Badges; navigation-bar/guidelines#Badges | nav-item |
| nav-item-34 | A count changes in place without moving the label | adopt | Behaviour paragraph | Material navigation-bar/guidelines#Usage (destinations do not change) | nav-item |
| nav-item-35 | Group related items under a short label (caption, `--text-muted`, weight 500, sentence case, not tracked, not all caps); the group label is not a link and does nothing when clicked | adapt | Group label spec: `--type-caption`, padding 12 8 4 px. Material's section labels and drawer headline are the source | Material navigation-drawer/guidelines#Section label; Apple sidebars#Best practices | nav-item |
| nav-item-36 | Label each group with a succinct, descriptive title; omit unnecessary words | adopt | Add to Best practices | Apple sidebars#Best practices | writing |
| nav-item-37 | Separate groups with the group label's spacing; if a divider is needed use a full-width 1 px `--rule` line between groups, never between single items | adapt | Material: full-width dividers between groups; not between individual destinations | Material navigation-drawer/guidelines#Divider | nav-item |
| nav-item-38 | Show no more than two levels of hierarchy: groups, then items; if the data is deeper, use a list between the nav and the detail view | adopt | Today there is one level of items under group labels | Apple sidebars#Best practices | nav-bar |
| nav-item-39 | Order items with the most frequent at the top; live work first, history after, settings last; group related items | adopt | Nav-bar page already orders groups by use | Material navigation-drawer/overview; Apple outline-views (frequently used at the top) | nav-bar |
| nav-item-40 | Keep the order fixed: items never move because of use, selection or counts | adopt | Best practices | Material navigation-bar/guidelines#Usage (fixed positions) | nav-item |
| nav-item-41 | Let people customise the nav only where they made the items (saved views and projects: reorder, remove); the fixed pages stay in place | adapt | Apple says let people customise the sidebar when possible; the system's pages are fixed | Apple sidebars#Best practices | nav-bar |
| nav-item-42 | Nested items (a level under an item) use an indent of 16 px (`--s4`) per level, with the same row height and type | adapt | Neither source gives an indent value (Apple: two levels; Material: drawer second level); 16 px is the icon width plus half the gap; confirm on the nav-bar page when nesting is added | Apple sidebars#Best practices; Material navigation-drawer/guidelines#Usage | nav-bar |
| nav-item-43 | Disclosure triangles or chevrons to expand and collapse a group | leave | Dawid's rule: no chevrons for expand and collapse | Apple disclosure-controls#Disclosure triangles; outline-views | nav-item |
| nav-item-44 | If a group must open and close, use a plus (collapsed) and minus (expanded) mark at the start of its row, 16 px, in `--text-muted`; use `i-plus` and `i-minus` from `sprite.html` | adapt | `nav-bar` says groups do not open and close today, so this is the recommendation for when they must. `i-arrow` and `i-sort` are arrows, not marks for this | Apple disclosure-controls#Disclosure triangles; outline-views#Best practices | icons |
| nav-item-45 | A collapsible group header is a button with `aria-expanded` and `aria-controls`; the whole header row toggles it; the label is descriptive | adopt | Descriptive label as Apple's "Advanced Options" example; native `<button>` so Enter and Space toggle | Apple disclosure-controls#Disclosure triangles | accessibility |
| nav-item-46 | Expanding one group expands only that group; no expand-all shortcut in the nav bar | adapt | Apple: clicking expands only that folder, Option-click expands all subfolders; the system has at most two levels | Apple outline-views#Best practices | nav-bar |
| nav-item-47 | Keep each person's expanded and collapsed groups between visits | adopt | Store and restore the state; the nav-bar page keeps scroll position already | Apple outline-views#Best practices | nav-bar |
| nav-item-48 | Group hierarchy with disclosure only when the content is large; keep the most-used groups at the top and open | adopt | The nav-bar page's rule today is fewer pages instead | Apple sidebars#Best practices; disclosure-controls#Best practices | nav-bar |
| nav-item-49 | Use no more than one disclosure button in a view (a button that opens a section next to a control) | adopt | The nav bar's group toggles are group headers, not disclosure buttons | Apple disclosure-controls#Disclosure buttons | nav-bar |
| nav-item-50 | A hierarchy with several columns (name, date, size) is a data table, not a nav item | adapt | Outline views with sorting, resizing columns, alternating rows and editing belong to the data-table pattern | Apple outline-views#Best practices | data-table |
| nav-item-51 | Use a table, not an outline, for data that is not hierarchical | adopt | A flat list of pages is a plain list of nav items | Apple outline-views#Best practices | data-table |
| nav-item-52 | A long nav list gets a search or filter field at its top | adapt | Apple: a search field in a lengthy outline view | Apple outline-views#Best practices | nav-bar |
| nav-item-53 | A click on a link, or Enter on a focused item, goes to the page and makes that item current | adopt | Behaviour paragraph; `components.extra.js` moves `aria-current` on click in the demo | Material navigation-drawer/accessibility#Keyboard navigation | nav-item |
| nav-item-54 | Items are links: each is a Tab stop in page order and Enter follows it; Space is not used | adapt | Material says Tab lands on the first item, Space or Enter select, arrows move; for real links Enter is the key | Material navigation-drawer/accessibility#Keyboard navigation; lists/accessibility#Keyboard navigation | accessibility |
| nav-item-55 | Up and Down arrows also move focus between items of the nav bar | adapt | Material drawer and rail: arrows navigate between destinations; not implemented (`components.extra.js` handles clicks only); Tab alone reaches every item | Material navigation-drawer/accessibility#Keyboard navigation; navigation-rail/accessibility#Initial focus | accessibility |
| nav-item-56 | Initial focus lands on the first item, or on the current item if keyboard focus returns to the nav | adapt | Material list: focus goes to the selected item if there is one; drawer: the first item | Material lists/accessibility#Focus; navigation-drawer/accessibility#Initial focus | accessibility |
| nav-item-57 | Choosing the current item again goes to the top of that page; people who switch often keep each section's scroll, tab and search state | adapt | Material bar: preserve or reset state by product; re-selecting scrolls to the top | Material navigation-bar/guidelines#Behavior | nav-bar |
| nav-item-58 | The nav bar is permanently visible; let people collapse it to the rail with a button (and a command), never hidden by default | adapt | Apple: let people hide the sidebar, not by default; Material: permanently visible drawers cannot be closed, the collapsed rail should not be hidden | Apple sidebars#Best practices; Material navigation-drawer/guidelines#Visibility; navigation-rail/guidelines#Usage | app-shell |
| nav-item-59 | The collapse control has a label and its own icon; it is not a chevron | adapt | Use `i-sidebar` from `sprite.html` | Material navigation-rail/guidelines#Menu | icons |
| nav-item-60 | The nav bar scrolls on its own, independent of the content, which stays still | adopt | Nav-bar page already says so | Material navigation-drawer/guidelines#Scrolling; navigation-rail/guidelines#Scrolling | nav-bar |
| nav-item-61 | Do not put critical information or actions at the bottom of the nav bar | adopt | A short window can hide the bottom of a bar | Apple sidebars#macOS | nav-bar |
| nav-item-62 | Put the nav bar on the leading (left) edge, outside the content panes, with a 1 px divider on its content edge; it is an opaque surface and content does not extend under it | adapt | Apple's Liquid Glass sidebar floats over content; the system's nav bar is an opaque surface with a 1 px border (`.c-navbar`) | Material navigation-rail/guidelines#Container, #Placement; Apple sidebars#Best practices | app-shell |
| nav-item-63 | Use one navigation component on a screen: the nav bar, or the rail, not both side by side; fewer than three destinations use tabs, five or more a nav bar | adapt | Material: no two primary navigation components; bar 3 to 5, rail 3 to 7, drawer 5 or more | Material navigation-drawer/guidelines#Usage; navigation-bar/guidelines#Usage | nav-bar |
| nav-item-64 | A nav item is for a distinct page; views of one thing on a page are tabs | adopt | Usage links to tabs | Material navigation-bar/guidelines#Usage; Apple tab-bars#Best practices | tabs |
| nav-item-65 | Below a width the nav bar collapses to the rail automatically and returns on resize | adapt | Apple: automatically hide and reveal when the window resizes; Material: transform the drawer into a rail | Apple sidebars#macOS; Material navigation-drawer/guidelines#Responsive layout | app-shell |
| nav-item-66 | An action that belongs with the nav (such as a primary New button) sits above the items as a normal button, not a floating action button | adapt | Material anchors a FAB at the top of the rail at level 0 elevation, above the items, never below | Material navigation-rail/guidelines#Floating action button (FAB) | nav-bar |
| nav-item-67 | Do not use a logo as a button to open the nav, and do not make a logo look like a destination | adopt | The top bar owns the mark | Material navigation-rail/guidelines#Floating action button (FAB) (logo caution) | top-bar |
| nav-item-68 | Row height is 28 px (`--size-nav-item`), the minimum target; side padding 8 px; icon and gap 16 px and 8 px; 2 px between items; label 14 px weight 500, current 600 | adapt | Material drawer rows are 56 dp with 28 dp side padding and a 12 dp indicator padding, the one-line list item 56 dp; Apple's row height follows the macOS size setting | Material navigation-drawer/specs; lists/specs; Apple sidebars#macOS | nav-item |
| nav-item-69 | Group label spacing is 12 px above, 8 px sides, 4 px below; no space above the first group | adopt | Specs rows | Material navigation-drawer/guidelines#Section label | spacing |
| nav-item-70 | An item may have a trailing meta text (a count or date) but one selection mechanism only; no checkboxes or switches in a nav item | adopt | A nav item is a single-action list item that cannot have secondary nested actions or a persistent selected state other than current | Material lists/guidelines#List selection modes | nav-item |
| nav-item-71 | Do not use dividers between individual items; keep elements in the same position in every row so the column scans | adopt | Icon, label and count line up on every row | Material lists/guidelines#Usage; navigation-drawer/guidelines#Divider | nav-item |
| nav-item-72 | Modal drawer with a scrim, dismiss by swipe or scrim tap, swipe between destinations, predictive back, hide on scroll | leave | outside the desktop-only scope: touch and phone navigation | Material navigation-drawer/guidelines#Modal; navigation-bar/guidelines#Behavior; navigation-rail/guidelines#Back | nav-item |
| nav-item-73 | Phone bottom navigation bar with vertical or horizontal items, 80 px height and 3 to 5 destinations | leave | outside the desktop-only scope: a phone bottom bar | Material navigation-bar/guidelines; navigation-bar tokens | nav-item |
| nav-item-74 | iOS floating tab bar, minimised accessory, search tab; iPadOS tab bar converting to a sidebar; tvOS and visionOS tab bars | leave | outside the desktop-only scope: phone, tablet, TV and headset navigation | Apple tab-bars#Platform considerations; sidebars#iOS, iPadOS | nav-item |
| nav-item-75 | Items reveal swipe actions; items can be dragged; avatars and media in nav rows | leave | outside the desktop-only scope: Android swipe-to-reveal on list items; the system's nav rows carry an icon, a label and a count only | Material lists/guidelines#Swipe; lists/specs | nav-item |
