---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Color roles
source: https://m3.material.io/styles/color/roles
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [colour, surface, divider, text-styles, button, text-field, status-label, inline-message, messages, tooltip, popover-dialog, card, nav-bar, top-bar]
---

# Color roles

> There are 26 standard color roles organized into six groups: primary, secondary, tertiary, error, surface, and outline

## Page structure

No tabs. "On this page", in order: What are color roles?; General concepts (with H3 Pairing and layering
colors); Accent color roles; Primary; Secondary; Tertiary; Error; Surface (with H3 Inverse colors); Outline;
Add-on color roles (H3s Fixed accent colors, On fixed accent colors, Bright and dim surface roles). Each group
section is built the same way: one sentence of purpose, a bulleted list of its roles ("Role: use"), a swatch
figure captioned with the role names in bold, and a component figure with numbered call-outs naming the role of
each part. About 30 figures (swatches, annotated simplified UI) and two videos. Do / don't pairs are captioned
"check Do", "close Don't" and "exclamation Caution", each followed by a sentence naming the roles in bold:
one Do/Don't pair in Pairing and layering, three Don'ts and one Caution in Outline, one Don't/Do pair in Fixed
accent colors. No token widget on the page; tone values below are from Google's published token file
(_md-sys-color.scss, https://github.com/material-components/material-web/blob/main/tokens/versions/latest/sass/_md-sys-color.scss), light scheme.

## Rules, guidance and values

### What are color roles?

The connective tissue between UI elements and colour. Roles are mapped to Material Components, used with both
the baseline and dynamic schemes; custom components must be mapped to the same roles. Roles ensure
accessibility: they are built on pairings that give a minimum 3:1 contrast. Roles are tokenised: each is a
design token used in design and code. Figure: swatches of all 45 roles including add-on surfaces and fixed
accents, inverse, scrim and shadow.

### General concepts

- **Surface**: backgrounds and large, low-emphasis areas.
- **Primary, Secondary, Tertiary**: accent roles that emphasise or de-emphasise foreground elements.
- **Container**: fill colour for foreground elements such as buttons; not for text or icons.
- **On**: colour for text and icons on top of its paired parent colour (on primary on primary).
- **Variant**: lower-emphasis alternative to its non-variant pair (outline variant vs outline).

#### Pairing and layering colors

Apply colours only in the intended pairs or layering orders; improper combinations break contrast, especially
when values change with dynamic colour or user-controlled contrast.

- Do: pair and layer roles as intended. Two buttons in (1) primary with (2) on primary, and (3) secondary
  container with (4) on secondary container stay legible at all three contrast levels.
- Don't: improper mappings break accessibility. Buttons in (1) primary with (2) primary container text, and (3)
  secondary container with (4) on surface text become illegible as contrast changes.

### Accent color roles

Assign by importance and needed emphasis; use caution changing roles for visual effect.

- Primary: important actions and elements needing the most emphasis (a FAB to start a new message).
- Secondary: elements that don't need immediate attention or emphasis (selected state of a navigation icon, a
  dismissive button).
- Tertiary: smaller elements needing special emphasis but not immediate attention (a badge, a notification).

Figure call-outs (mail app): 1 primary for the most important elements (starred message, FAB); 2 tertiary for
small emphasised elements (a follow-up badge); 3 secondary for less urgent elements (inactive star background,
selected inbox icon).

### The roles, with pairing, use and baseline light tone

| Role | Pair (text/icons on it) | Use | Light tone |
|---|---|---|---|
| primary | on primary | High-emphasis fills, text, icons against surface (filled button, active states) | primary40 |
| on primary | (on primary) | Text and icons against primary | primary100 |
| primary container | on primary container | Standout fill against surface for key components (FAB) | primary90 |
| on primary container | (on primary container) | Text and icons against primary container | primary30 |
| secondary | on secondary | Less prominent fills, text, icons against surface | secondary40 |
| on secondary | (on secondary) | Text and icons against secondary | secondary100 |
| secondary container | on secondary container | Less prominent fill for recessive components (tonal buttons, filter chips) | secondary90 |
| on secondary container | (on secondary container) | Text and icons against secondary container | secondary30 |
| tertiary | on tertiary | Complementary fills, text, icons against surface | tertiary40 |
| on tertiary | (on tertiary) | Text and icons against tertiary | tertiary100 |
| tertiary container | on tertiary container | Complementary container against surface (input fields, a selected element) | tertiary90 |
| on tertiary container | (on tertiary container) | Text and icons against tertiary container | tertiary30 |
| error | on error | Attention-grabbing fills, icons, text against surface, indicating urgency | error40 |
| on error | (on error) | Text and icons against error | error100 |
| error container | on error container | Attention-grabbing fill against surface | error90 |
| on error container | (on error container) | Text and icons against error container | error30 |
| surface | on surface, on surface variant | Default background | neutral98 |
| on surface | (on any surface) | Text and icons on any surface or surface container | neutral10 |
| on surface variant | (on any surface) | Lower-emphasis text and icons on any surface or surface container | neutral-variant30 |
| surface container lowest | on surface | Lowest-emphasis container | neutral100 |
| surface container low | on surface | Low-emphasis container (elevated button, card) | neutral96 |
| surface container | on surface | Default container (top and bottom bars, navigation area) | neutral94 |
| surface container high | on surface | High-emphasis container (FAB, basic dialog) | neutral92 |
| surface container highest | on surface | Highest-emphasis container (input label, off switch) | neutral90 |
| inverse surface | inverse on surface | Background of elements that contrast against surface (snackbar) | neutral20 |
| inverse on surface | (on inverse surface) | Text and icons on inverse surface | neutral95 |
| inverse primary | (on inverse surface) | Actionable elements such as text buttons on inverse surface | primary80 |
| outline | (against surface) | Important boundaries (text field outline) | neutral-variant50 |
| outline variant | (against surface) | Decorative elements (dividers), and where other elements give 4.5:1 | neutral-variant80 |
| primary / secondary / tertiary fixed | on ... fixed, on ... fixed variant | Fill against surface, same tone in light and dark | primary90 / secondary90 / tertiary90 |
| primary / secondary / tertiary fixed dim | on ... fixed | Deeper fixed fill | 80 |
| on ... fixed | (on fixed) | Text and icons on fixed | 10 |
| on ... fixed variant | (on fixed) | Lower-emphasis text and icons on fixed | 30 |
| surface dim | on surface | Dimmest surface in both themes | neutral87 |
| surface bright | on surface | Brightest surface in both themes | neutral98 |

Other tokens in the file: background neutral98 / on background neutral10, surface variant neutral-variant90,
scrim neutral0, shadow neutral0, surface tint = primary.

### Primary

The most prominent components: FAB, high-emphasis buttons, active states. Figures: filled button in primary
with on primary label; FAB in primary container with on primary container text and icon.

### Secondary

Less prominent components such as filter chips. Figure: icon button in secondary container with an on
secondary container icon.

### Tertiary

Contrasting accents that balance primary and secondary, or draw attention to an element such as an input
field. Applied at the designer's discretion, for broader colour expression. Figure: selected element in
tertiary container with on tertiary container text.

### Error

Error states, such as an incorrect password in a text field. Error is static: it doesn't change in dynamic
schemes, but still adapts to light and dark.

### Surface

Neutral backgrounds and container colours for cards, sheets and dialogs. Surface container is the default;
the others build hierarchy and nested containers, especially in expanded layouts. The most common combination
is surface for the body and surface container for navigation; text and icons use on surface and on surface
variant on every surface. Mappings, surfaces especially, stay the same for each layout region across
breakpoints (body surface, navigation surface container on phone and tablet); add-on surfaces may join at
larger sizes if applied consistently. Neutral components (navigation bars, menus, dialogs) map to specific
surface container roles by default, which makers can remap. Default mapping figure: low on elevated button and
card; container on top and bottom bars; high on FAB and basic dialog; highest on an input label and an off
switch.

#### Inverse colors

Applied selectively for a colour reversed from the surrounding UI. Snackbar: inverse surface background,
inverse on surface text, inverse primary text button.

### Outline

Two outline colours against surface: outline for important boundaries (text field border); outline variant for
decoration (list dividers).

- Don't use outline for dividers: different contrast requirements; use outline variant.
- Don't use outline for components holding several elements, such as cards; use outline variant.
- Don't use outline variant to build hierarchy or define the boundary of targets (input and filter chips); use
  outline or another colour giving 3:1 with the surface.
- Caution: outline variant may border targets such as chips and buttons when the elements inside them (icons,
  text) meet 4.5:1.

### Add-on color roles

Most products won't need them; if unsure, ignore them.

**Fixed accent colors.** Primary, secondary and tertiary fixed keep one tone in light and dark, used instead of
the container role where that is wanted; fixed dim is a stronger tone with the same behaviour. Figures: FAB in
primary fixed stays the same across themes; FAB in primary container changes tone; primary fixed on a FAB,
primary fixed dim on an icon button container.
- Don't: fixed colours on a permissions-screen button: they don't follow the theme and are likely to cause
  contrast problems; avoid them where contrast matters.
- Do: use primary, secondary and tertiary where contrast is needed.

**On fixed accent colors.** On fixed for text and icons on the matching fixed colour; on fixed variant for
lower emphasis. Figure: a news banner with on primary fixed variant for de-emphasised and on primary fixed for
emphasised text.

**Bright and dim surface roles.** Surface dim (dimmest) and surface bright (brightest) keep their relative
brightness in both themes, whereas surface is brightest in light and dimmest in dark. Figures: body in surface
or surface bright with surface container navigation, light and dark; a large-screen chat with surface dim on the
navigation rail and surface bright on the chat window.

## Where Apple's guidance differs

- Material's role pairs guarantee 3:1; Apple requires 4.5:1 for text up to 17 pt
  (apple-foundations/accessibility.md#accessibility-07). Follow Apple for every on-colour pair that carries
  text.
- Material gives three accent groups (primary, secondary, tertiary) with distinct hues; Apple says never use one
  colour for different meanings and to choose a limited palette (apple-foundations/color.md#color-01,
  apple-foundations/color.md#color-29). Follow Apple: one accent hue, secondary and tertiary in grey.
- Material uses error colour for error states but does not require more than colour; Apple requires colour
  never to carry meaning alone (apple-foundations/color.md#color-07, apple-foundations/accessibility.md#accessibility-11).
  Follow Apple, which matches Dawid's status rule.
- Apple names text levels primary to quaternary plus placeholder and link (apple-foundations/color.md#color-22);
  Material has only on surface and on surface variant. Follow Apple's fuller set.

## For this system

Current tokens (`tokens-components.css`): `--ground` #F3F3F3, `--surface` #FFFFFF, `--sunken` #EBEBEB, `--rule`
#D6D6D6, `--rule-strong` #A6A6A6, `--text-faint` #8A8A8A, `--text-muted` #5E5E5E, `--text`/`--ink` #141414,
`--accent-subtle` #FAE6F0, `--accent-line` #E3A1C2, `--accent` #B0135F, `--accent-strong` #850D47, `--on-accent`
#FFFFFF, `--danger` #BF360C / `--danger-strong` #962A09 / `--danger-subtle` #FBE8E1, `--success` #00775A,
`--warning` #9A5B00, `--info` #0A5FA0. Ratios below are WCAG, measured.

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| color-roles-01 | Every component, custom ones included, maps to colour roles. | adopt | Component classes use role tokens only. | colour |
| color-roles-02 | Every role is a design token shared by design and code. | adopt | `:root` in `tokens-components.css`. | colour |
| color-roles-03 | Role pairs give at least 3:1 contrast. | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-07): follow Apple: text pairs 4.5:1 (7:1 target for small text), icons and boundaries 3:1. | colour, accessibility |
| color-roles-04 | Surface roles are for backgrounds and large low-emphasis areas. | adopt | `--ground` page, `--surface` raised areas, `--sunken` insets. | colour, surface |
| color-roles-05 | Container roles fill foreground elements and are never used for text or icons. | adopt | `--accent-subtle`, `--danger-subtle` and the other `-subtle` tokens are fills only. | colour |
| color-roles-06 | An "on" role is the text and icon colour for its paired fill, and only for it. | adopt | `--on-accent` on `--accent` (6.8:1); `--accent-strong` on `--accent-subtle` (8.2:1); `--danger-strong` on `--danger-subtle` (6.7:1); `--text` on any grey surface. | colour |
| color-roles-07 | A "variant" role is the lower-emphasis alternative of its pair. | adopt | `--text-muted` beside `--text`; `--rule` beside `--rule-strong`. | colour |
| color-roles-08 | Apply colours only in their intended pairs and layering orders. | adopt | The Colour page lists each fill with its allowed foreground; anything else is a defect. | colour |
| color-roles-09 | Don't put a fill's sibling fill on it as text (primary-container text on primary; on-surface on secondary container). | adopt | No `--accent-subtle` or `--accent-line` text on `--accent`; no `--text` on `--accent`. | colour |
| color-roles-10 | Assign accent roles by importance; be cautious changing roles for visual effect. | adopt | Accent only for its five uses (primary action, current place, selection, focus ring, link line). | colour |
| color-roles-11 | Primary roles for the most important actions and elements (FAB, high-emphasis button, active states). | adopt | `--accent` fill for the one primary button; accent for current place and selection. | colour, button, nav-item |
| color-roles-12 | Primary: high-emphasis fill, text and icons against surface; on primary: text and icons on it. | adopt | `--accent` #B0135F (6.8:1 on white, 6.1:1 on `--ground`); `--on-accent` #FFFFFF. | colour, button |
| color-roles-13 | Primary container: standout fill against surface for key components; on primary container for its content. | adopt | `--accent-subtle` #FAE6F0 fill (selection, current nav item) with `--accent-strong` #850D47 text. | colour, nav-item, data-table |
| color-roles-14 | Secondary roles for less prominent components (tonal buttons, filter chips, selected nav icon, dismissive button). | adapt | No second hue: secondary takes greys. Secondary button `--surface` with `--rule-strong` border and `--text` label; tonal fill `--sunken` with `--text`. Magenta keeps one meaning (apple-foundations/color.md#color-01). | colour, button |
| color-roles-15 | Tertiary roles for contrasting accents, badges, notifications, input emphasis, at the designer's discretion. | adapt | Apple differs (apple-foundations/color.md#color-29): follow Apple: no tertiary hue; badges use grey or the status colour with icon and word; never an extra accent. | colour |
| color-roles-16 | Error roles for error states (a wrong password in a text field). | adopt | `--danger` (5.6:1 on white) for error text and icons, `--danger-subtle` fill with `--danger-strong` text. Error always shows an icon and a word as well. | colour, text-field, status-label, inline-message |
| color-roles-17 | Error is static: it never changes with the scheme. | adopt | Status tokens fixed; status colours mean status only. | colour |
| color-roles-18 | Status colours must not rely on hue alone. | adopt | Dawid's rule: status always icon plus word plus colour; `--danger` and `--success` checked apart in the deuteranopia simulation (red-green colour blind reader) (apple-foundations/color.md#color-07, #color-08). | status-label, colour, accessibility |
| color-roles-19 | Surface: default background; on surface for text and icons on every surface; on surface variant for lower-emphasis text and icons. | adapt | Apple differs (apple-foundations/color.md#color-22): follow Apple's text levels: `--text` primary (18.4:1), `--text-muted` secondary (6.5:1), `--text-faint` placeholder and disabled only (3.5:1, below 4.5:1, so never for text that must be read). | colour, text-styles |
| color-roles-20 | Five surface container levels (lowest, low, default, high, highest) for hierarchy and nested containers. | adapt | Three grey levels (apple-foundations/color.md#color-21): `--surface` #FFFFFF (lowest, cards, fields), `--ground` #F3F3F3 (page), `--sunken` #EBEBEB (inset, highest). Depth beyond that comes from the four elevation levels. | colour, surface, panel |
| color-roles-21 | Use surface for the body and surface container for navigation. | adapt | Body on `--ground`, content cards on `--surface`; nav bar on its own grey surface token, distinct from the body. | surface, nav-bar, app-shell |
| color-roles-22 | Text and icons use on surface and on surface variant on every kind of surface. | adopt | Same text tokens on every grey; all text tokens tested on `--sunken` as well as white. | colour, text-styles |
| color-roles-23 | Keep each layout region's colour the same across breakpoints. | adapt | Desktop only: keep each region's surface token the same between the comfortable and compact densities and between pages. | layout, app-shell |
| color-roles-24 | Extra surface levels may join in larger layouts if applied consistently. | adopt | Any added surface token is used for the same region on every page. | surface |
| color-roles-25 | Neutral components (bars, menus, dialogs) have a default surface role that may be remapped. | adopt | Each component's surface token is named in its specs table. | menu, popover-dialog, top-bar |
| color-roles-26 | Default container mapping: low for elevated button and card; default for bars; high for FAB and dialog; highest for input label and off switch. | adapt | Cards and dialogs `--surface` white with elevation; bars on the ground grey; off switch track and inactive fills `--sunken`. | card, popover-dialog, switch, top-bar |
| color-roles-27 | Inverse surface, inverse on surface and inverse primary make an element the reverse of its surroundings (snackbar). | adapt | `--ink` #141414 fill with `--surface` #FFFFFF text (18.4:1) for tooltips and toasts; the action on it uses `--accent-line` #E3A1C2 (8.9:1 on ink). | tooltip, messages, colour |
| color-roles-28 | Outline for important boundaries such as a text field border. | adapt | Use `--rule-strong`, but it must give 3:1 on its surface: #A6A6A6 is 2.4:1 on white and 2.2:1 on `--ground`. Darken it to at least #949494 (3:1 on white) or #8A8A8A. | text-field, colour, accessibility |
| color-roles-29 | Outline variant for decorative elements such as dividers, and where other elements provide 4.5:1. | adopt | `--rule` #D6D6D6 for dividers and card borders. | divider, colour |
| color-roles-30 | Don't use outline for dividers; use outline variant. | adopt | Dividers are `--rule`, never `--rule-strong`. | divider |
| color-roles-31 | Don't use outline for components holding several elements, such as cards; use outline variant. | adopt | Card and panel borders `--rule`. | card, panel |
| color-roles-32 | Don't use outline variant to make hierarchy or mark the boundary of a target; use outline or a colour with 3:1 on the surface. | adopt | Field and control borders use the corrected `--rule-strong` (color-roles-28). | text-field, select, checkbox-radio |
| color-roles-33 | Outline variant may border chips and buttons when their contents meet 4.5:1. | adopt | Secondary buttons may use `--rule` when the label is `--text`. | button |
| color-roles-34 | Add-on roles are optional; ignore them unless needed. | adopt | No add-on tokens unless a page shows a need. | colour |
| color-roles-35 | Fixed and fixed dim accents keep one tone in light and dark themes. | leave | dark theme only: with one theme every token is fixed. | - |
| color-roles-36 | Don't use fixed colours where contrast is needed; use the main accent roles. | leave | dark theme only: the risk exists only when themes switch. | - |
| color-roles-37 | On fixed and on fixed variant for text and icons on fixed colours. | leave | dark theme only: no fixed colours. | - |
| color-roles-38 | Surface dim and surface bright keep their relative brightness in both themes. | leave | dark theme only: the light ramp already orders brightness. | - |
| color-roles-39 | A dimmer surface for navigation beside a bright surface for the main work area (dim rail, bright chat). | adopt | Nav bar on a grey darker than the white work area. | app-shell, nav-bar |
| color-roles-40 | Scrim is black (neutral0), shown beneath modal surfaces. | adapt | A scrim token: `--ink` at partial opacity behind dialogs. | popover-dialog, colour |
| color-roles-41 | Shadow is black (neutral0). | adapt | The four elevation shadows use the hueless `--ink`, never a tinted shadow. | elevation |
| color-roles-42 | Surface tint is the primary colour, layered for elevation. | adapt | No accent tint on surfaces: greys stay hueless; elevation is shadow only. | elevation, surface |
