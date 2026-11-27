---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Elevation: Applying elevation
source: https://m3.material.io/styles/elevation/applying-elevation
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [elevation, surface, colour, popover-dialog, card]
---

# Elevation: Applying elevation

> Elevation is the distance between two surfaces on the z-axis

## Page structure

Second of three tabs (Overview, Applying elevation, Tokens). "On this page": Depicting elevation (sub-headings Tonal difference; Surface color roles & elevation); Shadows (sub-heading When to use visible shadows, with bold titles Protect elements and Encourage interaction); Scrims. Opens with an intro paragraph and a levels diagram. Figures: levels diagram; a three-part numbered figure (tone, shadow, scrim); a numbered annotated screenshot (FAB, scrim, nav bar); one Do / Don't pair (FAB with and without shadow), captioned "Do" and "Don't" with a sentence each; an annotated email screenshot (1 Surface, 2 Surface container); two podcast screenshots comparing sharp and soft shadows, captioned; a buttons-over-image screenshot; one video; one news-app screenshot with scrim. No tables.

## Rules, guidance and values

### Intro

- The elevation system is deliberately limited to a handful of levels; the constraint forces deliberate choices.
- Six levels, each with a dp value, named by distance above the UI surface: 0, +1, +2, +3, +4, +5 (the figure alt says "5 levels", the text says six). Resting states use levels 0 to +3; +4 and +5 are reserved for interaction states such as hover and dragged.

### Depicting elevation

Elevation can be shown by shadows, or by tone difference in surface fills, or scrims. A surface must show:
- its edges, contrasting with its surroundings;
- overlap with other surfaces, at rest or in motion;
- distance from other surfaces.

Figure: (1) two overlapping surfaces with distinct tones; (2) same tone, separated by shadow; (3) same tone, separated by a scrim.

#### Tonal difference

- Tone difference expresses where one surface ends and another begins, e.g. app bar edges show it is separate from a grid list that scrolls independently.
- By default M3 surfaces use tone difference for separation. Other ways: a drop shadow; a scrim behind a surface.
- Figure: (1) a FAB's elevation separates it from body content; (2) a scrim below a modal shows importance; (3) tone difference between a navigation bar and body shows separate surfaces.
- For interactive components the edges must meet or exceed accessible contrast ratios so surfaces are seen as separate.
- Do: "Ensure floating elements have sufficient contrast with surfaces beneath" (FAB separated by shadow).
- Don't: "Don't use colors with insufficient contrast. The relationship between surfaces must be clear." (FAB with no shadow, not separated.)

#### Surface color roles & elevation

- The surface and surface-container colour roles are not tied to elevation; they give freedom to define containment areas.
- Overlapping containment areas or components must use different colour roles so separation shows.
- Figure: email home screen, (1) list background = Surface, (2) navigation bar = Surface container.

### Shadows

- Shadows express the degree of elevation in ways other techniques cannot.
- Size and softness show distance: small and sharp = close to the surface behind; larger and softer = further away. Two podcast-card figures show each.
- Less is more: fewer levels give each more power to direct attention.

#### When to use visible shadows

- Protect elements: over a patterned or busy background, a hairline may not protect enough; use elevation to separate cards, chips or buttons. Figure: buttons with shadows over a background image.
- Encourage interaction: elements may lift temporarily on focus, selection or other interaction (e.g. swipe); a raised element may lower when a higher one appears. Video: elevation encourages interaction.

### Scrims

- A scrim increases contrast of a large layered surface to bring focus to an element; use it beneath modals and expanded navigation menus.
- Scrims use the scrim colour role at 32% opacity (scrim role = neutral0, black, per _tokens.md).
- Figure: large-screen news app, navigation rail separated from content by a scrim.

## Where Apple's guidance differs

- Scrim and modal backdrop: Apple puts a material (blur) behind a full-screen modal and never removes it (apple-foundations/materials.md#materials-27); for dimming over bright content Apple uses 35% (apple-foundations/materials.md#materials-12). Follow Apple: a blurred backdrop with a dim layer.
- Navigation bar separation: Material uses a different surface tone; Apple uses a translucent material with a scroll-edge effect rather than a solid fill under bars (apple-foundations/layout.md#layout-05, apple-foundations/materials.md#materials-10). Follow Apple.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| elevation-applying-elevation-01 | Keep the elevation system to a handful of levels and choose each use deliberately. | adapt | Four levels: flat, card, raised, overlay. | elevation |
| elevation-applying-elevation-02 | Resting states use the lower levels (0 to +3); the top levels (+4, +5) are only for hover and drag. | adapt | Resting: flat, card, overlay (dialogs, menus, toasts); hover and dragged states move one level up, capped at --depth-overlay; drag uses --depth-overlay. | elevation, interaction |
| elevation-applying-elevation-03 | A raised surface must show its edge, its overlap with others and its distance from them. | adopt | Edge by --rule border or tone, overlap by stacking, distance by the --depth-* shadow size. | elevation |
| elevation-applying-elevation-04 | Separate surfaces by tone difference by default; use a shadow or scrim as other methods. | adopt | Default separation is tone (--surface on --ground, --sunken insets) plus 1 px --rule. | elevation, surface |
| elevation-applying-elevation-05 | Use tone difference to show regions that scroll independently, like a bar over a list. | adapt | Apple differs (apple-foundations/layout.md#layout-05): follow Apple: the top bar and nav bar use the translucent chrome material with a scroll-edge fade, not a solid different fill. | top-bar, nav-bar, app-shell |
| elevation-applying-elevation-06 | Edges of interactive surfaces meet accessible contrast against what lies beneath. | adopt | A floating interactive surface has a border or shadow edge meeting 3:1 non-text contrast against its background. | elevation, accessibility |
| elevation-applying-elevation-07 | Do: give floating elements enough contrast with the surface beneath. Don't: use colours with too little contrast. | adopt | Shown as a do / don't pair on the elevation page. | elevation |
| elevation-applying-elevation-08 | Surface colour roles are not tied to elevation; pick them for containment. | adopt | --ground, --surface, --sunken are chosen by containment; level is set separately by --depth-*. | surface, colour |
| elevation-applying-elevation-09 | Overlapping containment areas use different colour roles. | adopt | A panel on --ground is --surface; an inset in it is --sunken; never the same fill on both. | surface, colour |
| elevation-applying-elevation-10 | Shadow size and softness express distance: small and sharp is close, large and soft is far. | adopt | --depth-card small and tight, --depth-raised medium, --depth-overlay large and soft. | elevation |
| elevation-applying-elevation-11 | Use shadows sparingly; fewer levels give each more power. | adopt | | elevation |
| elevation-applying-elevation-12 | Use a visible shadow to protect elements over a busy or patterned background where a hairline is not enough. | adopt | Controls over images take --depth-card or a material, not only a 1 px rule. | elevation, images |
| elevation-applying-elevation-13 | Let elements lift on focus, selection or interaction, and lower when a higher element appears. | adapt | Lift by shadow only, one level (card → raised); the element does not move or resize (nothing moves on a state change). | interaction, elevation |
| elevation-applying-elevation-14 | Put a scrim beneath modals and expanded navigation menus to focus them. | adopt | --scrim behind dialogs and an overlaid nav drawer. | elevation, popover-dialog, nav-bar |
| elevation-applying-elevation-15 | The scrim uses the scrim colour role (black) at 32% opacity. | adapt | Apple differs (apple-foundations/materials.md#materials-27): follow Apple: a blurred backdrop plus dimming; the system's --scrim is rgb(20 20 20 / .42), hueless near-black. | elevation, popover-dialog |
