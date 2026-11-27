---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: App icons
source: https://developer.apple.com/design/human-interface-guidelines/app-icons
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/app-icons.json
section: Foundations
read: in full
applies_to_desktop: partly
guide_pages: [images, icons]
---

# App icons

> A unique, memorable icon expresses your app’s or game’s purpose and personality and helps people recognize it at a glance.

## Page structure

The page opens with the role of the icon and a figure of the icon on three platform shapes, then runs through Layer design, Icon formats, Icon shape, Design, Visual effects and Appearances, then Platform considerations (tvOS, visionOS, watchOS), Specifications (one table plus a colour space list), Resources and a change log. Points are made with bold lead rules, one tabbed grid figure per platform shape, and one do and don't figure pair (a checkmark or an X in a circle) for overlapping filled shapes. Specifications is a table by platform.

## Rules and best practices

### Layer design

- Layers give the most control over how an icon is represented; a layered app icon comes together to produce a sense of depth and vitality, and on each platform the system applies visual effects that respond to the environment and people's interactions. A nonlayered image is also allowed (see Icon formats).
- iOS, iPadOS, macOS and watchOS app icons include a background layer and one or more foreground layers that coalesce to create dimensionality. They take on Liquid Glass attributes like specular highlights, refraction and translucency. These effects automatically adapt with the size of the icon, apply consistently across platforms, and can appear differently between system versions.
- tvOS icons use between two and five layers (parallax on focus). A visionOS icon has a background layer and one or two layers on top, producing a three-dimensional object; the system adds shadows between layers and an embossed look from the alpha channel of the upper layers.
- Craft the foreground layers in a design tool; for iOS, iPadOS, macOS and watchOS import them into Icon Composer (in Xcode) to define the background layer, adjust foreground placement, apply effects, annotate default, dark and mono variants, preview across system versions and export. tvOS and visionOS layers go into an image stack in Xcode.
- **Prefer clearly defined edges in foreground layers.** To ensure system-drawn highlights and shadows look best, avoid soft and feathered edges on foreground layer shapes.
- **Vary opacity in foreground layers to increase the sense of depth and liveliness.** For example, the Photos icon separates its centerpiece into multiple layers that contain translucent pieces. Importing fully opaque layers and adjusting transparency in Icon Composer lets you preview how transparency and system effects impact one another.
- **Design a background that both stands out and emphasizes foreground content.** If you choose a gradient for the background layer, ensure it responds well to system lighting effects. Icon Composer supports solid colors and gradients for backgrounds, making custom background images unnecessary in most cases. If you do import a background layer, make sure it's full-bleed and opaque.
- **Prefer vector graphics when bringing layers into Icon Composer.** Vector graphics (such as SVG or PDF) scale gracefully and appear crisp at any size. Outline artwork and convert text to outline. For mesh gradients and raster artwork, prefer PNG because it is lossless.

### Icon formats

- In iOS, iPadOS, macOS and watchOS you can provide icons as nonlayered bitmap images (such as PNG) or layered Icon Composer files. The Icon Composer format controls how Liquid Glass applies to individual elements and how color applies across appearance variants.
- **Provide your icon in the Icon Composer format for more flexibility and control.** If you provide a bitmap, the system attempts to segment it, isolating foreground elements from the background to create a two-layer icon; those two layers make the icon compatible with dark and tinted appearance variants, ensuring a consistent background.
- When the system segments an icon, it applies Liquid Glass effects to foreground layers that feature large, simple shapes. It doesn't automatically apply them to smaller, more complex elements such as text and thin lines. To control precisely which elements get Liquid Glass, supply a layered Icon Composer file.

### Icon shape

- An icon's shape varies with a platform's visual language. In iOS, iPadOS and macOS, icons are square and the system applies masking to produce rounded corners that match the curvature of other rounded interface elements and the bezel of the device. tvOS icons are rectangular, also with concentric edges. visionOS and watchOS icons are square and the system applies circular masking.
- Figures: the icon grid overlaid on the Settings icon for iOS, iPadOS and macOS; for tvOS; and for visionOS and watchOS (tabs).
- **Produce appropriately shaped, unmasked layers.** The system masks all layer edges to produce the final shape. For iOS, iPadOS and macOS provide square layers so the system can apply rounded corners; for visionOS and watchOS provide square layers for the circular shape; for tvOS provide rectangular layers. Pre-defined masking negatively impacts specular highlight effects and makes edges look jagged.
- **Keep primary content centered to avoid truncation when the system adjusts corners or applies masking.** Pay particular attention to centering content in visionOS and watchOS icons. Use the grids in the app icon production templates in Apple Design Resources.

### Design

- Embrace simplicity in your icon design. Simple icons are easiest to understand and recognize. An icon with fine visual features might look busy when rendered with system-provided shadows and highlights, and details may be hard to discern at smaller sizes. Find a concept or element that captures the essence of the app, make it the core idea, and express it in a simple, unique way with a minimal number of shapes.
- Prefer a simple background, such as a solid color or gradient, that puts the emphasis on the primary design; you don't need to fill the entire icon canvas with content.
- Figures: the Podcasts and Home app icons as examples.
- **Provide a visually consistent icon design across all the platforms your app supports.** A consistent design helps people quickly find your app wherever it appears and prevents people from mistaking it for multiple apps.
- **Consider basing your icon design around filled, overlapping shapes.** Overlapping solid shapes in the foreground, particularly when paired with transparency and blurring, can give an icon a sense of depth. Figure (don't): an outlined outer circle enclosing a solid inner circle. Figure (do): a darker solid outer circle with a lighter solid inner circle that appears to rest on it.
- **Include text only when it's essential to your experience or brand.** Text in icons doesn't support accessibility or localization, is often too small to read easily, and can make an icon appear cluttered. In some contexts the app name already appears nearby. A mnemonic like the first letter of the name can help recognition; avoid nonessential words that tell people what to do with it, like "Watch" or "Play", or context-specific terms like "New" or "For visionOS". In a tvOS icon, put text above other layers so parallax doesn't crop it.
- **Prefer illustrations to photos and avoid replicating UI components.** Photos are full of details that don't work well in different appearances, at small sizes or split into layers. Create a graphic representation of the content that emphasizes the features you want noticed. Avoid extremely thin line weights and sharp corners, because they lose detail and crispness at smaller sizes and lower resolutions. Don't replicate standard UI components or use app screenshots in the icon.
- **Don't use replicas of Apple hardware products.** Apple products are copyrighted and can't be reproduced in app icons.

### Visual effects

- **Let the system handle blurring and other visual effects.** The system dynamically applies effects to icon layers, so there is no need to include specular highlights, drop shadows between layers, beveled edges, blurs, glows and other effects. Custom effects interfere with system effects and are static, whereas the system's are dynamic. If you include custom effects, use them intentionally and test with Icon Composer, a simulated device in Device Hub, or a physical device to make sure they don't conflict.
- **Create layer groupings to apply effects to multiple layers at once.** System effects typically occur on individual layers. Group several layers in Icon Composer or your design tool so effects occur at the group level; for a group, Icon Composer offers more Liquid Glass options (specular highlights, refraction, translucency).

### Appearances

- In iOS, iPadOS and macOS, people can choose whether Home Screen app icons are default, dark, clear or tinted, for example to complement their wallpaper. You can design variants for every appearance, and the system automatically generates variants you don't provide. Figure: the six appearances of the Photos icon (default, clear light, tinted light on top; dark, clear dark, tinted dark below).
- **Keep your icon's features consistent across appearances.** Keep the core visual features the same in default, dark, clear and tinted. Avoid custom variants that swap elements in and out, which may make the app harder to find when people switch appearances.
- **Design dark and tinted icons that feel at home beside system app icons and widgets.** You can preserve the color palette of the default icon, but dark icons are more subdued, and clear and tinted icons are even more so. A great icon is visible, legible and recognizable regardless of its appearance variant.
- **Use your light app icon as the basis for your dark icon.** Choose complementary colors that reflect the default design, and avoid excessively bright images. Color backgrounds generally offer the greatest contrast in dark icons (see Dark Mode).
- **Consider offering alternate app icons.** In iOS, iPadOS, tvOS and compatible apps in visionOS, people can choose an alternate icon in the app's settings (for example, a sports app with team icons). Keep each icon closely related to your content and experience, and avoid one someone might mistake for another app.
- Note: alternate icons in iOS and iPadOS require their own dark, clear and tinted variants, and all alternate and variant icons are subject to app review and the App Review Guidelines.

## Platform considerations

### macOS

- No additional considerations for iOS, iPadOS or macOS.
- Specifications that apply to macOS (see table): layout shape square, icon shape after system masking rounded rectangle (square), layout size 1024x1024 px, style layered, appearances default, dark, clear light, clear dark, tinted light, tinted dark.
- The system automatically scales your icon to produce smaller variants that appear in certain locations, such as Settings and notifications.
- App icons support the color spaces sRGB (color), Gray Gamma 2.2 (grayscale) and Display P3 (wide-gamut color in iOS, iPadOS, macOS, tvOS and watchOS only).

| Platform | Layout shape | Icon shape after system masking | Layout size | Style | Appearances |
|---|---|---|---|---|---|
| iOS, iPadOS, macOS | Square | Rounded rectangle (square) | 1024x1024 px | Layered | Default, dark, clear light, clear dark, tinted light, tinted dark |
| tvOS | Rectangle (landscape) | Rounded rectangle (rectangular) | 800x480 px | Layered (Parallax) | N/A |
| visionOS | Square | Circular | 1024x1024 px | Layered (3D) | N/A |
| watchOS | Square | Circular | 1088x1088 px | Layered | N/A |

### Other platforms

- tvOS: **Include a safe zone to ensure the system doesn't crop your content.** When someone focuses the icon, the system may crop content around the edges as it scales and moves; keep a safe zone around the content. The safe zone varies with image size, layer depth and motion, and the system crops foreground layers more than background layers. Figure: the Settings icon with a white dotted safe-zone line inside the border.
- visionOS: **Avoid adding a shape that's intended to look like a hole or concave area to the background layer.** The system-added shadow and specular highlights can make it stand out instead of recede.
- watchOS: **Avoid using black for your icon's background.** Lighten a black background so the icon doesn't blend into the display background.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| app-icons-01 | Prefer clearly defined edges in foreground layers; avoid soft and feathered edges on foreground shapes. | adapt | Product icon and favicon artwork use crisp-edged shapes; no feathered edges in foreground shapes, so OS-drawn highlights and shadows stay clean. | images |
| app-icons-02 | Vary opacity in foreground layers to increase depth and liveliness; design with opaque layers and adjust transparency while previewing. | adapt | Layered vector master with some translucent foreground pieces; preview with the OS effects before finalising. | images |
| app-icons-03 | Design a background that stands out and emphasizes foreground content; solid colour or gradient; an imported background is full-bleed and opaque. | adopt | Icon master has a full-bleed, opaque background (solid or gradient from the system palette). | images |
| app-icons-04 | Prefer vector graphics (SVG or PDF) for layers, outline artwork and convert text to outline; use lossless PNG for mesh gradients and raster artwork. | adopt | SVG master with outlined text; PNG only for raster parts; favicon ships as SVG plus PNG fallback. | images |
| app-icons-05 | Provide the icon as a layered Icon Composer file (more flexibility and control) rather than a bitmap the system must segment. | adapt | Keep a layered vector master (background plus foreground layers) and export the OS formats from it; do not rely on automatic segmentation. | images |
| app-icons-06 | Auto-segmentation applies Liquid Glass to large simple shapes only, not to text and thin lines; supply layers to control which elements get it. | adapt | In the layered macOS icon master, keep text and thin lines on their own layers and put only the large, simple shapes on the layers that take the OS glass treatment. | images |
| app-icons-07 | Produce appropriately shaped, unmasked layers: square layers for iOS, iPadOS, macOS (rounded corners applied by the system); pre-masked layers hurt highlights and give jagged edges. | adapt | Deliver square, unmasked artwork at 1024x1024 px and let the OS or browser mask it; do not bake our cut corner into the master. The system's own corner curvature matches the OS, not our cut-corner token. | images |
| app-icons-08 | Keep primary content centered so masking and corner changes do not truncate it; use the grids in the production templates. | adopt | Keep the mark inside a centred safe area of the 1024 px square; check at the masked shapes of each target (OS squircle, circular favicon tabs). | images |
| app-icons-09 | Embrace simplicity: one core idea, a minimal number of shapes, a simple solid or gradient background; do not fill the whole canvas. | adopt | Product icon and favicon are one idea in few shapes; verified at 16, 32 and 1024 px. | images, icons |
| app-icons-10 | Provide a visually consistent icon design across all the platforms the app supports. | adopt | Same mark for desktop app icon, favicon, touch icon and logo. | images |
| app-icons-11 | Consider basing the design around filled, overlapping shapes (not an outline enclosing a shape); overlap plus transparency and blur gives depth. | adopt | Prefer filled, overlapping solids in the mark over outlined shapes. | images, icons |
| app-icons-12 | Include text only when essential to the experience or brand; a first-letter mnemonic may help; no nonessential words ("Watch", "Play", "New", "For visionOS"). | adopt | No words in the icon beyond a mnemonic letter. | images |
| app-icons-13 | Prefer illustrations to photos; avoid extremely thin line weights and sharp corners in small sizes; do not replicate UI components or use app screenshots in the icon. | adopt | Graphic mark only; no photos, no screenshots, no strokes thinner than what survives at 16 px. | images, icons |
| app-icons-14 | Do not use replicas of Apple hardware products (copyrighted). | adapt | Do not reproduce another company's hardware, product shapes or marks in the icon. | images |
| app-icons-15 | Let the system handle blurring and other effects; do not add specular highlights, drop shadows between layers, bevels, blurs or glows; if you do, test them against system effects. | adapt | Desktop app icon artwork carries no baked highlights, bevels or glows where the OS adds its own; favicon and logo stay flat. Any custom effect is tested on the target OS. | images |
| app-icons-16 | Create layer groupings to apply effects to multiple layers at once (group-level Liquid Glass options). | adapt | Group the master's layers (background, main shape, detail) so an effect set at export applies to a whole group at once. | images |
| app-icons-17 | People can choose default, dark, clear or tinted icon appearances; the system generates variants you do not provide; design variants for each. | adapt | For the macOS app icon, supply the default and the variants the OS requests (dark, clear, tinted), or accept the generated ones; sites use one favicon. | images |
| app-icons-18 | Keep the icon's core visual features consistent across appearances; do not swap elements in and out per variant. | adopt | Same mark and shapes in every variant of the product icon. | images |
| app-icons-19 | Design dark and tinted icons that feel at home beside system icons and widgets; dark icons are more subdued, clear and tinted more so; stay visible, legible and recognizable. | adapt | The macOS icon's dark and tinted variants are more subdued than the default, keep the same mark, and stay legible and recognisable at 16 and 32 px beside the OS icons in a dark Dock. | images |
| app-icons-20 | Use the light icon as the basis for the dark icon; complementary colours, avoid excessively bright images; colour backgrounds give the most contrast in dark icons. | adapt | Derive the dark variant from the light master: same mark, complementary colours, no very bright areas, and a coloured background rather than black for the most contrast. | images |
| app-icons-21 | Consider alternate app icons chosen in the app's settings (for example per team); each stays closely related to content and not mistakable for another app. | leave | outside the desktop-only scope: alternate icons are chosen in iOS, iPadOS, tvOS and visionOS app settings | - |
| app-icons-22 | Alternate icons in iOS and iPadOS need their own dark, clear and tinted variants and are subject to app review. | leave | outside the desktop-only scope: App Store review rule for iOS and iPadOS | - |
| app-icons-23 | tvOS: include a safe zone so the system does not crop content when the icon is focused; foreground layers are cropped more than background layers. | leave | outside the desktop-only scope: tvOS focus parallax | - |
| app-icons-24 | visionOS: avoid a shape in the background layer that looks like a hole or concave area. | leave | outside the desktop-only scope: visionOS system shadows and highlights | - |
| app-icons-25 | watchOS: avoid black for the icon background; lighten it so the icon does not blend into the display background. | leave | outside the desktop-only scope: watchOS display background | - |
| app-icons-26 | macOS icon layout: square layout, system masking to a rounded rectangle, 1024x1024 px, layered, appearances default, dark, clear light, clear dark, tinted light, tinted dark. | adapt | Master is a 1024x1024 px square, layered; the web favicon and touch icons are exported from it. | images |
| app-icons-27 | The system scales the icon to the smaller variants (such as Settings and notifications). | adapt | Design for 1024 px and check the mark at the smallest exported sizes (16 and 32 px favicon, OS small sizes). | images, icons |
| app-icons-28 | App icons support sRGB (colour), Gray Gamma 2.2 (grayscale) and Display P3 (wide gamut, macOS included). | adopt | Export in sRGB for web; Display P3 for the macOS app icon where wide gamut is wanted. | images |
| app-icons-29 | Other platform sizes: tvOS 800x480 px (landscape, parallax), visionOS 1024x1024 px (circular, 3D), watchOS 1088x1088 px (circular). | leave | outside the desktop-only scope: tvOS, visionOS and watchOS icons | - |
