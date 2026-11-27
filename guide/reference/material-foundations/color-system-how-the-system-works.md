---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Color system: How the system works"
source: https://m3.material.io/styles/color/system/how-the-system-works
section: Styles
read: in full
applies_to_desktop: partly
guide_pages: [colour, accessibility]
---

# Color system: How the system works

> Create accessible, personal color schemes communicating your product's hierarchy, state, and brand

## Page structure

Second tab of Color system (Overview, How the system works). "On this page", in order: It's like
paint-by-number; Essential terms; How dynamic color generates color schemes; Color roles support three levels
of contrast; Pairing accessible tones; Defining colors with hue, chroma, and tone (HCT). About 25 figures, all
diagrams or simplified UI with one-line captions (an "x-ray" UI with numbers, a pipeline from source to UI,
tonal palette strips, tone-to-role maps, the same mail app at three contrast levels in light and dark, button
contrast swatches, the hue wheel, a chroma scale, a tone gradient, HSL vs HCT dots); two videos. The dynamic
colour section is a numbered six-step H3 sequence with A/B/C sub-headings in step 1. A "Did you know?" call-out.
No do / don't pairs, tables or token widgets.

## Rules, guidance and values

### It's like paint-by-number

Each element on screen has a number; each number is assigned a colour. Hand-picking a colour per number makes
a static scheme (figure: a green icon button picked with a colour picker). Dynamic colour generates an
accessible palette for every number from one source (wallpaper or in-app imagery); if the source changes the
colours follow. Dynamic colour can be customised by setting the source, adding static or harmonised colours,
and changing which numbers go to which elements.

### Essential terms

- **Color role**: the "numbers"; semantic names such as primary, on primary, primary container, with matching
  tokens.
- **Dynamic color**: one colour from wallpaper or content creates an accessible scheme; it changes when the
  source changes.
- **Static color**: colours that do not follow wallpaper or content; hand-picked or generated in Theme Builder;
  constant once assigned.
- **Baseline static color**: Material's default static scheme.

Pipeline figure: source colour → five key colours → tonal palettes → colour roles → UI.

### How dynamic color generates color schemes

1. **Source colour**, from (A) a wallpaper, analysed by quantisation into one colour; (B) in-app content such
   as an album thumbnail, logo or video preview, also by quantisation; or (C) hand-picked by a designer. The
   baseline scheme uses a hand-picked source.
2. **Algorithm**: Material Color Utilities (MCU). Common algorithms: user-generated (maps tones by system
   design choices and user preference); content-based (tones adjusted to match the image's appearance while
   keeping accessible contrast); custom colours (closely match chosen inputs, such as brand or semantic
   colours). The same source gives slightly different schemes under each.
3. **Five key colours**, by changing hue and chroma: primary, secondary, tertiary, neutral, neutral variant.
4. **Tonal palettes**: one per key colour, by changing tone and chroma. Tones numbered 0 to 100 in steps of 10,
   plus 95, 98 and 99 (13 steps); some palettes have more. The smaller the number, the darker.
5. **Tones to roles**: accessible relationships assign tones to the 26 roles in light and dark. Example:
   primary40 → primary, primary100 → on primary. Primary roles come from the primary palette, surface roles
   from the neutral palette. Dark theme colours come from the same roles automatically.
6. **Applied to the UI**: the 26 standard roles are already mapped to UI elements; a new source recolours the
   UI.

### Color roles support three levels of contrast

Standard (default), medium, high, applied to light and dark automatically.

- Standard: uses high and low contrast elements to show hierarchy; the baseline mixes contrast levels to reduce
  cognitive load.
- Medium: a minimum 3:1 contrast for people who need more contrast but are uncomfortable with higher contrast
  (halation).
- High: 7:1 on essential elements to reduce distraction; for example applied to the content of a card but not
  to the card container.

Custom components support contrast levels by using the right roles through tokens; example: a custom volume
slider in primary container and on primary container picks up new values at medium and high contrast.

### Pairing accessible tones

HCT gives each colour a tonal palette from 0 to 100. Physical, biological and screen limits mean some hues
cannot reach some chroma at some tones (bright light blue or bright light red are not quite possible), so
chroma rises and falls along a palette. Tone (lightness) defines accessible relationships, built into the
algorithms: a dark container tone with a light label tone. Tones 50 and 98 for a button and its label give
3:1; tones 30 and 98 give 7:1. Tones set farther apart are what powers user-controlled contrast.

### Defining colors with hue, chroma, and tone (HCT)

HCT changes hue and chroma without changing tone, unlike HSL or RGB.

- Hue: perceived red, orange, yellow, green, blue, violet...; 0 to 360, circular (0 = 360).
- Chroma: how colourful versus neutral; 0 (grey, black, white) upwards, in practice topping out near 120; the
  maximum differs by hue and tone; lightening or darkening a hue changes its chroma.
- Tone: lightness (luminance), 0 pure black to 100 pure white. Tone decides contrast: a larger tone gap means
  higher contrast.
- HCT is not interchangeable with HSL: three colours with HCT tone 78 have HSL lightness 83, 65 and 77. Don't
  mix colour spaces when inspecting or adjusting colours.

## Where Apple's guidance differs

- Material treats a 50/98 tone pair (3:1) as an accessible button-label pair; Apple asks 4.5:1 for text up to
  17 pt, 3:1 only for 18 pt and larger or bold (apple-foundations/accessibility.md#accessibility-07). Follow
  Apple.
- Material's medium level sets a 3:1 minimum; Apple's increased-contrast variants must be significantly more
  differentiated (apple-foundations/color.md#color-02). Follow Apple.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| color-system-how-the-system-works-01 | Every element is assigned a colour role, and every role is assigned a colour (paint-by-number). | adopt | Components name role tokens; the Colour page lists the roles. | colour |
| color-system-how-the-system-works-02 | Colour roles have semantic names with matching tokens. | adopt | Role-named tokens (`--surface`, `--text-muted`, `--accent-subtle`, `--on-accent`, `--rule`). | colour |
| color-system-how-the-system-works-03 | A hand-picked static scheme is a valid scheme; the baseline itself uses a hand-picked source. | adopt | One hand-picked source: magenta `--accent` #B0135F; greys chroma 0. | colour |
| color-system-how-the-system-works-04 | Derive the scheme from a source colour through key colours and tonal palettes. | adapt | Static colour: one accent ramp (`--accent-subtle`, `--accent-line`, `--accent`, `--accent-strong`) and one grey ramp (ground to ink); no secondary or tertiary key colours. | colour |
| color-system-how-the-system-works-05 | Five key colours: primary, secondary, tertiary, neutral, neutral variant. | adapt | Two: accent (primary) and hueless neutral; neutral variant is the same grey ramp; secondary and tertiary roles take greys, so magenta keeps one meaning (apple-foundations/color.md#color-01). | colour |
| color-system-how-the-system-works-06 | Tonal palettes have tones 0 to 100 in tens plus 95, 98, 99; lower is darker. | adapt | Grey ramp steps chosen by role, not 13 tones: #FFFFFF, #F3F3F3, #EBEBEB, #D6D6D6, #A6A6A6, #8A8A8A, #5E5E5E, #141414. | colour |
| color-system-how-the-system-works-07 | Assign tones to roles by accessible relationship (e.g. primary tone 40, on primary tone 100). | adopt | `--accent` #B0135F with `--on-accent` #FFFFFF = 6.8:1. | colour, accessibility |
| color-system-how-the-system-works-08 | Light and dark themes come from the same roles. | leave | dark theme only: one light theme. | - |
| color-system-how-the-system-works-09 | Custom components use roles through tokens so they follow every scheme and contrast level. | adopt | No raw colour outside `:root`; `.extra.css` files use tokens only. | colour |
| color-system-how-the-system-works-10 | Offer standard, medium and high contrast. | adapt | Apple differs (apple-foundations/color.md#color-02): follow Apple: default plus `prefers-contrast: more` values. | colour, accessibility |
| color-system-how-the-system-works-11 | Standard contrast mixes high and low contrast elements to show hierarchy and reduce cognitive load. | adopt | Primary text `--text` 18.4:1, secondary `--text-muted` 6.5:1; borders lower. | colour, text-styles |
| color-system-how-the-system-works-12 | Medium contrast gives at least 3:1 everywhere for people who need more contrast. | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-07): follow Apple: under `prefers-contrast: more` text reaches 7:1 and every boundary and icon at least 3:1 (`--rule-strong` must darken: #A6A6A6 is 2.4:1 on white). | colour, accessibility |
| color-system-how-the-system-works-13 | High contrast gives 7:1 on essential content, not on the containers that hold it. | adopt | Under `prefers-contrast: more`, text and icon tokens reach 7:1; card and panel fills stay. | colour, accessibility |
| color-system-how-the-system-works-14 | Use tone (lightness) to define contrast relationships; a bigger tone gap means more contrast. | adopt | Pair tokens by lightness gap; check the ratio, not the hue. Important for a red-green colour-blind reader, who separates colours by lightness. | colour, accessibility |
| color-system-how-the-system-works-15 | A dark container and a light label at 3:1 (tones 50/98) is an accessible pair. | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-07): follow Apple: 4.5:1 for label text on any fill. | colour, button |
| color-system-how-the-system-works-16 | For more contrast, place tones farther apart (30/98 gives 7:1). | adopt | The contrast-more values darken the foreground token rather than change hue. | colour, accessibility |
| color-system-how-the-system-works-17 | Expect chroma to vary along a palette: some hues cannot be both bright and light. | adopt | Subtle tints (`--accent-subtle`, `--danger-subtle` ...) are low-chroma by necessity; don't push them brighter. | colour |
| color-system-how-the-system-works-18 | Describe and adjust colours in a perceptual space (hue, chroma, tone) where hue changes keep lightness. | adapt | Define and tune tokens in OKLCH (the web's perceptual space) while writing hex in `:root`; check ratios after every change. | colour |
| color-system-how-the-system-works-19 | Don't mix colour spaces: HSL lightness is not perceived lightness. | adopt | Never judge contrast by HSL lightness; use the WCAG ratio. | colour |
