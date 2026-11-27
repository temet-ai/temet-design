---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# Top bar: reference note

Guide page: `top-bar` (patterns). The top bar runs across the top of every screen, names the product and holds what is global: the main sections, search, help and the account.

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

Path controls, tab views, segmented controls and labels are written in full in page-header.md; nothing on them bears on the top bar beyond "a path control is never in the window frame" (kept below under Toolbars). The app bar's medium and large flexible variants, headline and subtitle are in page-header.md; this note keeps the search and small variants, the container, the trailing actions, scrolling and accessibility.

## Apple

### Toolbars (https://developer.apple.com/design/human-interface-guidelines/toolbars)

What it is: one or more sets of controls in a horizontal row along the top (or bottom) edge of a view, grouped into logical sections. Gives quick access to frequent commands, controls, navigation and search. Three kinds of content: the title of the current view; navigation controls (back, forward, search fields); actions or bar items (buttons, menus). A tab bar, by contrast, is only for moving between areas of the app.

Best practices:
- **Choose items deliberately to avoid overcrowding.** People must be able to tell apart and hit each item. Decide which items move into the overflow menu as the bar gets narrower. Note: macOS and iPadOS add the overflow menu themselves when items stop fitting; don't add one by hand, and avoid layouts that overflow at the default width.
- **Add a More menu to contain additional actions.** Put the less important actions there. Prefer to fit all actions in the bar; add the menu only when really needed. Figures: Notes on Mac, wide window with a More button open at the trailing side (Standard); narrow window where the system has moved items, the More button included, into the overflow menu (Compact).
- **In iPadOS and macOS, consider letting people customise the toolbar.** Useful in apps with many items, advanced features not everyone needs, or long sessions (for example a range of editing actions).
- **Reduce the use of toolbar backgrounds and tinted controls.** Custom backgrounds fight the system's background effects. Let the content layer inform the bar's colour; use a scroll-edge effect when the bar must be told apart from the content.
- **Avoid applying a similar colour to toolbar item labels and content layer backgrounds.** With bright content, keep the bar's default monochrome look.
- **Prefer standard components in a toolbar.** Standard buttons, text fields, headers and footers have corner radii concentric with the bar's corners; a custom component must match.
- **Consider temporarily hiding toolbars for a distraction-free experience.** Do it in context and always give a reliable way to bring hidden items back.

Titles:
- **Provide a useful title for each window.** It confirms location and tells several open windows apart. If a title would be redundant the area can stay empty (Notes leaves a single note untitled; separate windows get the note's first line).
- **Don't title windows with your app name.** The app name says nothing about where in the content you are.
- **Write a concise title.** A word or short phrase, under 15 characters, to leave room for controls.

Navigation:
- A toolbar with navigation controls sits at the top of a window to move through a hierarchy; it often holds a search field for quick moves between areas or items. (In iOS: navigation bar.)
- **Use the standard Back and Close buttons.** Use the standard symbols, not the words Back or Close. A custom version must look and behave the same and be used consistently. Figure: a capsule Back button with symbol plus the word Back is marked wrong; the plain circular Back symbol button is marked right.

Actions:
- **Provide actions that support the main tasks people perform.** Prioritise the most-wanted commands; sometimes those for the highest-level or most important objects.
- **Make sure the meaning of each control is clear.** Prefer simple, recognisable symbols over text, except for actions like Edit that symbols don't represent well. Figure: Filter, Delete, New as text buttons marked wrong; the same as symbols marked right.
- **Prefer system-provided symbols without borders.** The section already gives a visible container and the system draws hover and selection. Figure: Filter and More with circled symbols marked wrong; plain symbols marked right.
- **Use the prominent style for key actions such as Done or Submit.** One primary action only, on the trailing side. Figure: Filter at leading side, prominent Done at trailing side, ungrouped.

Item groupings: three locations.
- **Leading edge.** Back and the sidebar toggle at the far leading edge, then the view title, then optionally a document menu (Duplicate, Rename, Move, Export). Leading items are not customisable, so they are always there.
- **Center area.** Common controls; the title can sit here instead. Customisable; these items collapse first into the overflow menu when the window shrinks.
- **Trailing edge.** Items that must stay available, inspector buttons, an optional search field, the More menu (which also holds customisation), and the primary action such as Done. Trailing items stay visible at every window size.
- Figure: Freeform on iPad with callouts for leading, center and trailing groups. Pin items to a group and insert space between items where needed.
- **Group toolbar items logically by function and frequency of use.** (Keynote: presentation, playback, insertion groups.)
- **Group navigation controls and critical actions like Done, Close or Save in dedicated, familiar, visually distinct sections.** Figure: back, forward, tool selection and More in one trailing group marked wrong; back and forward at leading edge, tools and More at trailing edge marked right.
- **Keep consistent groupings and placement across platforms.**
- **Minimize the number of groups.** Aim for at most three.
- **Keep actions with text labels separate.** A text action next to a symbol action reads as one combined control, and adjacent text buttons run together; put fixed space between them. Figure: Edit (text) and Share (symbol) in one group marked wrong; each in its own section marked right.

Platform considerations:
- iOS: covers prioritising few items and the large title that shrinks on scroll (phone).
- iPadOS: covers combining a toolbar with a tab bar in the same top row, so main areas sit beside actions while the content keeps the full width. Bears on a desktop window: kept as a practice below.
- macOS (in full): the toolbar sits in the window frame at the top, below or merged with the title bar; window titles can sit inline with controls; toolbar items have no bezel. Figure: Finder window with callouts for toolbar and frame. **Make every toolbar item available as a command in the menu bar.** People can customise or hide the toolbar, so it can't be the only home for a command; but not every menu command deserves a toolbar item.
- visionOS: covers the toolbar at the bottom of the window, blur, no vertical toolbars, no pull-down menus there, and keeping the window at least as wide as the toolbar because there is no menu bar. The last point bears on desktop: the bar must keep essential controls reachable at any window size.
- watchOS: covers toolbar buttons in corners and scrolling toolbar buttons.

### The menu bar (https://developer.apple.com/design/human-interface-guidelines/the-menu-bar)

What it is: on Mac and iPad, the bar at the top of the screen with the app's top-level menus. People rely on it to learn what an app does and to find commands. A web or desktop app in this system has no system menu bar; the top bar carries its global role (product name, global sections, help, account).

Anatomy, in order: app name menu (a short name), File, Edit, Format, View, app-specific menus, Window, Help. macOS adds the Apple menu at the leading side and menu bar extras at the trailing side.

Best practices:
- **Support the default system-defined menus and their ordering.** People expect a familiar order; the system implements many items.
- **Always show the same set of menu items.** Showing unavailable items teaches what the app can do; disable rather than hide.
- **Represent menu item actions with familiar icons.** Same icons as the system for Copy, Share, Delete.
- **Support the keyboard shortcuts defined for the standard menu items you include.** Custom shortcuts only when needed.
- **Prefer short, one-word menu titles.** They take little space and scan easily; more than one word uses title-style capitals.

App menu: items about the app as a whole; the menu bar shows the app name in bold. Items in order: About (short name, 16 characters or fewer, no version number), Settings… (app-level only; document settings go in File), optional app-specific configuration items after Settings in the same group, Services, Hide app, Hide Others, Show All, Quit (Option turns it into Quit and Keep Windows). **Display the About menu item first,** alone in its group behind a separator.

File menu (can be renamed or dropped if the app handles no files), in order: New *Item* (name the item type), Open (ellipsis when it asks for more), Open Recent (recognisable names, no paths, most recent first, Clear Menu), Close (Option: Close All; Close Tab in tabbed windows; consider Close Window), Close Tab (Option: Close Other Tabs), Close File, Save (autosave; ask name and place for new documents; format pop-up in the Save sheet), Save All, Duplicate (Option: Save As; prefer Duplicate to Save As, Export, Copy To, Save To because it states the relation between files), Rename…, Move To…, Export As… (only for formats the app doesn't normally handle; the export does not open), Revert To, Page Setup…, Print….

Edit menu: changes to content and the Clipboard; useful even without documents. **Determine whether Find menu items belong in the Edit menu** (searching for files or objects may fit File better). Items in order: Undo and Redo (name the target: Undo Typing), Cut, Copy, Paste, Paste and Match Style, Delete (not Erase or Clear), Select All, Find submenu (Find, Find and Replace, Find Next, Find Previous, Use Selection for Find, Jump to Selection), Spelling and Grammar, Substitutions, Transformations, Speech, Start Dictation, Emoji & Symbols (the last two added by the system).

Format menu (drop it without formatted text): Font, Text submenus.

View menu: customises the look of all windows. It holds no window navigation (that is the Window menu). **Provide a View menu even if your app supports only a subset of the standard view functions.** **Ensure that each show/hide item title reflects the current state of the corresponding view** (Show Toolbar when hidden, Hide Toolbar when shown). Items: Show/Hide Tab Bar, Show All Tabs/Exit Tab Overview, Show/Hide Toolbar, Customize Toolbar, Show/Hide Sidebar, Enter/Exit Full Screen.

App-specific menus sit between View and Window.
- **Provide app-specific menus for custom commands.** People look in the menu bar for commands, especially the first time; listing them there makes them findable, gives them shortcuts and reaches Full Keyboard Access users. Leaving even rare commands out makes them hard for everyone to find.
- **As much as possible, reflect your app's hierarchy in app-specific menus.** (Mail: Mailbox, Message, Format.)
- **Aim to list app-specific menus from most to least general or commonly used.**

Window menu: navigate, organise and manage windows; not appearance or closing. **Provide a Window menu even if your app has only one window** (Minimize and Zoom for keyboard users). **Consider including menu items for showing and hiding panels.** Items: Minimize (Option: Minimize All), Zoom (not for full screen), Show Previous Tab, Show Next Tab, Move Tab to New Window, Merge All Windows, Enter/Exit Full Screen (only without a View menu), Bring All to Front (Option: Arrange in Front), open windows listed alphabetically (no panels or modal views).

Help menu: at the trailing end of the menu bar; leads to help documentation; with the Help Book format macOS puts a search field at its top. Items: Send Feedback, *App* Help, additional items behind a separator (registration, release notes). Keep the number of items small, or link to extras from inside the help.

Dynamic menu items (change with a modifier key): **Avoid making a dynamic menu item the only way to accomplish a task.** **Use dynamic menu items primarily in menu bar menus.** **Require only a single modifier key to reveal a dynamic menu item.** Tip: a menu is as wide as its widest item, dynamic items included.

Platform considerations:
- iOS, tvOS, visionOS, watchOS: not supported.
- iPadOS: covers the hidden-until-revealed, centred menu bar on iPad, keeping all functions reachable in the UI because the bar is often hidden ("avoid using the menu bar as a catch-all"), Settings for the system settings page, tabs listed in the View menu with key bindings, and submenus to save height. The point that every function must also be reachable in the app's own UI, and tabs reachable with key bindings, bears on a desktop web app with no menu bar: kept below.
- macOS (in full): the Apple menu is always first at the leading side and can't be changed. Menu bar extras appear at the trailing end when there is room. When space is short the system keeps menus and essential extras, narrows the gaps between titles and may truncate them. In full screen the menu bar hides until the pointer reaches the top edge.
  - Menu bar extras: an icon in the menu bar for app functions, present while the app runs, on the side opposite the app's menus; the system hides some when crowded. **Consider using a symbol to represent your menu bar extra** (black and clear template images the system recolours; the menu bar is 24 pt high). **Display a menu, not a popover, when people click your menu bar extra,** unless the function is too complex for a menu. **Let people, not your app, decide whether to put your menu bar extra in the menu bar** (a setting; offer it during setup). **Avoid relying on the presence of menu bar extras.** **Consider exposing app-specific functionality in other ways, too** (a Dock menu).

### Search fields (https://developer.apple.com/design/human-interface-guidelines/search-fields)

What it is: an editable text field with a search icon, a Clear button and placeholder text. Can use a scope bar and tokens to narrow the search. Where search lives differs by platform and app.

Best practices:
- **Use placeholder text to help people know what they can search for.** It states the scope and the kind of content search reaches.
- **If possible, start search immediately when a person types.** Results refine as the text gets more specific, which feels responsive.
- **Consider showing suggested search terms.** Recent searches before typing, predictions while typing.
- **Simplify search results.** Most relevant first to reduce scrolling; consider categorising them.
- **Consider letting people filter search results.** For example a scope bar in the results area.

Scope bars and tokens: a scope bar filters and adjusts the scope; a token is a selectable, editable chunk standing for a search term that filters other terms. Figure: Mail on iPhone with a scope bar (all mailboxes or current) and suggested tokens.
- **Use a scope bar to filter among clearly defined search categories.** From broad to narrow.
- **Default to a broader scope and let people refine it as they need.** The broad scope shows the full set of results first.
- **Use tokens to filter by common search terms or items.** The token's visual treatment says it is one selectable, editable item (macOS: token fields).
- **Consider pairing tokens with search suggestions.** People may not know which tokens exist.

Platform considerations:
- visionOS: none.
- iOS: covers search as a tab, in a top or bottom toolbar, or inline. The inline rules bear on desktop pages: **Place search as an inline field when its position alongside the content it searches strengthens that relationship** (local filtering versus global search); **When at the top, position an inline search field above the list it searches, and consider pinning it to the top toolbar when scrolling.**
- iPadOS, macOS (in full): keep the search experience the same on both. Figures: search field at the trailing edge of the toolbar with the word Design typed and three suggestions in a list below, on iPad and on Mac.
  - **Put a search field at the trailing side of the toolbar for many common uses.** Fits split views that search across columns (Mail, Notes, Voice Memos): people move through results while the selection stays visible; also when results show in the detail view (Freeform filters boards).
  - **Include search at the top of the sidebar when filtering content or navigation there.** (Settings.) Separates the filtered sidebar from the detail view.
  - **Include search as an item in the sidebar or tab bar when you want an area dedicated to discovery.** For rich suggestions, categories, recent searches (Music, TV); always available as people switch sections.
  - **In a search field in a dedicated area, consider immediately focusing the field when a person navigates to the area.** (Exception: iPad with only a virtual keyboard.)
  - **Account for window resizing with the placement of the search field.** The field resizes with the window; in compact sizes keep search where it is most useful (Notes and Mail move it above the list column).
- tvOS: covers the search screen and suggestions. watchOS: covers the full-screen text input.

### Searching (https://developer.apple.com/design/human-interface-guidelines/searching)

What it is: how people find content on the device, in an app, in a document. In an app people expect a search field; personalise with recent searches, suggestions, completions and corrections. Scoping and filtering by attributes (date, size, type) helps. Find-in-page for open documents. Spotlight for system-wide search.

Best practices:
- **If search is important, give it a primary position in your app or view.** (Notes: in the toolbar beside key actions; Photos and TV: a tab.)
- **Aim to make your app's content searchable through a single location.** One clear place to find anything; distinct sections may also offer a local search that filters the current view.
- **Clearly display the current scope of a search.** Placeholder text, a scope bar or a title says what is being searched (Mail always names the mailbox).
- **Provide suggestions to make searching easier.** Recent searches before typing, predictions while typing.
- **Take privacy into consideration before displaying search history.** Others may see it; give a way to clear it.

Systemwide search: make content searchable in Spotlight with metadata; define metadata for custom file types; use Spotlight for advanced file search inside the app; prefer system open and save views (built-in search); provide a Quick Look generator for custom file types. Platform-specific to Apple's system services; nothing for a web or desktop top bar beyond "content can be found from outside the product".

Platform considerations: none.

### Windows (https://developer.apple.com/design/human-interface-guidelines/windows)

What it is: a window presents the app's views; on iPadOS, macOS and visionOS it bounds the content and has frames and controls to open, close, resize and move it. Two kinds: a primary window (main navigation, content and their actions) and an auxiliary window (one task or area, no navigation elsewhere, usually a close button).

Best practices:
- **Make sure that your windows adapt fluidly to different sizes.**
- **Choose the right moment to open a new window.** Good for multitasking and keeping context (Mail's Compose); too many windows clutter and confuse; don't open new windows by default.
- **Consider providing the option to view content in a new window.** Through a context menu or the File menu.
- **Avoid creating custom window UI.** Custom frames or controls that don't match the system feel broken.
- **Use the term *window* in user-facing content.** Not scene or other terms.

Platform considerations:
- iOS, tvOS, watchOS: not supported.
- iPadOS: covers full-screen and windowed modes, gestures to open a new window. **Make sure window controls don't overlap toolbar items**: in windowed mode the window controls sit at the leading edge of the toolbar, so move leading buttons inward. Bears on any bar whose leading edge may be covered: kept as a practice.
- macOS (in full): people run many apps and switch, move, resize and minimise windows constantly.
  - Anatomy: a frame and a body area. Drag the frame to move; drag edges to resize. The frame sits above the body and can hold window controls and a toolbar; rarely a bottom bar below the body.
  - States: Main (the frontmost window of the app, one per app), Key (the active window that takes input, one on screen; a panel can be key instead), Inactive (not in the foreground). The system styles them differently: the key window's close, minimise and zoom buttons are coloured, others grey; inactive windows lose vibrancy and look farther away. Figure: a stack of inactive, main and key windows. Note: some panels become key only when their title bar or a text field is clicked.
  - **Make sure custom windows use the system-defined appearances.** People rely on the differences to know which window takes input.
  - **Avoid putting critical information or actions in a bottom bar,** because a moved window often hides its bottom edge. Use it only for a little information about the window's content or selection (Finder's status bar: item count, selected count, free space); for more, use an inspector at the trailing side.
- visionOS: covers windows and volumes in space, glass, the 1280×720 pt default size, minimum and maximum sizes, ornaments. The minimum-size rule (set one so UI elements never overlap) bears on a desktop window: kept below.

### Offering help (https://developer.apple.com/design/human-interface-guidelines/offering-help)

What it is: contextual help when the experience alone is not enough.

Best practices:
- **Let your app's tasks inform the types of help people might need.** Inline descriptions for one- or two-step tasks; tutorials for complex goals. Tie help to the task at hand and make it easy to dismiss or skip.
- **Use relevant and consistent language and images in your help content.** Match the current input device and the platform's terms (click on Mac, not tap).
- **Make sure all help content is inclusive.**
- **Avoid bloating your help content by explaining how standard components or patterns work.** Describe what the element does in this app; for unusual controls orient quickly, preferring graphics or animation.

Creating tips (small transient views that teach a feature):
- **Use the most appropriate tip type.** Popover tip keeps the content flow; inline tip keeps surrounding information visible; annotation style points at an element, hint style is not tied to one. Figures: popover, annotation and hint tips on iPhone.
- **Use tips for simple features.** More than three actions is too complex for a tip.
- **Make tips short, actionable and engaging.** One or two sentences, direct, no promotion or unrelated features.
- **Define rules to help ensure your tips reach the intended audience.** Eligibility rules; space tips out, for example once every 24 hours.
- **If there's an image or symbol people associate with the feature, consider including it, and prefer the filled variant.** Figure: outline star marked wrong, filled star marked right. Don't repeat the image when the tip points straight at it: figure with a star in both tip and UI marked wrong, text-only tip marked right.
- **Use buttons to direct people to information or options.** To settings or to further resources.

Platform considerations: iOS, iPadOS, tvOS, watchOS none. macOS, visionOS (in full): a tooltip (help tag) is a small transient view describing a control, shown when the pointer rests on it. Figure: Finder toolbar Back button with the tooltip "See folders you viewed previously".
- **Describe only the control that people indicate interest in.**
- **Explain the action or task the control initiates.** Start with a verb ("Restore default settings").
- **In general, avoid repeating a control's name in its tooltip.**
- **Be brief.** At most 60 to 75 characters; fragments, no articles; a control that needs a lot of text needs a simpler design.
- **Use sentence case.** Omit end punctuation on full sentences unless the app's style needs it.
- **Consider offering context-sensitive tooltips.** Different text per state.

### Managing accounts (https://developer.apple.com/design/human-interface-guidelines/managing-accounts)

What it is: accounts let people reach their content and personal details; ask for one only when core functions need it.

Best practices:
- **Explain the benefits of creating an account and how to sign up.** A brief, friendly note in the sign-in view.
- **Delay sign-in for as long as possible.** Let people see what the product does first.
- **Prefer a passkey (or Sign in with Apple); with passwords, require two-factor authentication.**
- **Always identify the authentication method you offer.** "Sign in with Face ID", not "Sign in".
- **Refer only to authentication methods that are available in the current context.**
- **Avoid an app-specific setting for opting in to biometric authentication.**
- **Avoid using the term passcode for account authentication.**

Deleting accounts: if people can create an account they must be able to delete it, not just deactivate it; follow legal requirements and explain any data that must be kept.
- **Provide a clear way to initiate account deletion within your app.** Or a direct, easy-to-find link to the page that does it.
- **Provide a consistent account-deletion experience in the app and on the website.**
- **Consider letting people schedule account deletion,** and offer immediate deletion too.
- **Tell people when account deletion will complete, and notify them when it's finished.**
- **If you support in-app purchases, explain billing and cancellation on deletion.**

TV provider accounts: avoid sign-out when signed in at system level; never send people to privacy controls to sign out. Platform considerations: tvOS covers signing in from another device, shared profiles, minimal data entry; watchOS covers iCloud Keychain. None bear on the top bar.

Bearing on the top bar: the account entry point at the right end of the bar is where sign in, the account's details, sign out and the way to delete the account are reached.

## Material 3

Layout of the Material pages: each component has four tabs. Overview: bullet summary, a numbered variants figure, availability table, "Expressive update" and "Differences from M2" notes with before and after figures. Specs: variants and configuration tables, token tables (not captured in the text), numbered anatomy figures, colour-role figures with numbered roles, state figures, measurement figures and tables. Guidelines: usage, anatomy part by part, adaptive design, behaviour, each with Do, Don't and Caution figures with one-line captions. Accessibility: use cases, interaction and style (touch, cursor, keyboard), initial focus, keyboard table, labelling.

### App bars: overview (https://m3.material.io/components/app-bars/overview)

- At the top of the screen to help people move through a product. Describes the current page and gives 1 to 2 essential actions; shows labels and page navigation controls (page actions in quantity go to a toolbar).
- Four variants, numbered in the figure: 1 Search app bar, 2 Small, 3 Medium flexible, 4 Large flexible. (Medium and large flexible: see page-header.md.)
- On scroll, a fill colour separates the bar from the body.
- Can animate on and off screen together with another bar of controls, such as a row of chips.
- Update notes: renamed from "top app bar" to "app bar"; search app bar added (icons inside and outside the search bar, centred text, opens the search view); small app bar gains subtitle, centred text and room for images and filled buttons.
- Differences from M2: new colour mappings; on scroll, no drop shadow but a colour fill; larger default text; smaller default height. Figures: M2 bar raised with elevation and shadow; M3 bar separated by a subtle colour fill on scroll.

### App bars: specs (https://m3.material.io/components/app-bars/specs)

- Variants table: search app bar (new), small, center-aligned merged into small (centred-text configuration), medium and large baseline not recommended.
- Configuration: text alignment, leading edge (default) or centred.
- Token tables are not in the text; the search app bar uses the search component tokens.
- Anatomy (numbered): 1 Container, 2 Leading button, 3 Trailing elements, 4 Headline, 5 Subtitle. Can be customised with an image or logo, a subtitle, a filled icon button. **Avoid customising the size of the heading and subtitle, or adding too many actions.** Figure: bars with a logo, with a subtitle, with a filled icon button.
- Search app bar anatomy (numbered): 1 Container, 2 Leading icon button, 3 Hinted search text, 4 Trailing icon or avatar, 5 Search container. Trailing actions can sit inside and outside the search bar; selecting the search bar opens the search view. Layout figure: 1 a leading and a trailing element outside search; 2 leading, one trailing inside search, one trailing outside; 3 leading and two trailing outside.
- Image: can sit in the bar; in small bars it can replace the label text.
- Filled trailing icon button: the trailing icon buttons can be replaced by a single filled (primary or tonal) icon button, default or wide.
- Subtitle: see page-header.md (small, medium and large with and without subtitle).
- Colour: all app bars share roles. Small bar figure: 1 Surface, 2 On surface, 3 On surface variant, 4 On surface, 5 On surface variant, 6 Surface container (on scroll). Search app bar figure: 1 Surface, 2 to 4 On surface variant, 5 and 6 Surface container, 7 Surface container highest.
- Scroll states figure: 1 Flat, 2 On scroll; the bar changes colour on scroll, the search bar can too.
- Measurements: figures only for search, small, medium flexible and large flexible bars; no numbers in the text.
- Baseline medium and large: see page-header.md.

### App bars: guidelines (https://m3.material.io/components/app-bars/guidelines)

Usage:
- Bars show page information, key actions and navigation actions like Back or Menu. Content and actions should be specific to the page, but may include global controls such as search or notifications.
- **App bars should only have one action, two if necessary.** The primary action alters or exits the whole page (Send, Save, Edit). Many actions go in a toolbar. **Avoid placing an overflow menu in the app bar when possible.**
- To boost a primary action, make the icon button filled or tonal, possibly wide. **Avoid using multiple filled or tonal buttons.** Do: one filled or tonal button for the important action. Don't: two filled or tonal buttons side by side.
- Variants and when: search app bar on home pages when search is key; small in dense layouts or when scrolled; medium flexible for a larger headline, collapses to small on scroll; large flexible to stress the headline. Baseline medium and large: replace with the flexible ones.

Search app bar:
- An emphasised entry point that opens the search view; it has a search field instead of heading text.
- **Search bars should always include the word Search**: "Search", "Search inbox" (an area), "Search Photos" (the product). Capitalisation can vary by product.
- Buttons: besides a trailing avatar, up to two trailing icons on mobile, inside or outside the search bar; most used on the left, least used on the right.
- The leading element can be the product's logo, decorative or acting (return to or refresh the home screen). **Avoid using a logo to open an expanded navigation rail.**
- **Don't use more than two trailing icon buttons with an avatar**; more actions go in a toolbar. Don't: three icons and an avatar.
- Large screens: the bar adapts to width; up to four trailing icons on larger screens. Figure: four actions on a large screen.
- Alternate colours: the search container uses surface container by default; on a darker background use a lighter one such as surface bright. Search text and container need at least 3:1 contrast.

Anatomy (numbered): 1 Container, 2 Headline, 3 Trailing icons, 4 Subtitle, 5 Leading button.
- Container: holds everything at the top of the screen. **Avoid changing the position or shape of the container.** Do: straight corners. Don't: curved corners, which imply the container expands on interaction.
- **Always use the default height of the app bar, and make it span the full width of the window.** Do: default height, chosen for readability. Don't: a bar shorter than its default height.
- Logos: image logos for brand identity; high quality, pertinent, not disrupting function. They can replace all text in small bars and sit above the text in others.
- Leading button: for navigating the product; usually a menu icon (opens a modal expanded navigation rail) or a back arrow. Figure: leading Back button.
- Headline: describes the current page, section or product; brief enough to fit; don't truncate it; small bars don't wrap (more in page-header.md). Typography per variant: search Body large, small Title large (medium and large in page-header.md).
- Trailing icon buttons: up to two after the headline, at the trailing edge; most-used closest to the leading edge. **Avoid using these buttons to open a menu with more actions**; use a toolbar. With a filled or tonal style, only one icon button. Prefer filled icons for visibility; outlined icons for unselected toggle buttons. Do: filled save and download icons. Caution: outlined icons, allowed as needed or for toggles.

Adaptive design:
- Resizing: the container's width follows the window; it always spans 100% of the window width. At smaller breakpoints trailing actions can collapse into an overflow menu and come back at larger sizes.
- The search container fills 100% of the space between leading and trailing elements until it reaches 312dp, then grows only to fill 50% of that space.
- Presentation: mirrored for right-to-left languages (figure: Hebrew).

Behaviour:
- Scrolling: the bar starts the same colour as the background and fills with a contrasting colour on scroll. It can stay on screen or hide and reappear on scroll.
- Option: a transparent container on scroll, buttons floating above content; then icon buttons need a container fill; consider narrow icon buttons for actions like Back.
- Selecting the search bar opens the search view.
- Medium and large flexible bars can compress into small ones on scroll and stay small until the page is back at the top. **Don't transform app bars into a search app bar.**
- The bar can hide when scrolling one way and reveal when scrolling back.

### App bars: accessibility (https://m3.material.io/components/app-bars/accessibility)

- Use cases: with assistive technology people can tell which page they are on, take actions or move to a new destination, and keep access to bar actions while content scrolls.
- Interaction: touch shows a ripple; cursor hover shows a hover state, click a ripple; keyboard or switch shows a focus indicator, then selection acts. Interactive elements have focus rings.
- Initial focus lands on the leading button, the first interactive element. Tab moves through items; Space or Enter activates.
- Colour: on search app bars use the default roles (search container surface container, search label on surface variant); on darker backgrounds use surface bright; any other mapping needs 3:1 between text and container. Do: default dark text on a light container, at least 3:1. Don't: custom light text on a light container.
- Keyboard table: Tab moves focus to the next element; Space or Enter activates.
- Labelling: the title's accessibility label is the title text, with added context if needed; screen readers read the text then the role (figure: headline with role "Title"). An icon button is labelled with the action it takes, like "View on map" (role "Button").

### Toolbars: overview (https://m3.material.io/components/toolbars/overview)

- Toolbars show frequently used actions relevant to the current page. Two variants: docked and floating. A vibrant colour style for more emphasis. Can hold buttons, icon buttons, text fields; can be paired with a FAB. Don't show at the same time as a navigation bar.
- The bottom app bar is replaced by the docked toolbar (shorter, standard or vibrant, more layout options). The floating toolbar: horizontal or vertical, standard or vibrant, many elements, pairs with a FAB. Figure: 1 floating vibrant with FAB, 2 docked with embedded primary action.
- Differences from M2: new colours; no shadow; taller container that contains the FAB (M2 had 8dp elevation).

### Toolbars: specs (https://m3.material.io/components/toolbars/specs)

- Variants: 1 Docked toolbar, 2 Floating toolbar; bottom app bar not recommended.
- Configurations: colour standard (default) or vibrant; floating layout horizontal (default) or vertical; with FAB.
- Anatomy (numbered): 1 Container, 2 Placed components. Flexibility and slots: a container with slots; the usual elements are icon buttons, buttons and text fields. Figure: a toolbar with 5 slots.
- Colour, standard: 1 Surface container, 2 Filled button (Primary, On primary), 3 Toggle tonal button (Secondary container, On secondary container), 4 Standard button (Primary). Vibrant: 1 Primary container, 2 Filled button, 3 Toggle tonal (Surface container, On surface), 4 Standard button (On primary container).
- Measurements: all toolbars are 64dp high, items centred vertically, equal padding between items, minimum outside padding 16dp. Docked: default margins and padding, and with leading, middle and trailing content; layouts left and right aligned, or centred with 8dp between items. Floating: padding, size and margin figures.
- Bottom app bar (baseline): container only, surface container colour, layouts with and without a FAB.

### Toolbars: guidelines (https://m3.material.io/components/toolbars/guidelines)

Usage:
- Actions related to the current page; can hold many actions and show more in larger windows.
- Docked toolbar spans the full window width and suits global actions that stay the same across pages. Floating toolbar floats above the body for contextual actions.
- When actions don't fit, add a menu. Figure: a toolbar action opening a menu.
- Colour: standard is low emphasis, keeping attention on content; vibrant is high emphasis and can signal a temporary mode such as editing. Other colour roles can raise or lower emphasis.
- Toolbars and navigation bars both sit at the bottom on mobile, so not at once; navigation bar on primary pages, toolbar on later pages. Floating toolbars can act as tabs between related pages. Do: keep navigation distinct, a toolbar for local navigation on one page. Don't: a navigation bar and a toolbar with navigation at the same time. Consider the app's hierarchy; avoid redundant or confusing navigation combinations in the same view.

Anatomy (numbered): 1 Container, 2 Elements.
- The docked container spans the full window width. **Avoid applying rounded corners to the container,** which imply it expands or changes. Do: straight corners. Don't: modify the container shape.
- At least 16dp padding at the leading and trailing edges; arrange controls freely; 32dp between items is the default.
- **All elements need a minimum 48×48dp target area.**
- **Be cautious of including too many controls.** Don't: overwhelm people with too many controls.
- The floating container must be fully on screen; more actions go in an overflow menu. Do: the most essential actions on screen. Don't: a floating toolbar past the edge of the window or pane.
- Elevation: floating toolbars are raised by default; remove it over visually distinct content.
- Slots hold buttons, icon buttons, images, text fields or custom components. Icon buttons give an even hierarchy; one filled icon button adds emphasis to one action. **Avoid emphasising more than one action at a time.** Ways to add emphasis: icon button colour styles (filled, tonal, standard), custom colour roles on one action, wide and narrow icon buttons, pairing with a FAB. Don't: a button and a FAB both bold and primary. Don't: mix too many different controls; a consistent control design keeps things clear. Don't: square filled icon buttons in the rounded floating toolbar (square is fine in docked).
- Floating toolbar with FAB: the FAB carries the highest-priority action.

Position and orientation: docked only at the bottom (not with a navigation bar); floating horizontal at least 16dp from the window edge; vertical at least 24dp margin, not with wide icon buttons, opposite the navigation rail (use the rail's centred configuration).

Adaptive design: docked spans 100% width; evenly spaced in compact windows; centred, or key action centred with others at the edges, in medium and larger. On web and large screens the docked toolbar can be rounded and placed elsewhere; dividers can organise many items; shrink height and use extra small buttons only when height is limited (figure: 15 text-editing actions with dividers). Floating: as big as needed up to the 16dp margin; overflow menu in the trailing slot; width can be capped. Don't: extra space beyond the needed items. Caution: vertical toolbars can cover content in compact windows. Several toolbars with different styles can separate kinds of actions in large windows; not in compact windows. Trailing actions collapse into an overflow menu at small sizes. RTL: mirror icons and text direction; flip the action order when it matters (Next stays on the trailing edge).

Behaviour: docked can stay or animate off screen on scroll; floating can stay, animate off, or collapse to one action. Don't both collapse and move off screen.

### Toolbars: accessibility (https://m3.material.io/components/toolbars/accessibility)

- Use cases: navigate and activate every action; choose a destination from a menu; activate a back button; keep access when content scrolls or the bar collapses.
- The toolbar itself has no interaction; its elements do. Touch ripple; cursor hover state and click ripple.
- Initial focus on the first interactive element; Tab through the rest. Keyboard: Tab or Arrows move between elements; Space or Enter activates.
- **On web, the toolbar container has the toolbar role**; on mobile a generic container. Every action follows its own accessibility guidelines.

### Search: overview (https://m3.material.io/components/search/overview)

- Search navigates a product by query. A search bar can have a leading search icon, hinted text and optional trailing icons; it can suggest keywords as people type; it shows suggestions or results in a list. Use a search app bar for an emphasised, global entry point.
- Update notes: search bar and search view are now one component, "search"; styles contained (recommended) or divided; gaps can group results; the bar grows wider when focused.
- Differences from M2: new colours, lower elevation and no shadow; formerly "open search bar"; two variants, search bar and search view. Figures: M2 square and elevated; M3 rounded, tonal surface.

### Search: specs (https://m3.material.io/components/search/specs)

- Variant: search; results appear in a list below the bar.
- Styles: contained (filled container separating bar from list; rounded) and divided (baseline; a divider separates bar and results). Layouts: full-screen and docked. Figures for each combination.
- Token tables not in the text (search bar set for the unfocused bar; search view set for the rest).
- Anatomy (numbered): 1 Search bar container, 2 Leading icon, 3 Supporting text, 4 Trailing icon and avatar (optional), 5 Input text, 6 Container for suggestions or results (empty by default; filled with the list component). Examples: with avatar; one trailing icon button; two; trailing icon button and avatar.
- Colour, full-screen: 1 Surface container low, 2 and 3 On surface variant, 4 Surface container high, 5 On surface variant, 6 On surface. Docked: 1 Surface container high, 2 and 3 On surface variant, 4 Surface container high, 5 On surface variant, 6 On surface.
- States, bar and results: Enabled, Hovered, Focused, Pressed (ripple).
- Measurements, search bar: width min 360dp, max 720dp; height 56dp; label start-aligned; leading and trailing padding 24dp unfocused, 12dp focused; 4dp between leading icon and label and between label and trailing icon (from the tap target); avatar 30dp. The bar expands when focused: margins change from 24dp to 12dp.
- Focused, contained: full-screen container full width and height; docked container width 360 to 720dp, height min 240dp, max two thirds of screen height; bar 56dp; padding 16dp each side; 4dp icon-to-label. Divided style: figures only.

### Search: guidelines (https://m3.material.io/components/search/guidelines)

Usage:
- Search helps people find information quickly; use it in products with many items, such as files or messages.
- Entry points, easy to find: search bar to search one view ("Search your messages"); search app bar when search is the primary, global function; search icon button when search is secondary. Figures: bar below a title for specific content; persistent search app bar for global search; icon button when secondary.
- Focused search: suggestions before typing; results while typing or after running; elements keep their own states. Can be a standalone destination from a navigation bar.
- Suggestions and results are lists; add variety: leading icons, category labels (Recent, Contacts, Suggestions), avatars or high-priority items, filter chips. Use a gap to separate groups.

Placement: usually at the top of the screen; position depends on whether search is primary or secondary. Figures: bar as the focus of a page under a headline; bar at the top of the content; search as a secondary icon. Focused layouts: docked opens a list below the bar with a scrim over the main content; full-screen fills the screen. Figures: docked on tablet, full-screen on mobile.

Anatomy (numbered as specs). Container: the contained style keeps the same shape focused and unfocused; don't change the behaviour; margins 24dp unfocused, 12dp focused; divided style uses a divider. Figure: rounded corners persist. Colour: surface container high on white or tonal surface backgrounds. Caution: surface container high on a surface container background blends in; use roles more than one step apart.
- Leading icon: a navigational icon button (menu or arrow) or a non-functional search icon.
- Trailing icons: one or two; can be voice search, a separate high-level action (location, profile), an overflow menu, or a decorative search icon. Use at most two; an avatar with at most one other. Focused search can show a clear (x) icon to remove the input.
- Hinted text: a short description of what can be searched ("Search replies"). Input text replaces the hint as people type.

Adaptive design: the bar stays close to the searchable content, stays in its pane and scales in width; internal elements anchor left and right. Focused: docked layout for medium and expanded windows (600dp and wider, desktop included); full-screen for compact. Results swap from full-screen in compact to docked in larger breakpoints.

Behaviour:
- Selecting the bar focuses search: historical suggestions before typing, suggestions or results while typing, or nothing until a query runs. The back icon releases focus, dismisses suggestions and results and restores the bar.
- Scroll: the bar can scroll away and reappear when scrolling back, or stay fixed at the top.
- Running a search: type and press Enter, or pick a suggestion or result. Results appear in a list below the bar and scroll beneath it. Focused search needs a clear status indicator that it is searching (a search icon or a Results label). Figure: "Quick results" label. After a query the input text stays visible but not focused.
- Predictive back (Android): out of scope.

### Search: accessibility (https://m3.material.io/components/search/accessibility)

- Use cases: reach and focus the bar; read the hint or a persistent label; type and complete a search; move through suggestions and results; clear the input.
- Autosuggest: the screen reader must announce when suggestions and results appear.
- Initial focus lands on the first interactive element, often a leading icon button or the text field; without a leading icon, the text field.
- Keyboard: Tab or Shift+Tab between elements; Space or Enter activates the field for input; Arrows move between result items.
- Labelling: the hinted search text is the accessibility label; role text field (Android) or search field (iOS). Icon buttons have labels. Results are lists and are announced as lists; follow list accessibility.

## Where they agree

- The bar spans the full width of the window, keeps its height and has square (not rounded) corners.
- Few items: Apple aims for at most three groups and warns against crowding; Material allows one or two actions in an app bar and two to four trailing icons in a search app bar.
- One emphasised action at most, on the trailing side.
- Search lives at the trailing side of the bar (Apple) or as the bar's centre element (Material search app bar) and is the one global entry point; the placeholder names what is searched.
- Suggestions before and while typing; results in a list below the field; clear button to empty it.
- Trailing items that don't fit collapse into an overflow menu; leading items stay.
- Icon buttons get clear names; tooltips or labels say the action.
- Keyboard: every item reachable with Tab, activated with Enter or Space, focus visible.
- The bar separates from content on scroll without a drop shadow.
- Layout mirrors for right-to-left languages.

## Where they differ

- Search field width: Apple lets the field resize with the window at the trailing side; Material fills the space between elements up to 312dp then 50%, min 360dp, max 720dp, 56dp high. This system follows Apple: a fixed field at the trailing group (`--size-top-search`, 240 px at 1440).
- Search results: Apple shows suggestions in a list under the field and results in the content area; Material opens a search view (docked list with a scrim, or full screen). This system follows Apple: suggestions drop below the field; results open as a page of their own.
- Titles: Apple says don't title a window with the app name and keep the bar's title the view's; Material lets the headline name the product. This system follows Apple in spirit: the top bar shows the product name as the brand only, and the page title lives in the page header.
- Separation on scroll: Apple uses a scroll-edge effect and discourages custom backgrounds; Material fills the bar with surface container on scroll. This system follows Apple: the bar keeps its surface and its 1 px lower rule at all times.
- Leading element: Apple puts Back and the sidebar toggle at the leading edge; Material a menu or back button, or the product logo. This system follows Apple's grouping, with the mark and product name as the leading group (no back button in a web product with browser history).
- Primary action in the bar: Apple allows one prominent action (Done); Material one filled icon button. This system follows Apple but the top bar has no page action at all; page actions go in the page header.

## Source rules, word for word

Every rule on the source pages this note carries, in the source's own words: each Apple paragraph that opens with a bold rule, and each Material do, don't and caution caption. After each, the rows of the "For this system" table that decide it. `check.py --live` reads the pages again and fails a rule that is missing here or has no row.

### Toolbars (https://developer.apple.com/design/human-interface-guidelines/toolbars)

Best practices:

- **Choose items deliberately to avoid overcrowding.** → 02
- **Add a More menu to contain additional actions.** → 04
- **In iPadOS and macOS apps, consider letting people customize the toolbar to include their most common items.** → 05
- **Reduce the use of toolbar backgrounds and tinted controls.** → 06
- **Avoid applying a similar color to toolbar item labels and content layer backgrounds.** → 07
- **Prefer using standard components in a toolbar.** → 08
- **Consider temporarily hiding toolbars for a distraction-free experience.** → 09

Titles:

- **Provide a useful title for each window.** → 10
- **Don’t title windows with your app name.** → 11
- **Write a concise title.** → 12

Navigation:

- **Use the standard Back and Close buttons.** → 13, 14

Actions:

- **Provide actions that support the main tasks people perform.** → 15
- **Make sure the meaning of each control is clear.** → 16
- **Prefer system-provided symbols without borders.** → 17
- **Use the .prominent style for key actions such as Done or Submit.** → 18

Item groupings:

- **Leading edge.** → 19, 20
- **Center area.** → 19
- **Trailing edge.** → 21
- **Group toolbar items logically by function and frequency of use.** → 22
- **Group navigation controls and critical actions like Done, Close, or Save in dedicated, familiar, and visually distinct sections.** → 23
- **Keep consistent groupings and placement across platforms.** → 24
- **Minimize the number of groups.** → 25
- **Keep actions with text labels separate.** → 26

Platform considerations > iOS:

- **Prioritize only the most important items for inclusion in the main toolbar area.** → 131
- **Use a large title to help people stay oriented as they navigate and scroll.** → 131

Platform considerations > iPadOS:

- **Consider combining a toolbar with a tab bar.** → 27

Platform considerations > macOS:

- **Make every toolbar item available as a command in the menu bar.** → 28

Platform considerations > visionOS:

- **Prefer using a system-provided toolbar.** → 132
- **Avoid creating a vertical toolbar.** → 132
- **Try to prevent windows from resizing below the width of the toolbar.** → 68
- **If your app can enter a modal state, consider offering contextually relevant toolbar controls.** → 132
- **Avoid using a pull-down menu in a toolbar.** → 132

Platform considerations > watchOS:

- **Use a scrolling toolbar button for an important action that isn’t a primary app function.** → 133

### The menu bar (https://developer.apple.com/design/human-interface-guidelines/the-menu-bar)

Best practices:

- **Support the default system-defined menus and their ordering.** → 134
- **Always show the same set of menu items.** → 30
- **Represent menu item actions with familiar icons.** → 31
- **Support the keyboard shortcuts defined for the standard menu items you include.** → 32
- **Prefer short, one-word menu titles.** → 33

App menu:

- **Display the About menu item first.** → 35

Edit menu:

- **Determine whether Find menu items belong in the Edit menu.** → 55, 60

View menu:

- **Provide a View menu even if your app supports only a subset of the standard view functions.** → 135
- **Ensure that each show/hide item title reflects the current state of the corresponding view.** → 38

App-specific menus:

- **Provide app-specific menus for custom commands.** → 136
- **As much as possible, reflect your app’s hierarchy in app-specific menus.** → 37
- **Aim to list app-specific menus in order from most to least general or commonly used.** → 37

Window menu:

- **Provide a Window menu even if your app has only one window.** → 137
- **Consider including menu items for showing and hiding panels.** → 137

Dynamic menu items:

- **Avoid making a dynamic menu item the only way to accomplish a task.** → 41
- **Use dynamic menu items primarily in menu bar menus.** → 41
- **Require only a single modifier key to reveal a dynamic menu item.** → 41

Platform considerations > iPadOS:

- **Because the menu bar is often hidden when running an app full screen, ensure that people can access all of your app’s functions through its UI.** → 28
- **Reserve the YourAppName > Settings menu item for opening your app’s page in iPadOS Settings.** → 138
- **For apps with tab-style navigation, consider adding each tab as a menu item in the View menu.** → 32
- **Consider grouping menu items into submenus to conserve vertical space.** → 138

Platform considerations > macOS:

- **Consider using a symbol to represent your menu bar extra.** → 46
- **Display a menu — not a popover — when people click your menu bar extra.** → 44
- **Let people — not your app — decide whether to put your menu bar extra in the menu bar.** → 45
- **Avoid relying on the presence of menu bar extras.** → 45
- **Consider exposing app-specific functionality in other ways, too.** → 28

### Search fields (https://developer.apple.com/design/human-interface-guidelines/search-fields)

Best practices:

- **Use placeholder text to help people know what they can search for.** → 48
- **If possible, start search immediately when a person types.** → 49
- **Consider showing suggested search terms.** → 50
- **Simplify search results.** → 51
- **Consider letting people filter search results.** → 52

Scope bars and tokens:

- **Use a scope bar to filter among clearly defined search categories.** → 52
- **Default to a broader scope and let people refine it as they need.** → 53
- **Use tokens to filter by common search terms or items.** → 54
- **Consider pairing tokens with search suggestions.** → 54

Platform considerations > iOS:

- **Standard tab.** → 139
- **Button appearance.** → 139
- **Choose the standard tab style to provide suggestions, promote discovery, and encourage exploration.** → 139
- **Choose the button appearance to help people quickly find what they need.** → 139
- **Place search at the bottom if there’s room.** → 139
- **Place search at the top when itʼs important to defer to content at the bottom of the screen, or thereʼs no bottom toolbar.** → 139
- **Place search as an inline field when its position alongside the content it searches strengthens that relationship.** → 55
- **When at the top, position an inline search field above the list it searches, and consider pinning it to the top toolbar when scrolling.** → 55

Platform considerations > iPadOS, macOS:

- **Put a search field at the trailing side of the toolbar for many common uses.** → 56
- **Include search at the top of the sidebar when filtering content or navigation there.** → 55
- **Include search as an item in the sidebar or tab bar when you want an area dedicated to discovery.** → 141
- **In a search field in a dedicated area, consider immediately focusing the field when a person navigates to the area to help them search faster and locate the field more easily.** → 57
- **Account for window resizing with the placement of the search field.** → 58

Platform considerations > tvOS:

- **Provide suggestions to make searching easier.** → 140

### Searching (https://developer.apple.com/design/human-interface-guidelines/searching)

Best practices:

- **If search is important, give it a primary position in your app or view.** → 59
- **Aim to make your app’s content searchable through a single location.** → 60
- **Clearly display the current scope of a search.** → 61
- **Provide suggestions to make searching easier.** → 50
- **Take privacy into consideration before displaying search history.** → 62

Systemwide search:

- **Make your app’s content searchable in Spotlight.** → 142
- **Define metadata for custom file types you handle.** → 142
- **Use Spotlight to offer advanced file-search capabilities within the context of your app.** → 142
- **Prefer using the system-provided open and save views.** → 142
- **Implement a Quick Look generator if your app produces custom file types.** → 142

### Offering help (https://developer.apple.com/design/human-interface-guidelines/offering-help)

Best practices:

- **Let your app’s tasks inform the types of help people might need.** → 69
- **Use relevant and consistent language and images in your help content.** → 143
- **Make sure all help content is inclusive.** → 144
- **Avoid bloating your help content by explaining how standard components or patterns work.** → 70

Creating tips:

- **Use the most appropriate tip type for your app’s user interface.** → 145
- **Use tips for simple features.** → 145
- **Make tips short, actionable, and engaging.** → 145
- **Define rules to help ensure your tips reach the intended audience.** → 145
- **If there’s an image or symbol that people associate with the feature, consider including it in the tip, and prefer the filled variant.** → 146
- **Use buttons to direct people to information or options.** → 145

Platform considerations > macOS, visionOS:

- **Describe only the control that people indicate interest in.** → 71
- **Explain the action or task the control initiates.** → 71
- **In general, avoid repeating a control’s name in its tooltip.** → 71
- **Be brief.** → 71
- **Use sentence case.** → 71
- **Consider offering context-sensitive tooltips.** → 72

### Managing accounts (https://developer.apple.com/design/human-interface-guidelines/managing-accounts)

Best practices:

- **Explain the benefits of creating an account and how to sign up.** → 73
- **Delay sign-in for as long as possible.** → 73
- **If you don’t use Sign in with Apple in your iOS, iPadOS, macOS, or visionOS app, prefer using a passkey.** → 147
- **Always identify the authentication method you offer.** → 74
- **Refer only to authentication methods that are available in the current context.** → 74
- **In general, avoid offering an app-specific setting for opting in to biometric authentication.** → 148
- **Avoid using the term passcode to refer to account authentication.** → 148

Deleting accounts:

- **Provide a clear way to initiate account deletion within your app or game.** → 75
- **Provide a consistent account-deletion experience whether people perform it within your app or game or on the website.** → 149
- **Consider letting people schedule account deletion to occur in the future.** → 149
- **Tell people when account deletion will complete, and notify them when it’s finished.** → 149
- **If you support in-app purchases, help people understand how billing and cancellation work when they delete their account.** → 150

TV provider accounts:

- **Avoid displaying a sign-out option when people are signed in at the system level.** → 151
- **Never instruct people to sign out by adjusting privacy controls.** → 151

Platform considerations > tvOS:

- **Prefer letting people use another device to sign up or authenticate.** → 151
- **When people are signed in to a shared account, avoid asking them to choose their profile every time they become the current user.** → 151
- **Minimize data entry.** → 151

### Top app bar: accessibility (https://m3.material.io/components/app-bars/accessibility)

- Do: Make sure search bars and their labels have at least 3:1 contrast. Use the default colors when possible. → 88
- Don't: Avoid using custom color roles for the search bar container and search label text. If custom roles are necessary, make sure they have contrast of at least 3:1. → 88

### Top app bar: guidelines (https://m3.material.io/components/app-bars/guidelines)

- Do: Use a filled or tonal button for important actions → 18
- Don't: Don’t put multiple filled or tonal buttons in the app bar → 18
- Don't: Don’t use three icons and an avatar in a search app bar → 84
- Do: Use straight corners for app bars → 89
- Don't: Don’t use curved shapes. This implies that the container can expand upon interaction. → 89
- Do: Default heights were chosen to ensure readability of on-screen elements → 90
- Don't: Don't make an app bar shorter than its default height → 90
- Do: If headline text is long, use a medium flexible or large flexible app bar and wrap the headline to two lines maximum → 152
- Don't: Don’t wrap text in a small app bar → 152
- Do: Use filled icons for clear, visible actions → 95
- Caution: Outlined icons can be used as needed, or when using toggle buttons → 95

### Toolbars: guidelines (https://m3.material.io/components/toolbars/guidelines)

- Do: Keep navigation distinct, and use a toolbar to display local navigation on a specific page → 112
- Don't: Don’t show a navigation bar and a toolbar with navigation controls at the same time → 112
- Do: Use straight corners for docked toolbars → 89
- Don't: Avoid modifying the container shape → 89
- Don't: Don’t overwhelm people with too many controls → 02
- Do: Choose the most essential actions to show on screen by default → 02
- Don't: Floating toolbars shouldn’t exceed the edge of the window or pane → 153
- Don't: Don’t emphasize multiple buttons with bold, primary colors, such as a button and FAB together. Emphasize one action at a time. → 111
- Don't: Avoid mixing too many different controls in the same toolbar. A consistent control design keeps things clear. → 111
- Don't: Don’t use square filled icon buttons in floating toolbars → 153
- Don't: Using wide buttons with vertical toolbars can unnecessarily widen toolbar containers and hide other UI elements → 153
- Don't: Don’t add extra space to a toolbar beyond its necessary items → 153
- Caution: Vertical toolbars can cover important content in compact windows → 153
- Don't: Avoid using multiple toolbars in smaller windows → 154
- Don't: Toolbars shouldn't both collapse and transition off page → 98

### Search: guidelines (https://m3.material.io/components/search/guidelines)

- Caution: Using a **surface container high** color on a **surface container** background reduces contrast and may affect accessibility → 88

## Page sections

Source page format: Material splits app bars, toolbars and search each into four tabs: overview (summary bullets, numbered variants figure), specs (variant and configuration tables, numbered anatomy and colour-role figures, state figures, measurement figures and tables), guidelines (usage, anatomy part by part, adaptive design, behaviour, with do, don't and caution figures) and accessibility (use cases, interaction, initial focus, keyboard table, labelling). Apple's pages run abstract, best practices, topic sections (titles, navigation, actions, item groupings; scope bars and tokens), then platform considerations. The guide page copies Material's order on one page: usage, anatomy, variants, states, behaviour, best practices, do and don't, specs, accessibility.

| Guide section | Rows |
|---|---|
| Usage | 01, 02, 27, 55, 59, 60, 76, 110, 112 |
| Anatomy | 19-23, 25, 47, 56, 82, 91, 130 |
| Variants | 59 |
| States | 101, 130 |
| Behaviour | 03, 09, 24, 44, 49, 50, 57, 78, 96, 98, 99, 121, 125, 127 |
| Best practices | 134-137, 141, 143-150, 152-154, 04-08, 10-18, 26, 28-43, 45, 48, 51-54, 58, 61-75, 77, 79-81, 83-86, 89, 90, 92-95, 97, 109, 111, 114 |
| Do and don't | 02, 17, 18, 26, 76, 82, 84, 89, 91, 111 |
| Specs | 34, 46, 58, 90, 107-109, 115, 124 |
| Accessibility | 88, 100, 103-106, 116-120, 122, 123 |
| Left out | 87, 102, 113, 126, 128, 129, 131-133, 138-140, 142, 151 |

### Anatomy

1. **Mark and product name**: the product's mark and name, top-aligned, linking to the start page. Source: Material's search app bar part 2 (leading element as logo) and app bar logos; Apple's leading edge group.
2. **Global links**: one text link per main section, the current one marked. Source: Apple's toolbar centre and leading groups and the menu bar's top-level menus; Material's page navigation in the app bar.
3. **Search**: a text field with a search icon and a placeholder naming its scope; clear button once text is typed. Source: Material's search anatomy parts 1-5; Apple's search field (search icon, clear button, placeholder) at the toolbar's trailing side.
4. **Help**: a quiet icon button that opens the help menu. Source: Apple's Help menu at the trailing end of the menu bar; Material's trailing icon buttons (app bar part 3).
5. **Account**: a quiet icon button that opens the account menu. Source: Material's search app bar part 4 (trailing avatar); Apple's managing accounts.
6. **Container**: the full-width surface, `--size-top-bar` high, with a 1 px lower rule. Source: Material's app bar part 1 and toolbar part 1. Not numbered on the page yet.
7. **Suggestions list**: recent searches and matches in a popover below the search field. Source: Material's search part 6; Apple's suggestions list under the toolbar search field. Not drawn yet.

### Do and don't

1. **Do:** the bar holding only the mark, global links, search, help and account. **Don't:** a page title and its primary button inside the top bar. Source: Material's usage (app bar actions alter the whole page) and Apple's one prominent action; rows 18, 76.
2. **Do:** the mark and product name sharing a top line at the left edge. **Don't:** an oversized mark centred on the name so their top edges don't line up. Source: Material's logo rules (high quality, not disrupting the bar); rows 82, 91.
3. **Do:** two quiet icon buttons (help, account) at the right end. **Don't:** four icon buttons plus the account, crowding the trailing group. Source: Material's don't, "three icons and an avatar in a search app bar"; Apple's "choose items deliberately"; rows 02, 84.
4. **Do:** one kind of control per group: text links, one field, quiet icon buttons. **Don't:** a text link, a filled button and an outlined icon button run together in one group. Source: Apple's "keep actions with text labels separate" figure and Material's "avoid mixing too many different controls"; rows 26, 111.
5. **Do:** plain line icons with no border. **Don't:** the same icons inside outlined boxes. Source: Apple's "prefer symbols without borders" figure; rows 17, 89.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| top-bar-01 | Use the bar for frequent global commands, navigation and search | adopt | Mark and name, global links, search, help, account | top-bar |
| top-bar-02 | Choose items deliberately; don't crowd the bar | adopt | 2 to 5 links, one search field, two icon buttons | top-bar |
| top-bar-03 | Decide which items leave first when the window narrows; don't overflow at the default width | adapt | At 1440 nothing overflows; narrower windows drop the link labels last, see app-shell for what narrower windows show | app-shell |
| top-bar-04 | Add a More menu only when really needed | adopt | No More menu in the top bar; product-wide actions go in the account or help menu | top-bar |
| top-bar-05 | Let people customise the toolbar in long-use apps | adapt | The top bar is fixed and never customised; customisation belongs to page toolbars. Material offers no customisation | top-bar |
| top-bar-06 | Keep the bar's background plain; don't tint controls | adopt | `--surface` background, no tint, icons in text colour | top-bar |
| top-bar-07 | Don't give bar labels the same colour as the content background | adopt | Muted text links on a white surface | colour |
| top-bar-08 | Use standard components in the bar; custom ones follow the bar's shape | adapt | Built only from c-btn, c-input, c-top-links; corners follow shape (cut, not concentric radii) | shape |
| top-bar-09 | Allow hiding the bar for a distraction-free view, with a reliable way back | adapt | Only full-screen views (terminal, diff) hide the top bar; Escape or a visible button restores it | app-shell |
| top-bar-10 | Give each window a useful title so people know where they are | adapt | The page title sits in the page header; the document title is "Page – product" | page-header |
| top-bar-11 | Don't use the app's name as the title of a view | adopt | Product name is the brand at the leading edge, never the page title | top-bar |
| top-bar-12 | Keep titles under 15 characters to leave room for controls | adapt | Section link labels are one or two words (Sessions, Fleets); see page-header for titles | top-bar |
| top-bar-13 | Use standard Back and Close symbols, not the words | adapt | No Back button in the top bar (browser history and the path do that); Close in dialogs follows popover-dialog | popover-dialog |
| top-bar-14 | Back button as a symbol without a capsule around it | adapt | The top bar holds no Back button: the page header's path gives the way up and the browser gives back | page-header |
| top-bar-15 | Put the actions for the main tasks first | adopt | Links in order of use; search next | top-bar |
| top-bar-16 | Make each control's meaning clear; symbols for icon buttons, text where symbols fail | adopt | Help and account icons with names and tooltips; links are words | top-bar |
| top-bar-17 | Icons in the bar have no borders or circles; the bar is the container | adopt | Quiet icon buttons, 20 px icons, no outline | icons |
| top-bar-18 | One prominent action at most, on the trailing side | adapt | The top bar holds none; the page's primary action is in the page header. Material's single filled icon button likewise not used | button |
| top-bar-19 | Three groups: leading, centre, trailing | adapt | Leading: mark, name, links. Trailing: search, help, account. No centre group | top-bar |
| top-bar-20 | Leading items are never moved or hidden | adopt | Mark and name always first | top-bar |
| top-bar-21 | Trailing items stay visible at all window sizes; search sits there | adopt | Search, help, account at the right end | top-bar |
| top-bar-22 | Group items by function and frequency | adopt | Navigation group, search group, help and account group | top-bar |
| top-bar-23 | Navigation and critical actions sit in their own, visually distinct sections | adopt | `--s5` gap between groups | top-bar |
| top-bar-24 | Keep the same groups and places everywhere | adopt | Same bar on every page; contents never change except the current mark | top-bar |
| top-bar-25 | At most three groups | adopt | Three groups: brand, links, end | top-bar |
| top-bar-26 | Separate text-labelled actions from icon actions with space | adopt | Links and icon buttons are in different groups | top-bar |
| top-bar-27 | Main areas can share the top row with the actions | adopt | Global links sit in the bar beside search and account | top-bar |
| top-bar-28 | Every command in the bar is also reachable another way | adapt | Help also from the keyboard (?) and the account page; search by / | accessibility |
| top-bar-29 | Keep essential controls reachable at any window width | adopt | Search and account never leave the bar; see app-shell | app-shell |
| top-bar-30 | Show the same menu items always; disable instead of hiding | adopt | Account and help menus keep their items; unavailable ones are disabled | menu |
| top-bar-31 | Use familiar icons for common actions | adopt | Icon set's help and account icons | icons |
| top-bar-32 | Support standard keyboard shortcuts | adapt | / focuses search, ? opens help, Escape closes menus; listed on accessibility | accessibility |
| top-bar-33 | One-word menu and section titles | adopt | Sessions, Fleets, Knowledge | writing |
| top-bar-34 | The product name is shown in bold to mark the active app | adapt | Product name in `--type-reading` at weight 650 | top-bar |
| top-bar-35 | About and version first and alone in the help menu group | adapt | Help menu: help pages, then a divider, then keyboard shortcuts and release notes; version at the end | top-bar |
| top-bar-36 | Settings in the app menu for app-level settings only | adapt | Account menu holds product settings; settings for one thing sit on its page | top-bar |
| top-bar-37 | Order app menus from general to specific, reflecting the hierarchy | adapt | Global links in the product's hierarchy order, most used first | top-bar |
| top-bar-38 | Show/hide labels reflect the current state | adopt | "Hide side pane" when shown, "Show side pane" when hidden | writing |
| top-bar-39 | Help sits at the trailing end and opens help documentation | adopt | Help icon button before the account, opens a menu | top-bar |
| top-bar-40 | Keep the help menu short; separate main help from extras | adopt | Two groups with a divider | top-bar |
| top-bar-41 | Hidden modifier variants are never the only way to do a task | adopt | No modifier-only commands in the bar | top-bar |
| top-bar-42 | A menu is as wide as its widest item | adopt | Menus size to content above `--size-menu-min` | menu |
| top-bar-43 | Truncate titles only as a last resort when space is short | adapt | Links never truncate; a product too long for its links needs fewer sections | top-bar |
| top-bar-44 | A bar icon opens a menu, not a popover | adopt | Help and account open menus aligned to the button's right edge | top-bar |
| top-bar-45 | Don't rely on a bar item that people can hide | adopt | Bar items are never optional | top-bar |
| top-bar-46 | Menu bar 24 pt high; bar extras as template icons | adapt | Bar is `--size-top-bar` 48 px; icons are 20 px line icons in text colour | top-bar |
| top-bar-47 | Search field: search icon, clear button and placeholder | adopt | c-input with a search icon; clear button once text is typed | text-field |
| top-bar-48 | Placeholder says what can be searched | adopt | "Search sessions and fleets"; Material: always include the word Search | writing |
| top-bar-49 | Start searching as people type | adopt | Suggestions update on each key | top-bar |
| top-bar-50 | Show recent searches and suggestions | adopt | Recent searches before typing, matches while typing, in a list below the field | top-bar |
| top-bar-51 | Most relevant results first, grouped by kind | adopt | Results page groups Sessions, Fleets, Knowledge | top-bar |
| top-bar-52 | Let people filter results with a scope bar | adapt | Results page has tabs per kind; see tabs | tabs |
| top-bar-53 | Default to the broad scope | adopt | Top-bar search covers the whole product | top-bar |
| top-bar-54 | Tokens for common filters, paired with suggestions | adapt | Suggestions offer "in: fleets" style filters as tags with the small cut corner | shape |
| top-bar-55 | Local search sits next to the content it filters, not in the top bar | adopt | A list's filter field sits in the list's toolbar; the top bar is global only | data-table |
| top-bar-56 | Put the search field at the trailing side of the bar | adopt | Search is the first item of the trailing group | top-bar |
| top-bar-57 | Focus the search field when people go to the search page | adopt | The results page opens with the field focused | top-bar |
| top-bar-58 | Search field keeps a useful width as the window changes | adapt | Fixed `--size-top-search` 240 px at 1440; Material's 312dp then 50% fill not used | top-bar |
| top-bar-59 | Give search a primary position when it matters | adopt | Search is in the top bar on every page; variant without search for small products | top-bar |
| top-bar-60 | One place to search everything | adopt | Top-bar search is the single global search | top-bar |
| top-bar-61 | Show the current scope of a search | adopt | Placeholder names the scope; results page title repeats the query | top-bar |
| top-bar-62 | Consider privacy before showing search history; let people clear it | adopt | Recent searches have a "Clear recent searches" item | top-bar |
| top-bar-63 | Don't build custom window frames | adopt | The bar is page content under the browser or OS frame; it imitates no window controls | top-bar |
| top-bar-64 | Call windows "window" in text | adopt | Wording rule | writing |
| top-bar-65 | Leading items move inward when window controls could cover them | adopt | Side padding `--s4`; in the desktop app the bar leaves room for the OS controls | top-bar |
| top-bar-66 | Show which window is active through the system's look | adopt | The bar adds no active or inactive styling of its own | top-bar |
| top-bar-67 | Keep critical items out of a bottom bar | adopt | Global items live in the top bar; no bottom bar | app-shell |
| top-bar-68 | Set a minimum size so elements never overlap | adapt | The bar's groups never overlap: links shorten first, see app-shell | app-shell |
| top-bar-69 | Help matches the task at hand and is easy to dismiss | adopt | Help menu opens help for the current section first | top-bar |
| top-bar-70 | Help doesn't explain standard controls | adopt | Help pages describe tasks | writing |
| top-bar-71 | Tooltips describe only the control, start with a verb, don't repeat its name, 60 to 75 characters, sentence case | adopt | Help: "Open help for this section"; Account: "Open account menu"; see tooltip | tooltip |
| top-bar-72 | Tooltips can change with the control's state | adopt | Account tooltip names the signed-in person | tooltip |
| top-bar-73 | Delay sign-in; explain why an account is needed | adopt | Signed-out bar shows "Sign in" in the account place | top-bar |
| top-bar-74 | Name the sign-in method on the button | adopt | "Sign in with GitHub" | writing |
| top-bar-75 | Account deletion is easy to find from the account entry | adopt | Account menu leads to the account page, which has "Delete account" | top-bar |
| top-bar-76 | Bar describes the page and gives 1 to 2 essential actions | adapt | The top bar is global; page description and actions are in the page header | page-header |
| top-bar-77 | Fill the bar with a contrasting colour on scroll | adapt | Bar keeps `--surface` and its 1 px `--rule` lower line at all times; Apple's scroll-edge approach | divider |
| top-bar-78 | Bar can animate on and off screen with another bar | adapt | The bar stays in place; it never hides on scroll | app-shell |
| top-bar-79 | Leading edge alignment of text by default | adopt | Brand and links start at the left edge | top-bar |
| top-bar-80 | Centred title option | adapt | Not used: the bar is left-aligned; Material's centred text configuration not taken | top-bar |
| top-bar-81 | Don't customise the size of the bar's text or add too many actions | adopt | Fixed type tokens; two icon buttons | top-bar |
| top-bar-82 | Logo at the leading edge; it may link home | adopt | Mark and product name link to the start page | top-bar |
| top-bar-83 | Don't make the logo open the navigation | adopt | The mark only goes to the start page | top-bar |
| top-bar-84 | Search entry with at most two trailing icons beside it, four on large screens | adopt | Two: help and account | top-bar |
| top-bar-85 | Most used trailing action first, least used last | adopt | Search, help, account | top-bar |
| top-bar-86 | Avatar as the trailing account entry | adapt | Account is a quiet icon button with the account icon, not a round avatar | top-bar |
| top-bar-87 | Round avatar and fully rounded search container | leave | Dawid's rule: no pills or fully rounded shapes; the search field takes the cut-corner field shape | shape |
| top-bar-88 | Search container contrasts with the bar, at least 3:1 for text | adapt | Field on `--surface` with a 1 px border; placeholder `--text-muted` meets contrast; see accessibility | accessibility |
| top-bar-89 | Straight corners for the bar container; don't change its shape | adopt | The bar is square; it meets the window edges | shape |
| top-bar-90 | Use the default height and span the full window width | adopt | `--size-top-bar` 48 px, full width | top-bar |
| top-bar-91 | Logos are high quality and don't disrupt the bar | adopt | Mark is `--size-mark` 20 px, top-aligned with the name | top-bar |
| top-bar-92 | Leading button is for navigation (menu or back) | adapt | No leading button: the nav bar is always shown at 1440; Material's menu button not used | nav-bar |
| top-bar-93 | Headline brief enough to fit; never truncated | adopt | Product name is one or two words | top-bar |
| top-bar-94 | Don't open a menu of more actions from bar buttons; use a toolbar | adapt | Help and account open menus of their own items only; page actions never go there | top-bar |
| top-bar-95 | Filled icons for visibility; outlined only for toggles | adapt | The icon set is line icons; no filled variants. Apple's plain symbols followed | icons |
| top-bar-96 | Trailing actions collapse into an overflow menu at small sizes | adapt | At 1440 nothing collapses; see app-shell for narrower windows | app-shell |
| top-bar-97 | Bar mirrors for right-to-left languages | adopt | Groups use logical start and end | top-bar |
| top-bar-98 | Bar stays put or hides on scroll | adopt | Stays put; app-shell sets what scrolls | app-shell |
| top-bar-99 | Selecting the search field opens a search view | adapt | Field focuses in place; suggestions drop below; Enter opens the results page | top-bar |
| top-bar-100 | Assistive tech: know the page, act, keep access while scrolling | adopt | Bar never scrolls away; current link has aria-current | accessibility |
| top-bar-101 | Hover state on items; visible focus ring; feedback on click | adopt | States from interaction; focus ring from accessibility | interaction |
| top-bar-102 | Touch ripple feedback | leave | outside the desktop-only scope; touch only | interaction |
| top-bar-103 | Focus starts at the bar's first item; Tab moves on; Enter or Space activates | adapt | Skip link first, then mark, links, search, help, account | accessibility |
| top-bar-104 | The page title's accessible name is its text, with context if needed | adopt | Document title "Sessions – mike"; the bar's nav named "Main" | accessibility |
| top-bar-105 | Icon buttons are named by the action | adopt | "Help", "Account menu for Dawid" style names | accessibility |
| top-bar-106 | Bar container has a role on web | adopt | `<header>` landmark with `<nav aria-label="Main">`; a toolbar role only on toolbars of actions | accessibility |
| top-bar-107 | 48 × 48 dp minimum target | adapt | Targets at least 28 px (links and icon buttons 32 px); see interaction | interaction |
| top-bar-108 | 16 dp minimum outside padding; equal gaps between items | adapt | Side padding `--s4` 16 px; `--s1` 4 px between links, `--s5` 24 px between groups | spacing |
| top-bar-109 | Toolbars 64 dp high | adapt | Bar is `--size-top-bar` 48 px | top-bar |
| top-bar-110 | Docked full-width bar suits global actions that stay the same across pages | adopt | The top bar is that bar | top-bar |
| top-bar-111 | One emphasised action at a time; don't mix too many control kinds | adopt | One kind per group: text links, one field, quiet icon buttons | top-bar |
| top-bar-112 | Don't combine two navigations that repeat each other in one view | adopt | Top bar holds sections; nav bar holds the pages of the current section | nav-bar |
| top-bar-113 | Rounded docked toolbar on web | leave | Dawid's rule: cut corners; the top bar is square where it meets the window | shape |
| top-bar-114 | Vibrant colour scheme for emphasis or a temporary mode | adapt | Bar is always the plain surface; a temporary mode shows as a banner, see messages | messages |
| top-bar-115 | No shadow under the bar | adopt | 1 px rule, level 0; see elevation | elevation |
| top-bar-116 | Menus from bar items are reachable with arrows inside | adopt | Arrows move in the open menu; see menu | menu |
| top-bar-117 | Search suggestions are announced when they appear | adopt | Live region announces "5 suggestions" | accessibility |
| top-bar-118 | Search field label matches the hint text; role search field | adopt | `<input type="search" aria-label="Search sessions and fleets">` inside `role="search"` | accessibility |
| top-bar-119 | Arrows move through suggestions; Escape closes them | adopt | Up and Down move; Enter opens; Escape closes and keeps the text | accessibility |
| top-bar-120 | Focused search shows a status that it is searching | adopt | "Searching" with a progress icon while results load; see motion for waiting | motion |
| top-bar-121 | After a query the text stays visible but not focused | adopt | Results page shows the query in the field | top-bar |
| top-bar-122 | Clear icon empties the input | adopt | Clear button appears once text is typed, named "Clear search" | text-field |
| top-bar-123 | Suggestions grouped with labels and gaps | adopt | Caption labels Recent, Sessions, Fleets; `--s2` gap between groups | top-bar |
| top-bar-124 | Search bar 56 dp high, 360 to 720 dp wide, 24/12 dp margins that change on focus | adapt | Field `--size-control-sm` 28 px high, 240 px wide; nothing moves on focus (interaction rule) | interaction |
| top-bar-125 | Docked suggestions list below the bar with a scrim over content | adapt | Suggestions in a popover at level 2 below the field, no scrim; see elevation | elevation |
| top-bar-126 | Full-screen search layout | leave | outside the desktop-only scope; compact windows only | top-bar |
| top-bar-127 | Search bar grows wider when focused | adapt | It keeps its width: nothing moves on a state change, see interaction | interaction |
| top-bar-128 | Predictive back gesture on search | leave | outside the desktop-only scope; Android gesture | top-bar |
| top-bar-129 | Bar and search colours for dark backgrounds (surface bright) | leave | dark theme only | colour |
| top-bar-130 | Current section is marked | adopt | Current link has the sunken fill and full text colour, never the accent fill alone; see colour | colour |
| top-bar-131 | Toolbar guidance for iOS: few main items, large title | leave | outside the desktop-only scope; iOS | top-bar |
| top-bar-132 | Toolbar guidance for visionOS: system toolbar, no vertical or pull-down, modal controls | leave | outside the desktop-only scope; visionOS | top-bar |
| top-bar-133 | Scrolling toolbar button on watchOS | leave | outside the desktop-only scope; watchOS | top-bar |
| top-bar-134 | Follow the familiar menu order and the system-defined menus | adapt | No system menu bar; the help and account menus keep a familiar order: help pages first, extras after a divider, sign out last | top-bar |
| top-bar-135 | Provide a View menu even for a subset of view functions | adapt | No View menu in the top bar; view commands such as showing a side pane sit on the page's own toolbar | tool-page |
| top-bar-136 | Provide app-specific menus so custom commands can be found | adapt | No menu bar; custom commands are listed in the help and account menus and reachable from the global links, so they can be found in one place | top-bar |
| top-bar-137 | Provide a Window menu; menu items for showing and hiding panels | adapt | No Window menu; the browser or OS manages windows and panels show and hide from the page's own toolbar | app-shell |
| top-bar-138 | Menu bar guidance for iPadOS: Settings item, submenus to save height | leave | outside the desktop-only scope; iPadOS | top-bar |
| top-bar-139 | Search field placement for iOS: tab, button, bottom, top | leave | outside the desktop-only scope; iOS | top-bar |
| top-bar-140 | Search suggestions on tvOS | leave | outside the desktop-only scope; tvOS | top-bar |
| top-bar-141 | Search as an item in the sidebar or tab bar for a discovery area | adapt | Search is the top bar's field and a results page of its own; it is not an item in the nav bar | nav-bar |
| top-bar-142 | Systemwide search: Spotlight, metadata, Quick Look, system open and save views | leave | outside the desktop-only scope; Apple system search services | top-bar |
| top-bar-143 | Help uses the input device's and platform's terms | adopt | Help says click and press, never tap, and uses the product's own labels | writing |
| top-bar-144 | Help content is inclusive | adopt | Plain wording; no jargon or assumptions about the reader | writing |
| top-bar-145 | Tips are short, for simple features, and point to more help with a button | adapt | The top bar shows no tip popovers; tooltips and the help menu do the teaching | tooltip |
| top-bar-146 | A tip shows the feature's symbol, filled, and does not repeat it when it points at it | adapt | No tips; the icon set has no filled variants, see row 95 | icons |
| top-bar-147 | Prefer a passkey; with passwords, require two-factor authentication | adopt | A sign-in form offers a passkey first; a password sign-in adds a second step for the second factor; the account menu in the top bar opens it | form |
| top-bar-148 | No app-specific biometric opt-in setting; don't call account authentication a passcode | adopt | Sign-in settings hold no biometric switch; the word is "password" or "passkey" | writing |
| top-bar-149 | Account deletion is the same in the product and on the website, can be scheduled, and says when it completes | adopt | Deleting an account is one form, opened from the account menu: it offers now or later and says when the deletion completes | form |
| top-bar-150 | With purchases, explain billing and cancellation on account deletion | adopt | The account-deletion form states what happens to billing and that it stops | form |
| top-bar-151 | Account guidance for tvOS: TV provider sign-out, another device, shared profiles, data entry | leave | outside the desktop-only scope; tvOS | top-bar |
| top-bar-152 | Wrap a long headline to two lines only in a larger bar, never in a small one | adapt | The top bar is small and never wraps; long page titles wrap in the page header | page-header |
| top-bar-153 | Floating and vertical toolbars stay inside the window, have no wide or square filled buttons, and carry no extra space | adapt | The top bar is neither floating nor vertical; a page toolbar stays inside its window or pane, covers no content and is as wide as its items need | top-bar |
| top-bar-154 | Use several toolbars of different styles only in large windows | adapt | At 1440 the top bar and a page toolbar are two bars with different jobs; narrower windows show fewer, see app-shell | app-shell |
