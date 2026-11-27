---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Shape: Corner radius scale
source: https://m3.material.io/styles/shape/corner-radius-scale
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [shape, card, button, menu, images]
---

# Shape: Corner radius scale

> The M3 shape system includes original shapes, a corner radius scale, and built-in shape morphing

## Page structure

Second of three tabs. "On this page": Shape tokens (with sub-heading Corner radius scale); Symmetry; Customizing shapes (sub-headings Style changes; Component changes; Adjust for optical roundness; Using the shape library). The Shape tokens section holds an unreadable token widget ("Close"). Figures: a shape range illustration; the 10-style scale; an M2 / M3 comparison pair, each captioned; a symmetry figure; a numbered three-part optical-roundness diagram; videos for style, component and cut changes. Do / don't: one Caution (video, "Caution" plus sentence), two Do figures (carousel), one Do / Don't pair (nested radii). No tables in the text.

## Rules, guidance and values

### Intro

Material components use a corner radius scale for every rectangular shape (buttons, carousels, dialogs). The scale makes both uniform and asymmetric shapes.

### Shape tokens

There are shape corner tokens for all corners and corner-value tokens for single corners. Values (the page widget was not readable; these come from Google's published token file, https://github.com/material-components/material-web/blob/main/tokens/versions/latest/sass/_md-sys-shape.scss, via https://github.com/material-components/material-web/tree/main/tokens/versions/latest/sass):

- corner-none 0 px; corner-extra-small 4 px; corner-small 8 px; corner-medium 12 px; corner-large 16 px; corner-large-increased 20 px; corner-extra-large 28 px; corner-extra-large-increased 32 px; corner-extra-extra-large 48 px; corner-full 9999 px.
- Partial corners: corner-extra-small-top 4 4 0 0; corner-large-top 16 16 0 0; corner-large-start 16 0 0 16; corner-large-end 0 16 16 0; corner-extra-large-top 28 28 0 0.
- corner-value-* tokens repeat the single values: none 0, extra-small 4, small 8, medium 12, large 16, large-increased 20, extra-large 28, extra-large-increased 32, extra-extra-large 48.

#### Corner radius scale

A size-based scale of ten styles, assigned to components by the roundness wanted: 1 None 0 dp; 2 Extra small 4 dp; 3 Small 8 dp; 4 Medium 12 dp; 5 Large 16 dp; 6 Large increased 20 dp; 7 Extra large 28 dp; 8 Extra large increased 32 dp; 9 Extra extra large 48 dp; 10 Full (fully rounded). Steps are named for the amount of roundness. Comparison: "M2: Three-level shape scale based on the size of the component container"; "M3: Ten-level shape scale based on the roundedness of shape corners".

### Symmetry

Shapes may be symmetric (all corners equal) or asymmetric (different corners); both use the same 10-step scale. Asymmetric shapes are used where items are closely grouped (menus, split buttons): these are inner corners. Inner-corner component tokens always map to single-corner shape tokens.

### Customizing shapes

Products should generally use the M3 styles consistently, but customization is sometimes needed and even encouraged for hero moments or custom components, at style or component level.

#### Style changes

A style such as medium can be set to another size; every component mapped to it changes unless overridden. Video: changing medium changes cards and small FABs.

#### Component changes

A single component can be remapped to another style. Buttons map to full by default; for less roundness remap to small or medium. Video: remapping applies to that component everywhere.

The style family can change from rounded to cut, making the corner a straight line. Add extra padding so content is not clipped in dense components: a large cut on a card clips content and images more than a rounded corner of the same size. Caution: "Be careful not to apply large or full corners to information-dense components, such as cards".

Do: "Shapes can be intentionally rounder to add more visual variety" (carousel with rounded images). Do: "Add unexpected moments by switching between square and fully rounded shapes".

#### Adjust for optical roundness

When nesting rounded objects, do not use the same radius for both; make them proportional: outer radius − padding = inner radius (example 48 − 14 = 34 dp). Diagram: 1 padding, 2 outer radius, 3 inner radius. Do: "Use different corner radii values for nested components so they have optical roundness". Don't: "Avoid using the same corner radius value for nested objects".

#### Using the shape library

Use the shape library for mostly visual elements; avoid unconventional shapes on text-heavy containers; use them sparingly for emphasis and delight. Figure: unexpected shapes in a carousel.

## Where Apple's guidance differs

No Apple counterpart on this topic.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| shape-corner-radius-scale-01 | Define every rectangular shape from one corner scale of tokens. | adapt | One cut scale: --cut-s 5 px, --cut-m 9 px, --cut-l 14 px, applied at top left and bottom right; components use the token, never a literal. | shape |
| shape-corner-radius-scale-02 | Have tokens for all corners and per-corner value tokens. | adapt | --cut-* sets the size; the cut-corner class applies it to top left and bottom right only. | shape |
| shape-corner-radius-scale-03 | None = 0 dp. | adopt | Square: used where two frames meet (bars, table cells, joined controls). | shape |
| shape-corner-radius-scale-04 | Extra small = 4 dp. | leave | Dawid's rule: cut corners: role taken by --cut-s (5 px) on small items such as chips, tags, small controls. | shape |
| shape-corner-radius-scale-05 | Small = 8 dp. | leave | Dawid's rule: cut corners: role taken by --cut-s (5 px) on buttons, fields, menus. | shape |
| shape-corner-radius-scale-06 | Medium = 12 dp. | leave | Dawid's rule: cut corners: role taken by --cut-m (9 px) on cards, popovers. | shape |
| shape-corner-radius-scale-07 | Large = 16 dp. | leave | Dawid's rule: cut corners: role taken by --cut-m (9 px) on panels and large cards. | shape |
| shape-corner-radius-scale-08 | Large increased = 20 dp. | leave | Dawid's rule: cut corners: role taken by --cut-l (14 px). | shape |
| shape-corner-radius-scale-09 | Extra large = 28 dp. | leave | Dawid's rule: cut corners: role taken by --cut-l (14 px) on dialogs. | shape |
| shape-corner-radius-scale-10 | Extra large increased = 32 dp. | leave | Dawid's rule: cut corners: role taken by --cut-l (14 px). | shape |
| shape-corner-radius-scale-11 | Extra extra large = 48 dp. | leave | Dawid's rule: cut corners: role taken by --cut-l (14 px), the largest cut; hero frames only. | shape |
| shape-corner-radius-scale-12 | Full = fully rounded corners. | leave | Dawid's rule: no pills or fully rounded shapes. | - |
| shape-corner-radius-scale-13 | Assign a scale step to each component by the shape wanted. | adapt | Each component page names its cut token (size of cut follows size of frame). | shape, button, card, popover-dialog |
| shape-corner-radius-scale-14 | Shapes may be symmetric or asymmetric, from the same scale. | adapt | Always asymmetric: cut top left and bottom right, square top right and bottom left. | shape |
| shape-corner-radius-scale-15 | Closely grouped items (menus, split buttons) use inner corners mapped to single-corner tokens. | adapt | In a joined group (segmented control, split button) only the group's outer top left and bottom right are cut; inner corners are square. | shape, button |
| shape-corner-radius-scale-16 | Use the scale consistently; customize only for hero moments or custom components. | adopt | | shape |
| shape-corner-radius-scale-17 | Changing a style's size changes every component mapped to it unless overridden. | adopt | Changing --cut-m changes every frame that uses it. | shape |
| shape-corner-radius-scale-18 | A component can be remapped to a different style. | adopt | A component's cut is set by its own token reference, changed in one place. | shape |
| shape-corner-radius-scale-19 | The style family can be cut instead of rounded. | adopt | The system's family is cut, throughout. | shape |
| shape-corner-radius-scale-20 | With cut corners, add padding so content and images are not clipped in dense components. | adopt | Padding inside a cut frame is at least the cut size; text never enters the cut triangle. | shape, card, surface |
| shape-corner-radius-scale-21 | Caution: do not put large or full corners on information-dense components such as cards. | adapt | Dense items (table cards, list cards) take --cut-s or --cut-m, never --cut-l. | shape, card |
| shape-corner-radius-scale-22 | Do: make shapes rounder for visual variety; switch between square and fully rounded shapes for surprise. | leave | Dawid's rule: no pills or fully rounded shapes. | - |
| shape-corner-radius-scale-23 | Nested shapes must not share the same corner size; inner = outer − padding. | adapt | A nested frame takes a smaller cut than its parent (--cut-l → --cut-m → --cut-s), or square when padding exceeds the outer cut. | shape |
| shape-corner-radius-scale-24 | Do / don't: different radii for nested components; not the same radius. | adapt | Shown as a do / don't pair with nested cuts on the shape page. | shape |
| shape-corner-radius-scale-25 | Use library shapes for mostly visual elements, sparingly, never on text-heavy containers. | adopt | Text containers keep the plain cut rectangle. | shape, images |
