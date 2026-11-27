---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Breakpoints: Expanded"
source: https://m3.material.io/foundations/layout/breakpoints/expanded
section: Foundations
read: in full
applies_to_desktop: partly
guide_pages: [layout, app-shell, nav-bar, tabs, panel, spacing]
---

# Breakpoints

> Breakpoints ensure layouts work across a wide range of devices

## Page structure

Tab "Expanded" of the five Breakpoints tabs. Four "On this page" sections: Navigation, Panes, Spacing, Special
considerations. Opens with the width range in bold and a hero figure (supporting-pane video app). Three static
figures with captions and numbered callouts, and three videos (fixed-and-flexible pane, split pane, transition to
smaller sizes) each with a caption. No do and don't pairs, no tables, no token widgets.

## Rules, guidance and values

- Expanded layouts are for widths 840dp to 1199dp. Two-pane layouts are often best (hero: video app, large primary
  pane with video, title and actions; secondary pane of queued videos).

### Navigation

- Place navigation near window edges; use a navigation rail, collapsed or expanded.
- The rail can be hidden in secondary destinations if the primary one stays reachable with a back button.
- For sorting, filtering or secondary navigation, use tabs or other components inside the pane.
- Figure: navigation area as a vertical bar on the left; body pane fills the rest (callouts 1 navigation area,
  2 single pane).

### Panes

- Use one or two panes. Two is often best; one works for visually or information-dense content such as video.
  Caption: at expanded, reserve single panes for information-dense content.
- Fixed-and-flexible layout: the fixed pane is 360dp wide by default (video caption).
- Split-pane layout: two flexible panes with the spacer visually centred by default; navigation plus first pane
  make up 50% of the window width so the spacer stays centred (video caption).

### Spacing

- Leading and trailing margins are 24dp; the spacer between panes is 24dp.

### Special considerations

- An expanded layout must transition to compact or medium when: a foldable is folded; a tablet rotates landscape
  to portrait; the app goes from full screen to split screen; multi-window starts; a free-form window is resized.
  Video caption: consider how an expanded layout changes at medium and compact.

## Where Apple's guidance differs

Apple agrees on every point; it also keeps functionality the same when the window shrinks
(apple-foundations/layout.md#layout-15).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-breakpoints-expanded-01 | Expanded covers widths 840–1199dp; two panes are often best. | adapt | Treat 840–1199 px as the narrow desktop window: main area plus side pane where it fits, else side pane closes. | layout, app-shell |
| layout-breakpoints-expanded-02 | Put navigation at the window edge: a navigation rail, collapsed or expanded. | adapt | Below 1200 px the nav bar collapses to the rail (`--size-rail` 56 px) on the leading edge. | nav-bar, app-shell |
| layout-breakpoints-expanded-03 | Navigation may hide in secondary destinations if a back button reaches the primary one. | adopt | A visible back link in the page header whenever navigation is hidden. | nav-bar, page-header |
| layout-breakpoints-expanded-04 | Sorting, filtering and secondary navigation go in tabs or controls inside the pane, not in the rail. | adopt | Tabs and filters sit in the page header or panel, never in the nav bar. | tabs, page-header, panel |
| layout-breakpoints-expanded-05 | Use a single pane only for visually or information-dense content such as video. | adopt | | layout, tool-page |
| layout-breakpoints-expanded-06 | In a fixed-and-flexible layout at expanded the fixed pane is 360dp. | adopt | `--size-pane` 360 px for windows 840–1199 px. | app-shell, panel |
| layout-breakpoints-expanded-07 | A split-pane layout keeps the spacer visually centred: navigation plus first pane equal 50% of the window. | adopt | Split with two flexible panes measures 50% from the window edge, nav included. | layout |
| layout-breakpoints-expanded-08 | Margins 24dp leading and trailing; 24dp spacer between panes. | adopt | `--s5` (24 px) for page margins and the gap between main area and side pane. | spacing, app-shell |
| layout-breakpoints-expanded-09 | Transition dynamically to smaller layouts on fold, rotation, split screen, multi-window, resize. | adapt | Re-flow live on window resize; below 840 px is outside the desktop-only scope. | layout |
