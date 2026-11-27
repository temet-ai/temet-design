---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Elevation: Overview
source: https://m3.material.io/styles/elevation/overview
also_served_at: [https://m3.material.io/styles/elevation]
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [elevation, surface, interaction]
---

# Elevation: Overview

> Elevation is the distance between two surfaces on the z-axis

## Page structure

Three tabs: Overview (this note), Applying elevation, Tokens. "On this page": Availability & resources; Differences from M2; All surfaces and components have elevation values (with sub-headings Resting elevation (default) and Changing elevation). Below the "On this page" list sits a six-bullet summary. Figures: one front-and-side diagram with two numbered callouts; an M2 / M3 comparison pair of concentric-square diagrams, each captioned ("M2: ...", "M3: ..."); one screenshot of a FAB with shadow; two videos (surfaces moving, a button lifting on hover). No do / don't pairs. One table (resources).

## Rules, guidance and values

### Summary bullets

- Elevation applies to all surfaces and components.
- Tokens codify the z-axis distance so components appear consistently relative to each other.
- Tokens carry no shadow or colour; each platform decides the shadow and values for each level.
- Elevation can be shown as tonal surface colour or as shadow.
- Avoid changing the default elevation of Material 3 components.
- Use a small number of elevation levels.

Elevation is measured as distance along the z-axis in dp. Figure: a light surface at 1 dp and a darker one at 8 dp, seen from the front (1), and from the side showing a 7 dp difference (2). Caption: elevation is the distance between elements; the product applies colour to represent it.

### Availability & resources

Design: Figma Design Kit, available. Implementation: Flutter (ElevationOverlay), Jetpack Compose, MDC-Android (surface colours), MWC-Web (elevation component), all available.

### Differences from M2

- Shadows: not on every level by default; use shadows only when needed for extra protection against a background or to encourage interaction.
- Colour: new colour mappings, compatible with dynamic colour.
- Levels: elevation is now described as levels.
- Figures: "M2: Shadows applied at all levels" (inner square at 12 dp with a bigger shadow than outer at 3 dp); "M3: Using color instead of shadows to communicate elevation" (no shadows, the higher inner square is tonally darker than the outer one at level 2).

### All surfaces and components have elevation values

Surfaces at different elevations:
1. Let surfaces move in front of and behind others (content scrolling behind app bars).
2. Reflect spatial relationships (a FAB's shadow shows it is separate from a card collection).
3. Focus attention on the highest surface (a dialog appearing in front of everything).

Elevation can be shown by shadows or other cues, such as a surface fill with a tone difference.

#### Resting elevation (default)

Every component has a default resting elevation; avoid changing it. Figure: FAB with shadow, "All components have a default elevation which should be used".

#### Changing elevation

Components change elevation in response to system events or interaction such as hover, and the change is the same across all similar elements. Example: hovering a FAB raises it one level, 3 to 4; all Material buttons rise one level on hover. Video caption: hovering a button increases its elevation to show interaction.

## Where Apple's guidance differs

- Bars: Material separates a scrolled app bar from content by tone or level; Apple has bars float as a translucent material that content scrolls under, no shadow (apple-foundations/materials.md#materials-03, apple-foundations/layout.md#layout-05). Follow Apple for the top bar and nav bar.

Otherwise Apple has no levels scale of its own on this topic.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| elevation-overview-01 | Every surface and component has an elevation value. | adapt | Every surface class sits on one of the system's four levels: level 0 (flat, no shadow: --ground, --surface, --sunken), card (--depth-card), raised (--depth-raised), overlay (--depth-overlay). | elevation, surface |
| elevation-overview-02 | Elevation is a token naming a level; the platform supplies the shadow or colour. | adapt | Level tokens are the --depth-* shadows (plus flat); components use the token, never a literal box-shadow. | elevation |
| elevation-overview-03 | Show elevation with tonal surface colour or with shadow. | adapt | Flat separation by grey tone (--ground under --surface, --sunken inset) and 1 px --rule borders; shadows only on the card, raised and overlay levels. | elevation, surface |
| elevation-overview-04 | Do not change a component's default elevation. | adopt | Each component page states its level; pages may not override it. | elevation, card, menu, popover-dialog |
| elevation-overview-05 | Use few elevation levels. | adapt | Four levels in all; Material's six (0 to 5) map onto them (see elevation-tokens). | elevation |
| elevation-overview-06 | Measure elevation as distance on the z-axis, in dp. | adapt | The system names levels, not distances; Material 1 dp → --depth-card, 3 dp → --depth-raised, 6 dp and up → --depth-overlay. | elevation |
| elevation-overview-07 | Use shadows only for protection against a busy background or to encourage interaction, not on every level by default. | adopt | Flat surfaces carry no shadow; shadows mark things that float (cards over busy content, menus, dialogs) or a hover lift. | elevation |
| elevation-overview-08 | Higher surfaces read as tonally different from the surface below. | adapt | Static greys: a floating --surface (white) over --ground (#F3F3F3); no tinting by level. | elevation, colour |
| elevation-overview-09 | Elevation lets surfaces move in front of and behind each other, such as content scrolling behind app bars. | adapt | Apple differs (apple-foundations/materials.md#materials-03): follow Apple: content scrolls under the top bar, which is a translucent chrome material at level 0, not a shadowed bar. | elevation, top-bar, app-shell |
| elevation-overview-10 | Elevation shows spatial relationships, such as a floating action standing apart from a collection. | adopt | A floating item takes a higher level than the content it floats over. | elevation |
| elevation-overview-11 | The highest elevation takes the attention, as a dialog does. | adopt | Dialogs sit on --depth-overlay above --scrim; nothing else sits on overlay at the same time except menus and toasts opened from it. | elevation, popover-dialog |
| elevation-overview-12 | Components change elevation in response to interaction or system events, consistently across similar elements. | adopt | Same rule for every element of a kind; stated per state on the interaction page. | interaction, elevation |
| elevation-overview-13 | Hover raises a component by one level (FAB 3 to 4; all buttons one level). | adapt | Hover on an elevated item (a clickable card) moves it one level up, card → raised, capped at overlay; flat buttons change fill, not level. Shadow only changes; the item does not move (nothing moves on a state change). | interaction, card, button |
