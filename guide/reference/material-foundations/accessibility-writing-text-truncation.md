---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Accessibility writing & text: Text truncation
source: https://m3.material.io/foundations/writing/text-truncation
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [writing, text-styles, layout, card, tooltip, popover-dialog, data-table, checkbox-radio]
---

# Accessibility writing & text: Text truncation

> Ensure text is helpful, clear, and resilient to change

## Page structure

Second tab of Writing and text. One "On this page" section, Text truncation, with H3s Background, Requirements, Text wrapping, Height and width of components, Ellipses with hover or link. The last three each have bullets and one do / don't pair ("check Do" / "close Don't" with a sentence); the ellipsis pair's Do is a video (linked card expanding). No tables or widgets.

## Rules, guidance and values

Information must always be available, even when text is truncated or wrapped.

- **Background**: larger text, larger text spacing and translation into longer languages must not lose content. Design for truncation with layouts flexible enough for any viewport or zoom. Common methods: wrapping, taller or wider components, ellipsis with hover or link.
- **Requirements**: content, understandability and function must not be lost when people change type settings; exceptions may exist for non-Latin scripts.
- **Text wrapping**: wrapped text runs onto further lines and grows the container. Wrap when the text is critical, for understanding, or when the component has space. Do: wrap, and if it still doesn't fit, give a way to see more (dialog body with expand). Don't: cut text off with no way to see it.
- **Height and width of components**: some components can grow vertically or horizontally. Do: flexible containers that resize to fit content (cards of varied size in a stacked grid). Don't: set text limits that don't fit the space; use all available space (a stretched card with a tiny headline).
- **Ellipses with hover or link**: an ellipsis is allowed only if the full text is available through a tooltip or link. A link may be used when it sits in the truncated text and shows what was truncated. An ellipsis with no way to see the text is not accessible. This option can still be hard for some people. Do: a linked card opening an expanded view. Don't: an ellipsis-truncated checkbox label in a multi-select list with no other way to see it.

## Where Apple's guidance differs

Apple agrees on every point (apple-foundations/typography.md#typography-22: minimise truncation, let labels wrap, truncate only if the rest can be opened).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| accessibility-writing-text-truncation-01 | Information is always available, even when text is truncated or wrapped. | adopt | | writing, text-styles |
| accessibility-writing-text-truncation-02 | Larger text, wider text spacing and longer translations never lose content; layouts flex for any zoom. | adapt | Layouts hold at 200% zoom and WCAG text-spacing overrides at 1440 px, with no lost text. | layout, accessibility |
| accessibility-writing-text-truncation-03 | Content, meaning and function are kept when people change type settings. | adopt | | accessibility, typography |
| accessibility-writing-text-truncation-04 | Wrap text when it is critical or when there is space. | adopt | Labels wrap by default. | text-styles, writing |
| accessibility-writing-text-truncation-05 | Do: wrap, and if it still doesn't fit, offer a way to see more. Don't: cut text off with no way to see it. | adopt | Dialog body scrolls; long panels expand. | popover-dialog, panel |
| accessibility-writing-text-truncation-06 | Do: containers grow to fit content. Don't: fix text limits that waste or overflow the space. | adopt | No fixed heights on text containers; cards grow. | card, layout |
| accessibility-writing-text-truncation-07 | An ellipsis only when the full text is reachable by tooltip or link. | adopt | `text-overflow: ellipsis` only with a tooltip on hover and focus, or a link to the full view. | tooltip, data-table, writing |
| accessibility-writing-text-truncation-08 | A link may reveal truncated text when it sits in that text and shows the rest. | adopt | Linked card or table row opens the full detail. | card, data-table |
| accessibility-writing-text-truncation-09 | Prefer wrapping over ellipsis, since ellipsis plus tooltip is hard for some people. | adopt | | writing |
| accessibility-writing-text-truncation-10 | Don't truncate a control label (a checkbox in a list) with no other way to read it. | adopt | Checkbox, radio and menu labels wrap. | checkbox-radio, menu |
