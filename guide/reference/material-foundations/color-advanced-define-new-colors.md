---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Advanced customizations: Define new colors
source: https://m3.material.io/styles/color/advanced/define-new-colors
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [colour, status-label, accessibility]
---

# Advanced customizations: Define new colors

> Apply, define, or adjust colors to create a fine-tuned, unique color experience

## Page structure

Third of four tabs. "On this page": Define static colors; Define custom color roles. One intro sentence. Each section: a statement, an annotated diagram with a numbered caption, then **Why**, **How**, **Best practices**. The static-colours best practices are followed by two captioned comparison figures (harmonised vs not). No do / don't pairs, tables or token widgets.

## Rules, guidance and values

### Define static colors (formerly custom colors)

- Add colours that stay fixed while others change dynamically. Input a reference colour and Material returns four derived roles that match the design of the existing roles.
- Figure: (1) a green source colour; (2) four roles Success, On success, Success container, On success container; (3) on success container on a WiFi icon; (4) success container on a card.
- Why: for brand expression or semantic meaning such as a green success state. Defined through the Material system, they work with existing colours and support dynamic colour and user-controlled contrast.
- How: input a colour in Theme Builder; the main, on-main, container and on-container roles follow the conventions of the scheme's accent colours and are applied with the same relationships (see map or remap).
- Best practices:
  - If returned colours look unexpected, toggle colour fidelity (adjusts tones to match the input).
  - Error (red) is provided out of the box as a static colour; don't define your own semantic red.
  - In a dynamic scheme you can harmonise static colours to primary: hues shift slightly warmer or cooler while keeping their meaning. Figure: a green card under purple, red and yellow schemes, shifted slightly each time.
  - Colours tied to literal sources (brand colours, real-world signage) can stay fully static and skip harmonisation. Figure: a transit app's orange, green and red subway lines identical under three schemes.

### Define custom color roles

- Define roles beyond the scheme's, the way Material does: a reference palette, starting tones and contrast requirements. They then work with user-controlled contrast.
- Figure: (1) the primary tonal palette, tones 0 to 100, with tone 50 picked as the default of a new **primary graphic** role; (2) primary graphic against primary container at 3:1; (3) primary graphic on a large weather icon on primary container.
- Why: when existing and static colours don't meet the need; build them inside the system to respect dynamic colour and contrast features.
- How, specify:
  - Palettes and reference tones: each role takes a palette (primary, secondary, tertiary, neutral, neutralVariant, error) and a tone (e.g. primary70, primary80, primary90) for both light and dark.
  - Colour pairings: which roles are used together as foreground and background, or must keep a tone delta (lightness difference).
  - Contrast: custom pairs meet Material's contrast minimums.
  - Then define the roles in your own dynamic colour object and call Material Color Utilities (MCU) to generate values for conditions such as user theme or contrast level.
- Best practice: define custom roles only when no other Material colour solution achieves the colour.

## Where Apple's guidance differs

Apple agrees on keeping semantic and literal colours fixed (apple-foundations/color.md#color-25: a meaningful fixed-colour icon keeps its colour when the accent changes) and asks that each custom colour also supply a clearly more differentiated increased-contrast variant (apple-foundations/color.md#color-02, accessibility.md#accessibility-08), which matches Material's "works with user-controlled contrast". Apple's contrast target of 7:1 for small text (apple-foundations/dark-mode.md#dark-mode-09) is stricter than Material's minimums: follow Apple.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| color-advanced-define-new-colors-01 | Extend the scheme with extra colours rather than ad-hoc values. | adopt | New colours are added to `:root` as named tokens. | colour |
| color-advanced-define-new-colors-02 | A new colour is generated from one reference colour as four roles: main, on-main, container, on-container, following the accent's conventions. | adapt | Each status colour is a set: `--success` / `--success-subtle` etc.; a new colour adds main, subtle (container), strong where needed and its on-colour, built like the accent's set. | colour |
| color-advanced-define-new-colors-03 | Apply new colour roles with the same relationships as the scheme's accents (container behind, on-container for icons and text on it). | adopt | e.g. `--success` icon and text on `--success-subtle` fill, as in status labels and inline messages. | status-label, inline-message |
| color-advanced-define-new-colors-04 | Semantic colours (success and the like) are static: they never change with the scheme. | adopt | Status tokens are fixed and mean status only, always with icon and word. | colour, status-label |
| color-advanced-define-new-colors-05 | New colours must work with user-controlled contrast. | adapt | Every added token gets a `prefers-contrast: more` value (apple-foundations/color.md#color-02). | colour, accessibility |
| color-advanced-define-new-colors-06 | If derived colours look wrong, toggle colour fidelity to keep the input's tone. | adapt | Values are set by hand to the brand tone and checked for contrast; no generator. | colour |
| color-advanced-define-new-colors-07 | Use the supplied red error colour; don't define another semantic red. | adapt | `--danger` is the one red; no second red token. | colour |
| color-advanced-define-new-colors-08 | Harmonise static colours slightly toward the primary hue, without changing their meaning. | adapt | Status hues may lean slightly toward the magenta only if each keeps its colour name and passes the colour-blind check; recorded on the colour page. | colour |
| color-advanced-define-new-colors-09 | Colours tied to literal sources (brand colours, real-world signage) stay fully static and are never harmonised. | adopt | The magenta and any third-party brand or logo colours are never shifted. | colour, images |
| color-advanced-define-new-colors-10 | Define a custom role only when existing roles and static colours can't do the job. | adopt | Reuse a token first; the colour page says when a new token is justified. | colour |
| color-advanced-define-new-colors-11 | A custom role names its palette and a reference tone (for each theme). | adapt | Light only: each new token states which ramp it comes from (grey or accent or a status hue) and its lightness step. | colour |
| color-advanced-define-new-colors-12 | A custom role states its pairings: which roles it sits on or under, and any tone gap it must keep. | adopt | The colour page's pair table lists each token's partners. | colour |
| color-advanced-define-new-colors-13 | Custom pairs meet contrast minimums; a graphic role needs 3:1 against its container (e.g. primary tone 50 on primary container). | adapt | Apple differs (apple-foundations/dark-mode.md#dark-mode-09): follow Apple: 3:1 for graphics and large text, 4.5:1 for text, 7:1 target for small text. | colour, accessibility |
| color-advanced-define-new-colors-14 | Generate role values in code from the role definitions (Material Color Utilities) for each condition such as contrast level. | adapt | Values written in `:root` and in the `prefers-contrast: more` block; no runtime generator. | colour |
| color-advanced-define-new-colors-15 | Define dark-theme tones for each custom role. | leave | dark theme only: no dark theme. | - |
