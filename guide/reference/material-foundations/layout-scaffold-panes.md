---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Scaffold: Panes"
source: https://m3.material.io/foundations/layout/scaffold/panes
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [app-shell, layout, panel, popover-dialog, accessibility]
---

# Scaffold: Panes

> A fundamental UI design structure that provides a standard platform for assembling key components

## Page structure

Fourth of four tabs. "On this page", in order: Panes (with subsections Single-pane layouts, Two-pane layouts with bold sub-heads "Split-pane layout" and "Fixed-and-flexible layout", Three-pane layouts), Pane expansion & resizing (subsections Persistent pane resizing, Temporary pane resizing), Displaying multiple panes, How panes adapt (Show and hide, Levitate, Reflow), Spatial panels, Accessibility considerations (bold sub-heads Coplanar panes, Floating panes with Modal and Non-modal lists, Docked panes). One table (breakpoint by pane count). About 13 short videos with one-line captions and about 12 diagram figures, some with numbered callouts. One "Note:" line. No do / don't pairs, no token widget.

## Rules, guidance and values

### Panes

- Every layout has 1–3 visible panes. Choose the layout and pane count from the breakpoint and the kind of product.
- Figure: a two-pane desktop layout; panes work together.

| Breakpoint | Recommended pane total | Other pane totals |
|---|---|---|
| Compact | 1 | – |
| Medium | 1 | 2 |
| Expanded | 2 | 1 |
| Large | 2 | 1 |
| Extra-large | 2 | 1, 3 |

(Breakpoints: compact < 600dp, medium 600–839dp, expanded 840–1199dp, large 1200–1599dp, extra-large ≥ 1600dp.)

- Panes are fixed (width does not change with available space) or flexible (width grows and shrinks). Every layout needs at least one flexible pane. Figure: (1) fixed pane, (2) flexible pane.
- Panes are permanent or temporary. Temporary panes appear and are dismissed when needed, changing the layout and size of other panes. Figure: two permanent panes side by side; video: temporary panes can be dismissed.

### Single-pane layouts

One flexible pane fills the layout width. Usable at any breakpoint; recommended for compact and medium.

### Two-pane layouts

- Split-pane: keeps the spacer visually centred; best for foldables and dynamic layouts. With a navigation rail or drawer present, it shrinks only one pane; the other stays at 50% of the window width. The navigation plus the first pane make up 50% of the window, so the spacer stays centred. With a navigation bar or no navigation, both panes are 50% of the window width by default.
- Fixed-and-flexible: common at expanded, large and extra-large. The two panes can come in either order. The fixed pane is often temporary and used for side sheets or light-density lists. Figure: (1) fixed, (2) flexible, two arrangements.

### Three-pane layouts

Less common. At extra-large a standard side sheet can be the third pane. With the side sheet shown, the expanded navigation rail can stay, collapse to a navigation rail, or hide. Never use more than three panes. Note: fixed panes at this breakpoint are recommended at 412dp, but side sheets default to a maximum width of 400dp.

### Pane expansion & resizing

- Panes can be resized, expanded and collapsed with drag handles.
- Split-pane: both flexible panes adjust freely or snap to set widths.
- Fixed-and-flexible: the drag handle can fully collapse and expand the fixed pane, switching between one and two panes.
- Selecting the drag handle (tap, double tap or long press) should also toggle between layout sizes.
- At expanded, large and extra-large, two-pane layouts can snap to set widths on release. Recommended snap widths: 360dp, 412dp, and split-pane with the spacer visually centred.

### Persistent pane resizing

Remembers a person's pane width. Use it for most resizable layouts. The width persists after closing the app and across breakpoint changes: a two-pane layout collapsed to one pane stays collapsed when the breakpoint changes.

### Temporary pane resizing

Does not remember the width; used mainly in supporting-pane layouts where resizing is rare. Panes return to the default layout when the pane or product is closed and reopened, so content suits most interactions.

### Displaying multiple panes

Three ways, chosen by breakpoint, the pane's job and how people use it:
- Co-planar: side by side. Persistent utilities such as tool panels should be co-planar with the primary content, to stay accessible.
- Floating: a small pane above larger panes. Temporary tasks such as a dialog stay floating at every breakpoint.
- Docked: a small pane pinned to a window edge, such as a bottom sheet with extra actions; one edge runs past the side of the screen.

### How panes adapt

Three strategies when the window resizes or rotates: show and hide, levitate, reflow.
- Show and hide: panes enter and leave, or appear side by side, as size or orientation changes.
- Levitate: panes rise above content as floating or docked panes, appearing relative to their triggers. Floating panes appear in front of body content and can be made draggable or resizable; such move and resize controls must be accessible. A co-planar pane can become floating on a breakpoint or orientation change. On large screens floating panes are the default and the scrim behind them is optional (figure: with and without scrim). Docked panes usually sit at the bottom, like a bottom sheet. At medium and expanded, docked panes can become floating panes, or co-planar panes. On large screens, consider turning docked panes into co-planar panes (figure: docked on compact, co-planar on a large screen).
- Reflow: panes rearrange as breakpoint or orientation changes; in a vertical orientation the supporting pane can move under the primary pane; without enough width, panes stack vertically.

### Spatial panels

On XR, pane layouts can be separate spatial panels. These need clear containment to be visible on any background. With an explicit container, content inside can use implicit grouping.

### Accessibility considerations

- Co-planar panes: focus order matches the panes' visual arrangement.
- Modal floating pane: elements behind cannot be used while it is active; focus moves to its first element on open and back to the trigger on close, like a dialog; if it opened automatically, focus still moves to it and on close goes to the next most logical element; it disappears when a person interacts with something behind it.
- Non-modal floating pane: the rest of the product stays usable; focus can move to and from the pane; the pane sits in the screen's logical reading order.
- Docked panes: same focus rules as modal and non-modal panes; focus order matches the visual arrangement.

## Where Apple's guidance differs

- Apple's modal content needs an explicit action to dismiss (apple-foundations/modality.md#modality-01, #modality-07); Material's modal floating pane disappears when a person interacts with something behind it. Follow Apple: a modal pane closes by its Close or Cancel button or Escape, not by a click behind it.
- Apple puts the dialog backdrop on a scrim that is not removed (apple-foundations/materials.md#materials-27); Material makes the scrim optional on large screens. Follow Apple for modal panes; non-modal floating panes (popovers) take no scrim.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-scaffold-panes-01 | A layout has 1–3 visible panes, chosen by window width and product type. | adopt | | app-shell, layout |
| layout-scaffold-panes-02 | Pane count by breakpoint: compact 1; medium 1 (or 2); expanded 2 (or 1); large 2 (or 1); extra-large 2 (or 1, 3). | adapt | At the 1440 px design width (large): two panes recommended, one allowed; three only from 1600 px. Compact and medium rows fall outside the desktop-only scope. | app-shell, layout |
| layout-scaffold-panes-03 | Panes are fixed (width set) or flexible (width follows the space). | adopt | Split: side pane fixed at `--size-pane`, main area flexible. | layout, app-shell |
| layout-scaffold-panes-04 | Every layout needs at least one flexible pane. | adopt | | layout, app-shell |
| layout-scaffold-panes-05 | Panes are permanent or temporary; a temporary pane appears and is dismissed when needed, resizing the others. | adopt | The side pane can be shown and closed; the main area takes back the width. | app-shell, panel |
| layout-scaffold-panes-06 | Single-pane layout: one flexible pane fills the width; usable at any width. | adopt | Tool and reading pages default to one flexible main area. | layout, tool-page, reading-page |
| layout-scaffold-panes-07 | Split-pane layout keeps the spacer visually centred; both panes 50% of the window. | adopt | Split with equal columns. | layout |
| layout-scaffold-panes-08 | With a navigation rail or drawer present, a split-pane shrinks only the first pane: navigation plus first pane make 50%, the other pane stays 50%. | adopt | The nav bar width comes out of the first pane, so the divider sits at the window centre. | layout, app-shell |
| layout-scaffold-panes-09 | Fixed-and-flexible layout for wide windows; the panes may come in either order. | adopt | Side pane may be leading or trailing. | layout, app-shell |
| layout-scaffold-panes-10 | The fixed pane is often temporary and used for side sheets or light-density lists. | adopt | Side pane hosts details, filters or a short list. | panel, app-shell |
| layout-scaffold-panes-11 | Three panes only at extra-large, the third being a standard side sheet; the expanded navigation can stay, collapse to a rail, or hide when it opens. | adapt | Third pane only at ≥ 1600 px; the nav bar collapses to the rail (`--size-rail`) when it opens. | app-shell, nav-bar |
| layout-scaffold-panes-12 | Never use more than three panes. | adopt | | app-shell, layout |
| layout-scaffold-panes-13 | Fixed panes at extra-large are 412dp; side sheets max 400dp. | adapt | Side pane width is `--size-pane` 360 px (matching the 360dp snap width) on a 4 px grid; 412 and 400 are not used. | app-shell, panel |
| layout-scaffold-panes-14 | Panes can be resized, expanded and collapsed with a drag handle. | adopt | A Split divider can carry a drag handle. | layout, panel |
| layout-scaffold-panes-15 | In a split-pane, both panes adjust freely or snap to set widths. | adopt | | layout |
| layout-scaffold-panes-16 | In a fixed-and-flexible layout, the drag handle fully collapses and expands the fixed pane. | adopt | | layout, panel |
| layout-scaffold-panes-17 | Selecting the drag handle also toggles between layout sizes. | adapt | Click or Enter on the focused handle toggles the pane; arrow keys resize it by `--s4` steps (so the handle works without dragging, per apple-foundations/accessibility.md#accessibility-20). | layout, interaction |
| layout-scaffold-panes-18 | Resizable two-pane layouts snap to 360dp, 412dp and the centred split on release. | adapt | Snap points: `--size-pane` 360 px and 50%; 412 is not used. | layout |
| layout-scaffold-panes-19 | Persistent resizing remembers a person's pane width, across app restarts and window-size changes; use it for most resizable layouts. | adopt | Store the width and collapsed state per pane and restore it (apple-foundations/multitasking.md#multitasking-02). | layout, app-shell |
| layout-scaffold-panes-20 | A pane collapsed to one stays collapsed after a breakpoint change. | adopt | | layout, app-shell |
| layout-scaffold-panes-21 | Temporary resizing does not remember the width and returns to the default on reopen; use it for supporting panes that are rarely resized. | adopt | | layout, panel |
| layout-scaffold-panes-22 | Show multiple panes as co-planar, floating or docked, chosen by width, the pane's job and use. | adopt | | app-shell, layout |
| layout-scaffold-panes-23 | Persistent utilities such as tool panels are co-planar with primary content. | adopt | Tool panels are Split items, never overlays. | panel, tool-page |
| layout-scaffold-panes-24 | Temporary tasks such as a dialog stay floating at every width. | adopt | | popover-dialog |
| layout-scaffold-panes-25 | Docked panes pin to a window edge, like a bottom sheet. | leave | outside the desktop-only scope: bottom sheets belong to compact windows; on desktop a docked pane becomes co-planar (row 31). | - |
| layout-scaffold-panes-26 | Panes adapt by show and hide, levitate or reflow when the window changes. | adopt | | layout, app-shell |
| layout-scaffold-panes-27 | Show and hide: panes enter and leave as width changes. | adopt | Narrower windows hide the side pane first (layout's "narrower windows show less"). | layout, app-shell |
| layout-scaffold-panes-28 | Levitate: panes float or dock relative to their triggers. | adopt | Popovers anchor to their trigger. | popover-dialog |
| layout-scaffold-panes-29 | Floating panes appear in front of body content and may be draggable or resizable; such controls must be accessible. | adopt | Any move or resize control has a keyboard equivalent. | popover-dialog, accessibility |
| layout-scaffold-panes-30 | On large screens floating panes are the default and their scrim is optional. | adapt | Apple differs (apple-foundations/materials.md#materials-27): follow Apple: modal floating panes always take `--scrim`; non-modal ones (popovers) take none. | popover-dialog, elevation |
| layout-scaffold-panes-31 | On large screens, turn docked panes into co-planar panes; at medium and expanded they may become floating or co-planar. | adopt | | app-shell, panel |
| layout-scaffold-panes-32 | Reflow: without enough width, panes stack vertically, the supporting pane under the primary. | adopt | Split falls back to a Stack, side pane below. | layout |
| layout-scaffold-panes-33 | Spatial panels on XR need clear containment; content inside may group implicitly. | leave | outside the desktop-only scope: XR. | - |
| layout-scaffold-panes-34 | Focus order across co-planar panes matches their visual arrangement. | adopt | Region order = keyboard order. | app-shell, accessibility |
| layout-scaffold-panes-35 | A modal floating pane blocks what is behind it. | adopt | | popover-dialog |
| layout-scaffold-panes-36 | Focus moves to a modal pane's first element on open and back to its trigger on close; if it opened by itself, focus goes to the next logical element on close. | adopt | | popover-dialog, accessibility |
| layout-scaffold-panes-37 | A modal floating pane disappears when a person interacts with something behind it. | adapt | Apple differs (apple-foundations/modality.md#modality-01): follow Apple: a modal pane closes only by its Close or Cancel button or Escape; a click on the scrim does not close it. Non-modal popovers still close on an outside click. | popover-dialog |
| layout-scaffold-panes-38 | A non-modal floating pane leaves the rest usable; focus moves to and from it; it sits in the logical reading order. | adopt | Popover follows its trigger in DOM order. | popover-dialog, accessibility |
| layout-scaffold-panes-39 | Docked panes follow the modal or non-modal focus rules, and focus order matches the visual arrangement. | adopt | | accessibility, panel |
