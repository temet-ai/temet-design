---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Layout overview: Parts of layout"
source: https://m3.material.io/foundations/layout/layout-overview/parts-of-layout
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [layout, app-shell, top-bar, nav-bar, panel, surface]
---

# Layout overview: Parts of layout

> Layout is the visual and strategic arrangement of elements on a screen

## Page structure

Second of three tabs (Overview, Parts of layout, Adaptive design). "On this page": Parts of layout (Windows, Grids) and Layout scaffold (Bars, Rails, Panes with a Containment sub-section, Drag handles, Rulers). Each sub-section is short prose or a bullet list, a "More on" link, and one captioned figure (some numbered). Nine figures, one video. No do / don't pairs, no tokens.

## Rules, guidance and values

### Windows

- A window frames and contains an app. Many systems show several apps in multi-window views (figure: two windows over a taskbar).
- On desktop, windows can be resized and moved freely and should adapt to various screen sizes (figure: two overlapping desktop windows).

### Grids

- The layout grid is the base of every layout, organising components, content and actions.
- Use it to group related information in columns, apply spacing consistently, create focal points for primary actions, and align bars, rails and panes.
- Column count, width and spacing change with breakpoint (figure: compact and expanded windows).

### Bars

- Bars help navigation. Use them to frame main content, hold an app bar or navigation bar, and span one or several panes.
- Figure: app bars at the top give a description of the screen and 1-2 essential actions, such as search or back.

### Rails

- Rails come after bars: they fill the perimeter around panes or float above them, holding navigation rails, toolbars, chat inputs, FABs and other primary controls.
- Figure: on mobile the rail region can hold a toolbar; on desktop it can hold the navigation rail (start-aligned).

### Panes

- Panes make up most of the layout. All content must be in a pane.
- A layout holds 1-3 panes of various widths that adapt to the breakpoint and the language; in RTL, navigation is on the right.
- People navigate to or between panes; several panes at once can make a product more efficient.
- Containment: on most devices panes can blend with the background (implicit grouping, showing relation). Explicit grouping uses distinct colours or outlines. Figure: in multi-pane layouts use colour for emphasis and close spacing to group related content. In spatial (XR) environments panes take a container colour to separate from passthrough.

### Drag handles

- Resize panes: adjust flexible pane widths; fully collapse and expand fixed panes to switch between one and two panes. Video: in list-detail.

### Rulers

- A set of global alignment lines that align elements across all layers, keeping margins and placement consistent (Compose Ruler API).

## Where Apple's guidance differs

Apple agrees on every point. Its notes add that supplemental content goes in an adjacent pane, not a control bar (apple-foundations/layout.md#layout-27), and that bars float above content (apple-foundations/materials.md#materials-03); both fit Material's bars and panes.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-layout-overview-parts-of-layout-01 | Desktop windows resize and move freely; layouts adapt to the window size. | adapt | Designed at 1440; the app shell reflows for narrower and wider desktop windows (apple-foundations/layout.md#layout-09). | layout, app-shell |
| layout-layout-overview-parts-of-layout-02 | The layout grid is the base of every layout. | adapt | Layout items Stack, Row, Grid, Split; Grid columns fill the width and end level. | layout |
| layout-layout-overview-parts-of-layout-03 | Use the grid to group related information in columns. | adopt | | layout |
| layout-layout-overview-parts-of-layout-04 | Use the grid to apply spacing consistently. | adapt | Gaps from `--s1..--s8`. | layout, spacing |
| layout-layout-overview-parts-of-layout-05 | Use the grid to create focal points for primary actions. | adopt | Primary action placed in page header at the content's end edge. | layout, page-header |
| layout-layout-overview-parts-of-layout-06 | Align bars, rails and panes to the grid. | adopt | | app-shell |
| layout-layout-overview-parts-of-layout-07 | Column count, width and spacing change with window size. | adapt | Grid column count drops as the window narrows; gap tokens stay on the 4 px scale. | layout |
| layout-layout-overview-parts-of-layout-08 | Bars frame the main content and hold the app bar or navigation bar. | adapt | `c-top` top bar frames the app; `c-navbar` holds navigation. | top-bar, nav-bar, app-shell |
| layout-layout-overview-parts-of-layout-09 | Bars may span one or several panes. | adopt | Top bar spans the whole window. | top-bar, app-shell |
| layout-layout-overview-parts-of-layout-10 | The app bar describes the screen and holds 1-2 essential actions such as search or back. | adopt | | top-bar, page-header |
| layout-layout-overview-parts-of-layout-11 | Rails fill the perimeter around panes and hold navigation and primary controls; on desktop, a start-aligned navigation rail. | adapt | `c-rail` / nav bar on the inline-start edge. | nav-bar, app-shell |
| layout-layout-overview-parts-of-layout-12 | All content must be in a pane. | adopt | Every element sits in main area or side pane; nothing floats loose on the shell. | app-shell |
| layout-layout-overview-parts-of-layout-13 | A layout holds 1-3 panes of various widths that adapt to window size and language. | adapt | Main area plus at most one side pane (two panes, plus nav); pane widths are tokens. | app-shell, panel, layout |
| layout-layout-overview-parts-of-layout-14 | In RTL, navigation sits on the right. | adopt | | app-shell, nav-bar |
| layout-layout-overview-parts-of-layout-15 | Show several panes at once where that makes the work more efficient. | adopt | Side pane for detail beside a list (Split). | panel, tool-page |
| layout-layout-overview-parts-of-layout-16 | Implicit grouping: panes blend with the background to show relation. | adapt | Main area and side pane on the same grey surface, separated by space or a divider. | surface, panel |
| layout-layout-overview-parts-of-layout-17 | Explicit grouping: distinct colour or outline delineates content. | adapt | A different grey surface level or a 1 px divider, never a coloured left border. | surface, divider |
| layout-layout-overview-parts-of-layout-18 | In multi-pane layouts use colour for emphasis and close spacing to group related content. | adapt | Hueless greys carry emphasis; accent only for interactive or selected. | surface, layout |
| layout-layout-overview-parts-of-layout-19 | In XR, panes take a container colour against passthrough. | leave | outside the desktop-only scope: XR. | - |
| layout-layout-overview-parts-of-layout-20 | Drag handles resize flexible panes and collapse or expand fixed ones. | adapt | Side pane may have a resize handle with a keyboard alternative (arrow keys on the focused handle) and a close button (apple-foundations/accessibility.md#accessibility-20). | panel, app-shell |
| layout-layout-overview-parts-of-layout-21 | Rulers keep margins and placement aligned across all layers. | adapt | A shared content-edge alignment between top bar, page header and main content. | layout, app-shell |
