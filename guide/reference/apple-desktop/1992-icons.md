---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Macintosh Human Interface Guidelines (1992): Icons"
document: "Macintosh Human Interface Guidelines (1992)"
source: https://aresluna.org/ui-style-guides/Apple%20historic/Macintosh%20Human%20Interface%20Guidelines%20%281992%29.pdf
pdf_pages: "247-280"
printed_pages: "223-256"
chapters: [Icons]
read: in full
guide_pages: [icons, writing, accessibility, elevation, interaction, colour, chart]
---

# Macintosh Human Interface Guidelines (1992): Icons

## Chapter structure

Chapter 8 runs from why icons work and their limits, through design guidelines, the Finder icon family, an icon
design process, black-and-white and colour icons (the 34-colour Apple icon set, degradation, selection, labelling,
anti-aliasing), small icons, and the default shapes of each kind of Finder icon (application, document, stationery,
query, edition, preferences, extension, control panel, movable resources, keyboard). Figures are enlarged pixel icons,
many in good and bad pairs ("A logical and an illogical metaphor", "Avoid text in icons", "Inconsistent light
sources", "Examples of bad application icons"). Two tables: 8-1, which icon a monitor of each bit depth shows for each
set supplied; 8-2, pattern substitutions for flag colours (its body is a picture, read from the page image of PDF 278). The design
process is a numbered seven-step list. PDF page 280 is blank.

## Rules

### Icons

#### Introduction

- Icons represent objects (documents, storage media, folders, applications, the Trash). They look like their
  real-world counterparts whenever possible. People select, open, move, copy and throw them away.

#### Why Icons Work

- People recognise pictures faster than words (traffic signs). Symbols cross language barriers and take less space.
- Symbols are easier to recognise across systems than keyboard commands (a mailbox versus Control-M, -P, -S).
- Icons give direct access: users see, open and group items instead of remembering file names.

#### Limitations of Icons

- An icon needs context to communicate (a circle is a baseball only beside a batter).
- Nouns are easy to draw; actions are hard. Represent an action with an icon plus text.
- Icons with label text are always more effective than text or icons alone.
- Sometimes text is better than an unclear icon (error messages in dialogs).

#### Designing Effective Icons

- Icons must work in the Macintosh context: the office and desktop metaphor; diverge from it as little as possible.

#### Use Appropriate Metaphors

- Choose a metaphor people already use for the job (a folder for documents, not a kitchen canister).

#### Think About Worldwide Compatibility

- Make icons localizable or universally understood (a post box for British mail; the document icon is universal).
- Don't be gratuitously cute; humour does not translate. No inside jokes or code-name pictures in a shipped product.
- Symbols and colloquial language are culture dependent and may insult.

#### Avoid Text in Icons

- Avoid text inside icons: it confuses and cannot be localized.
- Label icons so users recognise them and so they can be read to a person with a visual disability. Every shipped
  icon has a name; users can rename it.

#### Design for the Macintosh Display

- Icons must look good at the display resolution: use straight lines and 45-degree angles; curves and other angles
  look jagged.
- Three-dimensional effects need shading that black-and-white monitors show badly; if used, have a professional
  visual designer do them.

#### Use a Consistent Light Source

- Light comes from the upper-left corner; drop shadows fall lower right. Use the light source consistently
  throughout the interface.

#### Optimize for Your Target Display

- Optimize for the display the icon is most often seen on (pick from the 4-bit palette for a 4-bit game rather than
  scaling down from 8-bit).

#### Maintain a Consistent Visual Appearance in an Icon Family

- All members of a family are closely related; colour versions resemble black-and-white ones; the icon looks the
  same across bit depths and monitors.
- Design the large (32 by 32 pixel) icon first, then adapt to the small one; drop inessential details but don't
  make it look significantly different.

#### Use Icon Elements Consistently

- Don't change an existing shape for an element (folders, documents, the Macintosh). People read meaning into
  different shapes. Users learn elements that are used consistently.

#### The Finder Icon Family

- A family is large (32 by 32) and small (16 by 16) icons, each in 1-bit, 4-bit and 8-bit colour, plus a mask for
  each size.
- 32 by 32 icons appear on the desktop and in "by Icon" views; 16 by 16 appears as the Application menu title, in
  that menu and in "by Small Icon" views.
- A suite is all the families a product ships (documents, preferences, stationery ...).
- A monitor shows the highest-quality icon it can (Table 8-1):

| Icon set provided | 8-bit monitor shows | 4-bit monitor shows | Black-and-white monitor shows |
|---|---|---|---|
| 8-bit, 4-bit, black-and-white | 8-bit icon | 4-bit icon | Black-and-white icon |
| 8-bit, black-and-white | 8-bit icon | Black-and-white icon | Black-and-white icon |
| 4-bit, black-and-white | 4-bit icon | 4-bit icon | Black-and-white icon |
| Black-and-white | Black-and-white icon | Black-and-white icon | Black-and-white icon |

- Bundle resource detail is in Inside Macintosh (one line).

#### An Icon Design Process

- No icon in a family is designed in isolation; the basic design must work at every size and depth; iterate.
- Hardware icons resemble the hardware; desktop entities resemble their physical counterparts.
- Conceptual entities: show the software's function; explain the idea to a non-computer user and mine the analogies.
- An icon based on a product name may not localize and the name may come late.
- An icon may look like the window it opens, if that window is distinct, but not every icon may look like a
  miniature window.
- Represent functions by objects (nouns), not actions: delete is a trash can.
- Weigh each idea against the audience before choosing.
- Steps: 1. design the black-and-white 32 by 32 icon; 2. colorize in 8-bit from the Apple icon colours; 3. translate
  to 4-bit (swap 8-bit colours if needed; dither two colours for a new one); 4. create the mask; 5. create matching
  16 by 16 versions in all three depths; 6. view the family on different desktop backgrounds and with selection and
  labelling; 7. usability-test that the audience understands the icons, doesn't confuse them with others and sees
  them as a family. ResEdit helps with steps 3, 4 and 6.

#### Black-and-White Icons

- Use a one-black-pixel outline as the border. Use few black pixels so the inverted, selected icon looks clearly
  different. Too much black or 50 percent gray makes selection hard to see.

#### Color Icons

- Don't make the colour icon substantially different from the black-and-white one. Keep the one-pixel black outline
  and black lines; fill with colour. A coloured or gray outline makes the icon less distinct.
- Users change the desktop colour and pattern; check icons against several backgrounds.

#### The Apple Icon Color Set

- 34 of the standard 256 colours are used for system icons. They are subtle, to avoid a "circus" effect; too many
  similar colours hide what is important.
- Ramps of the base colours give shading; light colours are for large areas; the Apple logo colours are bright and
  are to be used sparingly. Dithering two colours gives more.
- A limited set makes the at least 120 system icons look like they belong together: "In a design scheme that is so
  large, fewer colors look better."

#### Degradation of the Color Set Across Monitors

- If colours cannot be matched the system falls back to 4-bit, then black and white, and won't substitute colours
  that are not visually close. Use colours outside the 34 for detail, not essential parts of windows or icons.

#### Selection Mechanism for Color Icons

- A selected colour icon darkens; a black-and-white icon turns gray on a colour monitor and inverts on a
  black-and-white one. Use light colours for large areas so selection is visible. Only the 34 colours darken.

#### Color Labeling Mechanism for Color Icons

- Labelling tints icons toward the user's label colour; only the 34 colours tint, so other colours will not look
  labelled.

#### Anti-Aliasing

- Smooth jagged edges by colouring pixels where the outline breaks. Don't add pixels or shadows to the outline shape,
  because one mask serves each size. Too much makes icons fuzzy; the desktop relies on crisp icons; gray outlines
  look fuzzy and users may think their eyes or display are at fault.

#### Small Icons

- Without a 16 by 16 icon the Finder shrinks the large one, often into black blobs. Provide it.
- Preserve as many elements as possible; remove pixels to reduce clutter but keep significant elements.
- Check the small icon by designing a large one from it; if the result differs, redesign. Consult a graphic
  designer if unsure.

#### Default and Custom Icons

- Without custom icons the Finder shows defaults; preferences files and control panels have none, so supply them.
- Related icons look related; each family type looks like a class of objects (all documents look like documents);
  a product's suite shares a common appearance.

#### Application Icons

- The default is a tilted document page with a hand. A custom one keeps the page or the hand and adds graphics that
  say what the application does; a company logo is allowed but limiting. Don't design one unrelated to the basic
  shape.

#### Document Icons

- A page with a turned-down upper-right corner. Customize with the application's graphic or the content type;
  company identification is allowed. Don't change the shape unless the document is fundamentally different (a
  HyperCard stack).
- Conventions: text documents use broken lines; page layout a filled rectangle plus broken lines; graphics use shapes
  or tools; 'PICT' files a circle, a square and a triangle.

#### Stationery Pad Icons

- A page with the lower-right corner turned up and a second page behind; otherwise it looks just like the document
  icon.

#### Query Document Icons

- A document page with a database element at lower right; keep the outline and the volume symbol.

#### Edition Icons

- A horizontal rectangle with a double-dotted line; customize the graphic inside and keep both.

#### Preferences Icons

- Supply one for any preferences file; often a document icon with radio buttons, checkboxes or sliders on it.

#### Extension Icons

- A puzzle piece, any orientation; add a graphic. Chooser extension icons look like the device.

#### Control Panel Icons

- A square with a slider, horizontal or vertical; add a graphic.

#### Movable Resource Icons

- Fonts, keyboard layouts and sounds use a reversed document icon. TrueType fonts show a character in three sizes;
  bitmapped fonts one. Opening a font shows a sample; opening a sound plays it (speaker symbol).

#### Keyboard Icons

- Supply a 16 by 16 icon in 1-bit and 4-bit for a keyboard layout or input method; the system supplies a default.
- Use a solid symbol for a script region (diamond for Roman) and the flag of a country or province for a layout used
  mainly there, in the flag's colours. A superscript diamond marks a QWERTY transliteration.
- Black-and-white flags use black and 50 percent gray; use the pattern substitutions of Table 8-2. The table's values
  were read from the page image (PDF page 278):

| Color | Pattern in the black-and-white icon |
|---|---|
| Black or blue | Black (solid) |
| Red | 50 percent gray (a fine checkerboard of black and white pixels) |
| Light blue | 25 percent gray (one black pixel in four, a light dot screen) |
| Green | Diagonal stripes (black lines running from lower left to upper right) |
| White or yellow | White (empty) |

- Figure 8-47 (PDF 277) shows script icons (Arabic crescent, Hebrew star, Hungarian, Japanese input method, Korean,
  Roman diamond, Thai, Traditional Chinese) and flags (Finland, Germany, Great Britain, Greece, Portugal, Russia,
  Turkey, United States), each in colour and black and white. Figure 8-48 (PDF 278) adds indicators: a small diamond
  for a transliteration (Arabic transliterated), a mark under the flag for a variant (Belgium comma or period decimal
  separator; Swiss French, German, Italian), the flag with a U.S. flag for "U.S. modified" (Hungarian, Portugal,
  Turkey), and a "6" for U.S. System 6.
- Figure 8-49 (PDF 279) enlarges Portugal, Russia, France and Great Britain at 16 by 16 pixel scale beside their
  black-and-white versions with the substitutions applied (France: black, white, 50 percent gray; Russia: white,
  black, 50 percent gray).

## What still holds

- Icons with labels beat either alone; actions especially need a label.
- Prefer text to an unclear icon.
- Use metaphors people already use; represent functions by objects.
- No text in icons; every icon has a name for screen readers.
- No cute, joke or code-name icons; consider other cultures.
- Use an element's shape consistently; different shapes imply different meanings.
- Design icons as a family that survives every size; check the small one carries the large one's key parts.
- Use a small colour set so icons look like they belong together; keep strong outlines and crisp edges.
- Test icons with users for understanding and confusion.
- Not taken: 1-bit, 4-bit and 8-bit families, masks, dithering, 45-degree pixel rules, the upper-left light source
  and drop shadows, the 34-colour palette, Finder file-type shapes.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1992-icons-01 | Icons look like their real-world counterparts whenever possible | adapt | The system's icons are simplified line symbols that keep the recognisable object (reference/apple-foundations/icons.md) | icons |
| 1992-icons-02 | Pictures are recognised faster than words and cross language barriers | adopt | | icons |
| 1992-icons-03 | Symbols are easier to recognise than keyboard commands | adopt | | icons |
| 1992-icons-04 | An icon needs context to communicate | adopt | | icons |
| 1992-icons-05 | Nouns are easy to draw, actions hard; pair an action icon with text | adopt | An icon that acts has a label | icons |
| 1992-icons-06 | Icons with labels are more effective than text or icons alone | adopt | | icons, writing |
| 1992-icons-07 | Use text instead of an unclear icon | adopt | | icons, writing |
| 1992-icons-08 | Icons fit the platform's metaphor and diverge from it little | adapt | Icons fit the system's set and drawing rules | icons |
| 1992-icons-09 | Choose a metaphor people already use for the job (folder, not canister) | adopt | | icons |
| 1992-icons-10 | Make icons localizable or universally understood | adopt | | icons |
| 1992-icons-11 | Don't make icons gratuitously cute; humour doesn't translate | adopt | | icons |
| 1992-icons-12 | No inside jokes or code-name pictures in shipped icons | adopt | | icons |
| 1992-icons-13 | Symbols are culture dependent; check they don't offend | adopt | | icons |
| 1992-icons-14 | Avoid text inside icons | adopt | | icons |
| 1992-icons-15 | Every icon has a name that can be read to a person with a visual disability | adopt | Icon-only controls carry an accessible name | icons, accessibility |
| 1992-icons-16 | Use straight lines and 45-degree angles; curves look jagged | leave | superseded by the current HIG: reference/apple-foundations/icons.md; vector icons render smoothly at any angle | icons |
| 1992-icons-17 | Three-dimensional icon effects only from a professional designer | leave | superseded by the current HIG: reference/apple-foundations/icons.md; interface icons are flat line symbols | icons |
| 1992-icons-18 | Light comes from the upper left; shadows fall lower right, consistently | adapt | The principle of one consistent light direction holds for the elevation shadows; icons carry no shadows | elevation |
| 1992-icons-19 | Optimize for the display the icon is most often seen on | adapt | Draw for the 1440 px desktop and its sizes (14, 16, 20 px) | icons |
| 1992-icons-20 | All members of an icon family look closely related | adopt | One drawing style for the whole set | icons |
| 1992-icons-21 | Colour versions resemble black-and-white versions; icons look the same across displays | leave | outside the desktop-only scope; bit-depth variants are not drawn | icons |
| 1992-icons-22 | Design the large icon first, then adapt to the small; don't make the small one look different | adapt | Draw on the 16 px grid and check each icon at 14 and 20 px keeps its key parts | icons |
| 1992-icons-23 | Don't change an existing shape for a standard element; people read meaning into new shapes | adopt | One icon per meaning across the system | icons |
| 1992-icons-24 | Supply a family of 32 and 16 px icons in three bit depths plus masks | leave | outside the desktop-only scope; Finder resources | icons |
| 1992-icons-25 | Monitors show the best icon they can (Table 8-1) | leave | outside the desktop-only scope | icons |
| 1992-icons-26 | A product's suite of icons shares a common appearance | adopt | | icons |
| 1992-icons-27 | No icon is designed in isolation; the design must work at every size; iterate | adopt | | icons |
| 1992-icons-28 | Hardware icons resemble the hardware; desktop entities their physical counterparts | adopt | | icons |
| 1992-icons-29 | For a concept, show the function; explain it to a non-user and draw from the analogies | adopt | | icons |
| 1992-icons-30 | Don't base an icon on a product name, which may not localize | adopt | | icons |
| 1992-icons-31 | An icon may resemble the window it opens, but not every icon a miniature window | adopt | | icons |
| 1992-icons-32 | Represent functions by objects, not actions (trash can for delete) | adopt | | icons |
| 1992-icons-33 | Weigh each image against the audience before choosing | adopt | | icons |
| 1992-icons-34 | Process: black and white first, colorize, translate to 4-bit, mask, small versions | leave | outside the desktop-only scope; bitmap production steps | icons |
| 1992-icons-35 | View icons on different backgrounds and with selection to check they still read | adapt | Check each icon in rest, hover, selected and disabled rows and on every surface | icons, interaction |
| 1992-icons-36 | Usability-test icons for understanding, confusion with others and family likeness | adopt | | icons |
| 1992-icons-37 | One-pixel black outline; few black pixels so selection by inversion is visible | adapt | Icons are 1.5 px line drawings; selection is shown by the row, not by inverting the icon | icons, interaction |
| 1992-icons-38 | Keep the black outline in colour icons; coloured or gray outlines are less distinct | adapt | Icon colour is the text colour (icons page); strong single-colour strokes | icons, colour |
| 1992-icons-39 | Icons must read on any background the user chooses | adopt | | icons |
| 1992-icons-40 | Use a small, subtle colour set to avoid a "circus" effect | adopt | | colour |
| 1992-icons-41 | Light colours for large areas; bright brand colours sparingly | adopt | | colour |
| 1992-icons-42 | Fewer colours make a large icon set look like it belongs together | adopt | Icons take the text colour | icons, colour |
| 1992-icons-43 | Use the 34 Apple icon colours | leave | superseded by the current HIG: reference/apple-foundations/color.md | colour |
| 1992-icons-44 | Use colours outside the set only for detail, not essential parts | adopt | | colour |
| 1992-icons-45 | A selected colour icon darkens; only the 34 colours darken | leave | outside the desktop-only scope; Finder mechanism | interaction |
| 1992-icons-46 | Label colours tint icons; only the 34 colours tint | leave | outside the desktop-only scope; Finder labels | icons |
| 1992-icons-47 | Anti-alias jagged edges without changing the outline shape | leave | superseded by the current HIG: reference/apple-foundations/icons.md; vector rendering | icons |
| 1992-icons-48 | Keep icons crisp; fuzzy edges make users think their display is wrong | adopt | Strokes sit on the pixel grid at the icon sizes | icons |
| 1992-icons-49 | Provide a hand-tuned small icon rather than a scaled-down large one | adopt | | icons |
| 1992-icons-50 | Small icons keep the significant elements; remove only clutter | adopt | | icons |
| 1992-icons-51 | Check a small icon by drawing a large one from it | adopt | | icons |
| 1992-icons-52 | Related icons look related; each family type looks like a class of objects | adopt | | icons |
| 1992-icons-53 | Application icons use a tilted page and a hand; custom ones keep one of them | leave | outside the desktop-only scope; Finder application icons | icons |
| 1992-icons-54 | Document, stationery, query, edition, preferences, extension, control panel and movable resource icon shapes | leave | outside the desktop-only scope; Finder file types | icons |
| 1992-icons-55 | Document type conventions: broken lines for text, shapes for graphics | adapt | File-type icons in lists keep one shape per type with a distinguishing mark | icons |
| 1992-icons-56 | A company logo in an icon is allowed but limiting | adopt | | icons |
| 1992-icons-57 | Keyboard layout icons: solid script symbols or flags in their colours | leave | outside the desktop-only scope; OS keyboard menu | icons |
| 1992-icons-58 | Black-and-white flags use black and 50 percent gray with the Table 8-2 substitutions (black or blue to black, red to 50 percent gray, light blue to 25 percent gray, green to diagonal stripes, white or yellow to white) | leave | outside the desktop-only scope; bitmap keyboard icons | icons |
| 1992-icons-59 | Colours that would merge without colour are told apart by a distinct pattern or fill (Table 8-2) | adapt | The principle holds for charts: series differ by marker shape or line style as well as colour | chart, accessibility |
| 1992-icons-60 | Mark a variant of an icon with a small added indicator rather than a new icon (Figure 8-48) | adopt | | icons |
