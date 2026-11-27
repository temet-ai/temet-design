# Building a personal colour palette for UI work (as a closed token set for an AI agent)

## Colour spaces: OKLCH/OKLab, CSS support, gamut pitfalls

### Takeaway
Build scales in OKLCH because its lightness (L) is perceptually uniform across hues, so one L ladder works for every hue. Ship sRGB values, with optional P3 overrides inside `@media (color-gamut: p3)`. Do not use OKLCH L as a contrast check: measure contrast separately.

### Cited Findings
- OKLCH lightness stays consistent across hues. HSL lightness does not, which makes HSL unreliable for generating palettes. — [Evil Martians, OKLCH in CSS](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)
- P3 displays show about 30% more colours than sRGB. Hex, RGB and HSL cannot express P3 colours, but OKLCH can. The recommended pattern is an sRGB value plus a P3 override in `@media (color-gamut: p3)`. — [Evil Martians](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)
- Gamut pitfall: maximum chroma depends on hue and lightness, so an OKLCH value can fall outside the gamut. The CSS spec calls for OKLCH-based gamut mapping, but Chrome and Safari clip, which can shift hue. The suggested remedies are manual mapping and the `stylelint-gamut` plugin. — [Evil Martians](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)
- Relative colour syntax (CSS Color 5) derives variants from a token, for example `oklch(from var(--accent) calc(l + 0.1) c h)`. Inside `calc()`, use decimals such as 0.1, not %. — [Evil Martians](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)
- Per MDN, as cited by Evil Martians in September 2025, `oklch()` and relative colours are supported in all current browsers. Design-tool support, Figma included, is still maturing. — [Evil Martians](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)
- Evil Martians gives a rough rule that backgrounds with L ≥ 87% work with black text. Its changelog adds that OKLCH alone is not enough for contrast checks, and it recommends APCA. — [Evil Martians](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)
- Tailwind v4 defines its whole default palette in OKLCH as `--color-*` CSS variables. — [Tailwind docs](https://tailwindcss.com/docs/colors)

### Inferences
- For an agent, OKLCH tokens are readable and editable, and hover states can be derived with relative colour syntax. Even so, hand the agent fixed literal values rather than formulas. It cannot verify the gamut or contrast of a derived colour, so derived values break the "closed set" rule.
- Keep accent chroma near the sRGB limit for its hue, and check each value with a gamut-aware picker such as oklch.com.

### Gaps
- I did not confirm whether `color-mix()` behaviour or browser gamut mapping changed after September 2025.

## Scale structure: Radix, Tailwind, Leonardo, Material HCT, Primer/Atlassian

### Takeaway
Radix's 12-step scale is the easiest for an agent to apply correctly, because every step has one named job (background, interactive background, border, solid fill, text) and text contrast is guaranteed. Tailwind gives numbers without jobs. Leonardo and Material HCT are generators, not usage schemes.

### Cited Findings
- **Radix 12 steps:** 1 app background; 2 subtle background (cards, sidebars, code blocks); 3 UI element background; 4 hover; 5 active or selected; 6 subtle borders on non-interactive elements; 7 subtle borders on interactive elements; 8 strong borders and focus rings; 9 solid backgrounds, the highest-chroma step (also accent borders); 10 hovered solid; 11 low-contrast text, guaranteed APCA Lc 60 on step 2; 12 high-contrast text, guaranteed Lc 90 on step 2. — [Radix, Understanding the scale](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale)
- The Radix custom palette generator takes an accent colour, a grey and a background, each for light or dark, and outputs matching 12-step accent and grey scales. Its step guide groups them as 1–2 backgrounds, 3–5 interactive, 6–8 borders, 9–10 solid, 11–12 text. — [Radix custom](https://www.radix-ui.com/colors/custom)
- **Tailwind v4:** 11 steps per family, 50 (lightest) to 950 (darkest), in OKLCH. Examples: sky-50 `oklch(97.7% 0.013 236.62)`, sky-500 `oklch(68.5% 0.169 237.323)`, sky-950 `oklch(29.3% 0.066 243.157)`, blue-600 `oklch(54.6% 0.245 262.881)`. Neutrals: gray-500 `oklch(55.1% 0.027 264.364)` (blue-tinted), neutral-500 `oklch(55.6% 0 0)` (zero chroma). Families can be removed with `--color-lime-*: initial;`. — [Tailwind colors](https://tailwindcss.com/docs/colors)
- **Adobe Leonardo:** you give a key colour and target contrast ratios, and `generateContrastColors()` returns colours that meet them against a background. Results usually land slightly above target because of RGB limits. Palettes adapt to brightness and contrast settings. — [adobe/leonardo](https://github.com/adobe/leonardo)
- **Material 3 HCT:** tonal palettes run from tone 0 (black) to 100 (white). Primary is typically tone 40 in light themes and tone 80 in dark. — [Material Color Utilities index](https://docsearch.algolia.com/mcp/docs/repo/material-foundation/material-color-utilities); [FlexColorScheme tones](https://github-redirect.dependabot.com/rydmike/flex_color_scheme/blob/ca7278657dd634e7896306ebaa968b95e8ced427/lib/src/flex_tones.dart). Both are secondary sources.
- Material's 2022 blog gives tone-difference rules: a tone gap of 50 for small elements and 40 for larger ones meets WCAG. — [Material blog, science of color design](https://material.io/blog/science-of-color-design). A third-party system instead says a gap of 40 gives 3:1. — [Dubai Design System](https://designsystem.dubai.ae/foundations/colors). The two conflict.
- **Primer:** three tiers. Base scale tokens are never used directly; functional tokens (`bgColor-default`, `fgColor-default`, `borderColor-*`) are the ones used in code; component tokens (`focus-outlineColor`) are few. Neutral scale 0–13: steps 0–5 are backgrounds, 7–8 borders (8 is the minimum for interactive control borders), 9–10 text (9 meets minimum contrast on steps 0–4, 10 on 5–6). Light and dark scales run in opposite directions, so one set of functional tokens serves both themes. High-contrast themes aim for 7:1. — [Primer color overview](https://primer.style/foundations/color/overview)
- **Atlassian:** token names are foundation.property.modifier, for example `color.icon.success`, `color.text` and `opacity.disabled`. Pick a token by its meaning, never because the colour looks right, which "can break the experience in other themes". — [Atlassian design tokens](https://atlassian.design/foundations/tokens/design-tokens)

### Inferences
- Recommended structure: one 12-step neutral and one 12-step accent, both in Radix's shape and made with the Radix generator or Leonardo. Expose only semantic tokens to the agent, following Primer's rule that base tokens are never used directly.
- Using Leonardo targets (for example 1.25, 1.5, 3, 4.5, 7 and 12:1 against the background) makes the contrast guarantees part of how the scale is built.

### Gaps
- I could not read the official m3.material.io pages (they returned no content), so the tone 40/80 mapping and the container tones (light 90 / dark 30) are unconfirmed.

## Neutrals and character: tinted greys, few colours, avoiding generic SaaS

### Takeaway
Most of a palette's character comes from the neutral ramp: a grey with a small chroma (about 0.003–0.03 in OKLCH) tilted toward the accent's hue, or deliberately warm. Add one accent used sparingly, plus the semantic colours. A grey with zero chroma, paired with an indigo or violet accent, reads as the default SaaS look.

### Cited Findings
- Tailwind's neutral families show the tint range: `neutral` has chroma 0, while gray carries about 0.003–0.028 chroma at hue ~264 (cool). Zinc, slate and stone are other low-chroma tints; stone is the warm one. — [Tailwind colors](https://tailwindcss.com/docs/colors)
- Radix pairs each accent with a matching grey through the custom generator, which takes an accent and a grey as inputs. — [Radix custom](https://www.radix-ui.com/colors/custom)

### Inferences
- Minimal distinctive set: one tinted neutral (12 steps), one accent (12 steps), and four semantic hues (danger, warning, success, info), with only steps 3, 6, 9 and 11 of each semantic hue exposed.
- 60-30-10 proportions (neutral surfaces, secondary neutral or tint, accent) are a common designer heuristic. Put it in the usage rules as "the accent covers under ~10% of any screen: primary action, focus, current selection".
- To avoid the generic look, choose an accent hue away from 260–290 (indigo and violet) and tilt the neutral toward it.

### Gaps
- I found no primary source for the 60-30-10 rule or for "generic indigo SaaS". These are practitioner lore and are not cited.

## Semantic layer: naming, states, focus, allowed pairings

### Takeaway
Name tokens by role: bg, surface, border, text, text-muted, accent, accent-fg, danger and so on, with the emphasis level and state in the name. Publish an explicit list of allowed foreground and background pairs. An agent applies a pairing table more reliably than a general principle.

### Cited Findings
- Primer gives each role (accent, success, attention, danger, open, closed, done, sponsors) four variants: muted bg/border for subtle emphasis, emphasis bg/border, and `fgColor-{role}` for text on muted and default backgrounds. Emphasis backgrounds must be paired with `fgColor-onEmphasis`. — [Primer](https://primer.style/foundations/color/overview)
- Primer measures text and border contrast against `bgColor-muted`, the weaker of its two common backgrounds, so contrast holds on both. — [Primer](https://primer.style/foundations/color/overview)
- Radix maps step 8 to focus rings and strong borders. — [Radix](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale)
- Atlassian's structure is foundation.property.modifier (color.text, color.icon.success, opacity.disabled). — [Atlassian](https://atlassian.design/foundations/tokens/design-tokens)

### Inferences
Suggested closed token set, mapped to Radix steps:
- `bg` = N1; `surface` = N2; `surface-raised` = N3; `hover` = N4; `active` = N5
- `border-subtle` = N6; `border` = N7; `border-strong` = N8; `focus-ring` = A8 (or A9), 2px
- `text` = N12; `text-muted` = N11
- `accent` = A9; `accent-hover` = A10; `accent-fg` = white or near-black, whichever passes 4.5:1 on A9; `accent-text` = A11; `accent-subtle-bg` = A3
- `danger` / `warning` / `success` / `info`, each with `-bg` (step 3), `-border` (step 6), `-solid` (step 9) and `-text` (step 11)

Usage rules to put in front of the agent:
- `text-muted` only on bg or surface, never on accent-subtle-bg.
- `accent-text` is only for links and inline highlights, never for body text.
- `accent` solid is only for the one primary action per view.
- A semantic colour is never decoration.
- Status is never shown by colour alone: pair it with an icon or label.

### Gaps
- I did not fetch Atlassian's official pairing table (the colour foundation page returned no content).

## Accessibility: WCAG 2.2 vs APCA, colour-blind safety, tools

### Takeaway
WCAG 2.2 is the standard that applies. APCA is useful as a design aid, but as of 2026 it is not part of any standard, and the WCAG 3 contrast algorithm is undecided.

### Cited Findings
- WCAG 2.2: 1.4.3 (AA) requires 4.5:1 for text and 3:1 for large text. 1.4.6 (AAA) requires 7:1, or 4.5:1 for large text. 1.4.11 (AA) requires 3:1 for UI components, their states and graphics. 2.4.13 Focus Appearance (AAA) requires an indicator at least as large as a 2 CSS px perimeter, with 3:1 contrast between the focused and unfocused states. Large text is 18pt, or 14pt bold. — [WCAG 2.2](https://www.w3.org/TR/WCAG22/#contrast-minimum)
- In the April 2026 WCAG 3 Editor's Draft, the contrast test is "Exploratory": "The contrast algorithm used in WCAG 3 is yet to be determined." It is unlikely to be final before about 2030. APCA was marked for removal in early 2023 and dropped from the July 2023 draft. APCA's author describes it as "not a final standard" and mentions BridgePCA, which meets WCAG 2 and adds APCA guidance. The advice is to meet WCAG 2. — [Adrian Roselli, April 2026](https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html)
- W3C published a WCAG 3 Working Draft in March 2026 and an explainer note in September 2026. — [W3C news](https://www.w3.org/WAI/news/2026-03-03/wcag3); [Explainer](https://www.w3.org/TR/2026/DNOTE-wcag-3.0-explainer-20260910/)
- Okabe–Ito colour-blind-safe set: #000000, #E69F00, #56B4E9, #009E73, #F0E442, #0072B2, #D55E00, #CC79A7 (plus grey #999999). — [R palette_okabeito](https://search.r-project.org/CRAN/refmans/see/html/palette_okabeito.html). The search summary did not confirm #0072B2 and #E69F00 from this page.

### Inferences
- Validate every allowed pair at 4.5:1, or 3:1 for borders, icons and focus rings, with a WCAG 2 checker. Use Radix's APCA guarantees only as a second check.
- For red/green: separate danger from success by lightness as well as hue, or use vermillion against bluish green (as in Okabe–Ito), and always add an icon.

### Gaps
- I verified no tool lists (WebAIM, the APCA calculator, Polypane) in this pass.

## Data-visualisation colours

### Takeaway
Use a separate, fixed and ordered categorical sequence (Carbon's or Okabe–Ito), monochrome sequential ramps, and diverging pairs. Do not reuse UI semantic colours for data.

### Cited Findings
- IBM Carbon's light-theme categorical order, "applied in sequence strictly": 6929c4, 1192e8, 005d5d, 9f1853, fa4d56, 570408, 198038, 002d9c, ee538b, b28600, 009d9a, 012749, 8a3800, a56eff. Neighbouring colours are chosen for maximum contrast between them. For sequential palettes, the darkest colour means the largest value in light themes and the lightest in dark themes. Diverging: red–cyan for temperature, purple–teal for everything else. Diverging palettes do not change between themes. Gradients are discouraged. — [Carbon data-viz palettes](https://carbondesignsystem.com/data-visualization/color-palettes/)

### Inferences
- Use 4–6 categories at most, then group the rest as "Other" in grey. Shift the first categorical colour toward the personal accent's hue.

### Gaps
- Carbon's dark-theme categorical hexes were not captured.

## Dark mode: not an inversion; elevation

### Takeaway
Make dark mode its own scale with the same step jobs, as Radix and Primer do. Do not invert the light scale. Show elevation by making surfaces lighter as they rise, not with shadows.

### Cited Findings
- Radix ships separate light and dark versions of every 12-step scale, with the same step semantics. — [Radix custom](https://www.radix-ui.com/colors/custom)
- Primer's light and dark scales run in opposite directions, so one set of functional tokens serves both themes. — [Primer](https://primer.style/foundations/color/overview)
- Material uses lighter tones for primary in dark themes (tone 80 against 40 in light). — [FlexColorScheme tones](https://github-redirect.dependabot.com/rydmike/flex_color_scheme/blob/ca7278657dd634e7896306ebaa968b95e8ced427/lib/src/flex_tones.dart) (secondary source)
- In dark themes, Carbon reverses its sequential palettes so the lightest colour means the largest value. — [Carbon](https://carbondesignsystem.com/data-visualization/color-palettes/)

### Inferences
- Dark accents need lower chroma and higher L than light ones to avoid glowing. In dark mode, solid accent buttons often need dark text (accent-fg flips).
- Give the agent `surface`, `surface-raised` and `surface-overlay` as N1, N2 and N3 in dark mode. Never use pure #000 for the background.

### Gaps
- The M3 elevation and Atlassian elevation pages returned no content. I could not cite the M3 "surface container" tones or Atlassian's `elevation.surface.raised` behaviour.

## Tools: what each is good for

### Takeaway
Use the Radix generator or Leonardo to build the scales, oklch.com to check gamut and edit values, and a WCAG 2 checker to validate pairs. Coolors, Realtime Colors and uicolors.app are for exploring.

### Cited Findings
- Radix custom: takes an accent, a grey and a background, and outputs light and dark 12-step scales with a step-use guide. — [Radix](https://www.radix-ui.com/colors/custom)
- Leonardo: generates colours from contrast-ratio targets, as a web app and as the `@adobe/leonardo-contrast-colors` npm package. — [adobe/leonardo](https://github.com/adobe/leonardo)
- stylelint-gamut flags P3 colours that have no media-query guard. — [Evil Martians](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)

### Inferences
- oklch.com (by Evil Martians) is the picker to use for gamut-aware OKLCH editing.

### Gaps
- Not verified this pass: Huetone (APCA and LCH scale editor), Realtime Colors (previewing a palette on a sample site), Coolors and uicolors.app (Tailwind-style 50–950 ramps from one hex). Their descriptions here come from general knowledge and are not cited.
