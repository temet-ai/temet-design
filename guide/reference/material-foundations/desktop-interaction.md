---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Design for desktop: Interaction"
source: https://m3.material.io/foundations/desktop/interaction
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [interaction, accessibility, menu, data-table, elevation]
---

# Design for desktop

> Create desktop experiences with adaptive layouts and multiple inputs

## Page structure

Tab Interaction. "On this page": Support desktop interactions & inputs; Drag & drop; Zooming & panning;
Secondary actions; Making multiple selections; Refreshing. H2 per topic, H3 subsections (Provide clear visual
feedback, Show clear error states, Make pointer dragging instant; Provide multiple ways to zoom, Adapt panning
interactions; Use context menus, Reveal actions on hover). Bulleted lists carry most rules; keys in bold.
Six figures (photo dragged translucent into a chat attachment field; cursor with red blocked badge over a
read-only pane; map with + and - zoom buttons; floating 6-action menu by the pointer; hover revealing a
"Save to atlas" card; journal app with 3 items selected; browser reload icon) and two videos (instant pointer
drag; panning), each with a one-line caption. No do / don't pairs, no tables, no tokens.

## Rules, guidance and values

### Support desktop interactions & inputs
For drag and drop, zoom, refresh and the like to work across inputs: provide single-click controls; support
keyboard shortcuts; show clear hover and focus states.

### Drag & drop
Moves or copies files, text, cards, list items, input chips.
- Visual feedback: on drag start apply the dragged state and elevation; make the dragged item translucent so
  drop targets show beneath; highlight valid targets with a border or insertion point while hovered.
- Every drag action has a single-click alternative (e.g. a + icon button opening a menu to upload an image).
  Caption: translucent dragged images keep drop targets visible.
- Errors: show a prohibitive cursor over invalid targets. A drop that can't complete returns the item to its
  origin or visually dissolves it. Caption: prohibitive cursor over invalid targets.
- Pointer dragging is instant, unlike touch's long press.

### Zooming & panning
Support zoom and pan across pointer, keyboard and touch.
- Multiple ways to zoom: zoom-first content (map) scrolls to zoom; pan-first content (canvas) zooms with
  Control or Cmd + scroll; single-pointer: dedicated + and - icon buttons; touchpads: two-finger pinch.
  Caption: + and - buttons as the accessible single-pointer alternative.
- Panning: zoom-first content pans by click-and-drag once zoomed. Pan-first content pans by vertical scroll,
  Shift + scroll for horizontal, or two-finger swipe.

### Secondary actions
Hide secondary actions to save space and reduce complexity; reveal when needed.
- Context menus keep focus in the main window for element tasks (copy, paste); open with secondary click,
  long press or an overflow icon button.
- Actions may appear on cursor or stylus hover; hover must not be the only way to reach them.

### Making multiple selections
Multi-select enables bulk actions: one-by-one Control + click (Cmd + click on Mac); range Shift + click;
group click + drag; all Control + A (Cmd + A).

### Refreshing
Consider all inputs. Control + R (Cmd + R) refreshes; also give a dedicated refresh button for single-click
use by non-touch pointers and assistive tech.

## Where Apple's guidance differs

- Drag start: Material says pointer drag is instant; Apple shows the drag image once the pointer has moved
  about 3 points (apple-foundations/drag-and-drop.md#drag-and-drop-09) in one motion (drag-and-drop-26).
  Follow Apple: start without a delay, but only after a 3 px move, so clicks aren't read as drags.
- Failed drop: Material returns or dissolves; Apple returns or scales up and fades (drag-and-drop-12). Same intent; follow Apple's wording.
- Apple adds undo for drops and move-vs-copy rules (drag-and-drop-03, -05); Material is silent, no conflict.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| desktop-interaction-01 | Every complex interaction has a single-click control. | adopt | | interaction, accessibility |
| desktop-interaction-02 | Support keyboard shortcuts. | adopt | Shortcuts shown in menus and tooltips. | accessibility, menu |
| desktop-interaction-03 | Show clear hover and focus states. | adopt | Interaction page states; accent focus ring. | interaction |
| desktop-interaction-04 | On drag start apply the dragged state and raise the item's elevation. | adopt | Dragged item at `--depth-raised`. | interaction, elevation |
| desktop-interaction-05 | Make the dragged item translucent so targets show beneath. | adopt | | interaction |
| desktop-interaction-06 | Highlight a valid drop target with a border or insertion point while hovered. | adapt | 1 px accent border or a 2 px accent insertion line; no coloured left border on its own (Dawid's rule applies to highlight bars only). | interaction |
| desktop-interaction-07 | Every drag has a single-click alternative (button opening a menu). | adopt | Apple agrees (drag-and-drop-02). | interaction, menu |
| desktop-interaction-08 | Show a prohibitive cursor over invalid drop targets. | adopt | CSS `cursor: not-allowed` / `no-drop`. | interaction |
| desktop-interaction-09 | A failed drop returns to its origin or dissolves. | adapt | Apple differs (apple-foundations/drag-and-drop.md#drag-and-drop-12): follow Apple: return to source, or scale up and fade, using `--d-small`. | interaction, motion |
| desktop-interaction-10 | Pointer dragging starts instantly, with no long press. | adapt | Apple differs (apple-foundations/drag-and-drop.md#drag-and-drop-09): follow Apple: no hold delay, the drag starts once the pointer has moved 3 px. | interaction |
| desktop-interaction-11 | Support zoom by keyboard, scroll and touchpad pinch. | adopt | | interaction, chart |
| desktop-interaction-12 | Zoom-first content zooms on scroll; pan-first content zooms on Control/Cmd + scroll. | adopt | | interaction, chart |
| desktop-interaction-13 | Give dedicated + and - zoom buttons as the single-pointer alternative. | adopt | | interaction, chart |
| desktop-interaction-14 | Zoom-first content pans by click-and-drag once zoomed. | adopt | | interaction |
| desktop-interaction-15 | Pan-first content pans by vertical scroll, Shift + scroll horizontally, or two-finger swipe. | adopt | | interaction |
| desktop-interaction-16 | Hide secondary actions and reveal them when needed. | adopt | | interaction, menu |
| desktop-interaction-17 | Context menus open by secondary click, long press or an overflow icon button. | adapt | Secondary click and an overflow icon button (with a label); long press is touch-only (outside the desktop-only scope). Also open from the keyboard (Shift+F10 / Menu key). | menu |
| desktop-interaction-18 | Actions may appear on hover, but hover is never the only way to reach them. | adopt | Also show on keyboard focus within the row. | interaction, data-table |
| desktop-interaction-19 | Multi-select: Ctrl/Cmd + click one by one, Shift + click range, click + drag group, Ctrl/Cmd + A all. | adopt | | data-table, interaction |
| desktop-interaction-20 | Refresh with Ctrl/Cmd + R and a dedicated refresh button. | adopt | Refresh icon button with a label or tooltip. | interaction, top-bar |
