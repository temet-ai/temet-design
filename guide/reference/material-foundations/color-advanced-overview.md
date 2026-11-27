---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Advanced customizations: Overview
source: https://m3.material.io/styles/color/advanced/overview
also_served_at: [https://m3.material.io/styles/color/advanced]
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [colour]
---

# Advanced customizations: Overview

> Apply, define, or adjust colors to create a fine-tuned, unique color experience

## Page structure

First of four tabs (Overview, Apply colors, Define new colors, Adjust existing colors). "On this page": Apply colors; Define new colors; Adjust existing colors. One intro sentence and one collage figure with caption, then each section is one sentence and two or three linked items, each with a one-line description. A table of contents for the other tabs; no do / don't pairs, tables or token widgets.

## Rules, guidance and values

- Advanced customisations are one of three actions: applying, defining or adjusting colours. They range from changing a component's default colour mapping to creating new colour roles.
- Figure: green primary mapped to a custom volume component; a custom teal tertiary role on a weather widget; a custom orange caution colour; an avatar illustration in yellow, red and green themes. Caption: customisations include remapping colours on components, defining colours beside the scheme, defining custom roles and applying dynamic colour to imagery.
- Apply colors (colours in places or ways not provided by default): combine multiple schemes (e.g. baseline plus a dynamic content-based scheme); map or remap colours onto UI elements (change a component's default mapping, or colour your own components).
- Define new colors (extend the default roles): define static colours (formerly custom colours), which stay fixed in a dynamic scheme and suit semantic colours; define custom colour roles beside the 26+ standard roles.
- Adjust existing colors (control the algorithm's output): define your own baseline scheme from input colours; define your own dynamic scheme from algorithm rules; use colour fidelity so scheme colours better match input colours.

## Where Apple's guidance differs

No Apple counterpart on this topic.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| color-advanced-overview-01 | Treat colour customisation as one of three actions: apply existing roles in new places, define new colours, or adjust existing ones; choose the lightest that works. | adopt | The colour page's "adding a colour" guidance orders them: reuse a token, then add a role set, then change a value. | colour |
| color-advanced-overview-02 | The scheme has a fixed set of standard roles (26+) that customisations extend rather than replace. | adapt | The `:root` colour tokens are the standard set; additions follow their naming and pairing. | colour |
| color-advanced-overview-03 | Semantic colours are defined as static colours that never change with the scheme. | adopt | Status tokens (`--info`, `--success`, `--warning`, `--danger`, `--neutral`) are fixed and mean status only. | colour, status-label |
