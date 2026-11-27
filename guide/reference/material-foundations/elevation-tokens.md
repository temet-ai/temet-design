---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Elevation: Tokens
source: https://m3.material.io/styles/elevation/tokens
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [elevation, button, card, menu, popover-dialog, top-bar, nav-bar, tooltip, panel, tabs]
---

# Elevation: Tokens

> Elevation is the distance between two surfaces on the z-axis

## Page structure

Third of three tabs. "On this page": Tokens; Component elevation. The Tokens section holds a script token widget that the capture could not render (shows only "Close"). Component elevation has one table: Resting level | Component | DP Height. No figures, no do / don't.

## Rules, guidance and values

### Tokens

- Elevation levels are implemented with tokens. Surface tint colour is deprecated; use the level tokens 0 to 5 instead.
- Token values (the page widget was not readable; these come from Google's published token file, https://github.com/material-components/material-web/blob/main/tokens/versions/latest/sass/_md-sys-elevation.scss, via https://github.com/material-components/material-web/tree/main/tokens/versions/latest/sass):
  - md.sys.elevation.level0: 0 px
  - level1: 1 px
  - level2: 3 px
  - level3: 6 px
  - level4: 8 px
  - level5: 12 px
  - surface-tint-color: md.sys.color.primary (deprecated)

### Component elevation

Most components have a default elevation. It only says where a component sits relative to others, including when hovered or focused (usually one level up). Elevation has no shadow or value of its own by default.

| Resting level | Components | dp |
|---|---|---|
| 5 | not assigned as a resting level | 12 |
| 4 | not assigned as a resting level | 8 |
| 3 | Date pickers, Dialogs (modal), Extended FAB, FAB, FAB menu (close button), Search, Time pickers | 6 |
| 2 | App bar (scrolled), Menu, Navigation bar, Rich tooltip, Toolbar | 3 |
| 1 | Banner, Bottom sheet (modal), Button (elevated), Card (elevated), Chips (elevated), Navigation drawer (modal), Side sheet (modal) | 1 |
| 0 | App bar (not scrolled), Buttons (filled, tonal, outlined), Button groups, Cards (filled, outlined), Carousel, Chips, Dialog (full-screen), Extended FAB and FAB (in navigation rail), FAB menu (list items), Icon buttons, List, Navigation rail, Segmented button, Side sheet (docked), Slider, Split button, Tabs | 0 |

## Where Apple's guidance differs

- Bars: Material puts a scrolled app bar, navigation bar and toolbar at level 2 (3 dp). Apple has bars as a translucent material over content with a scroll-edge effect, no shadow (apple-foundations/materials.md#materials-03, apple-foundations/layout.md#layout-05). Follow Apple.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| elevation-tokens-01 | Implement elevation as level tokens; do not use a surface tint by level. | adapt | Tokens: flat (no shadow), --depth-card, --depth-raised, --depth-overlay; no tint (static hueless greys). | elevation |
| elevation-tokens-02 | Level 0 = 0 dp. | adapt | Flat: no shadow; separation by tone and --rule. | elevation |
| elevation-tokens-03 | Level 1 = 1 dp. | adapt | --depth-card. | elevation |
| elevation-tokens-04 | Level 2 = 3 dp. | adapt | --depth-raised. | elevation |
| elevation-tokens-05 | Level 3 = 6 dp. | adapt | --depth-overlay. | elevation |
| elevation-tokens-06 | Level 4 = 8 dp and level 5 = 12 dp, interaction states only. | adapt | No extra tokens: hover and drag step one level up within the four, capped at --depth-overlay. | elevation, interaction |
| elevation-tokens-07 | Elevation says only where a component sits; hover or focus usually raises it one level. | adapt | Hover raises an elevated item one level by shadow; focus shows the focus ring, not a level change. | interaction, elevation |
| elevation-tokens-08 | Modal dialogs, date and time pickers and search rest at level 3. | adapt | Dialogs and pickers: --depth-overlay over --scrim; an open search suggestions list: --depth-overlay. | popover-dialog, text-field |
| elevation-tokens-09 | Floating action buttons rest at level 3. | leave | outside the desktop-only scope: the FAB is a phone pattern; desktop primary actions sit in the top bar or page header. | - |
| elevation-tokens-10 | Menus and rich tooltips rest at level 2. | adapt | Menus, popovers and tooltips: --depth-overlay, because they float above everything and close on outside click. | menu, tooltip, popover-dialog |
| elevation-tokens-11 | Scrolled app bar, navigation bar and toolbar rest at level 2. | adapt | Apple differs (apple-foundations/materials.md#materials-03): follow Apple: top bar and nav bar stay flat, a translucent chrome material that content scrolls under, with a scroll-edge fade. | top-bar, nav-bar |
| elevation-tokens-12 | Banner, elevated button, elevated card, elevated chips rest at level 1. | adapt | Elevated card: --depth-card. Banners are inline messages: flat. Buttons are flat (no elevated button variant). | card, inline-message, button |
| elevation-tokens-13 | Modal bottom sheet, modal navigation drawer and modal side sheet rest at level 1. | adapt | A modal side panel or overlaid nav drawer sits on --depth-overlay over --scrim, since it covers content. Bottom sheet is outside desktop scope. | panel, nav-bar |
| elevation-tokens-14 | Unscrolled app bar, filled, tonal and outlined buttons, filled and outlined cards, lists, tabs, navigation rail, docked side sheet, slider, segmented and split buttons, full-screen dialog rest at level 0. | adopt | Flat: buttons, filled and outlined cards, lists, tabs, nav bar, docked panels, data tables. | button, card, tabs, nav-bar, panel, data-table |
