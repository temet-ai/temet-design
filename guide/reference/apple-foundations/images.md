---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Images
source: https://developer.apple.com/design/human-interface-guidelines/images
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/images.json
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [images, icons, colour, surface, motion]
---

# Images

> To make sure your artwork looks great on all devices you support, learn how the system displays content and how to deliver art at the appropriate scale factors.

## Page structure

Three short sections: Resolution (points, scale factors, a three-figure row of a circle at 1x, 2x and 3x, and a table of scale factors per platform), Formats (a table of image type to format) and Best practices (two rules). Platform considerations hold most of the page: tvOS layered images and parallax, visionOS resolution and spatial photos, and watchOS autoscaling PDFs with a scale table. There are no do and don't marks.

## Rules and best practices

### Resolution

- Devices display images at different resolutions; a 2D device displays according to its screen resolution.
- A *point* is an abstract unit that keeps visual content consistent however it's displayed. In 2D platforms a point maps to a number of pixels that varies with display resolution; in visionOS it is an angular value that scales with distance from the viewer.
- Bitmap images have a *scale factor* that sets resolution: @1x is 1:1, one pixel per point; high-resolution displays are 2:1 (@2x, scale factor 2) or 3:1 (@3x, scale factor 3) and need images with more pixels. Figures: a circle at 1x (10x10 px), 2x (20x20 px), 3x (30x30 px).
- **Provide high-resolution assets for all bitmap images in your app, for every device you support.** Mark each image's scale factor by appending "@1x", "@2x" or "@3x" to its filename in the asset catalog. For more scale factors see Layout.

| Platform | Scale factors |
|---|---|
| iPadOS, watchOS | @2x |
| iOS | @2x and @3x |
| visionOS | @2x or higher |
| macOS, tvOS | @1x and @2x |

- **In general, design images at the lowest resolution and scale them up to create high-resolution assets.** With resizable vector shapes, position control points at whole values so they align cleanly at 1x; they then stay aligned to the raster grid at 2x and 3x, which are multiples of 1x.

### Formats

| Image type | Format |
|---|---|
| Bitmap or raster work | De-interlaced PNG files |
| PNG graphics that don't require full 24-bit color | An 8-bit color palette |
| Photos | JPEG files, optimized as necessary, or HEIC files |
| Stereo or spatial photos | Stereo HEIC |
| Flat icons, interface icons, and other flat artwork that requires high-resolution scaling | PDF or SVG files |

### Best practices

- **Include a color profile with each image.** Color profiles help colours appear as intended on different displays. See Color management.
- **Always test images on a range of actual devices.** An image that looks great at design time may appear pixelated, stretched or compressed on various devices.

## Platform considerations

### macOS

No additional considerations for macOS. (macOS scale factors from the main table: @1x and @2x.)

### Other platforms

#### tvOS

- Layered images (two to five layers) drive the parallax focus effect; the app icon must be layered.
- Runtime layered images (`.lcr`) from a server are made with `layerutil` and not embedded.

##### Layered images

- **Use standard interface elements to display layered images.** If you use standard views and system-provided focus APIs, such as FocusState, layered images automatically get the parallax treatment when people bring them into focus.
- **Identify logical foreground, middle, and background elements.** In foreground layers, display prominent elements like a character in a game, or text on an album cover or movie poster. Middle layers are perfect for secondary content and effects like shadows. Background layers are opaque backdrops that showcase the foreground and middle layers without upstaging them.
- **Generally, keep text in the foreground.** Unless you want to obscure text, bring it to the foreground layer for clarity.
- **Keep the background layer opaque.** Using varying levels of opacity to let content shine through higher layers is fine, but your background layer must be opaque; you'll get an error if it's not. An opaque background layer ensures your artwork looks great with parallax, drop shadows, and system backgrounds.
- **Keep layering simple and subtle.** Parallax is designed to be almost unnoticeable. Excessive 3D effects can appear unrealistic and jarring. Keep depth simple to bring your content to life and add delight.
- **Leave a safe zone around the foreground layers of your image.** When focused, content on some layers may be cropped as the layered image scales and moves. To ensure that essential content is always visible, keep it within a safe zone. For guidance, see App icons.
- **Always preview layered images.** To ensure your layered images look great on Apple TV, preview them throughout your design process using Xcode, the Parallax Previewer app for macOS, or the Parallax Exporter plug-in for Adobe Photoshop. Pay special attention as scaling and clipping occur, and readjust your images as needed to keep important content safe. After your layered images are final, preview them on an actual TV for the most accurate representation of what people will see.
#### visionOS

- Images scale with viewing size and may not align 1:1 with pixels.
- **Create a layered app icon.** App icons in visionOS are composed of two to three layers that provide the appearance of depth by moving at subtly different rates when the icon is in focus. For guidance, see Layer design.
- **Prefer vector-based art for 2D images.** Avoid bitmap content because it might not look good when the system scales it up. If you use Core Animation layers, see Drawing sharp layer-based content in visionOS for developer guidance.
- **If you need to use rasterized images, balance quality with performance as you choose a resolution.** Although a @2x image looks fine at common viewing distances, its fixed resolution means that the system doesn't dynamically scale it and it might not look sharp from close up. To help a rasterized image look sharp when people view it from a wide range of distances, you can use a higher resolution, but each increase in resolution results in a larger file size and may impact your app's runtime performance, especially for resolutions over @6x. If you use images that have resolutions higher than @2x, be sure to also apply high-quality image filtering to help balance quality and performance (developer guidance: filters).

##### Spatial photos and spatial scenes

- **Make sure spatial photos render correctly in your app.** Use the stereo High-Efficiency Image Codec (HEIC) format to display a spatial photo in your app. When you add spatial metadata to a stereo HEIC, visionOS recognizes the photo as spatial and includes visual treatments that help minimize common causes of stereo-viewing discomfort.
- **Prefer the feathered glass background effect to display text over spatial photos.** If you need to place text over a spatial photo in your app or game, use the feathered glass background effect. The effect adds contrast to make the text readable, and it blurs out detail to help reduce visual discomfort when people view text over spatial photos. For developer guidance, see GlassBackgroundEffect.
- **Take visual comfort into consideration when you make spatial photos from existing 2D content.** When adjusting the spatial metadata of a photo for your app or game, consider how you want people to view your content. Metadata like disparity adjustment can alter how people perceive the 3D scene, and can cause visual discomfort from certain viewing positions. For developer guidance, see Creating spatial photos and videos with spatial metadata.
- **Display spatial photos and spatial scenes in standalone views.** Avoid displaying spatial photos inline with other content, as this can cause visual discomfort. Instead, showcase spatial photos or spatial scenes in a separate view, like a sheet or window. If you must display stereoscopic images inline, provide generous spacing between the image and any inline content to help people's eyes adjust to the depth changes.
- **Use spatial scenes in your app for specific moments.** Each spatial scene can take up to several seconds to generate from an existing image. Design experiences with this limitation in mind. For instance, the Photos app offers an explicit action to create a spatial scene while immersed in a single photo. Avoid displaying too many spatial scenes at once. Instead, use scroll views, pagination, or explicit actions to move to new photos and keep the visual information hierarchy simple.
- **When displaying immersively, prefer minimal UI.** For example, the Spatial Gallery app displays a single piece of content with a small caption and a single Back button, relying on swipe gestures to navigate between items.
- **Prefer displaying larger spatial scenes that you center in someone's field of view.** When people view a spatial scene, they may move their head laterally to view the parallax effect. Smaller spatial scenes provide less of a parallax effect and may not be as impactful to viewers.
#### watchOS

- **In general, avoid transparency to keep image files small.** If you always composite an image on the same solid background color, it's more efficient to include the background in the image. However, transparency is necessary in complication images, menu icons, and other interface icons that serve as template images, because the system uses it to determine where to apply color.
- **Use autoscaling PDFs to let you provide a single asset for all screen sizes.** Design your image for the 40mm and 42mm screens at 2x. When you load the PDF, WatchKit automatically scales the image based on the device's screen size, using these values:

| Screen size | Image scale |
|---|---|
| 38mm | 90% |
| 40mm | 100% |
| 41mm | 106% |
| 42mm | 100% |
| 44mm | 110% |
| 45mm | 119% |
| 49mm | 119% |

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| images-01 | Treat sizes in points (here CSS px) independent of device pixels; @1x is 1:1, @2x and @3x are 2:1 and 3:1. | adapt | 1 pt = 1 CSS px at 1x; device pixel ratio supplies the scale. | images |
| images-02 | Provide high-resolution assets for every bitmap at every supported scale; for macOS @1x and @2x. | adapt | Bitmaps served at 1x and 2x with `srcset` (`1x, 2x` or width descriptors); no @-suffixed asset catalog. | images |
| images-03 | Design at the lowest resolution and scale up; put vector control points on whole values so they stay on the pixel grid at 2x and 3x. | adopt | Icons in `sprite.html` drawn on a whole-pixel grid. | icons, images |
| images-04 | Bitmap or raster work as de-interlaced PNG. | adopt | | images |
| images-05 | PNG graphics that don't need full 24-bit colour use an 8-bit palette. | adopt | | images |
| images-06 | Photos as JPEG, optimized as necessary, or HEIC. | adapt | HEIC has poor browser support: JPEG, or AVIF/WebP with a JPEG fallback. | images |
| images-07 | Stereo or spatial photos as stereo HEIC. (also visionOS: Make sure spatial photos render correctly in your app) | leave | outside the desktop-only scope: headset content. | - |
| images-08 | Flat icons, interface icons and flat artwork that must scale as PDF or SVG. | adapt | SVG only (the sprite); PDF has no role in the browser. | icons, images |
| images-09 | Include a colour profile with each image. | adopt | sRGB profile embedded in every bitmap. | images, colour |
| images-10 | Test images on a range of actual devices for pixelation, stretching and compression. | adapt | Check at 1x and 2x device pixel ratio and at the guide's widths. | images |
| images-11 | tvOS layered images and parallax (layers, opaque background, text in foreground, safe zone, preview). (also tvOS: Use standard interface elements to display layered images; Identify logical foreground, middle, and background elements; Generally, keep text in the foreground; Keep the background layer opaque; Keep layering simple and subtle; Leave a safe zone around the foreground layers of your image; Always preview layered images) | adapt | A layered image that shifts on hover or scroll has two to five layers, an opaque back layer, text in the front layer, subtle depth, and essential content inside a safe zone that survives the shift; it is previewed in motion and stays still under `prefers-reduced-motion`. | images, motion |
| images-12 | visionOS: prefer vector art for 2D images to scale cleanly. (also visionOS: Prefer vector-based art for 2D images) | adopt | Holds on desktop for zoom: vector for illustrations and logos. | images |
| images-13 | visionOS: raster above @2x needs high-quality filtering and costs performance, especially over @6x; spatial photos and scenes guidance. (also visionOS: If you need to use rasterized images, balance quality with performance as you choose a resolution; Take visual comfort into consideration when you make spatial photos from existing 2D content; Display spatial photos and spatial scenes in standalone views; Use spatial scenes in your app for specific moments; When displaying immersively, prefer minimal UI; Prefer displaying larger spatial scenes that you center in someone's field of view) | leave | outside the desktop-only scope: headset. | - |
| images-14 | watchOS: avoid transparency to keep files small by including the solid background, except for template icons. (also watchOS: In general, avoid transparency to keep image files small) | adapt | Opaque bitmaps when always on one background; icons keep transparency (they take `currentColor`). | images |
| images-15 | watchOS autoscaling PDFs and the per-size scale table. (also watchOS: Use autoscaling PDFs to let you provide a single asset for all screen sizes) | leave | outside the desktop-only scope: watch. | - |
| images-16 | visionOS: **Create a layered app icon.** Two to three layers that move at subtly different rates when the icon is in focus give the appearance of depth. | leave | outside the desktop-only scope: headset app-icon depth layers. | - |
| images-17 | visionOS: **Prefer the feathered glass background effect to display text over spatial photos.** It adds contrast to make the text readable and blurs out detail behind it. | adapt | Text placed over a photo sits on a blurred, semi-opaque surface (`backdrop-filter` with a soft mask at its edges) rather than directly on the image; see also typography-03. | images, surface |
