---
session_id:
  - 702eec7a-648c-49b5-bac2-3e5dde9cdd4a
component: tabs
title: Tabs
sources:
  apple:
    - title: Tab views
      url: https://developer.apple.com/design/human-interface-guidelines/tab-views
    - title: Segmented controls
      url: https://developer.apple.com/design/human-interface-guidelines/segmented-controls
    - title: Tab bars
      url: https://developer.apple.com/design/human-interface-guidelines/tab-bars
  material:
    - title: Tabs – overview
      url: https://m3.material.io/components/tabs/overview
    - title: Tabs – specs
      url: https://m3.material.io/components/tabs/specs
    - title: Tabs – guidelines
      url: https://m3.material.io/components/tabs/guidelines
    - title: Tabs – accessibility
      url: https://m3.material.io/components/tabs/accessibility
    - title: Segmented buttons – overview
      url: https://m3.material.io/components/segmented-buttons/overview
    - title: Segmented buttons – specs
      url: https://m3.material.io/components/segmented-buttons/specs
    - title: Segmented buttons – guidelines
      url: https://m3.material.io/components/segmented-buttons/guidelines
    - title: Segmented buttons – accessibility
      url: https://m3.material.io/components/segmented-buttons/accessibility
    - title: Primary navigation tab tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-primary-navigation-tab.scss
    - title: Secondary navigation tab tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-secondary-navigation-tab.scss
    - title: Outlined segmented button tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-outlined-segmented-button.scss
---

# Tabs: reference notes

In the system, tabs are one row of two to six short labels above a panel; choosing a label swaps the panel for another view of the same thing (the parts of one session). The component page is `page("tabs")` in `pages_components.py` with the `c-tabs` / `c-tab` / `c-tab-ind` classes. Apple's Tab views page is the direct match (a macOS tab view); Segmented controls is the neighbour that Apple says to use in a toolbar or inspector instead; Tab bars is iOS-style app navigation and is read for its label, count and order rules, which carry over. Material's Tabs (primary and secondary) map onto the row; Material's Segmented buttons map onto the segmented control, which the system does not have as a component page today, so its rules are recorded here and routed to this page.

Units: Material gives dp; on the web tokens these are px, so 48dp is 48 px.

## Apple

### Usage
- Tab view: "presents multiple mutually exclusive panes of content in the same area, which people can switch between using a tabbed control." Use it for closely related areas of content; people expect each tab to show content similar or related to the others.
- Not supported in iOS, iPadOS, tvOS or visionOS (iOS and iPadOS: use a segmented control for similar function). watchOS shows tab views as page controls.
- Segmented control: "a linear set of two or more segments, each of which functions as a button." It offers a single choice from a set, or in macOS single or multiple choices (Keynote: alignment is single-choice; font attributes bold, italic, underline are multiple-choice). It can also be a set of momentary action buttons with no selection state (Mail: Reply, Reply all, Forward).
- Use a segmented control for "closely related choices that affect an object, state, or view", for example in an inspector (attributes to apply to a selection) or in a toolbar (actions on the current view).
- Consider a segmented control when grouping functions matters or when selection state should be clear: segmented controls "preserve their grouping regardless of the view size or where they appear".
- Tab bar: lets people navigate between top-level sections of an app, preserving navigation state in each section. Use it to support navigation, not to provide actions; for controls that act on the current view use a toolbar.
- macOS rule that settles tab view versus segmented control: use a tab view in the main window area for view switching; use a segmented control to switch views in a toolbar or inspector pane. (Calendar: tab view with Day, Week, Month, Year in the main area; segmented control New / Replied in the sidebar.)

### Anatomy
- Tab view: the tabbed control sits on the top edge of the content area (centred in Apple's art). The control can be hidden, appropriate for an app that switches panes programmatically; with it hidden the content area can be borderless (solid or transparent), bezeled, or bordered with a line.
- Tab view layout: in general inset the tab view with a margin of window-body area on all sides; this looks clean and leaves room for controls not related to the tab view's content. Extending a tab view to the window edges is unusual.
- Segmented control: segments usually of equal width; segments can contain text or images; segments can have text labels beneath them or beneath the control as a whole.
- Tab bar (iOS): icon above or beside a label; badge optional.

### Variants and styles
- Tab view with control shown; tab view with control hidden (borderless, bezeled, bordered).
- Segmented control: single choice; multiple choice (macOS); momentary actions.
- Tab bar: iOS (floating bar at the bottom, Liquid Glass, can minimise), iPadOS (near the top, can convert to a sidebar), tvOS, visionOS (vertical, always).

### States
- Tab view and segmented controls: the pages state selection only (one pane or segment selected; multiple for multi-choice). Hover, focus and pressed looks are not described.
- Tab bar: do not disable or hide tab bar buttons even when content is unavailable; if a section is empty, explain why. tvOS: the selected tab is opaque and gets a drop shadow when focused.

### Behaviour
- Controls in a pane affect only content in the same pane; panes are mutually exclusive and self-contained.
- Segmented control: spring loading (macOS with a Magic Trackpad): people drag selected items over a segment and force click to activate it without dropping the items, and can keep dragging.
- Tab bar: switching sections preserves the current navigation state within each section.
- No keyboard behaviour (arrow keys, Home/End, activation) is stated on any of the three pages.

### Best practices
- **Use a tab view to present closely related areas of content.** The appearance gives a strong indication of enclosure.
- **Make sure the controls within a pane affect content only in the same pane.**
- **Provide a label for each tab that describes the contents of its pane.** A good label lets people predict the contents before clicking. Use nouns or short noun phrases; a verb or short verb phrase may make sense in some contexts. Use title-style capitalisation for tab labels.
- **Avoid using a pop-up button to switch between tabs.** A tabbed control needs one click, a pop-up button two; a tabbed control shows all choices at once. A pop-up button can be reasonable when there are too many panes to display as tabs.
- **Avoid more than six tabs in a tab view.** More than six is overwhelming and creates layout issues; for six or more consider another way, for example each tab as a view option in a pop-up button menu.
- **Segmented control: keep control types consistent within one control.** Do not assign actions to segments of a control that represents selection state; do not show selection state for segments of a control that performs actions.
- **Limit the number of segments.** About five to seven in a wide interface, about five on iPhone.
- **Keep segment size consistent.** Equal widths feel balanced; keep icon and title widths consistent too.
- **Prefer text or images, not a mix, in one segmented control.** Content of similar size in each segment.
- **Use nouns or noun phrases for segment labels,** title-style capitalisation; a control with text labels needs no introductory text.
- **macOS: consider introductory text to clarify the purpose of a segmented control;** when it uses symbols or icons, consider a label below each segment; provide a tooltip for each segment if the app has tooltips.
- **Tab bar: use the appropriate number of tabs;** fewer is easier; for a complex structure consider a sidebar.
- **Tab bar: avoid overflow tabs.** When space limits the visible tabs, iOS and iPadOS turn the trailing tab into a More tab, which makes hidden content harder to reach.
- **Tab bar: include labels.** Single words whenever possible. Consider SF Symbols for icons; prefer filled symbols.
- **Tab bar: use a badge only for critical information.** A badge is a red oval with white text and a number or exclamation point; reserve it so it keeps its meaning.
- **Tab bar: avoid a tab label colour similar to the content layer background.**
- **Tab bar: keep it visible while navigating between sections** (hidden bars make people forget where they are), except under a modal.
- **Tab bar (iPadOS): let people customise;** default list of five or fewer if they can.
- **Tab bar (tvOS): organise a live-viewing app's tabs in a consistent order:** live content, then cloud DVR or other recorded content, then other content.

### Do and don't
- Do: a tab view for related content in the main area; short noun labels; at most six tabs; a segmented control for toolbar or inspector choices.
- Don't: a pop-up button to switch between a few tabs; more than six tabs; mixed text and image segments; actions and selection in one segmented control; hidden or disabled tab bar buttons; a badge on non-critical information.

### Measurements
- Tab view: at most six tabs; a margin of window-body area on all sides (no value given).
- Segmented control: about five to seven segments wide (about five on iPhone); equal segment widths. No heights or padding are given.
- Tab bar: user-customised default list of five or fewer (iPadOS); tvOS tab bar height 68 points, top edge 46 points from the top of the screen (not changeable). No other sizes.

### Accessibility
- The Tab views and Segmented controls pages carry no accessibility section.
- Tab bar: labels help navigation; the empty-section explanation helps people who cannot see why a tab is inert; do not depend on colour similarity (label versus content colour).
- visionOS: a segmented control with icons shows a tooltip with the descriptive text you supply on look; a tab needs a symbol and a label.

### macOS
- Tab view is a macOS control (NSTabView): tabbed control on the top edge, optional hide, inset margin, six tab limit, pop-up as the many-pane alternative, title-style noun labels.
- Segmented controls in macOS: single or multiple selection, introductory text, per-segment tooltips, tab view for main-area view switching, spring loading.
- Tab bars: no additional considerations for macOS.

### Other platforms
- iOS: segmented control switches between closely related subviews (Calendar's New Event sheet: event or reminder); completely separate sections use a tab bar. Tab bar floats at the bottom on Liquid Glass; can minimise with an accessory (MiniPlayer); optional search tab at the trailing end.
- iPadOS: tab bar near the top, can convert to a sidebar; prefer a tab bar; let people customise.
- tvOS: highly customisable tab bar (tints, fonts, button icons); translucent, only the selected tab opaque with a drop shadow when focused; fixed 68 pt height; rightmost item truncated with a fade, scroll fades both sides; tab bar scrolls offscreen unless the screen has a split view; Menu returns focus to the tab bar. Segmented controls on tvOS: prefer a split view for filtering; keep other focusable elements away because segments select on focus.
- visionOS: tab bar always vertical, floating at the window's leading side, expands on look; symbol and label for each tab; a sidebar within a tab must not change the open tab. Segmented control shows a tooltip on look.
- watchOS: tab views appear as page controls; segmented controls and tab bars are not supported.

### Rules in full

Every rule the page states as a bold lead, word for word with its explanation, from the page body and its macOS section (other platforms are summarised above).

#### Tab views (https://developer.apple.com/design/human-interface-guidelines/tab-views)

*Best practices*

- **Use a tab view to present closely related areas of content.** The appearance of a tab view provides a strong visual indication of enclosure. People expect each tab to display content that is in some way similar or related to the content in the other tabs.
- **Make sure the controls within a pane affect content only in the same pane.** Panes are mutually exclusive, so ensure they’re fully self-contained.
- **Provide a label for each tab that describes the contents of its pane.** A good label helps people predict the contents of a pane before clicking or tapping its tab. In general, use nouns or short noun phrases for tab labels. A verb or short verb phrase may make sense in some contexts. Use title-style capitalization for tab labels.
- **Avoid using a pop-up button to switch between tabs.** A tabbed control is efficient because it requires a single click or tap to make a selection, whereas a pop-up button requires two. A tabbed control also presents all choices onscreen at the same time, whereas people must click a pop-up button to see its choices. Note that a pop-up button can be a reasonable alternative in cases where there are too many panes of content to reasonably display with tabs.
- **Avoid providing more than six tabs in a tab view.** Having more than six tabs can be overwhelming and create layout issues. If you need to present six or more tabs, consider another way to implement the interface. For example, you could instead present each tab as a view option in a pop-up button menu.

*Anatomy*

- **In general, inset a tab view by leaving a margin of window-body area on all sides of a tab view.** This layout looks clean and leaves room for additional controls that aren’t directly related to the contents of the tab view. You can extend a tab view to meet the window edges, but this layout is unusual.

#### Segmented controls (https://developer.apple.com/design/human-interface-guidelines/segmented-controls)

*Best practices*

- **Use a segmented control to provide closely related choices that affect an object, state, or view.** For example, a segmented control in an inspector could let people choose one or more attributes to apply to a selection, or a segmented control in a toolbar could offer a set of actions to perform on the current view.
- **Consider a segmented control when it’s important to group functions together, or to clearly show their selection state.** Unlike other button styles, segmented controls preserve their grouping regardless of the view size or where they appear. This grouping can also help people understand at a glance which controls are currently selected.
- **Keep control types consistent within a single segmented control.** Don’t assign actions to segments in a control that otherwise represents selection state, and don’t show a selection state for segments in a control that otherwise performs actions.
- **Limit the number of segments in a control.** Too many segments can be hard to parse and time-consuming to navigate. Aim for no more than about five to seven segments in a wide interface and no more than about five segments on iPhone.
- **In general, keep segment size consistent.** When all segments have equal width, a segmented control feels balanced. To the extent possible, it’s best to keep icon and title widths consistent too.

*Content*

- **Prefer using either text or images — not a mix of both — in a single segmented control.** Although individual segments can contain text labels or images, mixing the two in a single control can lead to a disconnected and confusing interface.
- **As much as possible, use content with a similar size in each segment.** Because all segments typically have equal width, it doesn’t look good if content fills some segments but not others.
- **Use nouns or noun phrases for segment labels.** Write text that describes each segment and uses title-style capitalization. A segmented control that displays text labels doesn’t need introductory text.

*Platform considerations > macOS*

- **Consider using introductory text to clarify the purpose of a segmented control.** When the control uses symbols or interface icons, you could also add a label below each segment to clarify its meaning. If your app includes tooltips, provide one for each segment in a segmented control.
- **Use a tab view in the main window area — instead of a segmented control — for view switching.** A tab view supports efficient view switching and is similar in appearance to a box combined with a segmented control. Consider using a segmented control to help people switch views in a toolbar or inspector pane.
- **Consider supporting spring loading.** On a Mac equipped with a Magic Trackpad, spring loading lets people activate a segment by dragging selected items over it and force clicking without dropping the selected items. People can also continue dragging the items after a segment activates.

#### Tab bars (https://developer.apple.com/design/human-interface-guidelines/tab-bars)

*Best practices*

- **Use a tab bar to support navigation, not to provide actions.** A tab bar lets people navigate among different sections of an app, like the Alarm, Stopwatch, and Timer tabs in the Clock app. If you need to provide controls that act on elements in the current view, use a toolbar instead.
- **Make sure the tab bar is visible when people navigate to different sections of your app.** If you hide the tab bar, people can forget which area of the app they’re in. The exception is when a modal view covers the tab bar, because a modal is temporary and self-contained.
- **Use the appropriate number of tabs required to help people navigate your app.** As a representation of your app’s hierarchy, it’s important to weigh the complexity of additional tabs against the need for people to frequently access each section; keep in mind that it’s generally easier to navigate among fewer tabs. Where available, consider a sidebar or a tab bar that adapts to a sidebar as an alternative for an app with a complex information structure.
- **Avoid overflow tabs.** Depending on device size and orientation, the number of visible tabs can be smaller than the total number of tabs. If horizontal space limits the number of visible tabs, the trailing tab becomes a More tab in iOS and iPadOS, revealing the remaining items in a separate list. The More tab makes it harder for people to reach and notice content on tabs that are hidden, so limit scenarios in your app where this can happen.
- **Don’t disable or hide tab bar buttons, even when their content is unavailable.** Having tab bar buttons available in some cases but not others makes your app’s interface appear unstable and unpredictable. If a section is empty, explain why its content is unavailable.
- **Include tab labels to help with navigation.** A tab label appears beneath or beside a tab bar icon, and can aid navigation by clearly describing the type of content or functionality the tab contains. Use single words whenever possible.
- **Consider using SF Symbols to provide familiar, scalable tab bar icons.** When you use SF Symbols, tab bar icons automatically adapt to different contexts. For example, the tab bar can be regular or compact, depending on the device and orientation. Tab bar icons appear above tab labels in compact views, whereas in regular views, the icons and labels appear side by side. Prefer filled symbols or icons for consistency with the platform.
- **Use a badge to indicate that critical information is available.** You can display a badge — a red oval containing white text and either a number or an exclamation point — on a tab to indicate that there’s new or updated information in the section that warrants a person’s attention. Reserve badges for critical information so you don’t dilute their impact and meaning. For guidance, see Notifications.
- **Avoid applying a similar color to tab labels and content layer backgrounds.** If your app already has bright, colorful content in the content layer, prefer a monochromatic appearance for tab bars, or choose an accent color with sufficient visual differentiation. For more guidance, see Liquid Glass color.

## Material

### Usage
- Tabs organise content across different screens and views; they group related content at the same level of hierarchy.
- Two variants. Primary tabs display an app's main content destinations, placed at the top of the content pane, often under a top app bar; use them when one set of tabs is needed. Secondary tabs are used within a content area to further separate related content and establish hierarchy; they are always placed below primary tabs and are needed when a screen requires more than one level of tabs. They use a simpler indicator; their function is identical.
- Tabs can scroll horizontally, so a UI can have as many tabs as needed. Place tabs next to each other as peers.
- Use tabs to group related content, not sequential content. Do: categorise related content into clearly defined sets. Don't: move through content that must be read in order (chapters 1 to 4); use hierarchy in the content (typography, open space) instead.
- Tabs can be joined with components like app bars, embedded in a UI region, or nested within cards and sheets. Tabs control the UI region displayed below them.
- Segmented buttons help people select options, switch views, or sort elements. Two variants: single-select (one segment) and multi-select (zero to all). Use for simple choices between two to five items; for more items or complex choices use chips.

### Anatomy
- Primary tabs (specs): 1 Container, 2 Badge (optional), 3 Icon (optional), 4 Label, 5 Divider, 6 Active indicator. Secondary tabs: the same without the icon (5 elements). The guidelines page lists Container, Icon (optional), Badge (optional), Label, Divider, Active indicator.
- Segmented button: Segment, Container, Icon (optional), Label text (optional), Selected icon (a check mark that replaces the leading icon when selected).

### Variants and styles
- Primary and secondary tabs; fixed tabs (all tabs shown at once, equal sections, best for quick switching such as transport modes on a map) and scrollable tabs (when the set cannot fit; longer labels, more tabs; best for touch browsing).
- Segmented button: single-select and multi-select.
- M3 Expressive: no change noted for tabs. Segmented buttons: "Web: Unavailable" in the resources table.
- Differences from M2 (tabs): new colour mappings; icons and labels now vertically centred in the container. Segmented buttons: optional check icon for selected state; 40dp container; previously "toggle buttons"; fully rounded corners; sentence-case labels instead of all caps.

### States
- Tabs: enabled (active destination), hover, focused, pressed for active tabs; the same four for inactive tabs (8 in all). By default tabs inherit enabled states with one active state; inactive and active tabs inherit hover, focus and pressed.
- Segmented button, unselected: enabled, disabled, hovered, focused, pressed. Selected: selected, hovered, focused, pressed.
- Hover feedback: hover state layer; click feedback: a ripple and the indicator shifting into position (both active and inactive tabs). Keyboard: a focus indicator appears when tabbed.

### Behaviour
- Fixed tabs: navigate by tapping a tab or swiping left or right in the content area (touch). Caution: do not put other swipeable content (maps, list items) in a tabbed content area; use different gesture directions.
- Scrollable tabs: swipe the set; arrow or Tab keys also navigate; Space or Enter selects. Not recommended: looping a tab set so it scrolls infinitely, which can trap people navigating linearly with a screen reader. Horizontal scrolling meets accessibility requirements because tabs must grow with label text without breaking the layout.
- Scrolling content: tabs can stay fixed at the top or scroll off and return when the user scrolls up. Do: scroll off and reappear on scroll up. Don't: scroll tabs behind an app bar; tabs attached to a component move as a single unit.
- Keyboard: arrow keys land on the next available destination; Space or Enter activates the focused destination; arrows move through menu items (menu tab). Do: use Arrow/Tab to navigate through items. Don't: use Space or Enter for navigating tabs; they are only for completing actions.
- Initial focus: on arrow or Tab into a tab menu, the active indicator appears on the first interactive element; Tab then reaches the next elements.
- Segmented buttons: when both icon and label are used, the icon is replaced by a check mark when selected.

### Best practices
- **Tab labels are short.** Labels can include icons and text; text labels should be short and succinct, with a clear relationship to the title above. Labels appear in a single row; a second line with truncated text is allowed; scrollable tabs can allow room for longer titles.
- **Don't truncate labels unless required;** truncated text ("Australian" for two tabs) impedes comprehension.
- **Icons are optional and must be simple and recognisable.** Icons alone are less effective than text for complex content; use globally recognised icons when alone. Don't put icons and text on only some tabs.
- **Badges (optional) on primary or secondary tabs** show notifications or updates for that tab. Limit badge content to four characters including a "+". Once the user has viewed the content the badge value updates or the badge disappears. Small and large badges both work.
- **Active indicator:** to differentiate the active tab from inactive ones apply an underline and a colour change to the active tab's text and icon.
- **Container:** extends the full width of the window and is divided into equal sections, one per tab (fixed); defined by a divider on the bottom edge; content may scroll under the container.
- **Responsive (fixed tabs):** the maximum width of each tab is set by the widest tab; the group uses a fluid margin and aligns to the centre or leading edge of the body region. Avoid more than four tabs at once; at five or more the container becomes cramped.
- **Scrollable tabs:** the first visible tab is offset 52dp from the left side of the device (web and mobile) so more content is evidently available; each tab's width follows its label; avoid inconsistent padding between tabs; padding stays the same with long labels.
- **Placement:** tabs are displayed in a single row, each connected to the content it represents; as a set they are unified by a shared topic. Secondary tabs always go below primary tabs. Tabs can sit alongside a navigation rail as an extra layer of visible navigation.
- **Don't use a navigation bar for fewer than three destinations; use tabs.** Use navigation for distinct pages and tabs for related content within a page. (From Navigation bar guidelines.)
- **Segmented buttons: 2 to 5 segments;** each clearly divided with label text, an icon, or both; more than five: use chips.
- **Segmented button labels:** short and succinct; if too long, consider an icon alone; consistent length; do not allow segments to wrap onto a new line; consistent label types (all text or all icons); icons only if they clearly communicate meaning; do not mix icon-only labels with text labels.
- **Segmented button placement:** adequate margins from the viewport edge; on larger screens set a maximum padding for segments so the set does not fill the screen; do not let a segmented button span the full width of a large screen or pane (too much padding either side of the label).
- **Single-select** to choose one option, switch views or sort from up to five options (beverage size). **Multi-select** to select or sort from two to five options, selection not required (price-range filter).

### Do and don't
- Do: group related content into clear sets; offset the first scrollable tab 52dp; use globally recognised icons when alone; fixed tabs scroll off and return on scroll up; keep tabs at four or fewer; segmented buttons for two to five choices; short consistent labels; one label type.
- Don't: tabs for sequential content; icons on some tabs only; truncate labels; swipeable content inside tabbed content; scroll tabs behind an app bar; more than five segments; wrap segment text; mix icon-only and text segments; full-width segmented buttons on large screens; use Space or Enter to navigate tabs.

### Measurements
Tabs (specs tab, in dp):

| Attribute | Value |
|---|---|
| Container height (label text only) | 48dp |
| Container height (icon and label text) | 64dp |
| Icon size | 24dp |
| Divider height | 1dp (included in the container height, placed inside the container) |
| Primary active indicator height | 3dp |
| Secondary active indicator height | 2dp |
| Active indicator shape | 3, 3, 0, 0 (rounded top corners) |
| Active indicator minimum length | 24dp; primary indicators inset 2dp each side, fully rounded corner radius |
| Padding between inline icon and text | 8dp |
| Padding between inline text and badge | 4dp |
| Overlap of badge on stacked icon | 6dp |
| First scrollable tab offset from the leading edge | 52dp (guidelines) |
| Tabs per fixed row | 4 at most |
| Badge content | 4 characters at most, including "+" |

Tabs are divided into equal sections; labels and icons are vertically centred. Segmented buttons: container width dynamic from labels; segment width = container width / segments; height 40dp; outline 1dp; label centre-aligned; left and right padding min 12dp; padding between elements 8dp; target size 48dp; density applies to height only and each step down removes 4dp. 2 to 5 segments.

### Accessibility
- Use cases: act on or invoke navigation with assistive tech; select a destination from an off-screen tab with assistive tech; keep access to primary actions when content is scrolled.
- Touch: the indicator becomes active and shifts into position once touch is engaged. Cursor: hover state, then ripple and indicator shift on click. Keyboard: a focus indicator appears; Space or Enter on the selected tab in active state takes the user to a new destination; within a tab menu arrow or Tab moves, Space or Enter selects, Tab exits.
- Do not apply density to tabs by default: it lowers targets below the 48x48 CSS px best practice. Offer a way to choose a denser layout, and keep the targets of that control at least 48x48 CSS px.
- Labelling: when visible text is ambiguous or absent, the accessibility label must be more descriptive (a "video camera" tab labelled "Video format media content"). The role is shown as "tab".
- Segmented buttons: Tab navigates to the control, arrow keys move between segments; for single-select Space or Enter selects or unselects the focused segment; for multi-select Space or Enter selects an unselected segment, selects all, or unselects a selected segment. Focus starts in the first segment (left in LTR, right in RTL) whatever the selection. Outline contrast at least 3:1 with the background; use both a check mark and a colour change so colour is not the only cue. Accessibility label is the visible label text (Relevance, Distance); icon-only segments are labelled by the action (Inexpensive for one currency symbol). Single-select behaves like radio buttons (role Radiogroup); multi-select like checkboxes (role Checkbox).

### Tokens
Primary navigation tab (primary-navigation-tab):

| Part | Value |
|---|---|
| Container | colour `surface`; elevation level 0; shape `corner-none`; height 48 px (64 px with icon and label) |
| Active indicator | colour `primary`; height 3 px; shape 3px 3px 0 0 |
| Label (active, all states) | `primary` |
| Label (inactive: rest) | `on-surface-variant`; hover, focus, pressed `on-surface` |
| Icon | 24 px; active `primary`; inactive rest `on-surface-variant`; hover, focus, pressed `on-surface` |
| State layers | active: `primary`; inactive hover and focus `on-surface`, inactive pressed `primary`; opacity hover 8%, focus 12%, pressed 12% |
| Label type | `title-small`: 14 px / 20 px line height, weight 500, tracking 0.1 px |

Secondary navigation tab (secondary-navigation-tab):

| Part | Value |
|---|---|
| Container | `surface`; elevation level 0; shadow colour `shadow`; shape `corner-none`; height 48 px |
| Active indicator | `primary`; height 2 px |
| Label | active, hover, focus, pressed `on-surface`; inactive `on-surface-variant` |
| Icon | 24 px; active, hover, focus, pressed `on-surface`; inactive `on-surface-variant` |
| State layers | `on-surface`; hover 8%, focus 12%, pressed 12% |
| Label type | `title-small` as above |

Outlined segmented button (outlined-segmented-button):

| Part | Value |
|---|---|
| Container height; shape | 40 px; `corner-full` (9999 px) |
| Outline | 1 px `outline`; disabled outline `on-surface` at 12% |
| Selected | container `secondary-container`; label, icon, state layer `on-secondary-container` |
| Unselected | no container fill; label, icon, state layer `on-surface` |
| Icon size | 18 px (token file; the specs tab gives no icon size) |
| State layers | hover 8%, focus 12%, pressed 12% (the token file points pressed at the focus opacity, which is 12%) |
| Disabled | label and icon `on-surface` at 38% |
| Label type | `label-large`: 14 px / 20 px, weight 500, tracking 0.1 px |
| Specs-tab roles | on surface, outline, secondary container, on secondary container |

Motion tokens that the indicator shift would use (sys-motion): standard easing, duration short 1 to 4 = 50, 100, 150, 200 ms; medium 1 to 4 = 250, 300, 350, 400 ms. The Tabs pages do not name a duration for the indicator.

### Do, don't and caution in full

Every Do, Don't and Caution caption on the tabs this note reads in full, word for word.

#### tabs/guidelines (https://m3.material.io/components/tabs/guidelines)

- Do: Utilize tabs to categorize related groups of content into clearly defined sets
- Do: Use icons that are globally recognized when using icons alone
- Don't: Don’t use tabs with both icons and text labels on only some tabs, but not others
- Do: Offset the first scrollable tab 52dp from the leading edge so it's clear that more content is available
- Don't: Don’t truncate labels unless required, as truncated text can impede comprehension
- Do: Use different gesture directions when using tabs
- Don't: Avoid placing swipeable items in the content area of a UI that has tabs, as the user may mistakenly swipe the wrong component
- Do: Tabs can scroll offscreen on scroll, and reappear when the page is scrolled up
- Don't: Don’t scroll tabs behind an app bar. When tabs are attached to a component, they should appear and move as a single unit.

#### tabs/accessibility (https://m3.material.io/components/tabs/accessibility)

- Do: Use Arrow/Tab to navigate through items
- Don't: Don't use Space/Enter for navigating tabs. Space/Enter is only used for completing actions.

#### segmented-buttons/guidelines (https://m3.material.io/components/segmented-buttons/guidelines)

- Do: Segmented buttons are best used for selecting between 2 and 5 choices
- Don't: Don’t use more than five segments in a single segmented button. Choices should be scoped. If you have more than five choices, consider using another component, such as chips.
- Do: Keep labels short and consistent in length
- Don't: Don’t allow segments to wrap onto a new line
- Do: Use consistent label types
- Caution: Icons can be used in place of labels, but they must clearly communicate their meaning
- Don't: Avoid mixing icon-only labels with text labels. Choose one label type and use that type for all segments.
- Do: Allow adequate space for margins. The button container shouldn’t reach the edge of the viewport.
- Do: Set a maximum padding within the segments to ensure usability on larger screens
- Don't: Don’t allow segmented buttons to span the full width of larger screens or panes. This can leave too much padding on either side of the segment label, making the button less usable.

#### segmented-buttons/accessibility (https://m3.material.io/components/segmented-buttons/accessibility)

- Do: Use an outline with a surface contrast of at least 3:1
- Don't: The segmented button shouldn't have a contrast outline less than 3:1

## Where they agree
- Tabs show views of closely related content in one place; label them with short nouns; keep the labels short and on one row.
- A tab whose content is not related, or whose content is a sequence, is the wrong control.
- Few tabs: Apple six at most (tab view), Material four or fewer in fixed tabs; both warn about a crowded row.
- Segmented controls: single or multiple choice, equal segments, one label type, five or so segments.
- Selection must be clear: one tab or segment is selected at a time (tabs), and the selected one looks different.
- Labels explain the tab's content; icons alone are risky and need a text equivalent.

## Where they differ
- **Count:** Apple tab view six; Material fixed tabs four (five and more is cramped), but scrollable tabs allow any number. This system follows Apple: two to six, no scrolling (the existing page says merge panels).
- **Many views:** Apple: pop-up button as the fallback above six. Material: scroll the row. The system follows neither: it merges panels (existing page rule), because a hidden tab or a pop-up hides choices.
- **Label capitalisation:** Apple title-style for tab labels; Material sentence case for segmented buttons. The system uses sentence case everywhere (writing page).
- **Indicator:** Apple's tab view has an enclosing box, no indicator line; Material marks the active tab with an underline plus a colour change, rounded at the top corners (3, 3, 0, 0). The system follows Material's underline but with a flat 2 px line and no rounded ends; no enclosure box.
- **Variants:** Material has primary and secondary tabs by hierarchy; Apple has one tab view. The system has one row (its `c-tab` is closest to Material's secondary tab: 2 px line, on-surface label). Primary-tab duties belong to the nav bar.
- **Keys:** Material: arrows move focus and Space or Enter activates; Apple states no keys. The system today activates on arrow (selection follows focus) and wraps at the ends.
- **Segmented shape:** Apple segmented controls are rounded rectangles; Material's are fully rounded. Both conflict with the system's cut corners (Dawid's rule).
- **Tab versus segmented placement:** Apple: tab view in the main window area, segmented control in a toolbar or inspector. Material treats both as interchangeable "switch views". The system follows Apple.
- **Badges:** Apple red oval for critical information only; Material small or large badge on a tab, four characters at most. The system shows a plain muted count and keeps red for status only.
- **Height:** Material 48 px (64 px icon plus label); the system uses 40 px (`--size-control-lg`), comfortable row height, with the 28 px minimum target.
- **Density:** Material forbids default density on tabs (target 48 px); the system's own scale is 40 px comfortable, 32 px compact.
- **Segmented target:** Material 40 px high with 48 px target; the system uses its control heights (28, 32, 40) with the 28 px minimum.

## Pages read
- Apple Tab views: https://developer.apple.com/design/human-interface-guidelines/tab-views (read in full)
- Apple Segmented controls: https://developer.apple.com/design/human-interface-guidelines/segmented-controls (read in full)
- Apple Tab bars: https://developer.apple.com/design/human-interface-guidelines/tab-bars (read in full)
- Material Tabs overview: https://m3.material.io/components/tabs/overview (read in full)
- Material Tabs specs: https://m3.material.io/components/tabs/specs (read in full; the token tables did not come through as text, so values come from the token files and the measurements table)
- Material Tabs guidelines: https://m3.material.io/components/tabs/guidelines (read in full)
- Material Tabs accessibility: https://m3.material.io/components/tabs/accessibility (read in full)
- Material Segmented buttons overview: https://m3.material.io/components/segmented-buttons/overview (read in full)
- Material Segmented buttons specs: https://m3.material.io/components/segmented-buttons/specs (read in full)
- Material Segmented buttons guidelines: https://m3.material.io/components/segmented-buttons/guidelines (read in full)
- Material Segmented buttons accessibility: https://m3.material.io/components/segmented-buttons/accessibility (read in full)
- Token files primary-navigation-tab, secondary-navigation-tab, outlined-segmented-button, sys-state, sys-typescale, sys-shape, sys-motion (read in full)
- The system today: `page("tabs")` in `pages_components.py`, `c-tabs` rules in `tokens-components.css`, the tab code in `router.js`, `.x-tabpanel` rules in `components.extra.css` (read)

## For this system

| ID | Practice | Verdict | How, or why left | Source | Guide page |
|---|---|---|---|---|---|
| tabs-01 | Use tabs to show closely related views of one thing in one area (the parts of one session); different things go on different pages | adopt | Usage and Best practices already say it | Apple tab-views#Best practices; Material tabs/guidelines#Usage | tabs |
| tabs-02 | A tab only switches the panel below it; it never starts an action (actions are buttons) | adopt | Add to Usage: tabs are not actions | Apple tab-bars#Best practices | tabs |
| tabs-03 | Do not use tabs for steps or content that must be read or done in order; use buttons that move forward | adopt | The existing Do and don't pair (steps 1, 2, 3) | Material tabs/guidelines#Related content | tabs |
| tabs-04 | Do not use tabs for the app's main pages; those are nav items in the nav bar | adapt | Usage already points at nav-item; Material's primary tabs (main destinations) become nav bar items, Apple's tab bar becomes the nav bar | Apple tab-bars; Material tabs/overview (primary tabs) | nav-bar |
| tabs-05 | Controls inside a panel affect only that panel's content; each panel is self-contained | adopt | Add to Best practices | Apple tab-views#Best practices | tabs |
| tabs-06 | Label each tab with a noun or short noun phrase naming its panel (Overview, Agents, Checks, Log); no verbs | adopt | Existing practice and the do and don't pair | Apple tab-views#Best practices; Material tabs/guidelines#Label | tabs |
| tabs-07 | Keep each label to one or two words on one line; never wrap, shrink or truncate a label | adopt | The page says one or two words; add that the row never wraps or truncates | Material tabs/guidelines#Label; Apple tab-bars#Best practices | tabs |
| tabs-08 | Labels in sentence case | adapt | Apple asks for title-style capitalisation; the system's writing rule is sentence case | Apple tab-views#Best practices | writing |
| tabs-09 | Show two to six tabs; more than six is too many | adopt | Usage says two to six; Material's four for fixed tabs is stricter and is not followed | Apple tab-views#Best practices; Material tabs/guidelines#Responsive layout | tabs |
| tabs-10 | If there are more than six views, merge panels; do not scroll the row, hide tabs behind an overflow tab, or switch views from a pop-up | adapt | Apple's fallback is a pop-up button and Material's is a scrolling row; the system merges panels (existing rule) | Apple tab-views#Best practices; Apple tab-bars#Best practices (avoid overflow tabs); Material tabs/guidelines#Scrollable tabs | tabs |
| tabs-11 | Do not use a pop-up or select to switch between a few tabs: a tab is one click and shows every choice | adopt | Best practices | Apple tab-views#Best practices | tabs |
| tabs-12 | One row of tabs only; do not stack a second row of tabs under the first | adapt | Material's secondary tabs below primary tabs are not offered: one level, with the row's tabs being the views | Material tabs/guidelines#Choosing the tab variant | tabs |
| tabs-13 | The system's tab is Material's secondary-tab style: label in `--text`, 2 px line, no fill | adapt | Specs and the Anatomy list already describe it | Material tabs/specs; secondary-navigation-tab tokens | tabs |
| tabs-14 | Always show the tab row; the system has no hidden-control tab view (a panel switched only by program is not tabs) | adapt | Apple allows hiding the control for programmatic switching; the system always draws the row | Apple tab-views#Anatomy | tabs |
| tabs-15 | Put the tab row on the top edge of its panel, directly above it; nothing sits between the row and the panel | adopt | Existing practice; row to panel gap is `--s3` (12 px) | Apple tab-views#Anatomy; Material tabs/guidelines#Placement | tabs |
| tabs-16 | Align the row to the leading edge of the panel's region; tabs take the width of their label plus the gap, not equal fifths of the window | adapt | Apple centres the control and Material divides fixed tabs equally; the system left-aligns at content width with a 24 px (`--s5`) gap | Apple tab-views#Anatomy; Material tabs/guidelines#Container | tabs |
| tabs-17 | Inset the tab view with a margin of page area on all sides; it does not run to the window edge | adopt | The page's panel sits inside the content region with the spacing scale | Apple tab-views#Anatomy | layout |
| tabs-18 | Draw a 1 px `--rule` divider along the whole bottom edge of the row; the panel is not boxed | adapt | Apple's tab view encloses the panel in a box; the system uses Material's divider under the container | Material tabs/guidelines#Container; Material tabs/specs (divider 1dp) | tabs |
| tabs-19 | The divider is part of the row's height; the indicator overlaps it (sits on the divider's line) | adopt | `.c-tab-ind` sits at `bottom: -1px` | Material tabs/specs#Measurements | tabs |
| tabs-20 | Mark the chosen tab with a line under it plus a change of text colour and weight; colour is not the only cue | adopt | Chosen is `--text` at weight 600 with a 2 px `--accent` line | Material tabs/guidelines#Active indicator | tabs |
| tabs-21 | The indicator is a 2 px line (`--size-indicator`) in `--accent`, spanning the chosen tab's full width | adapt | Material primary is 3 dp and secondary 2 dp; the system takes 2 px and no inset | Material tabs/specs; secondary-navigation-tab tokens | tabs |
| tabs-22 | The indicator marks the current place; its accent colour use is owned by the colour page | adopt | Existing link to colour; the line is at the bottom of the tab (an underline), not a coloured left border | Material tabs/specs (active indicator colour `primary`) | colour |
| tabs-23 | The indicator has square ends | leave | Dawid's rule: no pills or fully rounded shapes. Material's indicator is rounded at the top corners (3, 3, 0, 0) with a fully rounded corner radius and 2dp insets | Material tabs/specs#Measurements; primary-navigation-tab tokens | tabs |
| tabs-24 | Segmented control with fully rounded outer shape (corner-full) | leave | Dawid's rule: no pills or fully rounded shapes. Use cut corners at top left and bottom right on the control's outer shape | Material segmented-buttons/overview; outlined-segmented-button tokens (corner-full) | tabs |
| tabs-25 | The chosen tab's bold weight (600) must not shift its neighbours | adapt | Chosen is 600 against 500 at rest, which makes the label wider; reserve the 600 width so nothing moves on a state change (the interaction page's rule). Check in router/CSS | Material navigation-bar/accessibility#Visual indicators (bold label when selected) | interaction |
| tabs-26 | Rest label `--text-muted`, hover `--text`, chosen `--text` | adopt | Existing specs; Material inactive is `on-surface-variant`, hover `on-surface` | Material secondary-navigation-tab tokens | tabs |
| tabs-27 | Give every tab rest, hover, focus, chosen and pressed looks; the pressed look is missing today (no `:active` rule on `.c-tab`) | adapt | Add a pressed style from the interaction page; state layers in place of Material's ripple | Material tabs/specs#States; Material tabs/accessibility | interaction |
| tabs-28 | Do not use a ripple, state-layer opacities (8, 12, 12%) or elevation on tabs | adapt | The system's states change colour and fill (`--sunken`) as its other controls do; Material's hover 8%, focus 12%, pressed 12% layers are the reference | Material secondary-navigation-tab tokens | interaction |
| tabs-29 | Show a visible focus ring on the focused tab (2 px `--accent`, 2 px offset, from the global rule) | adopt | `:focus-visible` already global | Material tabs/accessibility (focus indicator) | accessibility |
| tabs-30 | Never disable or hide a tab; when its panel is empty, say why in the panel | adopt | Add to Best practices | Apple tab-bars#Best practices | tabs |
| tabs-31 | Tabs may carry a count: the number of items in the panel, in `--type-caption` `--text-muted` with tabular figures, 8 px (`--s2`) after the label | adapt | Material puts a badge after the text with 4 dp and caps it at four characters; the system uses 8 px and a plain count, not a coloured badge | Material tabs/guidelines#Badges; Material tabs/specs | tabs |
| tabs-32 | Limit a count to four characters including a "+" (for example 99+); update it or remove it once the panel has been seen | adopt | Add to the count's anatomy line | Material tabs/guidelines#Badges | tabs |
| tabs-33 | A count is not a red badge; red and other status colours mean status only | adapt | Apple's tab badge is a red oval for critical information; the system keeps a muted count and uses a status label inside the panel for anything critical | Apple tab-bars#Best practices | colour |
| tabs-34 | Count only where the number tells people something; reserve any strong marker for critical information | adopt | Keep the with-counts variant to panels that list items | Apple tab-bars#Best practices | tabs |
| tabs-35 | Tab icons are optional; if used, put one 16 px icon before the label on every tab, or on none | adapt | Material icons are 24 dp with 8dp to the text; the system icon size is 16 px with the 8 px gap, and no tab has an icon today | Material tabs/guidelines#Icon; Material tabs/specs | icons |
| tabs-36 | Never use icon-only tabs; a tab always has a text label | adapt | Material allows recognisable icons alone and Apple's tab bar uses icon plus label; the system's icon rule: an icon that acts has a label | Material tabs/guidelines#Icon | icons |
| tabs-37 | Use a 40 px tall row (`--size-control-lg`); the row is the target height, nothing under 28 px | adapt | Material 48dp (label only) or 64dp (icon and label) | Material tabs/specs#Measurements | tabs |
| tabs-38 | The whole tab (label and count, full row height) is the click target | adopt | `.c-tab` is a button with no side padding, so the 24 px gap between labels is not clickable; check the gap is not felt as a dead zone, or move it into the tab's padding | Material tabs/accessibility (target 48 x 48 CSS px) | interaction |
| tabs-39 | Do not apply density to tabs by default; offer density only through a setting | adopt | Row density 40 / 32 px comes from the layout page; tabs stay at 40 px unless the person picks compact | Material tabs/accessibility#Avoid applying density by default | layout |
| tabs-40 | Click a tab to choose it and show its panel; the panel changes at once, no cross-fade | adopt | Existing behaviour table | Apple tab-views#Anatomy; Material tabs/guidelines#Fixed tabs | tabs |
| tabs-41 | Slide the indicator to the chosen tab in `--d-small` (180 ms) with `--ease-out` | adopt | Existing; motion page owns durations. Material names no duration, only "shifts into position" | Material tabs/accessibility#Interaction & style | motion |
| tabs-42 | Under reduced motion the indicator jumps to the chosen tab | adopt | The global `prefers-reduced-motion` rule already zeroes the transition | Material tabs/accessibility | motion |
| tabs-43 | Use arrow keys (Left and Right) to move between tabs; the row is one stop in the Tab order and only the chosen tab has `tabindex="0"` | adopt | Roving tabindex already in `pickTab` | Material tabs/accessibility#Keyboard navigation | accessibility |
| tabs-44 | Arrow keys also choose the tab they move to (automatic activation) because panels switch instantly; for a panel that is slow to load, focus moves and Enter or Space chooses | adapt | Material has arrows move focus and Space or Enter activate; the system activates on arrow today | Material tabs/accessibility#Keyboard navigation | tabs |
| tabs-45 | Left arrow on the first tab goes to the last and Right on the last goes to the first; the set itself never scrolls endlessly | adapt | Existing wrap in `router.js`; Material's warning is against infinitely looping scroll, which the fixed row does not do | Material tabs/accessibility#Interaction & style | tabs |
| tabs-46 | Home moves to the first tab and End to the last | adapt | Neither source states Home or End (the WAI-ARIA tabs pattern does); `router.js` handles only the arrows today, so add them | Material tabs/accessibility#Keyboard navigation (gap) | accessibility |
| tabs-47 | Tab from a tab goes into the panel (the panel has `tabindex="0"`), then on to the next control | adopt | Existing behaviour table | Material tabs/accessibility#Initial focus | accessibility |
| tabs-48 | Space or Enter on a focused tab chooses it; they are not used to move between tabs | adopt | Add to the behaviour table | Material tabs/accessibility#Initial focus | accessibility |
| tabs-49 | Use the tab roles: `role="tablist"` on the row with an `aria-label` naming what the tabs belong to; `role="tab"`, `aria-selected` and `aria-controls` on each tab; `role="tabpanel"` with `aria-labelledby` on each panel | adopt | `_tab` and `_panel` already do this | Material tabs/accessibility#Labeling elements | accessibility |
| tabs-50 | A tab's accessible name is its visible label; where the label is ambiguous, name it more fully ("Video format media content" for "Video") | adopt | `aria-label` only when the visible word is not enough | Material tabs/accessibility#Labeling elements | accessibility |
| tabs-51 | A tab's count is read with its label (for example "Agents, 4"); the count is part of the tab's name | adapt | Neither source says; the count sits inside the button so it is read after the label | Material tabs/guidelines#Badges | accessibility |
| tabs-52 | Keep the selected tab visible in the row; if the row ever needs to scroll, offset the first tab 52 px so it is clear more remain | adapt | The row does not scroll today (merge panels), so this is a fallback only | Material tabs/guidelines#Label | tabs |
| tabs-53 | Tabs scroll away with the page by default; on a long panel the row may stay at the top of the content, but never behind another bar | adapt | Material: tabs fixed or scroll off and return on scroll up; never scroll tabs behind an app bar | Material tabs/guidelines#Scrolling content | tabs |
| tabs-54 | Each panel keeps its own state (scroll position, filters, open items) when the person leaves and returns | adapt | Panels are hidden with `hidden`, not removed, so state stays; neither tab source states it, Material's navigation bar says to choose preserve or reset state and to preserve where people switch often | Material navigation-bar/guidelines#Navigation | tabs |
| tabs-55 | Don't place swipeable or horizontally scrolling content (a map, a swipe list) in a panel with tabs; the system has no swipe-to-switch | adapt | Material's swipe between fixed tabs is touch only; the system switches by click and key | Material tabs/guidelines#Fixed tabs | tabs |
| tabs-56 | A segmented control chooses a mode, a filter or a view in a toolbar or inspector; a tab view switches the panel in the main area | adopt | State the split on the tabs page; there is no separate segmented-control page today | Apple segmented-controls#macOS; Apple tab-views#Anatomy | tabs |
| tabs-57 | A segmented control holds two to five segments (Apple says about five to seven wide); more than five become a select or filter chips | adapt | Material 2 to 5; Apple allows up to seven in a wide interface; the system follows Material's smaller number | Material segmented-buttons/guidelines#Segments; Apple segmented-controls#Best practices | tabs |
| tabs-58 | Keep one control type in a segmented control: either every segment shows a selection or every segment is an action | adopt | Add to the segmented-control note on the tabs page | Apple segmented-controls#Best practices | tabs |
| tabs-59 | Segments have equal width and one label type (all text or all icons); labels are short nouns of similar length and never wrap | adopt | Add to the note | Apple segmented-controls#Best practices, #Content; Material segmented-buttons/guidelines#Label text | tabs |
| tabs-60 | Segmented labels use sentence case | adapt | Apple asks for title-style capitalisation; the system uses sentence case | Apple segmented-controls#Content | writing |
| tabs-61 | An icon-only segment needs a tooltip and an accessible name; a symbol-only control gets introductory text or a label under each segment | adopt | Tooltip delay and wording come from the tooltip page | Apple segmented-controls#macOS; Material segmented-buttons/accessibility#Labeling elements | tooltip |
| tabs-62 | A segmented control is not full width on a wide pane; it is as wide as its labels (minimum 12 px side padding, 8 px between elements) | adapt | Material min 12dp side padding and 8dp between elements; do not span large screens | Material segmented-buttons/specs; segmented-buttons/guidelines#Placement | tabs |
| tabs-63 | Segmented control height is a control height (28, 32 or 40 px), 1 px outline in `--rule-strong` with at least 3:1 contrast against its surface | adapt | Material 40dp, 1dp outline, 3:1 | Material segmented-buttons/specs; segmented-buttons/accessibility#Color contrast | tabs |
| tabs-64 | The selected segment shows a fill and a check mark (or equivalent mark), not colour alone | adapt | Material uses a `secondary-container` fill and a check icon replacing the leading icon; the system uses `--accent-subtle` fill with `--accent-strong` label and a check from the icon set | Material segmented-buttons/accessibility#Color contrast; segmented-buttons/guidelines#Behavior | interaction |
| tabs-65 | Single-select segmented control has `role="radiogroup"` with `role="radio"` segments; multi-select uses checkboxes; Tab enters the control, arrows move between segments, Space or Enter select | adopt | Initial focus on the first segment | Material segmented-buttons/accessibility#Labeling elements, #Keyboard navigation | accessibility |
| tabs-66 | Provide spring loading for segments | leave | outside the desktop-only scope: Apple's spring loading needs a Magic Trackpad drag and force click; no equivalent on this system's pointer | Apple segmented-controls#macOS | tabs |
| tabs-67 | Swipe between tabs; touch ripple; touch scrolling tabs; 48 dp touch targets | leave | outside the desktop-only scope: touch-first gestures from Material tabs | Material tabs/guidelines#Fixed tabs, #Scrollable tabs | tabs |
| tabs-68 | iOS tab bar at the bottom with Liquid Glass, minimised state with an accessory, dedicated search tab; iPadOS tab bar converting to a sidebar; tvOS and visionOS tab bars | leave | outside the desktop-only scope: phone, tablet, TV and headset navigation | Apple tab-bars#Platform considerations | tabs |
