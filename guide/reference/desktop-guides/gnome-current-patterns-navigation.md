---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "GNOME Human Interface Guidelines: Navigation (patterns/nav)"
document: gnome-current
chapters:
  - Navigation (patterns/nav)
  - Browsing (patterns/nav/browsing)
  - View Switchers (patterns/nav/view-switchers)
  - Tabs (patterns/nav/tabs)
  - Sidebars (patterns/nav/sidebars)
  - Search (patterns/nav/search)
source: https://developer.gnome.org/hig/
pages: 6
read: in full
---

# Navigation (patterns/nav) (GNOME HIG (current))

## What it covers
The navigation patterns combine with containers to give an app its structure: browsing (back button), view switchers (three to five equal views), tabs (a changing set of items), sidebars (a list of locations) and search. Pages in order: Navigation, Browsing, View Switchers, Tabs, Sidebars, Search.

## Principles
- The back button sits in a fixed, recognisable place.
- Header bars follow what the current view shows.
- Search should be live, fast, global and tolerant, and never the only way to find things.

## Rules and values
### Navigation (patterns/nav)
- Navigation patterns plus containers create the structure of an app; see the navigation guidelines.
- Patterns: Browsing, View Switchers, Tabs, Sidebars, Search.

### Browsing (patterns/nav/browsing)
#### Intro
- Browsing changes what a view shows: users open views by clicking items or links and return with the back button. Web browsers and file managers rely on it; smaller forms navigate content collections or multiple views of settings or information.
#### Guidelines
- In left-to-right locales the back button's standard position is top-left; the position is part of recognition.
- Follow the general navigation guidelines when designing a structure.
- Header bars update to reflect the current view: heading, controls, and switching between a primary and secondary menu.
- Support the standard navigation shortcuts.
#### API Reference
- Libadwaita AdwNavigationView.

### View Switchers (patterns/nav/view-switchers)
#### Intro
- A control for switching between a small number of predefined views (a music app: artists, albums, playlists). Figure: view switcher in the title.
#### Guidelines
- Rule of thumb: three to five views; more calls for a sidebar.
- Label views with header capitalization and nouns, not verbs (Albums, Updates); give labels similar length.
- When used for preferences, do not make controls in one view affect controls in another (users will not find the dependency).
- Switcher buttons can indicate activity in a view (new content available).
- Move the switcher to the bottom window edge if the window is too narrow for the header bar (ViewSwitcher and ViewSwitcherBar).
#### API Reference
- Libadwaita AdwViewSwitcher, AdwViewSwitcherBar.

### Tabs (patterns/nav/tabs)
#### Intro
- Tabs let a window hold a mutable set of content items (pages, documents, images); mainly editors and browsers. Figure: tab bar.
#### Guidelines
- A tab may have an icon and a label; use both only if necessary.
- Labels short and concise with the most useful part first so the label still works when ellipsized.
- Tab bar presence varies: always shown if tabs are integral; or hidden until there is more than one tab.
- Each tab has a context menu: Move to New Window (if supported), Close as the last item; optional Duplicate, Pin/Unpin, Mute, Reload.
- No left or right wording in tab context menus (wrong in right-to-left locales).
- Optional features, more common in web browsers: a needs-attention indicator, pinning and unpinning, clickable indicator icons (mainly audio output, with mute).
#### Standard Keyboard Shortcuts
- Support these where possible (the app may have conflicting shortcuts).

| Keys | Function |
|---|---|
| Ctrl+T | Create a new tab |
| Ctrl+W | Close the current tab |
| Ctrl+Page Up | Switch to the next tab |
| Ctrl+PageDown | Switch to the previous tab |
| Ctrl+Home/End | Switch to first/last tab |
| Ctrl+Tab | Switch tabs |
| Alt+1–9 | Switch to one of the first nine tabs |
#### API Reference
- Libadwaita AdwTabBar, AdwTabView, AdwTabOverview.

### Sidebars (patterns/nav/sidebars)
#### Intro
- A vertical panel with a list of locations; clicking one navigates to it. Like a utility pane in look, different in role and behaviour. Figure: adaptive sidebar at wide size.
#### When to Use
- When more views are needed than a view switcher holds.
- For dynamic locations (a messaging app) and where users switch back and forth often.
- Avoid for apps with rich or immersive content (the sidebar distracts).
#### Guidelines
- Order the list by usefulness; large dynamic lists usually put recently updated items first.
- Header bar controls that affect the sidebar list go above the list.
- Rows can hold several lines of text and images; keep the most important information visible and the look clean.
#### API Reference
- Libadwaita AdwNavigationSplitView.

### Search (patterns/nav/search)
#### Intro
- Search finds items by filtering available content. Find is different: it moves to and highlights the searched content instead of filtering. Figure: search bar.
#### When to Use
- Provide search when there are more items than can be easily displayed and items have a textual component (documents, recent files, choosing a country).
- Consistent availability lets users rely on it.
- Do not rely on search exclusively; some users never use it; plan how users find items without it.
#### The Search Bar
- The standard is a search bar that slides down from beneath the header bar; in primary windows it is hidden until activated.
- Three ways to activate: typing even when the field is not focused ("type to search"); Ctrl+F; the search button in the header bar, which toggles.
- If search is especially important, the entry can sit elsewhere and be permanently visible.
#### Search Results
- Search should be live: the content view updates as text is entered.
- Results must return quickly.
- If nothing matches, give feedback in the content view; often a simple "No results" label is enough.
- Show results incrementally as collected, not after all are in.
#### Additional Guidance
- Search is global and returns results from all views, not only the current one.
- Tolerate mistakes: approximate (fuzzy) matching; suggest similar matches or related content.
- Permit a broad range of matching terms (a city list matches country or region).
- Order results so the most relevant come first.
#### API Reference
- GTK 4 GtkSearchBar, GtkSearchEntry.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| gnc-03-01 | Browsing: click an item or link to open a view; a back button returns. | adopt | | nav-bar, page-header |
| gnc-03-02 | The back button sits at the top-left in left-to-right locales. | adopt | | page-header, top-bar |
| gnc-03-03 | The header bar updates with the current view: heading, controls, primary or secondary menu. | adopt | | top-bar, page-header |
| gnc-03-04 | Support the standard navigation shortcuts. | adopt | | interaction |
| gnc-03-05 | A view switcher holds three to five predefined views; more means a sidebar. | adapt | Use tabs for three to five views, nav items in a sidebar for more | tabs, nav-item |
| gnc-03-06 | View labels use header capitalization, nouns not verbs, similar length. | adapt | Nouns of similar length; case follows the system's one rule for tabs and nav items | tabs, writing |
| gnc-03-07 | In preferences, controls in one view never affect controls in another. | adopt | | tabs, form |
| gnc-03-08 | View switcher buttons can show activity (new content). | adapt | Show a status label with icon, word and colour, never colour alone | tabs, status-label |
| gnc-03-09 | The switcher moves to the bottom edge when the window is too narrow. | leave | outside the desktop-only scope: narrow widths | - |
| gnc-03-10 | Tabs hold a mutable set of items (pages, documents, images). | adopt | | tabs |
| gnc-03-11 | A tab has an icon and a label only when both are needed. | adopt | | tabs, icons |
| gnc-03-12 | Tab labels are short, with the useful part first, so ellipsizing keeps them useful. | adopt | | tabs, writing |
| gnc-03-13 | Tab bar always shown if tabs are integral, else hidden until more than one tab. | adopt | | tabs |
| gnc-03-14 | Each tab has a context menu: Move to New Window (if supported), optional Duplicate, Pin/Unpin, Mute, Reload, Close last. | adopt | | tabs, menu |
| gnc-03-15 | No left or right wording in tab menus. | adopt | | tabs, writing |
| gnc-03-16 | Tabs may show an attention indicator, pinning and clickable indicator icons (audio mute). | adapt | Attention indicator as icon plus word plus colour; pinning and audio only where the app has them | tabs, status-label |
| gnc-03-17 | Tab shortcuts: Ctrl+T new, Ctrl+W close, Ctrl+Page Up and Page Down switch, Ctrl+Home/End first or last, Ctrl+Tab switch, Alt+1–9 first nine tabs. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: Command is the modifier (Close is Command-W); show both forms, and note the source lists Page Up as next and Page Down as previous | tabs, interaction |
| gnc-03-18 | A sidebar lists locations; clicking one navigates to it. | adopt | | nav-item, nav-bar |
| gnc-03-19 | Use a sidebar for more views than a view switcher holds, dynamic locations, frequent switching. | adopt | | nav-bar, app-shell |
| gnc-03-20 | Avoid sidebars for rich or immersive content. | adopt | | app-shell, reading-page |
| gnc-03-21 | Order sidebar items by usefulness; dynamic lists put recently updated first. | adopt | | nav-item, nav-bar |
| gnc-03-22 | Header bar controls that affect the sidebar go above the list. | adopt | | nav-bar, top-bar |
| gnc-03-23 | Sidebar rows can have several lines and images; keep the key information visible. | adopt | | nav-item |
| gnc-03-24 | Provide search when there are more text items than fit on screen; do not rely on it alone. | adopt | | text-field, data-table |
| gnc-03-25 | Search filters; find moves to and highlights. | adopt | | text-field |
| gnc-03-26 | The search bar slides down under the header bar, hidden until activated. | adapt | A search field in the top bar or above the table, shown on activation without a slide animation beyond the motion tokens | text-field, top-bar |
| gnc-03-27 | Activate search by type-to-search, Ctrl+F or a toggling search button. | adapt | Command+F is Apple's find; keep type-to-search and the toggling button | text-field, interaction |
| gnc-03-28 | If search is central, keep the entry permanently visible elsewhere. | adopt | | text-field, tool-page |
| gnc-03-29 | Search is live: results update as the user types, and arrive quickly and incrementally. | adopt | | text-field, progress |
| gnc-03-30 | With no results, say so in the content view ("No results"). | adopt | | messages, data-table |
| gnc-03-31 | Search is global across all views. | adopt | | text-field, nav-bar |
| gnc-03-32 | Tolerate mistakes (fuzzy matching, suggestions) and broad matching terms. | adopt | | text-field |
| gnc-03-33 | Order results by relevance. | adopt | | data-table |
