---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Static color schemes: Baseline
source: https://m3.material.io/styles/color/static/baseline
also_served_at: [https://m3.material.io/styles/color/static]
section: Styles
read: in full
applies_to_desktop: partly
guide_pages: [colour, interaction]
---

# Static color schemes: Baseline

> Static color schemes are ideal for branded products that should have a consistent, uniform design

## Page structure

Two tabs: Baseline (this note) and Custom brand. "On this page": Baseline colors; Baseline color tokens; Design with baseline. The intro is two sentences and a one-item "end-users see" list, then two product screenshots (a phone music app, a tablet news app) each captioned "… with the static baseline color scheme". Baseline colors holds a one-line pointer to the Material Theme Builder Figma plugin and two swatch figures (the whole scheme with its derived accent colours, captioned "Baseline scheme colors in light theme" and "… in dark theme"). Baseline color tokens is a script token widget that the capture shows only as `Close`; its values are below, from Google's published token files. Design with baseline is two numbered Figma procedures. No do / don't pairs, no tables in the capture. Ends with a pointer to Advanced customizations and previous / next links.

## Rules, guidance and values

### Intro

- Baseline is Material's default static scheme. It uses accessible colour pairings and has colours for both light and dark themes.
- What users get: an accessible UI with static colours.

### Baseline colors

- The baseline colours are available in Figma through the Material Theme Builder (MTB), a Figma plugin that imitates dynamic colour extraction and makes custom tonal schemes.
- Two swatch figures show the full baseline scheme and its derived accent colours, one for light, one for dark. The alt text gives no values.

### Baseline color tokens

The widget did not render. These are the light-scheme role-to-tone assignments from Google's published token file `_md-sys-color.scss` (https://github.com/material-components/material-web/blob/main/tokens/versions/latest/sass/_md-sys-color.scss, listed in https://github.com/material-components/material-web/tree/main/tokens/versions/latest/sass). Each role is a tone (0 black to 100 white) of a reference palette:

- Primary family: primary = primary40; on-primary = primary100; primary-container = primary90; on-primary-container = primary30; inverse-primary = primary80; primary-fixed = primary90; primary-fixed-dim = primary80; on-primary-fixed = primary10; on-primary-fixed-variant = primary30.
- Secondary family: secondary = secondary40; on-secondary = secondary100; secondary-container = secondary90; on-secondary-container = secondary30; secondary-fixed = secondary90; secondary-fixed-dim = secondary80; on-secondary-fixed = secondary10; on-secondary-fixed-variant = secondary30.
- Tertiary family: the same tones as secondary on the tertiary palette (40, 100, 90, 30; fixed 90, fixed-dim 80, on-fixed 10, on-fixed-variant 30).
- Error: error = error40; on-error = error100; error-container = error90; on-error-container = error30.
- Surfaces (neutral palette): background = neutral98; on-background = neutral10; surface = neutral98; surface-bright = neutral98; surface-dim = neutral87; surface-container-lowest = neutral100; surface-container-low = neutral96; surface-container = neutral94; surface-container-high = neutral92; surface-container-highest = neutral90; on-surface = neutral10; inverse-surface = neutral20; inverse-on-surface = neutral95.
- Neutral variant: surface-variant = neutral-variant90; on-surface-variant = neutral-variant30; outline = neutral-variant50; outline-variant = neutral-variant80.
- Other: scrim = neutral0; shadow = neutral0; surface-tint = primary.

The dark-theme column is not in the token file captured.

### Design with baseline

Use the Design Kit and baseline colours in a new file (Figma steps):

1. Create the Figma file and enable the M3 Design Kit in the Assets panel.
2. Build screens from the kit's Material components.
3. For custom components and elements, open the colour property's Style picker (four-dot icon).
4. Search "M3" to list the baseline colour roles.
5. Choose the role that best matches the element's use and intent (Color roles page says which goes where).
6. Repeat until every custom element uses a baseline role.

Apply baseline colours to an existing file:

1. Run the Material Theme Builder plugin from the Actions menu (Ctrl/Command+K); it shows the default scheme, Core and Extended colours.
2. In its Settings, tick **Generate State Layers** so there are colours for the interaction state layers.
3. Choose **Baseline** in the Current Theme dropdown.
4. Select frames or components and press **Swap** to recolour any Design Kit components.
5. Then go through the selection colours: every hex value or style not starting "M3" is replaced by the closest-matching baseline role via the Style picker and **Use style**, until none remain.

For changes to the scheme, the page points to Advanced customizations.

## Where Apple's guidance differs

Apple agrees on every point that applies: colours set through roles, never hard-coded values (apple-foundations/color.md#color-10, dark-mode.md#dark-mode-08). Apple's colour pages also ask for a higher-contrast variant of each colour (apple-foundations/color.md#color-02), which this page does not mention; that is an addition, not a conflict.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| color-static-baseline-01 | A product with a consistent, uniform brand uses a static colour scheme. | adopt | The system is static: hueless greys plus the magenta `--accent`, fixed in `:root`. | colour |
| color-static-baseline-02 | The scheme ships with accessible foreground and background pairings built in. | adopt | Each `:root` text or `--on-accent` token has its paired surface stated on the colour page and checked by the contrast check. | colour, accessibility |
| color-static-baseline-03 | The scheme has colours for both light and dark themes. | leave | dark theme only: the system is light only. | - |
| color-static-baseline-04 | Each colour role is a tone of a reference palette, with set tones per role (main 40, on-main 100, container 90, on-container 30 in light). | adapt | Treat the accent as a tonal set: `--accent-subtle` (container, about tone 90+), `--accent-line`, `--accent` (about tone 40), `--accent-strong` (darker), `--on-accent` (100); the greys as a neutral tone ramp. The colour page shows the ramp. | colour |
| color-static-baseline-05 | Surface roles step through neutral tones: background and surface 98, containers lowest 100, low 96, default 94, high 92, highest 90, dim 87; text on surface 10. | adapt | Hueless ramp: `--surface` #FFFFFF (lowest), `--ground` #F3F3F3, `--sunken` #EBEBEB, with `--text` #141414; no more surface steps than the system's three. | colour, surface |
| color-static-baseline-06 | Outline at neutral-variant 50 for boundaries, outline-variant at 80 for subtle dividers. | adapt | `--rule-strong` #A6A6A6 for control borders, `--rule` #D6D6D6 for dividers; hueless, no variant palette. | colour, divider |
| color-static-baseline-07 | Text on surface has two levels: on-surface (tone 10) and on-surface-variant (tone 30). | adapt | `--text`, `--text-muted`, `--text-faint`; faint only where 4.5:1 is not needed. | colour, text-styles |
| color-static-baseline-08 | Inverse surface (tone 20) with inverse-on-surface (95) and inverse-primary (80) for elements shown against the scheme, such as snackbars. | adapt | Tooltips and toasts use `--ink` background with white text; the accent on ink uses a lighter accent value checked at 4.5:1. | colour, tooltip, messages |
| color-static-baseline-09 | Error is a fixed role set: error 40, on-error 100, error-container 90, on-error-container 30. | adapt | `--danger`, `--danger-strong`, `--danger-subtle`, always with an icon and a word. | colour, status-label |
| color-static-baseline-10 | Fixed and fixed-dim roles keep the same tone in light and dark. | leave | dark theme only: with one theme every role is already fixed. | - |
| color-static-baseline-11 | Scrim and shadow are the neutral palette at tone 0 (black). | adapt | `--scrim` is #141414 at 42%; depth shadows are black at low alpha in `--depth-*`. | colour, elevation |
| color-static-baseline-12 | Surface tint is the primary colour, used to tint raised surfaces. | adapt | Raised surfaces stay hueless; depth comes from `--depth-*` shadows, not a magenta tint. | elevation, surface |
| color-static-baseline-13 | Apply a colour role to every custom component and element, picking the role that matches its use and intent. | adopt | New CSS uses `:root` colour tokens only (BRIEF rule); the colour page's role table says which token goes where. | colour |
| color-static-baseline-14 | Replace every raw hex value or off-system style with the closest role until none remain. | adapt | The guide's checks reject raw colours outside `:root`, in place of the Figma sweep. | colour |
| color-static-baseline-15 | Generate state-layer colours along with the scheme, for interaction states. | adapt | Hover and pressed fills are tokens (`--fill-pressed` and the state tokens) defined with the palette. | interaction, colour |
| color-static-baseline-16 | Get the scheme from a single source (Theme Builder, Design Kit) rather than picking colours by hand per file. | adapt | `tokens-components.css` `:root` is the single source; the guide's swatches are read from it. | colour |
