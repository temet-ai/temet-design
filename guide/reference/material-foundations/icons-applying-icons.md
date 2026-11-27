---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Icons: Applying icons
source: https://m3.material.io/styles/icons/applying-icons
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [icons, accessibility, interaction, nav-item, button]
---

# Icons: Applying icons

> Icons are small symbols to easily identify actions and categories

## Page structure

Applying icons tab of the three-tab Icons page. "On this page": Icon & Material Symbol styles; Customizing Symbols; Using Material Symbols with typography; Accessibility; Localizing icons. Styles has captioned example figures (outlined grid, filled exceptions, rounded vs sharp apps). Customizing Symbols has four axis subsections (Weight, Fill, Grade, Optical sizes) with videos, numbered callouts and Do / Don't / Caution captions. Typography is three Do / Don't pairs. Accessibility has captioned nav-bar figures, a bulleted list and two numbered spec figures (Measurements, Placement). Localizing is a bullet list and two comparison figures. No tables, no token widgets.

## Rules, guidance and values

### Icon & Material Symbol styles

- Material Symbols are the default, in outlined, rounded and sharp; legacy Material Icons remain without variable font features.
- Outlined: stroke and fill for a light, clean style suited to dense UIs; stroke weight can complement or contrast the typography. 2 dp outlined icons stay readable across sizes. Some symbols should stay filled for legibility, such as full-body human icons and proprietary icons. Caption: a lighter stroke mirrors thin lines in the app's typography.
- Rounded: corner radius pairing with heavier type, curved logos or circular elements.
- Sharp: straight-edged corners, crisp and legible at small scales; supports brands not reflected by rounded shapes. Caption: the 0 dp corner radius of the sharp set echoes an app's rectangular details; rounded buttons go with rounded icons.

### Customizing Symbols

Four axes in each style: weight, fill, grade, optical size.
- **Weight**: stroke weight from thin 100 to bold 700; can affect overall size. 400 regular in standard navigation drawers. Don't: use the lightest weight at standard 24 dp; minimum there is 200. Caution: excessive weight at 24 dp. Do: apply weights consistently. Don't: mix weights (navigation rail).
- **Fill**: moves from outlined to filled, 0 to 1 (1 fully filled). Conveys a state transition such as unfilled and filled; with weight, a primary attribute of the look. Video: bottom navigation, filled when selected, unfilled when not.
- **Grade**: affects thickness more finely than weight, with less effect on size. Text fonts may have grade too; match levels (text -25, symbols -25). At grade 0 thickness is unchanged; at negative grade the symbol looks lighter. Grade compensates for **visual bleed**: default 0 for a dark icon on light, -25 for a light icon on dark. Positive grade makes strokes heavier for emphasis, such as an active icon state.
- **Optical size**: 20 to 48 dp. Stroke weight changes as size scales so the image looks the same; optical size adjusts it automatically. Resizing from a 24 dp vector makes large icons too heavy; the axis keeps stroke weight. Four sizes 20, 24, 40, 48 dp. Use 20 dp for dense desktop layouts (a desktop dropdown menu); 40 to 48 dp to highlight primary actions.

### Using Material Symbols with typography

- Symbols often appear beside text; the right set ties the interface together. Match optical weight and size of text and icon.
- Do: same size for symbol and text. Don't: mix sizes (small icon with larger text).
- Do: same optical weight. Don't: different optical weights.
- Do: shift the symbol's baseline down about 11.5% of the text size. Don't: put symbol and text on the same baseline.

### Accessibility

- Icons with label text: labels give short meaningful descriptions for abstract symbols, especially in navigation. Use caution showing icons without labels; meaning must always be unambiguous and accessible. Labels may be omitted only where reduced visual impact is necessary.
- Small icons: symbols scale without loss of fidelity. Simple symbols (rating stars) can stand alone at any size if identifiable. Below 20 dp, other symbols need a text label: complex icons (detailed or multi-part) and icons for key actions.
- Target size: space around icons for legibility and interaction. 24 dp symbols get a 48 dp target by default. With mouse and keyboard as primary input, measurements may condense: a 20 dp symbol can use a 40 dp target.

### Localizing icons

- Test icons across age groups, cultures and languages.
- Use labels when icons are abstract.
- Navigation items must have labels.
- Consider tech knowledge: heavy internet users read icons differently from light users.
- Translate icons for local markets (cart, bag or basket for checkout).
- Colour carries cultural meaning (white: purity in the west, mourning in some eastern cultures); symbols too (owls: wisdom in many western cultures, bad omen in some eastern). Some locales use red as a warning colour, others green.

## Where Apple's guidance differs

- Target size: Material's 48 dp (40 dp on desktop) is larger than Apple's macOS 28 x 28 default with 20 x 20 minimum (apple-foundations/accessibility.md#accessibility-17). Follow Apple: the system's 28 px minimum target.
- Alignment to text: Material shifts the icon baseline down about 11.5%; Apple sizes and aligns symbols to the font's cap height (apple-foundations/sf-symbols.md#sf-symbols-15, apple-foundations/typography.md#typography-12). Follow Apple: centre icons on the cap height.
- Grade for dark backgrounds: no Apple counterpart; dark theme only.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| icons-applying-icons-01 | Use one icon style family as the default set. | adapt | The angular sprite set is the only set. | icons |
| icons-applying-icons-02 | Outlined style for light, clean, dense UIs, its stroke matched to the typography. | adapt | Outline is the default variant (apple-foundations/sf-symbols.md#sf-symbols-19); stroke matched to Archivo at the adjacent weight. | icons |
| icons-applying-icons-03 | Keep some symbols filled for legibility (full-body figures, proprietary marks). | adopt | Person and brand marks may be solid shapes. | icons |
| icons-applying-icons-04 | Rounded style to match curved brands and rounded components. | leave | Dawid's rule: cut corners | - |
| icons-applying-icons-05 | Sharp style, straight-edged and legible at small sizes, echoing rectangular design. | adapt | The angular set is sharp-style, with 45-degree cuts echoing `--cut-s/m/l`. | icons, shape |
| icons-applying-icons-06 | Don't use the lightest weight at standard size; minimum 200. | adapt | No thin strokes: regular stroke is the lightest. | icons |
| icons-applying-icons-07 | Avoid excessive weight at standard size. | adopt | Heavy stroke only beside 600+ labels. | icons |
| icons-applying-icons-08 | Apply icon weights consistently; don't mix weights in one group. | adopt | Every icon in a nav bar, toolbar or menu uses the same stroke. | icons, nav-bar, menu |
| icons-applying-icons-09 | Use fill to show state, filled for selected, unfilled otherwise. | adopt | Selected nav items and toggles use the filled variant, plus weight or background, never fill alone (apple-foundations/sf-symbols.md#sf-symbols-18). | icons, nav-item, interaction |
| icons-applying-icons-10 | Match icon grade to text grade. | adapt | No grade axis; stroke tokens matched to text weight instead. | icons |
| icons-applying-icons-11 | Grade -25 for light icons on dark backgrounds to offset visual bleed. | adapt | The only light-on-dark place is the inverse surface (tooltip, toast). The sprite has no grade axis, so icons there keep the set's stroke; the icons page shows one on the inverse surface and checks it reads no heavier than on light. | icons, surface |
| icons-applying-icons-12 | Positive grade to emphasise an active icon. | adapt | Active icons use the heavier stroke or filled variant. | icons, interaction |
| icons-applying-icons-13 | Use optical sizes so stroke stays visually consistent as size changes; don't scale one vector. | adapt | Stroke width set per size token so 14, 16 and 20 px icons look equally heavy; simplified 14 px drawings where needed (apple-foundations/icons.md#icons-17). | icons |
| icons-applying-icons-14 | Use the small (20 dp) optical size for dense desktop layouts. | adapt | `--size-icon-sm` 14 px in compact rows, `--size-icon` 16 px by default. | icons, layout |
| icons-applying-icons-15 | Use large (40 to 48 dp) icons to highlight primary actions. | adapt | Emphasis comes from the button, not a bigger icon; largest interface icon is `--size-icon-lg` 20 px in the top bar. | icons, button |
| icons-applying-icons-16 | Match icon size to text size. | adapt | Icon size by text: 14 beside 12 to 13 px text, 16 beside 14 to 16 px, 20 in the top bar; gap 8 px (`--s2`). | icons |
| icons-applying-icons-17 | Match icon optical weight to text weight. | adopt | | icons, text-styles |
| icons-applying-icons-18 | Shift the icon baseline down about 11.5% of text size; don't share the text baseline. | adapt | Apple differs (apple-foundations/sf-symbols.md#sf-symbols-15): follow Apple: centre the icon on the text's cap height (flex `align-items: center` on the line box, nudged to cap height). | icons |
| icons-applying-icons-19 | Give abstract icons a text label, especially in navigation. | adopt | Nav items always have labels. | icons, nav-item |
| icons-applying-icons-20 | Use icons without labels only when meaning is unambiguous and reduced visual impact is needed. | adapt | Icon-only buttons only for universal actions (close, more, search) and always with `aria-label` and a tooltip; an icon that acts has a label. | icons, button, tooltip, accessibility |
| icons-applying-icons-21 | Simple symbols (rating stars) may stand alone at any size if identifiable. | adopt | | icons |
| icons-applying-icons-22 | Below 20 dp, complex icons and key-action icons need a text label. | adapt | All interface icons are below 20 px except the top bar, so complex and key-action icons always carry a word. | icons |
| icons-applying-icons-23 | Give icons enough surrounding space for legibility and interaction. | adopt | | icons, interaction |
| icons-applying-icons-24 | Targets 48 dp for 24 dp icons; 40 dp for 20 dp icons with mouse and keyboard. | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-17): follow Apple: minimum target 28 px, default control 32 px, never under 20 px. | interaction, button |
| icons-applying-icons-25 | Test icons across age groups, cultures and languages. | adopt | | icons |
| icons-applying-icons-26 | Navigation items must have labels. | adopt | | nav-item, nav-bar |
| icons-applying-icons-27 | Consider users' tech knowledge when choosing icons. | adopt | | icons |
| icons-applying-icons-28 | Translate icon metaphors for local markets. | adopt | | icons |
| icons-applying-icons-29 | Consider cultural meaning of colours and symbols. | adapt | Status meaning never rests on colour: icon, word and colour together (Dawid's rule: status always icon plus word plus colour). | icons, status-label, colour |
