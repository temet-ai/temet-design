---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Grids & spacing: Spacing"
source: https://m3.material.io/foundations/layout/grids-spacing/spacing
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [spacing, layout, card, divider, panel]
---

# Grids & spacing: Spacing

> Grids and spacing organize content and actions for any layout

## Page structure

Third of four tabs. Three summary bullets and a hero (mobile with tight spacing, desktop with wider spacing). "On this page": Spacing to group content (bold terms Explicit grouping, Implicit grouping), Spacing to direct attention (Rhythm, Similarity, Proximity, Continuity), Spacing as expression (Focal points, Negative space). Ten annotated example figures, one per point, each with a one-sentence caption stating the rule. No do / don't pairs, no tables, and no spacing values on the page (it links to the separate Spacing system & tokens page; `_tokens.md` holds the values).

## Rules, guidance and values

### Summary

- Spacing groups content, directs attention and shapes a product's personality.
- Denser layouts feel serious and focused; spacious ones feel calm and open.
- Material's spacing adapts to breakpoints and density settings.
- Hero: desktop layouts can use more generous spacing than mobile.

### Spacing to group content

- Grouping ties related elements that share context, such as an image and its caption. Use spacing to tie them together and to set boundaries between unrelated items. Figure: a caption under an image forms an implicit group.
- Explicit grouping uses visible boundaries (outlines, dividers, shadows) to enclose related elements. It can also show that an item is interactive: list items between dividers; a card holding an image and caption. Figure: outlines give clear boundaries.
- Implicit grouping uses close proximity and open space instead of lines and shadows. Example: carousel items sit close together with space around the whole set. Figure: close spacing groups carousel images.

### Spacing to direct attention

Use rhythm, similarity and other grouping principles to pick out important elements.
- Rhythm: consistent spacing between related elements or groups makes them easier to scan. Figure: cards keep consistent horizontal spacing even when their heights vary.
- Similarity: similar elements share spacing and size to show they are related. Leading elements (thumbnails, avatars, icons) are always aligned. Figure: basket thumbnails use identical sizes and styles even when the photos have different aspect ratios.
- Proximity: place components near each other to form groups; buttons sit close to the content they affect. Figure: Reply and Reply all grouped near the email imply they act on it the same way.
- Continuity: put related elements in one container, row or column to show a group. Figure: a row of size chips reads as one control.

### Spacing as expression

Give the most important content, tasks or actions prominence with generous spacing and the brightest surfaces.
- Focal points: place key actions and information consistently so they become recognisable focal points. Figure: carousel images, categories and titles in the same place on every page.
- Negative space: frame important actions or content with generous space for emphasis. Figure: negative space shapes and emphasises a course header.

## Where Apple's guidance differs

Apple agrees on every point (apple-foundations/layout.md#layout-03 grouping by space, containers or separators; #layout-02 alignment). Apple adds measured spacing around controls (apple-foundations/accessibility.md#accessibility-18: about 12 pt around bordered controls, 24 pt around borderless ones), which this page does not give; follow it on the spacing page.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-grids-spacing-spacing-01 | Use spacing to group content, direct attention and set the product's character. | adopt | | spacing |
| layout-grids-spacing-spacing-02 | Choose density for character: denser feels focused, more spacious feels calm. | adapt | Work tools use comfortable 40 px rows by default, compact 32 px on request; reading pages are spacious. | layout, spacing |
| layout-grids-spacing-spacing-03 | Spacing adapts to window width and density settings; desktop can be more generous than mobile. | adapt | One scale `--s1..--s8` at the 1440 px frame; density changes row height, not the scale. | spacing, layout |
| layout-grids-spacing-spacing-04 | Use spacing to tie related elements together and to separate unrelated ones. | adopt | Gap inside a group is smaller than the gap between groups (for instance `--s2` inside, `--s5` between). | spacing |
| layout-grids-spacing-spacing-05 | Explicit grouping encloses related items with outlines, dividers or shadows, and can signal interactivity (list items between dividers, a card). | adopt | Surfaces with 1 px border or `--depth-card`; dividers drawn by the container. | surface, card, divider |
| layout-grids-spacing-spacing-06 | Implicit grouping uses proximity and open space instead of lines. | adopt | Prefer space over a rule where space alone makes the group clear. | spacing, layout |
| layout-grids-spacing-spacing-07 | Rhythm: keep spacing between related elements consistent, even when their heights vary. | adopt | One gap token per Grid or Row. | layout, card |
| layout-grids-spacing-spacing-08 | Similarity: similar elements share spacing and size. | adopt | | spacing, layout |
| layout-grids-spacing-spacing-09 | Always align leading elements such as thumbnails, avatars and icons; use identical sizes even when sources differ. | adopt | Leading icons and thumbnails use one size token per list and one start line. | layout, images, data-table |
| layout-grids-spacing-spacing-10 | Proximity: place buttons close to the content they affect. | adopt | Actions sit in the panel or card they act on. | layout, button, panel |
| layout-grids-spacing-spacing-11 | Continuity: put related elements in one container, row or column to show a single control or group. | adopt | | layout |
| layout-grids-spacing-spacing-12 | Give the most important content prominence with generous spacing and the brightest surfaces. | adapt | The brightest surface here is `--surface` (#FFFFFF) on `--ground`; key content gets `--s6`/`--s7` around it. | spacing, surface |
| layout-grids-spacing-spacing-13 | Place key actions and information in the same spot on every page to form focal points. | adopt | Page header holds title and primary action in a fixed place on every template. | page-header, app-shell |
| layout-grids-spacing-spacing-14 | Frame important content with generous negative space for emphasis. | adopt | | spacing |
