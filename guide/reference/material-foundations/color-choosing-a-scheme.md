---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Choosing a scheme
source: https://m3.material.io/styles/color/choosing-a-scheme
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [colour]
---

# Choosing a scheme

> Static color schemes emphasize brand and uniformity, while dynamic schemes emphasize content or user settings to make products feel more personal

## Page structure

No tabs. "On this page": Static color, Dynamic color. A definition paragraph and a numbered list of the two
kinds, an explainer video, then one H2 per kind, each built the same way: an intro, one captioned figure (email
UI in light and dark), a "What you get" list with ticks, a "What you don't get" list with crosses, an H3 "Use
... if" list, and a bold next-step link. No do / don't pairs, tables or token widgets.

## Rules, guidance and values

A colour scheme is all of a product's colours, colour roles and colour relationships across light and dark
themes. Material has two kinds: static (colours never change with wallpaper or content) and dynamic (one source
colour generates an accessible scheme).

### Static color

Works like familiar colour workflows; colours never change with user input or content. Material ships a static
baseline scheme with default assignments and mappings. Figure: email UI in the blue baseline, dark and light,
"Colors are static in the baseline color scheme".

You get: accessible colours; a ready baseline scheme; colours that will not break an M2 app; an easy later move
to dynamic colour. You don't get: personalised colours; colours that follow wallpaper or content;
user-controlled contrast settings.

Use static (baseline) colour if: you are not ready for dynamic colour; you are migrating from M2 and want M3
features without breaking the app; your product is for enterprise users who would not benefit from
personalised colour or user-controlled contrast; your product is built for iOS.

### Dynamic color

Generates an accessible scheme from a source colour. Because the source can be anything, design first in the
baseline scheme to make sure the right roles map to the right components, then use Material Theme Builder to
see the mock-ups across many source colours and adjust. Figure: email UI going yellow, red, green, in light and
dark, "While the actual colors may change, the color role mappings remain the same across dynamic color
schemes".

You get: accessible colours; personalised colours from wallpaper or content; advanced customisations such as
chroma fidelity; user-controlled contrast. You don't get: the same UI colours on every device.

Use dynamic colour if: you want to showcase personalisation; you want colours to follow wallpaper or content;
you want to offer user-controlled contrast; you are unsure whether you will need a mix of dynamic and static
colours.

## Where Apple's guidance differs

- Material lists user-controlled contrast as something only dynamic colour gives; Apple asks every scheme,
  static included, to supply an increased-contrast variant that follows the system setting
  (apple-foundations/color.md#color-02, apple-foundations/accessibility.md#accessibility-08). Follow Apple.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| color-choosing-a-scheme-01 | Treat the colour scheme as all colours, roles and relationships together, documented as one whole. | adopt | The Colour page shows every role token with its pair and use in one place. | colour |
| color-choosing-a-scheme-02 | Choose a static scheme for enterprise or brand-uniform products where personalised colour adds nothing. | adopt | temet-work is a desktop work tool: one static scheme, hueless greys plus magenta. | colour |
| color-choosing-a-scheme-03 | Even a static scheme must still meet contrast and support people who need more of it. | adapt | Apple differs (apple-foundations/color.md#color-02): follow Apple: a `prefers-contrast: more` value for every colour token. | colour, accessibility |
| color-choosing-a-scheme-04 | Map roles to components first, so the mapping holds whatever the colour values become. | adopt | Components reference role tokens only; changing a token value never needs a component change. | colour |
| color-choosing-a-scheme-05 | Check the mock-ups across a range of source colours before shipping a dynamic scheme. | adapt | No dynamic colour; instead check every page under the default and `prefers-contrast: more` values and through the red-green colour-blind simulation. | colour, accessibility |
| color-choosing-a-scheme-06 | Use dynamic colour for personalisation, wallpaper-following colour and in-app contrast choice. | adapt | Not taken: the system is static. Its only inputs are the browser's `prefers-contrast` and forced-colours settings. | colour |
