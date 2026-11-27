---
session_id:
  - 702eec7a-648c-49b5-bac2-3e5dde9cdd4a
component: switch
title: Switch
sources:
  apple:
    - title: Toggles (switch sections and the macOS choice between switch, checkbox and radio)
      url: https://developer.apple.com/design/human-interface-guidelines/toggles
  material:
    - title: Switch – overview
      url: https://m3.material.io/components/switch/overview
    - title: Switch – specs
      url: https://m3.material.io/components/switch/specs
    - title: Switch – guidelines
      url: https://m3.material.io/components/switch/guidelines
    - title: Switch – accessibility
      url: https://m3.material.io/components/switch/accessibility
    - title: Switch tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-switch.scss
---

# Switch: reference notes

The system's `switch` page covers the control that turns one setting on or off and applies the change at once. Apple's Toggles page maps here through its switch guidance (macOS "Switches", and the iOS list-row rule as background) and its macOS passages that choose between switch, checkbox and radio. Material maps through the four Switch tabs and the switch token file. Apple has no `settings.md` page in the downloaded set, so there is nothing from it. The current page is `page("switch", ...)` with `_sw` and `_set_row` in `pages_components.py`; the class is `.c-switch` (a native checkbox with `role="switch"`, drawn with `appearance: none`) in `tokens-components.css`, with its disabled rules and the settings row (`.x-set`, `.x-set-row`) in `components.extra.css`.

## Apple

### Usage
- A toggle lets people choose between a pair of opposing states, like on and off, using a different appearance for each. Switch is one style; checkbox is another.
- Use a toggle to choose between two opposing values that affect the state of content or a view. For other actions, such as choosing from a list, use another component (a pop-up button).
- macOS: prefer a switch for settings you want to emphasise. A switch has more visual weight than a checkbox, so it suits a control that does more than a checkbox typically does, such as turning on or off a group of settings instead of one.
- In general, do not replace a checkbox with a switch; keep an existing checkbox.
- Use a checkbox, not a switch, for a hierarchy of settings.
- Use switches, checkboxes and radio buttons in the window body, not the window frame; avoid them in a toolbar or status bar.

### Anatomy
- Apple names no parts for the switch. The page treats the switch as a control with an optional label that describes the state it controls, and, in a list row, with the row content giving the context.
- The artwork shows the switch as a pair of labelled controls (on and off); iOS artwork shows a green track when on.

### Variants and styles
- Regular switch and mini switch (macOS). Within a grouped form a mini switch controls a single row; a regular switch can be the primary setting with mini switches for subordinate settings.
- iOS and iPadOS: the switch style only in a list row. Outside a list, a button that behaves like a toggle (an icon whose background changes with state).
- No "small" size is named on the page, only regular and mini.

### States
- On and off. Make the difference obvious: add or remove a colour fill, show or hide the background shape, or change inner details. Avoid relying solely on colour, because not everyone can perceive it.
- Default switch colour on iOS is green; change it only if necessary (for example the app's accent colour), and make sure it contrasts enough with the uncoloured appearance to be perceptible.

### Behaviour
- Apple gives no keyboard, timing or animation guidance for the switch.
- A switch manages the state of something; the effect is the state change itself.
- iOS: a list row's content gives the context, so a switch there needs no label of its own.

### Best practices
- **Use a toggle to help people choose between two opposing values that affect the state of content or a view.**
- **Clearly identify the setting, view, or content the toggle affects.** Context is usually enough; in macOS a label may describe the state.
- **Make sure the visual differences in a toggle's state are obvious.** Avoid colour alone.
- **Prefer a switch for settings that you want to emphasize** (macOS).
- **Within a grouped form, consider using a mini switch to control the setting in a single row.** Its height is similar to buttons and other controls, so rows have a consistent height. For a hierarchy of settings in a grouped form, a regular switch for the primary and mini switches for subordinates.
- **In general, don't replace a checkbox with a switch.**
- **Use switches, checkboxes, and radio buttons in the window body, not the window frame.**
- **iOS and iPadOS: use the switch style only in a list row; change its default colour only if necessary; outside a list, use a button that behaves like a toggle; avoid a label that explains the button's purpose.**

### Do and don't
- Do: a switch for an emphasised setting or a group of settings; a mini switch for a single row in a grouped form; keep the label or surrounding context clear.
- Don't: replace a checkbox with a switch; place a switch in a toolbar or status bar; use colour alone to show on or off; use a switch outside a list on iOS.

### Measurements
- None given. The only sizing statement: a mini switch's height is similar to buttons and other controls, so it gives consistent row heights.

### Accessibility
- Do not rely solely on colour to show state.
- No further accessibility text on the page.

### macOS
- Switch, checkbox and radio are all available. The whole macOS Switches section is covered above: emphasise with a switch; mini switch for a single row in a grouped form; regular for the primary setting and mini for subordinates; keep checkboxes; keep all three in the window body.

### Other platforms
- iOS and iPadOS: switch only in a list row, no label needed, default green, toggle button elsewhere (as above). tvOS, visionOS, watchOS: no additional considerations.

### Rules in full

Every rule the page states as a bold lead, word for word with its explanation, from the page body and its macOS section (other platforms are summarised above).

#### Toggles (https://developer.apple.com/design/human-interface-guidelines/toggles)

*Best practices*

- **Use a toggle to help people choose between two opposing values that affect the state of content or a view.** A toggle always lets people manage the state of something, so if you need to support other types of actions — such as choosing from a list of items — use a different component, like a pop-up button.
- **Clearly identify the setting, view, or content the toggle affects.** In general, the surrounding context provides enough information for people to understand what they’re turning on or off. In some cases, often in macOS apps, you can also supply a label to describe the state the toggle controls. If you use a button that behaves like a toggle, you generally use an interface icon that communicates its purpose, and you update its appearance — typically by changing the background — based on the current state.
- **Make sure the visual differences in a toggle’s state are obvious.** For example, you might add or remove a color fill, show or hide the background shape, or change the inner details you display — like a checkmark or dot — to show that a toggle is on or off. Avoid relying solely on different colors to communicate state, because not everyone can perceive the differences.

*Platform considerations > macOS*

- **Use switches, checkboxes, and radio buttons in the window body, not the window frame.** In particular, avoid using these components in a toolbar or status bar.
- **Prefer a switch for settings that you want to emphasize.** A switch has more visual weight than a checkbox, so it looks better when it controls more functionality than a checkbox typically does. For example, you might use a switch to let people turn on or off a group of settings, instead of just one setting. For developer guidance, see switch.
- **Within a grouped form, consider using a mini switch to control the setting in a single row.** The height of a mini switch is similar to the height of buttons and other controls, resulting in rows that have a consistent height. If you need to present a hierarchy of settings within a grouped form, you can use a regular switch for the primary setting and mini switches for the subordinate settings. For developer guidance, see GroupedFormStyle and ControlSize.
- **In general, don’t replace a checkbox with a switch.** If you’re already using a checkbox in your interface, it’s probably best to keep using it.
- **Use a checkbox instead of a switch if you need to present a hierarchy of settings.** The visual style of checkboxes helps them align well and communicate grouping. By using alignment — generally along the leading edge of the checkboxes — and indentation, you can show dependencies, such as when the state of a checkbox governs the state of subordinate checkboxes.
- **Consider using radio buttons if you need to present a set of more than two mutually exclusive options.** When people need to choose from options in addition to just “on” or “off,” using multiple radio buttons can help you clarify each option with a unique label.
- **Consider using a label to introduce a group of checkboxes if their relationship isn’t clear.** Describe the set of options, and align the label’s baseline with the first checkbox in the group.
- **Accurately reflect a checkbox’s state in its appearance.** A checkbox’s state can be on, off, or mixed. If you use a checkbox to globally turn on and off multiple subordinate checkboxes, show a mixed state when the subordinate checkboxes have different states. For example, you might need to present a text-style setting that turns all styles on or off, but also lets people choose a subset of individual style settings like bold, italic, or underline. For developer guidance, see allowsMixedState.
- **Prefer a set of radio buttons to present mutually exclusive options.** If you need to let people choose multiple options in a set, use checkboxes instead.
- **Avoid listing too many radio buttons in a set.** A long list of radio buttons takes up a lot of space in the interface and can be overwhelming. If you need to present more than about five options, consider using a component like a pop-up button instead.
- **To present a single setting that can be on or off, prefer a checkbox.** Although a single radio button can also turn something on or off, the presence or absence of the checkmark in a checkbox can make the current state easier to understand at a glance. In rare cases where a single checkbox doesn’t clearly communicate the opposing states, you can use a pair of radio buttons, each with a label that specifies the state it controls.
- **Use consistent spacing when you display radio buttons horizontally.** Measure the space needed to accommodate the longest button label, and use that measurement consistently.

## Material

### Usage
- Switches toggle the selection of an item on and off. Best used to adjust settings and other standalone options; the best way to let people adjust settings.
- A binary selection: on and off, true and false. The effects should start immediately, without needing to save.
- Use switches to toggle a single item on or off, and to immediately activate or deactivate something.
- Use switches (not radio buttons) if the items in a list can be controlled independently.
- Switches control binary options, not opposing ones. Opposing options (one of a set, like list view or map view) take a connected button group instead.
- Use checkboxes (not switches) for one or more options from a list; radio buttons (not switches) when only one item can be selected; a switch cannot replace a button (a call to action is a button); avoid a switch for several options that need saving, because switches are immediate.
- Make sure the selection (on or off) is visible at a glance.

### Anatomy
- 1 Track, 2 Handle (formerly "thumb"), 3 Icon (optional).
- Icon: an optional icon in the handle that visually emphasises the selection. Its meaning must be clear and unambiguous about on or off.
- Label text: inline label describing what the switch controls when it is on.

### Variants and styles
- Configurations: without icons; icon on the selected switch only; icon on the selected and unselected switch.
- Differences from M2: taller and wider track, new colour mappings meeting non-text contrast, an optional icon in the handle, a more accessible presentation. M2 had a circular handle that extended beyond the track edge.

### States
- Enabled, hovered, focused, pressed, disabled; each in on and off (token file).
- On is shown by a larger handle (24 dp against 16 dp), plus the handle sliding to the opposite end of the track; pressed grows the handle again (28 dp).
- Hover (cursor) grows a hover area to show the handle is interactive; when clicked the handle grows. Touch: tapping or dragging grows the handle.

### Behaviour
- A switch is toggled when the handle slides to the other side of the track after an interaction. When toggled, the handle size changes and the action takes effect immediately.
- When the visible UI text is ambiguous, the accessibility label should be more descriptive.
- Cursor: changes from an arrow to a hand pointer on hover (shown in the interaction illustration).

### Best practices
- **Effects start immediately, without a save.**
- **Switches are for binary options, not opposing ones; use a connected button group for opposing options.**
- **Keep labels short and direct.** A label describes what the control does when the switch is on.
- **Always pair a switch with an inline label** describing what it controls when selected.
- **Don't add label text (such as "On" or "Off") inside the switch.** The font size would be too small to be accessible; use an appropriate icon instead.
- **Use icons that clearly communicate on or off,** such as an X and a checkmark; avoid ambiguous or non-binary icons such as a moon or an edit pencil.
- **The icon in the handle always communicates the switch's selection.**
- **Use `on surface` for the adjacent text label;** it stays the same on interaction. Supporting text may use `on surface variant`.
- **Do not apply density by default;** it lowers targets below 48 x 48 CSS px. Offer a way to choose a higher density, and keep the targets that revert it at 48 x 48 CSS px.
- **Settings screens are the common place for stacked switches** (stacked layouts).

### Do and don't
- Do: a connected button group for opposing options; checkboxes for one or more options from a list; radio buttons for one; an X and checkmark for on and off icons; short direct labels.
- Don't: a switch for opposing options (List view or Map view); a switch as a call-to-action replacement for a button; a switch for several options that require saving; ambiguous handle icons (a moon, an edit icon); label text such as "On" inside the switch.

### Measurements
- Track: height 32 dp, width 52 dp, outline width 2 dp, shape corner full.
- Handle: unselected 16 x 16 dp; with icon 24 x 24 dp; selected 24 x 24 dp; pressed 28 x 28 dp; shape corner full.
- State layer: 40 dp, corner full.
- Target: 48 dp.
- Icon: 16 dp both selected and unselected.

### Accessibility
- People must be able to: navigate to a switch with a keyboard or switch input; toggle it on and off; get feedback appropriate to the input type.
- Initial focus lands directly on the handle, the primary interactive element.
- Keyboard: Tab puts focus on the switch handle; Space or Enter toggles the handle on and off.
- The accessibility label is the adjacent label text if wired correctly; assistive technology reads the UI text followed by the role. If the visible text is ambiguous the accessibility label is more descriptive: for visible "Photo album" the accessible label is "Photo album access". Prefer making the visible text more descriptive so that no separate accessibility text is needed. Example: "Dark theme" is both the visible and the accessible label.
- Handle growth on hover and press signals interactivity for cursor and touch.

### Tokens
`_md-comp-switch.scss` (v0.192, web):
- Track: height 32 px, width 52 px, outline width 2 px, shape `corner-full`. Handle shape `corner-full`; state-layer shape `corner-full`; state-layer size 40 px.
- Handle sizes: unselected 16 x 16 px, selected 24 x 24 px, with icon 24 x 24 px, pressed 28 x 28 px. Icon size 16 px (selected and unselected).
- Selected colours: track `primary` (also hover, focus, pressed); handle `on-primary`, and `primary-container` at hover, focus and pressed; icon `on-primary-container` (also hover, focus, pressed). State layer `primary` (hover, focus, pressed).
- Unselected colours: track `surface-container-highest` with outline `outline` (hover, focus, pressed too); handle `outline`, and `on-surface-variant` at hover, focus and pressed; icon `surface-container-highest`. State layer `on-surface` (hover, focus, pressed).
- State-layer opacities from `md-sys-state` (hover, focus, pressed; the numbers are not in the file).
- Disabled: track opacity 0.12; selected track `on-surface`, handle `surface` at opacity 1, icon `on-surface` at opacity 0.38; unselected track `surface-container-highest` with outline `on-surface`, handle `on-surface` at opacity 0.38, icon `surface-container-highest` at 0.38.
- No elevation token and no focus ring token in the file.

### Do, don't and caution in full

Every Do, Don't and Caution caption on the tabs this note reads in full, word for word.

#### switch/guidelines (https://m3.material.io/components/switch/guidelines)

- Do: Use a connected button group to choose between opposing options
- Don't: Avoid using switches to toggle between opposing options
- Do: Use checkboxes (not switches) to let people select one or more options from a list
- Don't: A switch can't replace a button. People expect a call to action to be a button, not a switch.
- Do: Use radio buttons (not switches) when only one item can be selected from a list
- Don't: Avoid using a switch to select multiple options that require people to save. Switches should be immediate. Use checkboxes instead.
- Do: Use icons that clearly communicate whether the switch is on or off, such as an X and a checkmark
- Don't: Avoid using more ambiguous or non-binary icons, such as a moon or edit icon
- Do: Keep labels short and direct. A label should describe what the control does when the switch is on.
- Don't: Don't add label text into the switch; the font size would be too small to be accessible. Use an appropriate icon instead.

## Where they agree
- A switch applies a setting at once; it suits settings and emphasised controls, and it is not the control for a list of options (checkbox) or one-of-many (radio).
- Do not use a switch where a checkbox is already established, or where the change needs saving.
- A label names the setting; context can supply it in a list row.
- State must be obvious without colour alone: Apple asks for it, and Material adds the handle position and size, an optional icon and non-text contrast.
- Switches stack in a list of settings.

## Where they differ
- Shape: Apple's macOS switch is a rounded capsule; Material's track, handle and state layer are `corner-full`. The system draws neither as a pill.
- Sizes: Apple names regular and mini (no numbers); Material gives one size, 52 x 32 dp track. The system has one 32 x 18 px switch.
- Handle: Material grows the handle on hover, on press and when on (16 to 24 to 28 dp) and may put an icon in it. Apple has neither. The system's thumb stays one size (nothing moves or resizes on a state change).
- Target: Material 48 dp (state layer 40 dp); Apple gives none. The system's minimum is 28 px.
- Emphasis: Apple prefers a switch for emphasised settings and groups of settings; Material uses it for standalone options and verbose settings.
- Hierarchy: Apple uses a regular switch plus mini switches for subordinates in a grouped form, but a checkbox hierarchy elsewhere. Material has no hierarchy rule.
- Opposing options: Material sends them to a connected button group; Apple says to use a pop-up button for other choices. The system links the tabs and segmented controls.
- Keyboard: Material states Tab, Space and Enter; Apple states none. A native checkbox switch toggles with Space; Enter does nothing on a native checkbox.
- Mobile: Apple's iOS "list row only" and Material's touch drag and tap are outside the desktop scope.

## Pages read
- Apple Toggles, https://developer.apple.com/design/human-interface-guidelines/toggles: read in full.
- Apple Settings: not in the downloaded set (`text/apple/settings.md` absent); skipped as instructed.
- Material Switch overview, specs, guidelines, accessibility (https://m3.material.io/components/switch/<tab>): read in full. Specs token tables are drawn by script; the token file stands in.
- Material token file `_md-comp-switch.scss` (v0_192): read in full.
- The current system: `page("switch", ...)` with `_sw` and `_set_row`, `.c-switch` in `tokens-components.css`, and the disabled and settings-row rules in `components.extra.css`: read.
- No page or tab was unreadable.

## For this system

| ID | Practice | Verdict | How, or why left | Source | Guide page |
|---|---|---|---|---|---|
| switch-01 | Use a switch for a setting that takes effect the moment it changes, with no Save step | adopt | Usage first bullet; Best practices "Use a switch only when the change applies at once" | Material switch/guidelines#Usage | switch |
| switch-02 | A switch controls one binary option (on or off), not a choice between two opposing options; opposing options go to tabs or a segmented control | adopt | Usage "Not for" links tabs | Material switch/guidelines#Usage | switch |
| switch-03 | An option saved with a form is a checkbox, not a switch | adopt | Usage "Not for" links checkbox and radio | Material switch/guidelines#Alternate selection controls; Apple toggles#macOS | switch |
| switch-04 | A list of several options is checkboxes, one option from a list is radios; never switches | adopt | Add to Usage "Not for" | Material switch/guidelines#Alternate selection controls | switch |
| switch-05 | A switch is never a call to action; starting or stopping something is a button | adopt | Usage "Not for" links button | Material switch/guidelines#Alternate selection controls | switch |
| switch-06 | Prefer a switch for a setting you want to emphasise, or one that turns a whole group of settings on or off | adopt | Add a line to Usage; hero list shows it | Apple toggles#macOS Switches | switch |
| switch-07 | Do not swap an existing checkbox for a switch | adopt | Add to Usage | Apple toggles#macOS Switches | switch |
| switch-08 | A hierarchy of settings uses checkboxes (aligned and indented), not nested switches | adopt | Link to checkbox-radio from Usage | Apple toggles#Checkboxes | checkbox-radio |
| switch-09 | In a grouped form, a primary setting may use the standard switch and subordinate settings a smaller one so row heights stay equal to buttons and controls | adapt | The system has one switch (32 x 18 px, fits a 28 px row); do not draw a second size unless a settings hierarchy needs one; Apple names only regular and mini and gives no sizes | Apple toggles#Switches | switch |
| switch-10 | Place switches in the window body, never in a toolbar or status bar | adopt | Add to Usage | Apple toggles#macOS | switch |
| switch-11 | A switch is only labelled by a short, direct name of the setting; the label describes what the control does when on and stays the same in both states | adopt | Best practices "Name the setting in the label" | Material switch/guidelines#Label text; Apple toggles#Best practices | writing |
| switch-12 | Never put the words "On" or "Off", or any label text, inside the switch | adopt | Add a don't line | Material switch/guidelines#Label text | switch |
| switch-13 | The label sits beside the switch: in a settings list the label is on the left and the switch at the end of the row; inline, the switch comes first and the label after it | adopt | Variants "In a settings list" and "Inline" | Apple toggles#iOS, iPadOS (row context); Material switch/guidelines#Placement | switch |
| switch-14 | In a settings row, a title with optional help text sits left and the switch at the end; the whole row is the click target | adopt | `.x-set-row` is a `<label for>` | Material switch/guidelines#Placement | switch |
| switch-15 | In a list row the row's own text can be the label; no second label | adopt | Hero rows | Apple toggles#iOS, iPadOS | switch |
| switch-16 | Label text colour is `--text` in both states; supporting text is `--text-muted` | adopt | `.c-help` for help text | Material switch/specs#Adjacent text label color | colour |
| switch-17 | Stack switches in a column in a settings list; one setting per switch | adopt | Best practices; `.x-set` rows separated by 1 px `--rule` | Material switch/guidelines#Placement | switch |
| switch-18 | The state is obvious at a glance without colour: position of the thumb (left off, right on) as well as track fill | adopt | Specs: thumb travel 14 px; track `--rule-strong` off, `--accent` on | Apple toggles#Best practices; Material switch/overview | accessibility |
| switch-19 | Draw the track as a 32 x 18 px rectangle with 5 px cuts at top left and bottom right (`--cut-s`) and a 14 px square thumb with 3 px cuts (`--cut-thumb`), 2 px inset | adapt | Cut corners in place of Material's 52 x 32 dp pill track and 16, 24 or 28 dp round handle (both `corner-full`); the thumb is 14 px, travel 14 px | Material switch/specs#Measurements | shape |
| switch-20 | A pill track and a round handle are not used | leave | Dawid's rule: no pills or fully rounded shapes. Apple's capsule switch and Material's `corner-full` track, handle and state layer all break it | Material switch/specs; Apple toggles#Switches | shape |
| switch-21 | Off track `--rule-strong` (#A6A6A6) and on track `--accent` (#B0135F), thumb `--surface` in both | adapt | Material uses `surface-container-highest` with a 2 px `outline` when off and `primary` when on; the system fills the off track and drops the outline | Material switch tokens unselected-track-color, selected-track-color | colour |
| switch-22 | On and off differ by more than hue: the accent on-track against a grey off-track plus the thumb position; the on colour contrasts with the off look | adopt | Specs rows | Apple toggles#iOS, iPadOS (colour contrast); Material switch/overview#Differences from M2 | accessibility |
| switch-23 | The thumb does not grow on hover, press or when on; nothing moves or resizes on a state change except the slide | adapt | Material grows the handle 16 to 24 to 28 dp; the interaction page forbids a state change moving things; the thumb is 14 px in every state | Material switch/accessibility#Interaction & style; Material switch/specs | interaction |
| switch-24 | An icon in the thumb is not drawn | adapt | A 14 px thumb leaves no room for Material's 16 dp icon; the on state is carried by thumb position, track fill and the label. If a wider switch is ever added, the icon would be a checkmark and X from the icon set, never a moon or pencil | Material switch/guidelines#Icon (optional); Material switch/specs#Measurements | icons |
| switch-25 | The thumb slides to the opposite end of the track in 180 ms (`--d-small`, `--ease-out`) and the setting applies at the same moment | adopt | Specs "Slide"; Behaviour paragraph | Material switch/guidelines#Behavior | motion |
| switch-26 | When a change takes time to apply, show progress in the row; if it fails the switch goes back and an inline message says why | adopt | Behaviour paragraph links progress and inline-message | Material switch/guidelines#Usage ("start immediately") | switch |
| switch-27 | Hover, focus and pressed follow the interaction page; no 40 px circular state layer | leave | Dawid's rule: no pills or fully rounded shapes. Material's state layer is `corner-full` at 40 dp | Material switch/specs#States; Material switch tokens state-layer-shape | interaction |
| switch-28 | Show the pointer cursor on hover and a click on the switch or its label flips it | adopt | `cursor: pointer` on `.c-switch` and the label | Material switch/accessibility#Interaction & style | interaction |
| switch-29 | Focus shows the system focus ring (2 px `--accent`, 2 px offset) around the track | adopt | `:focus-visible` is global | Material switch/accessibility#Initial focus | accessibility |
| switch-30 | Disabled off: track `--rule`; disabled on: track `--accent-line`; cursor `not-allowed`; label `--text-faint` | adapt | Rules in `components.extra.css`; Material uses 0.12 track opacity and 0.38 on handle and icon | Material switch tokens disabled-track-opacity 0.12 | interaction |
| switch-31 | The whole label and switch together are the click target, at least 28 px high | adapt | The 18 px track alone is below the 28 px minimum; wrap in `<label>` with 28 px minimum height. 28 px replaces Material's 48 dp target | Material switch/specs#Measurements | interaction |
| switch-32 | Do not apply a denser switch by default; give a density setting instead, and keep its control at 28 px | adapt | 28 px replaces Material's 48 x 48 CSS px | Material switch/accessibility#Avoid applying density | layout |
| switch-33 | Gap between switch and label 8 px (`--s2`); a settings row has 12 px by 16 px padding and 16 px between label block and switch | adopt | Specs rows | Material switch/guidelines#Placement | spacing |
| switch-34 | Space toggles a focused switch | adopt | Behaviour paragraph | Material switch/accessibility#Keyboard navigation | accessibility |
| switch-35 | Enter does not toggle a switch drawn from a native checkbox; do not promise it | adapt | Material lists Space or Enter; the native checkbox behind `role="switch"` toggles on Space only, and the page says Space | Material switch/accessibility#Keyboard navigation | accessibility |
| switch-36 | Tab puts focus on the switch itself (one stop per switch) | adopt | Native input | Material switch/accessibility#Initial focus | accessibility |
| switch-37 | A switch is an `<input type="checkbox" role="switch">` inside or tied to a `<label>`, read as "label, switch, on" | adopt | Accessibility "A switch is a checkbox with the switch role" | Material switch/accessibility#Labeling elements | accessibility |
| switch-38 | The label is the accessible name; if the visible text is ambiguous, make the visible text longer first, and only then add an `aria-label` ("Photo album" becomes "Photo album access") | adopt | Add to Accessibility | Material switch/accessibility#Labeling elements | accessibility |
| switch-39 | A failed change is announced in a live region | adopt | Accessibility third row | Material switch/guidelines#Behavior | accessibility |
| switch-40 | The on or off state is announced by the role (checked), not by the label changing | adopt | Best practices "A label that changes with the state repeats what the thumb already shows" | Material switch/accessibility#Labeling elements | switch |
