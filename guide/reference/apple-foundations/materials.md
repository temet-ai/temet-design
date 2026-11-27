---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Materials
source: https://developer.apple.com/design/human-interface-guidelines/materials
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/materials.json
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [surface, elevation, colour, top-bar, nav-bar, popover-dialog, menu, accessibility, app-shell, card, panel, interaction, switch, images, divider, text-styles]
---

# Materials

> A material is a visual effect that creates a sense of depth, layering, and hierarchy between foreground and background elements.

## Page structure

An introduction naming two kinds of material (Liquid Glass and standard materials), then "Liquid Glass" (three bold rules, plus prose on the regular and clear variants with a dimming-layer list) and "Standard materials" (three bold rules). Platform considerations follow for iOS and iPadOS (four material thicknesses shown as four captioned figures, vibrancy lists), macOS (two bold rules), tvOS (a table of materials and their uses), visionOS (glass, two bold rules, a vibrancy list) and watchOS (one bold rule). Do and don't pairs are side-by-side figures, each followed by an X-in-a-circle image (don't) or a checkmark image (do); the regular variant is shown as a pair captioned "On dark background" and "On light background".

## Rules and best practices

### Introduction

- Materials help visually separate foreground elements (text and controls) from background elements (content and solid colours). By letting colour pass through from background to foreground, a material establishes visual hierarchy so people keep a sense of place.
- Apple platforms have two types: Liquid Glass, a dynamic material for presenting controls and navigation without obscuring the content beneath, and standard materials, which help with visual differentiation within the content layer.

### Liquid Glass

- Liquid Glass forms a distinct functional layer for controls and navigation elements, like tab bars and sidebars, that floats above the content layer, giving a clear hierarchy between functional elements and content. Content scrolls and peeks through from beneath these elements, giving dynamism and depth while controls and navigation stay legible.
- **Don't use Liquid Glass in the content layer.** It works best as a clear distinction between interactive elements and content; in the content layer it adds complexity and a confusing hierarchy. Use standard materials for content-layer elements such as app backgrounds. Exception: controls in the content layer with a transient interactive element, like sliders and toggles, take on a Liquid Glass appearance while a person activates them, to emphasise interactivity.
- **Use Liquid Glass effects sparingly.** Standard system components pick up the material automatically. On custom controls apply it sparingly: Liquid Glass seeks to bring attention to the underlying content, and overusing it across many custom controls distracts from that content. Limit it to the most important functional elements.
- **Only use clear Liquid Glass for components that appear over visually rich backgrounds.** There are two variants, regular and clear. Their appearance can change with system settings: a preferred Liquid Glass look chosen in settings, or accessibility settings that reduce transparency or increase contrast.
- The *regular* variant blurs and adjusts the luminosity of background content to keep text and other foreground elements legible. Scroll edge effects further help by blurring and reducing the opacity of background content. Most system components use it. Use regular when background content might cause legibility problems, or when a component has a significant amount of text, such as alerts, sidebars or popovers.
- Figure: the regular variant appears darker over a dark background and lighter over a light background (two captioned figures, no do or don't).
- The *clear* variant is highly translucent, prioritising the visibility of the underlying content so visually rich backgrounds stay prominent. Use it for components floating over media backgrounds, such as photos and videos, for a more immersive experience.
- For contrast and legibility, decide whether to add a dimming layer behind clear Liquid Glass components:
  - If the underlying content is bright, consider a dark dimming layer of 35% opacity.
  - If the underlying content is sufficiently dark, or you use AVKit's standard media playback controls (which bring their own dimming layer), no dimming layer is needed.
- For colour on Liquid Glass, see Color > Liquid Glass color.

### Standard materials

- Use standard materials and effects (blur, vibrancy and blending modes) to convey structure in the content beneath Liquid Glass.
- **Choose materials and effects based on semantic meaning and recommended usage.** Don't pick a material or effect for the apparent colour it gives the interface, because system settings can change its appearance and behaviour. Match the material or vibrancy style to the use case.
- **Help ensure legibility by using vibrant colors on top of materials.** System-defined vibrant colours stay right (not too dark, bright, saturated or low contrast) in every context. Whatever the material, use vibrant colours on top of it.
- Figure (don't): a Share button on translucent material with its symbol in `systemGray3`, hard to see, caption "Poor contrast between the material and `systemGray3` label". Figure (do): the same button with a vibrant-colour symbol, clearly visible, caption "Good contrast between the material and vibrant color label".
- **Consider contrast and visual separation when choosing a material to combine with blur and vibrancy effects.** Thicker materials, which are more opaque, give better contrast for text and other elements with fine features. Thinner materials, which are more translucent, help people keep their context by showing a visible reminder of the content in the background.

## Platform considerations

### macOS

- macOS provides several standard materials with designated purposes, and vibrant versions of all system colours (NSVisualEffectView.Material).
- **Choose when to allow vibrancy in custom views and controls.** Depending on configuration and system settings, system views and controls use vibrancy to make foreground content stand out against any background. Test the interface in a variety of contexts to find when vibrancy improves appearance and communication.
- **Choose a background blending mode that complements your interface design.** macOS defines two modes that blend background content: behind window and within window (NSVisualEffectView.BlendingMode).

### Other platforms

- iOS, iPadOS: besides Liquid Glass, four standard materials for the content layer: ultraThin, thin, regular (default) and thick (figures: ultraThin gives a diffuse gradient of background colours; thin a diffuse, slightly darkened one; regular diffuse and darkened; thick dark and muted). Vibrant colours for labels, fills and separators are designed per material; the level name gives relative contrast, the default level highest, quaternary lowest. Label vibrancy: label (default), secondaryLabel, tertiaryLabel, quaternaryLabel; all usable on any material except quaternary, which to avoid on thin and ultraThin because contrast is too low. Fill vibrancy: fill (default), secondaryFill, tertiaryFill, usable on all materials. One separator vibrancy that works on all materials. Carried to desktop as a thickness scale and label levels.
- tvOS: Liquid Glass in navigation and system experiences (Top Shelf, Control Center); image views and buttons adopt it on focus. Standard materials by use:

| Material | Recommended for |
|---|---|
| ultraThin | Full-screen views that require a light color scheme |
| thin | Overlay views that partially obscure onscreen content and require a light color scheme |
| regular | Overlay views that partially obscure onscreen content |
| thick | Overlay views that partially obscure onscreen content and require a dark color scheme |

#### visionOS

- Windows use an unmodifiable system material, glass, which lets light, the Environment, virtual content and surroundings show through and limits the range of background colour so windows keep contrast; no separate Dark Mode, glass adapts to luminance behind it.
- **Prefer translucency to opaque colors in windows.** Areas of opacity can block people's view, making them feel constricted and reducing their awareness of the virtual and physical objects around them. (Figure don't: opaque window; do: translucent window.)
- **If necessary, choose materials that help you create visual separations or indicate interactivity in your app.** If you need to create a custom component, you may need to specify a system material for it. Use these examples for guidance:
  - The thin material brings attention to interactive elements like buttons and selected items.
  - The regular material can help you visually separate sections of your app, like a sidebar or a grouped table view.
  - The thick material lets you create a dark element that remains visually distinct when it's on top of an area that uses a regular background.
  - Figure: a window with a sidebar (regular material), a text field (thick) and a button (thin).
- Vibrancy on text, symbols and fills keeps foreground content legible on a material: label for standard text, secondaryLabel for descriptive text like footnotes and subtitles, tertiaryLabel for inactive elements and only when text doesn't need high legibility (three captioned figures). The material-per-role mapping and three label levels carry to desktop.
- watchOS: **Use materials to provide context in a full-screen modal view.** Material layers orient people and distinguish controls and system elements from content; don't remove or replace default material backgrounds on modal sheets. Carried to desktop for dialog backdrops.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| materials-01 | A material separates foreground (text, controls) from background content and lets background colour pass through to keep a sense of place. | adapt | Translucent surface tokens with CSS `backdrop-filter: blur()` plus a semi-opaque grey fill; stated as the purpose of materials on the surface page. | surface, elevation |
| materials-02 | Two kinds: a functional material for controls and navigation floating above content, and standard materials for differentiation inside the content layer. | adapt | Two token families: a "chrome" material for top bar, nav bar, popover and menu; content-layer surfaces for panels and cards. | surface, app-shell |
| materials-03 | Bars and sidebars float above the content layer and let content scroll and peek through beneath them while staying legible. | adapt | Sticky top bar and nav bar use the chrome material so content scrolling under shows through the blur. | top-bar, nav-bar, app-shell |
| materials-04 | Don't use the functional (glass) material in the content layer; use standard materials there, e.g. app backgrounds. | adapt | Cards, panels and page backgrounds never take the chrome material; only bars, sidebars, popovers, menus, tooltips. | surface, card, panel |
| materials-05 | Exception: a transient control in content (slider, toggle) may take the glass look only while being activated. | adapt | Optional pressed or dragged state of switch and slider thumb may use the chrome material; otherwise solid. | interaction, switch |
| materials-06 | Use glass effects sparingly; limit them to the most important functional elements so they don't distract from content. | adopt | | surface |
| materials-07 | Use the clear (highly translucent) variant only over visually rich backgrounds such as photos and video. | adapt | A separate `material-clear` token, highly translucent, for controls over images and media only; never over plain UI. Thin stays a step of the four-step thickness scale (materials-20). | surface, images |
| materials-08 | Material appearance must respond to reduce-transparency and increase-contrast settings. | adapt | Under `prefers-reduced-transparency` the material becomes its opaque fill; under `prefers-contrast: more` it becomes opaque and gains a border. | accessibility, surface |
| materials-09 | Regular variant: blur plus luminosity adjustment of what is beneath; use it when background content may hurt legibility or the component holds much text (alerts, sidebars, popovers). | adapt | Default chrome material = blur + saturate/brightness adjustment + semi-opaque fill; used for nav bar, popover, dialog, menu. | surface, popover-dialog, nav-bar, menu |
| materials-10 | Scroll edge effects blur and fade background content at the edge under a bar to aid legibility. | adapt | A scroll-edge fade (mask or gradient) under the sticky top bar and at scroll container edges. | top-bar, surface |
| materials-11 | Regular material reads darker over dark content and lighter over light content (adapts to what lies beneath). | adapt | Fill is a translucent light grey so it tracks the content beneath; check over dark images too. | surface |
| materials-12 | Clear variant over bright content: add a dark dimming layer of 35% opacity; over dark content, or media controls that dim themselves, no dimming layer. | adapt | Scrim token at 35% black behind controls on bright images; omitted on dark media. | images, surface |
| materials-13 | Use blur, vibrancy and blending modes to convey structure in the content beneath the functional layer. | adapt | `backdrop-filter` blur and `mix-blend-mode` only via surface tokens. | surface |
| materials-14 | Choose a material by its semantic role and recommended use, not by the colour it seems to give. | adapt | Material tokens named by role (bar, sidebar, popover, overlay), not by look. | surface |
| materials-15 | Put vibrant (material-aware) colours on top of materials so text never goes too dark, bright, saturated or low contrast. | adapt | Text-on-material colour tokens tested at 4.5:1 against the material over both white and busy content; no mid-grey like systemGray3 for icons on material. | colour, surface |
| materials-16 | Thicker, more opaque materials give better contrast for text and fine detail; thinner, more translucent ones keep context visible. | adapt | Thickness scale of tokens (ultra-thin, thin, regular, thick) by fill opacity and blur; text-heavy surfaces use regular or thick. The page gives no blur radius or opacity figures: those values are the design language's to set. | surface, elevation |
| materials-17 | Several standard materials with designated purposes, and vibrant versions of all system colours (macOS). | adapt | One material token per purpose (title bar, sidebar, menu, popover, tooltip, dialog backdrop) and an on-material variant of each text and icon colour. | surface, colour |
| materials-18 | Choose when to allow vibrancy in custom views and controls; test in a variety of contexts. | adapt | Test each material over white, grey, image and dense-text content in the surface page demo. | surface |
| materials-19 | Choose a background blending mode: behind window or within window. | adapt | On the web only within-window blending exists (`backdrop-filter` blurs page content); behind-window applies only if the desktop shell offers it. | surface |
| materials-20 | Four standard thicknesses, ultraThin, thin, regular (default), thick (iOS). | adapt | Same four-step scale, regular as default. | surface |
| materials-21 | Label vibrancy levels label, secondary, tertiary, quaternary, contrast falling with level; avoid quaternary on thin and ultraThin. | adapt | Text-on-material levels primary to quaternary; quaternary banned on the two thinnest materials. | colour, surface |
| materials-22 | Fill vibrancy levels fill, secondary, tertiary on all materials; one separator vibrancy for all materials. | adapt | Fill and divider tokens for use on materials. | colour, divider |
| materials-23 | tvOS: thinner materials for full-screen and overlay views needing a light scheme, thick for overlays needing a dark scheme. | adapt | Light-scheme mapping for this light-only system: full-screen views use ultra-thin; overlays that partly hide content (popover, dialog, menu) use regular, or thin where they must keep more context visible; thick is the dark-scheme overlay material and is not used. | surface, popover-dialog, menu |
| materials-24 | Prefer translucency to opaque colours in windows so surroundings stay visible (visionOS). (also visionOS: Prefer translucency to opaque colors in windows) | leave | outside the desktop-only scope: headset passthrough windows. | - |
| materials-25 | Use thin material to draw attention to interactive elements and selected items, regular to separate sections like a sidebar, thick for a distinct element over a regular background. (also visionOS: If necessary, choose materials that help you create visual separations or indicate interactivity in your app) | adapt | Role mapping for nested materials: sidebar regular, field on material thick, control thin. | surface, nav-bar |
| materials-26 | Three text levels on material: label for standard text, secondary for footnotes and subtitles, tertiary for inactive elements only when high legibility isn't needed. | adapt | Same three levels as text-on-material tokens. | colour, text-styles |
| materials-27 | Use materials to give context behind a full-screen modal; don't remove default material backgrounds of modal sheets. | adapt | Dialog backdrop uses a blurred material scrim, never removed. | popover-dialog |
| materials-28 | Glass is an adaptive material that limits the range of background colour so a window keeps contrast for its content while getting brighter or darker with what is behind it (visionOS). | adapt | The chrome material clamps what shows through with `saturate()` and `brightness()` in `backdrop-filter` plus its fill, so text tokens keep 4.5:1 over any content beneath. | surface |
