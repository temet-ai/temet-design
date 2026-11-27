---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Dark Mode
source: https://developer.apple.com/design/human-interface-guidelines/dark-mode
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/dark-mode.json
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [colour, accessibility, icons, surface, text-field, text-styles]
---

# Dark Mode

> Dark Mode is a systemwide appearance setting that uses a dark color palette to provide a comfortable viewing experience tailored for low-light environments.

## Page structure

An introduction, then "Best practices" (four bold rules, with a Stocks screenshot), "Dark Mode colors" (three bold rules) with subsections "Icons and images" (three bold rules) and "Text" (two bold rules). Platform considerations cover iOS and iPadOS (base and elevated backgrounds, one bold rule) and macOS (desktop tinting, one bold rule). Points are shown as captioned side-by-side light and dark figures (two or three columns); there are no X or checkmark do and don't marks and no tables.

## Rules and best practices

### Introduction

- In iOS, iPadOS, macOS and tvOS people often choose Dark Mode as default and expect every app and game to respect it. Dark Mode uses a dark palette for all screens, views, menus and controls, and may use greater perceptual contrast so foreground content stands out on darker backgrounds.

### Best practices

- **Avoid offering an app-specific appearance setting.** It makes people adjust more than one setting to get the appearance they want, and they may think the app is broken because it ignores their systemwide choice.
- **Ensure that your app looks good in both appearance modes.** People can also choose Auto, which switches between light and dark as conditions change through the day, possibly while the app runs.
- **Test your content to make sure that it remains comfortably legible in both appearance modes.** For example, in Dark Mode with Increase Contrast and Reduce Transparency on (separately and together), dark text on a dark background can be less legible, and Increase Contrast in Dark Mode can reduce contrast between dark text and a dark background. People with strong vision may still read low-contrast text, but for many it is illegible.
- **In rare cases, consider using only a dark appearance in the interface.** For example, an immersive media-viewing app can use a permanently dark appearance so the UI recedes. Figure: the Stocks app on iPhone in its dark-only appearance, caption "The Stocks app uses a dark-only appearance".

### Dark Mode colors

- The Dark Mode palette has dimmer backgrounds and brighter foregrounds. These are not necessarily inversions of the light colours: many are inverted, some are not (see Color > Specifications).
- **Embrace colors that adapt to the current appearance.** Semantic colours (labelColor and controlColor in macOS, separator in iOS and iPadOS) adapt automatically. For a custom colour, add a Color Set asset in Xcode with bright and dim variants. Avoid hard-coded colour values or colours that don't adapt.
- Figure: four system colour swatches on a light square, caption "System colors in the light appearance"; the same on a dark square, caption "System colors in the dark appearance".
- **Aim for sufficient color contrast in all appearances.** System colours help reach a good contrast ratio. At a minimum, the contrast ratio between colours is no lower than 4.5:1. For custom foreground and background colours, strive for 7:1, especially in small text, so content stands out and meets recommended accessibility guidelines.
- **Soften the color of white backgrounds.** If a content image has a white background, consider slightly darkening it so it doesn't glow in a Dark Mode context.

### Icons and images

- The system uses SF Symbols (which adapt to Dark Mode) and full-colour images optimised for both appearances.
- **Use SF Symbols wherever possible.** Symbols work in both modes when tinted with dynamic colours or given vibrancy.
- **Design separate interface icons for the light and dark appearances if necessary.** Example: a full-moon icon may need a subtle dark outline on a light background and none on dark; an oil-drop icon may need a slight border to show its edge on dark. Figure: a black droplet on light with no border, caption "Icon in the light appearance with no border"; the droplet on dark with a white border, caption "Icon in the dark appearance with border for better contrast".
- **Make sure full-color images and icons look good in both appearances.** Use one asset if it works in both; otherwise modify it or create separate light and dark assets, combined in an asset catalog under one named image. Figures: an illustration on light (details clear); the same on dark (poor contrast, details lost); adjusted for dark (clear).

### Text

- The system uses vibrancy and increased contrast to keep text legible on darker backgrounds.
- **Use the system-provided label colors for labels.** Primary, secondary, tertiary and quaternary label colours adapt to light and dark. Figures: "Primary label in the light appearance"; "Secondary label in the dark appearance".
- **Use system views to draw text fields and text views.** System views and controls make text look good on all backgrounds, adjusting for the presence or absence of vibrancy. Where possible, display text with a system view rather than drawing it yourself.

## Platform considerations

### macOS

- When people choose the graphite accent colour in General settings, window backgrounds pick up colour from the desktop picture: *desktop tinting*, a subtle effect that blends windows with their surroundings.
- **Include some transparency in custom component backgrounds when appropriate.** Transparency lets components pick up colour from the window background under desktop tinting, keeping harmony as the desktop picture changes. Add it only to a custom component with a visible background or bezel, and only in a neutral state (one that doesn't use colour). Don't add it in a coloured state, because the colour would fluctuate as the window moves or the desktop picture changes.

### Other platforms

#### iOS, iPadOS

- In Dark Mode two sets of backgrounds, base (dimmer, recedes) and elevated (brighter, advances), give depth when one dark interface sits above another (figures: Base, Elevated, Light, each a stack of four terms in falling contrast).
- **Prefer the system background colors.** Dark Mode is dynamic, which means that the background color automatically changes from base to elevated when an interface is in the foreground, such as a popover or modal sheet. The system also uses the elevated background color to provide visual separation between apps in a multitasking environment and between windows in a multiple-window context. Using a custom background color can make it harder for people to perceive these system-provided visual distinctions.
- tvOS: no additional considerations. visionOS and watchOS: Dark Mode not supported.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| dark-mode-01 | Dark appearance uses a dark palette for every screen, view, menu and control, with greater perceptual contrast. | leave | dark theme only: the system is light only. | - |
| dark-mode-02 | Avoid an app-specific appearance setting; follow the system-wide choice. | leave | dark theme only: with one light theme there is no appearance setting to offer. | - |
| dark-mode-03 | Ensure the app looks good in both appearances, including Auto switching while running. | leave | dark theme only: one appearance; see dark-mode-04 for the testing that still holds. | - |
| dark-mode-04 | Test that content stays legible with Increase Contrast and Reduce Transparency on, separately and together. | adapt | Test every page under `prefers-contrast: more` and `prefers-reduced-transparency`, separately and together, in the light theme. | accessibility, surface |
| dark-mode-05 | Low-contrast text can be readable for people with strong vision yet illegible for many; don't rely on it. | adopt | | accessibility, colour |
| dark-mode-06 | In rare cases use only a dark appearance, e.g. immersive media viewing. | leave | dark theme only: the system is light only. | - |
| dark-mode-07 | Dark palette colours are not simple inversions of light ones. | leave | dark theme only: no second palette. | - |
| dark-mode-08 | Use semantic colours that adapt (label, control, separator); define custom colours as named sets; avoid hard-coded colour values. | adapt | Every colour is a semantic token in `tokens-components.css` (text, control, divider roles); no raw hex in components. | colour |
| dark-mode-09 | Contrast ratio no lower than 4.5:1; strive for 7:1 for custom foreground and background colours, especially small text. | adopt | Token pairs checked at 4.5:1 minimum, 7:1 target for small text. | colour, accessibility |
| dark-mode-10 | Slightly darken content images with white backgrounds so they don't glow in a dark context. | leave | dark theme only: on a light background white images do not glow. | - |
| dark-mode-11 | Use the system symbol set wherever possible; tint symbols with adaptive colours. | adapt | Use the icon set in `sprite.html` with `currentColor` so icons take semantic colour tokens. | icons |
| dark-mode-12 | Design separate light and dark interface icons if necessary (outline on a light background, border on dark). | adapt | Light half holds: an icon whose shape fades into a light background gets a subtle dark outline. | icons |
| dark-mode-13 | Make sure full-colour images and icons look good in both appearances; separate assets when needed. | leave | dark theme only: one appearance, one asset. | - |
| dark-mode-14 | Use the system label colours, primary, secondary, tertiary and quaternary, for labels. | adapt | Four text colour tokens (primary to quaternary) used for all labels. | colour, text-styles |
| dark-mode-15 | Use system views to draw text fields and text views instead of drawing text yourself. | adapt | Use the guide's `c-text-field` and native form elements rather than custom-drawn text. | text-field |
| dark-mode-16 | Dark base and elevated background sets; prefer the system background colours so foreground layers read as elevated. (also iOS, iPadOS: Prefer the system background colors) | leave | dark theme only: base/elevated is a Dark Mode mechanism; light elevation is covered by the elevation tokens. | - |
| dark-mode-17 | Add some transparency to neutral custom component backgrounds so they pick up window tint; never to coloured states. | adapt | Neutral control and surface fills may be translucent greys over the page; accent, selected and status fills stay opaque so their colour does not shift. | colour, surface |
