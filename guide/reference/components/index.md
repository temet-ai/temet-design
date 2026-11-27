---
session_id:
  - 702eec7a-648c-49b5-bac2-3e5dde9cdd4a
task: R3
---

# Component reference notes: index

One note per component in ia.py's Components section, from the matching pages of Apple's Human Interface Guidelines and of Material 3, each read in full. Each note gives what both sources say (usage, anatomy, variants, states, behaviour, best practices, do and don't, measurements, accessibility; macOS for Apple, tokens for Material), quotes every Apple bold-led rule and every Material Do, Don't and Caution caption word for word (`### Rules in full`, `### Do, don't and caution in full`), compares the two, and ends with `## For this system`: one row per practice, ID `<id>-NN`, verdict adopt, adapt or leave, a leave reason from BRIEF.md's allowed list, the source, and the guide page that owns the rule.

`python3 -I design/guide/reference/components/check.py` checks the notes and this index against the live sites (`--offline` checks only the files). How the pages were read: Apple pages from the HIG's own JSON (`https://developer.apple.com/tutorials/data/design/human-interface-guidelines/<page>.json`); Material tabs through `https://r.jina.ai/<page url>`, each fetched twice (once with the proxy's cache off) and the fuller copy kept. Material's specs tabs draw their token tables by script, so those values come from Material's published token files (listed below).

## Notes

| Component | Note | Rows | Adopt | Adapt | Leave | Apple pages | Material components |
|---|---|---|---|---|---|---|---|
| Button | [button.md](button.md) | 105 | 56 | 40 | 9 | buttons, offering-help | all-buttons, buttons, icon-buttons, button-groups, split-button |
| Link | [link.md](link.md) | 45 | 35 | 7 | 3 | text-views, web-views, buttons, color, writing, accessibility | buttons |
| Menu | [menu.md](menu.md) | 100 | 74 | 23 | 3 | menus, context-menus, pull-down-buttons, edit-menus, the-menu-bar | menus |
| Text field | [text-field.md](text-field.md) | 90 | 47 | 37 | 6 | text-fields, search-fields, token-fields, combo-boxes, entering-data, searching | text-fields, search, chips |
| Checkbox and radio | [checkbox-radio.md](checkbox-radio.md) | 58 | 42 | 14 | 2 | toggles, entering-data | checkbox, radio-button |
| Select | [select.md](select.md) | 60 | 43 | 15 | 2 | pop-up-buttons, pickers, combo-boxes | menus, text-fields |
| Switch | [switch.md](switch.md) | 40 | 29 | 9 | 2 | toggles | switch |
| Tabs | [tabs.md](tabs.md) | 68 | 33 | 30 | 5 | tab-views, segmented-controls, tab-bars | tabs, segmented-buttons |
| Navigation item | [nav-item.md](nav-item.md) | 75 | 34 | 32 | 9 | sidebars, outline-views, disclosure-controls, tab-bars | navigation-drawer, navigation-rail, navigation-bar, lists |
| Status label | [status-label.md](status-label.md) | 53 | 22 | 24 | 7 | labels, color, accessibility | badges, chips |
| Inline message | [inline-message.md](inline-message.md) | 68 | 40 | 23 | 5 | alerts, feedback, entering-data | snackbar, text-fields |
| Progress | [progress.md](progress.md) | 65 | 36 | 22 | 7 | progress-indicators, gauges, loading | progress-indicators, loading-indicator |
| Tooltip | [tooltip.md](tooltip.md) | 50 | 30 | 17 | 3 | offering-help, buttons | tooltips |

## Apple pages read

| Page | URL | Read | Notes |
|---|---|---|---|
| Accessibility | https://developer.apple.com/design/human-interface-guidelines/accessibility | for its passages on links (link) and colour never alone (status-label); noted in full in ../apple-foundations/ | link, status-label |
| Alerts | https://developer.apple.com/design/human-interface-guidelines/alerts | read in full | inline-message |
| Buttons | https://developer.apple.com/design/human-interface-guidelines/buttons | read in full | button, link, tooltip |
| Color | https://developer.apple.com/design/human-interface-guidelines/color | for its passages on link colour (link) and status colours (status-label); noted in full in ../apple-foundations/ | link, status-label |
| Combo boxes | https://developer.apple.com/design/human-interface-guidelines/combo-boxes | read in full | text-field, select |
| Context menus | https://developer.apple.com/design/human-interface-guidelines/context-menus | read in full | menu |
| Disclosure controls | https://developer.apple.com/design/human-interface-guidelines/disclosure-controls | read in full | nav-item |
| Edit menus | https://developer.apple.com/design/human-interface-guidelines/edit-menus | read in full | menu |
| Entering data | https://developer.apple.com/design/human-interface-guidelines/entering-data | read in full | text-field, checkbox-radio, inline-message |
| Feedback | https://developer.apple.com/design/human-interface-guidelines/feedback | read in full | inline-message |
| Gauges | https://developer.apple.com/design/human-interface-guidelines/gauges | read in full | progress |
| Labels | https://developer.apple.com/design/human-interface-guidelines/labels | read in full | status-label |
| Loading | https://developer.apple.com/design/human-interface-guidelines/loading | read in full | progress |
| Menus | https://developer.apple.com/design/human-interface-guidelines/menus | read in full | menu |
| Offering help | https://developer.apple.com/design/human-interface-guidelines/offering-help | read in full | button, tooltip |
| Outline views | https://developer.apple.com/design/human-interface-guidelines/outline-views | read in full | nav-item |
| Pickers | https://developer.apple.com/design/human-interface-guidelines/pickers | read in full | select |
| Pop-up buttons | https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons | read in full | select |
| Progress indicators | https://developer.apple.com/design/human-interface-guidelines/progress-indicators | read in full | progress |
| Pull-down buttons | https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons | read in full | menu |
| Search fields | https://developer.apple.com/design/human-interface-guidelines/search-fields | read in full | text-field |
| Searching | https://developer.apple.com/design/human-interface-guidelines/searching | read in full | text-field |
| Segmented controls | https://developer.apple.com/design/human-interface-guidelines/segmented-controls | read in full | tabs |
| Sidebars | https://developer.apple.com/design/human-interface-guidelines/sidebars | read in full | nav-item |
| Tab bars | https://developer.apple.com/design/human-interface-guidelines/tab-bars | read in full | tabs, nav-item |
| Tab views | https://developer.apple.com/design/human-interface-guidelines/tab-views | read in full | tabs |
| Text fields | https://developer.apple.com/design/human-interface-guidelines/text-fields | read in full | text-field |
| Text views | https://developer.apple.com/design/human-interface-guidelines/text-views | read in full | link |
| The menu bar | https://developer.apple.com/design/human-interface-guidelines/the-menu-bar | read in full | menu |
| Toggles | https://developer.apple.com/design/human-interface-guidelines/toggles | read in full | checkbox-radio, switch |
| Token fields | https://developer.apple.com/design/human-interface-guidelines/token-fields | read in full | text-field |
| Web views | https://developer.apple.com/design/human-interface-guidelines/web-views | read in full | link |
| Writing | https://developer.apple.com/design/human-interface-guidelines/writing | for its passages on link text (link); noted in full in ../apple-foundations/ | link |

## Material tabs read

Each component's four tabs: overview, specs, guidelines, accessibility.

| Tab | URL | Read | Notes |
|---|---|---|---|
| All buttons: overview | https://m3.material.io/components/all-buttons/overview | read in full (a hub page linking each button type; every tab address serves the same hub) | button |
| All buttons: specs | https://m3.material.io/components/all-buttons/specs | read in full (a hub page linking each button type; every tab address serves the same hub) | button |
| All buttons: guidelines | https://m3.material.io/components/all-buttons/guidelines | read in full (a hub page linking each button type; every tab address serves the same hub) | button |
| All buttons: accessibility | https://m3.material.io/components/all-buttons/accessibility | read in full (a hub page linking each button type; every tab address serves the same hub) | button |
| Badge: overview | https://m3.material.io/components/badges/overview | read in full | status-label |
| Badge: specs | https://m3.material.io/components/badges/specs | read in full | status-label |
| Badge: guidelines | https://m3.material.io/components/badges/guidelines | read in full | status-label |
| Badge: accessibility | https://m3.material.io/components/badges/accessibility | read in full | status-label |
| Button groups: overview | https://m3.material.io/components/button-groups/overview | read in full | button |
| Button groups: specs | https://m3.material.io/components/button-groups/specs | read in full | button |
| Button groups: guidelines | https://m3.material.io/components/button-groups/guidelines | read in full | button |
| Button groups: accessibility | https://m3.material.io/components/button-groups/accessibility | read in full | button |
| Buttons: overview | https://m3.material.io/components/buttons/overview | read in full | button, link |
| Buttons: specs | https://m3.material.io/components/buttons/specs | read in full | button, link |
| Buttons: guidelines | https://m3.material.io/components/buttons/guidelines | read in full | button, link |
| Buttons: accessibility | https://m3.material.io/components/buttons/accessibility | read in full | button, link |
| Checkbox: overview | https://m3.material.io/components/checkbox/overview | read in full | checkbox-radio |
| Checkbox: specs | https://m3.material.io/components/checkbox/specs | read in full | checkbox-radio |
| Checkbox: guidelines | https://m3.material.io/components/checkbox/guidelines | read in full | checkbox-radio |
| Checkbox: accessibility | https://m3.material.io/components/checkbox/accessibility | read in full | checkbox-radio |
| Chips: overview | https://m3.material.io/components/chips/overview | read in full | text-field, status-label |
| Chips: specs | https://m3.material.io/components/chips/specs | read in full | text-field, status-label |
| Chips: guidelines | https://m3.material.io/components/chips/guidelines | read in full | text-field, status-label |
| Chips: accessibility | https://m3.material.io/components/chips/accessibility | read in full | text-field, status-label |
| Icon buttons: overview | https://m3.material.io/components/icon-buttons/overview | read in full | button |
| Icon buttons: specs | https://m3.material.io/components/icon-buttons/specs | read in full | button |
| Icon buttons: guidelines | https://m3.material.io/components/icon-buttons/guidelines | read in full | button |
| Icon buttons: accessibility | https://m3.material.io/components/icon-buttons/accessibility | read in full | button |
| Lists: overview | https://m3.material.io/components/lists/overview | read in full | nav-item |
| Lists: specs | https://m3.material.io/components/lists/specs | read in full | nav-item |
| Lists: guidelines | https://m3.material.io/components/lists/guidelines | read in full | nav-item |
| Lists: accessibility | https://m3.material.io/components/lists/accessibility | read in full | nav-item |
| Loading indicator - Material Design 3: overview | https://m3.material.io/components/loading-indicator/overview | read in full | progress |
| Loading indicator - Material Design 3: specs | https://m3.material.io/components/loading-indicator/specs | read in full | progress |
| Loading indicator - Material Design 3: guidelines | https://m3.material.io/components/loading-indicator/guidelines | read in full | progress |
| Loading indicator - Material Design 3: accessibility | https://m3.material.io/components/loading-indicator/accessibility | read in full | progress |
| Menus: overview | https://m3.material.io/components/menus/overview | read in full | menu, select |
| Menus: specs | https://m3.material.io/components/menus/specs | read in full | menu, select |
| Menus: guidelines | https://m3.material.io/components/menus/guidelines | read in full | menu, select |
| Menus: accessibility | https://m3.material.io/components/menus/accessibility | read in full | menu, select |
| Navigation bar: overview | https://m3.material.io/components/navigation-bar/overview | read in full | nav-item |
| Navigation bar: specs | https://m3.material.io/components/navigation-bar/specs | read in full | nav-item |
| Navigation bar: guidelines | https://m3.material.io/components/navigation-bar/guidelines | read in full | nav-item |
| Navigation bar: accessibility | https://m3.material.io/components/navigation-bar/accessibility | read in full | nav-item |
| Navigation drawer: overview | https://m3.material.io/components/navigation-drawer/overview | read in full | nav-item |
| Navigation drawer: specs | https://m3.material.io/components/navigation-drawer/specs | read in full | nav-item |
| Navigation drawer: guidelines | https://m3.material.io/components/navigation-drawer/guidelines | read in full | nav-item |
| Navigation drawer: accessibility | https://m3.material.io/components/navigation-drawer/accessibility | read in full | nav-item |
| Navigation rail: overview | https://m3.material.io/components/navigation-rail/overview | read in full | nav-item |
| Navigation rail: specs | https://m3.material.io/components/navigation-rail/specs | read in full | nav-item |
| Navigation rail: guidelines | https://m3.material.io/components/navigation-rail/guidelines | read in full | nav-item |
| Navigation rail: accessibility | https://m3.material.io/components/navigation-rail/accessibility | read in full | nav-item |
| Progress indicators: overview | https://m3.material.io/components/progress-indicators/overview | read in full | progress |
| Progress indicators: specs | https://m3.material.io/components/progress-indicators/specs | read in full | progress |
| Progress indicators: guidelines | https://m3.material.io/components/progress-indicators/guidelines | read in full | progress |
| Progress indicators: accessibility | https://m3.material.io/components/progress-indicators/accessibility | read in full | progress |
| Radio button: overview | https://m3.material.io/components/radio-button/overview | read in full | checkbox-radio |
| Radio button: specs | https://m3.material.io/components/radio-button/specs | read in full | checkbox-radio |
| Radio button: guidelines | https://m3.material.io/components/radio-button/guidelines | read in full | checkbox-radio |
| Radio button: accessibility | https://m3.material.io/components/radio-button/accessibility | read in full | checkbox-radio |
| Search: overview | https://m3.material.io/components/search/overview | read in full | text-field |
| Search: specs | https://m3.material.io/components/search/specs | read in full | text-field |
| Search: guidelines | https://m3.material.io/components/search/guidelines | read in full | text-field |
| Search: accessibility | https://m3.material.io/components/search/accessibility | read in full | text-field |
| Segmented button: overview | https://m3.material.io/components/segmented-buttons/overview | read in full | tabs |
| Segmented button: specs | https://m3.material.io/components/segmented-buttons/specs | read in full | tabs |
| Segmented button: guidelines | https://m3.material.io/components/segmented-buttons/guidelines | read in full | tabs |
| Segmented button: accessibility | https://m3.material.io/components/segmented-buttons/accessibility | read in full | tabs |
| Snackbar - Material Design 3: overview | https://m3.material.io/components/snackbar/overview | read in full | inline-message |
| Snackbar - Material Design 3: specs | https://m3.material.io/components/snackbar/specs | read in full | inline-message |
| Snackbar - Material Design 3: guidelines | https://m3.material.io/components/snackbar/guidelines | read in full | inline-message |
| Snackbar - Material Design 3: accessibility | https://m3.material.io/components/snackbar/accessibility | read in full | inline-message |
| Split buttons: overview | https://m3.material.io/components/split-button/overview | read in full | button |
| Split buttons: specs | https://m3.material.io/components/split-button/specs | read in full | button |
| Split buttons: guidelines | https://m3.material.io/components/split-button/guidelines | read in full | button |
| Split buttons: accessibility | https://m3.material.io/components/split-button/accessibility | read in full | button |
| Switch: overview | https://m3.material.io/components/switch/overview | read in full | switch |
| Switch: specs | https://m3.material.io/components/switch/specs | read in full | switch |
| Switch: guidelines | https://m3.material.io/components/switch/guidelines | read in full | switch |
| Switch: accessibility | https://m3.material.io/components/switch/accessibility | read in full | switch |
| Tabs: overview | https://m3.material.io/components/tabs/overview | read in full | tabs |
| Tabs: specs | https://m3.material.io/components/tabs/specs | read in full | tabs |
| Tabs: guidelines | https://m3.material.io/components/tabs/guidelines | read in full | tabs |
| Tabs: accessibility | https://m3.material.io/components/tabs/accessibility | read in full | tabs |
| Text fields: overview | https://m3.material.io/components/text-fields/overview | read in full | text-field, select, inline-message |
| Text fields: specs | https://m3.material.io/components/text-fields/specs | read in full | text-field, select, inline-message |
| Text fields: guidelines | https://m3.material.io/components/text-fields/guidelines | read in full | text-field, select, inline-message |
| Text fields: accessibility | https://m3.material.io/components/text-fields/accessibility | read in full | text-field, select, inline-message |
| Tooltips: overview | https://m3.material.io/components/tooltips/overview | read in full | tooltip |
| Tooltips: specs | https://m3.material.io/components/tooltips/specs | read in full | tooltip |
| Tooltips: guidelines | https://m3.material.io/components/tooltips/guidelines | read in full | tooltip |
| Tooltips: accessibility | https://m3.material.io/components/tooltips/accessibility | read in full | tooltip |

## Material token files read

Material's specs tabs draw their token tables by script; these files hold the same tokens with px values.

- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-assist-chip.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-badge.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-banner.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-checkbox.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-circular-progress-indicator.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-elevated-button.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-autocomplete.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-button.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-icon-button.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-menu-button.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-select.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-text-field.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-tonal-button.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-tonal-icon-button.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filter-chip.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-icon-button.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-input-chip.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-linear-progress-indicator.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-list.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-menu.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-navigation-bar.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-navigation-drawer.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-navigation-rail.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-outlined-autocomplete.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-outlined-button.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-outlined-icon-button.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-outlined-menu-button.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-outlined-segmented-button.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-outlined-select.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-outlined-text-field.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-plain-tooltip.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-primary-navigation-tab.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-radio-button.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-rich-tooltip.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-search-bar.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-secondary-navigation-tab.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-snackbar.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-standard-menu-button.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-suggestion-chip.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-switch.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-elevation.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-motion.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-shape.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-state.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-typescale.scss
- https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-text-button.scss

## Pages that could not be read or do not exist

- https://m3.material.io/components/banners: Material 3 has no such page; the address serves the site's home page. The inline-message note uses the banner token file instead.
- Neither source has a link page or a status label page; link.md and status-label.md say which pages stand in and why.
- Every other page and tab in scope was served and read in full; none was refused.

## Pages the live indexes list that are not in these notes

check.py fails on any page the live indexes add until it is placed here or in scope.

| Source | Page | Why not here |
|---|---|---|
| Apple | https://developer.apple.com/design/human-interface-guidelines/action-sheets | outside the desktop-only scope: iOS |
| Apple | https://developer.apple.com/design/human-interface-guidelines/activity-rings | outside the desktop-only scope: watchOS |
| Apple | https://developer.apple.com/design/human-interface-guidelines/activity-views | outside the desktop-only scope: iOS share sheet |
| Apple | https://developer.apple.com/design/human-interface-guidelines/app-shortcuts | a system surface of Apple's platforms, not a component an app or site draws |
| Apple | https://developer.apple.com/design/human-interface-guidelines/boxes | a pattern or template page: reference/patterns/ notes it |
| Apple | https://developer.apple.com/design/human-interface-guidelines/charts | a pattern or template page: reference/patterns/ notes it |
| Apple | https://developer.apple.com/design/human-interface-guidelines/collections | a pattern or template page: reference/patterns/ notes it |
| Apple | https://developer.apple.com/design/human-interface-guidelines/color-wells | no component of this system matches it (ia.py's Components section) |
| Apple | https://developer.apple.com/design/human-interface-guidelines/column-views | no component of this system matches it (ia.py's Components section) |
| Apple | https://developer.apple.com/design/human-interface-guidelines/complications | a system surface of Apple's platforms, not a component an app or site draws |
| Apple | https://developer.apple.com/design/human-interface-guidelines/controls | a system surface of Apple's platforms, not a component an app or site draws |
| Apple | https://developer.apple.com/design/human-interface-guidelines/digit-entry-views | outside the desktop-only scope: watchOS and tvOS |
| Apple | https://developer.apple.com/design/human-interface-guidelines/dock-menus | a system surface of Apple's platforms, not a component an app or site draws |
| Apple | https://developer.apple.com/design/human-interface-guidelines/home-screen-quick-actions | outside the desktop-only scope: iOS Home Screen |
| Apple | https://developer.apple.com/design/human-interface-guidelines/image-views | a pattern or template page: reference/patterns/ notes it |
| Apple | https://developer.apple.com/design/human-interface-guidelines/image-wells | no component of this system matches it (ia.py's Components section) |
| Apple | https://developer.apple.com/design/human-interface-guidelines/lists-and-tables | a pattern or template page: reference/patterns/ notes it |
| Apple | https://developer.apple.com/design/human-interface-guidelines/live-activities | a system surface of Apple's platforms, not a component an app or site draws |
| Apple | https://developer.apple.com/design/human-interface-guidelines/lockups | outside the desktop-only scope: tvOS |
| Apple | https://developer.apple.com/design/human-interface-guidelines/notifications | a system surface of Apple's platforms, not a component an app or site draws |
| Apple | https://developer.apple.com/design/human-interface-guidelines/ornaments | outside the desktop-only scope: visionOS |
| Apple | https://developer.apple.com/design/human-interface-guidelines/page-controls | outside the desktop-only scope: iOS and tvOS |
| Apple | https://developer.apple.com/design/human-interface-guidelines/panels | a pattern or template page: reference/patterns/ notes it |
| Apple | https://developer.apple.com/design/human-interface-guidelines/path-controls | no component of this system matches it (ia.py's Components section) |
| Apple | https://developer.apple.com/design/human-interface-guidelines/popovers | a pattern or template page: reference/patterns/ notes it |
| Apple | https://developer.apple.com/design/human-interface-guidelines/rating-indicators | no component of this system matches it (ia.py's Components section) |
| Apple | https://developer.apple.com/design/human-interface-guidelines/scroll-views | a pattern or template page: reference/patterns/ notes it |
| Apple | https://developer.apple.com/design/human-interface-guidelines/sheets | a pattern or template page: reference/patterns/ notes it |
| Apple | https://developer.apple.com/design/human-interface-guidelines/sliders | no component of this system matches it (ia.py's Components section) |
| Apple | https://developer.apple.com/design/human-interface-guidelines/snippets | a system surface of Apple's platforms, not a component an app or site draws |
| Apple | https://developer.apple.com/design/human-interface-guidelines/split-views | a pattern or template page: reference/patterns/ notes it |
| Apple | https://developer.apple.com/design/human-interface-guidelines/status-bars | a system surface of Apple's platforms, not a component an app or site draws |
| Apple | https://developer.apple.com/design/human-interface-guidelines/steppers | no component of this system matches it (ia.py's Components section) |
| Apple | https://developer.apple.com/design/human-interface-guidelines/toolbars | a pattern or template page: reference/patterns/ notes it |
| Apple | https://developer.apple.com/design/human-interface-guidelines/top-shelf | a system surface of Apple's platforms, not a component an app or site draws |
| Apple | https://developer.apple.com/design/human-interface-guidelines/virtual-keyboards | outside the desktop-only scope: on-screen keyboards |
| Apple | https://developer.apple.com/design/human-interface-guidelines/watch-faces | a system surface of Apple's platforms, not a component an app or site draws |
| Apple | https://developer.apple.com/design/human-interface-guidelines/widgets | a system surface of Apple's platforms, not a component an app or site draws |
| Apple | https://developer.apple.com/design/human-interface-guidelines/windows | a pattern or template page: reference/patterns/ notes it |
| Material | https://m3.material.io/components/app-bars | a pattern or template page: reference/patterns/ notes it |
| Material | https://m3.material.io/components/bottom-sheets | outside the desktop-only scope: phone sheet |
| Material | https://m3.material.io/components/cards | a pattern or template page: reference/patterns/ notes it |
| Material | https://m3.material.io/components/carousel | no component of this system matches it (ia.py's Components section) |
| Material | https://m3.material.io/components/date-pickers | no component of this system matches it (ia.py's Components section) |
| Material | https://m3.material.io/components/dialogs | a pattern or template page: reference/patterns/ notes it |
| Material | https://m3.material.io/components/divider | a building block: reference/material-foundations/ and the divider page |
| Material | https://m3.material.io/components/extended-fab | outside the desktop-only scope: phone floating action |
| Material | https://m3.material.io/components/fab-menu | outside the desktop-only scope: phone floating action |
| Material | https://m3.material.io/components/floating-action-button | outside the desktop-only scope: phone floating action |
| Material | https://m3.material.io/components/scroll-fields | no component of this system matches it (ia.py's Components section) |
| Material | https://m3.material.io/components/side-sheets | a pattern or template page: reference/patterns/ notes it |
| Material | https://m3.material.io/components/sliders | no component of this system matches it (ia.py's Components section) |
| Material | https://m3.material.io/components/time-pickers | no component of this system matches it (ia.py's Components section) |
| Material | https://m3.material.io/components/toolbars | a pattern or template page: reference/patterns/ notes it |
