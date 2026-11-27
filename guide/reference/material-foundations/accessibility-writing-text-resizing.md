---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Accessibility writing & text: Text resizing
source: https://m3.material.io/foundations/writing/text-resizing
section: Foundations
read: in full
applies_to_desktop: partly
guide_pages: [typography, text-styles, accessibility, layout, spacing, button, tooltip, nav-bar, tabs, top-bar, popover-dialog]
---

# Accessibility writing & text: Text resizing

> Ensure text is helpful, clear, and resilient to change

## Page structure

Third tab of Writing and text. One "On this page" section, Text resizing, with H3s Background, Designing for large type and Methods; Methods has four H4s (Increase container size, Reflow the layout, Enable content to scroll, Use touch & hold tooltips). Figures: button padding spec drawings at 1x, 1.3x and 2x; a 1x / 2x button; a lone don't (icon button wrongly scaled); a 1x / 2x menu comparison; a pair contrasting dense and large text; a numbered four-issue figure; a numbered side-by-side vs stacked buttons figure; a scrolling dialog; one Do (navigation rail tooltip). Captions are sentences, with "close Don't" and "check Do" labels on two. No tables or widgets.

## Rules, guidance and values

### Background

- People with low vision or who prefer large text must be able to scale text, via OS setting or in-app option. Support at least a 200% text increase.
- When text is resized, most components: scale text and line height proportionally by the scale value; keep padding at 1x; keep spacing between elements within a component at 1x. Figures: button text at 1x, 1.3x and 2x, top and bottom padding 8 dp and left and right padding 24 dp at every scale.
- When the OS doesn't control resizing, offer multipliers such as 1.5x or 2x. Decimal results are acceptable; multipliers are easier to implement.
- Size = default font size (density 0) x scale value. Example: 14 pt at 1x becomes 28 pt at 2x.
- Components without text (progress indicators, checkboxes, radio buttons) are not affected. Don't: resize components without text (an icon button enlarged at 2x).
- Figure: a menu at 1x and at 2x, where only text and line height grow and padding stays as at 1x.

### Designing for large type

- People with low vision or difficulty processing written words enlarge text to read more easily, to limit interruptions and focus on one task, and to avoid overwhelming their senses.
- Figure pair: small dense text looks overwhelming; larger text helps focus on one decision at a time.

### Methods

Avoid resize issues by growing containers, reflowing, scrolling and tooltips. Figure of four common issues: 1 unresponsive container clipping text; 2 unresponsive text; 3 overlapping elements; 4 unwanted truncation.

- **Increase container size** to prevent overlap, clipping and truncation; let text reflow so the eye can follow from line end to next line start.
- **Reflow the layout** when components grow long: stack them instead of side by side. Figure: 1 at 1x, buttons side by side; 2 at 2x, buttons stacked.
- **Enable content to scroll** when enlarged text doesn't fit: add a scrollbar. Prefer vertical scrolling; ask people to scroll in one direction only, never both. Figure: a dialog with 2x text, cut off but scrollable.
- **Touch & hold tooltips for enlarged labels**: in tight components (app bars, navigation bars) text stays at 1x and the enlarged text shows in a tooltip on touch and hold. Best for top app bar, navigation bar, navigation rail, and tabs fixed to the top that don't scroll away. Do: scale text in an adjacent tooltip to keep space for content (nav rail).

## Where Apple's guidance differs

- Apple keeps the 200% floor (apple-foundations/accessibility.md#accessibility-04) and lets nav and tab labels grow too, with the layout adapting, rather than freezing them at 1x behind a tooltip (apple-foundations/typography.md#typography-07 as adapted). Follow Apple: nav and tab labels scale; a tooltip is the fallback only where they cannot.
- Apple: keep the hierarchy when text size changes (typography.md#typography-05) and test at the largest size (typography.md#typography-20). Not in conflict; follow both.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| accessibility-writing-text-resizing-01 | Support at least a 200% text increase. | adapt | Text sizes in rem; every page holds at 200% browser text size and 200% zoom at 1440 px. | typography, text-styles, accessibility |
| accessibility-writing-text-resizing-02 | Text and line height scale proportionally with the scale value. | adopt | Font size and line height both in rem (or unitless line height). | text-styles |
| accessibility-writing-text-resizing-03 | Component padding stays at 1x when text grows. | adapt | Padding uses px spacing tokens `--s1..--s8`, not rem, so it does not grow with text size. | spacing, button |
| accessibility-writing-text-resizing-04 | Spacing between elements inside a component stays at 1x. | adapt | Inner gaps use px spacing tokens. | spacing |
| accessibility-writing-text-resizing-05 | Offer in-app multipliers (1.5x, 2x) when the OS doesn't control text size. | adapt | The browser's text size and zoom do this; no in-app control. | accessibility |
| accessibility-writing-text-resizing-06 | Scaled size = default size x scale (14 at 1x is 28 at 2x). | adopt | Follows from rem sizing. | typography |
| accessibility-writing-text-resizing-07 | Don't resize components without text (icon buttons, checkboxes, radios, progress). | adapt | Icon, checkbox, radio and progress sizes in px, so text-size changes leave them; full-page zoom scales everything, which is expected. | icons, checkbox-radio, progress |
| accessibility-writing-text-resizing-08 | Design for large type: larger text helps focus and avoids overwhelm. | adopt | Comfortable density is the default. | typography, layout |
| accessibility-writing-text-resizing-09 | Grow containers so text doesn't overlap, clip or truncate. | adopt | No fixed heights on text containers; row heights are minimums. | layout, data-table |
| accessibility-writing-text-resizing-10 | Avoid unresponsive containers, unresponsive text, overlap and unwanted truncation. | adopt | Checked at 200% in the guide's screenshots. | accessibility, layout |
| accessibility-writing-text-resizing-11 | Reflow: stack side-by-side components when text grows. | adopt | Button groups and form rows wrap (`flex-wrap`). | layout, button, form |
| accessibility-writing-text-resizing-12 | Let content scroll when enlarged text doesn't fit. | adopt | Dialogs and panels scroll their body. | popover-dialog, panel |
| accessibility-writing-text-resizing-13 | Scroll in one direction only, vertical preferred; never both. | adopt | No horizontal page scroll; wide data tables scroll within their own frame only. | layout, data-table |
| accessibility-writing-text-resizing-14 | In tight bars (top bar, nav, rail, fixed tabs) keep labels at 1x and show enlarged text in a touch-and-hold tooltip. | adapt | Apple differs (apple-foundations/typography.md#typography-07): follow Apple: nav and tab labels scale and the layout adapts; only where a label truly cannot grow, a tooltip on hover and focus shows it. Touch and hold is outside desktop. | nav-bar, tabs, top-bar, tooltip |
