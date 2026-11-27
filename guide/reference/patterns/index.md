---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# Patterns and templates: reference index

What Apple's Human Interface Guidelines and Material 3 say about each pattern and template in `ia.py`, and what this system takes from them. One note per page: `reference/patterns/<id>.md`. Each note ends with a "For this system" table (ID, Practice, Verdict, How or why left, Guide page) that the page's trace in `trace/patterns/` or `trace/templates/` cites row by row. Above the table, "Source rules, word for word" lists every rule on the source pages the note carries, in the source's own words (each Apple paragraph that opens with a bold rule, each Material do, don't and caution caption), each with the rows that decide it; and a "Page sections" part maps the rows onto the sections the guide page must have (usage, anatomy, best practices, do and don't, specs and accessibility for a pattern; purpose, regions, choices, best practices and do and don't for a template), says how the source pages are laid out, numbers the anatomy parts or regions, and gives the do and don't pairs the sources show.

`check.py` in this folder checks every note: `python3 -I design/guide/reference/patterns/check.py`. With `--live` it reads Apple's and Material's indexes and every cited page again from the live sites, and fails a page in scope that no note covers or a rule that is not carried word for word with its rows.

How the pages were read: each Apple page from its JSON at `https://developer.apple.com/tutorials/data/design/human-interface-guidelines/<page>.json`, converted to text with every block kept (headings, paragraphs, lists, asides, tables, tabs and image descriptions); each Material page through `https://r.jina.ai/<page url>`, which renders the page and returns its text with figure descriptions. Read on 2026-11-26, each page in full.

## Notes

| Note | Guide page | Apple pages | Material 3 pages | Source rules | Practices | Anatomy parts or regions | Do and don't pairs |
|---|---|---|---|---|---|---|---|
| [top-bar.md](top-bar.md) | Top bar | 11 | 12 | 154 | 154 | 7 | 5 |
| [nav-bar.md](nav-bar.md) | Nav bar | 6 | 14 | 80 | 83 | 6 | 5 |
| [page-header.md](page-header.md) | Page header | 11 | 12 | 27 | 96 | 7 | 6 |
| [app-shell.md](app-shell.md) | App shell | 8 | 12 | 91 | 89 | 5 | 5 |
| [card.md](card.md) | Card | 4 | 6 | 25 | 85 | 6 | 4 |
| [panel.md](panel.md) | Panel and section stack | 5 | 9 | 25 | 89 | 6 | 5 |
| [data-table.md](data-table.md) | Data table | 8 | 4 | 86 | 96 | 8 | 6 |
| [chart.md](chart.md) | Chart | 4 | 1 | 43 | 62 | 8 | 4 |
| [images.md](images.md) | Images and logos | 5 | 3 | 92 | 77 | 5 | 6 |
| [form.md](form.md) | Form | 8 | 2 | 63 | 88 | 7 | 6 |
| [popover-dialog.md](popover-dialog.md) | Popover and dialog | 6 | 11 | 97 | 101 | 6 | 6 |
| [messages.md](messages.md) | Toast, banner and callout | 6 | 5 | 97 | 80 | 5 | 6 |
| [tool-page.md](tool-page.md) | Tool page | 12 | 13 | 18 | 89 | 6 | 6 |
| [reading-page.md](reading-page.md) | Reading page | 9 | 11 | 68 | 102 | 7 | 6 |
| [dashboard.md](dashboard.md) | Dashboard | 8 | 7 | 50 | 67 | 6 | 6 |

## Apple pages read

| Page | URL | Read for |
|---|---|---|
| Action sheets | https://developer.apple.com/design/human-interface-guidelines/action-sheets | popover-dialog |
| Alerts | https://developer.apple.com/design/human-interface-guidelines/alerts | popover-dialog, messages |
| App icons | https://developer.apple.com/design/human-interface-guidelines/app-icons | images |
| Boxes | https://developer.apple.com/design/human-interface-guidelines/boxes | card, panel, dashboard |
| Branding | https://developer.apple.com/design/human-interface-guidelines/branding | images |
| Charting data | https://developer.apple.com/design/human-interface-guidelines/charting-data | data-table, chart, dashboard |
| Charts | https://developer.apple.com/design/human-interface-guidelines/charts | chart, dashboard |
| Collections | https://developer.apple.com/design/human-interface-guidelines/collections | card, dashboard |
| Column views | https://developer.apple.com/design/human-interface-guidelines/column-views | nav-bar, app-shell, data-table |
| Combo boxes | https://developer.apple.com/design/human-interface-guidelines/combo-boxes | form |
| Context menus | https://developer.apple.com/design/human-interface-guidelines/context-menus | data-table |
| Designing for macOS | https://developer.apple.com/design/human-interface-guidelines/designing-for-macos | app-shell, tool-page, reading-page, dashboard |
| Disclosure controls | https://developer.apple.com/design/human-interface-guidelines/disclosure-controls | panel |
| Drag and drop | https://developer.apple.com/design/human-interface-guidelines/drag-and-drop | data-table, chart, tool-page |
| Entering data | https://developer.apple.com/design/human-interface-guidelines/entering-data | form |
| Feedback | https://developer.apple.com/design/human-interface-guidelines/feedback | form, messages |
| File management | https://developer.apple.com/design/human-interface-guidelines/file-management | tool-page |
| Gauges | https://developer.apple.com/design/human-interface-guidelines/gauges | chart, dashboard |
| Going full screen | https://developer.apple.com/design/human-interface-guidelines/going-full-screen | app-shell |
| Image views | https://developer.apple.com/design/human-interface-guidelines/image-views | images |
| Image wells | https://developer.apple.com/design/human-interface-guidelines/image-wells | images |
| Images | https://developer.apple.com/design/human-interface-guidelines/images | images, reading-page |
| Labels | https://developer.apple.com/design/human-interface-guidelines/labels | top-bar, page-header |
| Layout | https://developer.apple.com/design/human-interface-guidelines/layout | nav-bar, app-shell, tool-page, reading-page, dashboard |
| Lists and tables | https://developer.apple.com/design/human-interface-guidelines/lists-and-tables | data-table, tool-page |
| Loading | https://developer.apple.com/design/human-interface-guidelines/loading | messages |
| Lockups | https://developer.apple.com/design/human-interface-guidelines/lockups | card |
| Managing accounts | https://developer.apple.com/design/human-interface-guidelines/managing-accounts | top-bar, page-header |
| Managing notifications | https://developer.apple.com/design/human-interface-guidelines/managing-notifications | messages |
| Modality | https://developer.apple.com/design/human-interface-guidelines/modality | popover-dialog |
| Multitasking | https://developer.apple.com/design/human-interface-guidelines/multitasking | app-shell, tool-page |
| Notifications | https://developer.apple.com/design/human-interface-guidelines/notifications | messages |
| Offering help | https://developer.apple.com/design/human-interface-guidelines/offering-help | top-bar, page-header, reading-page |
| Outline views | https://developer.apple.com/design/human-interface-guidelines/outline-views | nav-bar, panel, data-table |
| Panels | https://developer.apple.com/design/human-interface-guidelines/panels | panel, popover-dialog |
| Path controls | https://developer.apple.com/design/human-interface-guidelines/path-controls | top-bar, page-header |
| Pickers | https://developer.apple.com/design/human-interface-guidelines/pickers | form |
| Popovers | https://developer.apple.com/design/human-interface-guidelines/popovers | popover-dialog |
| Scroll views | https://developer.apple.com/design/human-interface-guidelines/scroll-views | reading-page |
| Search fields | https://developer.apple.com/design/human-interface-guidelines/search-fields | top-bar, page-header |
| Searching | https://developer.apple.com/design/human-interface-guidelines/searching | top-bar, page-header, data-table, tool-page |
| Segmented controls | https://developer.apple.com/design/human-interface-guidelines/segmented-controls | top-bar, page-header |
| Settings | https://developer.apple.com/design/human-interface-guidelines/settings | form |
| Sheets | https://developer.apple.com/design/human-interface-guidelines/sheets | popover-dialog |
| Sidebars | https://developer.apple.com/design/human-interface-guidelines/sidebars | nav-bar, app-shell, tool-page |
| Split views | https://developer.apple.com/design/human-interface-guidelines/split-views | nav-bar, app-shell, panel, tool-page |
| Steppers | https://developer.apple.com/design/human-interface-guidelines/steppers | form |
| Tab bars | https://developer.apple.com/design/human-interface-guidelines/tab-bars | nav-bar |
| Tab views | https://developer.apple.com/design/human-interface-guidelines/tab-views | top-bar, page-header |
| Text fields | https://developer.apple.com/design/human-interface-guidelines/text-fields | form |
| Text views | https://developer.apple.com/design/human-interface-guidelines/text-views | reading-page |
| The menu bar | https://developer.apple.com/design/human-interface-guidelines/the-menu-bar | top-bar, page-header |
| Token fields | https://developer.apple.com/design/human-interface-guidelines/token-fields | form |
| Toolbars | https://developer.apple.com/design/human-interface-guidelines/toolbars | top-bar, page-header, tool-page |
| Typography | https://developer.apple.com/design/human-interface-guidelines/typography | reading-page |
| Undo and redo | https://developer.apple.com/design/human-interface-guidelines/undo-and-redo | data-table, messages, tool-page |
| Web views | https://developer.apple.com/design/human-interface-guidelines/web-views | reading-page |
| Widgets | https://developer.apple.com/design/human-interface-guidelines/widgets | card, dashboard |
| Windows | https://developer.apple.com/design/human-interface-guidelines/windows | top-bar, page-header, app-shell, tool-page |
| Writing | https://developer.apple.com/design/human-interface-guidelines/writing | reading-page |

## Material 3 pages read

| Page | URL | Read for |
|---|---|---|
| Blog: Top tips for data accessibility | https://m3.material.io/blog/data-visualization-accessibility | chart |
| App bars: accessibility | https://m3.material.io/components/app-bars/accessibility | top-bar, page-header |
| App bars: guidelines | https://m3.material.io/components/app-bars/guidelines | top-bar, page-header |
| App bars: overview | https://m3.material.io/components/app-bars/overview | top-bar, page-header |
| App bars: specs | https://m3.material.io/components/app-bars/specs | top-bar, page-header |
| Badges: accessibility | https://m3.material.io/components/badges/accessibility | nav-bar |
| Badges: guidelines | https://m3.material.io/components/badges/guidelines | nav-bar |
| Badges: overview | https://m3.material.io/components/badges/overview | nav-bar |
| Badges: specs | https://m3.material.io/components/badges/specs | nav-bar |
| Bottom sheets: guidelines | https://m3.material.io/components/bottom-sheets/guidelines | popover-dialog |
| Bottom sheets: overview | https://m3.material.io/components/bottom-sheets/overview | popover-dialog |
| Cards: accessibility | https://m3.material.io/components/cards/accessibility | card |
| Cards: guidelines | https://m3.material.io/components/cards/guidelines | card, dashboard |
| Cards: overview | https://m3.material.io/components/cards/overview | card |
| Cards: specs | https://m3.material.io/components/cards/specs | card |
| Carousel: guidelines | https://m3.material.io/components/carousel/guidelines | images |
| Carousel: overview | https://m3.material.io/components/carousel/overview | images |
| Dialogs: accessibility | https://m3.material.io/components/dialogs/accessibility | popover-dialog |
| Dialogs: guidelines | https://m3.material.io/components/dialogs/guidelines | popover-dialog |
| Dialogs: overview | https://m3.material.io/components/dialogs/overview | popover-dialog |
| Dialogs: specs | https://m3.material.io/components/dialogs/specs | popover-dialog |
| Divider: guidelines | https://m3.material.io/components/divider/guidelines | card, panel |
| Lists: accessibility | https://m3.material.io/components/lists/accessibility | panel, data-table |
| Lists: guidelines | https://m3.material.io/components/lists/guidelines | card, panel, data-table |
| Lists: overview | https://m3.material.io/components/lists/overview | panel, data-table |
| Lists: specs | https://m3.material.io/components/lists/specs | panel, data-table |
| Navigation bar: guidelines | https://m3.material.io/components/navigation-bar/guidelines | nav-bar |
| Navigation bar: overview | https://m3.material.io/components/navigation-bar/overview | nav-bar |
| Navigation drawer: accessibility | https://m3.material.io/components/navigation-drawer/accessibility | nav-bar |
| Navigation drawer: guidelines | https://m3.material.io/components/navigation-drawer/guidelines | nav-bar |
| Navigation drawer: overview | https://m3.material.io/components/navigation-drawer/overview | nav-bar |
| Navigation drawer: specs | https://m3.material.io/components/navigation-drawer/specs | nav-bar |
| Navigation rail: accessibility | https://m3.material.io/components/navigation-rail/accessibility | nav-bar |
| Navigation rail: guidelines | https://m3.material.io/components/navigation-rail/guidelines | nav-bar, app-shell |
| Navigation rail: overview | https://m3.material.io/components/navigation-rail/overview | nav-bar |
| Navigation rail: specs | https://m3.material.io/components/navigation-rail/specs | nav-bar |
| Search: accessibility | https://m3.material.io/components/search/accessibility | top-bar, page-header |
| Search: guidelines | https://m3.material.io/components/search/guidelines | top-bar, page-header |
| Search: overview | https://m3.material.io/components/search/overview | top-bar, page-header |
| Search: specs | https://m3.material.io/components/search/specs | top-bar, page-header |
| Side sheets: accessibility | https://m3.material.io/components/side-sheets/accessibility | panel, popover-dialog |
| Side sheets: guidelines | https://m3.material.io/components/side-sheets/guidelines | panel, popover-dialog, tool-page |
| Side sheets: overview | https://m3.material.io/components/side-sheets/overview | panel, popover-dialog, tool-page |
| Side sheets: specs | https://m3.material.io/components/side-sheets/specs | panel, popover-dialog |
| Snackbar: accessibility | https://m3.material.io/components/snackbar/accessibility | messages |
| Snackbar: guidelines | https://m3.material.io/components/snackbar/guidelines | messages |
| Snackbar: overview | https://m3.material.io/components/snackbar/overview | messages |
| Snackbar: specs | https://m3.material.io/components/snackbar/specs | messages |
| Text fields: accessibility | https://m3.material.io/components/text-fields/accessibility | form |
| Text fields: guidelines | https://m3.material.io/components/text-fields/guidelines | form |
| Toolbars: accessibility | https://m3.material.io/components/toolbars/accessibility | top-bar, page-header |
| Toolbars: guidelines | https://m3.material.io/components/toolbars/guidelines | top-bar, page-header, tool-page |
| Toolbars: overview | https://m3.material.io/components/toolbars/overview | top-bar, page-header |
| Toolbars: specs | https://m3.material.io/components/toolbars/specs | top-bar, page-header |
| Tooltips: guidelines | https://m3.material.io/components/tooltips/guidelines | popover-dialog |
| Content design: alt text | https://m3.material.io/foundations/content-design/alt-text | images, reading-page |
| Content design: notifications | https://m3.material.io/foundations/content-design/notifications | messages |
| Desktop | https://m3.material.io/foundations/desktop | app-shell, tool-page, dashboard |
| Breakpoints: overview | https://m3.material.io/foundations/layout/breakpoints/overview | app-shell |
| Canonical examples: feed | https://m3.material.io/foundations/layout/canonical-examples/feed | reading-page, dashboard |
| Canonical layout examples: list-detail | https://m3.material.io/foundations/layout/canonical-examples/list-detail | tool-page |
| Canonical layout examples: overview | https://m3.material.io/foundations/layout/canonical-examples/overview | tool-page, reading-page, dashboard |
| Canonical layout examples: supporting pane | https://m3.material.io/foundations/layout/canonical-examples/supporting-pane | tool-page, reading-page |
| Grids and spacing: grids | https://m3.material.io/foundations/layout/grids-spacing/grids | app-shell, reading-page, dashboard |
| Grids and spacing: spacing | https://m3.material.io/foundations/layout/grids-spacing/spacing | app-shell, tool-page, reading-page, dashboard |
| Layout overview: adaptive design | https://m3.material.io/foundations/layout/layout-overview/adaptive-design | app-shell, tool-page |
| Layout overview: overview | https://m3.material.io/foundations/layout/layout-overview/overview | app-shell, tool-page, reading-page |
| Layout overview: parts of layout | https://m3.material.io/foundations/layout/layout-overview/parts-of-layout | app-shell, tool-page, reading-page, dashboard |
| Scaffold: bars | https://m3.material.io/foundations/layout/scaffold/bars | app-shell |
| Scaffold: overview | https://m3.material.io/foundations/layout/scaffold/overview | app-shell, tool-page |
| Scaffold: panes | https://m3.material.io/foundations/layout/scaffold/panes | app-shell, tool-page, reading-page |
| Scaffold: rails | https://m3.material.io/foundations/layout/scaffold/rails | app-shell |
| Typography: applying type | https://m3.material.io/styles/typography/applying-type | reading-page |
| Typography: overview | https://m3.material.io/styles/typography/overview | reading-page |

## Pages that could not be read

| Source | Page | URL | What happened |
|---|---|---|---|
| Material 3 | Banners | https://m3.material.io/components/banners/overview | Not on the site: the page returns 404 ("Target URL returned error 404: Not Found"). Material 3's components index lists no banner. `messages.md` rests on the snackbar and the content design notifications page for Material's side. |
| Material 3 | Data tables | https://m3.material.io/components/data-tables/overview | Not on the site: the URL returns the site's generic landing text, not a component page, and the components index lists no data table. `data-table.md` rests on lists for Material's side. |
| Material 3 | Charts, data visualisation | (none) | Not on the site: the components, foundations and styles indexes list no chart page. The only Material text on charts is the blog article https://m3.material.io/blog/data-visualization-accessibility, read for `chart.md`. |

Every other page was read in full. 15 Material pages were refused once by the reader with HTTP 429 (too many requests), or returned only the site's menu before the page had drawn; each was fetched again more slowly, with a render wait, and read in full. They are app bars: accessibility; side sheets: guidelines and accessibility; badges: overview and guidelines; carousel: overview and guidelines; text fields: accessibility; layout grids, spacing, breakpoints, scaffold bars; desktop; content design notifications; applying type.

Two parts of Material pages could not be read, though the pages themselves were:

- The token tables on each specs tab. They are drawn in an interactive viewer ("Select a component variant below to see its elements, attributes, tokens, and their values"). The reader returns the viewer's heading but not its tables, and rendering it with shadow DOM needs a reader key (HTTP 401). The measurement tables, anatomy and figure descriptions on the same tabs were read, and the notes take Material's values from them and from the guidelines tabs. Where a specs tab gives its measurements only in a figure (app bars, navigation rail, snackbar), the note says so.
- Short videos on several guidelines tabs (cards, side sheets, lists, toolbars, layout panes). Only their captions are text, and the notes keep the captions.

## Pages in each index that no pattern or template draws on

Apple's components index (developer.apple.com/design/human-interface-guidelines/components) and patterns index
(…/patterns), and Material 3's components index (m3.material.io/components), were each read for pages that match a
pattern or template of this system. The pages not read for these notes, and why:

| Source | Pages | Slugs | Why |
|---|---|---|---|
| Apple components | Buttons, Menus, Pop-up buttons, Pull-down buttons, Edit menus, Toggles, Progress indicators | `buttons`, `menus`, `pop-up-buttons`, `pull-down-buttons`, `edit-menus`, `toggles`, `progress-indicators` | Components of this system: read for `reference/components/` |
| Apple components | Home Screen quick actions, Ornaments, Page controls, Virtual keyboards, Digit entry views, Activity rings, Rating indicators, App Shortcuts, Complications, Controls, Live Activities, Snippets, Status bars, Top Shelf, Watch faces | `home-screen-quick-actions`, `ornaments`, `page-controls`, `virtual-keyboards`, `digit-entry-views`, `activity-rings`, `rating-indicators`, `app-shortcuts`, `complications`, `controls`, `live-activities`, `snippets`, `status-bars`, `top-shelf`, `watch-faces` | Phone, watch, TV and headset only, or system features with no counterpart in a page at 1440 px |
| Apple components | Activity views, Dock menus, Color wells, Sliders | `activity-views`, `dock-menus`, `color-wells`, `sliders` | No pattern or template of this system holds them (sharing sheets, the macOS Dock, colour picking, sliders) |
| Apple patterns | Collaboration and sharing, Launching, Live-viewing apps, Onboarding, Playing audio, Playing haptics, Playing video, Printing, Ratings and reviews, Workouts | `collaboration-and-sharing`, `launching`, `live-viewing-apps`, `onboarding`, `playing-audio`, `playing-haptics`, `playing-video`, `printing`, `ratings-and-reviews`, `workouts` | No pattern or template of this system matches them; each has its note in `reference/apple-foundations/` |
| Apple foundations | All foundation pages | (foundations index) | Read in full for `reference/apple-foundations/`; Layout, Typography, Writing, Images, Branding and App icons were also read here for what they say about a pattern or template |
| Material 3 components | All buttons, Buttons, Button groups, Icon buttons, Split button, Segmented buttons, Checkbox, Radio button, Switch, Menus, Tabs, Progress indicators, Loading indicator, Tooltips (overview, specs, accessibility), Text fields (overview, specs) | `all-buttons`, `buttons`, `button-groups`, `icon-buttons`, `split-button`, `segmented-buttons`, `checkbox`, `radio-button`, `switch`, `menus`, `tabs`, `progress-indicators`, `loading-indicator` | Components of this system: read for `reference/components/` |
| Material 3 components | FAB, Extended FAB, FAB menu, Chips, Date pickers, Time pickers, Sliders, Scroll fields | `floating-action-button`, `extended-fab`, `fab-menu`, `chips`, `date-pickers`, `time-pickers`, `sliders`, `scroll-fields` | No pattern or template of this system holds them |
| Material 3 foundations and styles | All other foundation and style pages | (foundations and styles indexes) | Read in full for `reference/material-foundations/` |

Rows the notes mark as not on the site:

- data-table.md: Material 3 | Data tables: not on the site | https://m3.material.io/components/data-tables/overview returns the site's generic landing page, not a component page
- chart.md: Material 3 | Data visualisation component or foundation page: not on the site | No chart or data visualisation page in the components, foundations or styles indexes
- messages.md: Material 3 | Banners | https://m3.material.io/components/banners/overview (not on the site: 404)
