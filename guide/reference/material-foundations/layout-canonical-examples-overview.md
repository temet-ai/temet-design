---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Canonical layout examples: Overview"
source: https://m3.material.io/foundations/layout/canonical-examples/overview
also_served_at: [https://m3.material.io/foundations/layout/canonical-examples]
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [layout, app-shell, tool-page, reading-page, dashboard, popover-dialog, panel]
---

# Canonical layout examples

> Canonical layout examples are designs for common screen layouts across all breakpoints

## Page structure

Four tabs: Overview (this note), Feed, List-detail, Supporting pane. Three "On this page" sections: Availability
& resources (a three-column table), Examples (subsections Feed, List-detail, Supporting pane, each a short
paragraph, a "More on" link and one figure), Advanced custom layouts (subsection Layering). Five figures, all app
layout illustrations: a hero mapping bar, rail and pane regions, one per example, one layered custom layout. No
do and don't pairs, no token widgets.

## Rules, guidance and values

- Canonical layouts show how to implement the layout scaffold (a basic structure for assembling key screen
  components) and are available in code as a starting point. Each covers common use cases and components and how
  they adapt across breakpoints. Hero caption: a scaffold can include bar, rail and pane regions (messaging app on
  desktop).

### Availability & resources

| Type | Resource | Status |
|---|---|---|
| Design | M3 Design Kit (Figma) | Available |
| Implementation | Jetpack Compose: canonical layouts | Available |
| Implementation | Android Views (MDC-Android): canonical layouts | Available |

### Examples

- Three canonical layouts: feed, list-detail, supporting pane, each with configurations for compact, medium and
  expanded. Use them as a starting point.
- Feed: arrange elements such as cards in a configurable grid for a quick view of a lot of content (figure: course
  list, eight cards in one pane, bar above, rail at the leading edge, medium).
- List-detail: explorable lists beside each item's details, in two side-by-side panes (figure: conversations list
  and selected message).
- Supporting pane: primary area holds the main content and takes most of the window, typically about two-thirds;
  secondary area holds supporting content in a panel in the remaining space (figure: course details plus "Lessons
  in this course").

### Advanced custom layouts

- Build custom layouts on top of the canonical ones or by layering scaffold elements.

#### Layering

- Use the "levitate" adaptive strategy for a layered layout: panes layered above other content create a focused,
  task-oriented experience, e.g. reviewing a shopping basket, responding to comments, creating a calendar event.
  Figure: a basket floats above a clothing product page; caption: layering panes helps people focus on a task.

## Where Apple's guidance differs

Apple agrees on every point. Apple puts supplemental content in an adjacent window or pane rather than inside a
control bar (apple-foundations/layout.md#layout-27), the same idea as the supporting pane.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-canonical-examples-overview-01 | Build screens from a scaffold of bar, rail and pane regions. | adapt | The app shell's regions: top bar, nav bar (or rail), main area, side pane. | app-shell |
| layout-canonical-examples-overview-02 | Provide the canonical layouts as ready design kit and code starting points. | adapt | The templates (tool-page, reading-page, dashboard) and the c-* classes play the role of Material's Figma kit and Compose layouts. | tool-page, reading-page, dashboard |
| layout-canonical-examples-overview-03 | Start from one of three canonical layouts: feed, list-detail, supporting pane. | adapt | Map them: feed = dashboard or card grid; list-detail = tool page with list and detail Split; supporting pane = main area plus side pane. Each template names which it is. | layout, tool-page, dashboard |
| layout-canonical-examples-overview-04 | Feed: cards in a configurable grid for a quick view of a lot of content. | adopt | Grid of cards. | layout, card, dashboard |
| layout-canonical-examples-overview-05 | List-detail: list and selected item's details in two side-by-side panes. | adopt | Split with list and detail. | layout, tool-page |
| layout-canonical-examples-overview-06 | Supporting pane: primary area about two-thirds of the window, supporting content in the rest. | adapt | At 1440 the side pane is a fixed width (see layout-breakpoints-large-extra-large-06), which leaves the main area about two-thirds or more. | app-shell, panel |
| layout-canonical-examples-overview-07 | Build custom layouts on the canonical ones or by layering scaffold elements. | adopt | | layout |
| layout-canonical-examples-overview-08 | Layer a pane above content ("levitate") for focused tasks such as a basket, comments, a calendar event. | adapt | A dialog or overlay panel on the overlay level (`--depth-overlay`, `--scrim` when modal). | popover-dialog, panel, elevation |
