| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| Use a tool page for lists of one kind of item that people find, select and act on, with the details beside the list | reference/patterns/tool-page.md, reference/material-foundations/layout-canonical-examples-list-detail.md | yes | What it is for, Use it for; the lede |
| Use a separate pane for supporting content only when it means something in relation to the selected item; parent-child content takes list and detail | reference/patterns/tool-page.md, reference/material-foundations/layout-canonical-examples-supporting-pane.md | yes | What it is for, Use something else for; Regions, row 5 |
| Build the page from the shell's regions: a bar framing the top, a navigation rail at the leading side, panes for content | reference/patterns/tool-page.md | yes | Regions, rows 1 to 5, each linked to its pattern |
| Put all content inside a pane; keep one pane flexible | reference/patterns/tool-page.md, reference/material-foundations/layout-scaffold-panes.md | yes | Regions, row 4: the table fills the main area; Best practices, "Let the table fill the main area" |
| Show at most three content regions; at desktop width a list and its detail side by side | reference/patterns/tool-page.md, reference/material-foundations/layout-breakpoints-expanded.md, reference/material-foundations/layout-canonical-examples-list-detail.md | yes | Regions, rows 2, 4 and 5: nav bar, table, side pane |
| Persistently highlight the selected row while its details show in the side pane | reference/patterns/tool-page.md | yes | Do and don't, pair 2; Behaviour, Selecting: links Panel and section stack |
| Show selection in the list only when list and detail are side by side; a Back button only when one replaces the other | reference/patterns/tool-page.md, reference/material-foundations/layout-canonical-examples-list-detail.md | yes | Do and don't, pair 2; Behaviour, Selecting: the pane shows the row beside the table |
| Open the side pane when a row is selected and fill it with that row's details | reference/patterns/tool-page.md, reference/apple-desktop/2009-panels-and-dialogs.md, reference/desktop-guides/nextstep-1993-ch05-panels.md, reference/desktop-guides/windows-1999-ch04-windows-environment.md | yes | Choices, Side pane: on; Behaviour, Selecting |
| With nothing selected, show the list and leave the detail pane with an empty state or closed | reference/patterns/tool-page.md, reference/material-foundations/layout-canonical-examples-list-detail.md | yes | Behaviour, Selecting: links Panel and section stack, which owns the pane's opening |
| Keep the side pane at a fixed width on the trailing side, away from navigation on the leading side | reference/patterns/tool-page.md | yes | Regions, row 5 and the note under the table: widths from App shell |
| When the side pane opens, the main area narrows to make room rather than being covered | reference/patterns/tool-page.md, reference/desktop-guides/gnome-current-patterns-controls.md | yes | Behaviour, Selecting: App shell opens the pane beside the table, and owns the narrowing |
| Keep tool panels that stay open co-planar with the content; float only temporary tasks | reference/patterns/tool-page.md, reference/material-foundations/layout-scaffold-panes.md | yes | Regions, row 5 and the paragraph under the table: links Popover and dialog |
| Set minimum and maximum pane sizes so the divider stays visible and usable | reference/patterns/tool-page.md | yes | Regions, note under the table: region widths come from App shell, which owns them |
| Use the thin 1 pt divider between panes; thicker only when both sides have strong lines | reference/patterns/tool-page.md | yes | Regions, closing line: links App shell for the lines where regions meet |
| Let people drag the divider to resize the side pane, and remember the width they chose | reference/patterns/tool-page.md | yes | Behaviour, Selecting: links Panel, which owns how the pane behaves and its resize handle; Layout, linked from Choices and A narrower window, owns the handle and the width a pane keeps |
| Let people hide the side pane, and give more than one way to show it again (a button and a keyboard shortcut) | reference/patterns/tool-page.md | yes | Regions, row 5: close button; Behaviour, Selecting: selecting a row opens the pane |
| Consider hiding the nav bar or side pane automatically as the window narrows; don't hide the nav bar by default | reference/patterns/tool-page.md, reference/material-foundations/layout-breakpoints-large-extra-large.md, reference/material-foundations/layout-canonical-examples-list-detail.md | yes | Behaviour, A narrower window |
| Keep functionality the same as the window narrows; change only how much shows | reference/patterns/tool-page.md, reference/desktop-guides/office-2006-ribbon-resizing.md | yes | Behaviour, A narrower window: keeps every action |
| Give the side pane its own vertical scroll, independent of the table, and never a horizontal scroll | reference/patterns/tool-page.md, reference/apple-desktop/1992-windows.md | yes | Regions, note under the table: what scrolls comes from App shell |
| Show no more than two levels of hierarchy in the navigation; deeper data takes a list between navigation and detail | reference/patterns/tool-page.md | yes | Regions, row 2: views and saved filters; items are rows in row 4 |
| Title navigation groups with short, descriptive labels | reference/patterns/tool-page.md | yes | Regions, row 2: links Nav bar, which owns it |
| Let people customise the navigation's contents and order where possible | reference/patterns/tool-page.md | yes | Regions, row 2: saved filters people add |
| Don't put critical information or actions at the bottom of the window, the nav bar or the side pane | reference/patterns/tool-page.md, reference/apple-foundations/layout.md, reference/apple-desktop/2009-windows.md | yes | Best practices, "Keep each action beside what it acts on"; Do and don't, pair 3 |
| If a bottom bar is used, show only a little information about the contents or selection, such as item and selected counts | reference/patterns/tool-page.md | yes | Regions, row 3: the count in the page header; no bottom bar (Do and don't, pair 3) |
| Put more information than a bottom bar can hold in an inspector on the trailing side | reference/patterns/tool-page.md | yes | Regions, row 5 |
| Give the page a useful, concise title that says where people are, not the product's name | reference/patterns/tool-page.md | yes | Regions, row 3: the list's name and count |
| Put actions that support the main tasks where people look first, most frequent and highest-level first | reference/patterns/tool-page.md, reference/apple-desktop/2009-windows.md, reference/apple-desktop/2014-windows.md, reference/desktop-guides/java-2001-ch09-menus-and-toolbars.md | yes | Regions, row 3; Best practices, "Keep each action beside what it acts on" |
| Make one action prominent, and only one, on the trailing side | reference/patterns/tool-page.md | yes | Regions, row 3: the primary action, such as Start session |
| Group actions by function and frequency; keep navigation and critical actions in their own distinct groups; at most three groups | reference/patterns/tool-page.md, reference/apple-desktop/2014-windows.md, reference/desktop-guides/office-2006-ribbon.md, reference/desktop-guides/office-2006-ribbon-controls.md, reference/desktop-guides/office-2006-visual-appearance.md | yes | Best practices, "Keep each action beside what it acts on" |
| Place items at the leading edge (title, list actions), centre (common controls) and trailing edge (search, inspector toggle, More, primary action) | reference/patterns/tool-page.md | yes | Regions, rows 3 and 4 |
| Move less important actions into a More menu; let actions overflow from the trailing end as the window narrows | reference/patterns/tool-page.md | yes | Regions, row 3: More actions menu; Behaviour, A narrower window |
| Put actions close to the content they affect | reference/patterns/tool-page.md | yes | Best practices, "Keep each action beside what it acts on"; Do and don't, pair 3 |
| Make every action available another way than its toolbar button (menu bar command) | reference/patterns/tool-page.md | yes | Behaviour, Dragging and A narrower window: the row's menu; Selecting: arrow keys |
| Support keyboard shortcuts so people can work keyboard-only | reference/patterns/tool-page.md | yes | Behaviour, Selecting: Up and Down move the selection |
| Support all inputs equally: pointer and keyboard | reference/patterns/tool-page.md | yes | Behaviour, Selecting: click and arrow keys |
| Let people undo many times, predict what undo will do and see its result | reference/patterns/tool-page.md | yes | Behaviour, Acting: links Toast, banner and callout, which owns Undo and result toasts; Regions, row 6 |
| Provide undo buttons only when needed; otherwise rely on the standard shortcut | reference/patterns/tool-page.md | yes | Behaviour, Acting: links Toast, banner and callout, which owns Undo; Ctrl+Z is not stated on this page |
| Revert several related changes at once where it helps | reference/patterns/tool-page.md | yes | Behaviour, Acting: actions run on all selected rows; links Toast, banner and callout, which owns Undo |
| Ask for confirmation before an action that can't be undone | reference/patterns/tool-page.md | yes | Behaviour, Acting: links Toast, banner and callout, which owns asking first; Regions, paragraph under the table: alert dialog, links Popover and dialog |
| Give search a primary position when it matters, and one place to search the whole product | reference/patterns/tool-page.md, reference/apple-desktop/2014-technologies.md, reference/desktop-guides/gnome-current-patterns-navigation.md | yes | Regions, row 1: search across the product |
| Show the current scope of a search with placeholder text, a scope control or a title | reference/patterns/tool-page.md, reference/apple-desktop/2014-technologies.md | yes | Best practices, "Name the list in the filter field" |
| Put filters for the list in the list's own bar or a side surface, outside the rows | reference/patterns/tool-page.md | yes | Regions, row 4 and the paragraph under the table: the filter popover from the table's bar |
| Prefer a table or list for text items; show titles in the list and the content in a detail view | reference/patterns/tool-page.md | yes | Best practices, "Keep rows to short values"; Do and don't, pair 4 |
| Give fitting feedback on selection: a persistent highlight for a row that opens details | reference/patterns/tool-page.md | yes | Do and don't, pair 2; Behaviour, Selecting: links Panel and section stack |
| Let people drag and drop between panes and within the list where it makes sense | reference/patterns/tool-page.md | yes | Behaviour, Dragging: rows onto a saved filter in the nav bar |
| Offer another way to do every drag and drop action | reference/patterns/tool-page.md | yes | Behaviour, Dragging: rows drag to reorder where the list has an order; Move up and Move down in the row's menu do the same from the keyboard |
| Within one list a drop moves; into another container it copies; choose the default least likely to lose data | reference/patterns/tool-page.md | yes | Behaviour, Dragging: Move up and Move down in the row's menu do the same from the keyboard; Add to filter… adds rows to a saved filter |
| Support dragging several selected items at once, with a count shown while dragging | reference/patterns/tool-page.md | yes | Behaviour, Dragging: a drag reorders the list; adding to a saved filter is the row menu's Add to filter… |
| Show a translucent drag image after about 3 pt of movement, until the drop | reference/patterns/tool-page.md | yes | Behaviour, Dragging: links Interaction states, which owns how a drag looks |
| Show whether a destination accepts the drop only while over it; show a failed drop going back | reference/patterns/tool-page.md | yes | Behaviour, Dragging: links Interaction states, which owns how a drag looks |
| Scroll a long list while dragging over it; stop when the drag leaves | reference/patterns/tool-page.md | yes | Behaviour, Dragging: the table scrolls when the drag nears its top or bottom |
| After a drop, keep the dropped items selected in the destination | reference/patterns/tool-page.md | yes | Behaviour, Dragging: the rows stay selected after the drop |
| Let people undo a drop; show progress when a drop starts something that takes time | reference/patterns/tool-page.md | yes | Behaviour, Acting: links Toast, banner and callout, which owns result toasts and Undo |
| Let people select and drag in one motion | reference/patterns/tool-page.md | yes | Behaviour, Dragging: links Interaction states, which owns how a drag starts and looks |
| Save work automatically; don't make people save explicitly | reference/patterns/tool-page.md, reference/apple-foundations/file-management.md, reference/desktop-guides/windows-1999-ch03-basic-concepts.md | yes | Behaviour, Selecting: links Panel, which owns how the pane behaves, including edits made in it |
| Let users browse for data and edit it directly, without first finding an editor or application. | reference/desktop-guides/windows-1999-ch03-basic-concepts.md, reference/desktop-guides/windows-1999-ch06-interaction-techniques.md, reference/desktop-guides/windows-1999-glossary.md | yes | Behaviour, Selecting: the name links to the item's page, and the pane shows it; links Panel and section stack |
| Mark unsaved changes and offer to save them before leaving when autosave isn't possible | reference/patterns/tool-page.md | yes | Behaviour, Editing: a form that needs a Save marks its unsaved changes and asks before the pane closes |
| Give a visible Add button for creating a new item, besides any shortcut | reference/patterns/tool-page.md, reference/desktop-guides/windows-1999-ch06-interaction-techniques.md | yes | Regions, row 3: the primary action, such as Start session |
| Open a new window only when it helps people keep context; offer to open an item in a new window | reference/patterns/tool-page.md | yes | Behaviour, Selecting: the row's menu offers Open in new tab |
| Keep the system's window frame and controls; don't build custom window chrome | reference/patterns/tool-page.md | yes | Regions, row 1: the top bar is the product's own |
| Make the active area distinct from inactive ones so people know where their input goes | reference/patterns/tool-page.md | yes | Behaviour, Selecting: links Interaction states, which owns how focus shows on a selected item |
| Make the page adapt fluidly to window size | reference/patterns/tool-page.md, reference/desktop-guides/windows-1995-ch06-windows.md, reference/material-foundations/layout-breakpoints-overview.md | yes | Behaviour, A narrower window |
| Use a large window to show more in fewer nested levels with less modality, at a density that doesn't strain | reference/patterns/tool-page.md, reference/apple-desktop/2014-windows.md, reference/apple-desktop/2009-macos-experience.md, reference/material-foundations/desktop-overview.md | yes | Choices, Density: compact; Regions, row 5: details in the pane |
| Pick a denser layout for serious, focused work | reference/patterns/tool-page.md | yes | Choices, Density: compact |
| Order content by importance, top and leading side first | reference/patterns/tool-page.md, reference/apple-foundations/writing.md, reference/material-foundations/usability-applying-m-3-expressive.md | yes | Regions, rows 1 to 6 in order of importance |
| Align elements to make them easy to scan; indent only for hierarchy | reference/patterns/tool-page.md | yes | Choices: links Layout, which owns alignment |
| Group related items with space, containers or lines; use implicit grouping between panes and explicit lines inside them | reference/patterns/tool-page.md | yes | Regions, row 5: groups in a section stack |
| Use progressive disclosure: show less at first and reveal more on demand | reference/patterns/tool-page.md | yes | Regions, row 5: details in a section stack; Best practices, "Keep rows to short values" |
| Keep key actions and information in the same place across pages | reference/patterns/tool-page.md | yes | Best practices, "Keep the regions the same on every tool page" |
| Keep controls visually distinct from content | reference/patterns/tool-page.md | yes | Regions, row 4: links Data table, which owns its bar |
| Let people customise the views they use most: toolbar items, columns, saved views | reference/patterns/tool-page.md | yes | Regions, row 2: saved filters people add |
| Let people do more than one thing at once in the app (panels, several windows) | reference/patterns/tool-page.md | yes | Regions, row 5: side pane beside the table |
| Finish tasks people start even when they switch away; notify only for important ones, not routine ones | reference/patterns/tool-page.md | yes | Behaviour, Acting: links Toast, banner and callout, which owns result toasts; that started work keeps running is no longer stated |
| Save and restore context: return people to the same list, selection and scroll when they come back | reference/patterns/tool-page.md, reference/apple-desktop/1992-windows.md, reference/desktop-guides/windows-1999-ch03-basic-concepts.md, reference/apple-foundations/multitasking.md, reference/apple-foundations/going-full-screen.md | yes | Behaviour, Coming back: the page reopens on the view people left, with the same row selected |
| Make focus order match the visual order of the panes | reference/patterns/tool-page.md | yes | Regions, note under the table: keyboard order comes from App shell |
| Move focus into a modal surface when it opens and back to its trigger when it closes; elsewhere when it opened by itself | reference/patterns/tool-page.md | yes | Regions, paragraph under the table: links Popover and dialog, which owns focus |
| Let focus move to and from a non-modal side pane, in reading order | reference/patterns/tool-page.md | yes | Behaviour, Selecting: F6 moves to the side pane; selecting a row keeps focus on the row |
| Give the side pane a close button and a headline | reference/patterns/tool-page.md | yes | Regions, row 5: the name and a close button |
| Give pane resize controls an accessible way to work | reference/patterns/tool-page.md | yes | Behaviour, Selecting: links Panel; Layout, linked from Choices and A narrower window, owns the handle with Enter and arrow keys |
| Show placeholder content while a list loads; keep stale data visible rather than blanking it | reference/patterns/tool-page.md | yes | Behaviour, Coming back: links Motion, which owns the refresh rule |
| Mirror the layout for right-to-left languages | reference/patterns/tool-page.md | yes | Behaviour, A narrower window: links Layout, which owns it |
| Put the window's toolbar at the top, in the frame above the content | reference/patterns/tool-page.md | yes | Regions, rows 1 and 3: top bar and page header at the top |
| On iPad, iPhone, watch, TV and headset: size classes, gestures, document launchers, ornaments, volumes | reference/patterns/tool-page.md | no | outside the desktop-only scope |
| Where a page browses files, support people's understanding of the file system, and make opening files convenient | reference/patterns/tool-page.md, reference/apple-foundations/file-management.md | yes | Behaviour, Files |
| Hide file extensions by default, but let people view them | reference/patterns/tool-page.md | yes | Behaviour, Files: names show without extensions; the pane shows the full name and type |
| Let people preview a file even when the product can't open it | reference/patterns/tool-page.md, reference/apple-foundations/file-management.md | yes | Behaviour, Files: the pane shows a preview |
| Consider a preview generator for the product's own file types | reference/patterns/tool-page.md | yes | Behaviour, Files: the pane shows a preview |
| Provide a save interface that lets people change a file's name, format or location, and extend it where useful | reference/patterns/tool-page.md, reference/desktop-guides/windows-1999-ch06-interaction-techniques.md | yes | Behaviour, Files: Rename file… and Move to folder… in the row's menu |
| Marching-ants pixel selection | reference/apple-desktop/1987-input-and-editing.md | no | outside the desktop-only scope |
| A detached palette should be movable | reference/apple-desktop/1987-menus.md, reference/apple-desktop/1992-menus.md, reference/apple-desktop/1992.md, reference/desktop-guides/windows-1995-ch08-secondary-windows.md, reference/desktop-guides/windows-1995-glossary.md, reference/desktop-guides/java-2001-ch07-windows-and-panes.md, reference/desktop-guides/java-2001-glossary.md, reference/desktop-guides/gnome-3-0-toolbars.md | no | superseded by the current HIG; reference/patterns/tool-page.md |
| A preference is changed infrequently; choices changed often in a session go in a menu or modeless control. | reference/apple-desktop/1992-development-process.md, reference/apple-desktop/2014-technologies.md, reference/apple-desktop/2009-panels-and-dialogs.md, reference/desktop-guides/nextstep-1993-ch05-panels.md | yes | Regions, row 4: filter and actions for frequent choices sit in the table's bar, not in settings |
| Modeless boxes let people repeat an action while open (find and replace) | reference/apple-desktop/1992-dialog-boxes.md | yes | Behaviour, Filtering: the filter popover stays open while the rows update |
| Standard file dialogs for open and save; browse folders, desktop at the top, New Folder in Save As | reference/apple-desktop/1992-dialog-boxes.md, reference/apple-foundations/file-management.md | yes | Behaviour, Files |
| Saving only a window position doesn't change the document's date stamp | reference/apple-desktop/1992-windows.md | yes | Behaviour, Coming back: sorting, column widths and the open view never mark an item as changed |
| Split a document into panes to see two parts at once | reference/apple-desktop/1992-windows.md, reference/material-foundations/layout-layout-overview-parts-of-layout.md | yes | Regions, rows 4 and 5: list and side pane at once |
| A placard in a document window shows information and quickly changes the view (page, magnification). | reference/apple-desktop/2009.md, reference/apple-desktop/2014-controls-and-views.md, reference/desktop-guides/nextstep-1993-ch07-controls.md, reference/apple-desktop/2009-windows.md | no | superseded by the current HIG; reference/patterns/tool-page.md |
| Scope buttons only in a scope or filter bar, to narrow a search; text or images | reference/apple-desktop/2014-controls-and-views.md | yes | Regions, row 2: views of the list (running, waiting, all) narrow the table |
| Round rectangle scope buttons to save and edit search criteria | reference/apple-desktop/2014-controls-and-views.md | no | Dawid's rule: no pills or fully rounded shapes |
| Decide when search runs: live filtering as users type, or on Return | reference/apple-desktop/2014-controls-and-views.md | yes | Behaviour, Filtering: typing narrows the rows live; Enter searches past the loaded rows |
| View menu order: Show/Hide Toolbar (Option-Command-T), Customize Toolbar…, Enter Full Screen (Control-Command-F) | reference/apple-desktop/2014-menus.md, reference/patterns/top-bar.md, reference/apple-desktop/2014-windows.md, reference/desktop-guides/windows-1995-appendixes.md, reference/desktop-guides/nextstep-1993-ch06-menus.md | no | superseded by the current HIG; reference/patterns/tool-page.md |
| View menu changes how content is seen, not which window | reference/apple-desktop/2014-menus.md | yes | Behaviour, Coming back: sorting, column widths and the open view are kept for the page |
| Spotlight importers, Search Kit and Quick Look generators | reference/apple-desktop/2014-technologies.md | no | outside the desktop-only scope |
| Choose one app style: single-window utility, shoebox, or multiwindow document-based. | reference/apple-desktop/2014-ui-design-basics.md, reference/material-foundations/desktop-layout.md, reference/material-foundations/layout-canonical-examples-overview.md, reference/material-foundations/layout-grids-spacing-grids.md, reference/material-foundations/layout-layout-overview-overview.md | yes | What it is for, Use something else for: the page names Reading page and Dashboard |
| Support universal links so system sharing and Messages integration work with custom collaboration infrastructure. | reference/apple-foundations/collaboration-and-sharing.md | yes | Behaviour, Selecting: the name in a row is a link to the item's own page |
| Help people find content within an open document or page. | reference/apple-foundations/searching.md | yes | Behaviour, Filtering: Ctrl+F returns to the filter field |
| Controls that only work on a selected object appear in contextual tabs that show only when that object is selected | reference/desktop-guides/office-2006-contextual-tabs.md, reference/desktop-guides/office-2006-galleries.md, reference/desktop-guides/office-2006-ribbon-resizing.md, reference/desktop-guides/office-2006-ribbon.md, reference/desktop-guides/office-2006-visual-appearance.md | no | superseded by the current HIG; reference/patterns/tool-page.md |
| Groups of less used controls shrink first | reference/desktop-guides/office-2006-ribbon-resizing.md | yes | Behaviour, A narrower window: with the side pane closed, the row's menu holds what the pane's header held |
| A single always-available toolbar for controls needed whichever tab is selected | reference/desktop-guides/office-2006-quick-access-toolbar.md | yes | Regions, row 1: links Top bar, which owns its fixed actions |
| Do not use this command-surface interface for sites whose main purpose is browsing, purchasing or downloading content | reference/desktop-guides/office-2006.md | yes | What it is for, Use it for: working through a list, not browsing or buying |
| One primary window suffices when the object is used as a unit (a folder or document) | reference/desktop-guides/windows-1999-ch10-window-management.md | yes | Behaviour, Selecting: the pane shows the item; no new window |
| Windows of a project's objects do not share the project's menu bar; each carries its own interface; shared tool palettes allowed | reference/desktop-guides/windows-1999-ch10-window-management.md | yes | Regions, row 3: the page header and its actions |
| Group use cases into primary and secondary journeys and let priority drive flow design. | reference/material-foundations/accessibility-designing-flow.md | yes | What it is for: find, select and act |
| Define initial focus on load, on the element serving the most common goal. | reference/material-foundations/accessibility-designing-flow.md | yes | Behaviour, Filtering: the page opens with focus in the filter field |
| On desktop, checkboxes are always visible when selection is the main activity. | reference/material-foundations/interaction-selection.md | yes | Regions, row 4: links Data table, whose rows carry a checkbox for selection |
| One primary task per page, with empty space to focus attention. | reference/material-foundations/usability-overview.md | yes | Best practices, "Let the table fill the main area"; Regions, row 3: one primary action |
| The commands and tools for the data (or its view) appear automatically when the user works with it. | reference/desktop-guides/windows-1999-ch03-basic-concepts.md | yes | Regions, row 4: actions for the selected rows sit in the table's bar |
| Going from one to two panes with an item selected shows both panes with that item's details. | reference/material-foundations/layout-canonical-examples-list-detail.md | yes | Behaviour, A narrower window: widening the window reopens the pane on the same row |
| Make one action prominent, and only one: the Do and don't pair of one primary button against three | reference/patterns/tool-page.md | yes | Regions, row 3: links Page header, whose Do and don't, pair 2 draws one primary button against three |
| A 1 px rule where the side pane meets the table, not a thick bar or a gap with a shadow: the Do and don't pair | reference/patterns/tool-page.md | yes | Regions, closing line: links App shell, which owns the lines where regions meet |

## Tagged for this page, belonging elsewhere

- tool-page-20, patterns/tool-page.md: App shell resets the main area on a page change, and Panel keeps sections open until the page closes; those pages own it
- layout-canonical-examples-list-detail-12, material-foundations/layout-canonical-examples-list-detail.md: App shell resets the main area on a page change, and Panel keeps sections open until the page closes; those pages own it
- tool-page-43, patterns/tool-page.md: recent searches belong to Top bar, which says only "Search opens its results as a page of their own"
- 1987-input-and-editing-07, apple-desktop/1987-input-and-editing.md: canvas and drawing tools; no template here holds a canvas
- 1992-menus-108, apple-desktop/1992-menus.md: canvas and drawing tools; no template here holds a canvas
- 1987-input-and-editing-47, apple-desktop/1987-input-and-editing.md: canvas and drawing tools
- 1987-input-and-editing-50, apple-desktop/1987-input-and-editing.md: canvas and drawing tools
- 1987-input-and-editing-74, apple-desktop/1987-input-and-editing.md: canvas and drawing tools
- 1987-input-and-editing-88, apple-desktop/1987-input-and-editing.md: canvas and drawing tools
- w99-ap-04, desktop-guides/windows-1999-appendixes.md: canvas and drawing tools
- 1987-input-and-editing-87, apple-desktop/1987-input-and-editing.md: canvas and drawing tools
- 1987-philosophy-58, apple-desktop/1987-philosophy.md: current mode or tool; no page holds modes
- 1992-principles-46, apple-desktop/1992-principles.md: current mode or tool; no page holds modes
- 1992-menus-104, apple-desktop/1992-menus.md: current tool or swatch; no page holds tool palettes
- 1992-principles-21, apple-desktop/1992-principles.md: canvas and document editing
- 1992-windows-60, apple-desktop/1992-windows.md: canvas and drawing tools
- w99-15-50, desktop-guides/windows-1999-ch15-special-design-considerations.md: canvas and drawing tools (zoom)
- 1992-windows-65, apple-desktop/1992-windows.md: canvas and drawing tools
- 1992-windows-80, apple-desktop/1992-windows.md: text and canvas editing
- 1992-windows-100, apple-desktop/1992-windows.md: canvas and split documents
- 2014-controls-and-views-130, apple-desktop/2014-controls-and-views.md: column view for a tree; no template browses a tree
- 2014-controls-and-views-131, apple-desktop/2014-controls-and-views.md: column resizing; the Data table page does not cover it (a Data table gap, not a tool-page one)
- 2014-menus-74, apple-desktop/2014-menus.md: rich-text editing toolbars
- 2014-windows-50, apple-desktop/2014-windows.md: full screen or focused mode; no page the tool page links mentions it (Layout does not)
- 2014-windows-51, apple-desktop/2014-windows.md: full screen or focused mode; no page the tool page links mentions it (Layout does not)
- 2014-windows-52, apple-desktop/2014-windows.md: full screen or focused mode; no page the tool page links mentions it (Layout does not)
- 2014-windows-53, apple-desktop/2014-windows.md: full screen or focused mode; no page the tool page links mentions it (Layout does not)
- going-full-screen-01, apple-foundations/going-full-screen.md: full screen or focused mode; no page the tool page links mentions it (Layout does not)
- going-full-screen-03, apple-foundations/going-full-screen.md: full screen or focused mode; no page the tool page links mentions it (Layout does not)
- going-full-screen-06, apple-foundations/going-full-screen.md: full screen or focused mode; no page the tool page links mentions it (Layout does not)
- w95-10-67, desktop-guides/windows-1995-ch10-integrating-with-the-system.md: full screen or focused mode; no page the tool page links mentions it (Layout does not)
- layout-breakpoints-overview-13, material-foundations/layout-breakpoints-overview.md: full screen or focused mode; no page the tool page links mentions it (Layout does not)
- 2014-windows-56, apple-desktop/2014-windows.md: games and video playback
- multitasking-03, apple-foundations/multitasking.md: games and video playback
- multitasking-12, apple-foundations/multitasking.md: games and video playback
- multitasking-15, apple-foundations/multitasking.md: games and video playback
- going-full-screen-09, apple-foundations/going-full-screen.md: games and video playback
- inclusion-09, apple-foundations/inclusion.md: onboarding; no template holds it
- printing-04, apple-foundations/printing.md: printing; no template holds it
- gnc-04-58, desktop-guides/gnome-current-patterns-controls.md: sliders; Form or a canvas page
- gnc-04-59, desktop-guides/gnome-current-patterns-controls.md: sliders; Form or a canvas page
- gnc-04-60, desktop-guides/gnome-current-patterns-controls.md: sliders; Form or a canvas page
- nx93-06-68, desktop-guides/nextstep-1993-ch06-menus.md: new and read-only documents
- nx93-06-70, desktop-guides/nextstep-1993-ch06-menus.md: new and read-only documents
- w95-ap-45, desktop-guides/windows-1995-appendixes.md: belongs to Panel
- w99-10-50, desktop-guides/windows-1999-ch10-window-management.md: project commands; no template holds them
- w99-11-89, desktop-guides/windows-1999-ch11-integrating-with-the-system.md: settings pages; Form or a settings page
- w99-11-90, desktop-guides/windows-1999-ch11-integrating-with-the-system.md: settings pages; Form or a settings page
- w99-11-123, desktop-guides/windows-1999-ch11-integrating-with-the-system.md: settings pages; Form or a settings page
- reading-page-88, patterns/reading-page.md: not used on a tool page; the Do and don't drawing of cards above the table is a don't, not a use
