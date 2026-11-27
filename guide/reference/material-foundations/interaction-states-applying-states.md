---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "States: Applying states"
source: https://m3.material.io/foundations/interaction/states/applying-states
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [interaction, accessibility, button, card, top-bar, nav-bar, nav-item, tabs, popover-dialog, menu, elevation, motion]
---

# States: Applying states

> States show the interaction status of a component or UI element

## Page structure

Third of three tabs (Overview, State layers, Applying states). "On this page": Enabled, Disabled, Hover, Focused, Pressed, Dragged. Every state section follows the same pattern: a definition, a figure of one component in that state, a list of components that **do** inherit it with a four-component numbered figure, a list of components that **don't**, a single "close Don't" figure (an app bar or FAB shown wrongly in the state), then a "Behavior" sub-section with captioned videos (ten videos in all). Focused has an extra sub-section, Keyboard focus indicator. No do figures, only don'ts; no token widget.

## Rules, guidance and values

### Enabled

- Communicates an interactive component; uses each component's default styling. Figure: button, FAB, switch, text field enabled.

### Disabled

- Communicates that a component is not interactive, shown by colour changes and reduced elevation.
- Disabled states don't need to meet Material's contrast requirements.
- Inherited by action, selection and input components: buttons, cards, checkboxes, chips, list items, radio buttons, switches, text fields. Figure: checkbox, icon button, radio button, segmented button disabled.
- Not inherited by communication, containment, navigation and some action components: app bars, badges, dialogs, FABs, menus, navigation bar / drawer / rail, sheets, tabs, tooltips.
- Don't: if the FAB's action is unavailable, the FAB should not appear (not be shown disabled).
- Behaviour: disabled components can't be focused, dragged or pressed and don't change state on tap or hover (video: a disabled button doesn't take hover or other state layers). Any number of disabled components may be in a layout (figure: disabled redo and checklist icon buttons).

### Hover

- Starts when the user pauses a cursor over an interactive element.
- A lower-emphasis surface overlay, applied to the whole component, to elements within it, or as a circular shape over part of it.
- Inherited by action, selection and input components: buttons, cards, checkbox, chips, date and time pickers, list items, slider, switch, text fields. Figure: FAB, icon button, chip, segmented buttons hovered.
- Not inherited by communication, containment or navigation components: app bars, badges, dialogs, menus, navigation bar / drawer / rail, sheets, tabs.
- Don't: the whole app bar in hover state; the actionable components inside it take hover, not the bar.
- Behaviour: appears and disappears with a low-emphasis animated fade. Can combine with focused, activated, selected or pressed (video: selected filter chip also hovered). Only one hover state at a time in a layout, following the cursor.

### Focused

- The user has highlighted an element with keyboard or voice. Focus applies to all interactive components.
- A higher-emphasis surface overlay, applied to the whole component, elements within it, or a circular shape over part.
- Inherited by action, selection and input components: buttons, cards, checkbox, chips, date and time pickers, list items, selection controls, text fields. Figure: FAB, icon button, chip, segmented buttons focused.
- Not inherited by most communication, containment or navigation components: app bars, badges, banner, card, dialogs, navigation bar / drawer / rail, sheets. (The page lists card under both inherits and doesn't; read as: a card that is itself actionable takes focus, a containment card does not.)
- Don't: the whole app bar in focus state; its actionable components take focus.
- Keyboard focus indicator: people use Tab or other shortcuts to move through links, buttons and chips. A tabbed-to element shows its focused state with a ring-like keyboard focus indicator, which tells web users where they are. While focused it can be acted on with the keyboard. Figure: filled button with the ring. (Ring values from `md-sys-state-focus-indicator`: 3px thick, 2px outer offset; see interaction-states-state-layers.)
- Behaviour: started by Tab (or equivalent). Can combine with hover, activated or selected (figure: selected filter chip also focused). Only one focus state at a time in a layout (video: focus on one card at a time).

### Pressed

- A user-initiated tap or click by cursor, keyboard or voice. Applies to all interactive components.
- Pressed triggers a change in composition and should be high emphasis.
- A ripple overlay signifies pressed: whole component, elements within it, or a circular shape over part.
- Some components, such as buttons or cards, can take elevation to signify pressed (figure: pressed button with elevation).
- Inherited by action, selection and some containment components: buttons, cards, checkbox, chips, list items, text fields. Figure: FAB, icon button, chip, segmented button pressed.
- Not inherited by communication, navigation or some containment components: app bars, badges, bottom navigation, dialogs, menus, sheets, tabs.
- Don't: the whole app bar in pressed state; its actionable components take it.
- Behaviour: started by keyboard or voice input on an element; activated states appear in user-initiated order. Can combine with hovered, focused, activated or selected. Only one pressed state at a time in a layout.

### Dragged

- The user presses and moves an element. Should be low emphasis so it doesn't distract from the task.
- A lower-emphasis overlay on the whole component or elements within it.
- Some components (list items, chips, cards) can take elevation to signify dragged (figure: dragged list item).
- Inherited by some containment and selection components: cards, chips, list items, sliders.
- Not inherited by action, communication, navigation or some containment components: app bars, badges, buttons, dialogs, menus, navigation bar / drawer / rail.
- Don't: components needing consistent placement, like an app bar, should not take a dragged state.
- Behaviour: started when the user touches and holds an element (tap or click). Only one dragged state at a time in a layout.

## Where Apple's guidance differs

- Disabled contrast: Material exempts disabled states from contrast requirements. Apple's notes do not exempt them and ask that disabled differ by more than colour (apple-foundations/accessibility.md#accessibility-11). Follow Apple: disabled may be low contrast (WCAG also exempts it) but must also show a non-colour cue where meaning depends on it, and the reason it is disabled should be discoverable.
- Pressed by circular ripple: no Apple counterpart; the circular shape is left under Dawid's rule.
- Elevation lift on press or drag must not shift layout: Apple asks that items growing on hover or focus don't overlap neighbours (apple-foundations/layout.md#layout-21). Follow Apple together with the system's "nothing moves on a state change".

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| interaction-states-applying-states-01 | Enabled uses each component's default styling. | adopt | The rest look is the component's base class. | interaction |
| interaction-states-applying-states-02 | Disabled is shown by colour change and reduced elevation. | adapt | Content and container at `--state-disabled` (.38) grey, shadow removed (level 0). | interaction, elevation |
| interaction-states-applying-states-03 | Disabled states need not meet contrast requirements. | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-11): follow Apple: contrast exemption kept, but disabled also changes cursor (`not-allowed`) and keeps its label readable enough to say what it is. | interaction, accessibility |
| interaction-states-applying-states-04 | Action, selection and input components (buttons, cards, checkboxes, chips, list items, radios, switches, text fields) can be disabled. | adopt | Their pages show a disabled state. | button, card, checkbox-radio, switch, text-field, select |
| interaction-states-applying-states-05 | Communication, containment and navigation components (app bars, badges, dialogs, FABs, menus, nav, sheets, tabs, tooltips) are not disabled. | adopt | Top bar, nav bar, dialog, menu, tooltip, status label have no disabled state. | top-bar, nav-bar, popover-dialog, menu, tooltip, status-label |
| interaction-states-applying-states-06 | If a primary floating action is unavailable, hide it rather than show it disabled. | adopt | Applies to the system's primary page action when it has no use in the current context. | button, page-header |
| interaction-states-applying-states-07 | Disabled components can't be focused, dragged or pressed and don't react to hover. | adapt | `disabled` attribute (or `aria-disabled` plus no handlers); no state layers on disabled. Where a disabled control must explain itself it stays focusable with `aria-disabled` and a tooltip. | interaction, accessibility |
| interaction-states-applying-states-08 | Any number of disabled items may appear in a layout. | adopt | | interaction |
| interaction-states-applying-states-09 | Hover is a lower-emphasis overlay on the whole component, an element within it, or a circular part. | adapt | `--state-hover` layer; Dawid's rule: no pills or fully rounded shapes: a partial layer is a `--cut-s` square, not a circle. | interaction |
| interaction-states-applying-states-10 | Action, selection and input components take hover (buttons, cards, checkbox, chips, pickers, list items, slider, switch, text fields). | adopt | | interaction |
| interaction-states-applying-states-11 | Containers and bars (app bars, badges, dialogs, menus, nav, sheets, tabs) don't take hover as a whole; their actionable children do. | adopt | `c-top`, `c-navbar`, `c-panel` have no hover; nav items, tabs, menu items inside them do. | interaction, top-bar, nav-bar, menu, tabs |
| interaction-states-applying-states-12 | Hover appears and disappears with a low-emphasis fade. | adopt | `transition: background-color var(--d-state) var(--ease-state)`; none under `prefers-reduced-motion`. | interaction, motion |
| interaction-states-applying-states-13 | Hover can combine with focus, activated, selected or pressed. | adopt | | interaction |
| interaction-states-applying-states-14 | Only one hover at a time in a layout. | adopt | Follows from `:hover`; no sticky hover left after the pointer moves. | interaction |
| interaction-states-applying-states-15 | All interactive components take focus. | adopt | Every interactive element is reachable by Tab and shows focus. | interaction, accessibility |
| interaction-states-applying-states-16 | Focus is a higher-emphasis overlay than hover. | adopt | `--state-focus` (.10) above `--state-hover` (.08). | interaction |
| interaction-states-applying-states-17 | Bars, banners, dialogs, sheets and containment cards don't take focus as a whole; their actionable children do. | adapt | Dialogs move focus to their first control; a dialog or panel gets `tabindex=-1` only as a focus target, without a ring. | interaction, popover-dialog, top-bar |
| interaction-states-applying-states-18 | A tabbed-to element shows a ring-like keyboard focus indicator. | adopt | `:focus-visible` ring, `--focus-ring-w` 3px at 2px offset, following the cut corners. Matches apple-foundations/accessibility.md#accessibility-24. | interaction, accessibility |
| interaction-states-applying-states-19 | A focused element can be acted on with the keyboard. | adopt | Enter / Space activate; arrow keys inside composite widgets. | interaction, accessibility |
| interaction-states-applying-states-20 | Focus can combine with hover, activated or selected. | adopt | | interaction |
| interaction-states-applying-states-21 | Only one focus at a time in a layout. | adopt | | interaction |
| interaction-states-applying-states-22 | Pressed applies to all interactive components by pointer, keyboard or voice and is high emphasis. | adopt | `:active` plus keydown style; `--state-pressed` layer. | interaction |
| interaction-states-applying-states-23 | Pressed is shown by a ripple overlay, possibly circular. | adapt | Dawid's rule: no pills or fully rounded shapes: no circular ripple; pressed is the flat `--state-pressed` layer over the whole shape, fading in over `--d-state`. | interaction, motion |
| interaction-states-applying-states-24 | Buttons and cards may take elevation when pressed. | adapt | Apple differs (apple-foundations/layout.md#layout-21): follow Apple: shadow may change one level, the element never moves or grows. | interaction, elevation, card, button |
| interaction-states-applying-states-25 | Buttons, cards, checkbox, chips, list items, text fields take pressed; app bars, badges, bottom navigation, dialogs, menus, sheets, tabs don't as a whole. | adopt | | interaction |
| interaction-states-applying-states-26 | Pressed can combine with hovered, focused, activated or selected. | adopt | | interaction |
| interaction-states-applying-states-27 | Only one pressed at a time in a layout. | adopt | | interaction |
| interaction-states-applying-states-28 | Dragged is low emphasis, a lower overlay on the component. | adopt | `--state-dragged` (.16) layer on the dragged item. | interaction |
| interaction-states-applying-states-29 | List items, chips and cards may take elevation while dragged. | adopt | Dragged item lifts to the top elevation level; the slot it left stays in place so nothing else moves until drop. | interaction, elevation, card |
| interaction-states-applying-states-30 | Cards, chips, list items, sliders can be dragged; buttons, bars, dialogs, menus and nav can't. | adopt | Drag only on reorderable rows and cards; with a button or menu alternative (apple-foundations/accessibility.md#accessibility-20). | interaction, card, data-table |
| interaction-states-applying-states-31 | Components needing fixed placement, like the app bar, never take a dragged state. | adopt | | top-bar, app-shell |
| interaction-states-applying-states-32 | Only one dragged item at a time in a layout. | adopt | | interaction |
