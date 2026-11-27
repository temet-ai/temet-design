---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Static color schemes: Custom brand
source: https://m3.material.io/styles/color/static/custom-brand
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [colour]
---

# Static color schemes: Custom brand

> Static color schemes are ideal for branded products that should have a consistent, uniform design

## Page structure

Second of two tabs (Baseline, Custom brand). "On this page": Create a custom brand color scheme; Design with brand colors; Develop with brand colors. Intro paragraph, a two-item "end-users see" list and one figure (a meditation-app logo, the scheme built from its three colours, and a screen using it). The rest is numbered Figma procedures and a short development list. No do / don't pairs, tables or token widgets.

## Rules, guidance and values

### Intro

- In a brand-based static scheme the team hand-picks colours to match the product's brand colour. The team creates and maintains the scheme entirely, so it costs more time and effort.
- Users see an accessible UI with static colours, and a product that looks like its brand.
- Figure: a swirling red, magenta and green sphere logo; a scheme made from its three colours; the app's screen in red, magenta and green.

### Create a custom brand color scheme

Theme Builder steps: run the plugin from the Actions menu (Ctrl/Command+K); in Settings tick **New theme color diagram** (a visual of the scheme) and **Generate State Layers**; in Current Theme choose **+ ADD NEW THEME**, give it a short name (it becomes the prefix of the colour roles), **ADD THEME**; with **Custom** chosen, pick **Primary** and enter the brand colour's hex, then **Apply**. This produces a full scheme. Use it as is, or also set custom sources for Secondary, Tertiary, Error, Neutral and Neutral Variant. Further adjustment: Advanced customizations.

### Design with brand colors

- New files: enable the M3 Design Kit; paste the scheme's colour diagram into the file so its roles become local styles; apply brand roles to custom components through the Style picker, searching the theme name; choose the role that best matches use and intent; repeat for every custom element.
- Existing files or Design Kit components: paste the colour diagram; run Theme Builder, choose the scheme, select frames and **Swap** to move them from baseline to brand colours; then replace every hex value or style not starting with the theme name by the closest brand role (**Use style**) until none remain.

### Develop with brand colors

- Export the scheme from Theme Builder for Jetpack Compose, Android Views, Flutter, Web or as JSON.
- Android: customise the default theme (link to Android developer docs).

## Where Apple's guidance differs

Apple agrees and adds restraint: choose a limited palette that coordinates with the logo (apple-foundations/color.md#color-29) and apply the brand accent sparingly, to primary actions and status-like indicators (apple-foundations/branding.md#branding-02). Material's figure applies three brand colours across the whole UI; follow Apple: one brand accent, used sparingly.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| color-static-custom-brand-01 | Build a static scheme from the product's brand colour so it looks like its brand. | adopt | The magenta `--accent` #B0135F is the brand colour; greys are hueless. | colour |
| color-static-custom-brand-02 | A brand scheme is owned and maintained by the team; budget for that work. | adopt | `tokens-components.css` `:root` is owned by the design-system work; the colour page records each token's purpose. | colour |
| color-static-custom-brand-03 | The brand scheme must stay accessible. | adopt | Every accent pair checked at 4.5:1 for text, 3:1 for non-text (`--accent` on `--surface`, `--on-accent` on `--accent`). | colour, accessibility |
| color-static-custom-brand-04 | Derive the whole role set (main, on, container, on-container, state layers) from the brand colour, not just one swatch. | adapt | The accent is a five-token set: `--accent-subtle`, `--accent-line`, `--accent`, `--accent-strong`, `--on-accent`. | colour |
| color-static-custom-brand-05 | Optionally give secondary, tertiary, error, neutral and neutral-variant their own brand sources. | adapt | Apple differs (apple-foundations/branding.md#branding-02): follow Apple: one accent only; neutrals hueless, no secondary or tertiary hue; error is `--danger`. | colour |
| color-static-custom-brand-06 | Name the scheme's roles under one prefix so off-system colours stand out. | adapt | All colour tokens live in `:root` with role names; anything else is caught by the guide's no-raw-colour check. | colour |
| color-static-custom-brand-07 | Apply brand roles to every custom component, choosing by use and intent, and replace every leftover colour. | adopt | Components reference tokens only (BRIEF rule). | colour |
| color-static-custom-brand-08 | Keep a visual diagram of the scheme for designers to copy from. | adapt | The colour page's swatch grid, built from `:root`, is the diagram. | colour |
| color-static-custom-brand-09 | Export the scheme for each code platform (Compose, Views, Flutter, Web, JSON). | adapt | One target: CSS custom properties in `tokens-components.css`. | colour |
