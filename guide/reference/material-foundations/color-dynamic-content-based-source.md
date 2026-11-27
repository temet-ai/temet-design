---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Dynamic color schemes: Content-based source
source: https://m3.material.io/styles/color/dynamic/content-based-source
section: Styles
read: in full
applies_to_desktop: partly
guide_pages: [colour, images]
---

# Dynamic color schemes: Content-based source

> Dynamic color can change a color palette to match user settings, like wallpapers, or in-product content

## Page structure

Third of three tabs. A decorative figure with no alt text above the tabs. "On this page": Design with content-based color; Develop with content-based color. Two intro paragraphs, a two-item "end-users see" list, one tablet screenshot (messaging app) with caption. Design section is five bullets; Develop is one link. No do / don't pairs, tables or token widgets.

## Rules, guidance and values

### Intro

- Content-based colour comes from in-app content: an album thumbnail, a logo, a video preview.
- As with user-generated colour, the image is analysed by quantisation, one colour is chosen as source, and tones are assigned to each role.
- Users see the product (and possibly system UI) take a colour matching on-screen imagery, and a product that looks "smart".

### Design with content-based color

- Apply content colour where it can strengthen brand identity and convey personalisation.
- Examples: a music app takes colour from an album's artwork; a news feed takes colour from a publication to tell brands apart and help navigation.
- In-app content is the source; the scheme applies within a set area: a group of components or one screen.
- Get started with the tokens and roles in Theme Builder; check the preferred scheme is selected when making schemes from images.
- Explore advanced customisations.

### Develop with content-based color

- Link to MDC-Android content-based dynamic colour docs.

## Where Apple's guidance differs

Apple says that with colourful backgrounds or rich content, bar labels stay monochrome or use a well-differentiated accent (apple-foundations/color.md#color-16), and to apply colour sparingly (apple-foundations/color.md#color-15). Material tints controls with the content's colour. Follow Apple: controls stay in the system palette next to rich content.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| color-dynamic-content-based-source-01 | Take a scheme's source colour from in-app imagery by quantisation. | adapt | Apple differs (apple-foundations/color.md#color-16): follow Apple: no colour is taken from images; controls near images keep the hueless greys and magenta accent. | colour, images |
| color-dynamic-content-based-source-02 | Confine any content colour to a set area: a group of components or one screen. | adapt | Colour from content stays inside the content itself (the image, a chart); it never leaks into surrounding chrome. | images, chart |
| color-dynamic-content-based-source-03 | Use colour to tell sources or brands apart in a feed (e.g. per publication). | adapt | Tell items apart with their own image, logo or a label, not a tint of the UI; categorical colour only in charts, from `--chart-1..6`. | images, chart |
| color-dynamic-content-based-source-04 | Assign each role a tone of the source so contrast holds whatever the source. | adapt | Applies to the fixed palette: each accent and status token is a tone chosen for its contrast pair. | colour |
