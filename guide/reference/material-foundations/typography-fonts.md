---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Typography: Fonts
source: https://m3.material.io/styles/typography/fonts
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [typography]
---

# Typography: Fonts

> Use typography to make content readable and beautiful

## Page structure

Fonts tab of the five-tab Typography page. An intro paragraph, then "On this page": Default typefaces; Fallback protection with variable fonts. The first section has one subsection per face (Roboto, Roboto Flex, Roboto Serif, Roboto Mono, Noto Sans), each a short paragraph plus a type specimen figure with a caption, then a table of variable fonts and their axes. The second section is a paragraph, a numbered fallback order and one comparison figure. No do / don't pairs, no token widgets.

## Rules, guidance and values

### Intro

Static fonts like Roboto are applied by default to all M3 components. Variable fonts like Roboto Flex have many more axes for expression but are not yet part of the M3 type scale.

### Default typefaces

- **Roboto**: default typeface for Android and the M3 type scale; over 3,300 glyphs covering hundreds of languages.
- **Roboto Flex**: variable font with an extended range of weights and widths plus size-specific designs; over 900 glyphs; Latin, Greek and Cyrillic. Includes Roboto's styles plus more weights and widths optimised for larger and smaller sizes.
- **Roboto Serif**: variable family designed for comfortable reading; usable anywhere, even in app interfaces, thanks to its weights and widths across a wide range of sizes.
- **Roboto Mono**: monospaced Roboto; each letter takes equal space with letterforms adjusted to fill it. Monospaced fonts are easier to scan vertically, so they suit code and keeping numbers aligned. Caption: equal sizing for each character keeps spacing uniform.
- **Noto Sans**: global collection for modern and ancient languages; each Noto Sans family is compatible with Roboto; over 150 scripts and thousands of languages; used as the fallback when a language is unsupported.

Variable font axes table:

| Variable font | Available axes |
|---|---|
| Roboto Flex | Slant, Width, Weight, Grade, Optical Size. Advanced: thick stroke (XOPQ), thin stroke (YOPQ), counter width (XTRA), uppercase height (YTUC), lowercase height (YTLC), ascender height (YTAS), descender depth (YTDE), figure height (YTFI) |
| Roboto Mono | Weight, Italic |
| Noto Sans | Width, Weight, Italic |

### Fallback protection with variable fonts

- Font fallback replaces the current font with a similar one when it lacks the text's characters.
- Order for Roboto Flex products: 1. Roboto Flex, 2. Roboto, 3. Noto Sans collection. This keeps a consistent visual style regardless of support.
- Designers confirm with engineering that fallback is available.
- Figure: Roboto Flex, Roboto and Noto Sans Japanese look alike; caption: font branding is preserved down the fallback chain.

## Where Apple's guidance differs

Apple agrees on every point. Apple's own pairing (sans with a mono variant, apple-foundations/typography.md#typography-08) and its self-hosting and fallback advice (#typography-16) match; Apple adds the rule to keep the number of faces to a minimum (#typography-06), which Material implies.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| typography-fonts-01 | Use one default text face across all components. | adapt | Archivo (`--face-text`) for all interface text. | typography |
| typography-fonts-02 | Prefer a variable font for its extra axes. | adapt | Archivo variable, weight and width axes; width 100 for text, 112 for headings. | typography |
| typography-fonts-03 | Pick a text face with wide glyph and language coverage. | adopt | Archivo covers Latin extended; other scripts reach the fallback stack. | typography |
| typography-fonts-04 | Offer a serif for long comfortable reading. | adapt | No serif: long reading uses the reading text style in Archivo at `--type-reading` and `--measure` (Apple's set of faces is minimised, apple-foundations/typography.md#typography-06). | typography, reading-page |
| typography-fonts-05 | Use a monospaced face for code and for vertically aligned numbers. | adapt | IBM Plex Mono (`--face-code`) for code; aligned numbers in tables use Archivo's tabular figures (`font-variant-numeric: tabular-nums`) rather than the mono face. | typography, data-table |
| typography-fonts-06 | Provide a global fallback face for unsupported scripts. | adapt | `--face-text` ends in system sans-serif; Noto Sans may be added before it for other scripts. | typography |
| typography-fonts-07 | Define the fallback order explicitly, from the brand face down to the global face. | adopt | `--face-text`: Archivo, Helvetica Neue, Arial, sans-serif; `--face-figure`: Big Shoulders Display, Archivo, sans-serif; `--face-code`: IBM Plex Mono, ui-monospace, monospace. | typography |
| typography-fonts-08 | Fallback faces should keep a similar look so branding survives. | adopt | Fallbacks are neutral grotesques close to Archivo's proportions. | typography |
| typography-fonts-09 | Confirm with engineering that fallback is available. | adapt | The tokens file is the contract: every face token carries its full stack. | typography |
