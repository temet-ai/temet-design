---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Design for desktop: Overview"
source: https://m3.material.io/foundations/desktop/overview
also_served_at: [https://m3.material.io/foundations/desktop]
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [layout, app-shell, motion, interaction, accessibility]
---

# Design for desktop

> Create desktop experiences with adaptive layouts and multiple inputs

## Page structure

Four tabs: Overview, Layout, Components, Interaction. "On this page": Availability & resources; Design
principles. The page opens with five summary bullets (no heading) before the first section. A resources
table (Type / Resource / Status). Design principles is six H3 principles, each: a heading, one or two short
paragraphs, an optional "More on ..." link, then one figure or video with a one-line caption. Five figures
(device line-up; document editor with comments side panel; overlapping windows with multi-pane email and a
video; photo app with collapsed rail, image grid and supporting pane; three input methods) and one video
(motion refinement). No do / don't pairs, no token widgets. Glossary terms (breakpoints) appear as inline
definitions. Previous: Customizing Material; next: Desktop: Layout.

## Rules, guidance and values

### Summary bullets
- Any Android app can be used on desktop (Chromebook, Googlebook, a tablet docked to a folio, a phone on an external monitor).
- Design apps to be easy on desktop, not a stretched mobile app.
- Use the extra space and longer viewing distance; consider denser layouts that show more at once.
- Use adaptive components and layouts so apps scale smoothly across breakpoints (opinionated window sizes
  where a layout changes to suit space, device conventions and ergonomics; formerly window size classes).
- Support external devices for navigation by every input: mice, trackpads, physical keyboards.

### Availability & resources
| Type | Resource | Status |
|---|---|---|
| Design | M3 Design Kit (Figma) | Available |
| Design | Android design guidelines (desktop) | Available |
| Design | Material layout guidelines | Available |
| Implementation | Android large screen dev docs | Available |
| Implementation | Jetpack Compose (material3) | Available |
| Implementation | Android media query API | Available |

### Design principles
- **Adaptive from the start**: desktop is not an afterthought; design layout and information hierarchy to be
  flexible and modular so it adapts from mobile to large screens. Caption: layouts adapt from mobile to expanded windows.
- **More screen, more done**: use the expanded window to show more in a denser layout; don't scale elements
  up to fill empty space. Caption: on desktop use dense layouts.
- **Refine the motion**: transitions can be faster for small elements over short distances; slow or simplify
  transitions for large elements over long distances. Caption: duration adjusts with distance and element size.
- **Multitasking at the core**: people work on more than one thing; besides the OS's multi-window support,
  allow multitasking within the app (in-app panels, multi-window views). Caption: panels and multi-window views support concurrent workflows.
- **Balance efficiency with simplicity**: desktop users expect more done in fewer steps; balance shorter task
  flows with clear layouts so people aren't overwhelmed. Caption: balance density with visual clarity.
- **All input types are equally important**: people switch between touch, pointer and keyboard; support
  pointer and keyboard for efficient navigation. Caption: support touch, keyboard and pointer.

## Where Apple's guidance differs

Apple agrees on every point (multitasking-01, multitasking-07, layout-15, drag-and-drop-02 cover the same ground).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| desktop-overview-01 | Design for desktop as its own experience, not a stretched mobile layout. | adopt | Pages are designed at 1440 px. | layout |
| desktop-overview-02 | Use the space for denser layouts that show more at once. | adopt | Comfortable 40 px and compact 32 px rows; multi-region app shell. | layout, data-table |
| desktop-overview-03 | Use adaptive components and layouts that scale across breakpoints. | adapt | Desktop only: layouts respond to window width between narrow desktop and wide; narrower windows show less (layout page). | layout |
| desktop-overview-04 | Support mouse, trackpad and physical keyboard for navigation. | adopt | | interaction, accessibility |
| desktop-overview-05 | Make the layout and information hierarchy flexible and modular from the start. | adopt | Stack, Row, Grid, Split layout items. | layout |
| desktop-overview-06 | Don't scale elements up to fill empty space; show more content instead. | adopt | Controls keep their size tokens at any width. | layout |
| desktop-overview-07 | Small elements over short distances move faster; large elements over long distances slow down or simplify. | adopt | `--d-state`/`--d-small` for small, `--d-panel`/`--d-stage` for large. | motion |
| desktop-overview-08 | Let people multitask inside the app with panels and multiple views. | adopt | Side pane (`--size-pane` 360 px) beside the main area. | app-shell, panel |
| desktop-overview-09 | Let people do more in fewer steps, balanced with clear layouts. | adopt | | layout, tool-page |
| desktop-overview-10 | Treat all input types as equal: touch, pointer and keyboard. | adapt | Pointer and keyboard first; touch on touch-screen laptops keeps working via the 28 px minimum target; touch-only gestures are not required. | interaction |
