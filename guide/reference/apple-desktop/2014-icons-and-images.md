---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "OS X Human Interface Guidelines (2014): Icon and Image Design"
document: "OS X Human Interface Guidelines (2014)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/OS%20X%20Human%20Interface%20Guidelines%20%282014%29.pdf
pdf_pages: "311-337"
printed_pages: "311-337"
chapters: [App Icon Gallery, Designing App Icons, Toolbar Items, Sidebar Icons, System-Provided Images]
read: in full
guide_pages: [icons, images, colour, elevation, top-bar, button, nav-item, nav-bar, interaction, progress, text-field, writing]
---

# OS X Human Interface Guidelines (2014): Icon and Image Design

## Chapter structure

Part VII opens with a one-page list (PDF 311) and has five chapters. "App Icon Gallery" (PDF 312-314) is captioned
examples of app icons (Photo Booth, Preview, Dashboard, QuickTime Player, Activity Monitor, Keychain); PDF 314 is
images only. "Designing App Icons" (PDF 315-323) gives bold-sentence tips, perspective and lighting diagrams, the
icon size table (Table 71-1) and packaging steps. "Toolbar Items" (PDF 324-326) and "Sidebar Icons" (PDF 327-328)
give bulleted checklists of image specifications. "System-Provided Images" (PDF 329-337) is six tables (74-1 to
74-6) of image, meaning and NSImage constant name. Two cross-references read "page $@" (a broken link to Document
Icons in the source).

## Rules

### App Icon Gallery

- A great app icon conveys the app's main purpose and hints at the experience.
- User app icons are vivid and inviting and immediately convey purpose (Photo Booth).
- A media app's icon can include the media, and a tool to show the task (Preview: magnifier next to pictures,
  proximity shows the tool acts on the content).
- Apps that represent known objects or products are best shown as enhanced versions of them (Dashboard, QuickTime
  Player).
- Utility app icons are more serious: desaturated, mostly gray, colour added only where needed to show what the app
  does (Activity Monitor, Keychain).

### Designing App Icons

- Every app supplies several sizes of its icon for the Finder, Dock, Launchpad and elsewhere. Toolbar, sidebar and
  document icons have different purposes and rules.

#### Tips for Designing App Icons

- Enlist a professional graphic designer; one visual style across the app icon and all other icons and images.
- Consider a realistic, unique shape, including cutouts; a circle can encapsulate a set of images. Avoid the iOS
  "rounded tile" shape.
- Don't reuse the iOS app icon; rethink its imagery (use the tree itself, not a tree in a rectangle).
- Use universal imagery; avoid a secondary or less familiar aspect of a subject.
- Strive for simplicity: one object expressing the essence; start with a basic shape and add detail strategically;
  complex detail blurs at small sizes.
- Use colour and shadow judiciously; don't add colour just for brightness; smooth gradients over sharp colour
  edges; subtle shadows tie elements together.
- Don't mix real text with "greek" text or wavy lines. To de-emphasise words, shrink real text or double the layers.
  A multilingual app may use only fake text, never mixed.
- Create an idealised version of the subject rather than a photo; a refined representation of the UI rather than a
  screenshot, so a large icon isn't mistaken for the real interface. An icon that shows a precursor of the app's
  content uses the straight-on, "flat against the wall" perspective.
- Don't use OS X UI elements (including icons) in icons.
- Don't use replicas of Apple products (copyrighted), and generally avoid replicas of specific products, which date.

#### Use Perspective and Textures Appropriately

- An app icon looks like an object on a desk: the imaginary camera is above, tilted slightly toward the object's
  lower edge, not too close; nearly isometric.
- The light source tilts slightly the other way (toward the top edge) so a subtle shadow falls at the bottom edge.
- A slight tilt after rendering may be added; 9 degrees works well.
- Portray real objects accurately: real materials (fabric, glass, paper, metal), real mass and weight.
- Make the drop shadow fully black; gray tones look like a glow against the black Cover Flow background.
- Consider a slight inner glow for dark reflective surfaces so edges don't dissolve into black.
- Use transparency only where it makes sense (glass, plastic; never a transparent tree).

#### Provide the Correct Resources and Let OS X Do the Work

- Treat each resolution as its own resource and redraw it; don't reuse the 32 x 32 icon as icon_16x16@2x. The icon
  should look the same on standard and high-resolution displays.
- Smaller sizes carry less detail (Keynote).
- Naming: icon_<size>.<ext> and icon_<size>@2x.<ext> (icon_512x512.png, icon_512x512@2x.png).

Table 71-1, App icon resource sizes:

| Filename | Canvas size (pixels) |
|---|---|
| icon_512x512@2x | 1024 x 1024 |
| icon_512x512 | 512 x 512 |
| icon_256x256@2x | 512 x 512 |
| icon_256x256 | 256 x 256 |
| icon_128x128@2x | 256 x 256 |
| icon_128x128 | 128 x 128 |
| icon_32x32@2x | 64 x 64 |
| icon_32x32 | 32 x 32 |
| icon_16x16@2x | 32 x 32 |
| icon_16x16 | 16 x 16 |

- PNG with an sRGB colour profile is recommended.

#### Tips for Creating High-Resolution Artwork

- Start with a large master (1024 x 1024) and scale down.
- Use an 8-pixel grid on the master (each 8 x 8 block is 1 pixel of the 128 x 128 icon); snap to it to avoid half
  pixels.
- Redraw at 32 x 32 and 16 x 16 if scaling looks poor; a 32-pixel grid suits the 32 x 32 size and a 64-pixel grid
  the 16 x 16 size.

#### Redesign Your iOS Artwork for OS X

- The OS X icon is recognisable but not a carbon copy of the iOS one, and doesn't use its rounded rectangle (App
  Store, Calendar, Contacts).

#### Package Your Icon Resources

- Put assets in a folder named icon.iconset; preview with Quick Look; convert with `iconutil -c icns <iconset>` (not
  Icon Composer); PNG, sRGB, uncompressed. An .icns file is for app and document icons only. Tooling detail.

### Toolbar Items

- Toolbar items need small, unambiguous icons users can tell apart and remember.
- Two styles: images inside toolbar controls, and freestanding icons that act as buttons. Don't mix the styles in
  one toolbar.
- Main and document windows usually use streamlined icons inside controls (Finder); freestanding icons are more
  common in preferences windows as pane switchers.
- Use familiar metaphors directly related to the command.
- Make items distinct (shape, image) yet harmonious in perspective, size and visual weight.

#### Create Template Images to Put Inside Toolbar Controls

- A template image is streamlined and monochromatic; it conveys meaning by outline and contour with little internal
  detail; keep it solid (little transparency) or it looks disabled.
- Imagine the shadow the object casts; if its contour reads, no transparency is needed.
- Checklist: no more than 19 x 19 pixels; sharp, clear outline; straight-on perspective; black (transparency only
  to suggest dimension); anti-aliased; PDF format; visually (not mathematically) centred in the control.
- The system ignores colour and uses only alpha. PDF scales automatically for high resolution.
- Use a system-provided image for a common task where one exists.

#### Create Fullcolor Images to Use as Freestanding Toolbar Icons

- More room to express a concept; inviting and clear.
- Don't redesign a recognisable icon from elsewhere in the interface for the toolbar.
- Checklist: straight-on perspective; sharp outline; anti-aliased; colour used judiciously to add meaning; 32x32
  (32 x 32 canvas) and 32x32@2x (64 x 64); PNG.

### Sidebar Icons

- Sidebar icons are small and streamlined but with more internal detail and a more realistic outline than toolbar
  template images; imagine an X-ray and use transparency for detail.
- Checklist: black with transparency (alpha) for detail; sharp outline; straight-on perspective; PDF recommended;
  three sizes 16 x 16, 18 x 18 and 32 x 32 pixels.
- The system ignores colour and uses only alpha. PNG only for intricate designs needing shading, texture or
  highlights, then supply 16x16, 16x16@2x, 18x18, 18x18@2x, 32x32 and 32x32@2x.

### System-Provided Images

- Template images (black and clear, used inside controls, processed by the system, for example inverted) and
  full-colour images (standalone icons in preferences toolbars) are separate kinds; full-colour ones can't go inside
  controls. A few images (invalid data) appear in the window body.
- Every system image has a meaning users know; use each only for its documented meaning. Benefits: less work and
  automatic updates. If none fits, design your own rather than misuse one (a "go forward" image used for "play"
  breaks if the image changes).
- Constant names versus string values: API detail.

#### System-Provided Images for Use in Controls

Table 74-1, template images that represent common tasks (they need the bounding box a control supplies):

| Meaning | Constant |
|---|---|
| View in Quick Look | NSImageNameQuickLookTemplate |
| Connect via Bluetooth | NSImageNameBluetoothTemplate |
| View in a slide show | NSImageNameSlideshowTemplate |
| Action pop-up menu | NSImageNameActionTemplate |
| Create smart item | NSImageNameSmartBadgeTemplate |
| Share menu | NSImageNameShareTemplate |
| View objects as icons | NSImageNameIconViewTemplate |
| View objects in a list | NSImageNameListViewTemplate |
| View objects in columns | NSImageNameColumnViewTemplate |
| View objects in Cover Flow (no API for custom Cover Flow) | NSImageNameFlowViewTemplate |
| View the path of the object | NSImageNamePathTemplate |
| Unlock the object (shows it is locked) | NSImageNameLockLockedTemplate |
| Lock the object (shows it is unlocked) | NSImageNameLockUnlockedTemplate |
| Go to the right or go forward | NSImageNameGoRightTemplate |
| Go to the left or go back | NSImageNameGoLeftTemplate |
| Add an item (to a list) | NSImageNameAddTemplate |
| Remove an item (from a list) | NSImageNameRemoveTemplate |
| Enter full-screen mode (deprecated) | NSImageNameEnterFullScreenTemplate |
| Exit full-screen mode (deprecated) | NSImageNameExitFullScreenTemplate |
| Stop progress on the current process | NSImageNameStopProgressTemplate |
| Refresh the current view or restart the process | NSImageNameRefreshTemplate |

- The full-screen images are deprecated; use the full-screen interfaces so the title-bar button is added.

#### System-Provided Images for Use as Standalone Buttons

- Free-standing images for borderless buttons. Safari shows a stop-progress button inline beside each download's
  progress indicator, one per process.

Table 74-2, free-standing images:

| Meaning | Constant |
|---|---|
| The data on the left is invalid (a zip code in a phone number field) | NSImageNameInvalidDataFreestandingTemplate |
| Reveal contents or details about the object | NSImageNameRevealFreestandingTemplate |
| Open the link in a new window or page | NSImageNameFollowLinkFreestandingTemplate |
| Stop progress on the current process | NSImageNameStopProgressFreestandingTemplate |
| Refresh the current view or restart the process | NSImageNameRefreshFreestandingTemplate |

#### System-Provided Images for Use as Toolbar Items

- Three types: system entities, preferences categories, common toolbar items. Add a plus badge to an entity to show
  an action ("create a new smart folder").

| Table | Meaning | Constant |
|---|---|---|
| 74-3 | Bonjour | NSImageNameBonjour |
| 74-3 | Network or Internet | NSImageNameNetwork |
| 74-3 | The Macintosh currently running | NSImageNameComputer |
| 74-3 | A burnable folder | NSImageNameFolderBurnable |
| 74-3 | A smart folder | NSImageNameFolderSmart |
| 74-4 | Advanced (preferences) | NSImageNameAdvanced |
| 74-4 | General (preferences) | NSImageNamePreferencesGeneral |
| 74-4 | User accounts (preferences) | NSImageNameUserAccounts |
| 74-5 | Show/hide information | NSImageNameInfo |
| 74-5 | Show/hide Fonts window | NSImageNameFontPanel |
| 74-5 | Show/hide Colors window | NSImageNameColorPanel |

- Table 74-4 images are for preferences window toolbars; Table 74-5 for toolbars of other windows and panels.

#### System-Provided Images that Indicate Privileges

- Use the user, group and all images (Table 74-6: NSImageNameUser, NSImageNameUserGroup, NSImageNameEveryone) to
  show who may read, write or execute an item, instead of Unix strings like rwxr-xrw-, which suit only very
  sophisticated users.
- The user-group image looks like the user-accounts image; similar appearance does not mean similar meaning; use
  each by its semantic meaning.

#### A System-Provided Drag Image

- A multiple-documents image (NSImageNameMultipleDocuments) may show when dragging several items, but a more
  meaningful drag image is better.

## What still holds

- One visual style across all the app's icons and images, by a professional designer.
- Icons use universal imagery, one simple object, detail added strategically and dropped at small sizes.
- Redraw each size rather than scale; snap to a pixel grid to avoid half pixels.
- Toolbar and sidebar icons: monochrome, solid, sharp outline, straight-on, drawn as shape plus alpha so the system
  tints them; visually centred; one style per toolbar.
- Toolbar items distinct in shape yet consistent in size, perspective and weight.
- Every standard symbol has one meaning; never reuse a symbol for another meaning; draw a new one instead.
- Show permissions in words and symbols, not Unix strings.
- Inline stop control per running process; a meaningful drag image.
- Not taken: realistic desk perspective, 9-degree tilt, black drop shadows, inner glows, textures and the NSImage
  catalogue; the sizes 19, 18 and 32 px follow the system's icon sizes instead.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2014-icons-and-images-01 | An app icon conveys the app's purpose and hints at the experience. | adopt | | icons |
| 2014-icons-and-images-02 | User app icons are vivid; utility icons desaturated, mostly gray, colour only where it explains. | leave | superseded by the current HIG: reference/apple-foundations/app-icons.md; one icon style for all. | icons |
| 2014-icons-and-images-03 | A media app's icon may show the media plus the tool, placed close together. | adopt | | icons |
| 2014-icons-and-images-04 | Show a known object or product as an enhanced version of itself. | adopt | | icons |
| 2014-icons-and-images-05 | Use a professional designer and one visual style across all icons and images. | adopt | | icons, images |
| 2014-icons-and-images-06 | Give the app icon a realistic, unique shape with cutouts; avoid the rounded tile. | leave | superseded by the current HIG: reference/apple-foundations/app-icons.md; the current macOS icon is a rounded square. | icons |
| 2014-icons-and-images-07 | Don't reuse another platform's icon unchanged; rethink its imagery. | leave | superseded by the current HIG: reference/apple-foundations/app-icons.md; one icon across platforms. | icons |
| 2014-icons-and-images-08 | Use universal imagery; avoid secondary aspects of a subject. | adopt | | icons |
| 2014-icons-and-images-09 | Strive for simplicity: one object, basic shape, detail added strategically. | adopt | | icons |
| 2014-icons-and-images-10 | Use colour and shadow judiciously; smooth gradients over sharp colour edges. | leave | superseded by the current HIG: reference/apple-foundations/icons.md; flat icons in the text colour. | icons, colour |
| 2014-icons-and-images-11 | Don't mix real text with fake "greek" text; shrink real text to de-emphasise it. | adopt | | icons, images |
| 2014-icons-and-images-12 | Idealise the subject rather than use a photo or a real screenshot that could be mistaken for UI. | adopt | | images |
| 2014-icons-and-images-13 | Don't use UI elements or replicas of real products in icons. | adopt | | icons |
| 2014-icons-and-images-14 | Icon perspective: object on a desk, camera above and tilted, nearly isometric, light from the top. | leave | superseded by the current HIG: reference/apple-foundations/app-icons.md; flat front-on icons. | icons |
| 2014-icons-and-images-15 | Add a 9-degree tilt after rendering. | leave | superseded by the current HIG: reference/apple-foundations/app-icons.md; no tilt. | icons |
| 2014-icons-and-images-16 | Portray real materials and mass accurately. | leave | superseded by the current HIG: reference/apple-foundations/materials.md; no realistic materials. | icons |
| 2014-icons-and-images-17 | Fully black drop shadow; inner glow on dark reflective surfaces. | leave | superseded by the current HIG: reference/apple-foundations/app-icons.md; shadows come from elevation tokens only. | icons, elevation |
| 2014-icons-and-images-18 | Use transparency only where the material would be transparent. | adopt | | icons |
| 2014-icons-and-images-19 | Redraw each size as its own resource; smaller sizes carry less detail. | adopt | | icons |
| 2014-icons-and-images-20 | App icon sizes 16 to 1024 px at @1x and @2x (Table 71-1), PNG sRGB. | leave | superseded by the current HIG: reference/apple-foundations/app-icons.md; its size list wins. | icons |
| 2014-icons-and-images-21 | Draw a large master and snap to a pixel grid (8 px blocks) to avoid half pixels. | adapt | Draw icons on the system's icon grid at their real sizes; whole-pixel strokes. | icons |
| 2014-icons-and-images-22 | Package with iconutil into .icns. | leave | outside the desktop-only scope; build tooling. | icons |
| 2014-icons-and-images-23 | Toolbar icons are small and unambiguous, with metaphors tied to the command. | adopt | | icons, top-bar |
| 2014-icons-and-images-24 | Don't mix control-style and freestanding icons in one toolbar. | adopt | | top-bar, button |
| 2014-icons-and-images-25 | Freestanding full-colour icons as pane switchers in settings windows. | leave | superseded by the current HIG: reference/apple-foundations/icons.md; icons take the text colour. | icons |
| 2014-icons-and-images-26 | Toolbar items distinct in shape yet harmonious in perspective, size and weight. | adopt | | icons |
| 2014-icons-and-images-27 | Template image: monochrome, outline and contour, little interior detail, solid so it doesn't look disabled. | adopt | | icons |
| 2014-icons-and-images-28 | Template images at most 19 x 19 px inside a control. | adapt | Use the icon sizes on the Icons page: 16 beside 14-16 px text, 20 in the top bar. | icons, top-bar |
| 2014-icons-and-images-29 | Sharp outline, straight-on perspective, anti-aliased, vector format. | adopt | SVG in the sprite. | icons |
| 2014-icons-and-images-30 | Draw icons in one colour; the system uses only alpha and tints them. | adopt | Icon colour = text colour (currentColor). | icons, colour |
| 2014-icons-and-images-31 | Centre the icon visually, not mathematically, in its control. | adopt | | icons, button |
| 2014-icons-and-images-32 | Use a standard symbol for a common task where one exists. | adopt | | icons |
| 2014-icons-and-images-33 | Don't redraw a recognisable icon from elsewhere in the UI for the toolbar. | adopt | One icon per meaning across the app. | icons |
| 2014-icons-and-images-34 | Freestanding toolbar icons: full colour, 32 and 64 px, PNG. | leave | superseded by the current HIG: reference/apple-foundations/icons.md; one monochrome set. | icons |
| 2014-icons-and-images-35 | Sidebar icons: black with alpha detail, sharp outline, straight-on; 16, 18 and 32 px. | adapt | Nav bar icons come from the same monochrome set at 16 px beside the label. | nav-item, nav-bar, icons |
| 2014-icons-and-images-36 | Every standard image has one known meaning; use it only for that meaning. | adopt | | icons |
| 2014-icons-and-images-37 | If no standard image fits, draw a new one rather than misuse another. | adopt | | icons |
| 2014-icons-and-images-38 | Template images need a control's bounding box; free-standing images serve borderless buttons. | adapt | Icon-only buttons still have a visible target of at least 28 px and a label. | button, interaction |
| 2014-icons-and-images-39 | Standard control images: Quick Look, share, action menu, view as icons/list/columns, path, lock, back and forward, add, remove, stop, refresh. | adapt | The icon set covers these meanings with its own drawings. | icons |
| 2014-icons-and-images-40 | Lock image shows the current state (locked image means "unlock"). | adopt | | icons, interaction |
| 2014-icons-and-images-41 | Deprecated full-screen images; use the system's full-screen button. | leave | outside the desktop-only scope; OS window chrome. | icons |
| 2014-icons-and-images-42 | Put an inline stop control next to each running process's progress indicator. | adopt | | progress |
| 2014-icons-and-images-43 | Mark invalid data with an image beside the field. | adapt | An error shows an icon plus a message under the field. | text-field |
| 2014-icons-and-images-44 | A plus badge on an entity icon to show a create action. | adopt | | icons |
| 2014-icons-and-images-45 | System entity, preferences-category and panel images (Bonjour, network, computer, smart folder, General, Advanced, accounts, Info, Fonts, Colors). | leave | outside the desktop-only scope; OS entities and panels. | icons |
| 2014-icons-and-images-46 | Show permissions with user, group and everyone symbols instead of Unix strings. | adapt | Show permissions as words with icons. | icons, writing |
| 2014-icons-and-images-47 | Similar-looking images keep separate meanings; use by meaning, not look. | adopt | | icons |
| 2014-icons-and-images-48 | Prefer a meaningful drag image over the generic multiple-documents image. | adopt | | interaction |
