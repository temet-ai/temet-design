---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Grids & spacing: Density"
source: https://m3.material.io/foundations/layout/grids-spacing/density
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [layout, interaction, accessibility, data-table, form, menu, messages]
---

# Grids & spacing: Density

> Grids and spacing organize content and actions for any layout

## Page structure

Fourth of four tabs. Five summary bullets, three videos, then two bold blocks (Information density, Component scaling) as short lists. "On this page": Information density, Component scaling (subsection Avoid applying component scaling by default), Targets, Pixel density (subsection Density-independent pixels). Figures are spec drawings and annotated screenshots. Do / don't / caution captions: one "check Do", two "close Don't", one "exclamation Caution", each a bold label followed by a rule sentence. Two formulas and one table (pixel density). No token widget.

## Rules, guidance and values

### Summary

- Information density is how much information is visible on screen.
- The default target size should be at least 48x48 CSS px.
- People may change density, as long as the density controls are accessible.
- Apply density with thought; not every layout needs it.
- Layout and component scaling (component adaptation or density) let people scan, view or compare more at once.
- Videos: information density changes with context and preference; consider whether components should scale; the two can be combined to give more information and more user control.
- Information density can be reached through layout and design alone, without component scaling; some people do not benefit from higher density.
- Component scaling: components can change dimensions to help scanning and comparing. Don't apply it by default if it would bring a target below 48x48 CSS px.

### Information density

- The amount of content (text, images, video) in a given space. Margins, spacers and padding can change to raise or lower it.
- High density suits scanning, viewing or comparing lots of information, as in a data table. Denser lists, tables and long forms show more on screen.
- Consider density per device: someone may want dense on desktop but not on mobile. Density should not change automatically across breakpoints or orientation unless the person changes it.
- Do: consider higher-density information design when people must scan lots of information (figure: low and high density layouts).
- Higher density suits data-rich products where people expect to scan quickly: news, financial portals, dashboards (figure: dense news site). Lower density suits sites that put aesthetics, a focused message, less information or easier navigation first (figure: sparse news site).

### Component scaling

- The component density scale controls a component's internal spacing. It starts at 0 (default) and goes negative (-1, -2, -3) as space shrinks and density rises.
- Each step usually takes 4dp off the top and bottom padding or overall height. Figure: buttons at density 0, -1, -2.
- Centre the grouped element in the component container. Text size does not change as the container scales.
- Spec figures: a text field with 20dp between label and input; label and input centred in their parent.
- Don't: raise density in UIs for focused tasks such as choosing from a menu; it cuts selectable space (figure: dense menu items 38dp tall).
- Don't: raise density in components that alert people to changes, such as snackbars or dialogs.

### Avoid applying component scaling by default

- People should opt in to dense layouts and components.
- So density can always be undone, the settings controls must keep default target sizes (48x48 CSS px).
- Don't scale layouts below 48x48dp by default. Video: people opt in to density in settings.

### Targets

- Dense components can be less accessible because targets get smaller; take care when raising density.
- Caution: be careful applying component scaling where targets fall below 48x48dp; apply density only where it gives a better experience (figure: a 40dp target).
- Accessible targets keep at least 48x48dp even when the visible element is smaller: a 24x24dp settings icon has a 48x48dp target; a 36dp-tall button can have a 48dp target.

### Pixel density

- Pixels per inch. High-density screens have more; elements with the same pixel size look larger on low-density screens and smaller on high-density ones.
- Pixel density = screen width (or height) in pixels / screen width (or height) in inches.

### Density-independent pixels

- dp are units that scale to the same physical size on any screen; Material sizes everything in dp. 1dp = one physical pixel at 160 density.
- dp = (width in pixels × 160) / screen density.

| Screen physical width | Screen density | Screen width in pixels | Screen width in dps |
|---|---|---|---|
| 1.5 in | 120 | 180 px | 240dp |
| 1.5 in | 160 | 240 px | 240dp |
| 1.5 in | 240 | 360 px | 240dp |

(The captured table gives 240dp only in the first row, with the cell spanning all three; each row equals 240dp by the formula.)

## Where Apple's guidance differs

- Target size: Material asks for 48x48 minimum; Apple's macOS default is 28x28 pt, minimum 20x20 (apple-foundations/accessibility.md#accessibility-17). Follow Apple: this system's minimum target is 28 px, which compact density must not go below.
- Apple adds spacing around controls (apple-foundations/accessibility.md#accessibility-18), which keeps dense targets apart; follow it.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-grids-spacing-density-01 | Default target size at least 48x48 CSS px. | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-17): follow Apple: minimum target 28 px (`--size-control-sm`), default control 32 px. | interaction, accessibility |
| layout-grids-spacing-density-02 | People may change density, provided the density control is accessible. | adopt | A comfortable / compact switch on data-heavy pages, keyboard reachable and labelled. | layout, data-table |
| layout-grids-spacing-density-03 | Apply density only where it helps; not every layout needs it. | adopt | Density applies to tables, lists and long forms only. | layout |
| layout-grids-spacing-density-04 | Reach information density through layout first (margins, spacers, padding), without scaling components. | adopt | | layout, spacing |
| layout-grids-spacing-density-05 | Some people do not benefit from higher density, so it is not imposed. | adopt | Comfortable is the default. | layout |
| layout-grids-spacing-density-06 | Use high density where people scan or compare a lot: data tables, lists, long forms, dashboards, financial and news products. | adopt | Compact 32 px rows (`--size-row-compact`) available for tables and dashboards. | data-table, dashboard, form |
| layout-grids-spacing-density-07 | Use lower density where aesthetics, a focused message or easy navigation come first. | adopt | Reading pages never go compact. | reading-page |
| layout-grids-spacing-density-08 | Density does not change automatically with window size or orientation; only the person changes it. | adopt | The chosen density is stored and kept across window sizes. | layout |
| layout-grids-spacing-density-09 | Component density scale: 0 default, then -1, -2, -3 as density rises. | adapt | Two levels only: comfortable (0, `--size-row` 40 px) and compact (-2, `--size-row-compact` 32 px). | layout, data-table |
| layout-grids-spacing-density-10 | Each density step takes 4dp off top and bottom padding or height. | adapt | Steps are `--s1` (4 px) on the 4 px scale: 40 → 36 → 32 px. | layout, spacing |
| layout-grids-spacing-density-11 | Keep the grouped content centred in the component container as it scales. | adopt | Rows centre their content vertically. | layout, data-table |
| layout-grids-spacing-density-12 | Text size does not change with density. | adopt | Both densities use `--type-body`. | layout, text-styles |
| layout-grids-spacing-density-13 | Text field: 20dp between label and input; both centred in the parent. | adapt | Label-to-input gap from the scale on the text-field page (`--s1`/`--s2` for a stacked label); the 20dp in-field figure applies to Material's floating label, which this system does not use. | text-field, form |
| layout-grids-spacing-density-14 | Don't raise density in focused-choice components such as menus. | adopt | Menu items stay at `--size-menu-item` 32 px in both densities. | menu |
| layout-grids-spacing-density-15 | Don't raise density in alerting components such as snackbars and dialogs. | adopt | Toasts, banners and dialogs ignore the density setting. | messages, popover-dialog |
| layout-grids-spacing-density-16 | Density is opt-in; never on by default. | adopt | | layout |
| layout-grids-spacing-density-17 | Density settings controls keep the default target size so the change can be undone. | adapt | The density switch itself uses the default 32 px control, never compact. | layout, interaction |
| layout-grids-spacing-density-18 | Don't scale layouts below 48x48dp targets by default. | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-17): follow Apple: no target below 28 px in either density. | interaction, accessibility |
| layout-grids-spacing-density-19 | Use caution with density where targets shrink; apply it only where it improves the experience. | adopt | | layout, interaction |
| layout-grids-spacing-density-20 | Keep the target at the minimum even when the visible element (icon, short button) is smaller. | adapt | A 16 px icon button has a 28 px target; pad the hit area, not the glyph. | interaction, button, icons |
| layout-grids-spacing-density-21 | Size in density-independent units (dp; 1dp = 1 px at 160 dpi) so elements look the same size on any screen. | adapt | CSS px already are density-independent; sizes as px tokens and text in rem. | spacing, typography |
