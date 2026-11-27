---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Typography: Type scale & tokens
source: https://m3.material.io/styles/typography/type-scale-tokens
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [typography, text-styles]
---

# Typography: Type scale & tokens

> Use typography to make content readable and beautiful

## Page structure

Type scale & tokens tab of the five-tab Typography page. "On this page": Type scale; Type scale tokens; Emphasized type styles; Where emphasized styles can be used; Customize the typeface; Language height support; Customizing type styles; Customizing your type scale. Diagrams of the scale, two annotated UI diagrams (active call with live translation) with numbered callouts, example custom scales, and four plain tables (font-size units, conversions, letter-spacing units, examples). Four token widgets (baseline tokens, emphasized tokens, brand and plain typeface tokens, language height tokens) render only as "Close" in the capture: their values below come from Google's published token files, https://github.com/material-components/material-web/tree/main/tokens/versions/latest/sass, because the page's widget was not readable. The language height token values are not in those files and are not recorded. No do / don't pairs.

## Rules, guidance and values

### Type scale

- A type scale is a selection of type styles used across a product for consistency.
- M3 has one scale with two sets: 15 baseline and 15 emphasized, both running Display Large to Label Small.
- Emphasized styles (from the Expressive update) have a higher weight and minor adjustments; best for bold, selection and other emphasis. Baseline and emphasized are meant to be used together.
- The scale is a range of contrasting styles; no single product uses all of them. Pick the styles that fit.

### Type scale tokens

- Each of the 30 styles has one token holding all its default properties; tokens are split into baseline and emphasized sets. Each property (font, line height, size, tracking, weight) also has its own token.
- Typeface reference tokens: `md.ref.typeface.brand` Roboto; `md.ref.typeface.plain` Roboto; weights bold 700, medium 500, regular 400.

Baseline type scale (`md.sys.typescale.*`; sizes converted from rem at 16 px). The last column is the system text style that takes the role.

| Style | Face | Size | Line height | Weight | Tracking | System text style |
|---|---|---|---|---|---|---|
| display-large | brand | 57px | 64px | 400 | -0.25px | figure (`--type-figure` 40 px, Big Shoulders Display) |
| display-medium | brand | 45px | 52px | 400 | 0 | figure (`--type-figure`) |
| display-small | brand | 36px | 44px | 400 | 0 | figure, small (`--type-figure-sm` 28 px) |
| headline-large | brand | 32px | 40px | 400 | 0 | display (`--type-display` 32 px) |
| headline-medium | brand | 28px | 36px | 400 | 0 | page title (`--type-title` 26 px) |
| headline-small | brand | 24px | 32px | 400 | 0 | page title (`--type-title`) |
| title-large | brand | 22px | 28px | 400 | 0 | section (`--type-section` 20 px) |
| title-medium | plain | 16px | 24px | 500 | 0.15px | subsection (`--type-subsection` 16 px) |
| title-small | plain | 14px | 20px | 500 | 0.1px | body, emphasized (`--type-body` 14 px at the emphasized weight) |
| body-large | plain | 16px | 24px | 400 | 0.5px | reading (`--type-reading` 16 px) |
| body-medium | plain | 14px | 20px | 400 | 0.25px | body (`--type-body` 14 px) |
| body-small | plain | 12px | 16px | 400 | 0.4px | caption (`--type-caption` 12 px) |
| label-large | plain | 14px | 20px | 500 | 0.1px | label (`--type-label` 13 px; button text) |
| label-medium | plain | 12px | 16px | 500 | 0.5px | caption, emphasized (`--type-caption` 12 px) |
| label-small | plain | 11px | 16px | 500 | 0.5px | caption (`--type-caption` 12 px; nothing smaller than 10 px) |

Emphasized type scale (`md.sys.typescale.emphasized.*`): sizes, line heights and tracking identical to baseline; only weight changes.

| Style | Size | Line height | Weight | Tracking |
|---|---|---|---|---|
| display-large | 57px | 64px | 500 | -0.25px |
| display-medium | 45px | 52px | 500 | 0 |
| display-small | 36px | 44px | 500 | 0 |
| headline-large | 32px | 40px | 500 | 0 |
| headline-medium | 28px | 36px | 500 | 0 |
| headline-small | 24px | 32px | 500 | 0 |
| title-large | 22px | 28px | 500 | 0 |
| title-medium | 16px | 24px | 700 | 0.15px |
| title-small | 14px | 20px | 700 | 0.1px |
| body-large | 16px | 24px | 500 | 0.5px |
| body-medium | 14px | 20px | 500 | 0.25px |
| body-small | 12px | 16px | 500 | 0.4px |
| label-large | 14px | 20px | 700 | 0.1px |
| label-medium | 12px | 16px | 700 | 0.5px |
| label-small | 11px | 16px | 700 | 0.5px |

Rule of the scale: regular (400) styles step to medium (500); medium (500) styles step to bold (700). The brand face sets display, headline and title-large; the plain face sets everything from title-medium down.

### Emphasized type styles

Use baseline and emphasized together for expressive experiences. Material recommends emphasized styles for selection, actions, headlines and other editorial treatments.

### Where emphasized styles can be used

- Components: emphasized styles communicate hierarchy or importance, such as an active or selected component or an unread message. They suit badges, buttons for primary actions, extended FAB, selected list items, selected menu items.
- Material components do not use emphasized styles by default. To use one, swap the baseline token for the emphasized token of the same style: `md.sys.typescale.display-large` becomes `md.sys.typescale.emphasized.display-large`.
- Weight: use emphasized styles on text that already uses weight (medium, bold) to communicate hierarchy.
- Context: use emphasized styles to draw attention to specific aspects such as selected states, unread messages or key interactions. Weight and context can be used together. Annotated diagram (active call UI): 1. Weight, apply emphasized styles to text already bold; 2. Context, apply them in selected places to show hierarchy or state.

### Customize the typeface

- Different typefaces can be set at different sizes: the **brand** typeface for larger styles (Headline, Display) for expression; the **plain** typeface for smaller styles (Body, Label) for readability. Roboto is the default for both.
- Consider replacing Roboto with other faces for brand expression; on emphasized styles this makes important text stand out more. Caption: Roboto can be replaced, for example with Roboto Flex.
- Brand and plain typeface tokens: widget not readable; the published values are `md.ref.typeface.brand` and `.plain`, both Roboto.

### Language height support

- Line height can adapt automatically to the language's height category: small, medium, large, extra large.
- Default to **medium** language height, since most languages fall there, and switch by detected language.
- Components with vertical padding should adapt automatically; components with fixed heights are built for **small** values and may not adapt by default.
- Ignoring language height causes overlapping text and broken elements, major internationalisation problems and failed readability standards.
- Categories: Small (base): Cyrillic, Greek, Hebrew, Latin-based except Vietnamese. Medium (about 7% taller): Amharic, Arabic, Armenian, Bangla, Chinese, Gujarati, Hindi, Japanese, Kannada, Khmer, Korean, Lao, Malayalam, Odia, Punjabi, Sinhala, Tamil, Thai, Vietnamese and most others. Large (about 30% taller): Burmese, Telugu. Extra large (about 100% taller): Nastaliq.
- Language height tokens: in the line height folder of the token module, switched by a language height context at its top. Widget not readable; no values recorded.

### Customizing type styles

1. With a different typeface, change the brand and plain typeface tokens.
2. Adjust line height and letter spacing to refine. Avoid changing the type size: it affects how components render and reflow.
3. Repeat for both baseline and emphasized styles; keep emphasized styles visually consistent (for example all wider than baseline).

- Heavier fonts may need wider letter spacing; fonts with long ascenders and descenders need different line heights. Axes can be adjusted further.
- Note: customising the scale or styles may stop you receiving Material's typography token updates.
- Different typefaces can be used for baseline and emphasized styles (example: Baskervville with Jacquard).

### Customizing your type scale

- When other sizes are needed (other devices), add or remove styles, or swap Roboto.
- Material uses the Major Second scale (ratio 1.125) with 14 as the key base size, anchored to the style used most for body text.
- Sizes should give impactful contrast between steps, avoiding small differences.
- A product likely won't need all 15 styles; the example chooses a reduced set of five sizes and removes the rest.
- If defaults don't fit, change values, for example move display medium to another step of the Major Second scale.

Font size units:

| Platform | Android | Web |
|---|---|---|
| Unit | sp | rem |
| Conversion ratio | 1.0 | 0.0625 |

Browsers compute rem from the root size, default 16 px, so rem = sp / 16. Examples: 10sp = 0.625rem, 12sp = 0.75rem, 24sp = 1.5rem, 60sp = 3.75rem.

Letter spacing units: Android em, web rem; both computed as tracking in px / font size. Example: 0.2 tracking / 16 px = 0.0125 (em on Android, written as rem on web).

## Where Apple's guidance differs

- Sizes and line heights: Apple's macOS styles (apple-foundations/typography.md#typography-26) put body at 13/16 where Material's body-medium is 14/20. Follow Apple: 13 px is the desktop default and 10 px the floor (#typography-01, apple-foundations/accessibility.md#accessibility-05); the system's `--type-body` 14 px is allowed since the floor is the rule, but line heights follow the tighter Apple ratios for interface text.
- Tracking: Material adds positive tracking to every small style (up to 0.5px at 16 px body-large). Apple's tracking table (#typography-28) runs negative between about 13 and 20 px and positive only below 12 px. Follow Apple's per-style letter-spacing (#typography-26).
- Emphasized weight: Material steps 400 to 500 and 500 to 700 uniformly; Apple sets an emphasized weight per style (#typography-25). Follow Apple's per-style values.
- Contrast and minimum sizes: covered on typography-applying-type.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| typography-type-scale-tokens-01 | Keep one type scale used across the product for consistency. | adopt | Components use only text-style tokens, never raw sizes. | text-styles |
| typography-type-scale-tokens-02 | Give every style a baseline and an emphasized variant, used together. | adapt | Each text style has `--fw-<role>` and `--fw-<role>-em`. Apple differs (apple-foundations/typography.md#typography-25): follow Apple: emphasized weight per style. | text-styles |
| typography-type-scale-tokens-03 | Use only the styles a product needs; no product uses them all. | adapt | The system keeps ten roles (figure, display, page title, section, subsection, body, reading, label, caption, code) in place of 15. | text-styles |
| typography-type-scale-tokens-04 | One token per style holding all its properties, plus a token per property. | adapt | Per role: size `--type-*`, line height, weight, emphasized weight, letter-spacing tokens in `:root`; a `c-text-<role>` class applies them together. | text-styles, typography |
| typography-type-scale-tokens-05 | display-large 57/64, 400, -0.25px takes the largest showcase numerals. | adapt | figure: Big Shoulders Display at `--type-figure` 40 px; 1440 desktop needs nothing larger. | text-styles |
| typography-type-scale-tokens-06 | display-medium 45/52, 400, 0. | adapt | Folded into figure (`--type-figure`). | text-styles |
| typography-type-scale-tokens-07 | display-small 36/44, 400, 0. | adapt | figure, small: `--type-figure-sm` 28 px for metric tiles. | text-styles, dashboard |
| typography-type-scale-tokens-08 | headline-large 32/40, 400, 0. | adapt | display: `--type-display` 32 px, Archivo width 112. | text-styles |
| typography-type-scale-tokens-09 | headline-medium 28/36, 400, 0. | adapt | page title: `--type-title` 26 px, width 112. Apple differs (apple-foundations/typography.md#typography-26): follow Apple: Large Title 26/32. | text-styles, page-header |
| typography-type-scale-tokens-10 | headline-small 24/32, 400, 0. | adapt | Folded into page title (`--type-title`). | text-styles |
| typography-type-scale-tokens-11 | title-large 22/28, 400, 0. | adapt | section: `--type-section` 20 px, width 112. | text-styles |
| typography-type-scale-tokens-12 | title-medium 16/24, 500, +0.15px. | adapt | subsection: `--type-subsection` 16 px at 600, width 112. | text-styles |
| typography-type-scale-tokens-13 | title-small 14/20, 500, +0.1px. | adapt | body at its emphasized weight (`--type-body`, 600). | text-styles |
| typography-type-scale-tokens-14 | body-large 16/24, 400, +0.5px for longer passages. | adapt | reading: `--type-reading` 16 px, line height 1.5, set to `--measure`. Apple differs (apple-foundations/typography.md#typography-28): follow Apple: no positive tracking at 16 px. | text-styles, reading-page |
| typography-type-scale-tokens-15 | body-medium 14/20, 400, +0.25px is the default body. | adapt | body: `--type-body` 14 px, 400. Apple differs (apple-foundations/typography.md#typography-26): follow Apple: letter-spacing about -0.006em, no positive tracking; 13 px stays the reference and 10 px the floor. | text-styles |
| typography-type-scale-tokens-16 | body-small 12/16, 400, +0.4px. | adapt | caption: `--type-caption` 12 px; small positive letter-spacing allowed (Apple's tracking is positive below 12 px, #typography-28). | text-styles |
| typography-type-scale-tokens-17 | label-large 14/20, 500, +0.1px for text inside components such as buttons. | adapt | label: `--type-label` 13 px, 500, sentence case. | text-styles, button |
| typography-type-scale-tokens-18 | label-medium 12/16, 500, +0.5px. | adapt | caption at its emphasized weight. | text-styles |
| typography-type-scale-tokens-19 | label-small 11/16, 500, +0.5px. | adapt | caption (`--type-caption` 12 px); no style below 10 px (apple-foundations/accessibility.md#accessibility-05). Positive spacing fine; never tracked all caps. | text-styles |
| typography-type-scale-tokens-20 | Emphasized weight steps: 400 to 500, 500 to 700; size, line height and tracking unchanged. | adapt | Emphasized variant changes weight only. Apple differs (apple-foundations/typography.md#typography-25): follow Apple: per-style weights (body 400 to 600, label 500 to 600, headings 400 to 700). | text-styles |
| typography-type-scale-tokens-21 | Use emphasized styles for selection, primary actions, headlines and editorial moments. | adopt | Selected nav items, selected menu items, selected rows and primary buttons use the emphasized weight. | interaction, nav-item, menu, button |
| typography-type-scale-tokens-22 | Use emphasized styles for unread or active items and badges. | adopt | Unread rows and active items take the emphasized weight, never weight alone for status (status is icon, word and colour). | data-table, messages |
| typography-type-scale-tokens-23 | Components use baseline by default; swap the token for its emphasized twin to emphasise. | adopt | Classes take baseline weight; a state modifier switches to `--fw-<role>-em`. | text-styles |
| typography-type-scale-tokens-24 | Apply emphasized styles to text that already uses weight to show hierarchy. | adopt | | text-styles |
| typography-type-scale-tokens-25 | Use emphasized styles in context to mark selected states, unread messages and key interactions; weight and context may combine. | adopt | | interaction |
| typography-type-scale-tokens-26 | A brand face for large styles, a plain face for small ones. | adapt | Archivo width 112 for headings (display, page title, section, subsection), width 100 for body, label, caption; Big Shoulders Display for figures. | typography |
| typography-type-scale-tokens-27 | Replace the default face to boost brand expression. | adapt | The system's faces are fixed: Archivo, Big Shoulders Display, IBM Plex Mono. | typography |
| typography-type-scale-tokens-28 | Default to medium language height and switch by detected language. | adapt | Line height tokens raise by about 7% under `:lang()` for medium-height scripts; English (small) is the base. | typography |
| typography-type-scale-tokens-29 | Components with vertical padding adapt to language height; fixed-height components may not. | adopt | Controls and rows set height with padding plus line height, or keep text inside fixed 32 / 40 px rows only for small-height scripts. | interaction, layout |
| typography-type-scale-tokens-30 | Never ignore language height: it causes overlapping and broken text. | adopt | | typography, accessibility |
| typography-type-scale-tokens-31 | To customise, change faces first, then line height and letter spacing; avoid changing sizes. | adopt | | typography |
| typography-type-scale-tokens-32 | Customise baseline and emphasized styles together and keep emphasized consistent. | adopt | | text-styles |
| typography-type-scale-tokens-33 | Heavier fonts need wider letter spacing; long ascenders and descenders need different line heights. | adopt | Width 112 headings and 600+ weights are checked for spacing by eye. | typography |
| typography-type-scale-tokens-34 | Build sizes on a ratio scale (Major Second 1.125) from a key body size of 14. | adapt | Sizes 12, 13, 14, 16, 20, 26, 32 (40 and 28 figures) on the 1440 frame, starting from Apple's macOS table (apple-foundations/typography.md#typography-26) rather than a strict ratio. | typography |
| typography-type-scale-tokens-35 | Make steps contrast clearly; avoid small differences between sizes. | adopt | Adjacent heading roles differ by at least 4 px; label 13 and body 14 differ by weight as well. | typography |
| typography-type-scale-tokens-36 | Change a style's size to another step of the scale when defaults don't fit. | adopt | | typography |
| typography-type-scale-tokens-37 | Express web font sizes in rem (px / 16). | adopt | `--type-*` tokens stated in rem in CSS, with px shown in the guide. | typography, accessibility |
| typography-type-scale-tokens-38 | Express letter spacing relative to font size (tracking px / font size). | adapt | Letter-spacing tokens in em, so they follow the size. | text-styles |
