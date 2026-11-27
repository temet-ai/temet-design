---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Icons
source: https://developer.apple.com/design/human-interface-guidelines/icons
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/icons.json
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [icons, button, nav-item, top-bar, menu, text-styles, accessibility, interaction, data-table]
---

# Icons

> An effective icon is a graphic asset that expresses a single concept in ways people instantly understand.

## Page structure

An intro (interface icons, or glyphs, versus app icons; black and clear shapes the system tints), then Best practices, Standard icons (nine tables of common actions with their SF Symbol names: Editing, Selection, Text formatting, Search, Sharing and exporting, Users and accounts, Ratings, Layer ordering, Other), and Platform considerations (macOS only: Document icons). Points are bold-lead rules with prose. Figures are explanatory diagrams with captions rather than do and don't pairs: a row of four glyphs on a baseline and midline showing size and stroke-weight matching; a download glyph in a disk shown geometrically and optically centred; a toolbar with a selected Filter icon; SF Symbols panels showing localized and flipped versions; and a sequence of document icon parts (background fill, centre image, text) and reduced small sizes. No marked do or don't images on this page.

## Rules and best practices

### (Introduction)

- Apps use simple icons to help people understand items, actions and modes. Unlike app icons (rich shading, texture, highlights), an *interface icon* uses streamlined shapes and touches of colour to communicate a straightforward idea.
- Interface icons (*glyphs*) can be custom or chosen from SF Symbols, as-is or customised. Both use black and clear colours to define shape; the system can apply other colours to the black areas.

### Best practices

- **Create a recognizable, highly simplified design.** Too many details make an icon confusing or unreadable. Aim for a simple, universal design most people recognise quickly; familiar metaphors directly related to the action or content work best.
- **Maintain visual consistency across all interface icons in your app.** Custom only or mixed with system icons, all icons use a consistent size, level of detail, stroke thickness (weight) and perspective. Depending on an icon's visual weight, adjust its dimensions so it looks consistent with the others.
- Figure: camera, heart, envelope and alarm clock on top and bottom guide lines with a red midline; the alarm clock extends above the top line because its lighter visual weight needs more height to balance ("adjust individual icon sizes as necessary…"); the same four in grey with black interior lines ("…and use the same stroke weight in every icon").
- **In general, match the weights of interface icons and adjacent text.** Unless you want to emphasise either, the same weight gives consistent appearance and emphasis.
- **If necessary, add padding to a custom interface icon to achieve optical alignment.** Asymmetric icons can look unbalanced when centred geometrically: the download icon has more weight at the bottom and looks too low when geometrically centred. Move it slightly until optically centred; building that adjustment into padding around the asset means geometrically centring the asset centres the icon optically. Adjustments are typically very small but have a big impact.
- Figures: download arrow in a disk with equal pink bars above and below (geometric centre, looks low); the glyph moved up a few pixels, and a pink padding area including the extra pixels below it; before (geometric) and after (optical) side by side.
- **Provide a selected-state version of an interface icon only if necessary.** Icons in standard components such as toolbars, tab bars and buttons don't need separate selected and unselected versions; the system updates the selected appearance. Figure: two toolbar buttons sharing a background, the selected Filter icon on a blue accent background and the unselected More icon in the default appearance ("a selected icon receives the app's accent color").
- **Use inclusive images.** Make icons understandable and welcoming to everyone: prefer gender-neutral human figures; avoid images hard to recognise across cultures or languages (see Inclusion).
- **Include text in your design only when it's essential for conveying meaning.** A character can be the most direct way to show text formatting. Localize any individual characters. To suggest a passage of text, use an abstract representation, and provide a flipped version for right-to-left contexts. Figures: the character symbol "A" in eight localized versions (Latin, Arabic, Hebrew, Hindi, Japanese, Korean, Thai, Chinese); the text.page symbol (three left-aligned lines in a rounded rectangle) with left-to-right and right-to-left versions.
- **If you create a custom interface icon, use a vector format like PDF or SVG.** The system scales vector icons for high-resolution displays, so no high-resolution versions are needed. PNG (for app icons and images with shading, textures, highlights) doesn't scale, so each PNG icon needs multiple versions. Alternatively create a custom SF Symbol and specify a scale so its emphasis matches adjacent text.
- **Provide alternative text labels for custom interface icons.** Accessibility descriptions aren't visible but let VoiceOver describe what's onscreen for people with visual disabilities.
- **Avoid using replicas of Apple hardware products.** Hardware designs change often and date the interface. If you must show Apple hardware, use only Apple Design Resources images or the SF Symbols for Apple products.

### Standard icons

SF Symbols for common actions in menus, toolbars, buttons and elsewhere. Actions grouped in one row share one symbol.

| Group | Action | Icon (as described) | Symbol name |
|---|---|---|---|
| Editing | Cut | pair of scissors | `scissors` |
| Editing | Copy | two copies of a document | `document.on.document` |
| Editing | Paste | document in front of a clipboard | `document.on.clipboard` |
| Editing | Done, Save | checkmark | `checkmark` |
| Editing | Cancel, Close | X | `xmark` |
| Editing | Delete | trash can | `trash` |
| Editing | Undo | arrow curving toward the top left | `arrow.uturn.backward` |
| Editing | Redo | arrow curving toward the top right | `arrow.uturn.forward` |
| Editing | Compose | pencil over a square | `square.and.pencil` |
| Editing | Duplicate | square with a plus on top of another square | `plus.square.on.square` |
| Editing | Rename | pencil | `pencil` |
| Editing | Move to, Folder | folder | `folder` |
| Editing | Attach | paperclip | `paperclip` |
| Editing | Add | plus sign | `plus` |
| Editing | More | ellipsis | `ellipsis` |
| Selection | Select | checkmark in a circle | `checkmark.circle` |
| Selection | Deselect, Close | X | `xmark` |
| Selection | Delete | trash can | `trash` |
| Text formatting | Superscript | A with 1 at upper right | `textformat.superscript` |
| Text formatting | Subscript | A with 1 at lower right | `textformat.subscript` |
| Text formatting | Bold | bold B | `bold` |
| Text formatting | Italic | italic I | `italic` |
| Text formatting | Underline | underlined U | `underline` |
| Text formatting | Align Left | four lines of varying width aligned left | `text.alignleft` |
| Text formatting | Center | four lines of varying width centred | `text.aligncenter` |
| Text formatting | Justified | four lines of identical width | `text.justify` |
| Text formatting | Align Right | four lines of varying width aligned right | `text.alignright` |
| Search | Search | magnifying glass | `magnifyingglass` |
| Search | Find, Find and Replace, Find Next, Find Previous, Use Selection for Find | magnifying glass above a document | `text.page.badge.magnifyingglass` |
| Search | Filter | three lines decreasing in width top to bottom | `line.3.horizontal.decrease` |
| Sharing and exporting | Share, Export | arrow pointing up from the middle of a square | `square.and.arrow.up` |
| Sharing and exporting | Print | printer | `printer` |
| Users and accounts | Account, User, Profile | head and shoulders in a circular outline | `person.crop.circle` |
| Ratings | Dislike | thumbs down | `hand.thumbsdown` |
| Ratings | Like | thumbs up | `hand.thumbsup` |
| Layer ordering | Bring to Front | three overlapping squares, top filled | `square.3.layers.3d.top.filled` |
| Layer ordering | Send to Back | three overlapping squares, bottom filled | `square.3.layers.3d.bottom.filled` |
| Layer ordering | Bring Forward | two overlapping squares, top filled | `square.2.layers.3d.top.filled` |
| Layer ordering | Send Backward | two overlapping squares, bottom filled | `square.2.layers.3d.bottom.filled` |
| Other | Alarm | alarm clock | `alarm` |
| Other | Archive | file box | `archivebox` |
| Other | Calendar | calendar | `calendar` |

The page gives no icon grid sizes or stroke-weight numbers for interface icons; those live on the SF Symbols page. Its only pixel values are for macOS document icons, below.

## Platform considerations

### macOS

Document icons:

- A macOS app with a custom document type can create a document icon. Traditionally it looks like a piece of paper with its top-right corner folded down, distinguishing documents from apps and other content even at small sizes.
- Without a supplied document icon, macOS composites the app icon and the file's extension onto the canvas (Preview's JPG icon). A set of document icons can represent a range of file types (Xcode: projects, AR objects, Swift files).
- A custom document icon is any combination of background fill, centre image and text; the system layers, positions, masks and composites them onto the folded-corner shape. Figure: a pink grid with a white EKG line (background fill), a solid pink heart (centre image), the word HEART (text), and the composite.
- **Design simple images that clearly communicate the document type.** Prefer uncomplicated shapes and a reduced palette of distinct colours. Document icons display as small as 16x16 px, so keep designs recognisable at every size.
- **Designing a single, expressive image for the background fill can be a great way to help people understand and recognize a document type.** Xcode and TextEdit use rich background images without a centre image.
- **Consider reducing complexity in the small versions of your document icon.** Details clear at large sizes blur at small sizes. Use fewer, thicker lines aligned to the reduced pixel grid at intermediate sizes and remove them at 16x16 px. Figures: 32x32 px has fewer grid lines and a thicker EKG line; 16x16 px @2x keeps the EKG line and drops the grid; 16x16 px @1x drops both.
- **Avoid placing important content in the top-right corner of your background fill.** The system masks the image and draws the white folded corner over it. Background image sizes: 512x512 px @1x / 1024x1024 @2x; 256x256 @1x / 512x512 @2x; 128x128 @1x / 256x256 @2x; 32x32 @1x / 64x64 @2x; 16x16 @1x / 32x32 @2x.
- **If a familiar object can convey a document's type or its connection with your app, consider creating a center image that depicts it.** Simple, unambiguous, clear at every size. The centre image is half the size of the document icon canvas (a 32x32 px icon uses a 16x16 px centre image canvas). Sizes: 256x256 @1x / 512x512 @2x; 128x128 @1x / 256x256 @2x; 32x32 @1x / 64x64 @2x; 16x16 @1x / 32x32 @2x.
- **Define a margin that measures about 10% of the image canvas and keep most of the image within it.** Parts can extend into the margin for optical alignment, but the image should occupy about 80% of the canvas: in a 256x256 px canvas, most of the image fits in 205x205 px. Figure: the heart inside blue 10% margins.
- **Specify a succinct term if it helps people understand your document type.** The system shows the extension at the bottom edge by default; supply a more descriptive term if the extension is unfamiliar (SceneKit uses *scene* instead of *scn*). The text is scaled to fit, so keep it short enough to be legible at small sizes. The system capitalises every letter.

### Other platforms

- iOS, iPadOS, tvOS, visionOS, watchOS: no additional considerations.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| icons-01 | Interface icons use streamlined shapes and touches of colour for one straightforward idea, unlike rich app icons. | adopt | | icons |
| icons-02 | Icons are single-colour shapes the system can tint. | adapt | Sprite icons use `fill`/`stroke: currentColor` so they take the text or accent token. | icons |
| icons-03 | Create a recognisable, highly simplified design using familiar metaphors directly related to the action or content. | adopt | | icons |
| icons-04 | All icons share one size, level of detail, stroke weight and perspective; adjust dimensions of visually light icons so they balance. | adapt | One stroke width and one grid for the whole angular sprite set; light shapes (like an alarm clock) may extend past the grid's live area to balance. | icons |
| icons-05 | Match icon weight to adjacent text weight unless one should be emphasised. | adapt | Sprite stroke width is chosen to match Archivo at its body weight; a heavier variant pairs with semibold labels. | icons, text-styles, button |
| icons-06 | Optically centre asymmetric icons, building the adjustment into the asset's padding so geometric centring works. | adapt | Sprite `viewBox` padding carries the optical offset, so components centre the `<svg>` box with no per-icon nudges. | icons |
| icons-07 | Provide a selected-state icon only if necessary; standard components show selection themselves (selected icon gets the accent colour). | adopt | The component shows selection (filled variant per sf-symbols-18, plus weight or background); accent colour is never the only change. | icons, nav-item, interaction |
| icons-08 | Use inclusive images: gender-neutral figures, nothing hard to recognise across cultures or languages. | adopt | | icons |
| icons-09 | Include text in an icon only when essential; localize characters; abstract text passages and provide a flipped version for right-to-left. | adapt | Direction-suggesting icons get a mirrored use under `:dir(rtl)` (`transform: scaleX(-1)`). | icons |
| icons-10 | Use a vector format (PDF or SVG) so icons scale for high-resolution displays. | adopt | The sprite is SVG `<symbol>`s. | icons |
| icons-11 | Give custom icons alternative text for VoiceOver. | adapt | Icon-only controls carry `aria-label`; decorative icons next to a word are `aria-hidden="true"`. | icons, accessibility, button |
| icons-12 | Don't draw replicas of Apple hardware; they date quickly. | adapt | No device-replica icons; use a generic, abstract device shape if one is needed. | icons |
| icons-13 | Use the standard icon for each common action in the Standard icons table (Editing, Selection, Text formatting, Search, Sharing and exporting, Users and accounts, Ratings, Layer ordering, Other); actions on one row share one icon. | adapt | The sprite has one angular icon per table row, named by the row's first action; menus, buttons and the top bar use them. | icons, menu, button, top-bar |
| icons-14 | Distinguish document types with document icons (folded top-right corner). | adapt | File-type icons use a page shape with the system's cuts at top left and bottom right; no fold. The type is told by the short label (icons-21) and the centre glyph. | icons, data-table |
| icons-15 | Document icons: simple images, reduced palette of distinct colours, recognisable down to 16x16 px. | adopt | File-type icons legible at 16 px. | icons |
| icons-16 | A single expressive background image can identify a document type. | adapt | A file type may be told by one full-bleed pattern in place of a centre glyph. | icons |
| icons-17 | Reduce complexity at small sizes: fewer, thicker lines aligned to the pixel grid at 32 px, details removed at 16 px. | adapt | Sprite icons drawn on a whole-pixel grid; a simplified 16 px variant where the 20 or 24 px drawing has too much detail. Apple gives no stroke widths: the design-language seat sets the regular and semibold stroke. | icons |
| icons-18 | Keep important content out of the top-right corner, where the fold is drawn; background fills at 1024, 512, 256, 128, 64, 32, 16 px. | adapt | Keep the type glyph and label clear of the two cut corners; draw the file-type icon at the sprite's sizes (16, 20, 24 px) rather than Apple's 16 to 1024 px set. | icons |
| icons-19 | A centre image is half the icon canvas (16x16 for a 32x32 icon). | adapt | The centre glyph is half the file-type icon's size (a 12 px glyph in a 24 px icon, 10 px in a 20 px icon). | icons |
| icons-20 | Keep a margin of about 10% of the canvas; the image fills about 80% (205x205 px in 256x256), extending into the margin only for optical alignment. | adapt | Sprite icons keep a 10% live-area margin within their viewBox (about 2 px in a 20 px icon) except for optical overshoot. | icons |
| icons-21 | Label a document icon with a short, descriptive term instead of an unfamiliar extension. | adapt | File-type labels show a short word over an unfamiliar extension; not set in all caps (Dawid's rule: no tracked all-caps labels). | icons, data-table |
