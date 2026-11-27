---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# Tool page: reference note

Guide page: `tool-page` (templates). Where people work through a list of things: find one, select it, act on it, with a data table filling the main area and the side pane showing the selected item.

## Sources read

| Source | Page | URL |
|---|---|---|
| Apple | Windows | https://developer.apple.com/design/human-interface-guidelines/windows |
| Apple | Split views | https://developer.apple.com/design/human-interface-guidelines/split-views |
| Apple | Toolbars | https://developer.apple.com/design/human-interface-guidelines/toolbars |
| Apple | Sidebars | https://developer.apple.com/design/human-interface-guidelines/sidebars |
| Apple | Lists and tables | https://developer.apple.com/design/human-interface-guidelines/lists-and-tables |
| Apple | Layout | https://developer.apple.com/design/human-interface-guidelines/layout |
| Apple | Designing for macOS | https://developer.apple.com/design/human-interface-guidelines/designing-for-macos |
| Apple | Searching | https://developer.apple.com/design/human-interface-guidelines/searching |
| Apple | Undo and redo | https://developer.apple.com/design/human-interface-guidelines/undo-and-redo |
| Apple | Drag and drop | https://developer.apple.com/design/human-interface-guidelines/drag-and-drop |
| Apple | File management | https://developer.apple.com/design/human-interface-guidelines/file-management |
| Apple | Multitasking | https://developer.apple.com/design/human-interface-guidelines/multitasking |
| Material 3 | Canonical layout examples: overview | https://m3.material.io/foundations/layout/canonical-examples/overview |
| Material 3 | Canonical layout examples: list-detail | https://m3.material.io/foundations/layout/canonical-examples/list-detail |
| Material 3 | Canonical layout examples: supporting pane | https://m3.material.io/foundations/layout/canonical-examples/supporting-pane |
| Material 3 | Layout overview: overview | https://m3.material.io/foundations/layout/layout-overview/overview |
| Material 3 | Layout overview: parts of layout | https://m3.material.io/foundations/layout/layout-overview/parts-of-layout |
| Material 3 | Layout overview: adaptive design | https://m3.material.io/foundations/layout/layout-overview/adaptive-design |
| Material 3 | Scaffold: overview | https://m3.material.io/foundations/layout/scaffold/overview |
| Material 3 | Scaffold: panes | https://m3.material.io/foundations/layout/scaffold/panes |
| Material 3 | Grids and spacing: spacing | https://m3.material.io/foundations/layout/grids-spacing/spacing |
| Material 3 | Desktop | https://m3.material.io/foundations/desktop |
| Material 3 | Side sheets: overview | https://m3.material.io/components/side-sheets/overview |
| Material 3 | Side sheets: guidelines | https://m3.material.io/components/side-sheets/guidelines |
| Material 3 | Toolbars: guidelines | https://m3.material.io/components/toolbars/guidelines |

Layout, Designing for macOS, Grids and spacing: spacing and Material's Desktop page bear on both templates; they are given here in full, and dashboard.md keeps what bears on a dashboard. The page parts of Layout overview (bars, rails, panes) are here; grids are in dashboard.md.

## Apple

### Windows (https://developer.apple.com/design/human-interface-guidelines/windows)

- A window presents an app's views; its frame and controls let people open, close, resize and move it. Two kinds: a *primary* window holds the app's main navigation, content and their actions; an *auxiliary* window holds one task or area, allows no navigation elsewhere and usually has a button to close it when the task is done.
- **Make windows adapt fluidly to different sizes**, for multitasking and multiwindow work (see Layout, Multitasking).
- **Choose the right moment to open a new window.** A new window helps people multitask or keep context (Mail opens Compose in a new window so the message and the mailbox show together). Opening windows excessively clutters and confuses; don't open new windows by default unless it helps.
- **Consider offering to view content in a new window**, from a context menu or the File menu.
- **Avoid custom window UI.** Custom frames or controls that don't match the system's look and behaviour make an app feel broken.
- **Call it a window** in user-facing text, not "scene".
- macOS anatomy: a frame above the body (window controls and the toolbar); rarely a bottom bar below the body. People drag the frame to move and the edges to resize.
- macOS states: *main* (frontmost window of the app, one per app), *key* (active, takes input, one on screen; a floating panel can be key instead of the main window), *inactive* (not in front). Each looks different: key window's close/minimise/zoom in colour, others grey; inactive windows lose vibrancy and look subdued and farther away. Some panels become key only when people click their title bar or a field that needs typing.
- **Custom windows use the system-defined appearances** for each state, so people can tell which window takes their input.
- **Avoid critical information or actions in a bottom bar**, because people move windows so the bottom edge is hidden. If used, show only a little information about the window's contents or selection (Finder's status bar: item count, selected count, free space). More than that belongs in an inspector on the trailing side of a split view.
- iPadOS: full screen or windowed modes; keep toolbar buttons clear of window controls at the leading edge; pinch to open in a new window (touch); a single file can be previewed without a new window. Touch and tablet only.
- visionOS: windows and volumes, glass background, default 1280×720 pt, initial shape suits content, min/max sizes, ornaments, baseplate, dynamic scale. Headset only.

### Split views (https://developer.apple.com/design/human-interface-guidelines/split-views)

- A split view shows adjacent panes, each holding tables, collections, images or custom views. Typically it shows several levels of the hierarchy at once: selecting in the primary pane shows its contents in the secondary pane; a tertiary pane can show further content.
- Common use: a sidebar in the leading pane listing top-level items or collections, the secondary and tertiary panes showing child collections and item details. Rarely, panes hold groups of supporting functions around a main view (Keynote's navigator, presenter notes and inspector around the slide canvas).
- **Persistently highlight the current selection in each pane that leads to the detail view**, so people see how the panes relate and stay oriented.
- **Consider letting people drag and drop content between panes** (see Drag and drop).
- macOS: panes can be arranged vertically, horizontally or both (figures: two panes stacked; two side by side, narrower on the left; three split both ways). Dividers between panes can be dragged to resize.
- **Set reasonable minimum and maximum pane sizes**, so the divider stays visible; a pane too small makes the divider seem to vanish.
- **Consider letting people hide a pane** to reduce distraction or make room (Keynote hides navigator and notes while editing).
- **Provide several ways to reveal a hidden pane**: a toolbar button, a menu command with a keyboard shortcut.
- **Prefer the thin divider**: 1 pt wide, most space for content while still easy to use. Use a thicker divider only when needed, for example both sides show tables with strong lines that would hide a thin one.
- iOS: prefer split views in regular width, not compact. iPadOS: two (Mail) or three (Keynote) panes; account for narrow, compact and intermediate widths so panes can be navigated logically. tvOS: filter categories in primary pane, results in secondary; default one third / two thirds or half and half; one title above the whole split view; title alignment depends on secondary content. visionOS: prefer a split view to a new window for supplementary information; a sheet for a short task. watchOS: list or detail full screen; show the most relevant detail; vertical tab view for several details.

### Toolbars (https://developer.apple.com/design/human-interface-guidelines/toolbars)

The toolbar as a component belongs to top-bar.md and page-header.md; the parts below are about where a tool page's actions live.

- A toolbar gives access to frequent commands, controls, navigation and search, in sets of controls along the top (or bottom) edge, grouped in sections. It holds three kinds of content: the current view's title; navigation controls (back, forward, search fields); actions (buttons, menus). A tab bar, by contrast, is only for moving between areas of the app.
- **Choose items deliberately to avoid overcrowding**; define which move to an overflow menu as the view narrows. The system adds the overflow menu in macOS and iPadOS; don't add one by hand, and avoid layouts that overflow by default.
- **Add a More menu for additional actions**, holding the less important ones; include all actions in the toolbar if possible and add the menu only if needed. Figures: Standard (wide window, all items, More menu open at trailing side); Compact (narrow window, several items moved into the overflow menu).
- **Consider letting people customise the toolbar** in apps with many items, advanced functions or long sessions (editing commands vary by work style).
- **Reduce toolbar backgrounds and tinted controls**; let the content layer inform the toolbar's look; use a scroll edge effect to separate toolbar and content when needed.
- **Avoid giving toolbar labels a colour similar to content backgrounds**; with colourful content, prefer the default monochrome toolbar.
- **Prefer standard components**, whose corner radii are concentric with the bar (see top-bar.md; corners are the shape page's).
- **Consider hiding toolbars temporarily for a distraction-free view**, contextually, with a reliable way to restore them.
- Titles: **give each window a useful title** (confirms location, tells windows apart; may be left empty when redundant, as in Notes); **don't title windows with the app name**; **write a concise title**, under 15 characters, to leave room for controls. See page-header.md.
- Navigation: a toolbar with navigation sits at the top of the window and often holds a search field. **Use the standard Back and Close buttons**, symbol not the word (figures: capsule Back with the word, wrong; standard round Back symbol, right). See top-bar.md.
- Actions: **provide actions that support the main tasks**, prioritising the most likely, most frequent or highest-level ones. **Make each control's meaning clear**; prefer simple symbols to text except for actions like Edit (figure: Filter, Delete, New as text, wrong; as symbols, right). **Prefer symbols without borders** (figure: circled Filter and More, wrong). **Use the prominent style for a key action like Done or Submit, only one primary action, on the trailing side** (figure: Filter leading, prominent Done trailing).
- Item groupings: leading edge (back, show/hide sidebar, then the view title, then a document menu with Duplicate, Rename, Move, Export; not customisable, always available); centre (common controls, the title if not leading; customisable; collapses into the overflow menu as the window narrows); trailing edge (important items that must stay available, buttons that open inspectors, optional search field, the More menu, and the primary action such as Done; visible at every width). Pin items to these places and insert space between them.
- **Group items logically by function and frequency** (Keynote: presentation, playback, insertion).
- **Put navigation and critical actions (Done, Close, Save) in dedicated, familiar, visually distinct sections** (figure: back, forward, tools and More all in one trailing section, wrong; back and forward leading, tools and More trailing, right).
- **Keep groupings and placement consistent across platforms.**
- **Minimise the number of groups**: at most three.
- **Keep actions with text labels separate** from symbol actions and from each other with fixed space, or they read as one control (figure: Edit text next to Share symbol in one group, wrong; in separate groups, right).
- macOS: the toolbar lives in the window frame at the top, below or merged with the title bar; titles can sit inline with controls; items have no bezel. **Make every toolbar item available as a menu bar command**, because people can customise or hide the toolbar; not every menu command needs a toolbar item.
- iOS: only the most important items, More menu; large title shrinks on scroll. iPadOS: toolbar and tab bar can share the top row. visionOS: toolbar at the bottom of the window, variable blur, symbol reveals its label on gaze, no vertical toolbar, keep window wider than the toolbar, contextual toolbar in a modal state then restore, avoid pull-downs. watchOS: corner and bottom buttons, scrolling toolbar button for an important non-primary action.

### Sidebars (https://developer.apple.com/design/human-interface-guidelines/sidebars)

The sidebar as a component is nav-bar.md's; here, what it means for the page.

- A sidebar sits on the leading side and moves between areas of the app or top-level collections (folders, playlists). It needs a lot of vertical and horizontal space; where space is short or content needs room, a tab bar may serve better, and an adaptable style gives both.
- **Extend visually rich content beneath the sidebar** (Liquid Glass; horizontal scroll or a background extension effect) (figure: image stopping at the sidebar edge, wrong; image mirrored and blurred under it, right).
- **Let people customise the sidebar's contents** and their order, when possible.
- **Group hierarchy with disclosure controls if there is a lot of content**, to keep its height manageable.
- **Consider familiar symbols for sidebar items**; custom symbols rather than bitmaps.
- **Consider letting people hide the sidebar**, with the platform's usual means (macOS: a show/hide button or Show Sidebar and Hide Sidebar in the View menu). **Don't hide it by default**, so it stays discoverable.
- **Show no more than two levels of hierarchy in a sidebar.** For deeper data, use a split view with a content list between the sidebar and the detail view.
- **Title each group with a succinct, descriptive label** when there are two levels; omit needless words.
- **Make sidebar icon colours serve a purpose**: by default they follow the accent colour (macOS users can change it and expect all icons to follow); fixed colours sparingly to mark meaning (Mail's yellow VIP).
- macOS: row height, text and glyph size follow the sidebar size (small, medium, large) set in General settings. **Consider hiding and revealing the sidebar automatically as the window resizes** (Mail collapses it when narrowed). **Avoid critical information or actions at the bottom of a sidebar**, since the window's bottom edge is often off screen.
- iOS/iPadOS: adaptable tab view switches between sidebar and tab bar; consider a tab bar first; sidebar list appearance. visionOS: sidebar within a tab for deep hierarchies, without changing tab. Touch, tablet and headset only.

### Lists and tables (https://developer.apple.com/design/human-interface-guidelines/lists-and-tables)

The table itself is data-table.md's (columns, headings, sorting, resizing, row style, truncation). What bears on the page:

- Tables and lists present data in rows, in groups or hierarchies, with selecting, adding, deleting and reordering. Many apps use a table within a split view (Mail on iPadOS and macOS). Productivity apps show attributes in separate, sortable columns.
- **Prefer a list or table for text**; items that vary widely in size or many images suit a collection.
- **Let people edit a table when it makes sense**; people like to reorder even when they can't add or remove.
- **Give fitting feedback on selection**: a table that leads through a hierarchy persistently highlights the selected row to show the path; a list of options highlights briefly then adds a checkmark.
- **Keep item text succinct**; for long items, list titles only and show content in a detail view when an item is chosen. This is the list-plus-detail arrangement of this template.
- Keep clipped text readable (middle ellipsis), descriptive column headings, table and row styles, alternating rows, click a heading to sort (again to reverse), resizable columns, outline view for hierarchy: see data-table.md.
- iOS/iPadOS/visionOS: info button vs disclosure indicator; no index beside trailing controls. tvOS: focused rows grow. watchOS: limit rows, short details for page navigation. Not desktop.

### Layout (https://developer.apple.com/design/human-interface-guidelines/layout)

- A consistent layout that adapts to sizes and multitasking gives people structure from the first moment; familiar relations between controls and content let people find features right away.
- **Order content by importance**: people read top to bottom, leading to trailing, so put the most important items near the top and leading side. Prefer components that mirror for right-to-left languages.
- **Align elements to make them easy to scan; indent to show hierarchy.** People take aligned items as related and indented items as subordinate.
- **Group related items** with negative space, container shapes or separator lines.
- **Use progressive disclosure**: too much content and choice makes finding things slow; use disclosure, menus or nested views to reduce what shows at first, or scrollable sections.
- **Differentiate controls from content**: give controls a distinct appearance (Liquid Glass, scroll edge effect) rather than a solid backing; extend full-window background content under sidebars, toolbars and tab bars; a background extension effect can mirror an image under them (figure: Mount Fuji photo extended under the sidebar).
- Adaptability: handle size classes, screen sizes, orientations, Dynamic Island, external displays and resizable windows, text-size changes, locale (direction, formats, text length). **Design a layout that adapts gracefully and consistently** (respect safe areas, margins and guides). **Be prepared for text-size changes**: side-by-side views may stack, rows grow so text isn't cropped. **Preview at the largest and smallest layouts**, localisations and text sizes. **Scale background artwork** to fill rather than change its aspect ratio.
- Size classes (iOS/iPadOS): compact or regular in each dimension, set by device, window and multitasking. **Decide layout by size class, not device or orientation.** **Consider every combination.** **Keep functionality the same as the space changes; change only how much shows**: larger spaces can switch a tab bar to a sidebar or expose items that were in an overflow menu; keep the layout recognisable to the platform.
- Guides and safe areas: layout guides give standard margins and limit text width for reading; safe areas keep content clear of hardware and bars.
- macOS: **avoid controls or critical information at the bottom of a window**, which people often move below the screen edge. **Avoid content behind the camera housing** at the top edge.
- tvOS: safe area 60 pt top/bottom, 80 pt sides; padding for focus growth; grids of 2 to 9 columns with 40 pt horizontal and 100 pt minimum vertical spacing (widths 860, 560, 410, 320, 260, 217, 184, 160 pt); extra space for titled rows; consistent spacing; symmetric partly hidden content. visionOS: support resizing, keep content centred when large, min and max sizes, 3D sparingly, supplemental content in an adjacent window, 60 pt between control centres. watchOS: two or three controls side by side at most; autorotation. None is desktop.

### Designing for macOS (https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)

- Display: large, high-resolution; extra displays. Ergonomics: used at a desk; touch only for brief deliberate actions. Inputs: keyboard and pointer first; trackpad gestures, voice, game controllers too. App interactions: from minutes to hours of deep concentration, several apps open, smooth switching between active and inactive. System features: menu bar, file management, full screen, Dock menus.
- Best practices:
  - Use the large display to show more content in fewer nested levels and with less modality, at a comfortable density that doesn't make people strain.
  - Let people resize, hide, show and move windows; support full screen for a distraction-free context.
  - Put every command in the menu bar.
  - Handle keyboard shortcuts for speed and keyboard-only work.
  - Support high-precision pointer input for exact selection and editing.
  - Support standard trackpad and touch gestures; larger targets that expand on touch, keeping control size and density optimised for keyboard and pointer.
  - Allow personalisation: customisable toolbars, windows configured to show the views people use most, colours and fonts.

### Searching (https://developer.apple.com/design/human-interface-guidelines/searching)

The search field is top-bar.md's and text-field.md's; these are page rules.

- People search within an app with a search field; personalise with recent searches, suggestions, completions and corrections. Scope or filter results by attributes (date, size, type) with scope bars and tokens. Find-in-page for open content.
- **If search is important, give it a primary position** (Notes puts it in the toolbar; tab-bar apps give it a tab).
- **Make the app's content searchable from one place**; for clearly separate sections, a local search that filters the current view is also useful (Music).
- **Show the current scope of a search clearly**: placeholder text, a scope bar or a title (Mail always names the mailbox searched).
- **Offer suggestions**: recent searches before typing, predictions while typing.
- **Consider privacy before showing search history**, and let people clear it.
- Systemwide search: Spotlight indexing and metadata, file importer, a button that starts a Spotlight search from the selection with results in a custom view, system open and save panels with their search, Quick Look generators. Operating-system integration; no counterpart on a web page.

### Undo and redo (https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)

- People expect to reverse recent actions and often undo several times until something changes, without remembering what each undo targets. Help them predict the outcome and highlight the result.
- **Help people predict what undo and redo will do**: name the result in menu labels (Undo Typing, Redo Bold).
- **Show the result of an undo or redo**, especially when it affects content out of view: scroll to the restored item so people don't repeat it.
- **Let people undo many times**, back to a logical step such as opening or saving.
- **Consider reverting several changes at once**: a batch of related adjustments, or all changes since opening or saving.
- **Provide undo and redo buttons only when needed**; people use the Edit menu and shortcuts. If you add buttons, use the standard symbols and put them in the toolbar.
- macOS: **put Undo and Redo at the top of the Edit menu and support Command-Z and Shift-Command-Z.**
- iOS/iPadOS: don't redefine the three-finger swipe or shake; undo alert titles "Undo Name". Touch only.

### Drag and drop (https://developer.apple.com/design/human-interface-guidelines/drag-and-drop)

- People drag a selection from a *source* to a *destination*, in one container, between containers (such as the two sides of a split view) or between apps. A drop within one container moves; into another container copies; between apps always copies. On a Mac: pointer, Full Keyboard Access, VoiceOver or touch.
- **Support drag and drop throughout the app**; people try it everywhere.
- **Offer other ways to do the same thing**, such as menu commands to copy and move, and accessible sources and destinations.
- **Decide when a drop moves or copies**: move in the same container, copy across containers; choose the default least likely to frustrate or lose data.
- **Support dragging several items at once.**
- **Let people undo a drop**; ask for confirmation before a drop that can't be undone (Finder, write-only folder); or offer a way to reverse it (Photos cancels sharing).
- **Offer several versions of dragged content, highest fidelity first** (PDF, PNG, JPEG; native chart object then an image).
- **Consider spring loading**: dragging over a button or segmented control activates it (Calendar's day/week/month/year segments).
- Feedback: **show a drag image once the pointer has moved about 3 pt**, translucent, until the drop. **Change the drag image if it helps predict the result** (expand to the photo's size; flock several items), without constant radical change. **Show whether a destination accepts the content**: insertion point or highlight only while over a valid destination; nothing or a "not allowed" image otherwise; with several destinations, mark one at a time. **On an invalid or failed drop, show it**: the item returns to its source or scales up and fades.
- Accepting drops: **scroll the destination while dragging over long content**, and stop once the drag leaves it. **Take the richest version you can accept.** **Extract only the relevant part** (a contact dropped on a recipient field gives name and address only). **Check the Option key at drop time** to force a copy within a container. **Show progress when a dropped item takes time to transfer**, with a placeholder at the drop location in lists and tables. **Show that a task started when a drop triggers one** (printing) and its progress. **Keep or adopt text style** as appropriate. **After a drop, keep the content selected in the destination**; remove the source's selection as the move or copy requires.
- macOS: **consider dragging content out to the Finder** in a format the app can open later (Calendar event as .ics; text as a clipping). **Let people drag from an inactive window's background selection** without activating it. **Let people drag an unselected item from an inactive window** without changing its selection. **Consider a count badge while dragging several items**, updated if a destination accepts only some. **Change the pointer to show the result** (copy, drag link, disappearing item, not allowed). **Let people select and drag in one motion.**
- iPadOS: add items to a drag in progress (touch). visionOS: drop into empty space opens the app. Not desktop.

### File management (https://developer.apple.com/design/human-interface-guidelines/file-management)

- Document-based apps create, edit and save files and may offer their own browser; people also browse files outside the app (Finder, Files).
- **Use menus and keyboard shortcuts to create and open items**; include an Add (+) button for creating a new one regardless of shortcuts (on macOS the add action goes in the File menu).
- **If you build a custom browser, respect people's understanding of the file system**: open at the most relevant place, let them reach the rest.
- **Help people trust that work is kept unless they cancel or delete it**: save automatically and periodically, and when they close or switch away, rather than requiring an explicit save.
- **Hide file extensions by default but let people show them**, consistently across save and open views.
- Quick Look: **preview files the app can't open** without leaving the app; **a Quick Look generator** for custom types.
- macOS custom file management: use the default browser unless there is a strong reason. **Make a custom open interface convenient**: open recent, filter criteria, select several at once, an Open button titled for the task (Insert). **Provide a save interface to change name, format or location**: new documents are "Untitled" until named; default to a logical location; offer formats. **Consider extending the Save dialog** with options (Mail's include attachments). Finder Sync extensions: badges for sync status, context menu items, toolbar buttons for global actions such as starting a sync. **Help people avoid losing work when autosave is off**: mark unsaved changes and offer to save on close, quit, log out or restart. **When autosave is off, show unsaved changes** with a dot on the close button and in the Window menu; with autosave on, the dot is confusing; "Edited" after the title may be shown and is removed once saved.
- iOS/iPadOS: document launcher (title card, background, accessories, file browser sheet, sparing animation); file provider extensions (only fitting documents, choose a destination, no second toolbar). Touch and tablet only.

### Multitasking (https://developer.apple.com/design/human-interface-guidelines/multitasking)

- People switch between apps and expect every app to work with that; an app must always be ready to save and restore context, since people may switch away at any time.
- **Pause activities that need attention when people switch away**, and let them continue as if they never left.
- **Respond smoothly to audio interruptions**: pause for primary interruptions, lower or pause briefly for short ones and resume.
- **Finish user-started tasks in the background** (downloads, processing).
- **Use notifications sparingly**: tell people when an important or time-sensitive task they started finishes; don't notify for routine or secondary tasks; let them check when they return.
- macOS: multitasking is the default; layered windows with shadows and state appearances (see Windows).
- iOS (picture in picture), iPadOS (full screen or windowed, tiling, frontmost window coloured controls and shadow), tvOS (picture in picture), visionOS (one active window, feathered mask, keep playback when looking away, audio ducking). Not desktop, except that iPadOS windowed mode mirrors macOS.

## Material 3

### Canonical layout examples: overview (https://m3.material.io/foundations/layout/canonical-examples/overview)

Page layout: short intro, a resources table, three example sections each with one figure, an advanced section with one figure.

- Canonical examples show how to build the layout scaffold (bars, rails, panes) for common screens, across breakpoints. Figure: a desktop messaging app mapped into bar, rail and pane regions.
- Three examples, each with compact, medium and expanded configurations, as starting points: **feed** (cards in a configurable grid for a quick view of much content; see dashboard.md), **list-detail** (a list beside each item's details, in two side-by-side panes; figure: conversations in pane 1, selected message in pane 2), **supporting pane** (primary area with the main content, about two thirds of the window; secondary area with supporting content in the rest; figure: course details primary, "Lessons in this course" secondary).
- Advanced: build custom layouts on canonical layouts or by layering scaffold elements. **Layering** with the levitate strategy gives a focused task (review a basket, reply to comments, create an event) above other content; figure: a basket floating over a product page.

### Canonical layout examples: list-detail (https://m3.material.io/foundations/layout/canonical-examples/list-detail)

Page layout: intro with anatomy figure (1 list, 2 detail), usage, dividing space with a breakpoint table, sections per breakpoint with device figures, behaviour.

- Many layouts split into a list view and a detail view: parent-child pairs (message list and conversation, file browser and open folder, artist and album, settings and category, inbox and email).
- **Use list-detail for quick access to the details of an item from a long list** (conversations, files and their details, albums and tracks). Figure: stacked cards make the list in the left pane, a single detail area in the right.
- Dividing space: two panes, together or in separate views by breakpoint, with the same pane rules as all one- and two-pane layouts. Visible panes: compact 0–599 dp 1; medium 600–839 dp 1 (recommended) or 2; expanded 840+ dp 2; large 1200–1599 dp 2; extra-large 1600+ dp 2.
- Compact: one pane, list or detail. Medium: one pane for dense content or deep focus; two panes to browse and switch quickly; maximise width with a bottom navigation bar or modal rail. Expanded and up: two panes.
- Behaviour, one vs two panes: **Back button appears only in the detail view of a one-pane layout**; **the selected state appears only in the list of a two-pane layout**; **use explicit and implicit grouping to direct focus in two-pane layouts**. Figure: two-pane with a selected list item; one-pane with a Back button.
- Transitions as space changes (rotate, unfold, multi-window): with no item selected, one pane shows the list and two panes show placeholder content in the detail pane (an empty state); in multi-select the most recently used pane stays visible. With an item selected: going to two panes shows both with the item's details; going to one pane usually shows the detail with an app bar, or the list with the item selected if selection doesn't navigate (multi-select); be consistent, return to whichever view showed before. Foldable open/close keeps the selection.
- **Persistent states**: save state when moving between detail views, including read and unread. **Detail views keep their scroll position** when people move to other items and back.

### Canonical layout examples: supporting pane (https://m3.material.io/foundations/layout/canonical-examples/supporting-pane)

Page layout: intro figure, usage, dividing space with a placement table, a section per breakpoint with figures.

- Primary area holds the main content and most of the space; secondary area holds supporting content. Uses: productivity, document editing and commenting, content and media browsing. Figure: video in primary, "up next" list in secondary.
- **Use a supporting pane when the secondary content only means something in relation to the primary.** For parent-child content use list-detail instead. Figure: supporting pane of vertically stacked cards.
- Placement: below, flexible width, at compact or medium; leading or trailing, **fixed 360 dp**, at expanded. Compact: below, or a bottom sheet. Medium: below (cards in a horizontal row along the bottom). Expanded: beside, leading or trailing.

### Layout overview: overview (https://m3.material.io/foundations/layout/layout-overview/overview)

Page layout: key points, anatomy figure with 7 numbered parts, resources table, what's new, glossary.

- Use layout to organise every element, signal hierarchy and draw attention to key actions; adapt to compact, medium, expanded, large and extra-large breakpoints; build from a canonical example; design for left-to-right and right-to-left; apply consistent arrangement, sizing and spacing; applies to web.
- Anatomy: 1 column, 2 fold, 3 margin, 4 bar, 5 drag handle, 6 pane, 7 rail.
- New layouts: use the scaffold, start from a canonical example, scale across breakpoints.
- Terms: adaptive design; bars (frame the page, hold app bar and bottom navigation); bidirectionality; breakpoints; column (vertical blocks within a pane); drag handle (resizes panes); fold; gap (space between items in a container); margin (screen edge to content); multi-window; pane (container for components within one app; fixed, flexible, floating or semi-permanent); rails (perimeter space around panes for navigation rails, toolbars, pane controls); RTL; rulers (global alignment lines); safety region; scaffold; spacer.

### Layout overview: parts of layout (https://m3.material.io/foundations/layout/layout-overview/parts-of-layout)

Page layout: sections for windows, grids, bars, rails, panes, containment, drag handles, each with one captioned figure.

- On desktop, windows move and resize freely and must adapt to sizes (figures: two windows over a taskbar; two overlapping windows).
- Grid: the base of every layout; group related information in columns, apply spacing consistently, create focal points for primary actions, align bars, rails and panes. Column count, width and spacing change with breakpoint. See dashboard.md and layout.md.
- Bars: frame the main content; hold an app bar or navigation bar; span one or several panes. App bars sit at the top with a description of the screen and 1–2 essential actions such as search or back.
- Rails: next level after bars; fill the perimeter around panes or float above them; hold navigation rails, toolbars, chat inputs, FABs and other primary controls. On desktop the rail region can hold the navigation rail.
- Panes: **all content must be in a pane**; 1–3 panes of various widths adapt to the breakpoint and language (navigation on the right for RTL). People move to or between panes; showing several at once makes a product more efficient.
- Containment: panes can blend with the background (implicit grouping, shows relation) or use distinct colours or outlines (explicit grouping). Figure: two email panes in the background colour; "use colour to show emphasis and close spacing to group related content".
- Drag handles: adjust flexible pane width; fully collapse and expand a fixed pane to switch between one and two panes. Rulers keep margins and placement consistent across the product.

### Layout overview: adaptive design (https://m3.material.io/foundations/layout/layout-overview/adaptive-design)

Page layout: definition, experience types (mobile, desktop, spatial) each with a figure, adaptive layouts with pane-presentation figures, adapting components with three strategies.

- Adaptive design changes structure, components and whole layouts for people (preferences), devices and usage (resizing, orientation, switching device), beyond colour, type and shape.
- Layouts adapt across mobile, desktop and spatial; build for touch, pointer and keyboard regardless of device.
- Desktop: free-form windows that adapt across breakpoints; split screens, floating and free-form windows for multitasking. Figure: a desktop layout going from three to two columns at a medium breakpoint.
- Panes are the building blocks; a pane is a single destination (message list one pane, a thread another). As space changes, panes resize, enter and leave, and reorganise: the adaptive strategies **show and hide, levitate, reflow**. Presentations: co-planar (side by side), floating (above other panes, like a dialog), docked (above, one edge beyond the screen side, like a bottom sheet).
- Components adapt by resizing (buttons span or hug), showing and hiding (list items reveal more text when wider), presentation changes (FAB to extended FAB, rail expands). See the component notes.
- Mobile window modes, spatial orbiters: outside the desktop-only scope.

### Scaffold: overview (https://m3.material.io/foundations/layout/scaffold/overview)

Page layout: four bullet points only.

- The scaffold structures every layout into bars, rails and panes. Bars frame the page for navigation; rails create the perimeter space for navigation and toolbars; panes hold the primary content and adapt to breakpoints.

### Scaffold: panes (https://m3.material.io/foundations/layout/scaffold/panes)

Page layout: pane counts table, fixed and flexible, one-, two- and three-pane layouts, expansion and resizing, displaying several panes, adaptive strategies, spatial panels, accessibility; captioned figures and short videos throughout.

- **1–3 visible panes**, chosen by breakpoint and product. Recommended (other): compact 1; medium 1 (2); expanded 2 (1); large 2 (1); extra-large 2 (1, 3).
- Fixed panes keep their width; flexible panes grow and shrink. **Every layout needs at least one flexible pane.** Panes are permanent or temporary; temporary panes appear and are dismissed, changing the others' size.
- One pane: one flexible pane filling the width; any breakpoint, recommended for compact and medium.
- Two panes, split-pane: keeps the spacer centred; with a rail or drawer, only one pane shrinks and the other stays at 50%; with no rail both are 50%. Best for foldables and dynamic layouts.
- Two panes, **fixed-and-flexible**: common at expanded (840–1199 dp), large (1200–1599 dp) and extra-large (1600+ dp); either order. **The fixed pane is often temporary, used for side sheets or lists with light density.**
- Three panes: extra-large only, a standard side sheet as the third pane; the expanded rail can stay, collapse or hide. **Never more than three panes.** Fixed panes here are recommended at 412 dp; side sheets default to a maximum 400 dp.
- Resizing with drag handles: split-pane panes adjust freely or snap; fixed-and-flexible handle fully collapses and expands the fixed pane. The handle also toggles sizes when selected (tap, double tap, long press). Snap widths at expanded and up: 360 dp, 412 dp, split with spacer centred.
- **Persistent resizing** remembers a person's pane width, even after closing and across breakpoints (a pane collapsed to one stays collapsed). Use for most resizable layouts. **Temporary resizing** forgets it and returns to the default when reopened; mainly for supporting panes where resizing is rare.
- Showing several panes: **co-planar** side by side (persistent utilities such as tool panels should be co-planar with the primary content, to stay reachable); **floating** above (temporary tasks stay floating at every breakpoint, like a dialog); **docked** to a window edge (bottom sheet).
- Show and hide: panes enter and leave with breakpoint or orientation. Levitate: floating or docked panes appear near their triggers; floating panes sit in front, may be dragged or resized (with accessible controls); on large screens floating is the default and the scrim is optional (figure: with and without scrim); docked panes adapt to floating or co-planar at medium and expanded; **on large screens, change docked panes into co-planar panes**. Reflow: panes rearrange, the supporting pane moves below the primary when vertical; panes stack when width runs short.
- Spatial panels: XR only.
- Accessibility: co-planar panes, **focus order matches the visual order**. Modal floating pane: blocks what is behind; focus moves to its first element and returns to the trigger on close; if it opened on its own, focus goes to the next logical element on close; it closes when people interact behind it. Non-modal floating pane: the rest stays usable; focus can move to and from it; it sits in the logical reading order. Docked panes: same focus rules; focus order matches visual order.

### Grids and spacing: spacing (https://m3.material.io/foundations/layout/grids-spacing/spacing)

Page layout: key points, then sections for grouping, directing attention (rhythm, similarity, proximity, continuity) and expression (focal points, negative space), each with a captioned figure. Spacing values are the spacing page's; the page-level rules are here.

- Spacing groups content, directs attention and sets the product's character: **a denser layout feels serious and focused, a spacious one calm and open**; desktop can use more generous spacing than mobile.
- Grouping: explicit (outlines, dividers, shadows; can mark interactivity, e.g. list items between dividers, a card) and implicit (proximity and open space).
- Rhythm: consistent spacing between related groups. Similarity: same spacing and sizing for similar elements; leading thumbnails and icons always aligned. **Proximity: put buttons near the content they affect** (Reply and Reply all grouped by the message). Continuity: put related items in a container, row or column.
- Expression: give the most important content and actions prominence with generous space and the brightest surfaces. **Focal points: place key actions and information consistently across pages.** Negative space frames and emphasises.

### Desktop (https://m3.material.io/foundations/desktop)

Page layout: key points, resources table, six principles each with one figure.

- Design apps to be easy on desktop, not a stretched mobile app; use the space and viewing distance for **denser layouts that show more at once**; adaptive components and layouts; support mouse, trackpad and keyboard.
- Adaptive from the start: flexible, modular layout and information hierarchy.
- **More screen, more done**: show more information in a denser layout; don't scale elements up to fill space. Figure: a document beside an open comments side panel.
- Refine the motion: shorter for small elements and distances, slower or simpler for large ones over long distances (see motion).
- **Multitasking at the core**: let people work on more than one thing within the app, with in-app panels and multi-window views.
- **Balance efficiency with simplicity**: fewer steps, but a clear layout that doesn't overwhelm. Figure: photo app with a collapsed rail, a multi-column grid in the primary pane, item details in a supporting pane.
- **All input types matter equally**: support pointer and keyboard for efficient navigation.

### Side sheets: overview (https://m3.material.io/components/side-sheets/overview)

Page layout: key points, figure of the two variants, resources, differences from M2. The side sheet as a component is panel.md's.

- Side sheets show optional secondary content and actions anchored to the side, without interrupting the main content. Variants: **standard** (doesn't block the primary content; medium and expanded, tablet and desktop) and **modal** (in front, blocks the rest until confirmed or dismissed; compact). People can navigate within a sheet; it can have a back icon.
- M2 differences: RTL left sheet; colour mappings; modal sheets have a 16 dp corner radius.

### Side sheets: guidelines (https://m3.material.io/components/side-sheets/guidelines)

Page layout: usage with do and don't figures, numbered anatomy for both variants, part sections, adaptive design, behaviour with do and don't. Parts and their looks are panel.md's; page-level behaviour is here.

- **Standard side sheets complement the primary content and stay visible while people work in it**: a list of actions that affect the primary content (filters), or supplemental content. Figure: information about a photo.
- Modal side sheets suit compact windows and must be dismissed to reach the content beneath (figure: filter controls).
- **Fixed width, usually the full height of the screen**; size follows how the layout is divided into regions.
- Do: **place the sheet along the edge, usually the right, away from navigation on the left**; it can be inset 16 dp. Don't: inset it far beyond that margin, which blurs its position and scroll behaviour and hides primary content.
- Anatomy, standard: 1 divider (optional), 2 headline, 3 container, 4 close icon button. Modal: 1 back icon button (optional), 2 headline, 3 container, 4 close icon button, 5 divider (optional), 6 action buttons (optional), 7 scrim. Container is the only required part. A close button is highly recommended and helps keyboard users; a back button helps people return to primary content. Action buttons such as Save, Edit, Download. Dividers separate actions from content and user content from system content. Content can range from a list of actions to tabular supplemental content. See panel.md.
- **When a standard side sheet opens, the body area shrinks to make room, keeping a margin on its trailing edge.** Modal sheets on small screens can become standard sheets on larger ones. Width has a default but can be resized for the layout.
- RTL: the sheet appears on the left with everything reversed.
- Behaviour: **the sheet scrolls vertically, independent of the page**, keeping its own scroll position while the page scrolls and the reverse. **It never scrolls horizontally** (don't: a layout suggesting horizontal scroll; the narrow width can't show items).
- Predictive back gesture (Android): outside the desktop-only scope.

### Toolbars: guidelines (https://m3.material.io/components/toolbars/guidelines)

Page layout: usage with variant and colour figures, anatomy (1 container, 2 elements) with do and don't figures, flexibility and slots, position and orientation, adaptive design, behaviour. The toolbar's own sizes and looks are top-bar.md's and data-table.md's (the table bar); page-level parts are here.

- **Use a toolbar for actions related to the current page**; it can show more actions in larger windows. Docked toolbar spans the window for global actions that stay the same across pages; floating toolbar sits above the body for contextual actions on the page. Bottom app bar no longer recommended.
- **When actions don't fit, add a menu.**
- Standard colour (low emphasis, focus on content) or vibrant (draws attention; can signal a temporary mode such as editing).
- Toolbar and navigation bar both sit at the bottom and must not show together; navigation bar on primary pages, toolbars on later pages with actions. Floating toolbars can act as tabs between related pages (do: local navigation on a page; don't: a navigation bar and a toolbar with navigation at once). Avoid redundant navigation combinations in one view.
- Container: docked spans the width with straight corners (do; don't: rounded, implies it changes). Minimum 16 dp padding at each end; 32 dp between items is the default. Minimum 48×48 dp target. Don't overwhelm with too many controls. Floating toolbar fully on screen, overflow menu for more (don't: run off the window or pane edge). Floating toolbars have elevation, removable on a distinct background.
- Slots hold buttons, icon buttons, images, text fields or custom components. **Emphasise one action at a time** (don't: a primary button and a FAB both bold). Avoid mixing many control designs. Square icon buttons not in a rounded floating toolbar (fine in docked).
- Position: docked only at the bottom, and not with other bottom elements. Floating horizontal at least 16 dp from the edge; vertical floating at larger sizes at least 24 dp from the edge, narrow icon buttons, on the edge opposite the navigation rail (with the rail centred).
- Adaptive: docked always 100% width; evenly spaced at compact, centred or key action centred at medium and up; on web and large screens docked toolbars can be rounded and placed elsewhere on the page, with dividers for many items; shrink height only when vertical space is short. Floating only as big as its items; overflow in the trailing slot; more shown as width grows; width can be capped. Vertical toolbars not in compact windows (caution: can cover content). Multiple toolbars at larger sizes on opposite edges can group kinds of actions (undo/redo in one, editing tools in another); not in compact windows. **Trailing actions collapse into an overflow menu when narrower and return when wider.** RTL: mirror items and reverse order where order matters.
- Scrolling: docked stays or animates off; floating stays, animates off or collapses to one action; don't both collapse and scroll off.

## Where they agree

- A work page shows a list and the selected item's details side by side: Apple's split view (sidebar, content, inspector) and Material's list-detail and supporting pane layouts.
- The selection stays visibly marked in the list while its details show (Apple: persistently highlight the selection in each pane leading to detail; Material: selected state in the list of a two-pane layout).
- Panes have minimum sizes, can be resized with a handle or divider, and can be hidden and shown again; at least one pane flexes.
- The secondary pane holds content that only means something with the primary (Apple: inspector on the trailing side; Material: supporting pane and standard side sheet, usually on the right).
- On a wide desktop window, show more at once in denser layouts with fewer nested levels, rather than scaling items up.
- The primary action is a single emphasised item; less important actions go into a More or overflow menu, which fills from the trailing end as the window narrows.
- Group actions by function, keep groups few, and put actions near the content they affect.
- Put the most important content first in reading order; group with space, containers or lines; keep key actions in a consistent place across pages.
- Functionality stays the same as the window narrows; only the amount on screen changes.
- A secondary pane or side sheet scrolls on its own, independent of the main content.
- Focus and keyboard order follow the visual order of the panes.
- Temporary tasks sit above the page (Apple: sheets, auxiliary windows; Material: floating panes, modal side sheets), and return focus when they close.

## Where they differ

- Pane widths: Apple gives no widths beyond the 1 pt divider and "reasonable minimum and maximum"; Material gives a 360 dp fixed supporting pane, 412 dp fixed pane or 400 dp side sheet maximum, and snap widths. This system follows Apple's rule (minimums that keep the divider usable) and takes the widths from app-shell.
- Number of panes: Apple's split view allows a tertiary pane; Material caps layouts at three panes and recommends two at desktop widths. This system follows Apple; the tool page uses the shell's nav bar, main area and side pane.
- Where actions live: Apple puts the window's actions in a toolbar at the top, with every toolbar item also in the menu bar; Material puts a docked toolbar at the bottom of the window or floats one over the body. This system follows Apple: actions live in the page header and the table's bar at the top; there is no menu bar in a web app, so each action is also reachable from the row's menu or keyboard.
- Bottom of the window: Apple says to keep critical controls and information out of the bottom bar and the bottom of a sidebar; Material places docked toolbars and navigation bars at the bottom. This system follows Apple.
- Pane resize memory: Material distinguishes persistent and temporary resizing; Apple only says people can resize. This system follows Apple and adds Material's persistent width as the how.
- Selection on a narrow window: Material swaps between list and detail with a Back button in one-pane layouts; Apple says to keep functionality and hide panes when narrow. This system follows Apple: narrower windows show less (layout), the side pane closes, and the table stays.

## Source rules, word for word

Every rule on the source pages this note carries, in the source's own words: each Apple paragraph that opens with a bold rule, and each Material do, don't and caution caption. After each, the rows of the "For this system" table that decide it. `check.py --live` reads the pages again and fails a rule that is missing here or has no row.

### File management (https://developer.apple.com/design/human-interface-guidelines/file-management)

Creating and opening files:

- **Use app menus and keyboard shortcuts to give people convenient ways to create and open documents.** → 59, 34
- **If your app requires a custom file browser, support people’s understanding of the platform’s file system.** → 85

Saving work:

- **Help people be confident that their work is always preserved unless they cancel or delete it.** → 57
- **Hide file extensions by default, but let people view them if they choose.** → 86

Quick Look previews:

- **Use a Quick Look viewer to let people preview a file even when your app can’t open it.** → 87
- **Consider implementing a Quick Look generator if your app produces custom file types.** → 88

Platform considerations > iOS, iPadOS:

- **Assign the title card’s buttons to your app’s most important functions.** → 84
- **Provide a background that’s clearly distinct from the accessories and title card.** → 84
- **Be mindful of accessory placement.** → 84
- **Use animation sparingly.** → 84
- **When someone uses your file provider extension to open or import documents, display only documents that are appropriate in the current context.** → 84
- **Let people select a destination when exporting and moving documents.** → 84
- **Avoid including a custom top toolbar.** → 84

Platform considerations > macOS:

- **Make your custom file-opening interface convenient.** → 85
- **Provide a save interface to let people change a file’s name, format, or location.** → 89
- **Consider extending the functionality of the Save dialog.** → 89
- **Help people avoid losing work if they turn off autosaving.** → 58
- **When autosaving is off, make sure people know when a document has unsaved changes.** → 58

## Page sections

Source page format: Apple's pages run abstract, best practices, topic sections (titles, navigation, actions, item groupings; providing feedback, accepting drops) and platform considerations, with paired correct and incorrect figures. Material's layout pages run key points, a numbered anatomy figure, usage, dividing space with breakpoint tables, a section per breakpoint and behaviour, with captioned figures and do and don't figures; side sheets and toolbars add numbered anatomy and do, don't and caution figures. The guide page copies the template form: purpose, a region diagram with numbered regions, choices, behaviour, best practices and do and don't pairs.

| Guide section | Rows |
|---|---|
| Purpose | 01, 02, 05, 64, 73 |
| Regions | 03-05, 08, 10-12, 21-28, 30-33, 41, 44, 59, 61, 71, 76, 83 |
| Choices | 08, 09, 13-17, 64, 65 |
| Behaviour | 06-09, 85-89, 11, 15-20, 35, 37-40, 47-58, 60, 62, 63, 74, 75, 77-81 |
| Best practices | 06, 18, 24, 28-30, 32-34, 36, 37, 41-43, 45, 46, 48, 57, 59, 63, 66-72, 76, 82 |
| Do and don't | 06, 07, 11, 12, 14, 24, 29, 30, 33, 45 |
| Left out | 84 |

### Regions

1. **Top bar**: the product's sections with the current one marked, and product-wide search; filled by `top-bar`. Source: Apple's toolbar in the window frame at the top; Material's bars.
2. **Nav bar**: views of the list (running, waiting, all, saved filters), two levels at most; filled by `nav-bar`. Source: Apple's sidebar; Material's rail region.
3. **Page header**: the list's name and count, the primary action at the trailing end, a More actions menu, tabs if the list has views; filled by `page-header`. Source: Apple's toolbar title and item groupings.
4. **Main area body**: the data table with its bar (filter field and filter chips leading, selected-row actions trailing), the flexible pane; filled by `data-table`. Source: Apple's split view content pane and lists and tables; Material's list pane in list-detail, flexible pane.
5. **Side pane**: the selected row's details in a section stack, its name and a close button at the top, fixed width on the trailing side, scrolling on its own; filled by `panel`. Source: Apple's inspector on the trailing side of a split view; Material's detail pane, supporting pane (fixed width beside) and standard side sheet.
6. **Over the page**: filter popover from the table's bar, alert dialog for deletes, toasts for results with Undo; filled by `popover-dialog` and `messages`. Source: Material's floating panes; Apple's undo and drag and drop feedback.

### Do and don't

1. **Do:** the selected row keeps its selection look while its details show in the side pane. **Don't:** the side pane shows an item's details with no row marked in the table. Source: Apple split views, "persistently highlight the current selection"; Material list-detail selected state; rows 06, 07.
2. **Do:** opening the side pane narrows the table, which refits its columns beside it. **Don't:** the side pane floats over the table and covers its last columns. Source: Material side sheets, body shrinks when a standard sheet opens; panes, tool panels co-planar; rows 11, 12.
3. **Do:** one primary button at the trailing end of the page header, other actions in a More menu. **Don't:** three filled buttons in the header, each as prominent as the others. Source: Apple toolbars, one prominent action on the trailing side; Material toolbars, "emphasize one action at a time"; rows 29, 30.
4. **Do:** selected-row actions sit in the table's bar above the rows they affect. **Don't:** the same actions in a strip at the bottom of the window. Source: Apple windows and layout, no critical actions at the bottom; Material spacing, proximity; rows 24, 33.
5. **Do:** the table shows short values per row and the long description opens in the side pane. **Don't:** rows grown tall with wrapped paragraphs of text. Source: Apple lists and tables, keep item text succinct, titles in the list and content in a detail view; row 45.
6. **Do:** a 1 px rule where the side pane meets the table. **Don't:** a thick bar or a gap with a shadow between the two panes. Source: Apple split views, prefer the thin divider; row 14.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| tool-page-01 | Use a tool page for lists of one kind of item that people find, select and act on, with the details beside the list | adopt | Purpose section: sessions, checks, filter rules; table in the main area, selected row in the side pane | tool-page |
| tool-page-02 | Use a separate pane for supporting content only when it means something in relation to the selected item; parent-child content takes list and detail | adopt | The side pane shows only the selected row's details; a dashboard or reading page is named for other content | tool-page |
| tool-page-03 | Build the page from the shell's regions: a bar framing the top, a navigation rail at the leading side, panes for content | adopt | Regions table: top bar, nav bar, main area, side pane, each linked to its pattern | app-shell |
| tool-page-04 | Put all content inside a pane; keep one pane flexible | adopt | The main area flexes; the side pane has a fixed width from the shell | app-shell |
| tool-page-05 | Show at most three content regions; at desktop width a list and its detail side by side | adopt | Nav bar, table, side pane; no third content pane | tool-page |
| tool-page-06 | Persistently highlight the selected row while its details show in the side pane | adopt | The selected row takes the selection look from interaction; it stays marked while the pane is open | interaction |
| tool-page-07 | Show selection in the list only when list and detail are side by side; a Back button only when one replaces the other | adopt | The table and pane are always side by side at 1440, so the row stays selected and there is no Back button | tool-page |
| tool-page-08 | Open the side pane when a row is selected and fill it with that row's details | adopt | Choices: side pane on, opens on selection; the pane holds a section stack | tool-page |
| tool-page-09 | With nothing selected, show the list and leave the detail pane with an empty state or closed | adapt | The side pane stays closed until a row is selected, and the table takes its width; an empty state follows writing | writing |
| tool-page-10 | Keep the side pane at a fixed width on the trailing side, away from navigation on the leading side | adopt | Side pane on the right edge at the shell's width; nav bar on the left | app-shell |
| tool-page-11 | When the side pane opens, the main area narrows to make room rather than being covered | adopt | The pane is co-planar with the table; the table's columns refit | app-shell |
| tool-page-12 | Keep tool panels that stay open co-planar with the content; float only temporary tasks | adopt | Side pane sits beside the table; filters open as a popover and deletes as an alert dialog | popover-dialog |
| tool-page-13 | Set minimum and maximum pane sizes so the divider stays visible and usable | adopt | The shell sets the side pane's width range; the divider is the 1 px rule | app-shell |
| tool-page-14 | Use the thin 1 pt divider between panes; thicker only when both sides have strong lines | adapt | A 1 px border from divider where the pane meets the table; square where the two frames meet (shape) | divider |
| tool-page-15 | Let people drag the divider to resize the side pane, and remember the width they chose | adapt | Resizing and its remembered width are the shell's; the template names the side pane as resizable | app-shell |
| tool-page-16 | Let people hide the side pane, and give more than one way to show it again (a button and a keyboard shortcut) | adopt | The pane's close button and Escape close it; selecting a row or the header's toggle reopens it | panel |
| tool-page-17 | Consider hiding the nav bar or side pane automatically as the window narrows; don't hide the nav bar by default | adapt | Narrower windows show less: the side pane closes first, then the nav bar collapses; at 1440 both show | layout |
| tool-page-18 | Keep functionality the same as the window narrows; change only how much shows | adopt | Every action stays reachable from the row menu when the pane is closed | layout |
| tool-page-19 | Give the side pane its own vertical scroll, independent of the table, and never a horizontal scroll | adopt | What scrolls is the shell's: table body and side pane scroll separately; the pane never scrolls sideways | app-shell |
| tool-page-20 | Keep each item's state (read, unread, scroll position) when moving between items and back | adopt | The pane's open sections and the table's scroll position stay when people select another row and return | tool-page |
| tool-page-21 | Show no more than two levels of hierarchy in the navigation; deeper data takes a list between navigation and detail | adopt | Nav bar holds views of the list (running, waiting, all, saved filters); items are rows in the table | nav-bar |
| tool-page-22 | Title navigation groups with short, descriptive labels | adopt | Nav bar group labels follow writing | nav-bar |
| tool-page-23 | Let people customise the navigation's contents and order where possible | adopt | Saved filters are added by people and listed in the nav bar | nav-bar |
| tool-page-24 | Don't put critical information or actions at the bottom of the window, the nav bar or the side pane | adopt | Primary action in the page header; pane actions at the pane's top; nothing essential in a bottom strip | tool-page |
| tool-page-25 | If a bottom bar is used, show only a little information about the contents or selection, such as item and selected counts | adapt | The count lives in the page header and the table's bar shows the selected count; no bottom bar | page-header |
| tool-page-26 | Put more information than a bottom bar can hold in an inspector on the trailing side | adopt | The side pane is the inspector | tool-page |
| tool-page-27 | Give the page a useful, concise title that says where people are, not the product's name | adopt | Page header shows the list's name and count | page-header |
| tool-page-28 | Put actions that support the main tasks where people look first, most frequent and highest-level first | adopt | Primary action (Start session) in the page header; row actions in the table's bar and row menu | page-header |
| tool-page-29 | Make one action prominent, and only one, on the trailing side | adopt | One primary button per area, last in its row (button) | button |
| tool-page-30 | Group actions by function and frequency; keep navigation and critical actions in their own distinct groups; at most three groups | adopt | Top bar holds navigation; page header the list's actions; the table's bar the selection's actions | tool-page |
| tool-page-31 | Place items at the leading edge (title, list actions), centre (common controls) and trailing edge (search, inspector toggle, More, primary action) | adapt | Page header: title leading, actions trailing with primary last; the table's bar: filters leading, selected-row actions trailing | page-header |
| tool-page-32 | Move less important actions into a More menu; let actions overflow from the trailing end as the window narrows | adopt | Row menu and the header's More actions menu hold the rest | menu |
| tool-page-33 | Put actions close to the content they affect | adopt | Selected-row actions in the table's bar, item actions in the side pane's header | tool-page |
| tool-page-34 | Make every action available another way than its toolbar button (menu bar command) | adapt | No menu bar on the web: every action also sits in the row's menu or the side pane, and has a keyboard path | accessibility |
| tool-page-35 | Support keyboard shortcuts so people can work keyboard-only | adopt | Region order is keyboard order (app-shell); arrow keys move the table's selection and the pane follows | accessibility |
| tool-page-36 | Support all inputs equally: pointer and keyboard | adopt | Every region reachable by Tab; whole rows clickable | accessibility |
| tool-page-37 | Let people undo many times, predict what undo will do and see its result | adopt | Destructive results show a toast with an Undo action naming the item; the restored row scrolls into view and is selected | messages |
| tool-page-38 | Provide undo buttons only when needed; otherwise rely on the standard shortcut | adapt | Ctrl+Z undoes the last change on the page; the toast's Undo button is the visible way | messages |
| tool-page-39 | Revert several related changes at once where it helps | adopt | Actions on several selected rows undo as one step | messages |
| tool-page-40 | Ask for confirmation before an action that can't be undone | adopt | Alert dialog for deletes (popover-dialog) | popover-dialog |
| tool-page-41 | Give search a primary position when it matters, and one place to search the whole product | adopt | Search sits in the top bar; the table's bar has a filter that searches the current list | top-bar |
| tool-page-42 | Show the current scope of a search with placeholder text, a scope control or a title | adopt | The table's filter field names the list ("Filter sessions"); active filters show as chips in the bar | data-table |
| tool-page-43 | Offer recent searches and suggestions; let people clear search history | adopt | Search popover lists recent searches with Clear recent searches | top-bar |
| tool-page-44 | Put filters for the list in the list's own bar or a side surface, outside the rows | adopt | Filter popover opens from the table's bar | data-table |
| tool-page-45 | Prefer a table or list for text items; show titles in the list and the content in a detail view | adopt | Rows hold short values; long text goes to the side pane | data-table |
| tool-page-46 | Give fitting feedback on selection: a persistent highlight for a row that opens details | adopt | Selected row look from interaction; the pane opens beside it | interaction |
| tool-page-47 | Let people drag and drop between panes and within the list where it makes sense | adopt | Rows can be dragged to a saved filter in the nav bar or reordered where order matters | data-table |
| tool-page-48 | Offer another way to do every drag and drop action | adopt | Row menu has Move to and the keyboard path; drag is never the only way | accessibility |
| tool-page-49 | Within one list a drop moves; into another container it copies; choose the default least likely to lose data | adopt | Reordering moves; dropping on a saved filter adds the row to it without removing it | data-table |
| tool-page-50 | Support dragging several selected items at once, with a count shown while dragging | adapt | Several selected rows drag together; the count shows as a square badge, not an oval | data-table |
| tool-page-51 | Show a translucent drag image after about 3 pt of movement, until the drop | adopt | Drag ghost of the row after 3 px of movement; its look is elevation's | elevation |
| tool-page-52 | Show whether a destination accepts the drop only while over it; show a failed drop going back | adopt | Valid target takes the hover look while over it; a refused drop returns to its row | interaction |
| tool-page-53 | Scroll a long list while dragging over it; stop when the drag leaves | adopt | Table body scrolls near its top and bottom edges during a drag | data-table |
| tool-page-54 | After a drop, keep the dropped items selected in the destination | adopt | Moved rows stay selected and the side pane follows them | tool-page |
| tool-page-55 | Let people undo a drop; show progress when a drop starts something that takes time | adopt | Toast with Undo after a drop; progress shows in the row (progress) | messages |
| tool-page-56 | Let people select and drag in one motion | adopt | Pressing an unselected row and dragging selects and drags it | data-table |
| tool-page-57 | Save work automatically; don't make people save explicitly | adopt | Changes in the side pane save as made; no Save button for single fields | form |
| tool-page-58 | Mark unsaved changes and offer to save them before leaving when autosave isn't possible | adopt | A form in the pane that needs a Save shows its unsaved state and asks before the pane closes | form |
| tool-page-59 | Give a visible Add button for creating a new item, besides any shortcut | adopt | Primary action in the page header creates the item (Start session) | page-header |
| tool-page-60 | Open a new window only when it helps people keep context; offer to open an item in a new window | adapt | Items open in the side pane by default; the row menu offers Open in new tab | tool-page |
| tool-page-61 | Keep the system's window frame and controls; don't build custom window chrome | adopt | The page lives in the browser window; the top bar is the product's, not a fake title bar | app-shell |
| tool-page-62 | Make the active area distinct from inactive ones so people know where their input goes | adopt | Focus ring marks the region with focus (accessibility); a background selection keeps the selected look | accessibility |
| tool-page-63 | Make the page adapt fluidly to window size | adopt | Columns fill the width and end level; narrower windows show less (layout) | layout |
| tool-page-64 | Use a large window to show more in fewer nested levels with less modality, at a density that doesn't strain | adopt | Choices: density compact; details in the pane, not a dialog | tool-page |
| tool-page-65 | Pick a denser layout for serious, focused work | adopt | Choices: density compact, rows people scan for a long time | layout |
| tool-page-66 | Order content by importance, top and leading side first | adopt | Header, then the bar, then rows; name column first | tool-page |
| tool-page-67 | Align elements to make them easy to scan; indent only for hierarchy | adopt | Header title, the table's bar and the first column share one leading edge | layout |
| tool-page-68 | Group related items with space, containers or lines; use implicit grouping between panes and explicit lines inside them | adopt | Regions meet at 1 px borders; groups inside the pane are sections of a section stack | divider |
| tool-page-69 | Use progressive disclosure: show less at first and reveal more on demand | adopt | Details live in the pane's sections, opened by their headers; long values open in the pane | panel |
| tool-page-70 | Keep key actions and information in the same place across pages | adopt | Every tool page puts the primary action at the header's trailing end and the filter at the bar's leading end | tool-page |
| tool-page-71 | Keep controls visually distinct from content | adopt | The top bar and the table's bar sit on their own surfaces above the rows (surface) | surface |
| tool-page-72 | Let people customise the views they use most: toolbar items, columns, saved views | adopt | Saved filters in the nav bar; column choice in the table's bar | data-table |
| tool-page-73 | Let people do more than one thing at once in the app (panels, several windows) | adopt | Side pane beside the table; Open in new tab from the row menu | tool-page |
| tool-page-74 | Finish tasks people start even when they switch away; notify only for important ones, not routine ones | adopt | Started sessions keep running; a toast reports a finished long task only when people started it | messages |
| tool-page-75 | Save and restore context: return people to the same list, selection and scroll when they come back | adopt | The page reopens with the last selected row and its pane | tool-page |
| tool-page-76 | Make focus order match the visual order of the panes | adopt | Region order = keyboard order: top bar, nav bar, header, table, side pane | app-shell |
| tool-page-77 | Move focus into a modal surface when it opens and back to its trigger when it closes; elsewhere when it opened by itself | adopt | Popover and dialog behaviour | popover-dialog |
| tool-page-78 | Let focus move to and from a non-modal side pane, in reading order | adopt | Side pane is in the Tab order after the table; F6 moves between regions | accessibility |
| tool-page-79 | Give the side pane a close button and a headline | adopt | Panel's header holds the item's name and a close button with an accessible name | panel |
| tool-page-80 | Give pane resize controls an accessible way to work | adopt | The divider is focusable and moves with arrow keys | accessibility |
| tool-page-81 | Show placeholder content while a list loads; keep stale data visible rather than blanking it | adopt | Rows keep their last values with a progress mark while refreshing (motion: waiting shows progress) | motion |
| tool-page-82 | Mirror the layout for right-to-left languages | adapt | Not drawn at 1440 in a left-to-right system; regions are built with logical start and end so they mirror | layout |
| tool-page-83 | Put the window's toolbar at the top, in the frame above the content | adopt | Global actions in the top bar, page actions in the page header; Material docks a toolbar at the bottom of the window or floats one over the body instead | top-bar |
| tool-page-84 | On iPad, iPhone, watch, TV and headset: size classes, gestures, document launchers, ornaments, volumes | leave | outside the desktop-only scope; phone, tablet, touch, TV, watch and headset guidance | tool-page |
| tool-page-85 | Where a page browses files, support people's understanding of the file system, and make opening files convenient | adapt | File names and locations show as the system gives them, in the table; opening is a row click or the row menu, with no custom file browser | data-table |
| tool-page-86 | Hide file extensions by default, but let people view them | adopt | The name column shows names without extensions; a column or the side pane shows the full name and type | data-table |
| tool-page-87 | Let people preview a file even when the product can't open it | adopt | The side pane previews the selected row's file | panel |
| tool-page-88 | Consider a preview generator for the product's own file types | adapt | A file type the product produces gets a preview in the side pane; no system generator on the web | panel |
| tool-page-89 | Provide a save interface that lets people change a file's name, format or location, and extend it where useful | adapt | Rename and Move to sit in the row menu and the pane; no separate Save dialog because changes save as made | form |
