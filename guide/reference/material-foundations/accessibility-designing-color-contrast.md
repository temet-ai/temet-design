---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Accessibility designing: Color contrast
source: https://m3.material.io/foundations/designing/color-contrast
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [colour, accessibility, button, interaction]
---

# Accessibility designing: Color contrast

> Implement intuitive, accessible layouts, considering structure, color, and flow

## Page structure

Second tab of Designing. One "On this page" section, Color & contrast, with H3s Contrast ratios (one two-row table) and Clustering elements. Clustering uses three captioned figure pairs: fail then pass for a button container on a surface; one standalone FAB that fails but is acceptable; fail then pass for a cluster of three buttons. Captions are plain sentences, not Do / Don't labels. A banner figure with no alt text sits at the top. No widgets.

## Rules, guidance and values

### Color & contrast

- Colour and contrast help people see content, hit the right elements and understand actions. Colour carries mood, tone and critical information; primary, secondary and accent colours can be chosen for usability. Enough contrast helps low-vision users.
- Figure: a button container on a surface passing 3:1.

### Contrast ratios

- Contrast matters for telling text and non-text elements apart. Low contrast is hard to see in bright sun or at night.
- Ratios run from 1:1 to 21:1 by relative luminance (W3C).
- Table, W3C recommendations for body text and image text:

| Text type | Ratio |
|---|---|
| Large text (14 pt bold / 18 pt regular and up) and graphics | at least 3:1 against the background |
| Small text | at least 4.5:1 against the background |

- Disabled states do not need to meet contrast requirements.

### Clustering elements

- Some non-text elements, such as button containers, should have 3:1 between container colour and background (grounded in Material research on contrast when elements combine).
- Elements clustered with others (a group of buttons) must each be distinguishable, so they benefit from 3:1 against the background. Figure pair: container under 3:1 fails Material's required contrast; container over 3:1 passes.
- Standalone elements apart from others, such as a FAB, are distinguishable by prominence and do not need 3:1 container-to-background. Figure: a FAB under 3:1, acceptable.
- In a cluster, use components that each reach at least 3:1 against the background. Figure pair: three buttons sharing a container colour under 3:1 give poor support for low vision; at least 3:1 gives better support.

## Where Apple's guidance differs

- Large-text threshold: Material counts large text from 14 pt bold / 18 pt regular; Apple uses 3:1 from 18 pt and for bold text of any size, 4.5:1 up to 17 pt (apple-foundations/accessibility.md#accessibility-07). Follow Apple. In practice the system already checks every token pair at 4.5:1 for text.
- Apple adds an increased-contrast variant for every colour (apple-foundations/accessibility.md#accessibility-08, color.md#color-02); Material says nothing here. Follow Apple.
- Apple: never rely on colour alone (color.md#color-07). Material's page does not contradict it but does not say it; follow Apple.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| accessibility-designing-color-contrast-01 | Use colour and contrast to help people see content, find the right element and understand actions. | adopt | Hueless greys for structure, magenta accent for its five uses. | colour |
| accessibility-designing-color-contrast-02 | Choose primary, secondary and accent colours for usability, not only mood. | adapt | One magenta accent plus greys; the accent's roles are fixed on the colour page. | colour |
| accessibility-designing-color-contrast-03 | Measure contrast as a W3C luminance ratio (1:1 to 21:1). | adopt | The guide's contrast check computes WCAG ratios for every token pair. | colour, accessibility |
| accessibility-designing-color-contrast-04 | Small text at least 4.5:1 against its background. | adopt | Checked for every text token on every surface token. | colour, text-styles |
| accessibility-designing-color-contrast-05 | Large text (14 pt bold / 18 pt regular and up) and graphics at least 3:1. | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-07): follow Apple: 3:1 only from 18 pt (24 px) or bold text; below that 4.5:1. Icons and graphics 3:1. | colour, icons, accessibility |
| accessibility-designing-color-contrast-06 | Disabled states need not meet contrast requirements. | adopt | Disabled look may fall below 3:1, but disabled is also shown by a non-colour cue (cursor, no hover) and is never the only way to read state. | interaction |
| accessibility-designing-color-contrast-07 | Clustered non-text elements (button containers in a group) need 3:1 between container and background. | adopt | Any filled or bordered control container (or its border) meets 3:1 against its surface; checked in the contrast check. | button, interaction, colour |
| accessibility-designing-color-contrast-08 | Standalone prominent elements (a FAB) need not meet 3:1 container contrast. | adapt | The system has no FAB; a lone primary button still keeps its 3:1 boundary, because the accent fill already passes. No exemption taken. | button |
| accessibility-designing-color-contrast-09 | In a cluster, use components that each reach 3:1 against the background. | adopt | Button groups and toolbars use variants whose boundary passes 3:1; a borderless ghost button is distinguished by its label contrast (4.5:1). | button, top-bar |
| accessibility-designing-color-contrast-10 | Provide a higher-contrast variant when the person asks for more contrast. | adopt | From Apple (apple-foundations/accessibility.md#accessibility-08): `@media (prefers-contrast: more)` raises greys and accent. | colour, accessibility |
