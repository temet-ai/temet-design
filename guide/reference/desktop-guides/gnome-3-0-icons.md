---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: GNOME Human Interface Guidelines 3.0: Icons
document: gnome-3-0
chapters:
  - Icons
source: https://aresluna.org/ui-style-guides/GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html
pages: 5
read: in full
---

# Icons (GNOME HIG 3.0)

## What it covers
Chapter 9 defines icons as pictures a user ties to an object, state or operation, and gives GNOME's icon style, the kinds of icons with their sizes, how to design effective icons and what to avoid, and how to make icons accessible. Sections run in this order: Style (perspective, lighting, palette), Kinds of Icons, Designing Effective Icons, Designing Accessible Icons.

## Principles
- Icons help users scan many objects quickly; once learned, an icon is recognised faster than a text label.
- Icons augment text with a visual suggestion, even a very small one.
- Icons represent many objects compactly where there is no room for text (toolbars).
- Rule of thumb: "If you have to think about an icon to 'get it', the metaphor is too complex."

## Rules and values
### Icons (chapter index)
- Four sections: 9.1 Style, 9.2 Kinds of Icons, 9.3 Designing Effective Icons, 9.4 Designing Accessible Icons.

### Style
- GNOME uses a soft, three-dimensional look made with antialiasing, shading and highlighting.
- An icon style breaks into perspective, dimensionality, lighting effects and palette. The Java Look and Feel uses a primary eight-colour palette, interior highlighting and diagonal gradients; Macintosh Aqua uses a cool blue-based palette, reflective lighting and antialiasing; GNOME uses a subdued thirty-two colour palette, soft drop shadows and a mix of cartoonish and photorealistic graphics. Table 9-1: a globe in Java Metal, MacOS/X Aqua and GNOME styles.

### 9.1.1. Perspective
- Table perspective: objects drawn as if sitting on a table or desk in front of the user. Figure 9-1.
- Shelf perspective: objects drawn as if propped on a shelf at eye level ("a police line-up"). Figure 9-2.

### 9.1.2. Lighting
- Upper left: light comes from the upper left, with a soft drop shadow inside the icon's 48x48 (original design size) borders: 120 degrees, 4 pixel distance, 4 pixel blur.
- Overhead: a light source above the "camera" casting the shadow down.

### 9.1.3. Palette
- Icon colours come from the basic thirty-two colour palette, darkened or lightened as needed (see Visual Design, Palette).

### Kinds of Icons
- Table 9-2 Icon specifications (* marks the primary size):

| Icon type | Sizes (pixels) | Perspective | Light source |
|---|---|---|---|
| Object / document icons | 24x24, 48x48*, 96x96 | Table | Upper left |
| Application icons | 24x24, 48x48* | Table | Upper left |
| Toolbar icons | 24x24*, 48x48 | Shelf | Overhead |
| Menu icons | 16x16 | Shelf | Overhead |

### 9.2.1. Document Icons
- If possible convey the file type with a physical object (a movie reel for MPEG video). Otherwise, when the document type belongs to one application, overlay that application's icon on a sheet of paper (suits settings files).
- Show a sheet of paper behind a document icon only when the document type corresponds to physical paper (a word-processing document) or no suitable object exists and the application icon is used. A paper behind a movie reel is visual noise; paper in most types also removes distinct outlines and makes scanning harder.
- Distinguish similar types (JPEG, PNG, GIF) subtly with different colours; expert users get used to them.
- Do not put a file extension in the icon: the icon gives quick visual distinction, the text will not use the user's font and size, and one type often has several extensions. Where the extension is useful, the application composites it onto the icon at run time.
- Do not tailor document icons to one Nautilus theme; they are used with many icon themes.

### 9.2.2. Application Icons
- An application that handles documents reflects the document kind in its icon. If its main purpose is editing one kind of document, use that document's icon as the application icon.

### 9.2.3. Toolbar Icons
- Toolbar icons are viewed head on, as if sitting on a shelf at eye level ("flush").
- Make icons used together easy to tell apart; give them distinct silhouettes.
- Most users see toolbar icons at 24x24; include a "large print" 48x48 set for accessibility.
- Use the toolkit's stock icons for their intended items; never use a stock toolbar icon for another purpose. To browse stock icons run gtk-demo and open Stock Item and Icon Browser; available resolution varies.

### 9.2.4. Menu Icons
- Follow the toolbar icon principles at a smaller size; where a toolbar icon exists, the menu icon mirrors it.

### Designing Effective Icons
- Design functionally suggestive icons: they suggest the main purpose of the program or operation without reading the text, and users recognise them faster. Figure 9-3: a functionally suggestive word processor icon. Figure 9-4: a functionally suggestive underline icon.
- Make silhouettes distinct: shape is how the eye sorts icons quickly. To see a silhouette, blacken every non-transparent area. Example 9-1: distinct silhouettes from the GNOME icon theme.

### 9.3.1. Suggested Design Process For Toolbar and Menu Icons
- Make high-contrast, low-contrast and large print versions of all icons as well as the regular one. Steps:
  1. Draw the basic outline as close to 48x48 pixels as possible.
  2. Fill with black and white for detail; add no drop shadows or anti-aliasing.
  3. Use the result as the large print high contrast icon.
  4. GNOME scales it down for the 24x24 high contrast icon.
  5. Or hand-draw a 24x24 version, which has better contrast and sharpness.
  6. Add colour and anti-aliasing to the large print high contrast icon.
  7. Add gradients for a smooth, realistic effect.
  8. Add a drop shadow (120 degree global angle, 4 pixel distance, 4 pixel blur, 40% opacity); use the result as the large print regular contrast icon.
  9. Hand-create a 24x24 version; do not just scale the large icon, because most users see the 24x24 and scaling is less distinct.
  10. Make a layer with the large print regular icon's outline and size, overlay it on the colour icon at 40% opacity, and use the result as the large print low contrast icon.
  11. GNOME scales it down for the 24x24 low contrast icon.
  12. Or hand-create a 24x24 version.

### 9.3.2. Problems to Avoid
- Avoid name-suggestive icons (the original Nautilus shell): they add a layer of abstraction and confuse new users. Figure 9-5.
- Do not include meaningful text in icons: text carries no picture, is harder to read than the caption, and is hard to translate. Any text should not form words in the native language. Figure 9-6: text in the original GEdit icon.
- Do not rely on information users will not have: a logo with no obvious connection to users (the SodiPodi squirrel) is a poor icon. Figure 9-7.
- Do not include extraneous information: icons are often viewed small, and extra detail makes them unreadable and misleading (the old Evolution icon's pencil and paper made users think it opened a word processor; a simple envelope would do). Figure 9-8. The old Gnumeric icon's extra sheet with a "g" adds visual noise; show only the spreadsheet and chart, larger. Figure 9-9. Think of the minimal visual elements that express the program's purpose.
- Do not include body parts: they can offend other cultures, are a crutch for poor metaphor, and usually say only that a human is "choosing" something. The font selector's pointing finger on an "F" should be the text "Aa" in an ornate font. Figures 9-10 and 9-11.
- Do not base icons on word puns: puns do not translate and users get the joke too late (a log for "system log monitor"; spider webs for "World Wide Web"). Icons bypass linguistic comprehension and complement captions. Figure 9-12.
- Do not use violent imagery: avoid destructive-looking icons (the detonator switch for shut down) that make users afraid to click. Figure 9-13.

### Designing Accessible Icons
- Default accessible themes: high contrast, inverse high contrast, large print. Also available: high contrast large print, inverse high contrast large print, low contrast, low contrast large print.
- To be fully accessible, every icon in an application must be replaced by a suitable alternative when one of these themes is active.
- Low contrast icon themes were deprecated in GNOME 2.22; delivering low contrast icon equivalents is no longer necessary.

### 9.4.1. High Contrast Icons
- High contrast icons are greatly simplified versions of the regular icons, drawn with two colours (black and white) and thicker borders, so they stay distinguishable to users with a visual impairment. Table 9-3: simulation of a low-vision user viewing high contrast icons (book, CD-ROM, copy).
- A simple regular metaphor can often be reused; often the same metaphor must be redrawn in simplified form. Figure 9-14.
- Draw in a vector program, layering black and white shapes like construction-paper collage. Figure 9-15.
- Reuse shapes from existing high contrast icons.
- Design over a temporary background colour so the outer white border is not forgotten.

### 9.4.2. Low Contrast Icons
- Deprecated since GNOME 2.22. The goal was to remove light values (large V in HSV) by compressing colours toward the middle range: dark colours lightened, light colours darkened.
- Generate from regular icons by adjusting levels in GIMP: Input Levels 100, 1.25, 200; Output Levels 100, 160. Figure 9-16: the Levels dialog.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| g30-09-01 | Use icons to speed scanning, augment text and save space where text will not fit | adopt | | icons |
| g30-09-02 | An icon should be understood without thinking; a complex metaphor fails | adopt | | icons |
| g30-09-03 | Soft three-dimensional style with shading, highlights and antialiasing | adapt | Flat line icons with the system's corner cut at top left and bottom right; no gradients or glossy shading | icons, shape |
| g30-09-04 | Table perspective for object and application icons; shelf (head-on) perspective for toolbar and menu icons | adapt | All icons are head-on, flat, in one stroke style | icons |
| g30-09-05 | Upper-left light with a 120 degree, 4 px distance, 4 px blur drop shadow in a 48x48 frame; overhead light for toolbar and menu icons | leave | outside the desktop-only scope: raster icon lighting; this system draws flat vector icons without drop shadows | - |
| g30-09-06 | Draw icon colours from the single basic palette, darkened or lightened | adopt | Icons use colour tokens only | icons, colour |
| g30-09-07 | Icon sizes: object and document 24, 48 (primary), 96; application 24, 48 (primary); toolbar 24 (primary), 48; menu 16 | adapt | Icon size tokens at 16 px (menu and inline) and 24 px (toolbar), with a 48 px size for empty states; each drawn on a pixel grid | icons |
| g30-09-08 | Convey a document type with a physical object, or the owning application's icon on paper | adopt | | icons |
| g30-09-09 | Show a paper sheet only for types that match physical paper | adopt | | icons |
| g30-09-10 | Tell similar document types apart by colour, but not by colour alone | adapt | Add a short type word beside the icon; colour is the second channel | icons, accessibility |
| g30-09-11 | No file extension inside the icon; composite it at run time where useful | adopt | The extension shows as live text beside the icon | icons, typography |
| g30-09-12 | Do not tailor document icons to one icon theme | leave | outside the desktop-only scope: Nautilus icon themes; this system has one icon set | - |
| g30-09-13 | An application that edits one document kind uses that document's icon | adopt | | icons |
| g30-09-14 | Toolbar icons: head-on view, distinct silhouettes, 24 px normal with a 48 px large print set | adapt | 24 px icons with distinct silhouettes; the large size comes from browser zoom, not a separate set | icons, top-bar |
| g30-09-15 | Use stock icons only for their intended meaning | adopt | One icon, one meaning in the sprite | icons |
| g30-09-16 | Menu icons mirror the toolbar icon at a smaller size | adopt | 16 px menu icons are the same drawing as the 24 px toolbar icon | icons, menu |
| g30-09-17 | Make icons functionally suggestive of the purpose of the program or operation | adopt | | icons |
| g30-09-18 | Make silhouettes distinct (test by blackening all non-transparent areas) | adopt | Check the sprite by filling each icon solid | icons |
| g30-09-19 | Make high contrast, low contrast and large print versions of every icon | leave | outside the desktop-only scope: separate operating-system accessibility icon themes; contrast comes from forced-colours mode and tokens | - |
| g30-09-20 | Design process: draw at 48 px, black and white first, then colour, gradients, shadow; hand-draw 24 px rather than scaling | adapt | Draw each icon on a 24 px grid by hand; check it at 16 px; no gradients or shadows | icons |
| g30-09-21 | Avoid name-suggestive icons (a shell for Nautilus) | adopt | | icons |
| g30-09-22 | No meaningful text in icons | adopt | | icons, accessibility |
| g30-09-23 | Do not rely on information users do not have (logos, mascots as icons) | adopt | | icons |
| g30-09-24 | No extraneous detail; keep minimal elements, legible when small | adopt | | icons |
| g30-09-25 | No body parts in icons | adopt | | icons |
| g30-09-26 | No word-pun icons | adopt | | icons |
| g30-09-27 | No violent or destructive-looking imagery | adopt | | icons |
| g30-09-28 | Every icon has an accessible alternative in high contrast, inverse high contrast and large print themes | adapt | Icons use `currentColor` so forced-colours and zoom work; meaning never depends on the icon alone | icons, accessibility |
| g30-09-29 | High contrast icons: black and white only, thicker borders, simplified metaphor, white outer border | leave | outside the desktop-only scope: separate high-contrast raster icon set | - |
| g30-09-30 | Low contrast icon themes, and the GIMP Levels recipe (Input 100, 1.25, 200; Output 100, 160) | leave | outside the desktop-only scope: deprecated in GNOME 2.22 and an image-editor recipe | - |
