---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Breakpoints: Compact"
source: https://m3.material.io/foundations/layout/breakpoints/compact
section: Foundations
read: in full
applies_to_desktop: no
guide_pages: [layout, app-shell, spacing]
---

# Breakpoints

> Breakpoints ensure layouts work across a wide range of devices

## Page structure

Tab "Compact" of the five Breakpoints tabs. Four "On this page" sections: Navigation, Panes, Spacing, Special
considerations. Opens with the width range in bold and a hero figure (messaging app at compact, caption "A
compact breakpoint focuses on a single view"). Five figures in all, each an app-layout illustration with a
caption; one has a numbered callout. No do and don't pairs, no tables, no token widgets.

## Rules, guidance and values

- Compact layouts are for window widths under 600dp; a compact breakpoint focuses on a single view.

### Navigation

- Use a navigation bar or a modal expanded navigation rail.
- Place navigation near the edge of the screen, where it is easier to reach; at compact, near the bottom (figure:
  navigation bar and FAB at the bottom of a mobile app).

### Panes

- Use a single pane (figure: the single pane fills most of the window; callout "Single-pane layouts work best for
  compact breakpoints").

### Spacing

- Margins are 16dp from the leading and trailing edges (figure: 16dp left and right margins).

### Special considerations

- A compact layout must transition dynamically to medium or expanded when: a foldable is unfolded; a phone rotates
  from portrait to landscape; a tablet leaves split-screen; the product is enlarged in multi-window mode; a
  free-form window is resized. Figure: a messaging app list in one pane and with an expanded navigation rail;
  caption: compact layouts should transition to larger layouts when unfolded or rotated.

## Where Apple's guidance differs

Apple's macOS guidance says not to put controls or critical information at the bottom of a window
(apple-foundations/layout.md#layout-18), where Material puts compact navigation for thumb reach. Follow Apple on
desktop; the compact rule itself is outside scope.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-breakpoints-compact-01 | Compact layouts cover widths under 600dp and focus on a single view. | leave | outside the desktop-only scope: compact window class. | - |
| layout-breakpoints-compact-02 | At compact use a navigation bar or a modal expanded navigation rail. | leave | outside the desktop-only scope: compact window class. | - |
| layout-breakpoints-compact-03 | Place navigation near the bottom edge of a compact window for reach. | leave | outside the desktop-only scope: touch reach on phones; on desktop Apple says keep controls off the window bottom (apple-foundations/layout.md#layout-18). | - |
| layout-breakpoints-compact-04 | Use a single pane at compact. | leave | outside the desktop-only scope: compact window class. | - |
| layout-breakpoints-compact-05 | Compact margins are 16dp leading and trailing. | leave | outside the desktop-only scope: compact window class. | - |
| layout-breakpoints-compact-06 | Transition dynamically to a larger layout on unfold, rotation, leaving split-screen, enlarging in multi-window, or resizing a free-form window. | adapt | The desktop part holds: layouts re-flow live as the browser window is resized, with no reload (apple-foundations/multitasking.md#multitasking-10). | layout, app-shell |
