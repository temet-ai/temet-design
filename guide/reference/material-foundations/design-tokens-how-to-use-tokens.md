---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Design tokens: How to use tokens"
source: https://m3.material.io/foundations/design-tokens/how-to-use-tokens
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [overview]
---

# Design tokens

> Design tokens are the building blocks of all UI elements. The same tokens are used in designs, tools, and code.

## Page structure

Tab "How to use tokens". "On this page": Download Material baseline tokens; Use tokens in Figma. The Figma
section is H3 tasks (Generate tokens; Update token values, with two H4 methods; Use tokens in product
mock-ups; Use tokens with the Material Design Kit; Export tokens), each a numbered step list with menu paths
in bold. No figures, tables, do / don't pairs or token widgets. Next: Gestures.

## Rules, guidance and values

- Download: the baseline theme (tokens with default values) is a Design System Package (DSP) from
  github.com/material-foundation/material-tokens, to customise and use in designs and code.
- Figma (tool steps, briefly): install the Material Theme Builder plugin. Generate: Plugins > Material Theme
  Builder > Open Plugin > Get started creates "material-theme" with baseline values; the artboard gets light
  and dark tonal palettes and a default type scale; tokens become Figma styles. Update: via the plugin
  (colours only) or by editing the Figma style (Go to style definition, adjust icon or Edit style). Mock-ups:
  apply the styles instead of setting colour or type by hand, so developers read the choices correctly. Design
  Kit: duplicate it, open the plugin, select components and "swap" to replace baseline styles with yours.
  Export: Export tab, pick a format (Android, Jetpack Compose), name the .zip, Save.

## Where Apple's guidance differs

No Apple counterpart on this topic.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| design-tokens-how-to-use-tokens-01 | Publish the baseline tokens with default values in a downloadable file. | adapt | `tokens-components.css` is the file; the overview links it. | overview |
| design-tokens-how-to-use-tokens-02 | Generate tokens with a tool (Theme Builder) including light and dark palettes and a type scale. | adapt | Tokens are hand-written; light palette and type tokens only (dark theme not made). | overview, colour, typography |
| design-tokens-how-to-use-tokens-03 | Change a value in one place (the style definition) so every use updates. | adopt | Edit `:root` only. | overview |
| design-tokens-how-to-use-tokens-04 | In mock-ups apply token styles, never hand-set colour or type. | adopt | Guide drawings and `.extra.css` use tokens only. | overview |
| design-tokens-how-to-use-tokens-05 | Swap a kit's baseline styles for the product's own in one step. | adapt | Components reference role tokens, so changing `:root` re-themes every `c-*` class. | overview |
| design-tokens-how-to-use-tokens-06 | Export tokens to the target platform's format. | adapt | The web is the only platform; CSS is the export. | overview |
