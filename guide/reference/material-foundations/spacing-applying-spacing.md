---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Spacing: Applying spacing
source: https://m3.material.io/styles/spacing/applying-spacing
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [spacing, layout, button, card, panel]
---

# Spacing: Applying spacing

> Spacing is the distance around and between component and layout elements

## Page structure

Second of three tabs. "On this page": What to use (sub-headings Pre-tokenized components; System tokens; Spacing complements text scaling); Customizing the system (sub-headings Customize Material's existing component spacing; Add custom system spacing & patterns; Add adaptive layout & density). Figures: token-mapping spec drawing for three icon buttons; a button with tokens on every padding and gap; a list of system tokens 100 to 400; a button at 200% text; button padding change; card and sheet sharing a pattern token; two videos. Captions under each, no do / don't pairs, no tables.

## Rules, guidance and values

### Intro

The spacing system is a simple linear scale. Unlike colour (one light / dark logic for all components), spacing logic lives inside each component. Components have padding tokens mapped to system tokens, which resolve to final values.

### What to use

- Pre-tokenized components: some components map to spacing system tokens out of the box; products can change the mapping for form factor or density. Work to connect all components is ongoing.
- System tokens: they define the recommended values; use them in custom components and layouts in place of hard-coded values. If the right token is missing, customize the system and add one.
- Spacing complements text scaling: when text scales to 200%, keep the same spacing by default.

### Customizing the system

Customization is expected and often necessary.

- Customize existing component spacing for the whole product: e.g. change "button top padding" from space125 to space200 for a taller button.
- Add custom system spacing and patterns: follow the multiplier pattern (space225 = 18 dp, 8 × 2.25). Patterns unique to the product may be tokenized, e.g. a "surface content horizontal padding" token (surface-content.padding.horizontal) shared by cards and sheets that adapt the same way.
- Add adaptive layout and density: map spacing to different system tokens per device type (mobile, desktop); for density, adapt vertical padding per setting.

## Where Apple's guidance differs

Apple agrees on every point (text growth: apple-foundations/layout.md#layout-10 lets rows grow with text, consistent with keeping spacing fixed).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| spacing-applying-spacing-01 | Keep spacing a simple linear scale. | adapt | The 4 px scale --s1..--s8 (4, 8, 12, 16, 24, 32, 48, 64); linear to --s4, then wider steps. | spacing |
| spacing-applying-spacing-02 | Spacing logic lives inside each component: component padding tokens map to system tokens. | adopt | Component classes reference --s* in their own padding and gap properties. | spacing |
| spacing-applying-spacing-03 | Components may come pre-mapped to system tokens; the mapping can change for density. | adopt | Component specs list their spacing tokens; compact density remaps only vertical padding. | spacing, layout |
| spacing-applying-spacing-04 | Use system tokens in custom components and layouts instead of hard-coded values. | adopt | | spacing |
| spacing-applying-spacing-05 | If a needed token is missing, add one to the system. | adopt | New steps join tokens-components.css :root, not a page. | spacing |
| spacing-applying-spacing-06 | Keep the same spacing when text scales to 200%. | adopt | Spacing in px tokens stays fixed while rem text grows; rows grow in height. | spacing, accessibility |
| spacing-applying-spacing-07 | Change a component's spacing mapping once to change it product-wide (button top padding space125 → space200). | adopt | Change the token in the component class, never per instance. | spacing, button |
| spacing-applying-spacing-08 | New space tokens follow the multiplier pattern (space225 = 18 dp). | adapt | New steps are multiples of 4 px (--s1 = 4 px). | spacing |
| spacing-applying-spacing-09 | Tokenize shared spacing patterns (a surface content horizontal padding used by cards and sheets). | adopt | One surface padding token used by card, panel and dialog bodies. | surface, card, panel |
| spacing-applying-spacing-10 | Map spacing to different system tokens per device type. | leave | outside the desktop-only scope: one desktop frame at 1440 px. | - |
| spacing-applying-spacing-11 | For density, adapt vertical padding per setting. | adopt | Comfortable 40 px rows, compact 32 px: vertical padding changes, horizontal stays. | layout, data-table |
