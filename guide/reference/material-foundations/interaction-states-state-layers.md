---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "States: State layers"
source: https://m3.material.io/foundations/interaction/states/state-layers
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [interaction, colour, button, accessibility]
---

# States: State layers

> States show the interaction status of a component or UI element

## Page structure

Second of three tabs (Overview, State layers, Applying states). One "On this page" section, State layers, with sub-sections On colors and State layer tokens & values. Four figures: an exploded diagram of container / state layer / content (numbered 1-3), a spec drawing of the 40 dp state layer inside the 48 dp target (numbered 1-2), a second stacking diagram, and a figure of four overlay opacities (numbered 1-4). A token widget at the end that the capture rendered only as `Close`; its values are taken from Google's published token file. No do / don't pairs.

## Rules, guidance and values

### State layers

- A state layer is a semi-transparent covering on an element that shows its state. It visualises states systematically by opacity.
- It can cover the whole element or be a circular shape.
- Only one state layer applies at a given time.
- Going from the enabled style to a stateful style adds a state layer.
- The state layer is an overlay with a fixed opacity per state and the same colour as the content.
  - Example: container **secondary container**, content **on secondary container**: the layer is **on secondary container**.
  - Example: container **surface**, content **primary**: the layer is **primary**.
- Stacking order (figure): 1 container, 2 state layer, 3 content. The layer sits between container and content.
- Size: the state layer is 40 dp while the interactive target is 48 dp (figure: target larger than the layer).

### On colors

- By default the state layer colour comes from the component's content colour: the icon colour, or the label text colour if there is no icon.
- An on colour is the colour role used by content; each container colour has its own on colour (secondary container takes on secondary container).

### State layer tokens & values

- Each state has a fixed opacity; the layer uses the content colour (usually the on colour) at that opacity.
- Figure values: 1 hover +8%, 2 focus +10%, 3 press +10%, 4 drag +16%.
- The token widget was not readable. From Google's published token files, `md-sys-state` (https://github.com/material-components/material-web/blob/main/tokens/versions/latest/sass/_md-sys-state.scss):
  - `hover-state-layer-opacity`: 0.08
  - `focus-state-layer-opacity`: 0.1
  - `pressed-state-layer-opacity`: 0.1
  - `dragged-state-layer-opacity`: 0.16
  - `disabled-state-layer-opacity`: 0.38
- Focus ring, `md-sys-state-focus-indicator` (https://github.com/material-components/material-web/blob/main/tokens/versions/latest/sass/_md-sys-state-focus-indicator.scss): `thickness` 3px, `outer-offset` 2px, `inner-offset` -3px.

## Where Apple's guidance differs

- Focus: Material's focus state layer is a colour overlay. Apple says focus must not be shown by colour alone (apple-foundations/color.md#color-26). Follow Apple: focus always shows the focus ring as well as the layer. (Material's ring tokens already allow this.)
- Material's 48 dp target is a touch figure; the system's minimum target is 28 px, set from Apple's desktop sizes (apple-foundations/accessibility.md). Follow the system's 28 px floor for the layer-inside-target rule.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| interaction-states-state-layers-01 | Show interaction states with a semi-transparent overlay (state layer) of fixed opacity. | adopt | Tokens `--state-hover`, `--state-focus`, `--state-pressed`, `--state-dragged` as opacities; applied with a `::before` overlay or `color-mix()` over the container. | interaction, colour |
| interaction-states-state-layers-02 | The layer may cover the whole element or be a circular shape on part of it. | adapt | Dawid's rule: no pills or fully rounded shapes: the partial layer (icon buttons, checkbox, switch thumb) is a square with `--cut-s`, never a circle. | interaction, button, checkbox-radio, switch |
| interaction-states-state-layers-03 | Only one state layer at a time on an element. | adopt | When states combine, the stronger layer replaces the weaker (pressed over hover); they are not summed. | interaction |
| interaction-states-state-layers-04 | The state layer uses the content colour (the on colour; icon colour, else label colour). | adopt | Layer colour is `currentColor` of the content: grey ink on grey surfaces, `--on-accent` on accent buttons, `--accent` on accent-coloured text buttons. | interaction, colour |
| interaction-states-state-layers-05 | Stack order is container, then state layer, then content. | adopt | Overlay pseudo-element sits under the label and icon (`z-index` / paint order). | interaction |
| interaction-states-state-layers-06 | The state layer is smaller than the interactive target (40 dp in a 48 dp target). | adapt | The visible shape is at least the 28 px minimum and the whole visible shape is clickable; where a small icon's layer is drawn smaller, the hit area extends to 28 px. | interaction, button |
| interaction-states-state-layers-07 | Hover opacity 8%. | adopt | `--state-hover: .08`. | interaction |
| interaction-states-state-layers-08 | Focus opacity 10%. | adapt | Apple differs (apple-foundations/color.md#color-26): follow Apple: `--state-focus: .10` layer plus the focus ring is required; the layer alone is never the focus cue. | interaction, accessibility |
| interaction-states-state-layers-09 | Pressed opacity 10%. | adopt | `--state-pressed: .10`. | interaction |
| interaction-states-state-layers-10 | Dragged opacity 16%. | adopt | `--state-dragged: .16`. | interaction |
| interaction-states-state-layers-11 | Disabled content at 38% opacity (token `disabled-state-layer-opacity` 0.38). | adopt | `--state-disabled: .38` on disabled content. | interaction |
| interaction-states-state-layers-12 | Focus indicator ring 3 px thick, 2 px outside the element (inner variant inset 3 px). | adopt | `--focus-ring-w: 3px`, `--focus-ring-offset: 2px` (inset `-3px` inside clipped containers such as table cells); ring in `--accent-strong`, following the cut-corner shape. | interaction, accessibility |
