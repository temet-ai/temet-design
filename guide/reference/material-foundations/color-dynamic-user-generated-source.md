---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Dynamic color schemes: User-generated source
source: https://m3.material.io/styles/color/dynamic/user-generated-source
section: Styles
read: in full
applies_to_desktop: partly
guide_pages: [colour, interaction]
---

# Dynamic color schemes: User-generated source

> Dynamic color can change a color palette to match user settings, like wallpapers, or in-product content

## Page structure

Second of three tabs. "On this page": Design with user-generated color; Develop with user-generated color. Intro with a two-item "end-users see" list and three phone screenshots (Google Photos, Gmail light, Gmail), each captioned "Dynamic color in a work app". Design section: one paragraph of guidance, then three Figma procedures under subheadings (new files; existing files; trying out dynamic colour). Develop section: one link. No do / don't pairs, tables or token widgets.

## Rules, guidance and values

### Intro

- User-generated colour comes from an Android user's wallpaper. The wallpaper is analysed, one colour is chosen as the source, and tones are assigned to each colour role.
- Users see their apps and system UI take a colour from the wallpaper, and a product that looks personalised.

### Design with user-generated color

- Because final colours are generated on each device, it matters more to understand and apply colour roles than to use particular hex values. Roles are assigned by emphasis, container type and relationship with other elements, which keeps contrast and usage right in any scheme.
- Easiest route: design with a Theme Builder scheme, apply roles not hex values, then use Theme Builder to test the design across possible user colours.
- New files (Figma): open Resources, run Theme Builder; in Settings tick **New theme color diagram** and **Generate State Layers**; **+ ADD NEW THEME**, short name (becomes the role prefix), **ADD THEME**; Custom, Primary, enter a hex, **Apply** to generate the scheme; choose the theme, select frames, **Swap**.
- Existing files: paste the scheme's colour diagram; run Theme Builder, choose the scheme, select frames and **Swap**; then replace every hex or non-role style with the closest role via the Style picker and **Use style** until none remain.
- Try out dynamic colour: run Theme Builder, choose **Dynamic**, add an image or press **Shuffle** for a random source, select frames and **Swap**; repeat with a range of colours to see how the product looks on different users' devices.
- For scheme adjustments, see Advanced customizations.

### Develop with user-generated color

- Link to Android Views (MDC-Android) colour docs.

## Where Apple's guidance differs

Apple agrees: apply colour by role, not hard-coded value (apple-foundations/color.md#color-10, color.md#color-11).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| color-dynamic-user-generated-source-01 | Derive the scheme from the user's wallpaper. | leave | outside the desktop-only scope: Android wallpaper extraction has no web equivalent. | - |
| color-dynamic-user-generated-source-02 | Pick one source colour and assign a tone of it to each colour role. | adapt | The magenta source has a fixed tone per role (`--accent-subtle`, `--accent-line`, `--accent`, `--accent-strong`, `--on-accent`), shown as a ramp on the colour page. | colour |
| color-dynamic-user-generated-source-03 | Design with colour roles, not hex values; roles are chosen by emphasis, container type and relationship to other elements. | adopt | Components use role tokens only; the colour page groups them by emphasis (text levels, accent, rules, surfaces). | colour |
| color-dynamic-user-generated-source-04 | Generate state-layer colours with the scheme. | adapt | Hover, pressed and selected fills are tokens beside the palette. | interaction |
| color-dynamic-user-generated-source-05 | Replace every leftover hex or off-role colour until none remain. | adapt | The guide's no-raw-colour check does this. | colour |
| color-dynamic-user-generated-source-06 | Test the design across a range of source colours. | adapt | Test the one palette under `prefers-contrast: more` and the red-green colour-blind simulation instead (see accessibility). | colour, accessibility |
| color-dynamic-user-generated-source-07 | Ship through the platform's theming code (MDC-Android). | adapt | CSS custom properties in `tokens-components.css`. | colour |
