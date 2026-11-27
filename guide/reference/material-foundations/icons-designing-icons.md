---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Icons: Designing icons
source: https://m3.material.io/styles/icons/designing-icons
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [icons]
---

# Icons: Designing icons

> Icons are small symbols to easily identify actions and categories

## Page structure

Designing icons tab of the three-tab Icons page. "On this page": Design principles; Icon sizes and layout; Grid and keyline shapes; Icon metrics. Design principles is three do / don't pairs captioned "check Do" and "close Don't". Sizes and layout uses grid figures at 100% and 1000% scale, live area and padding diagrams, and a Do / Caution / Don't triple. Grid and keyline shapes has the template download, four keyline diagrams each paired with an example icon, and an on-pixel Do / Don't. Icon metrics has a numbered anatomy diagram (six parts), Corners (two spec figures, a Caution and a Don't), Weight and stroke (spec figures, an uncaptioned-verdict good / bad pair), Complex icon shapes (two spec figures, a Do / Don't). No tables, no token widgets.

## Rules, guidance and values

### Design principles

Icons are simple, modern, friendly and sometimes quirky; their small size means each must strictly follow the guidance while keeping essential characteristics.
- Do: simplify icons for clarity and legibility (front view of a boat). Don't: be overly literal; avoid complex icons (boat with sails, mast and flag).
- Do: make icons graphic and bold, with geometric, consistent shapes. Don't: use delicate or loose organic shapes (detailed thumbs-up with contoured fingers).
- Do: use and keep one consistent visual style across a set. Don't: mix styles in one set.

### Icon sizes and layout

- Standard size 24 x 24 dp. Create icons for viewing at 100% scale for pixel accuracy (figures: 24 dp grid at 100% and 1000%).
- Additional optical sizes: 20, 40 and 48 dp. 20 dp is mainly for desktop, dense layouts and small visuals; 40 and 48 dp for display or headline type and larger screens.
- Layout: content stays inside the **live area**, 20 x 20 dp, with 2 dp padding around it. If more visual weight is needed, content may extend into the padding up to the **trim area** (the full 24 dp graphic). Nothing extends outside the trim area.
- Do: content within the 20 x 20 live area with 2 dp padding. Caution: content may extend into the padding for extra visual weight. Don't: no part outside the trim area.

### Grid and keyline shapes

- If none of the over 2,000 library icons fits, design your own; a 24 dp keyline template for Illustrator is offered (Apache 2.0).
- The grid sets consistent, flexible positioning rules; keyline shapes are its foundation and keep proportions consistent across icons.
- Keylines on the 24 dp grid: square 18 x 18 dp (add-chart icon); circle 20 dp diameter (globe); vertical rectangle 20 dp high x 16 dp wide (document); horizontal rectangle 16 dp high x 20 dp wide (envelope).
- Do: position icons "on pixel", integer coordinates. Don't: place on non-integer coordinates.

### Icon metrics

- Anatomy: 1 Corner, 2 Stroke terminal, 3 Counter stroke, 4 Stroke, 5 Counter area, 6 Bounding area.
- Corners: exterior radius 2 dp by default. Outlined style: interior corners square, not rounded. Shapes 2 dp wide or less have no rounded stroke corners. Rounded style: both exterior and interior rounded. Sharp style: both reduced from 2 dp to 0 dp. Caution: overly round corners reduce legibility. Don't: inconsistent corner radii.
- Weight and stroke: recommended stroke 2 dp, the regular weight (400), for curves, angles, interior and exterior strokes. Symbols range thin (100) to bold (700). Stroke terminals are shown trimmed to 45 degrees on an arrowhead; counter strokes are linear 2 dp. Good: consistent stroke weights and squared terminals. Bad: inconsistent weights or rounded terminals.
- Complex shapes: subtle optical corrections may improve legibility, using the same geometric forms without skewing or distorting. Paperclip uses 1.5 dp of the possible 2 dp to fit curves in 24 x 24; the ramen bowl combines 1.5 and 2 dp strokes.
- Do: make icons face forward. Don't: tilt, rotate or make icons look dimensional (isometric building).

## Where Apple's guidance differs

- Margin: Material's live area leaves 2 dp of 24 (about 8%); Apple keeps about 10% (apple-foundations/icons.md#icons-20). Close enough; follow Apple's 10% figure for the 16 px grid.
- Small sizes: Apple asks for fewer, thicker lines and removed detail at small sizes (#icons-17), where Material scales one 24 dp drawing with optical sizes. Follow Apple: the 14 px use gets a simplified drawing where needed.
- Corners: Material's 2 dp exterior radius is replaced by cut corners in this system; Apple has no corner rule.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| icons-designing-icons-01 | Simplify icons for clarity; don't be overly literal or complex. | adopt | | icons |
| icons-designing-icons-02 | Make icons graphic and bold, from geometric consistent shapes; no delicate organic shapes. | adopt | Straight segments and 45-degree angles, the angular set. | icons |
| icons-designing-icons-03 | Keep one consistent style throughout the set; never mix styles. | adopt | One angular sprite set; no third-party icons mixed in. | icons |
| icons-designing-icons-04 | Draw at a standard size for 100% viewing. | adapt | Standard grid 16 x 16 (`viewBox="0 0 16 16"`, `--size-icon` 16 px), drawn for 100%. | icons |
| icons-designing-icons-05 | Offer smaller and larger optical sizes: 20 dp for desktop and dense layouts, 40 / 48 dp beside display type. | adapt | `--size-icon-sm` 14 px beside 12 to 13 px text, `--size-icon` 16 px beside 14 to 16 px text, `--size-icon-lg` 20 px in the top bar; no 40 / 48 px interface icons. | icons |
| icons-designing-icons-06 | Keep content in a live area with padding to the trim edge (20 in 24, 2 dp padding). | adapt | Apple differs (apple-foundations/icons.md#icons-20): follow Apple: about 10% margin, so 14 x 14 live area with about 1 px padding on the 16 grid (1.5 px in theory, whole pixels in practice). | icons |
| icons-designing-icons-07 | Content may extend into the padding for visual weight; never past the trim area. | adopt | Nothing outside the viewBox. | icons |
| icons-designing-icons-08 | Design custom icons from a keyline template when the library lacks one. | adapt | New icons start from an existing `<symbol>` on the 16 grid (apple-foundations/sf-symbols.md#sf-symbols-40). | icons |
| icons-designing-icons-09 | Use keyline shapes (square, circle, vertical and horizontal rectangle) to keep proportions consistent. | adapt | Keylines scaled to 16: square 12 x 12, circle 13 diameter, vertical rectangle 13 x 11, horizontal rectangle 11 x 13 (from 18, 20, 20 x 16, 16 x 20 at 24); circles drawn as octagons in the angular set. | icons |
| icons-designing-icons-10 | Position icons on whole-pixel coordinates. | adopt | Integer or half-pixel coordinates chosen so strokes land on pixels at 16 px. | icons |
| icons-designing-icons-11 | Exterior corners have a 2 dp radius; interior corners square. | leave | Dawid's rule: cut corners: icon corners are square or cut at 45 degrees, never rounded (Material's sharp style, 0 dp). | - |
| icons-designing-icons-12 | Don't round stroke corners on shapes 2 dp wide or less. | adopt | No rounded corners at any width. | icons |
| icons-designing-icons-13 | Avoid overly round corners; they reduce legibility. | adopt | | icons |
| icons-designing-icons-14 | Use consistent corner treatment across the set. | adopt | One corner rule: square, or a 45-degree cut matching `--cut-s` in spirit. | icons, shape |
| icons-designing-icons-15 | Use one regular stroke weight (2 dp at 24, weight 400) for all strokes. | adapt | One regular stroke on the 16 grid (Material's ratio gives about 1.33 px; the design-language seat fixes the value) plus one heavier stroke for semibold labels (apple-foundations/sf-symbols.md#sf-symbols-14). | icons |
| icons-designing-icons-16 | Weights range thin 100 to bold 700. | adapt | Two strokes only, regular and heavy; no thin strokes. | icons |
| icons-designing-icons-17 | Use squared stroke terminals (arrowheads trimmed to 45 degrees); never rounded terminals. | adopt | `stroke-linecap: square` or butt, `stroke-linejoin: miter`. | icons |
| icons-designing-icons-18 | Keep stroke weights consistent within an icon and across the set. | adopt | | icons |
| icons-designing-icons-19 | Use optical corrections (such as a thinner 1.5 dp stroke) for complex shapes, without skewing or distorting. | adapt | A complex icon may thin its stroke by a quarter; Apple differs (apple-foundations/icons.md#icons-17): follow Apple: at 14 px remove detail instead. | icons |
| icons-designing-icons-20 | Icons face forward; never tilted, rotated or dimensional. | adopt | | icons |
