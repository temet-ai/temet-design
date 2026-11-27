---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Layout overview: Adaptive design"
source: https://m3.material.io/foundations/layout/layout-overview/adaptive-design
section: Foundations
read: in full
applies_to_desktop: partly
guide_pages: [layout, app-shell, panel, popover-dialog, button, nav-bar]
---

# Layout overview: Adaptive design

> Layout is the visual and strategic arrangement of elements on a screen

## Page structure

Third of three tabs (Overview, Parts of layout, Adaptive design). One hero figure with no alt text. "On this page": What's adaptive design?, Designing adaptive experiences (Mobile, Desktop, Spatial), Adaptive layouts (with Adapting components: Resizing, Showing & hiding, Presentation changes). Prose with bullet lists; about ten captioned screenshots (three showing co-planar, floating and docked panes on a foldable), one video. No do / don't pairs, no tokens.

## Rules, guidance and values

### What's adaptive design?

- A set of techniques to change an interface to fit different contexts. Responsive design scales one layout to any screen; adaptive design customises the product for each device.
- Beyond colour, type and shape, the structure, components and whole layouts adapt to: people (preferences and settings), devices (watch, phone, foldable, tablet, desktop, XR), usage (window resizing, orientation change, device switch).

### Designing adaptive experiences

- Layouts adapt across three experience types: mobile, desktop, spatial. Start with mobile and scale up to spatial.
- Design for all inputs (touch, pointer, physical keyboard), since people may use a desktop environment on any device.
- Mobile: phones, foldables, tablets; window modes full-screen (default), split-screen, bubbles. Figure: mobile defaults to full screen.
- Desktop: free-form windows that adapt across breakpoints; split screens, floating and free-form windows for multitasking. A tablet becomes desktop with keyboard and mouse; Android phones can become desktop-like on an external monitor. Figure: a desktop layout goes from three to two columns at a medium breakpoint.
- Spatial: XR uses many free-form windows; immersive modes place components in 3D. Figure: in XR a navigation rail can become an orbiter beside the main pane.

### Adaptive layouts

- Material's adaptive system uses panes and breakpoints. A pane is a single destination (messaging: message list is one pane, a thread another). Figure: phone and portrait tablet 1 pane, landscape tablet 2 panes.
- As window or pane resizes or the user navigates, panes change size, enter and leave the screen, and reorganise: adaptive strategies, of which Material has three: show and hide, levitate, reflow.
- Pane arrangements: co-planar (side by side), floating (above other panes, like a dialog), docked (above other panes with one edge past the screen side, like a bottom sheet).
- Compose Navigation 3 shows several destinations at once; navigation destinations stay consistent across screen sizes (video).

### Adapting components

Components adapt appearance, placement and behaviour according to placement relative to containers, content and pane edges; how they use space; and support for different devices and inputs. Three main strategies:
- Resizing: components resize to their content and placement. Buttons may scale with their parent or hug their content and keep a left or right alignment (figure: full-width button in one card, start-aligned hugging button in another).
- Showing & hiding: show and hide information, or collapse and expand, to suit the space. List items may reveal descriptions as the container grows (figure: more text on tablet).
- Presentation changes: orientation of elements and properties like colour, type and shape; configurations change too. A FAB can become an extended FAB as the window grows; navigation rails can expand automatically (figure: large window extended FAB, smaller window standard FAB).

## Where Apple's guidance differs

- Material starts with mobile and scales up. Apple's notes ask to test the smallest and largest layouts first and keep functionality the same as space changes (apple-foundations/layout.md#layout-11, layout-15). For this desktop-only system follow Apple: design at 1440, check narrowest and widest desktop windows first, and never drop a feature when space shrinks, only how much shows.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-layout-overview-adaptive-design-01 | Adapt the structure, components and layouts, not just colour, type and shape, to context. | adopt | | layout, app-shell |
| layout-layout-overview-adaptive-design-02 | Adapt to people's preferences and settings. | adapt | Follow `prefers-reduced-motion`, `prefers-contrast`, browser zoom and text size; density setting comfortable 40 px / compact 32 px rows. | layout, accessibility |
| layout-layout-overview-adaptive-design-03 | Adapt to device type (watch, phone, foldable, tablet, desktop, XR). | leave | outside the desktop-only scope: non-desktop devices. | - |
| layout-layout-overview-adaptive-design-04 | Adapt as people resize the window. | adopt | App shell reflows on window resize (apple-foundations/layout.md#layout-08). | app-shell, layout |
| layout-layout-overview-adaptive-design-05 | Start with mobile and scale up to spatial. | adapt | Apple differs (apple-foundations/layout.md#layout-11): follow Apple: design at 1440, then check the narrowest and widest supported desktop windows. | layout |
| layout-layout-overview-adaptive-design-06 | Design for touch, pointer and physical keyboard together. | adapt | Pointer and keyboard fully supported; targets at least 28 px; no hover-only actions. | interaction, accessibility |
| layout-layout-overview-adaptive-design-07 | Mobile window modes: full-screen, split-screen, bubbles. | leave | outside the desktop-only scope: mobile window modes. | - |
| layout-layout-overview-adaptive-design-08 | Desktop uses free-form windows that adapt across sizes, including split screens and floating windows. | adopt | Layouts hold at half-screen widths of a 1440 display. | layout, app-shell |
| layout-layout-overview-adaptive-design-09 | A desktop layout can drop from three to two columns when the window narrows. | adapt | Grid and Split reduce columns; the side pane becomes an overlay before the main area goes below its minimum. | layout, panel |
| layout-layout-overview-adaptive-design-10 | Spatial XR layouts, orbiters, 3D placement. | leave | outside the desktop-only scope: XR. | - |
| layout-layout-overview-adaptive-design-11 | Build layouts from panes, each a single destination. | adapt | Main area holds the current destination; the side pane holds one detail or supporting destination. | app-shell, panel |
| layout-layout-overview-adaptive-design-12 | Adaptive strategies: show and hide, levitate, reflow. | adapt | Show / hide: side pane closes; levitate: side pane becomes an overlay panel at narrow widths; reflow: Grid columns rewrap. | app-shell, panel, layout |
| layout-layout-overview-adaptive-design-13 | Panes may be co-planar, floating (like a dialog) or docked (like a bottom sheet). | adapt | Co-planar Split; floating = popover-dialog; docked = side panel anchored to the inline-end edge (no bottom sheets on desktop). | panel, popover-dialog |
| layout-layout-overview-adaptive-design-14 | Navigation destinations stay the same across window sizes. | adopt | The nav bar keeps every destination; at narrow widths it collapses to icons with labels in tooltips (apple-foundations/layout.md#layout-15). | nav-bar, app-shell |
| layout-layout-overview-adaptive-design-15 | Components resize to their content and placement: buttons hug content or span the container. | adopt | Buttons hug by default; full width only in narrow forms or dialogs. | button, form |
| layout-layout-overview-adaptive-design-16 | Components show and hide information or collapse and expand to suit the space. | adopt | Rows and cards reveal secondary text when wide; no feature removed (apple-foundations/layout.md#layout-15). | card, data-table, layout |
| layout-layout-overview-adaptive-design-17 | Components change presentation and configuration with window size (FAB to extended FAB, rail expands). | adapt | Icon button gains its label and the nav bar expands from icons to icons with labels as the window widens. | button, nav-bar |
