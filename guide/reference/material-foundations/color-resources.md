---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Color resources
source: https://m3.material.io/styles/color/resources
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [colour, accessibility]
---

# Color resources

> Use color tools and tutorials to quickly create and apply color palettes

## Page structure

A short page with no tabs. "On this page": Tutorials and codelabs. It opens with an H3 "Material Theme
Builder" (two short paragraphs, a link, one captioned screenshot of the Figma plugin over a scheme diagram),
then the H2 list of four links with one-line descriptions. No do / don't pairs, tables or token widgets.

## Rules, guidance and values

### Material Theme Builder

A Figma plugin that emulates dynamic colour extraction and builds custom tonal schemes. It produces a full
tonal scheme, contrast checking and tokens. Screenshot caption: "Material Theme Builder lets you create color
schemes and apply them to your designs."

### Tutorials and codelabs

- Visualizing dynamic color in your app: applying user-generated colour.
- Designing with accessible colors: how colour relates to accessibility and contrast guidelines.
- Customizing Material color: building a custom theme in Theme Builder and applying it to Figma mock-ups.
- Build a Material color scheme (Figma community file): making an M3 scheme with the roles Material Components
  use.

## Where Apple's guidance differs

No Apple counterpart on this topic.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| color-resources-01 | Generate the scheme, its contrast checks and its tokens from one tool, so design and code share the same values. | adapt | The `:root` block of `tokens-components.css` is the single source; the guide's build reads token values from it and its checks test contrast of token pairs (design-guide-review's colour-blind check). | colour, accessibility |
| color-resources-02 | Check contrast as part of building the scheme, not afterwards. | adopt | Every new or changed colour token is run through the contrast and red-green simulation checks before it lands. | colour, accessibility |
