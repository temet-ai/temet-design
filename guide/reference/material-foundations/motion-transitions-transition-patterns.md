---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Transitions: Transition patterns"
source: https://m3.material.io/styles/motion/transitions/transition-patterns
also_served_at: [https://m3.material.io/styles/motion/transitions]
section: Styles
read: in full
applies_to_desktop: partly
guide_pages: [motion, card, data-table, tabs, nav-bar, app-shell, popover-dialog, menu, messages, tooltip, panel, top-bar, progress]
---

# Transitions: Transition patterns

> Transitions help guide people as they navigate an app

## Page structure

Two tabs: Transition patterns (this note) and Applying transitions. Starred note box, an intro with a numbered list of six patterns, then "On this page" one section per pattern: Container transform (sub-headings Between full-screen views, Within a screen); Forward and backward; Lateral; Top level; Enter and exit (Within screen bounds, Beyond screen bounds); Skeleton loaders. Each section opens with "Commonly used with" and "Read more" bullets, a paragraph, and captioned videos (30 in all, some with numbered Android / iOS comparisons). No do / don't pairs, tables or token widgets.

## Rules, guidance and values

### Note and intro

- M3 transitions use the legacy easing and duration system; they will move to the physics system later.
- Transitions are short animations connecting elements or full-screen views. They help people understand how an app works, make it feel high quality, and should be the top priority of a motion implementation.
- Six patterns: container transform; forward and backward; lateral; top level; enter and exit; skeleton loaders.

### Container transform

- Transforms an element to show more detail, e.g. a card expanding into a details page. Used with cards, lists, image galleries, search boxes, sheets, FABs, chips.
- Persistent elements connect start and end states; usually the container (a shape enclosing an area), or an important element such as a hero image. Creates the strongest relationship of all patterns and is perceived as the most expressive.
- Videos: opening an app and a card; between full-screen views (image to full screen; list item to full screen; card and search box to full screen); within a screen (expanding search box; FAB with persistent container and icon; expanding sheet).

### Forward and backward

- Navigating between consecutive hierarchy levels, e.g. inbox to thread. Used with lists, cards, buttons, links.
- Horizontal slide means forward or back. Android fades as screens slide (less travel than full width). iOS uses parallax (background slides slower than foreground). Both reduce motion.
- Videos: Android and iOS defaults; filled button on Android; card on iOS; search icon button on Android; list item on a tablet.

### Lateral

- Between peers at the same hierarchy level, e.g. tabs of a content library. Used with tabs, carousels, image galleries.
- Slides like forward/backward but without fade or parallax; elements grouped and sliding in unison show a peer relationship and hint at swiping.
- Videos: tapping or swiping tabs; swiping a photo album; a carousel.

### Top level

- Between top-level destinations, e.g. tapping a navigation bar item. Used with navigation bar, rail, drawer.
- Exiting screen quickly fades out, then entering screen fades in. No grouping or persistent elements, since destinations aren't necessarily related.
- Videos: navigation bar; navigation drawer; navigation rail.

### Enter and exit

- Introduces or removes a component, within screen bounds (dialog over an app) or across them (drawer, bottom sheet).
- Within bounds (FABs, dialogs, menus, snackbars, time pickers, tooltips): Android expands and collapses along x or y; scale and z-axis motion is avoided because it implies elevation change, which doesn't match M3's reduced elevation model. iOS scales uniformly to enter, fades to exit.
- Direction is set by location, expanding away from the nearest edge: a menu at the top expands downward, a snackbar at the bottom upward. Videos: menu expanding down; snackbar and FAB.
- Beyond bounds (app bars, banners, navigation bar, rail, drawer, sheets): Android expands/collapses along x or y while sliding, emphasising shape; iOS slides without changing shape.
- A side sheet can enter at the same elevation as main content (coplanar), shrinking the content area. Video.
- Components can enter and exit off-screen on scroll to give more space: top app bar and navigation bar slide off and on during scroll. Videos.
- Entry location builds a spatial model: notification from the top (drawer pulls from the top); nav drawer from the left; bottom sheet and keyboard from the bottom (easiest to reach).

### Skeleton loaders

- Transition from a temporary loading state to the loaded UI. Skeletons hint where content will appear; combined with other transitions they reduce perceived latency and stabilise layout.
- A subtle pulse shows indeterminate progress, travelling from top left to bottom right. Once loaded, content quickly fades in on top of the skeleton. Videos: after launch; pulse; fade-in.

## Where Apple's guidance differs

- Apple: avoid sustained oscillation and stop looping motion under reduced motion (apple-foundations/motion.md#motion-15, apple-foundations/accessibility.md#accessibility-31). Material's pulsing skeleton loops; follow Apple: pulse with low amplitude, cycle not near 5 s, and static under reduced motion.
- Apple: keep the top bar and nav bar still during content transitions (motion.md#motion-17). Material slides app bars off on scroll; follow Apple.
- Apple agrees on popovers leaving the way they came (motion.md#motion-04) and on fades when movement says nothing (motion.md#motion-13).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| motion-transitions-transition-patterns-01 | Transitions are the top priority of motion work; they show how the app works. | adopt | | motion |
| motion-transitions-transition-patterns-02 | Use six named patterns: container transform, forward and backward, lateral, top level, enter and exit, skeleton loaders. | adopt | The motion page documents each with a demo. | motion |
| motion-transitions-transition-patterns-03 | Container transform: an element grows into its detail view, with a persistent container or hero element linking start and end. | adapt | Used sparingly: a card or table row opening a side panel; the cut-corner container stays the persistent shape. Apple's brevity applies (apple-foundations/motion.md#motion-05). | motion, card, data-table, panel |
| motion-transitions-transition-patterns-04 | Container transform within a screen: expanding search box, expanding sheet. | adopt | Search field widening in the top bar. | top-bar, text-field |
| motion-transitions-transition-patterns-05 | Forward and backward: horizontal slide plus fade between hierarchy levels. | adapt | Desktop: short slide (a few `--s*` steps) plus fade inside the content area only. | motion, app-shell |
| motion-transitions-transition-patterns-06 | Platform defaults: Android fade-and-slide, iOS parallax. | leave | outside the desktop-only scope: phone platform navigation defaults. | - |
| motion-transitions-transition-patterns-07 | Lateral: peers slide in unison without fade or parallax. | adopt | Tab panels slide with the tab indicator. | tabs |
| motion-transitions-transition-patterns-08 | Lateral hints at swipe navigation. | leave | outside the desktop-only scope: touch swipe gestures. | - |
| motion-transitions-transition-patterns-09 | Top level: quick fade out, then fade in; no grouping or persistent elements. | adopt | Nav bar destinations fade the content area. | nav-bar, app-shell |
| motion-transitions-transition-patterns-10 | Enter and exit within bounds: expand/collapse along x or y; avoid scale and z-axis motion, which imply elevation change. | adopt | Menus, popovers and dialogs reveal along one axis; no scale-up (also apple-foundations/accessibility.md#accessibility-31). | popover-dialog, menu, tooltip |
| motion-transitions-transition-patterns-11 | iOS: scale uniformly to enter, fade to exit. | leave | outside the desktop-only scope: iOS platform default. | - |
| motion-transitions-transition-patterns-12 | Enter direction follows location: expand away from the nearest edge (top menu downward, bottom message upward). | adopt | | menu, messages, popover-dialog |
| motion-transitions-transition-patterns-13 | Beyond bounds: slide on and off screen (Android also expands along an axis). | adopt | Drawers and side panels slide in from their edge. | panel, app-shell |
| motion-transitions-transition-patterns-14 | Coplanar side sheet enters at content elevation and shrinks the content area. | adopt | Inspector panel pushes content rather than overlaying. | panel, app-shell |
| motion-transitions-transition-patterns-15 | App bars and navigation slide off screen on scroll for space. | adapt | Apple differs (apple-foundations/motion.md#motion-17): follow Apple: the top bar and nav bar stay fixed. | top-bar, nav-bar |
| motion-transitions-transition-patterns-16 | Entry location builds a coherent spatial model (notifications from top, nav drawer from left, sheets from bottom). | adapt | Desktop map: messages from the top right, nav from the left, inspector from the right; each leaves the way it came (apple-foundations/motion.md#motion-04). | motion, app-shell, messages |
| motion-transitions-transition-patterns-17 | Skeleton loaders hint where content will appear and stabilise the layout. | adopt | (also apple-foundations/loading.md#loading-01) | progress, app-shell |
| motion-transitions-transition-patterns-18 | Skeletons pulse subtly, top left to bottom right, to show indeterminate progress. | adapt | Apple differs (apple-foundations/motion.md#motion-15): follow Apple: low-amplitude pulse, cycle well away from 5 s, static under `prefers-reduced-motion`. | progress |
| motion-transitions-transition-patterns-19 | Loaded content fades in quickly over the skeleton. | adopt | `--d-small` fade. | progress |
