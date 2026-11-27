---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Design for desktop: Components"
source: https://m3.material.io/foundations/desktop/components
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [button, text-field, nav-bar, menu, panel, popover-dialog, images]
---

# Design for desktop

> Create desktop experiences with adaptive layouts and multiple inputs

## Page structure

Tab Components. "On this page": one entry, Adapt components for desktop experiences: intro paragraph, then
H3s Don't overstretch components; Use navigation rails; Replace bottom sheets (with H4s Context menus, Side
sheets, Dialogs); Ensure carousels work with desktop inputs (with H4 Scrolling carousels on desktop). Five
figures (mobile map with bottom sheet of 6 actions; satellite map with 5-action context menu by the pointer;
map with side sheet of 6 location options; map with centred dialog of pin coordinates and 2 buttons; photo
carousel with hero item and dot pagination for 5 items) and two videos (rail expanding; multi-browse carousel
showing next/previous on hover), each with a one-line caption. No do / don't pairs, no tables, no tokens.

## Rules, guidance and values

- Rails, menus, side sheets, dialogs and carousels are optimised for large screens and desktop input.
- **Don't overstretch components**: full-width buttons and text fields feel imprecise on large screens; keep
  default component widths and padding; don't stretch them to fill the pane.
- **Use navigation rails**: replace a mobile navigation bar with a rail at medium (600–839 dp) and wider. At
  extra-large (1600 dp+) consider expanding the rail by default for label readability. Caption says the same.
- **Replace bottom sheets**: bottom sheets suit mobile reach, but on desktop need long cursor travel and cover
  primary content. Replace with context menus, side sheets or dialogs. A bottom sheet kept on desktop must be
  detached from the window's bottom edge. Caption: bottom sheets give an easy-to-reach view on mobile.
  - Context menus: use right-click context menus where mobile used a press-and-hold or overflow bottom sheet.
  - Side sheets: use a side sheet with no scrim for complex tools or configuration panels, beside the main content.
  - Dialogs: use a dialog where a modal bottom sheet asked for a decision, since desktop attention sits higher on the screen; keeps the decision in the line of sight.
- **Carousels with desktop inputs**: carousels can show direct navigation targets on hover. Only hero
  carousels have built-in next and previous; if added to other carousels they appear on hover or focus.
  Consider a persistent **Show all** button near the carousel. Hero and full-screen carousels can add
  pagination dots.
  - Scrolling: mouse wheel scrolls vertical hero carousels; Shift + wheel scrolls horizontal ones; two-finger
    swipe on touchpad. A single-pointer alternative is required.

## Where Apple's guidance differs

Apple agrees on every point it covers: supplemental content in an adjacent pane (apple-foundations/layout.md#layout-27);
keep controls away from the window's bottom edge (layout-18), which backs replacing bottom sheets.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| desktop-components-01 | Keep default widths and padding for buttons and text fields; never stretch them to fill the pane. | adopt | Buttons size to their label; fields take a width token or the form column. | button, text-field, form |
| desktop-components-02 | Use a side navigation rail instead of a bottom navigation bar at medium widths and wider. | adopt | | nav-bar |
| desktop-components-03 | At very wide windows, show the navigation expanded with labels by default. | adapt | The nav bar is expanded (232 px with labels) by default at 1440 and wider; the 56 px rail is the collapsed option. | nav-bar, app-shell |
| desktop-components-04 | Don't use bottom sheets on desktop; use context menus, side sheets or dialogs. | adopt | No bottom sheet component. | menu, panel, popover-dialog |
| desktop-components-05 | If a bottom sheet is kept, detach it from the window's bottom edge. | adopt | Not used; any bottom-anchored surface floats with a gap of a spacing token. | popover-dialog |
| desktop-components-06 | Replace press-and-hold or overflow sheets with right-click context menus. | adopt | | menu |
| desktop-components-07 | Show tools and configuration in a side sheet with no scrim, beside the main content. | adopt | Side pane, non-modal, no scrim. | panel, app-shell |
| desktop-components-08 | Use a dialog for decisions, kept in the line of sight. | adopt | Centred dialog (`--size-dialog` 440 px). | popover-dialog |
| desktop-components-09 | Carousels show navigation targets on hover; next and previous appear on hover or focus. | adopt | Must also show on keyboard focus (accessibility). | images |
| desktop-components-10 | Offer a persistent "Show all" control near a carousel. | adopt | | images |
| desktop-components-11 | Hero and full-screen carousels may show pagination dots. | adapt | Dots are fully round shapes; use small square or cut marks, or a "3 of 5" count. Dawid's rule: no pills or fully rounded shapes applies to round dots. | images |
| desktop-components-12 | Carousels scroll with the wheel (vertical), Shift + wheel (horizontal), two-finger swipe; always with a single-pointer alternative. | adopt | | images, interaction |
