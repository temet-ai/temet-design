---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# Images and logos: reference note

Guide page: `images` (patterns). The product mark identifies the product; images and diagrams show what words cannot, each on a surface that suits it and with a caption or a text name.

## Sources read

| Source | Page | URL |
|---|---|---|
| Apple | Images | https://developer.apple.com/design/human-interface-guidelines/images |
| Apple | Image views | https://developer.apple.com/design/human-interface-guidelines/image-views |
| Apple | Image wells | https://developer.apple.com/design/human-interface-guidelines/image-wells |
| Apple | Branding | https://developer.apple.com/design/human-interface-guidelines/branding |
| Apple | App icons | https://developer.apple.com/design/human-interface-guidelines/app-icons |
| Material 3 | Carousel: overview | https://m3.material.io/components/carousel/overview |
| Material 3 | Carousel: guidelines | https://m3.material.io/components/carousel/guidelines |
| Material 3 | Content design: alt text | https://m3.material.io/foundations/content-design/alt-text |

## Apple

### Images (https://developer.apple.com/design/human-interface-guidelines/images)

What it is: how the system displays artwork and how to deliver it at the right scale factors.

Resolution
- A point is an abstract unit that keeps content consistent; on 2D displays a point maps to a varying number of pixels.
- Scale factor sets a bitmap's resolution: @1x = 1 pixel per point; @2x = 2:1; @3x = 3:1. Figures: a circle 10×10 px at @1x, 20×20 px at @2x, 30×30 px at @3x.
- **Provide high-resolution assets for all bitmap images, for every device you support.** Name files with @1x, @2x, @3x. Table: iPadOS, watchOS @2x; iOS @2x and @3x; visionOS @2x or higher; macOS, tvOS @1x and @2x.
- **Design images at the lowest resolution and scale them up.** Put vector control points on whole values so they align to the raster grid at 1x and therefore at 2x and 3x.

Formats (table)
- Bitmap or raster work: de-interlaced PNG.
- PNG graphics that do not need full 24-bit colour: an 8-bit palette.
- Photos: JPEG, optimised as needed, or HEIC.
- Stereo or spatial photos: stereo HEIC.
- Flat icons, interface icons and other flat artwork that must scale: PDF or SVG.

Best practices
- **Include a colour profile with each image**, so colours appear as intended on different displays.
- **Always test images on a range of real devices**; an image can look pixelated, stretched or compressed.

Platform considerations: no additional ones for iOS, iPadOS or macOS.
- tvOS: layered images (2 to 5 layers) and the parallax focus effect; keep text in the foreground, background layer opaque, layering subtle, a safe zone, preview always. TV only.
- visionOS: layered app icons; prefer vector art; balance raster resolution against file size (above @6x hurts performance); spatial photos and scenes, feathered glass behind text, comfort, standalone views, minimal UI. Headset only.
- watchOS: avoid transparency to keep files small (except template images); autoscaling PDFs designed for 40 and 42 mm at 2x, scale table 38 mm 90% to 49 mm 119%. Watch only.

### Image views (https://developer.apple.com/design/human-interface-guidelines/image-views)

What it is: a view that shows a single image (or an animated sequence) on a transparent or opaque background. The image can be stretched, scaled, sized to fit or pinned to a location. Typically not interactive.

Best practices
- **Use an image view when its main purpose is simply to show an image.** For a rare interactive image, use a button that shows the image rather than adding button behaviour to an image view.
- **To show an icon, use a symbol or interface icon instead of an image view.** Symbols are vector and take colour; interface icons (glyphs, template images) are bitmaps whose opaque pixels take colour; both can follow the chosen accent colour.

Content
- Holds PNG, JPEG, PDF and other formats.
- **Take care when overlaying text on images.** It lowers both the image's clarity and the text's legibility; make the text contrast with the image and consider a text shadow or a background layer behind it.
- **Use one size for all images in an animated sequence.** Prescaled images need no scaling; when the system must scale, same size and shape performs better.

macOS (in full)
- **If the image must be editable, use an image well** (copy, paste, drag, Delete to clear).
- **To make a clickable image, use an image button instead of an image view**: an image or icon in a view that starts an instant, app-specific action.

Other platforms: no additional for iOS, iPadOS; tvOS points to layered images; visionOS covers 2D, stereoscopic and spatial images in windows; watchOS says animate with SwiftUI where possible.

### Image wells (https://developer.apple.com/design/human-interface-guidelines/image-wells)

What it is: an editable image view. Once selected, people copy, paste or delete its image; they can also drag a new image onto it without selecting it first.

- **Revert to a default image when necessary.** If the well requires an image, show the default again when people clear it.
- **If the well supports copy and paste, make the standard Copy and Paste menu items (and keyboard shortcuts) available.**
- macOS only; not supported on iOS, iPadOS, tvOS, visionOS or watchOS.

### Branding (https://developer.apple.com/design/human-interface-guidelines/branding)

What it is: expressing a product's identity so it is recognisable while still feeling at home on the platform and consistent. App icon and store pages are the other brand places.

Best practices
- **Use the brand's own voice and tone in all written text.** (Example given: plain words, occasional exclamation marks and emoji, simple sentences.)
- **Apply the accent colour judiciously.** Too broad a use overwhelms the interface and dilutes it; keep it off most controls and use it for primary actions or status indicators (unread badges, the selected tab's icon); to express the brand through colour, move it into the content layer. Figures: don't, an airport map with the brand colour on every control; do, the brand colour in the content layer.
- **Consider a custom font.** It must be legible at all sizes and support bold text and dynamic type; a custom face for headlines and subheads with the system face for body and captions works well.
- **Express the brand with familiar components.** If you restyle a component, keep its sizing, placement and behaviour familiar.
- **Branding always defers to content.** Space spent on an element that only shows a brand asset is space taken from content; brand in refined, unobtrusive ways.
- **Use standard patterns consistently.** Expected locations, standard symbols for common actions, established navigation and modality.
- **Don't show the logo throughout the product unless it is essential for context.** People seldom need reminding which app they are in; use the space for information and controls.
- **Don't use a launch screen for branding.** It vanishes too quickly; a welcome or onboarding screen can carry brand content.
- **Follow Apple's trademark guidelines** (no Apple trademarks in app name or images).
- Platform considerations: none for any platform.

### App icons (https://developer.apple.com/design/human-interface-guidelines/app-icons)

What it is: a unique, memorable icon that expresses the product's purpose and personality and is recognised at a glance; it appears on the home screen and in search results, notifications, settings and share sheets, and must convey the identity clearly and consistently everywhere. Figure: the same Photos design on a rounded rectangle, an elongated rounded rectangle (tvOS) and a circle (visionOS, watchOS).

Kept here: what bears on a product mark drawn in a desktop app or site.

Layer design
- Icons are a background layer plus one or more foreground layers; the system adds effects (highlights, refraction, translucency) that vary with size and version. Built in Icon Composer (platform tool).
- **Prefer clearly defined edges in foreground shapes**; avoid soft and feathered edges.
- **Vary opacity in foreground layers** to add depth and life.
- **Design a background that stands out and emphasises the foreground.** Solid colours or gradients; an imported background must be full-bleed and opaque.
- **Prefer vector graphics** (SVG or PDF) because they stay crisp at any size; outline artwork and convert text to outlines; PNG for mesh gradients and raster art because it is lossless.

Icon formats
- Bitmap (PNG) or layered Icon Composer file; **prefer the layered format for control**. A bitmap is auto-segmented into two layers; the system gives glass effects to large simple shapes, not to text and thin lines.

Icon shape
- iOS, iPadOS, macOS: square, the system masks to rounded corners matching the system's other curves; tvOS rectangular; visionOS, watchOS circular. Figures: the Settings icon on each platform's grid.
- **Produce unmasked layers of the right shape** (square, or rectangle for tvOS); pre-masked layers spoil highlights and make edges jagged.
- **Keep primary content centred** so masking or corner changes do not truncate it; use the template grids.

Design
- **Embrace simplicity.** Simple icons are easiest to understand and recognise; fine features look busy and are hard to see at small sizes. Find one concept that captures the essence, express it with a minimal number of shapes. Prefer a simple background (solid or gradient); you need not fill the canvas. Figures: the Podcasts and Home icons.
- **Keep the design consistent across every platform** so people find it everywhere and do not mistake it for several apps.
- **Consider filled, overlapping shapes** for depth. Figures: don't, an outlined ring around a filled circle; do, a lighter filled circle resting on a darker filled circle.
- **Include text only when essential to the experience or brand.** Text in icons is not accessible or localisable, is often too small to read and clutters; the name usually appears nearby. A single-letter mnemonic can help; avoid action words ("Watch", "Play") and context terms ("New", "For visionOS").
- **Prefer illustrations to photos and don't replicate UI components or screenshots.** Photos lose detail at small sizes and across appearances. **Avoid extremely thin line weights and sharp corners**, which lose detail and crispness at small sizes and low resolutions.
- **Don't use replicas of Apple hardware.**

Visual effects
- **Let the system handle blurs and other effects**; don't bake in highlights, drop shadows between layers, bevels, blurs or glows; custom effects are static and conflict. If used, test carefully.
- **Group layers to apply effects at the group level.**

Appearances (iOS, iPadOS, macOS: default, dark, clear, tinted)
- **Keep the icon's features the same across appearances**; don't swap elements per variant.
- **Design dark and tinted variants that sit well beside system icons**; dark is more subdued, clear and tinted more so; stay visible, legible, recognisable.
- **Base the dark icon on the light one**, with complementary colours and no excessively bright images; colour backgrounds give most contrast in dark.
- **Alternate icons** (iOS, iPadOS, tvOS, visionOS): each must stay close to the product; each needs its own variants and passes review.

Platform considerations: none extra for iOS, iPadOS, macOS. tvOS: keep a safe zone because focus crops edges (figure: dotted safe-zone line). visionOS: no hole-like concave shapes in the background layer. watchOS: avoid black backgrounds.

Specifications (table)
- iOS, iPadOS, macOS: square layout, rounded rectangle after masking, 1024×1024 px, layered, six appearances.
- tvOS: landscape rectangle, rounded rectangle, 800×480 px, layered parallax.
- visionOS: square, circular, 1024×1024 px, layered 3D.
- watchOS: square, circular, 1088×1088 px, layered.
- The system scales the icon down for smaller places (settings, notifications).
- Colour spaces: sRGB (colour), Gray Gamma 2.2 (greyscale), Display P3 (wide gamut; not visionOS).

Left as outside the desktop-only scope: home-screen appearances (dark, clear, tinted), alternate icons, platform icon grids, masks and safe zones, Icon Composer and layer effects, tvOS, visionOS and watchOS rules.

## Material 3

### Carousel: overview (https://m3.material.io/components/carousel/overview)

Layout of the page: a summary list, then Availability and resources, Updates, Differences from M2 and Research, each with one figure.

- Carousels show a collection of visual items (images, video, optional label text) that scroll on and off the screen.
- Six layouts: multi-browse (at least one large, medium and small item at a time), uncontained (items scroll to the container edge), uncontained multi-aspect ratio (items of different widths), hero (at least one large and one small), center-aligned hero (one large centred and two small), full-screen (one edge-to-edge item, scrolls vertically).
- Layouts are start- or centre-aligned. Item visuals have a parallax effect when scrolled. Items change size as they move.
- Differences from M2: shape changes when scrolled; parallax motion; items snap into place; hero moves one item at a time, multi-browse many.
- Research (over 200 participants, 5 designs): carousels are a good way to explore varied content; a previewed or squished item strongly signals more content; people expect about 10 items in a multi-item carousel; all designs similarly usable.
- Web implementation: unavailable.

### Carousel: guidelines (https://m3.material.io/components/carousel/guidelines)

Layout of the page: Usage (with a layout table and one do/don't pair), an accessibility note, one section per layout with a figure, Anatomy with numbered parts, Item text with caution figures, Adaptive design, Behaviour (scrolling) with a don't figure. The text ends after Behaviour > Scrolling; the page may be cut off.

Usage
- A scrollable list of items that emphasise visuals but can carry brief text that adapts to item size.
- Four layouts: multi-browse, uncontained, hero, full-screen; all can be centred (center-aligned hero most common).
- Scrolling: default (free; for uncontained) or snap-scrolling (for multi-browse, hero, full-screen).
- Layout table: multi-browse for browsing many visual items at once such as photos; uncontained for highly customised or text-heavy carousels and traditional behaviour; hero for spotlighting very large visuals; center-aligned hero for centred large visuals; full-screen for vertical video or image feeds.
- Items must be fully visible on screen (except uncontained); when scrolled they change size and snap.
- Do: set the large item size so images and text are easy to read and recognise. Don't: make items so small (a very thin small item) that the image is unrecognisable.

Accessibility on scrolling pages
- On vertically scrolling pages, a carousel needs an accessible way to see all items without horizontal scrolling (not required for full-screen). Recommended: a **Show all** button below the carousel opening a vertically scrolling page of all items; with a header, an arrow icon button instead.

Layouts
- Multi-browse: for browsing many items at once; snap-scrolling keeps items recognisable and consistently sized; more large and medium items on larger screens; avoid for lots of text or complicated imagery. At compact widths (under 600 dp) show at most three items with text; more only if easy to recognise (caution figure).
- Uncontained: a single item size flowing past the edge, like a traditional carousel; both scroll modes fine; can show more text or UI above or below items without masking.
- Uncontained multi-aspect ratio: items from 9:16 (min width) to 16:9 (max width); use only when items really vary in width.
- Hero: spotlights one large item with a peek at the next; more large items on larger screens; snap-scroll one at a time; at compact widths one large and one small.
- Center-aligned hero: adds a preview item on the leading edge so the large item is centred.
- Full-screen: immersive, one edge-to-edge item, text and UI may sit on top; for tall content, scrolls vertically; portrait only at compact and medium (600 to 839 dp); never landscape; snap-scroll only.

Anatomy
1. Container
2. Large carousel item
3. Medium carousel item
4. Small carousel item
- Container: a rectangle holding all items, stretched to any size; number of visible items depends on layout and breakpoint.
- Items: no fixed width; large has an adjustable max width (sets how everything fits; must stay recognisable); medium adapts to available space; small is 40 to 56 dp wide. Hero uses large and small only. A narrower large max width shows more items; at compact widths only for simple imagery.
- Item text (optional): brief; for lots of text use the uncontained layout or a series of cards. Caution: no more than two lines of text in items at compact widths unless the background is simple, like a single colour. Text must stay understandable at each size: large shows title and label, medium hides the title, small abbreviates the label.

Adaptive design
- Bigger container, more items; compact shows up to three comfortably; larger breakpoints add and scale items (figure: 8 items on a landscape tablet); full-screen always one.

Behaviour
- Parallax on scroll. Default scrolling stops anywhere (uncontained only). Snap-scrolling aligns items to the layout grid on release. Full-screen items must snap to the container edges; don't let them stop halfway (don't figure).

### Content design: alt text (https://m3.material.io/foundations/content-design/alt-text)

Layout of the page: three sections (How to write great alt text; Context and nearby text; Types of imagery), almost every rule a do/don't pair with the example alt text in bold under each figure.

How to write great alt text
- Alt text is off-screen text read by screen readers; it also shows when an image fails to load. Do: "Two large and two small tin mugs." Don't: leave the generated file name ("jpg - 0223939-330").
- When to use it: if removing the image loses no information, it is decorative and needs neither alt text nor caption; mark it with a null alt (`alt=""`) to hide it from screen readers (figure: a decorative bitcoin image in an article).
- Focus on meaning and context, not every detail (in a shop, the item for sale, not its surroundings). SEO is secondary to usability. Do: "A Scandinavian-style, copper-handled, cream-colored watering can." Don't: a long scene description of hands, sill and plant.
- Keep it short: at most 140 characters; longer text may be cut off by some screen readers. Do/don't pair with the dog-in-car example.
- Don't start with "image of": screen readers already announce "image". Do: describe the image, not the format.

Context and nearby text
- Use adjacent text (body, captions, headlines) to set context and word choice. Don't repeat the caption in alt text (heard twice). Use the same words as the caption ("antique" not swapped for "vintage").
- Do: alt text relates to context ("Brown oak dining chair" in a shop). Do: change the alt text for the same image where it is used ("Books on a wooden chair next to a vintage bathtub" in a blog).
- Alt text is subjective: the same image gets different alt text in different settings; use the surrounding information and caption to decide what to stress. Do: consistent with the caption. Don't: ignore the caption. Do: focus on meaning. Do: reinforce the caption's idea. Don't: add details irrelevant to the context.
- Captions should serve everyone: useful to sighted and screen-reader users, supporting rather than duplicating the image. Do: "Flying pigeons." beside the caption "Pigeons have a distinct silhouette." Don't: alt text identical to the caption.

Types of imagery
- Sometimes name the type: chart, infographic, map, graph, screenshot, headshot, diagram. Caution: be careful with it ("Map of Denver Rd. Park and surrounding area.").
- Charts and graphs: alt text is especially important. Consider the chart's purpose and what someone needs to use it; link to the source data when available. Explain key takeaways in context rather than every point; formula: "Summary of [data type] + [reason for showing the chart]". Do: meaning plus key data points. Don't: copy the data points.
- Editorial charts: lead with the takeaway and its main metrics, reusing body text and labels (do: "Your step count was 55% higher this week...").
- Analysis charts: with one or two takeaways include them; with many, describe the general structure and point to the data instead of summarising, to avoid bias, or say there is no single takeaway. Do: "Comparison of annual high, avg, and low temperatures. Visit the link provided to explore the data in detail." Don't: summarise an analysis chart vaguely.
- Prefer interactive charts for complex visualisations; tooltips can show point detail.
- Video and motion: informative animation not repeated elsewhere needs alt text; long-form video uses video description instead. Summarise the action as you would title it. Do: "A tooltip labeled 'star' appears when a cursor hovers over a star icon." Don't: narrate every movement.

## Where they agree

- Visuals carry meaning that text alone would not, and must stay recognisable at the size they are shown (Apple: simple icon, no thin lines at small sizes; Material: items never so small the image is unrecognisable).
- Text over images needs care: Apple asks for contrast and a background layer; Material allows text on images only where the background is simple.
- Vector formats for flat artwork that must scale (Apple formats table; implied by Material's scalable items).

## Where they differ

- Collections of images: Material defines a carousel with size-changing items, parallax and snap-scrolling; Apple has no carousel and shows images in plain image views. This system follows Apple: images sit still in the layout, and a set of images is a grid, with no parallax or size change.
- Text alternatives: Material gives detailed alt-text rules; Apple's image pages say nothing on alt text. No conflict: this system adopts Material's alt-text rules, since Apple is silent.
- Brand presence: Apple says show the logo only where it gives context; Material's pages here say nothing on logos.

## Source rules, word for word

Every rule on the source pages this note carries, in the source's own words: each Apple paragraph that opens with a bold rule, and each Material do, don't and caution caption. After each, the rows of the "For this system" table that decide it. `check.py --live` reads the pages again and fails a rule that is missing here or has no row.

### Images (https://developer.apple.com/design/human-interface-guidelines/images)

Resolution:

- **Provide high-resolution assets for all bitmap images in your app, for every device you support.** → 01
- **In general, design images at the lowest resolution and scale them up to create high-resolution assets.** → 02

Best practices:

- **Include a color profile with each image.** → 06
- **Always test images on a range of actual devices.** → 07

Platform considerations > tvOS:

- **Use standard interface elements to display layered images.** → 08
- **Identify logical foreground, middle, and background elements.** → 08
- **Generally, keep text in the foreground.** → 08
- **Keep the background layer opaque.** → 08
- **Keep layering simple and subtle.** → 08
- **Leave a safe zone around the foreground layers of your image.** → 08
- **Always preview layered images.** → 08

Platform considerations > visionOS:

- **Create a layered app icon.** → 09
- **Prefer vector-based art for 2D images.** → 09
- **If you need to use rasterized images, balance quality with performance as you choose a resolution.** → 09
- **Make sure spatial photos render correctly in your app.** → 09
- **Prefer the feathered glass background effect to display text over spatial photos.** → 09
- **Take visual comfort into consideration when you make spatial photos from existing 2D content.** → 09
- **Display spatial photos and spatial scenes in standalone views.** → 09
- **Use spatial scenes in your app for specific moments.** → 09
- **When displaying immersively, prefer minimal UI.** → 09
- **Prefer displaying larger spatial scenes that you center in someone’s field of view.** → 09

Platform considerations > watchOS:

- **In general, avoid transparency to keep image files small.** → 10
- **Use autoscaling PDFs to let you provide a single asset for all screen sizes.** → 10

### Image views (https://developer.apple.com/design/human-interface-guidelines/image-views)

Best practices:

- **Use an image view when the primary purpose of the view is simply to display an image.** → 11
- **If you want to display an icon in your interface, consider using a symbol or interface icon instead of an image view.** → 13

Content:

- **Take care when overlaying text on images.** → 14
- **Aim to use a consistent size for all images in an animated sequence.** → 15

Platform considerations > macOS:

- **If your app needs an editable image view, use an image well.** → 16
- **Use an image button instead of an image view to make a clickable image.** → 12

Platform considerations > watchOS:

- **Use SwiftUI to create animations when possible.** → 10

### Image wells (https://developer.apple.com/design/human-interface-guidelines/image-wells)

Best practices:

- **Revert to a default image when necessary.** → 17
- **If your image well supports copy and paste, make sure the standard copy and paste menu items are available.** → 18

### Branding (https://developer.apple.com/design/human-interface-guidelines/branding)

Best practices:

- **Use your brand’s unique voice and tone in all the written communication you display.** → 20
- **Apply your app’s accent color judiciously.** → 21
- **Consider using a custom font.** → 22
- **Express your brand with familiar components.** → 23
- **Ensure branding always defers to content.** → 24
- **Help people feel comfortable by using standard patterns consistently.** → 25
- **Resist the temptation to display your logo throughout your app or game unless it’s essential for providing context.** → 26
- **Avoid using a launch screen as a branding opportunity.** → 27
- **Follow Apple’s trademark guidelines.** → 28

### App icons (https://developer.apple.com/design/human-interface-guidelines/app-icons)

Layer design:

- **Prefer clearly defined edges in foreground layers.** → 33
- **Vary opacity in foreground layers to increase the sense of depth and liveliness.** → 45
- **Design a background that both stands out and emphasizes foreground content.** → 32
- **Prefer vector graphics when bringing layers into Icon Composer.** → 39

Icon formats:

- **Provide your icon in the Icon Composer format for more flexibility and control.** → 45

Icon shape:

- **Produce appropriately shaped, unmasked layers.** → 45
- **Keep primary content centered to avoid truncation when the system adjusts corners or applies masking.** → 40

Design:

- **Provide a visually consistent icon design across all the platforms your app supports.** → 29
- **Consider basing your icon design around filled, overlapping shapes.** → 34
- **Include text only when it’s essential to your experience or brand.** → 35
- **Prefer illustrations to photos and avoid replicating UI components.** → 37
- **Don’t use replicas of Apple hardware products.** → 77

Visual effects:

- **Let the system handle blurring and other visual effects.** → 38
- **Create layer groupings to apply effects to multiple layers at once.** → 45

Appearances:

- **Keep your icon’s features consistent across appearances.** → 43
- **Design dark and tinted icons that feel at home beside system app icons and widgets.** → 44
- **Use your light app icon as the basis for your dark icon.** → 44
- **Consider offering alternate app icons.** → 45

Platform considerations > tvOS:

- **Include a safe zone to ensure the system doesn’t crop your content.** → 08

Platform considerations > visionOS:

- **Avoid adding a shape that’s intended to look like a hole or concave area to the background layer.** → 09

Platform considerations > watchOS:

- **Avoid using black for your icon’s background.** → 10

### Carousel: guidelines (https://m3.material.io/components/carousel/guidelines)

- Do: Set the large carousel item size to ensure the images and text are easy to read and recognize → 47
- Don't: Avoid setting carousel items so small that the image isn't recognizable → 47
- Caution: At compact breakpoints, only show more than three items if the items are easy to understand and recognize → 47
- Caution: Avoid exceeding two lines of text in carousel items at compact breakpoints unless the background is simple, like a single color → 54
- Don't: Avoid scrolling freely on full-screen carousels → 56

### Alt text: alt text (https://m3.material.io/foundations/content-design/alt-text)

- Do: Write alt text for images to provide context to screen reader users. → 58
- Don't: Avoid leaving the automatically generated file number as alt text. → 59
- Do: Focus on the important part of the image. → 61
- Don't: Avoid detailed descriptions that don’t contribute to the image’s meaning. → 61
- Do: Write brief alt text. → 62
- Don't: Don’t write more than 140 characters of alt text. → 62
- Do: Describe the image, rather than the format. → 68
- Don't: Avoid writing “image of." The screen reader will announce it’s an image. → 63
- Do: Alt text should always relate to the context. → 66
- Do: Change alt text for an image depending on where it’s used. → 66
- Do: Make alt text consistent with the caption. → 65
- Don't: Don’t ignore the caption. Information in alt text should correspond to adjacent text. → 65
- Do: Focus on the meaning of the image. → 61
- Do: Use alt text to reinforce ideas in the caption. → 64
- Don't: Don’t write alt text with details that aren’t relevant to the context of the image. → 61
- Do: Capture the meaning of the image in a few words. → 61,62
- Don't: Don’t repeat the caption as the alt text. → 64
- Caution: Be careful when using alt text that describes the type of image. → 68
- Do: Capture the meaning of the chart, along with key data points → 69
- Don't: Avoid copying data points → 69
- Do: In charts with an editorial focus, highlight the main takeaway and metrics → 71
- Do: In charts used for analysis, mention the general structure, and highlight opportunities for more investigation → 72
- Don't: Don’t summarize a chart used for analysis → 72
- Do: Write alt text that summarizes the motion asset. → 74
- Don't: Don’t write about every aspect of the motion. → 74

## Page sections

Source page format: Apple's image, image view, image well, branding and app icon pages each open with an abstract and a sketch, then best practices with bold lead sentences, topic sections (resolution, formats, content, layer design, icon shape, design, appearances), platform considerations per platform, and for app icons a specifications table; do and don't appear as pairs of figures marked with a cross or a tick. Material's carousel has overview and guidelines tabs: the guidelines hold a usage table of layouts, a numbered anatomy figure (container, large, medium, small items), caution figures on item text, adaptive and behaviour sections with do and don't figures; the alt text page is three sections of do/don't figures, each with its example alt text in bold beneath. The guide page copies Material's order (usage, anatomy with numbered parts, behaviour, best practices, do and don't, specs, accessibility) and Apple's specifications table for the mark's sizes and formats.

| Guide section | Rows |
|---|---|
| Usage | 11-13, 16, 23, 24, 26, 48, 53 |
| Anatomy | 29, 30, 35, 40, 52, 67, 76 |
| Variants | 32, 41, 43, 48 |
| States | 16, 17, 19 |
| Behaviour | 18, 19, 49-51, 55 |
| Best practices | 01-07, 14, 15, 20-22, 25-28, 30, 31, 33, 34, 36-39, 47, 52-54, 57, 61, 64-67, 77 |
| Do and don't | 14, 31, 34, 35, 47, 59, 63, 64 |
| Specs | 01, 03-05, 41, 46, 47, 54, 55, 57, 62 |
| Accessibility | 12, 58-75 |
| Left out | 08, 09, 10, 42, 44, 45, 56 |

### Anatomy

1. **Figure**: the image and its caption kept together as one unit. Source: Material's alt text page, image plus caption; Apple's image view.
2. **Image frame**: a surface with a 1 px border and a cut corner that holds the image edge to edge; the image keeps its proportions. Source: Apple's image view (image on a transparent or opaque background, sized to fit); Material's carousel part 1, container.
3. **Caption**: one or two lines in label size, muted, starting with the figure number; says what to see, never repeats the alt text. Source: Material's alt text page, "Captions should benefit all users".
4. **Text alternative**: the alt text read by screen readers and shown if the image fails to load, up to 140 characters; empty for a decorative image. Source: Material's alt text page. Not drawn yet.
5. **Mark**: the product mark, a single filled shape centred in its square, beside the product name as live text. Source: Apple's app icons (design, text) and branding. Not drawn yet in the anatomy; drawn in the hero.

### Do and don't

1. **Do:** the mark at 16 px beside the name "mike", one filled shape that still reads. **Don't:** a mark with thin outlines and fine detail that turns to mush at 16 px. Source: Apple's app icons, "Embrace simplicity" and the outlined-versus-filled circles figure; rows 30, 31, 34.
2. **Do:** the product name as text beside the mark. **Don't:** the name lettered inside the mark. Source: Apple's app icons, "Include text only when it's essential"; row 35.
3. **Do:** a caption below a screenshot, on the surface. **Don't:** a caption laid over a busy screenshot where it cannot be read. Source: Apple's image views, "Take care when overlaying text on images"; Material's caution on text over non-plain backgrounds; rows 14, 54.
4. **Do:** a grid of thumbnails large enough to recognise. **Don't:** thumbnails squeezed so thin the image is unrecognisable. Source: Material's carousel do/don't on item size; row 47.
5. **Do:** alt text "Fleet of 3 seats: planner, worker 1, reviewer". **Don't:** alt text left as the file name "fleet-0223.png". Source: Material's alt text do/don't (tin mugs); row 59.
6. **Do:** alt text that adds to the caption. **Don't:** alt text that repeats the caption word for word, or starts with "Image of". Source: Material's pigeons pair and "Don't start alt text with 'image of'"; rows 63, 64.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| images-01 | Supply every bitmap at 1x and 2x so it is sharp on high-density screens | adopt | Raster images ship at 1x and 2x (srcset) | images |
| images-02 | Design artwork at 1x and scale up, with vector points on whole pixels | adopt | The mark and diagrams are drawn on a whole-pixel grid at 1x | images |
| images-03 | Use PNG for raster art, an 8-bit palette when full colour is not needed | adopt | Screenshots are PNG | images |
| images-04 | Use JPEG (or another photo format) for photos | adopt | Photos, where used, are JPEG | images |
| images-05 | Use SVG for flat icons, the mark and other flat art that must scale | adopt | The mark, icons and diagrams are inline SVG | images |
| images-06 | Include a colour profile with each image | adopt | Raster images are saved in sRGB with the profile embedded | images |
| images-07 | Test images on real screens of each density | adopt | Check images at 1x and 2x before shipping | images |
| images-08 | Layered images and parallax focus | leave | outside the desktop-only scope; a TV focus effect | images |
| images-09 | Spatial photos, feathered glass behind text, layered 3D icons | leave | outside the desktop-only scope; headset rules | images |
| images-10 | Autoscaling PDFs per watch size and avoiding transparency on the watch | leave | outside the desktop-only scope; watch rules | images |
| images-11 | Use a plain image element when the job is only to show an image | adopt | Figures are a plain image on a surface | images |
| images-12 | Make a clickable image a button, not an image given click behaviour | adopt | An image that acts is wrapped in a button with an accessible name | images |
| images-13 | Use an icon from the set, not an image, to show an icon | adopt | Icons come from the sprite; see icons | icons |
| images-14 | Keep text off images; if text must sit on one, give it contrast and a background layer | adapt | Captions sit below the image, never on it; where a label must overlap, it sits on a surface plate | images |
| images-15 | Give every frame of an animated sequence the same size | adopt | Frames of a sequence are exported at one size | images |
| images-16 | Use an editable image well when people must set an image | adopt | A project logo field is a well that takes drop, paste, Delete and a file picker | images |
| images-17 | Show the default image again when a required image is cleared | adopt | Clearing a project logo shows its initial-letter default | images |
| images-18 | Offer standard Copy and Paste (and their shortcuts) on an image well | adopt | Ctrl+C and Ctrl+V work on a focused well | images |
| images-19 | Let people drop an image on a well without selecting it first | adopt | The well accepts a drop at any time | images |
| images-20 | Write all text in the product's own voice | adopt | Voice and wording belong to writing | writing |
| images-21 | Use the accent sparingly: primary actions, current place and selection, not every control | adopt | The accent's five uses are owned by colour | colour |
| images-22 | Use a custom face for headings and a legible face for body and captions | adapt | Big Shoulders Display for figures, Archivo for text; see typography | typography |
| images-23 | Express the brand through familiar components, keeping their size, place and behaviour | adopt | The mark is the only brand asset; components are the system's own | images |
| images-24 | Branding defers to content; spend no space on an element that only shows the brand | adopt | The mark appears once, beside the product name in the top bar | images |
| images-25 | Use standard patterns and places consistently | adopt | The mark is always at the top bar's leading edge | top-bar |
| images-26 | Don't repeat the logo through the product unless it gives context | adopt | One mark per window; no watermark or repeated logos | images |
| images-27 | Don't use a launch or splash screen for branding | adopt | No splash screen; a first-run screen may carry the mark | images |
| images-28 | Don't put another company's trademarks in the product's name or images | adopt | Marks and screenshots show only the product's own names | images |
| images-29 | Give the mark one recognisable design used the same everywhere | adopt | One mark in every place, on every ground | images |
| images-30 | Keep the mark simple: one idea, a minimal number of shapes | adopt | The mark is a single cut-corner shape | images |
| images-31 | Keep fine detail out so the mark reads at small sizes | adopt | The mark holds at 16 px | images |
| images-32 | Prefer a simple ground behind the mark: a solid colour | adopt | The mark sits on grey, ink or accent grounds only, never on a photo | images |
| images-33 | Give the mark's shapes clean, defined edges, not soft or feathered | adopt | Hard edges, no blur | images |
| images-34 | Prefer filled shapes over thin outlines | adopt | The mark is a filled shape | images |
| images-35 | Keep text out of the mark; the name appears beside it | adopt | The product name is live text beside the mark, not inside it | images |
| images-36 | Avoid extremely thin lines and sharp corners that lose detail when small | adapt | No lines thinner than 1 px at 16 px; the cut corner is the system's shape and stays at --cut-s or larger | shape |
| images-37 | Prefer illustration to photos, and don't copy UI or screenshots into the mark | adopt | The mark is drawn, never a photo or a screenshot | images |
| images-38 | Don't bake highlights, shadows, bevels, blurs or glows into the mark | adopt | The mark is flat; depth comes only from elevation | elevation |
| images-39 | Supply the mark as vector and outline any letters | adopt | The mark is SVG with text converted to paths | images |
| images-40 | Keep primary content centred in the mark's square | adopt | The mark is drawn centred in its square box | images |
| images-41 | Mark sizes: a large master square, scaled down by the system | adapt | One SVG master; shown at 16 px (lists), 20 px (top bar) and 32 px (first run) | images |
| images-42 | Rounded-rectangle or circular icon masks | leave | Dawid's rule: cut corners; the mark's box has cut corners | shape |
| images-43 | Keep the mark's features the same on every ground | adopt | Same shapes on grey, ink and accent; only colours swap | images |
| images-44 | Dark, clear and tinted icon appearances | leave | dark theme only; the system is light, the ink ground covers dark surfaces | images |
| images-45 | Alternate icons people choose, platform icon grids, safe zones and layer tools | leave | outside the desktop-only scope; home-screen and platform icon rules | images |
| images-46 | Use sRGB for the mark and images | adopt | All artwork is sRGB | images |
| images-47 | Keep visual items large enough to recognise; never shrink an image until it is unreadable | adopt | Thumbnails are at least 64 px on the short side | images |
| images-48 | Show a set of images as a carousel that scrolls sideways with changing sizes | adapt | A set of images is a grid of same-size thumbnails that wraps and scrolls with the page; Material uses a size-changing carousel, Apple has none | images |
| images-49 | Parallax and size change while images scroll | adapt | Images do not move inside their frames; see motion for what does not animate | motion |
| images-50 | Give a horizontally scrolling set a way to see all items without horizontal scroll (Show all) | adopt | A long set shows its first row and a "Show all 24 screenshots" link to the full grid | images |
| images-51 | Show a preview of the next item to signal more content | adapt | The row ends with a count link, not a clipped item | images |
| images-52 | Keep text with an image brief, and shorten it to stay understandable at small sizes | adopt | Captions are one or two lines; thumbnails show only a short name | images |
| images-53 | Use cards or a layout with room for text when items need a lot of text | adopt | Image with long text goes in a card; see card | card |
| images-54 | No more than two lines of text on an image unless its background is plain | adopt | Two-line cap on captions under thumbnails | images |
| images-55 | Uncontained multi-aspect items between 9:16 and 16:9 | adapt | Grid frames are fixed at 16:10; images are fitted inside, never cropped to fit | images |
| images-56 | Full-screen vertical image feeds and snap-scrolling | leave | outside the desktop-only scope; a phone portrait layout | images |
| images-57 | Small items 40 to 56 wide | adapt | Smallest image in a list is 32 px; see layout for row heights | layout |
| images-58 | Give every informative image a text alternative read by screen readers and shown if it fails to load | adopt | Every figure has alt text; the access section shows how | accessibility |
| images-59 | Never leave a file name as alt text | adopt | Shown as a don't pair | images |
| images-60 | Mark purely decorative images with empty alt so screen readers skip them | adopt | Test: remove it and nothing is lost; then alt="" | images |
| images-61 | Describe meaning and context, not every detail | adopt | Alt text names what the image is for here | images |
| images-62 | Keep alt text to 140 characters at most | adopt | Spec row: alt text up to 140 characters | images |
| images-63 | Don't start alt text with "image of" | adopt | The reader already says "image" | images |
| images-64 | Use nearby text for context; don't repeat the caption in alt text | adopt | Alt text and caption say different things | images |
| images-65 | Use the same words in alt text as in the caption | adopt | Consistent terms across caption and alt | images |
| images-66 | Write alt text for where the image is used; the same image may need different alt text elsewhere | adopt | Alt text is set per use, not per file | images |
| images-67 | Make captions useful to everyone and supportive, not a repeat of the picture | adopt | Each figure has a caption that says what to see in it | images |
| images-68 | Name the image type (chart, diagram, screenshot, map) only when it helps, with care | adopt | "Diagram of..." only where the type matters | images |
| images-69 | For a chart, state its purpose and key takeaway: summary of data type plus why it is shown | adopt | Chart alt follows that pattern; chart rules live on data visualisation | images |
| images-70 | Link to the data behind a chart when it is available | adopt | A chart figure links its table | images |
| images-71 | For an editorial chart, lead with the takeaway and its main numbers | adopt | Alt text and caption carry the takeaway | images |
| images-72 | For an analysis chart, describe its structure and point to the data instead of summarising | adopt | Analysis charts link to their table | images |
| images-73 | Prefer interactive charts with tooltips for complex visualisations | adopt | Complex charts are live with point tooltips | images |
| images-74 | Give an informative animation alt text that summarises the action like a title | adopt | Animated figures carry a one-line summary | images |
| images-75 | Long-form video uses video description instead of alt text | adopt | Video narration, where video is used | images |
| images-76 | Place each image on a ground that suits it, with a 1 px border where a light image meets a light surface | adopt | Screenshots sit on --surface with a 1 px border; the mark on grey, ink or accent | surface |
| images-77 | Don't use replicas of vendor hardware products in the mark | adopt | The mark is its own drawn shape, never a device or another company's hardware | images |
