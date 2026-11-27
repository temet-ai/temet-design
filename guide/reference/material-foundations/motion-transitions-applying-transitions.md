---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Transitions: Applying transitions"
source: https://m3.material.io/styles/motion/transitions/applying-transitions
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [motion, accessibility, progress, tabs, nav-bar, popover-dialog, panel, card, menu]
---

# Transitions: Applying transitions

> Transitions help guide people as they navigate an app

## Page structure

Second tab. Starred note box, then "On this page": What makes a good transition? (eight titled qualities: Follows accessibility settings, Consistent, Stable layouts, No jarring jump cuts, Coherent spatial model, Unified direction, Clean fades, Simple style); Choosing a transition pattern (Container transform, Forward and backward, Lateral, Top level, Enter and Exit). 27 captioned videos; most are do / don't pairs captioned "check Do", "close Don't" and "exclamation Caution". No tables or token widgets.

## Rules, guidance and values

### Note

Transitions use the legacy easing and duration system for now.

### What makes a good transition?

- **Follows accessibility settings.** With the platform's reduced-animation setting on, transitions use subtle fades instead of intense sliding or scaling, and disable decorative effects such as parallax and shape morphing. Video: default vs reduced motion.
- **Consistent.** The same right transition type everywhere makes apps cohesive and predictable. Video: four Android apps sharing one forward and backward transition.
- **Stable layouts.** Use skeleton loaders so UI is coherent and stable during a transition; avoid content shifting or popping in. Do: skeletons with a subtle pulse stabilise the layout. Don't: content popping in and shifting.
- **No jarring jump cuts.** Avoid jump cuts by default; an instant switch gives no orientation clues. Exception: where pure efficiency is the top priority, such as opening a menu in a productivity app, a jump cut may be preferred. Do: animated transitions help orientation. Don't: jump cuts for most common transitions are jarring.
- **Coherent spatial model.** Transitions explain the app's physical layout. Do: carousel transitions keep a coherent layout between collapsed and expanded. Don't: switching between horizontal and vertical carousel layouts confuses.
- **Unified direction.** Elements group and move along one primary axis, not in independent directions; only important elements (hero images) persist. Do: simple vertical motion. Don't: many persistent elements animating independently.
- **Clean fades.** Fade content fully out before fading new content in, to avoid messy overlapping semi-transparent frames. If a cross fade is needed, keep it quick and hide it in the fastest part of the transition. Do: fade out then in. Don't: cross-faded content. Don't slowly fade components over other content as they enter or exit; if a fade is needed (a dialog entering mid-screen), keep it short. Don't: fading a bottom sheet as it enters and exits.
- **Simple style.** Transitions are frequent, large and task-focused, so not suited to stylised motion. Do: simple style. Don't: overt effects such as bouncy springs on common transitions.

### Choosing a transition pattern

- **Container transform**: strongest relationship, most dramatic; reserve for (1) expressive hero moments, (2) shallow hierarchies where an element expands for detail then collapses, (3) seamless connection between elements. Research linked. Do: thumbnail to expanded image. Don't: in deep hierarchies the motion becomes excessive and the style doesn't fit utility navigation. Use container transform rather than forward and backward for hero moments. Don't: forward and backward on a hero moment such as opening a photo memory.
- **Forward and backward**: Android and iOS should use platform defaults; easy, stays current, simple style. Do: platform defaults for common navigation. Caution: container transforms need custom implementation and feel excessive when frequent.
- **Lateral**: browse peers in one set (tabs in a media library); horizontal slide hints at swiping. Do: tabs use lateral. Caution: fading content while sliding weakens the peer relationship and looks like forward and backward. Don't use lateral for hierarchical screens: full-width slides are excessive for a frequent transition and imply a false peer relationship. Don't: lateral for common forward and backward navigation.
- **Top level**: a quick fade on navigation bar, rail or drawer taps; no connection implied. Lateral not recommended here: it implies swiping between destinations, which conflicts with carousels and swipeable list items. Do: top level with bar, rail and drawer. Don't: lateral between top-level destinations.
- **Enter and exit**: introduces a component in the context of the main UI, modal (a dialog needing action) or not (a standard bottom sheet over a map). Don't use it for hierarchical screens: full-height slides are excessive and the relationship unclear. Do: a bottom sheet. Don't: enter and exit for hierarchical navigation.

## Where Apple's guidance differs

Apple agrees on every point and adds two: let people interrupt transitions rather than wait (apple-foundations/motion.md#motion-07), and under reduced motion also remove blur and zoom animation (apple-foundations/accessibility.md#accessibility-31). Follow both alongside Material.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| motion-transitions-applying-transitions-01 | Under reduced-motion settings, use subtle fades instead of sliding or scaling. | adopt | `@media (prefers-reduced-motion: reduce)` swaps movement for a `--d-small` fade (apple-foundations/accessibility.md#accessibility-31). | motion, accessibility |
| motion-transitions-applying-transitions-02 | Under reduced motion, disable decorative effects such as parallax and shape morphing. | adopt | Also remove blur and scale animation. | motion, accessibility |
| motion-transitions-applying-transitions-03 | Apply the same transition type consistently across the product. | adopt | | motion |
| motion-transitions-applying-transitions-04 | Use skeleton loaders so layouts stay stable; no content shifting or popping in. | adopt | | progress, app-shell |
| motion-transitions-applying-transitions-05 | Avoid jump cuts by default. | adopt | Content-area changes use a pattern from transition-patterns. | motion |
| motion-transitions-applying-transitions-06 | Where pure efficiency matters, such as opening a menu in a productivity app, a jump cut may be preferred. | adopt | Menus, hover states and table selection may change instantly or on `--d-state` (apple-foundations/motion.md#motion-06). | menu, interaction |
| motion-transitions-applying-transitions-07 | Keep a coherent spatial model; don't switch layout axis between states of one element. | adopt | | motion |
| motion-transitions-applying-transitions-08 | Move grouped elements along one primary axis; only hero elements persist. | adopt | | motion |
| motion-transitions-applying-transitions-09 | Don't animate many persistent elements independently. | adopt | Stagger (`--d-stagger`) only for a group entering together in one direction. | motion |
| motion-transitions-applying-transitions-10 | Fade old content fully out before fading new content in. | adopt | Out on `--ease-in`, then in on `--ease-out`. | motion |
| motion-transitions-applying-transitions-11 | If a cross fade is unavoidable, keep it quick and in the fastest part of the transition. | adopt | | motion |
| motion-transitions-applying-transitions-12 | Don't slowly fade components over other content on enter or exit; a needed fade (dialog) is short. Don't fade a sliding sheet. | adopt | Dialog fade at `--d-small` or less; drawers slide without fading. | popover-dialog, panel |
| motion-transitions-applying-transitions-13 | Keep transitions simple; no bouncy springs on common transitions. | adopt | No overshooting curves (agrees with apple-foundations/motion.md#motion-02). | motion |
| motion-transitions-applying-transitions-14 | Reserve container transform for hero moments, shallow hierarchies and seamless connections. | adopt | | motion, card |
| motion-transitions-applying-transitions-15 | Don't use container transform in deep hierarchies or for frequent utility navigation. | adopt | | motion |
| motion-transitions-applying-transitions-16 | Use container transform, not forward and backward, for hero moments. | adopt | | motion |
| motion-transitions-applying-transitions-17 | Forward and backward: use the platform default. | adapt | Desktop web has no platform default: the system's forward/backward is its own short slide-and-fade token pair, used everywhere. | motion, app-shell |
| motion-transitions-applying-transitions-18 | Caution: container transforms need custom work and feel excessive when frequent. | adopt | | motion |
| motion-transitions-applying-transitions-19 | Lateral for peers in one set, such as tabs. | adopt | | tabs |
| motion-transitions-applying-transitions-20 | Caution: don't fade content while it slides laterally. | adopt | | tabs |
| motion-transitions-applying-transitions-21 | Don't use lateral for hierarchical navigation. | adopt | | motion |
| motion-transitions-applying-transitions-22 | Top level: a quick fade; no lateral slide between top-level destinations. | adopt | | nav-bar, app-shell |
| motion-transitions-applying-transitions-23 | Enter and exit introduces a component in context, modal or not. | adopt | Dialogs (modal) and side panels (non-modal). | popover-dialog, panel |
| motion-transitions-applying-transitions-24 | Don't use enter and exit for hierarchical navigation. | adopt | | motion |
