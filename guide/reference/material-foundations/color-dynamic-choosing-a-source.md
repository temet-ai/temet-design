---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Dynamic color schemes: Choosing a source
source: https://m3.material.io/styles/color/dynamic/choosing-a-source
also_served_at: [https://m3.material.io/styles/color/dynamic]
section: Styles
read: in full
applies_to_desktop: partly
guide_pages: [colour]
---

# Dynamic color schemes: Choosing a source

> Dynamic color can change a color palette to match user settings, like wallpapers, or in-product content

## Page structure

First of three tabs (Choosing a source, User-generated source, Content-based source). "On this page": User-generated color; Content-based color; Multiple color sources. Short intro with a numbered two-item list, then each section is a bulleted "Choose … if" list, a "Get started" link and one figure (thumbnail of a source with a line to an app screen) with a caption; the last figure has two numbered annotations. No do / don't pairs, tables or token widgets.

## Rules, guidance and values

### Intro

- A product gets a source colour in one of two ways: (1) user-generated, from the user's wallpaper; (2) content-based, from in-app content such as an album or book cover.
- Both are accessible and personalised; choose by what matters most in the product, content or user preference.

### User-generated color

Choose it if users would benefit from a well-tested personalised experience, or you want to showcase the latest Material features. Figure: a red floral wallpaper giving an app a red scheme.

### Content-based color

Choose it if content is front and centre; the team can do some advanced customisation; content colour would help specific features such as media players. It is best for contained elements next to the source image, though the image is not always visible. Figure: teal album art giving the app a teal scheme.

### Multiple color sources

Choose it if the product meets several of the criteria above and the team accepts some advanced customisation. Start with user-generated colour, then customise. Figure: a photo app where (1) green edit buttons come from the in-app photo and (2) red share buttons from the user's wallpaper.

## Where Apple's guidance differs

No Apple counterpart on this topic. Apple's notes on an app accent replaced by a user-chosen system accent (apple-foundations/color.md#color-24) are the nearest; they do not conflict.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| color-dynamic-choosing-a-source-01 | Choose the colour source by what matters most in the product: brand consistency, user preference or content. | adapt | The decision is made: a static brand scheme (greys plus magenta). The colour page states it and why. | colour |
| color-dynamic-choosing-a-source-02 | Take a user-generated source colour from the user's wallpaper. | leave | outside the desktop-only scope: wallpaper extraction is an Android platform API with no web equivalent. | - |
| color-dynamic-choosing-a-source-03 | Use content-based colour only for contained elements next to the source image. | adapt | No content-derived scheme; images sit on hueless surfaces so their own colour is the only colour near them. | images, colour |
| color-dynamic-choosing-a-source-04 | Whatever the source, the scheme it yields must be accessible. | adopt | The fixed palette is checked pair by pair; see colour and accessibility. | colour, accessibility |
| color-dynamic-choosing-a-source-05 | When combining sources, start from one foundation scheme and add the second on top. | adapt | One foundation (the static palette); any later addition (a new role set) extends it rather than replacing it. | colour |
