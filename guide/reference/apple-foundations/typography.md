---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Typography
source: https://developer.apple.com/design/human-interface-guidelines/typography
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/typography.json
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [typography, text-styles, accessibility, icons, layout, tooltip, menu, top-bar, chart, images, tabs, nav-bar, data-table, reading-page, colour, surface]
---

# Typography

> Your typographic choices can help you display legible text, convey an information hierarchy, communicate important content, and express your brand or style.

## Page structure

Sections in order: "Ensuring legibility" (three bold rules and a table of default and minimum sizes per platform), "Conveying hierarchy" (three), "Using system fonts" (prose on SF and NY, variable fonts and text styles, then three bold rules), "Using custom fonts" (two), "Supporting Dynamic Type" (five), platform considerations (macOS has a table of dynamic font variants; visionOS has four bold rules), then "Specifications": text-style tables (weight, size, leading, emphasized weight) per platform and size, and tracking tables per font and platform. Figures are captioned screenshots (a game before and after fixing small text, Mail at default and largest text size); one do and don't pair (visionOS 2D versus 3D text) is marked with a checkmark and an X-in-a-circle image. The bulk of the page is tables.

## Rules and best practices

### Ensuring legibility

- **Use font sizes that most people can read easily.** People read at various distances and conditions. Follow the recommended default and minimum sizes per platform, for custom and system fonts. Weight also affects legibility: with a thin custom font, go larger than the recommended sizes.

| Platform | Default size | Minimum size |
|---|---|---|
| iOS, iPadOS | 17 pt | 11 pt |
| macOS | 13 pt | 10 pt |
| tvOS | 29 pt | 23 pt |
| visionOS | 17 pt | 12 pt |
| watchOS | 16 pt | 12 pt |

- **Test legibility in different contexts.** For example, test game text on every platform it runs on. If text is hard to read, use a larger size, increase contrast by changing text or background colours, or use typefaces designed for legibility, like the system fonts.
- Figure (before): an iPhone game with plant names and a status message all too small, plant names without visible backgrounds, caption "Testing a game on a new platform can show where text is hard to read." Figure (after): text at least the recommended minimum, names in shaded lozenge shapes, caption "Increasing text size and adding visible background shapes can help make text easier to read."
- **In general, avoid light font weights.** With system fonts prefer Regular, Medium, Semibold or Bold; avoid Ultralight, Thin and Light, which are hard to see, especially when text is small.

### Conveying hierarchy

- **Adjust font weight, size, and color as needed to emphasize important information and help people visualize hierarchy.** Keep the relative hierarchy and visual distinction of text elements when people adjust text sizes.
- **Minimize the number of typefaces you use, even in a highly customized interface.** Too many typefaces obscure hierarchy, hinder readability and make an interface feel inconsistent or poorly designed.
- **Prioritize important content when responding to text-size changes.** Not all content matters equally. People enlarging text want the content they care about easier to read, not every word bigger. Example: enlarging text in a tabbed window, people don't expect tab titles to grow; in a game, dialog matters more than transient hit-damage values.

### Using system fonts

- Two system typeface families. **San Francisco (SF)**: sans serif, with variants SF Pro, SF Compact, SF Arabic, SF Armenian, SF Georgian, SF Hebrew and SF Mono. SF Pro, SF Compact, SF Arabic, SF Armenian, SF Georgian and SF Hebrew also come in rounded variants, to match soft or rounded UI or as an alternative voice. **New York (NY)**: a serif family designed to work alone and alongside SF. Both are downloadable from developer.apple.com/fonts.
- SF and NY are variable fonts: one file combines styles and interpolates intermediate ones. Note: variable fonts support optical sizing; the system fonts support *dynamic optical sizes*, merging discrete optical sizes (like Text and Display) and weights into one continuous design adapted to each point size, so discrete optical sizes are unnecessary unless a design tool lacks variable-font support.
- Weights range from Ultralight to Black; SF also has widths including Condensed and Expanded. SF Symbols use equivalent weights, so symbols match adjacent text weight at any size or style. Figure: the word "text" in SF Pro, upright and italic, nine weights Ultralight to Black.
- Note: SF Symbols integrate with San Francisco, aligning with text in all weights and sizes; consider symbols to convey a concept or depict an object, especially within text.
- A *text style* specifies font weight, point size and leading for each text size. *Body* supports comfortable reading over multiple lines; *headline* distinguishes a heading from surrounding content. Together the text styles form a typographic hierarchy, and they let text scale proportionately when people change the system text size or turn on Larger Text. Figure: Mail inbox, "Inbox" in large title, sender in title, subject in subtitle, preview in body.
- **Consider using the built-in text styles.** They give a consistent way to convey hierarchy through size and weight, and with the system fonts ensure support for Dynamic Type and larger accessibility sizes.
- **Modify the built-in text styles if necessary.** *Symbolic traits* modify a text style: the bold trait adds weight for another level of hierarchy; leading traits improve readability or save space. For wide columns or long passages, *loose leading* helps people keep their place between lines. Where height is constrained, such as a list row, *tight leading* helps text fit. For three or more lines of text, avoid tight leading even where height is limited.
- Developer note: use Font.Design constants to reach system fonts (default for the system font, serif for New York); don't embed system fonts in the app.
- **If necessary, adjust tracking in interface mockups.** In a running app the system font adjusts tracking at every point size. For accurate mockups with the variable system fonts you needn't pick a discrete optical size, but you might need to adjust tracking (see Tracking values).

### Using custom fonts

- **Make sure custom fonts are legible.** Custom fonts must read easily at various distances and conditions; follow the recommended minimum sizes for styles and weights in Specifications.
- **Implement accessibility features for custom fonts.** System fonts support Dynamic Type and respond to features such as Bold Text; a custom font must implement the same behaviours. In Unity games use Apple's Unity plug-ins, or otherwise let players adjust text size.

### Supporting Dynamic Type

- Dynamic Type is a system feature in iOS, iPadOS, tvOS, visionOS and watchOS that lets people adjust the size of visible text. Figures: Mail message at default text size (header on two lines, four lines of body visible) and at the largest accessibility size (header stacked over three lines, about one and a half lines of body visible).
- **Make sure your app's layout adapts to all font sizes.** Verify the design scales and that text and glyphs are legible at all sizes; on iPhone or iPad turn on Larger Accessibility Text Sizes in Settings > Accessibility > Display & Text Size > Larger Text and confirm the app stays readable.
- **Increase the size of meaningful interface icons as font size increases.** Icons that carry important information must stay easy to see at larger sizes; SF Symbols scale with Dynamic Type automatically.
- **Keep text truncation to a minimum as font size increases.** Aim to show as much useful text at the largest accessibility size as at the largest standard size. Avoid truncating text in scrollable regions unless people can open a separate view to read the rest. Let labels use as many lines as needed to show a useful amount of text.
- **Consider adjusting your layout at large font sizes.** In horizontally constrained contexts, inline items (glyphs, timestamps) and container boundaries crowd text and cause truncation or overlap. Consider a stacked layout with text above secondary items. Multicolumn text is less readable at large sizes: reduce the number of columns as font size grows.
- **Maintain a consistent information hierarchy regardless of the current font size.** For example, keep primary elements toward the top of a view even at very large sizes.

### Specifications

- Emphasized variants of text styles come from symbolic traits (SwiftUI bold(), UIKit traitBold). Emphasized weights can be medium, semibold, bold or heavy; each table lists the emphasized weight per style.

macOS built-in text styles (point size based on 144 ppi for @2x designs):

| Text style | Weight | Size (points) | Line height (points) | Emphasized weight |
|---|---|---|---|---|
| Large Title | Regular | 26 | 32 | Bold |
| Title 1 | Regular | 22 | 26 | Bold |
| Title 2 | Regular | 17 | 22 | Bold |
| Title 3 | Regular | 15 | 20 | Semibold |
| Headline | Bold | 13 | 16 | Heavy |
| Body | Regular | 13 | 16 | Semibold |
| Callout | Regular | 12 | 15 | Semibold |
| Subheadline | Regular | 11 | 14 | Semibold |
| Footnote | Regular | 10 | 13 | Semibold |
| Caption 1 | Regular | 10 | 13 | Medium |
| Caption 2 | Medium | 10 | 13 | Semibold |

iOS, iPadOS Dynamic Type sizes, Large (default) (point size based on 144 ppi for @2x and 216 ppi for @3x designs):

| Style | Weight | Size (points) | Leading (points) | Emphasized weight |
|---|---|---|---|---|
| Large Title | Regular | 34 | 41 | Bold |
| Title 1 | Regular | 28 | 34 | Bold |
| Title 2 | Regular | 22 | 28 | Bold |
| Title 3 | Regular | 20 | 25 | Semibold |
| Headline | Semibold | 17 | 22 | Semibold |
| Body | Regular | 17 | 22 | Semibold |
| Callout | Regular | 16 | 21 | Semibold |
| Subhead | Regular | 15 | 20 | Semibold |
| Footnote | Regular | 13 | 18 | Semibold |
| Caption 1 | Regular | 12 | 16 | Semibold |
| Caption 2 | Regular | 11 | 13 | Semibold |

Other text-style tables (each lists the same styles with weight, size, leading and emphasized weight; weights as in Large except where noted):

- iOS, iPadOS xSmall: sizes 11 (Caption) to 31 (Large Title), Body 14/19.
- iOS, iPadOS Small: 11 to 32, Body 15/20.
- iOS, iPadOS Medium: 11 to 33, Body 16/21.
- iOS, iPadOS xLarge: 13 to 36, Body 19/24.
- iOS, iPadOS xxLarge: 15 to 38, Body 21/26.
- iOS, iPadOS xxxLarge: 17 to 40, Body 23/29.
- iOS, iPadOS AX1: 20 to 44, Body 28/34. AX2: 24 to 48, Body 33/40. AX3: 29 to 52, Body 40/48. AX4: 34 to 56, Body 47/56. AX5: 40 to 60, Body 53/62.
- tvOS built-in text styles (72 ppi @1x, 144 ppi @2x): Title 1 76/96 Medium to Caption 2 23/30 Medium; Body 29/36 Medium; styles Title 1-3, Headline, Subtitle 1, Callout, Body, Caption 1-2; emphasized mostly Bold.
- watchOS Dynamic Type sizes (styles Large Title, Title 1-3, Headline, Body, Caption 1-2, Footnote 1-2; leading mostly size + 2.5): xSmall 10 to 30; Small (default 38mm) 11 to 32; Large (default 40mm/41mm/42mm) 12 to 36; xLarge (default 44mm/45mm/49mm) 13 to 40; xxLarge 14 to 41; xxxLarge 15 to 42.
- watchOS larger accessibility sizes: AX1 15 to 44; AX2 16 to 45; AX3 17 to 46.

#### Tracking values

macOS tracking values (SF Pro; not all apps express tracking as 1/1000 em; point size based on 144 ppi for @2x and 216 ppi for @3x designs):

| Size (points) | Tracking (1/1000 em) | Tracking (points) |
|---|---|---|
| 6 | +41 | +0.24 |
| 7 | +34 | +0.23 |
| 8 | +26 | +0.21 |
| 9 | +19 | +0.17 |
| 10 | +12 | +0.12 |
| 11 | +6 | +0.06 |
| 12 | 0 | 0.0 |
| 13 | -6 | -0.08 |
| 14 | -11 | -0.15 |
| 15 | -16 | -0.23 |
| 16 | -20 | -0.31 |
| 17 | -26 | -0.43 |
| 18 | -25 | -0.44 |
| 19 | -24 | -0.45 |
| 20 | -23 | -0.45 |
| 21 | -18 | -0.36 |
| 22 | -12 | -0.26 |
| 23 | -4 | -0.10 |
| 24 | +3 | +0.07 |
| 25 | +6 | +0.15 |
| 26 | +8 | +0.22 |
| 27 | +11 | +0.29 |
| 28 | +14 | +0.38 |
| 29 | +14 | +0.40 |
| 30 | +14 | +0.40 |
| 31 | +13 | +0.39 |
| 32 | +13 | +0.41 |
| 33 | +12 | +0.40 |
| 34 | +12 | +0.40 |
| 35 | +11 | +0.38 |
| 36 | +10 | +0.37 |
| 37 | +10 | +0.36 |
| 38 | +10 | +0.37 |
| 39 | +10 | +0.38 |
| 40 | +10 | +0.37 |
| 41 | +9 | +0.36 |
| 42 | +9 | +0.37 |
| 43 | +9 | +0.38 |
| 44 | +8 | +0.37 |
| 45 | +8 | +0.35 |
| 46 | +8 | +0.36 |
| 47 | +8 | +0.37 |
| 48 | +8 | +0.35 |
| 49 | +7 | +0.33 |
| 50 | +7 | +0.34 |
| 51 | +7 | +0.35 |
| 52 | +6 | +0.31 |
| 53 | +6 | +0.33 |
| 54 | +6 | +0.32 |
| 56 | +6 | +0.30 |
| 58 | +5 | +0.28 |
| 60 | +4 | +0.26 |
| 62 | +4 | +0.24 |
| 64 | +4 | +0.22 |
| 66 | +3 | +0.19 |
| 68 | +2 | +0.17 |
| 70 | +2 | +0.14 |
| 72 | +2 | +0.14 |
| 76 | +1 | +0.07 |
| 80 | 0 | 0 |
| 84 | 0 | 0 |
| 88 | 0 | 0 |
| 92 | 0 | 0 |
| 96 | 0 | 0 |

<small>Not all apps express tracking values as 1/1000 em. Point size based on image resolution of 144 ppi for @2x and 216 ppi for @3x designs.</small>

Other tracking tables (6 to 96 pt unless noted):

- iOS, iPadOS, visionOS SF Pro: same values as macOS (64 rows, +41 at 6 pt to 0 from 80 pt; 52 and 53 pt rows give +0.33 and +0.31 pt, swapped relative to macOS).
- iOS, iPadOS, visionOS SF Pro Rounded: +87 (+0.51 pt) at 6 pt to 0 at 96 pt.
- iOS, iPadOS, visionOS New York: 6 to 260 pt, +40 (+0.23 pt) at 6 pt to -18 (-4.57 pt) at 260 pt.
- tvOS (SF Pro): +41 (+0.24 pt) at 6 pt to 0 at 96 pt.
- watchOS SF Compact: +50 (+0.29 pt) at 6 pt to -28 (-2.62 pt) at 96 pt. SF Compact Rounded: +28 (+0.16 pt) to -28 (-2.62 pt).

## Platform considerations

### macOS

- SF Pro is the system font in macOS. NY is available for Mac apps built with Mac Catalyst. macOS doesn't support Dynamic Type.
- **When necessary, use dynamic system font variants to match the text in standard controls.** They give text the look of text in system-provided controls, consistent with other apps on the platform.

| Dynamic font variant | API |
|---|---|
| Control content | controlContentFont(ofSize:) |
| Label | labelFont(ofSize:) |
| Menu | menuFont(ofSize:) |
| Menu bar | menuBarFont(ofSize:) |
| Message | messageFont(ofSize:) |
| Palette | paletteFont(ofSize:) |
| Title | titleBarFont(ofSize:) |
| Tool tips | toolTipsFont(ofSize:) |
| Document text (user) | userFont(ofSize:) |
| Monospaced document text (user fixed pitch) | userFixedPitchFont(ofSize:) |
| Bold system font | boldSystemFont(ofSize:) |
| System font | systemFont(ofSize:) |

- The macOS text-style and tracking tables are under Specifications above.

### Other platforms

- iOS, iPadOS: SF Pro is the system font; apps can also use NY.
- tvOS: SF Pro is the system font; apps can also use NY.
#### visionOS

- SF Pro; NY needs type styles specified. Bolder body and title styles; adds Extra Large Title 1 and 2 for wide editorial layouts.
- **In general, prefer 2D text.** The more visual depth text characters have, the more difficult they can be to read. Although a small amount of 3D text can provide a fun visual element that draws people's attention, if you're going to display content that people need to read and understand, prefer using text that has little or no visual depth. (Figure do: 2D text on a window; don't: 3D text.)
- **Make sure text looks good and remains legible when people scale it.** Use a text style that makes the text look good at full scale, then test it for legibility at different scales.
- **Maximize the contrast between text and the background of its container.** By default, the system displays text in white, because this color tends to provide a strong contrast with the default system background material, making text easier to read. If you want to use a different text color, be sure to test it in a variety of contexts.
- **If you need to display text that's not on a background, consider making it bold to improve legibility.** In this situation, you generally want to avoid adding shadows to increase text contrast. The current space might not include a visual surface on which to cast an accurate shadow, and you can't predict the size and density of shadow that would work well with a person's current Environment.
- **Keep text facing people as much as possible.** If you display text that's associated with a point in space, such as a label for a 3D object, you generally want to use *billboarding*: you want the text to face the wearer regardless of how they or the object move. If you don't rotate text to remain facing the wearer, the text can become impossible to read because people may view it from the side or a highly oblique angle. For example, imagine a virtual lamp that appears to be on a physical desk with a label anchored directly above it. For the text to remain readable, the label needs to rotate around the y-axis as people move around the desk; in other words, the baseline of the text needs to remain perpendicular to the person's line of sight.
- watchOS: SF Compact is the system font; apps can also use NY; complications use SF Compact Rounded.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| typography-01 | Use sizes most people read easily: macOS default 13 pt, minimum 10 pt (iOS 17/11); go larger with thin weights. | adapt | Body text style 13 px (0.8125rem) at 1440, the macOS default; minimum 10 px (0.625rem); thin weights never at small sizes. Reading pages may use a larger body (typography-27). | typography, text-styles |
| typography-02 | Test legibility in different contexts; fix with larger size, more contrast or a legibility-tuned face. | adopt | | typography, accessibility |
| typography-03 | Give text over busy content a visible background shape. | adapt | Labels over images or charts sit on a material or solid chip with cut corners. | typography, chart, images |
| typography-04 | Avoid light weights; prefer Regular, Medium, Semibold, Bold; avoid Ultralight, Thin, Light. | adapt | Archivo at 400 to 800: 400, 500, 600 and 700 for text styles, 800 only as the emphasized Headline (Apple's Heavy); nothing below 400. Big Shoulders Display no lighter than 400. | typography |
| typography-05 | Use weight, size and colour for hierarchy, and keep the hierarchy when text size changes. | adapt | Text styles in rem so relative steps survive zoom and text size to 200%. | text-styles, typography |
| typography-06 | Minimise the number of typefaces, even in a customised interface. | adopt | Three faces only: Archivo, Big Shoulders Display, IBM Plex Mono, each with a fixed role. | typography |
| typography-07 | Prioritise important content when text size changes; tab titles need not grow. | adapt | Content text scales fully with browser zoom and text size to 200%; tab and nav labels scale too, and the layout gives them room by wrapping or moving tabs into an overflow menu, so they never push content out. | typography, tabs, nav-bar |
| typography-08 | System families: a sans (SF) with a mono variant, and a serif (NY) that pairs with it. | adapt | Archivo maps to SF Pro, IBM Plex Mono to SF Mono, Big Shoulders Display takes the display role; no serif. | typography |
| typography-09 | Rounded font variants to match soft or rounded UI. | leave | Dawid's rule: cut corners | - |
| typography-10 | Use variable fonts and optical sizing, so glyphs adapt to point size. | adapt | Load Archivo as a variable font (weight and width axes). Archivo has no optical-size axis, so `font-optical-sizing` does nothing for it: size-specific tuning comes from the weight and letter-spacing per text style (typography-26). | typography |
| typography-11 | Weights span Ultralight to Black; widths include Condensed and Expanded; symbols use matching weights. | adapt | Icon stroke weight in `sprite.html` matched to adjacent text weight per text style. | typography, icons |
| typography-12 | Use symbols inline with text to convey a concept; they align with text at all weights and sizes. | adapt | Inline icons sized in em and aligned to the text baseline or cap height. | icons |
| typography-13 | A text style defines weight, size and leading; body for multi-line reading, headline to set a heading apart; together a hierarchy that scales. | adapt | Guide text styles (Large Title to Caption 2) as tokens of family, weight, size, line height. | text-styles |
| typography-14 | Use the built-in text styles for a consistent hierarchy and text scaling. | adapt | Components use only text-style tokens, never raw sizes. | text-styles |
| typography-15 | Modify text styles with traits: bold for another level; loose leading for wide columns and long passages; tight leading where height is constrained; never tight leading for three or more lines. | adapt | Emphasized variant per style; loose and tight line-height modifiers; tight banned on blocks of 3+ lines. | text-styles |
| typography-16 | Don't embed system fonts; reach them through the platform. | adapt | Fonts self-hosted woff2 with `font-display: swap` and a system fallback stack; IBM Plex Mono falls back to `ui-monospace`. | typography |
| typography-17 | Tracking adjusts per point size; apply it in mockups. | adapt | The letter-spacing per text style in typography-26 is SF Pro's macOS tracking; check each value against Archivo at that size and adjust by eye. | text-styles, typography |
| typography-18 | Custom fonts must be legible; follow the minimum sizes per style and weight. | adopt | | typography |
| typography-19 | Custom fonts must support accessibility features such as text scaling and Bold Text. | adapt | rem sizes scale with browser text size to 200%; a bold variant exists for every style; `font-synthesis` off so bold is real. | typography, accessibility |
| typography-20 | Layout adapts to all font sizes; text and glyphs legible at every size; test at the largest. | adapt | Test every page at 200% text size and browser zoom. | accessibility, layout |
| typography-21 | Meaningful icons grow as text size grows. | adapt | Icons sized in em or rem, not px. | icons, accessibility |
| typography-22 | Minimise truncation at large sizes; don't truncate in scrollable regions unless the rest can be opened; let labels wrap. | adopt | Labels wrap by default; ellipsis only with a tooltip or detail view showing the full text. | typography, data-table, tooltip |
| typography-23 | At large sizes stack inline items under text and reduce the number of columns. | adapt | Rows switch to stacked layout and grids drop columns at large text sizes via container queries in em. | layout |
| typography-24 | Keep the information hierarchy consistent at any font size; primary elements stay at the top. | adopt | | layout, typography |
| typography-25 | Emphasized weights per style are medium, semibold, bold or heavy. | adapt | Each text style token has an emphasized weight from the macOS table (e.g. Headline 700 to 800, Caption 1 400 to 500). | text-styles |
| typography-26 | macOS text styles: Large Title 26/32 Regular, Title 1 22/26, Title 2 17/22, Title 3 15/20, Headline 13/16 Bold, Body 13/16, Callout 12/15, Subheadline 11/14, Footnote 10/13, Caption 1 10/13, Caption 2 10/13 Medium. | adapt | The guide's text-style scale starts from this table, 1 pt = 1 px, sizes in rem, in Archivo; Large Title and big figures may use Big Shoulders Display. Per style, size/line height, weight, emphasized weight, letter-spacing from the macOS tracking table (1/1000 em): Large Title 26/32, 400, 700, +0.008em; Title 1 22/26, 400, 700, -0.012em; Title 2 17/22, 400, 700, -0.026em; Title 3 15/20, 400, 600, -0.016em; Headline 13/16, 700, 800, -0.006em; Body 13/16, 400, 600, -0.006em; Callout 12/15, 400, 600, 0; Subheadline 11/14, 400, 600, +0.006em; Footnote 10/13, 400, 600, +0.012em; Caption 1 10/13, 400, 500, +0.012em; Caption 2 10/13, 500, 600, +0.012em. | text-styles |
| typography-27 | iOS default (Large) text styles: Large Title 34/41 down to Caption 2 11/13, Body 17/22. | adapt | Reference for reading pages and sites, where body may sit above the macOS 13 px. | text-styles, reading-page |
| typography-28 | Tracking per size: positive below 12 pt (+41/1000 em at 6 pt), 0 at 12 pt, most negative near 17 to 20 pt (-26/1000 em at 17 pt), positive again from 24 pt, 0 from 80 pt. | adapt | Letter-spacing per text style token, values in typography-26; display sizes in Big Shoulders Display set separately. | text-styles |
| typography-29 | Dynamic Type size tables (xSmall to xxxLarge, AX1 to AX5) scale every style together. | adapt | One rem-based scale grows with the browser text size rather than discrete size tables. | text-styles, accessibility |
| typography-30 | macOS: SF Pro is the system font; no Dynamic Type. | adapt | Archivo is the system text face; text scaling still supported via rem on the web. | typography |
| typography-31 | Use dynamic font variants to match text in standard controls: control content, label, menu, menu bar, message, palette, title bar, tool tips, user document text, user fixed-pitch text, bold system, system. | adapt | Named text-style tokens per control role (control, label, menu, top bar, message, title, tooltip, document, code). | text-styles, menu, tooltip, top-bar |
| typography-32 | Prefer 2D text; keep text facing the viewer (billboarding). (also visionOS: In general, prefer 2D text; Keep text facing people as much as possible) | leave | outside the desktop-only scope: headset 3D text. | - |
| typography-33 | Text stays legible when people scale it. | adopt | | accessibility |
| typography-34 | Maximise the contrast between text and its container background. (also visionOS: Maximize the contrast between text and the background of its container) | adopt | | colour, surface |
| typography-35 | Text not on a background: make it bold rather than adding shadows for contrast. (also visionOS: If you need to display text that's not on a background, consider making it bold to improve legibility) | adapt | Text over images uses weight or a material backing, never text-shadow. | typography, images |
| typography-36 | tvOS and watchOS text styles and tracking (tvOS 23 to 76 pt; watchOS 10 to 46 pt). | leave | outside the desktop-only scope: TV and watch sizes. | - |
