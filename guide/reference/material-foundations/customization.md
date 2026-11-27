---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Customizing Material
source: https://m3.material.io/foundations/customization
section: Foundations
read: in full
applies_to_desktop: partly
guide_pages: [colour, typography, overview]
---

# Customizing Material

> Customization creates unique branded products with familiar patterns and accessible interactions

## Page structure

No tabs. "On this page": Dynamic color makes personal devices feel personal; Get started; Custom color
schemes. The page opens with a hero figure (four identical mobile screens in four colour sets). Six figures in
all, each with a one-line caption beneath: the hero, an animation of three source colours recolouring a UI,
a collage of a user's green preference flowing through system UI, a screenshot of the Material Theme Builder
Figma plugin beside a purple tonal range, a sequence from four brand swatches into the Theme Builder and a
plant-care app, and an annotated mobile screenshot with labels mapping elements to colour roles
(on-surface, primary). H2 sections with H3/H4 subsections; one bulleted list per subsection. No do / don't
pairs, no tables, no token widgets. Ends with previous (Style guide: UX writing best practices) and next
(Desktop: Overview) links.

## Rules, guidance and values

### Dynamic color makes personal devices feel personal
- M3 lets brand colours and personal colour preferences meet; the colour system reflects an app's design
  sensibility while honouring the user's settings.
- With dynamic colour enabled an app keeps the colours that define it while users control the styles that matter to them.
- Applying a brand colour system: with dynamic colour and M3 schemes, app colours adapt to user settings
  automatically. M3 supports systematic custom parameters to define and keep brand styles.
- The colour system handles accessible contrast, legibility, interaction states and component structure
  automatically. Dynamic colour also works for custom (non-Material) components.
- Caption: apps can take colours from baseline schemes, user-generated dynamic colours, or custom colours.

### Get started
- Build a custom colour scheme with the M3 colour system to use personalisation.
- Implement a custom theme that user-generated schemes can map to, so the app respects device and app settings.
- A custom theme also gives a fallback scheme for users without dynamic colour.
- Caption: a user-generated scheme can flow through apps that use a custom theme.
- Set-up and tutorials: dynamic colour is both a user setting and a developer choice; apply it selectively
  beside the brand scheme (e.g. a profile or account screen reflects the user's colours).
- Set-up: existing brand parameters can be integrated with Material for consistent use; or start from scratch
  with a complete new colour system.
- Tool steps (recorded briefly): dynamic colour codelab; Material Theme Builder Figma plugin with code export,
  creating colour and type tokens as Figma styles, exportable to several code formats. Tokens are the source
  of truth for style values. Material tokens ship as theme files including Design System Package (DSP), a
  cross-platform design-system file format.

### Custom color schemes
- Input one or more colours in the Theme Builder; a second or third is optional and influences the scheme.
- Map app colours to the custom scheme's source colours so roles follow dynamic-colour logic.
- Brand colours go in as a single colour or a full brand palette with a range of tones.
- With a single brand colour or a limited palette, use the primary brand colour as the source colour; the tool
  generates complementary tones.
- Caption: brand attributes (left) generate and apply a scheme (right).
- Color roles: key colours get roles mapped to component elements. Five essential groups: Primary, Secondary,
  Tertiary, Neutral, Neutral Variant. An input colour generates a tonal palette filling roles such as primary,
  on-primary, primary container.
- Caption: colour roles in the Plant Care UI mapped to design tokens.

## Where Apple's guidance differs

- Apple keeps the accent sparing: primary actions and status-like indicators only
  (apple-foundations/branding.md#branding-02); Material spreads source colours over primary, secondary and
  tertiary groups. Follow Apple.
- Apple: a user-chosen system accent may replace the app accent (apple-foundations/color.md#color-24).
  Material says the same through dynamic colour; both conflict with the fixed palette, so neither is followed.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| customization-01 | Keep the brand's defining colours while staying inside a systematic colour scheme. | adopt | Magenta accent plus hueless greys, all as role tokens. | colour |
| customization-02 | Let the user's chosen colours (dynamic colour) recolour the app. | adapt | Static colour: no dynamic colour; the fixed palette is the only scheme. | colour |
| customization-03 | The colour system guarantees accessible contrast, legibility and state colours for every role. | adapt | No generator: each role pair is checked by hand against contrast and colour-blind checks (design-guide-review skill). | colour, accessibility |
| customization-04 | Custom (non-system) components take colour from the same scheme. | adopt | Every `x-` and `c-` class uses colour tokens only (BRIEF). | colour |
| customization-05 | Build a custom theme that maps to the system's roles, with a fallback scheme. | adapt | The `:root` block in `tokens-components.css` is the single theme; no fallback needed. | colour |
| customization-06 | Apply personal colour selectively in personal spaces (profile screens). | adapt | Static colour: personal spaces use the same palette; no per-user colour. | colour |
| customization-07 | Integrate existing brand parameters rather than starting over. | adopt | Accent and faces are the brand parameters; the system builds on them. | colour, typography |
| customization-08 | Use a tool (Theme Builder) to generate colour and type tokens and export them to code. | adapt | Tokens are written by hand in `tokens-components.css`; that file is the source of truth. | colour, typography |
| customization-09 | Keep tokens as the single source of truth for style values, in a shareable format (DSP). | adapt | `tokens-components.css` `:root`; the guide reads its values from it. | overview |
| customization-10 | Generate a scheme from one to three source colours. | adapt | One accent, five steps (`--accent-subtle`, `--accent-line`, `--accent`, `--accent-strong`, `--on-accent`). | colour |
| customization-11 | With one brand colour, use it as the primary source and derive complementary tones. | adopt | Accent steps derive from `--accent` #B0135F. | colour |
| customization-12 | Five colour groups: primary, secondary, tertiary, neutral, neutral variant. | adapt | Apple differs (apple-foundations/branding.md#branding-02): follow Apple: one accent group plus hueless neutrals and status colours; no secondary or tertiary accent. | colour |
| customization-13 | Each palette fills paired roles (primary, on-primary, primary container). | adapt | `--accent` / `--on-accent` / `--accent-subtle`; surfaces `--surface`, `--sunken`, `--ground` with `--text`. | colour |
| customization-14 | Map UI elements to colour roles and show the mapping on an annotated screenshot. | adopt | Colour page anatomy marks naming the role on each part. | colour |
