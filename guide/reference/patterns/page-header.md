---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# Page header: reference note

Guide page: `page-header` (patterns). The page header sits at the top of the main area: it says where the page is, names what it shows, gives its state and holds the actions and tabs for the whole page.

## Sources read

| Source | Page | URL |
|---|---|---|
| Apple | Toolbars | https://developer.apple.com/design/human-interface-guidelines/toolbars |
| Apple | The menu bar | https://developer.apple.com/design/human-interface-guidelines/the-menu-bar |
| Apple | Search fields | https://developer.apple.com/design/human-interface-guidelines/search-fields |
| Apple | Searching | https://developer.apple.com/design/human-interface-guidelines/searching |
| Apple | Windows | https://developer.apple.com/design/human-interface-guidelines/windows |
| Apple | Offering help | https://developer.apple.com/design/human-interface-guidelines/offering-help |
| Apple | Managing accounts | https://developer.apple.com/design/human-interface-guidelines/managing-accounts |
| Apple | Path controls | https://developer.apple.com/design/human-interface-guidelines/path-controls |
| Apple | Tab views | https://developer.apple.com/design/human-interface-guidelines/tab-views |
| Apple | Segmented controls | https://developer.apple.com/design/human-interface-guidelines/segmented-controls |
| Apple | Labels | https://developer.apple.com/design/human-interface-guidelines/labels |
| Material 3 | App bars: overview | https://m3.material.io/components/app-bars/overview |
| Material 3 | App bars: specs | https://m3.material.io/components/app-bars/specs |
| Material 3 | App bars: guidelines | https://m3.material.io/components/app-bars/guidelines |
| Material 3 | App bars: accessibility | https://m3.material.io/components/app-bars/accessibility |
| Material 3 | Toolbars: overview | https://m3.material.io/components/toolbars/overview |
| Material 3 | Toolbars: specs | https://m3.material.io/components/toolbars/specs |
| Material 3 | Toolbars: guidelines | https://m3.material.io/components/toolbars/guidelines |
| Material 3 | Toolbars: accessibility | https://m3.material.io/components/toolbars/accessibility |
| Material 3 | Search: overview | https://m3.material.io/components/search/overview |
| Material 3 | Search: specs | https://m3.material.io/components/search/specs |
| Material 3 | Search: guidelines | https://m3.material.io/components/search/guidelines |
| Material 3 | Search: accessibility | https://m3.material.io/components/search/accessibility |

The menu bar, search fields, searching, windows, offering help and managing accounts are written in full in top-bar.md; only what bears on the page header is kept here. The tabs component has its own note (reference/components/tabs.md); this note keeps only where tabs sit in a header and how they relate to the title and actions.

## Apple

### Toolbars (https://developer.apple.com/design/human-interface-guidelines/toolbars)

See top-bar.md for the rest of this page. What bears on the page header: the title area, the actions for the view and their grouping.
- A toolbar holds three kinds of content: the title of the current view, navigation controls, and actions (buttons, menus) that act on the view's content.
- Titles: **Provide a useful title for each window.** It confirms where people are and tells windows apart; leave it empty only when the content's first line already says it. **Don't title windows with your app name.** **Write a concise title**: a word or short phrase, under 15 characters, leaving room for controls.
- Navigation: **Use the standard Back and Close buttons**, as symbols, not the words. Figure: capsule Back button with the word Back marked wrong; plain Back symbol marked right.
- Actions: **Provide actions that support the main tasks people perform.** **Make sure the meaning of each control is clear**; text labels where a symbol fails (Edit). Figures: Filter, Delete, New as text marked wrong, as symbols right. **Prefer system-provided symbols without borders.** Figure: circled symbols wrong, plain right. **Use the prominent style for key actions such as Done or Submit**: one primary action, on the trailing side. Figure: Filter leading, prominent Done trailing.
- Grouping: leading edge holds Back, the sidebar toggle, the view title and a document menu with commands for the whole document (Duplicate, Rename, Move, Export); centre holds common controls (and the title if not leading), which collapse first; trailing edge holds items that must stay, inspector buttons, search, the More menu and the primary action, visible at all sizes. **Group toolbar items logically by function and frequency of use.** **Group navigation controls and critical actions like Done, Close or Save in dedicated, familiar, visually distinct sections.** **Minimize the number of groups** (at most three). **Keep actions with text labels separate** with fixed space, or they read as one control. Figures as in top-bar.md.
- **Add a More menu to contain additional actions** only when needed; less important actions go there.
- iOS (covers phones): a large title shrinks to a standard one on scroll and returns at the top, keeping people oriented. Bears on the header's scroll behaviour: noted as a practice.
- iPadOS: a toolbar and a tab bar can share the top row. Bears on tabs placed in the header's row: noted.
- macOS: window titles can sit inline with controls; every toolbar item is also a menu bar command.

### The menu bar (https://developer.apple.com/design/human-interface-guidelines/the-menu-bar)

See top-bar.md for the rest of this page. What bears on the page header:
- The File menu's whole-document commands (Duplicate, Rename…, Move To…, Export As…, Print…) are the kind of action the header's actions or its More menu hold; an ellipsis marks a command that asks for more input.
- **Always show the same set of menu items**: disable rather than hide unavailable ones.
- iPadOS: **For apps with tab-style navigation, consider adding each tab as a menu item and assigning key bindings to each tab.** Bears on header tabs: each tab can have a shortcut.
- View menu: show/hide item titles reflect the current state.

### Search fields (https://developer.apple.com/design/human-interface-guidelines/search-fields)

See top-bar.md for the rest of this page. Bearing on the page header: a scope bar filters among clearly defined categories, defaulting to the broader scope; an inline search field sits directly by the content it filters, above the list, and can be pinned when scrolling. A page's own filter field therefore belongs with its list, below the header, not in it.

### Searching (https://developer.apple.com/design/human-interface-guidelines/searching)

See top-bar.md for the rest of this page. Bearing on the page header: **Clearly display the current scope of a search** with placeholder text, a scope bar or a title; a results page's header names the query.

### Windows (https://developer.apple.com/design/human-interface-guidelines/windows)

See top-bar.md for the rest of this page. Bearing on the page header: a primary window shows the main navigation, content and the actions on them; an auxiliary window serves one task with a close button. **Avoid putting critical information or actions in a bottom bar**, because the bottom edge is often hidden; the page's state and actions belong at the top. An inspector at the trailing side holds more information than fits.

### Offering help (https://developer.apple.com/design/human-interface-guidelines/offering-help)

See top-bar.md for the rest of this page. Bearing on the page header: tooltips on the header's icon buttons describe only that control, start with a verb, don't repeat the control's name, stay within 60 to 75 characters, use sentence case and can change with state. An inline tip (hint or annotation style) can sit under the header when a feature on the page needs one sentence of help.

### Managing accounts (https://developer.apple.com/design/human-interface-guidelines/managing-accounts)

See top-bar.md for the rest of this page. Bearing on the page header: an action button names its method ("Sign in with GitHub", not "Sign in"); a page whose state takes time (account deletion) says when it will finish and tells people when it has.

### Path controls (https://developer.apple.com/design/human-interface-guidelines/path-controls)

What it is: shows the file system path of the selected file or folder (Finder's View > Show Path Bar puts one at the bottom of the window body: the selected item's path, or the window's folder when nothing is selected).

Two styles:
- **Standard.** A linear list of the root disk, the parent folders and the selected item, each with an icon and a name. If the list is too long, names between the first and last items are hidden. If editable, dropping an item on the control selects it and shows its path. Figure: a Finder path bar with four locations.
- **Pop up.** Like a pop-up button showing the selected item's icon and name; clicking opens a menu of the root, parents and item. If editable, the menu adds a Choose command; dragging onto it also works. Figure: a path control with a folder icon and pop-up.

Best practices:
- **Use a path control in the window body, not the window frame.** Not for toolbars or status bars; Finder's sits at the bottom of the window body, not in the status bar.

Platform considerations: not supported in iOS, iPadOS, tvOS, visionOS or watchOS.

### Tab views (https://developer.apple.com/design/human-interface-guidelines/tab-views)

What it is: several mutually exclusive panes of content in one area, switched with a tabbed control. (The control's own rules are in reference/components/tabs.md; here only placement and relation to the title and actions.)

Best practices:
- **Use a tab view to present closely related areas of content.** It reads as one enclosure; people expect each tab's content to relate to the others.
- **Make sure the controls within a pane affect content only in the same pane.** Panes are self-contained.
- **Provide a label for each tab that describes the contents of its pane.** Nouns or short noun phrases; a verb phrase sometimes; title-style capitals.
- **Avoid using a pop-up button to switch between tabs.** Tabs take one click and show every choice; a pop-up takes two and hides them; a pop-up is fine when there are too many panes.
- **Avoid providing more than six tabs in a tab view.** More is overwhelming and breaks layout; use another design, such as a pop-up menu of views.

Anatomy: the tabbed control sits on the top edge of the content area; it can be hidden when the app switches panes itself, and the content area is then borderless (solid or transparent), bezelled or bordered with a line. Figure: a window with a three-tab control centred on the top edge of the content view.
- **In general, inset a tab view by leaving a margin of window-body area on all sides.** Looks clean and leaves room for controls not tied to the tabs; meeting the window edges is unusual.

Platform considerations: not supported in iOS, iPadOS, tvOS, visionOS. iOS, iPadOS: use a segmented control for similar needs. watchOS: page controls.

### Segmented controls (https://developer.apple.com/design/human-interface-guidelines/segmented-controls)

What it is: a linear set of two or more segments, each a button, usually equal in width, holding text or images, optionally with labels beneath. Offers one choice from a set, or on macOS one or several (Keynote alignment: one; font attributes: several; Keynote's toolbar uses one to show and hide panes). Figures: four alignment options with centre selected; four font styles with three selected. Can also act as momentary buttons with no selection (Mail's Reply, Reply All, Forward).

Best practices:
- **Use a segmented control to provide closely related choices that affect an object, state or view.** In an inspector for attributes, or in a toolbar for actions on the view. Figure: Health's D/W/M segmented control above graphs.
- **Consider a segmented control when it's important to group functions together, or to clearly show their selection state.** The grouping holds at any size.
- **Keep control types consistent within a single segmented control.** No actions in a selection control and no selection state in an action control.
- **Limit the number of segments in a control.** About five to seven in a wide interface; about five on iPhone.
- **In general, keep segment size consistent.** Equal widths; similar icon and title widths.

Content:
- **Prefer using either text or images, not a mix, in a single segmented control.**
- **As much as possible, use content with a similar size in each segment.**
- **Use nouns or noun phrases for segment labels,** title-style capitals; a control with text labels needs no introductory text.

Platform considerations:
- watchOS: not supported.
- iOS, iPadOS: covers switching between closely related subviews (Calendar's New Event and Reminder); a tab bar for separate sections.
- macOS (in full): **Consider using introductory text to clarify the purpose of a segmented control**; with symbols, a label below each segment; give each segment a tooltip if the app uses tooltips. **Use a tab view in the main window area, instead of a segmented control, for view switching**; a segmented control can switch views in a toolbar or inspector. Figure: Calendar with Day, Week, Month, Year tabs in the main area and a New/Replied segmented control in the sidebar. **Consider supporting spring loading** (drag items over a segment and force click to activate it; Magic Trackpad).
- tvOS: covers split views for filtering and keeping focusable items away. visionOS: covers tooltips on icon segments.

### Labels (https://developer.apple.com/design/human-interface-guidelines/labels)

What it is: static text people can read and often copy but not edit; in buttons (what it does), in lists (describes each item, often with a symbol), in views (context, introducing a control).

Best practices:
- **Use a label to display a small amount of text that people don't need to edit.** A text field for small editable text, a text view for large text.
- **Prefer system fonts.** Styled or custom text must stay legible.
- **Use system-provided label colours to communicate relative importance.** Four levels: Label (primary information), Secondary label (subheading or supplemental text), Tertiary label (text about an unavailable item or behaviour), Quaternary label (watermark text).
- **Make useful label text selectable.** Error messages, locations, IP addresses: let people select and copy them.

Platform considerations: iOS, iPadOS, tvOS, visionOS none. macOS: a developer note only (a non-editable text field). watchOS: covers date, time and timer text components.

## Material 3

Layout of the Material pages: see top-bar.md (four tabs: overview, specs, guidelines, accessibility; numbered anatomy and colour-role figures; Do, Don't and Caution figures with one-line captions). The specs pages' token tables and measurement figures carry no numbers in the text.

### App bars: overview (https://m3.material.io/components/app-bars/overview)

See top-bar.md for the rest of this page. Bearing on the page header:
- The app bar describes the current page and provides 1 to 2 essential actions; labels and page navigation at the top of the page.
- Variants 3 Medium flexible and 4 Large flexible carry a bigger headline. New in the flexible bars: reduced overall height, larger title text, a subtitle, left- or centre-aligned text, text wrapping, room for imagery and filled buttons. Medium and large (baseline) are no longer recommended.
- On scroll a fill colour separates the bar from the body; no drop shadow.

### App bars: specs (https://m3.material.io/components/app-bars/specs)

See top-bar.md for the rest of this page. Bearing on the page header:
- Baseline medium and large are replaced by the flexible ones, which look similar but support several lines, are shorter and can hold more kinds of elements.
- Text alignment: leading edge (default) or centred, supporting text included.
- Anatomy (numbered): 1 Container, 2 Leading button, 3 Trailing elements, 4 Headline, 5 Subtitle. Customisable with an image or logo, a subtitle, a filled icon button. **Avoid customising the size of the heading and subtitle, or adding too many actions.**
- Filled trailing icon button: the trailing icon buttons can be replaced by one filled icon button.
- Subtitle: medium and large flexible bars hug their text, so they are taller with a subtitle. Figure: 1 Small, 2 Small with subtitle, 3 Medium flexible, 4 with subtitle, 5 Large flexible, 6 with subtitle.
- Colour: 1 Surface (container), 2 On surface (leading icon), 3 On surface variant, 4 On surface (headline), 5 On surface variant (subtitle and trailing icons), 6 Surface container on scroll. Scroll states: flat, on scroll.
- Measurements: figures for medium and large flexible padding and size, no numbers in the text.
- Baseline medium and large: 1 Container, 2 Leading button, 3 Trailing icons, 4 Headline; colours Surface, On surface, On surface, On surface variant.

### App bars: guidelines (https://m3.material.io/components/app-bars/guidelines)

See top-bar.md for the search app bar and container rules. Bearing on the page header:
- Usage: content and actions related to the current page: navigation actions, headlines, images and 1 to 2 essential actions. **App bars should only have one action, two if necessary.** The primary action alters or exits the whole page (Send, Save, Edit). Many actions go in a toolbar; **avoid placing an overflow menu in the app bar when possible.** Boost one action with a filled or tonal (possibly wide) icon button; **avoid using multiple filled or tonal buttons.** Do: one filled or tonal button for the important action. Don't: two side by side.
- Variants: medium flexible shows a larger headline and can collapse to small on scroll; large flexible emphasises the page's headline; small suits dense layouts or scrolled pages.
- Anatomy (numbered): 1 Container, 2 Headline, 3 Trailing icons, 4 Subtitle, 5 Leading button.
- Leading button: for navigating; a menu icon or a back arrow that returns to the previous screen. Figure: leading Back button.
- Headline: describes the current page, the current section or the product. Brief enough to fit. In medium and large flexible bars it can wrap to a second line. **Don't truncate the headline text.** Do: a long headline in a medium or large flexible bar, wrapped to two lines at most. Don't: wrap text in a small bar. Leading or centred. Typography: search Body large, small Title large, medium flexible Headline medium, large flexible Display small.
- Subtitle: adds context to the page; leading or centred with the headline. Typography: small Label medium, medium flexible Label large, large flexible Title medium.
- Trailing icon buttons: up to two after the headline at the trailing edge; most-used nearest the leading side. **Avoid using these buttons to open a menu with more actions.** With a filled or tonal style, only one. Filled icons preferred; outlined for unselected toggles. Do: filled save and download. Caution: outlined icons allowed as needed.
- Logos can sit above the text in medium and large bars.
- Adaptive: trailing actions collapse into an overflow menu at smaller sizes and return at larger; layout mirrors for RTL.
- Behaviour: the bar starts the background colour and fills on scroll; it can stay or hide and reappear. Medium and large flexible bars can compress into small on scroll and stay small until the page returns to the top. Don't turn them into a search app bar.

### App bars: accessibility (https://m3.material.io/components/app-bars/accessibility)

See top-bar.md for the rest of this page. Bearing on the page header:
- People using assistive technology must understand which page they are on, take actions or go to a new destination, and keep access to the actions while content scrolls.
- Focus lands first on the leading button; Tab moves on; Space or Enter activates; interactive elements have focus rings.
- **The accessibility label for a title should be the same as the content within the title**, plus context if needed; screen readers read the text then the role (figure: headline with role Title). Icon buttons are labelled with their action, like "View on map".

### Toolbars: overview, specs, guidelines, accessibility (https://m3.material.io/components/toolbars/overview, /specs, /guidelines, /accessibility)

See top-bar.md for the rest of these pages. Bearing on the page header:
- A toolbar shows frequently used actions relevant to the current page; when there are many page actions they go there rather than in the app bar. A floating toolbar is for contextual actions for the page; a docked one for global actions.
- Floating toolbars can act as tabs between related pages, grouping them and showing the selection affects the body below. Do: keep navigation distinct; use a toolbar for local navigation on one page. Don't: two navigations that repeat each other in one view.
- Emphasise one action at a time; don't mix too many control kinds; a consistent control design keeps things clear.
- Measurements: 16dp minimum outside padding, 32dp default between items, 8dp in the centred layout, 48×48dp minimum targets, 64dp high.
- Accessibility: initial focus on the first interactive element; Tab or Arrows between elements; Space or Enter activates; on web the container has the toolbar role.

### Search: overview, specs, guidelines, accessibility (https://m3.material.io/components/search/overview, /specs, /guidelines, /accessibility)

See top-bar.md for the rest of these pages. Bearing on the page header: a search bar placed below a page title searches that page's content ("Search your messages"), and it stays close to the content it searches, in its pane.

## Where they agree

- The top of the page names it: a brief title that is not the product's name and is never truncated.
- One primary action for the whole page, at the trailing end; one or two actions in all, others in a menu or toolbar only when needed.
- Back is a symbol button at the leading edge when there is one.
- Actions that act on the whole page or document sit with the title; actions on one item sit with that item.
- Text and icon actions are kept visually separate; at most one emphasised action.
- Tabs or switches for views of the same thing sit with the content they switch; each tab's content relates to the others.
- Accessible name of the title is its text; actions are named by what they do.

## Where they differ

- Title length and wrapping: Apple keeps the title under 15 characters; Material lets medium and large bars wrap to two lines and never truncate. This system follows Apple: the title names the thing in one line; a long session name wraps to at most two lines rather than truncating, since a name can't be shortened.
- Subtitle: Material has a subtitle line; Apple uses secondary label text and a path. This system follows Apple: secondary-colour details (label and value pairs) under the title and a path above it.
- Scroll behaviour: Apple's large title shrinks to a standard title as people scroll; Material compresses medium and large bars into small ones and fills them on scroll. This system follows Apple's principle that orientation survives scrolling, through the top bar and the nav bar; the page header itself scrolls away with the page (no sticky compressed header).
- View switching: Apple uses a tab view in the main area (not a segmented control) and a segmented control only in toolbars and inspectors; Material uses tabs or a floating toolbar as tabs. This system follows Apple: tabs along the header's lower edge; segmented controls only inside toolbars and panes.
- Path: Apple keeps a path control in the window body, never the frame, with names between the first and last hidden when long; Material has no path. This system follows Apple: the path sits in the page header (body), above the title.

## Source rules, word for word

Every rule on the source pages this note carries, in the source's own words: each Apple paragraph that opens with a bold rule, and each Material do, don't and caution caption. After each, the rows of the "For this system" table that decide it. `check.py --live` reads the pages again and fails a rule that is missing here or has no row.

### Path controls (https://developer.apple.com/design/human-interface-guidelines/path-controls)

Introduction:

- **Standard.** → 27-30
- **Pop up.** → 31

Best practices:

- **Use a path control in the window body, not the window frame.** → 27

### Tab views (https://developer.apple.com/design/human-interface-guidelines/tab-views)

Best practices:

- **Use a tab view to present closely related areas of content.** → 34
- **Make sure the controls within a pane affect content only in the same pane.** → 35
- **Provide a label for each tab that describes the contents of its pane.** → 36
- **Avoid using a pop-up button to switch between tabs.** → 37
- **Avoid providing more than six tabs in a tab view.** → 38

Anatomy:

- **In general, inset a tab view by leaving a margin of window-body area on all sides of a tab view.** → 40

### Segmented controls (https://developer.apple.com/design/human-interface-guidelines/segmented-controls)

Best practices:

- **Use a segmented control to provide closely related choices that affect an object, state, or view.** → 44
- **Consider a segmented control when it’s important to group functions together, or to clearly show their selection state.** → 45
- **Keep control types consistent within a single segmented control.** → 46
- **Limit the number of segments in a control.** → 47
- **In general, keep segment size consistent.** → 48

Content:

- **Prefer using either text or images — not a mix of both — in a single segmented control.** → 49
- **As much as possible, use content with a similar size in each segment.** → 48
- **Use nouns or noun phrases for segment labels.** → 50

Platform considerations > iOS, iPadOS:

- **Consider a segmented control to switch between closely related subviews.** → 95

Platform considerations > macOS:

- **Consider using introductory text to clarify the purpose of a segmented control.** → 51
- **Use a tab view in the main window area — instead of a segmented control — for view switching.** → 41
- **Consider supporting spring loading.** → 52

Platform considerations > tvOS:

- **Consider using a split view instead of a segmented control on screens that perform content filtering.** → 96
- **Avoid putting other focusable elements close to segmented controls.** → 96

### Labels (https://developer.apple.com/design/human-interface-guidelines/labels)

Best practices:

- **Use a label to display a small amount of text that people don’t need to edit.** → 53
- **Prefer system fonts.** → 54
- **Use system-provided label colors to communicate relative importance.** → 55
- **Make useful label text selectable.** → 56

## Page sections

Source page format: Material's app bars come in four tabs: overview (summary bullets, numbered variants figure), specs (variant and configuration tables, numbered anatomy, subtitle and colour-role figures, measurement figures), guidelines (usage, anatomy part by part with headline and subtitle type styles, adaptive design, behaviour, with do, don't and caution figures) and accessibility (use cases, focus, keyboard table, labelling). Apple's toolbars, path controls, tab views, segmented controls and labels pages run abstract, best practices, then anatomy or content sections, then platform considerations. The guide page copies Material's order on one page: usage, anatomy, variants, states, behaviour, best practices, do and don't, specs, accessibility.

| Guide section | Rows |
|---|---|
| Usage | 01, 09, 34, 72, 78, 81 |
| Anatomy | 27-33, 39, 53, 57, 64 |
| Variants | 06, 33, 62 |
| States | 20, 65, 92 |
| Behaviour | 25, 26, 42, 65, 85 |
| Best practices | 02-05, 07, 10-19, 21-24, 35-38, 40, 41, 43-51, 54-56, 58-61, 63, 66-71, 73-75, 79, 80, 82-84 |
| Do and don't | 01-03, 05, 12, 14, 30, 41, 64 |
| Specs | 23, 40, 60, 62, 76, 77 |
| Accessibility | 86-91 |
| Left out | 08, 52, 93-96 |

### Anatomy

1. **Path**: links to the pages above this one, middle steps collapsed when long; left out on top-level pages. Source: Apple's path control (standard style).
2. **Title**: the page title text style, naming the thing. Source: Material's app bar part 4 (headline); Apple's toolbar title.
3. **Status label**: optional, after the title. Source: Apple's labels (state shown in text); the guide's status rule.
4. **Details**: optional, two to four label and value pairs. Source: Material's app bar part 5 (subtitle); Apple's secondary label colour.
5. **Actions**: secondary buttons, then the primary at the right end. Source: Material's part 3 (trailing elements); Apple's trailing group and prominent action.
6. **Tabs**: optional, along the lower edge. Source: Apple's tab view (tabbed control on the top edge of the content area).
7. **More actions**: a quiet icon button before the buttons, opening a menu of whole-page commands. Source: Apple's More menu and document menu. Not drawn yet.

### Do and don't

1. **Do:** the title names the thing ("Fix the session sort order"). **Don't:** a generic title ("Session details") or the product name. Source: Apple's "don't title windows with your app name"; rows 01, 02.
2. **Do:** one primary button at the right end, secondary buttons before it. **Don't:** two primary buttons side by side. Source: Material's don't, "multiple filled or tonal buttons in the app bar"; rows 12, 14.
3. **Do:** a long path with its middle steps collapsed into one "…" link. **Don't:** every step shown, pushing the path past the actions. Source: Apple's standard path control (hide names between first and last); row 30.
4. **Do:** tabs on the header's lower edge switching views. **Don't:** a segmented control in the header for the same views. Source: Apple's macOS rule, tab view in the main area, not a segmented control; row 41.
5. **Do:** status as a status label after the title (icon, word and colour). **Don't:** the title text itself coloured to show state. Source: Apple's labels and the status rule; row 64.
6. **Do:** a long thing name wrapping to two lines. **Don't:** the title cut off with an ellipsis. Source: Material's do and don't on headline wrapping and "don't truncate"; rows 03, 05.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| page-header-01 | Give every view a useful title that confirms where people are | adopt | Title in the page title text style on every page | page-header |
| page-header-02 | Don't use the product name as the page title | adopt | Title names the thing on the page; the product name is in the top bar | page-header |
| page-header-03 | Write a concise title, under 15 characters where the page has a type name | adapt | Type names ("Sessions") stay short; a thing's own name is used in full and wraps to two lines at most rather than truncating (Material: don't truncate) | page-header |
| page-header-04 | Leave the title empty only when the content already says it | adapt | Every page in the main area has a title; none is left empty | page-header |
| page-header-05 | Title text is brief and never truncated | adopt | Two lines at most, never an ellipsis | page-header |
| page-header-06 | Don't wrap text in the dense header variant | adopt | Compact header keeps the title on one line; see layout for density | layout |
| page-header-07 | Use the standard Back symbol, not the word | adapt | No Back button: the path gives the way up; browser history gives back | page-header |
| page-header-08 | Back as a capsule with a word | leave | Dawid's rule: no pills or fully rounded shapes; and the path replaces it | page-header |
| page-header-09 | Provide the actions that support the page's main tasks | adopt | Actions for the whole page at the right end | page-header |
| page-header-10 | Make each action's meaning clear; text where a symbol fails | adopt | Header actions are text buttons, verb and object ("Open in terminal") | writing |
| page-header-11 | Icon actions without borders or circles | adopt | Quiet icon buttons for More actions only | icons |
| page-header-12 | One primary action, on the trailing side | adopt | One primary button, last; see button | button |
| page-header-13 | Only one or two actions; the primary alters or exits the whole page | adopt | At most two secondary buttons and one primary | page-header |
| page-header-14 | Don't put several filled or tonal buttons side by side | adopt | One primary; the others secondary | button |
| page-header-15 | Add a More menu only when needed, for less important actions | adopt | A More actions icon button before the buttons, named "More actions for <thing>" | page-header |
| page-header-16 | Avoid an overflow menu in the bar when possible | adopt | Same row: a More menu only when there are more than three actions | page-header |
| page-header-17 | Don't open menus of more actions from the trailing icon buttons; use a toolbar | adapt | Many page actions go in a toolbar under the header; the header keeps at most three plus More | page-header |
| page-header-18 | Whole-document commands (Duplicate, Rename, Move, Export) sit by the title | adopt | These go in the header's More menu | page-header |
| page-header-19 | Commands that ask for more input end with an ellipsis | adapt | Wording rule; see writing for menus and buttons | writing |
| page-header-20 | Disable an action that can't run yet instead of hiding it | adopt | An action that cannot run stays and says why; one that no longer applies is removed | button |
| page-header-21 | Group items by function; navigation, title and critical actions in distinct groups | adopt | Path and title at left, details below, actions at right, tabs on the lower edge | page-header |
| page-header-22 | At most three groups | adopt | Title group, actions group, tabs | page-header |
| page-header-23 | Keep text actions apart from icon actions | adopt | `--s2` between buttons; the More icon button stands apart from the text buttons | spacing |
| page-header-24 | Trailing items stay visible at all window sizes | adopt | Actions never wrap under the title at 1440 | page-header |
| page-header-25 | Items that don't fit move into a menu as the window narrows | adapt | Narrower windows move secondary actions into More; see app-shell | app-shell |
| page-header-26 | Keep orientation as people scroll (large title that shrinks) | adapt | The header scrolls away; the top bar and the current nav item keep orientation. Material's compress-to-small not used | app-shell |
| page-header-27 | Put a path in the window body, never the frame or a status bar | adopt | Path at the top of the page header, in the main area | page-header |
| page-header-28 | Path lists the root, the parents and the current item | adapt | Path lists the pages above this one as links; the current page is the title, not repeated in the path | page-header |
| page-header-29 | Each path item has an icon and a name | adapt | Names only: an icon on each step adds noise; separator is a slash glyph in muted text | page-header |
| page-header-30 | When the path is too long, hide names between the first and last | adopt | Middle steps collapse into one "…" link that opens a menu of them | page-header |
| page-header-31 | Pop-up path control as a menu | adapt | Used only for the collapsed middle steps (row 30) | page-header |
| page-header-32 | Drag an item onto an editable path to select it | adapt | Not used: the path is navigation only | page-header |
| page-header-33 | Leave the path out on top-level pages | adopt | Top-level pages drop the path | page-header |
| page-header-34 | Tabs present closely related views of the same thing | adopt | A session's Overview, Turns, Files | page-header |
| page-header-35 | Controls in a tab's pane affect only that pane | adopt | Header actions act on the whole thing; actions for one view sit inside that view | page-header |
| page-header-36 | Tab labels are nouns describing the pane | adopt | Nouns in sentence case (Apple's title-style capitals not used, see writing) | writing |
| page-header-37 | Don't switch views with a pop-up button | adopt | Tabs, all visible | tabs |
| page-header-38 | No more than six tabs | adopt | At most six; see tabs | tabs |
| page-header-39 | Tabs sit on the top edge of the content they switch | adapt | Tabs along the header's lower edge, directly above the view; the divider under them is the header's lower line | divider |
| page-header-40 | Inset the tabbed area with a margin on all sides | adapt | Header and tabs share the main area's page margin; see spacing | spacing |
| page-header-41 | Switch views with tabs in the main area, not a segmented control | adopt | Segmented controls only in toolbars and panes | page-header |
| page-header-42 | Each tab has its own address and a key binding | adopt | Tabs change the URL; title does not change | page-header |
| page-header-43 | Toolbar and tabs can share a row | adapt | Tabs have their own row under the title; actions stay on the title row | page-header |
| page-header-44 | Segmented control for closely related choices on an object or view | adopt | Used in toolbars under the header (Day, Week), not in the header | page-header |
| page-header-45 | Segmented controls group functions and show selection | adopt | See tabs for the segmented look | tabs |
| page-header-46 | Don't mix actions and selection in one segmented control | adopt | See tabs | tabs |
| page-header-47 | Five to seven segments at most in a wide interface | adopt | See tabs | tabs |
| page-header-48 | Equal segment widths and similar content size | adopt | See tabs | tabs |
| page-header-49 | Text or images in a segmented control, not both | adopt | See tabs | tabs |
| page-header-50 | Segment labels are nouns | adopt | Sentence case; see writing | writing |
| page-header-51 | Introductory text or a tooltip per icon segment | adopt | Icon segments have tooltips | tooltip |
| page-header-52 | Spring loading on segments | leave | outside the desktop-only scope; force-click trackpad gesture | page-header |
| page-header-53 | Labels show small amounts of static text | adopt | Details are label and value pairs | page-header |
| page-header-54 | Use the system font; keep styled text legible | adopt | Archivo; see typography | typography |
| page-header-55 | Label colours show importance: primary, secondary, tertiary, watermark | adapt | Title in `--text`; detail labels `--text-muted`, values `--text`; no watermark text | colour |
| page-header-56 | Make useful label text selectable | adopt | Title and detail values (ids, paths, times) are selectable text | page-header |
| page-header-57 | Subtitle adds context to the page | adapt | Details line of two to four label and value pairs under the title; no free-text subtitle | page-header |
| page-header-58 | Headline and subtitle aligned to the leading edge by default | adopt | Left-aligned | page-header |
| page-header-59 | Centred headline option | adapt | Not used; the header is left-aligned | page-header |
| page-header-60 | Don't customise heading and subtitle sizes | adopt | Page title text style only; see text-styles | text-styles |
| page-header-61 | Larger headline style to emphasise the page | adapt | One page title style for every page (Material's Headline medium and Display small not used) | text-styles |
| page-header-62 | Header is taller when it has a subtitle; it hugs its content | adopt | Height follows content; no fixed header height | page-header |
| page-header-63 | Images or logos above the headline | adapt | Not used: no images in the header; the thing's state is a status label | page-header |
| page-header-64 | State of the thing shown next to the title | adopt | Status label after the title, icon, word and colour | status-label |
| page-header-65 | Status changes in place when the thing changes | adopt | Label updates without moving the title | status-label |
| page-header-66 | The header's container uses the page surface and gains a fill on scroll | adapt | Same surface as the main area; lower 1 px rule; no fill on scroll because it does not stick | divider |
| page-header-67 | Straight corners on the bar container | adopt | Header is not a card: no corners, no border box | shape |
| page-header-68 | Leading button for navigation | adapt | Not used; the path is the way up | page-header |
| page-header-69 | Trailing actions most-used nearest the title | adapt | Secondary actions left of the primary; primary last (button rule) | button |
| page-header-70 | Filled icons for visibility | adapt | Line icons only; see icons | icons |
| page-header-71 | Mirror for right-to-left languages | adopt | Logical start and end | page-header |
| page-header-72 | Many page actions go in a toolbar | adopt | A toolbar under the header, for lists and editors | page-header |
| page-header-73 | A toolbar as tabs between related pages | adapt | Tabs, not a toolbar, switch views; see tabs | tabs |
| page-header-74 | Don't combine navigations that repeat each other | adopt | Tabs are views of one thing; nav bar holds the section's pages | nav-bar |
| page-header-75 | Emphasise one action; keep one control design | adopt | Buttons only in the actions group | button |
| page-header-76 | 16 dp outside padding, 8 dp between items | adapt | Main area margin from spacing; `--s2` 8 px between buttons | spacing |
| page-header-77 | 48 × 48 dp minimum targets | adapt | 28 px minimum; buttons 32 px; see interaction | interaction |
| page-header-78 | A page's search or filter field sits by the content it searches, below the title | adopt | Filter field in the list's toolbar under the header, never in the header | data-table |
| page-header-79 | Default to the broad scope; scope bar for categories | adopt | Tabs or filters on the list choose the scope | data-table |
| page-header-80 | Show the scope of a search in the title | adopt | Results page title: "Results for 'sort order'" | page-header |
| page-header-81 | Critical information and actions are at the top, not in a bottom bar | adopt | State and actions in the header | page-header |
| page-header-82 | One-sentence inline tips under the header when needed | adopt | A callout under the header; see messages | messages |
| page-header-83 | Tooltips on icon actions: verb first, no repeat of the name, 60 to 75 characters | adopt | See tooltip | tooltip |
| page-header-84 | Action labels name their method or object | adopt | "Open in terminal", "Stop session" | writing |
| page-header-85 | Long-running state says when it will finish and tells people when it has | adopt | Status label plus a detail ("Stopping, about 1 min"); see status-label | status-label |
| page-header-86 | Assistive tech can tell which page they are on, act, and keep access | adopt | Title is the page's `<h1>`; actions reachable by Tab | accessibility |
| page-header-87 | Title's accessible name is its text, with context if needed | adopt | `<h1>` text; document title "<title> – <product>" | accessibility |
| page-header-88 | Focus starts at the first item; Tab moves on; Enter or Space acts; focus rings | adapt | Order: path, title (not focusable), actions, tabs; see accessibility | accessibility |
| page-header-89 | Icon buttons named by their action | adopt | "More actions for <thing>" | accessibility |
| page-header-90 | Toolbar role for a group of actions on web | adapt | Header actions are a plain group; a toolbar under the header takes `role="toolbar"` with arrow keys | accessibility |
| page-header-91 | Path is a navigation landmark | adopt | `<nav aria-label="Path">` holding an ordered list of links to the pages above this one | accessibility |
| page-header-92 | Hover and click feedback on interactive items | adopt | States from interaction | interaction |
| page-header-93 | Touch ripple | leave | outside the desktop-only scope; touch only | interaction |
| page-header-94 | Dark-scheme colour roles for the bar | leave | dark theme only | colour |
| page-header-95 | Segmented control to switch between closely related subviews (iOS, iPadOS) | leave | outside the desktop-only scope; iOS and iPadOS | page-header |
| page-header-96 | tvOS segmented controls: a split view for content filtering, no focusable elements close by | leave | outside the desktop-only scope; tvOS | page-header |
