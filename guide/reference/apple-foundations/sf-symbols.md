---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: SF Symbols
source: https://developer.apple.com/design/human-interface-guidelines/sf-symbols
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/sf-symbols.json
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [icons, colour, text-styles, typography, motion, interaction, progress, status-label, button, nav-item, top-bar, accessibility, images, menu, shape]
---

# SF Symbols

> SF Symbols provides thousands of consistent, highly configurable symbols that integrate seamlessly with the San Francisco system font, automatically aligning with text in all weights and sizes.

## Page structure

An intro (where symbols appear, version availability, terms of use), then Rendering modes, Gradients, Variable color, Weights and scales, Design variants, Animations, Custom symbols, and Platform considerations (none). Rendering modes and animations are given as a run of bold-named definitions, each followed by a figure row of eight symbols (rendering modes) or a video of three symbols (animations); the remaining points are bold-lead rules. Other figures: the three layers of `cloud.sun.rain.fill`, solid vs gradient sun, four `speaker.wave.3` states, the 27 weights and scales of one symbol, small/medium/large `plus.circle` beside the word ADD between cap-height and baseline lines, outline and fill rows of heart variants, and localized rows. No do and don't pairs, and no tables.

## Rules and best practices

### (Introduction)

- Use a symbol wherever interface icons appear: toolbars, tab bars, context menus and within text.
- Availability of symbols and features depends on the system version; features introduced in a year aren't available on earlier systems.
- Understand the terms of use, including the prohibition on using symbols, or confusingly similar images, in app icons, logos or any other trademarked use.

### Rendering modes

- Four rendering modes — monochrome, hierarchical, palette and multicolor — give options for colouring symbols, e.g. several opacities of the accent colour for depth and emphasis, or a palette of contrasting colours that coordinates with colour schemes.
- Symbols organise paths into layers. `cloud.sun.rain.fill` has three: primary (cloud), secondary (sun and rays), tertiary (raindrops). Figure: three copies, each with one layer black and the others grey.
- Hierarchical mode gives each layer a different opacity of one colour. Figure: cloud fully opaque, sun about 50%, raindrops about 25%, in system blue.
- **Monochrome** — one colour on all layers; paths render in the colour or as transparent shapes inside a colour-filled path. Figure: eight symbols in one opacity of blue.
- **Hierarchical** — one colour on all layers, opacity varying by each layer's hierarchical level. Figure: eight symbols, e.g. `square.and.arrow.up` with full-opacity arrow and low-opacity square; `trash.slash` with full-opacity slash; device symbols with full outline, mid-opacity screen, low-opacity waves.
- **Palette** — two or more colours, one per layer; with only two colours on a three-level symbol, secondary and tertiary share a colour. Figure: the same eight in blue plus light and medium grey.
- **Multicolor** — intrinsic colours on some symbols to enhance meaning: `leaf` is green as in the physical world; `trash.slash` is red to signal data loss. Some multicolor symbols have layers that can take other colours. Figure: eight symbols in mixed colours (green badge on a blue folder, red trash.slash, red timeline indicator, yellow PC outline).
- In every mode, system-provided colours make symbols adapt to accessibility accommodations and appearance modes like vibrancy and Dark Mode.
- **Confirm that a symbol's rendering mode works well in every context.** Size and contrast with the background affect how well people discern details. The automatic setting gives a symbol's preferred mode, but check places where another mode improves legibility.

### Gradients

- In SF Symbols 7 and later, gradient rendering makes a smooth linear gradient from a single source colour, in all rendering modes, for system and custom colours and custom symbols. Gradients render at any size but look best at larger sizes. Figure: sun with solid yellow fill; sun with a gradient bright on the left, subtly darker toward the right.

### Variable color

- Variable color represents a characteristic that changes over time, like capacity or strength, in any rendering mode, by colouring layers as a value crosses thresholds between 0 and 100 percent.
- `speaker.wave.3` shows three sound ranges plus no sound: no wave layers coloured at zero; otherwise a wave layer is coloured when the value reaches a system-defined threshold based on the number of nonzero states. Figure: four versions with zero, one, two and three waves coloured.
- Some layers can opt out: the speaker path doesn't change with sound level. A symbol can support variable color in any number of layers.
- **Use variable color to communicate change — don't use it to communicate depth.** For depth and hierarchy, use Hierarchical rendering to elevate layers and separate foreground from background.

### Weights and scales

- Symbols come in a wide range of weights and scales. Figure: `square.and.arrow.up` in all 27 weights and scales.
- Nine weights, ultralight to black, each corresponding to a San Francisco font weight, for precise weight matching with adjacent text.
- Three scales: small, medium (default) and large, defined relative to the cap height of San Francisco. Figures: `plus.circle` beside the word ADD at one size, between a cap-height line and the baseline — small: the circle touches both lines; medium: the circle extends slightly above and below; large: the plus's vertical stroke almost touches both lines.
- A scale adjusts a symbol's emphasis relative to adjacent text without breaking the weight match with text of the same point size (imageScale, UIImage.SymbolScale, NSImage.SymbolConfiguration).

### Design variants

- Variants such as fill, slash and enclosed communicate precise states and actions while keeping consistency: slash shows an item or action is unavailable; fill indicates selection.
- Outline is the most common variant: no solid areas, resembling text. Most symbols also have a fill variant with solid areas inside some shapes.
- Slash and enclosed (circle, square, rectangle) variants exist and often combine with outline or fill. Figure: heart, heart.slash, heart.circle, heart.square and heart in a rectangle, outline row above fill row.
- Many variants exist for languages and scripts (Latin, Arabic, Hebrew, Hindi, Thai, Chinese, Japanese, Korean, Cyrillic, Devanagari and several Indic numeral systems); they adapt automatically when the device language changes. Figure: eight rows of twelve localized text symbols.
- Outline works well in toolbars, lists and anywhere a symbol sits alongside text.
- An enclosing shape (square or circle) can improve legibility at small sizes.
- Fill's solid areas give more visual emphasis: good for iOS tab bars, swipe actions and places where an accent colour shows selection.
- Often the containing view chooses outline or fill, so you don't specify it: an iOS tab bar prefers fill, a toolbar takes outline.

### Animations

- Symbol animations communicate ideas, give feedback on actions and signal changes in status or ongoing activity. They work on all symbols in all rendering modes, weights and scales and on custom symbols. Playback can run start to finish or repeat until a condition is met; speed and reverse-before-repeat are configurable.
- **Appear** — the symbol gradually emerges into view (layers animate in: radio waves from the centre outward, a photo stack bottom to top, a waveform left to right).
- **Disappear** — the symbol gradually recedes out of view.
- **Bounce** — briefly scales the symbol with an elastic movement up or down, then returns to its initial state; plays once by default; communicates that an action occurred or needs to take place.
- **Scale** — increases or decreases the symbol's size and persists until a new scale is set or the effect removed; draws attention to a selected item or gives feedback when people choose a symbol.
- **Pulse** — varies opacity over time, only of layers annotated to pulse (optionally all); communicates ongoing activity, played continuously until a condition is met.
- **Variable color** — incrementally varies layer opacity, cumulative (changes persist until the cycle completes) or iterative (one layer at a time); communicates progress or ongoing activity such as playback, connecting or broadcasting; can autoreverse and can hide inactive layers instead of dimming them. Linear layers whose ends don't meet are *open loop*; layers forming a complete shape (a circular progress indicator) are *closed loop* and play seamlessly.
- **Replace** — replaces one symbol with another, across weights and rendering modes, in three configurations: down-up (outgoing scales down, incoming scales up: a change in state); up-up (both scale up: a state change with forward progression); off-up (outgoing hides immediately, incoming scales up: emphasises the next available state or action).
- **Magic Replace** — a smart transition between related shapes: slashes draw on and off, badges appear, disappear or are replaced independently of the base symbol. It is the default replace; between unrelated symbols it falls back to down-up (or a chosen direction).
- **Wiggle** — moves the symbol back and forth along a directional axis (vertical, rotational, horizontal) to highlight a change or a call to action people might overlook, or to reinforce meaning, like an arrow's direction.
- **Breathe** — smoothly increases and decreases presence, changing opacity and size (pulse changes opacity only); conveys status changes or ongoing activity like recording.
- **Rotate** — rotates the whole symbol or only parts (By Layer: a desk fan spins only its blades); confirms a task in progress is working, or imitates a real object.
- **Draw On / Draw Off** — in SF Symbols 7 and later, draws the symbol along a path through guide points, onscreen or offscreen; all layers at once, staggered, or one at a time; conveys progress (a download) or reinforces meaning (a directional arrow).
- **Apply symbol animations judiciously.** There's no limit, but too many animations overwhelm an interface and distract people.
- **Make sure that animations serve a clear purpose in communicating a symbol's intent.** Each type has a discrete movement that communicates a certain action or response; consider how people might read an animation or a combination and whether it confuses.
- **Use symbol animations to communicate information more efficiently.** They give visual feedback that something happened, and present complex information simply in little space.
- **Consider your app's tone when adding animations.** Think about what the animation conveys and whether it fits the brand identity, style and tone (see Branding).

### Custom symbols

- If SF Symbols lacks a symbol, export the template of a similar one and modify it in a vector editor.
- Important: copyrighted symbols depicting Apple products and features can be displayed but not customised; the SF Symbols app badges them with an Info icon and the inspector describes restrictions.
- *Annotating* assigns a specific colour or hierarchical level (primary, secondary, tertiary) to each layer of a custom symbol; each instance can use a different supported mode.
- **Use the template as a guide.** Match system symbols in level of detail, optical weight, alignment, position and perspective. Make the symbol simple, recognizable, inclusive, and directly related to the action or content it represents (see Icons).
- **Assign negative side margins to your custom symbol if necessary.** Negative side margins aid optical horizontal alignment when a badge or other element widens a symbol, e.g. aligning a stack of folder symbols some of which have badges. Margin names include the configuration, such as "left-margin-Regular-M"; follow that pattern.
- **Optimize layers to use animations with custom symbols.** Annotate layers to animate by layer. Z-order sets the order colours apply in a variable color symbol, front-to-back or back-to-front; layer groups let related layers move together.
- **Test animations for custom symbols.** Test with all animation presets, since paths may not look as expected in motion. Draw with whole shapes: for a symbol like `person.2.fill`, draw the full left person rather than a cutout, plus an offset path of the right person annotated as an erase layer to make the gap. This keeps layer information so animations behave.
- **Avoid making custom symbols that include common variants, such as enclosures or badges.** Use the SF Symbols app's component library to create variants consistently with the system symbols.
- **Provide alternative text labels for custom symbols.** Accessibility descriptions let VoiceOver describe the UI for people with visual disabilities.
- **Don't design replicas of Apple products.** Apple products are copyrighted and can't be reproduced in custom symbols; symbols identified as Apple features or products can't be customised.

## Platform considerations

### macOS

- No additional considerations for macOS.

### Other platforms

- iOS, iPadOS, tvOS, visionOS, watchOS: no additional considerations.

## For this system

All rows carry SF Symbols rules over to the system's own angular icon set in `sprite.html`.

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| sf-symbols-01 | Symbols are used wherever interface icons appear: toolbars, tab bars, context menus and inline in text. | adapt | Sprite icons are used in the top bar, nav bar, menus and inline in text at the text's size. | icons |
| sf-symbols-02 | Feature availability depends on version; don't rely on what older targets lack. | adapt | Any icon feature relying on newer CSS (e.g. `@property` gradients) gets a plain fallback. | icons |
| sf-symbols-03 | Don't use the symbols, or confusingly similar images, in app icons, logos or trademarked use. | adapt | Interface icons are not reused as the product logo or app icon. | icons, images |
| sf-symbols-04 | Icons have up to three layers (primary, secondary, tertiary) to support rendering modes. | adapt | Sprite icons with parts mark them with classes (`.l1`, `.l2`, `.l3`) whose fill and opacity come from custom properties. | icons |
| sf-symbols-05 | Monochrome: one colour on all layers. | adapt | Default: all layers `currentColor`. | icons, colour |
| sf-symbols-06 | Hierarchical: one colour with opacity by layer level (about 100%, 50%, 25% in Apple's example) for depth. | adapt | `--icon-l2-opacity` and `--icon-l3-opacity` tokens on the same colour. | icons, colour |
| sf-symbols-07 | Palette: one colour per layer; with two colours on three layers, secondary and tertiary share. | adapt | `--icon-l1/l2/l3` colour properties, l3 falling back to l2. Uses greys plus accent. | icons, colour |
| sf-symbols-08 | Multicolor: intrinsic colours that add meaning (red for data loss). | adapt | Only for status icons, using status tokens, always beside a word (Dawid's rule: status always icon plus word plus colour). | icons, status-label |
| sf-symbols-09 | Use system colours so icons adapt to accessibility settings. | adapt | Icon colours come from tokens, so `prefers-contrast` overrides reach them. | icons, accessibility |
| sf-symbols-10 | Confirm the rendering mode works in every context: check legibility at each size and against each background. | adopt | Check icons at 16, 20 and 24 px on each surface token. | icons |
| sf-symbols-11 | Gradients from a single source colour, best at larger sizes. | adapt | Only on large decorative icons, if ever; not on interface-size icons. | icons |
| sf-symbols-12 | Variable color shows a value changing over time (capacity, strength) by colouring layers as thresholds between 0 and 100% are crossed; static layers opt out. | adapt | Level icons (signal, volume, capacity) get a `data-level` attribute that colours their stepped layers. | icons, progress |
| sf-symbols-13 | Use variable color for change, not depth; use hierarchical layering for depth. | adopt | | icons |
| sf-symbols-14 | Nine weights, ultralight to black, each matching a font weight, so icon weight matches adjacent text. | adapt | The sprite's stroke width tracks Archivo weights: at least a regular and a semibold stroke, chosen per context to match the label beside it. | icons, typography, text-styles |
| sf-symbols-15 | Three scales, small, medium (default) and large, defined relative to the font's cap height (small fits cap height to baseline; medium extends slightly above and below; large larger still). | adapt | Icon size tokens relative to Archivo's cap height via `em`: small about cap height, medium slightly larger (default), large larger; at body sizes they resolve to 16, 20 and 24 px, the sizes sf-symbols-10 checks. | icons, text-styles |
| sf-symbols-16 | Change scale to adjust emphasis against adjacent text without breaking the weight match. | adapt | Change icon size token, not stroke weight, to emphasise. | icons, button |
| sf-symbols-17 | Slash variant shows an item or action is unavailable. | adapt | The sprite has slashed versions of icons whose off state matters (notifications off, hidden). | icons, interaction |
| sf-symbols-18 | Fill variant indicates selection and gives more emphasis. | adapt | Selected nav items and toggles use the filled sprite variant. | icons, nav-item, interaction |
| sf-symbols-19 | Outline is the default variant, resembling text; use it in toolbars, lists and beside text. | adapt | Outline is the sprite's default; top bar, menus and tables use it. | icons, top-bar, menu |
| sf-symbols-20 | Enclosed variants (circle, square, rectangle) improve legibility at small sizes. | adapt | Enclosures are square or cut-corner shapes, never circles (Dawid's rule: no pills or fully rounded shapes). | icons, shape |
| sf-symbols-21 | Variants combine (slash or enclosure with outline or fill). | adapt | Build variants from shared parts so combinations stay consistent. | icons |
| sf-symbols-22 | Provide language- and script-specific variants that switch with the language. | adapt | Text-character icons get localized `<symbol>`s chosen by `:lang()`; direction icons flip under `:dir(rtl)`. | icons |
| sf-symbols-23 | The containing component picks outline or fill, so callers don't choose. | adapt | Components (`c-nav-item`, buttons) choose the variant from their state. | icons, nav-item |
| sf-symbols-24 | Icon animations communicate, give feedback and signal status or activity; playback can be once or repeat until a condition. | adapt | CSS keyframes on sprite icons with motion tokens; all disabled or reduced under `prefers-reduced-motion`. | motion, icons, accessibility |
| sf-symbols-25 | Appear / Disappear: the icon gradually emerges or recedes. | adapt | Opacity fade with motion tokens. | motion |
| sf-symbols-26 | Bounce: brief elastic scale that returns, once, to show an action occurred or is needed. | adapt | Short scale keyframe on confirmation. | motion, button |
| sf-symbols-27 | Scale: persistent size change to draw attention to a selected item. | adapt | A selected icon scales up one step with a motion token and stays scaled while selected, together with the filled variant (sf-symbols-18); never the only sign of selection. | motion, interaction |
| sf-symbols-28 | Pulse: opacity varies over time on annotated layers to show ongoing activity. | adapt | Opacity loop on one marked sub-group of the SVG for ongoing work; stops under `prefers-reduced-motion`. | motion, progress |
| sf-symbols-29 | Variable color animation (cumulative or iterative, autoreverse, open or closed loop) for progress or ongoing activity. | adapt | Stepped layer animation for connecting or syncing icons. | motion, progress |
| sf-symbols-30 | Replace: down-up for a state change, up-up for forward progression, off-up to emphasise the next state or action. | adapt | Icon swap transitions in toggle buttons follow these three. | motion, button |
| sf-symbols-31 | Magic Replace: animate only the changing part (slash, badge) between related icons; fall back to down-up otherwise. | adapt | Slash drawn on with `stroke-dashoffset`; unrelated swaps use down-up. | motion, icons |
| sf-symbols-32 | Wiggle: move along an axis to highlight a change or a call to action people might miss. | adapt | Short translate keyframe, played once, for a change people might miss; none under `prefers-reduced-motion`. | motion |
| sf-symbols-33 | Breathe: opacity and size change together to show ongoing activity like recording. | adapt | Combined opacity and scale loop for a live state such as recording, always beside its status word; held still under `prefers-reduced-motion`. | motion, status-label |
| sf-symbols-34 | Rotate: whole icon or a part rotates to show a task in progress. | adapt | Rotation for in-progress icons on a sub-group of the SVG. | motion, progress |
| sf-symbols-35 | Draw On / Draw Off: draw along a path to show progress or reinforce direction. | adapt | `stroke-dashoffset` on the sprite's stroked paths. | motion, icons |
| sf-symbols-36 | Apply animations judiciously; too many overwhelm and distract. | adopt | | motion |
| sf-symbols-37 | Each animation must have a clear purpose and an unambiguous reading. | adopt | | motion |
| sf-symbols-38 | Use animations to communicate efficiently in little space. | adopt | | motion |
| sf-symbols-39 | Match animations to the app's tone and brand. | adopt | | motion |
| sf-symbols-40 | Draw new icons from an existing one as a template. | adapt | New sprite icons start from a similar existing `<symbol>` on the same grid. | icons |
| sf-symbols-41 | Don't customise symbols depicting Apple products. | adapt | Third-party brand and product marks in the sprite are used as supplied, never redrawn into the angular set. | icons, images |
| sf-symbols-42 | Annotate each layer with a colour or a hierarchy level. | adapt | Same as sf-symbols-04: layer classes per path. | icons |
| sf-symbols-43 | Custom icons match the set in level of detail, optical weight, alignment, position and perspective; simple, recognisable, inclusive and directly related to their meaning. | adopt | | icons |
| sf-symbols-44 | Use negative side margins so badged, wider icons still align horizontally; name margins by configuration. | adapt | Badged icons keep the base icon's viewBox and let the badge overflow (`overflow: visible`), so stacks align. | icons |
| sf-symbols-45 | Prepare layers for animation: z-order sets variable color order; group related layers. | adapt | Order SVG elements in the sprite in animation order; wrap related paths in `<g>`. | icons, motion |
| sf-symbols-46 | Test every animation on custom icons; draw whole shapes and use an erase layer instead of cutouts. | adapt | Draw whole shapes with an SVG `<mask>` for gaps rather than cut paths. | icons, motion |
| sf-symbols-47 | Don't bake enclosures or badges into icons; build them from shared components. | adapt | Enclosure and badge are separate sprite parts combined in use. | icons |
| sf-symbols-48 | Give custom icons alternative text for VoiceOver. | adapt | `aria-label` on icon-only controls; `aria-hidden` when a word is beside the icon. | icons, accessibility |
| sf-symbols-49 | Don't design replicas of Apple products. | adapt | No device-replica icons in the sprite. | icons |
