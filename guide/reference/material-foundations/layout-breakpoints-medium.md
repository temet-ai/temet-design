---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Breakpoints: Medium"
source: https://m3.material.io/foundations/layout/breakpoints/medium
section: Foundations
read: in full
applies_to_desktop: no
guide_pages: [layout, app-shell, nav-bar, spacing]
---

# Breakpoints

> Breakpoints ensure layouts work across a wide range of devices

## Page structure

Tab "Medium" of the five Breakpoints tabs. Four "On this page" sections: Navigation, Panes (subsections
Single-pane layout, Two-pane layout), Spacing, Special considerations (subsection Reachability). Opens with the
width range in bold and a hero figure (video call full screen). Eight figures, all layout illustrations with
captions; several carry numbered callouts (navigation area, single pane, navigation bar, ergonomic regions). No do
and don't pairs, no tables, no token widgets.

## Rules, guidance and values

- Medium layouts are for widths from 600dp to 839dp. Single-pane layouts can focus attention on one action or view,
  such as a video call (hero figure).

### Navigation

- Place navigation near the window edges for reach: single-pane layouts use a navigation rail; two-pane layouts use
  a navigation bar.
- The rail can be hidden in secondary destinations as long as the primary destination stays reachable with a back
  button. Figure: navigation area as a vertical bar on the leading edge beside a single pane (callouts 1
  navigation area, 2 single pane).

### Panes

#### Single-pane layout

- A single pane is recommended at medium because width is limited (figure, callout "A single-pane layout is
  recommended for medium breakpoints").

#### Two-pane layout

- Limit two panes to lower-density content such as a settings screen.
- Each pane takes 50% of the window width; avoid custom widths. A drag handle can expand or collapse a pane to 100%
  of the width. Caption: two-pane layouts use 50% widths by default.
- With navigation in a two-pane layout, use a navigation bar so the panes can use the full width (figure: a
  navigation bar spans both panes at the bottom).

### Spacing

- Margins are 24dp. The spacer (the space between two panes, which holds a drag handle if panes resize) is 24dp.

### Special considerations

- A medium layout must transition to compact or expanded when: a foldable is folded; a tablet rotates portrait to
  landscape; the product goes from full screen to split screen; multi-window mode starts; a free-form window is
  resized. Caption: think how a medium layout should change to compact or expanded.

#### Reachability

- On horizontal tablets and unfolded foldables the top 25% of the screen is likely out of reach unless the grip
  changes; limit interactions in the upper 25%.
- Avoid essential interactive elements too close to the bottom edge; people with larger hands may struggle to reach
  it.
- Three ergonomic regions: 1 inconvenient (reached by extending fingers), 2 comfortable, 3 challenging while
  holding the device.

## Where Apple's guidance differs

No Apple counterpart on this topic beyond the general bottom-of-window rule for macOS
(apple-foundations/layout.md#layout-18), which concerns desktop windows, not hand reach.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-breakpoints-medium-01 | Medium layouts cover widths 600–839dp; a single pane can focus attention on one view. | leave | outside the desktop-only scope: medium window class. | - |
| layout-breakpoints-medium-02 | At medium, single-pane layouts use a navigation rail and two-pane layouts a navigation bar. | leave | outside the desktop-only scope: medium window class. | - |
| layout-breakpoints-medium-03 | The navigation rail may be hidden in secondary destinations if a back button returns to the primary one. | adapt | Applies at any width: a deep tool page may collapse navigation if a visible back link returns to its parent. | nav-bar, page-header |
| layout-breakpoints-medium-04 | Prefer a single pane at medium. | leave | outside the desktop-only scope: medium window class. | - |
| layout-breakpoints-medium-05 | Limit two panes at medium to low-density content such as settings. | leave | outside the desktop-only scope: medium window class. | - |
| layout-breakpoints-medium-06 | Two panes at medium are 50% each with no custom widths; a drag handle can take a pane to 100%. | leave | outside the desktop-only scope: medium window class. | - |
| layout-breakpoints-medium-07 | Use a navigation bar with two panes at medium so panes get full width. | leave | outside the desktop-only scope: medium window class. | - |
| layout-breakpoints-medium-08 | Medium margins and spacer are 24dp. | leave | outside the desktop-only scope: medium window class (the same 24 is adopted for large). | - |
| layout-breakpoints-medium-09 | Transition dynamically on fold, rotation, split screen, multi-window or free-form resize. | adapt | Layouts re-flow live on window resize. | layout |
| layout-breakpoints-medium-10 | Limit interactions in the top 25% of horizontal tablets and unfolded foldables. | leave | outside the desktop-only scope: hand reach on touch devices. | - |
| layout-breakpoints-medium-11 | Keep essential controls off the very bottom edge for reach. | leave | outside the desktop-only scope: hand reach on touch devices. | - |
| layout-breakpoints-medium-12 | Plan interactions around three ergonomic regions: inconvenient, comfortable, challenging. | leave | outside the desktop-only scope: hand reach on touch devices. | - |
