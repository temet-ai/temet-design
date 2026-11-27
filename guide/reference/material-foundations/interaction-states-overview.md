---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "States: Overview"
source: https://m3.material.io/foundations/interaction/states/overview
also_served_at: [https://m3.material.io/foundations/interaction/states]
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [interaction, accessibility, button]
---

# States: Overview

> States show the interaction status of a component or UI element

## Page structure

Page with three tabs: Overview, State layers, Applying states. This tab opens with three summary bullets and a Resources table (one row: Design Kit, Available). Then a numbered list of six states, each a link to its section in Applying states with a one-sentence definition, interleaved with six single-component figures in pairs (enabled / disabled button, hovered / focused button, pressed button / dragged chip), each with a short caption. No do / don't pairs, no token widget.

## Rules, guidance and values

Summary bullets:
- States have two visual indicators, to ensure accessibility.
- States can be combined, for example selection and hover.
- Apply states consistently across components.

The six states:
1. Enabled: communicates an interactive component or element. Figure: enabled button has strong contrast between container and text.
2. Disabled: communicates an inoperable component or element. Figure: disabled button has low-contrast grey text on a grey container.
3. Hover: the cursor is placed over an interactive element. Figure: cursor over a button.
4. Focused: the user has highlighted an element with an input method such as keyboard or voice. Figure: focused button keeps strong contrast between container and text.
5. Pressed: communicates a user tap. Figure: pressed button keeps strong contrast.
6. Dragged: the user presses and moves an element. Figure: dragged chip.

## Where Apple's guidance differs

Apple agrees on every point. Its demand that state not rest on colour alone (apple-foundations/accessibility.md#accessibility-11) matches Material's "two visual indicators".

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| interaction-states-overview-01 | Every state is shown by two visual indicators, not one. | adopt | Each state on the interaction page names its two cues (for example focus: state layer plus focus ring; selected: surface plus check or bar). Matches apple-foundations/accessibility.md#accessibility-11. | interaction, accessibility |
| interaction-states-overview-02 | States can combine (selected plus hover, focus plus pressed) and the combination must read. | adopt | Interaction page shows the combined looks; state layers stack on top of the selected surface. | interaction |
| interaction-states-overview-03 | Apply states the same way across all components. | adopt | One set of state tokens used by every `c-*` component; component pages list only what differs. | interaction |
| interaction-states-overview-04 | The state set is enabled, disabled, hover, focused, pressed, dragged. | adapt | The system's set is rest (enabled), hover, focus, pressed, selected, disabled, plus dragged where a component can be dragged. | interaction |
| interaction-states-overview-05 | Enabled keeps strong contrast between container and content. | adopt | Rest-state token pairs meet 4.5:1 text and 3:1 non-text. | interaction, colour |
| interaction-states-overview-06 | Disabled reads as inoperable through low contrast grey on grey. | adopt | Disabled uses grey tokens at reduced opacity (see applying-states). | interaction, colour |
| interaction-states-overview-07 | Focused, hovered and pressed states keep strong container-to-content contrast. | adopt | State layers are light overlays that do not drop text contrast below AA. | interaction, colour |
