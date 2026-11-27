---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Icons: Overview
source: https://m3.material.io/styles/icons/overview
also_served_at: [https://m3.material.io/styles/icons]
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [icons]
---

# Icons: Overview

> Icons are small symbols to easily identify actions and categories

## Page structure

Three tabs: Overview (this note), Designing icons, Applying icons. "On this page": Resources; What's new. Three summary bullets and a video open the page; a resources table (Type / Link / Status); "What's new" has four short subsections, each a paragraph with a figure, numbered figure callouts or video. No do / don't pairs, no token widgets.

## Rules, guidance and values

### Summary

- Get Material Symbols at fonts.google.com/icons; recolour, resize, copy and paste.
- Use the Material Symbols variable font for dynamic styling in product.
- Weight, fill, optical size and grade of variable font icons can be changed.

### Resources

Icons catalog, Material Symbols Figma plugin, icon keyline template (ZIP): all available. Material process resources, recorded only.

### What's new

- Copy and paste customised symbols from Google Fonts: search, pick, then resize, recolour and copy from the right-hand panel.
- Material Symbols: variable icon font in three styles, **outlined**, **rounded**, **sharp** (figure: twelve icons in each, callouts 1 Outlined, 2 Rounded, 3 Sharp). All newly drawn to be pixel-crisp.
- Adjustable axes: four variable attributes: weight, fill, optical size, grade. Video: symbols at the same settings.
- Figma plugin for using the symbols in designs.

## Where Apple's guidance differs

Apple agrees on every point: one consistent set of single-colour vector symbols with weights matched to text (apple-foundations/sf-symbols.md#sf-symbols-14, apple-foundations/icons.md#icons-10).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| icons-overview-01 | Take icons from one catalogued set that can be resized and recoloured. | adapt | The single angular set in `sprite.html`, used through `icon("name")`, coloured by `currentColor` and sized by `--size-icon-*`. | icons |
| icons-overview-02 | Use a variable icon source so style can change in product. | adapt | SVG `<symbol>`s with stroke width and fill controlled by CSS custom properties in place of a variable font. | icons |
| icons-overview-03 | Icons offer adjustable weight, fill, optical size and grade. | adapt | Weight: a regular and a heavier stroke to match adjacent text; fill: filled variant for selected state; size: the three size tokens; grade: none (light theme only). | icons |
| icons-overview-04 | Choose one style for the product from outlined, rounded and sharp. | adapt | The system's angular set corresponds to sharp; rounded is left (Dawid's rule: cut corners). | icons |
| icons-overview-05 | Draw icons pixel-crisp. | adopt | Sprite drawn on a whole-pixel 16 px grid. | icons |
