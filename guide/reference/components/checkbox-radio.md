---
session_id:
  - 702eec7a-648c-49b5-bac2-3e5dde9cdd4a
component: checkbox-radio
title: Checkbox and radio
sources:
  apple:
    - title: Toggles (macOS checkbox and radio button sections; the switch sections are in the switch note)
      url: https://developer.apple.com/design/human-interface-guidelines/toggles
    - title: Entering data (choosing options, defaults, validation)
      url: https://developer.apple.com/design/human-interface-guidelines/entering-data
  material:
    - title: Checkbox – overview
      url: https://m3.material.io/components/checkbox/overview
    - title: Checkbox – specs
      url: https://m3.material.io/components/checkbox/specs
    - title: Checkbox – guidelines
      url: https://m3.material.io/components/checkbox/guidelines
    - title: Checkbox – accessibility
      url: https://m3.material.io/components/checkbox/accessibility
    - title: Radio button – overview
      url: https://m3.material.io/components/radio-button/overview
    - title: Radio button – specs
      url: https://m3.material.io/components/radio-button/specs
    - title: Radio button – guidelines
      url: https://m3.material.io/components/radio-button/guidelines
    - title: Radio button – accessibility
      url: https://m3.material.io/components/radio-button/accessibility
    - title: Checkbox tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-checkbox.scss
    - title: Radio button tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-radio-button.scss
---

# Checkbox and radio: reference notes

The system's `checkbox-radio` page covers two controls that choose options in a form: a checkbox (one option on or off, or any number from a list, with a mixed state for a parent) and a radio group (exactly one from a short list). Apple's Toggles page maps here through its macOS "Checkboxes" and "Radio buttons" sections (its switch material goes to the switch note), and Entering data adds the rules for choosing, defaults and validating. Material maps through the Checkbox and Radio button pages and their token files. The current page is `page("checkbox-radio", ...)` in `pages_components.py` with the `_chk` and `_grp` helpers; the classes are `.c-check`, `.c-radio` and `.c-choice` in `tokens-components.css`, with mixed, disabled and indent rules in `components.extra.css`.

## Apple

### Usage
- A toggle lets people choose between a pair of opposing states, like on and off, shown by a different appearance for each. Styles include switch and checkbox; macOS also defines radio buttons that give similar behaviour.
- A toggle always manages the state of something. If the need is another action, such as choosing from a list of items, use a different component, such as a pop-up button.
- A checkbox: on/off for one option, or a hierarchy of settings where a parent governs subordinates.
- Radio buttons: a set of more than two mutually exclusive options, typically two to five.
- A single setting that is on or off: a checkbox, not a single radio button.
- Choosing more than one option from a set: checkboxes.
- More than about five exclusive options: a pop-up button.
- In macOS, use switches, checkboxes and radio buttons in the window body, not the window frame; avoid them in a toolbar or status bar.
- Entering data: when possible offer choices instead of requiring text entry; it is usually easier and more efficient to choose from a list than to type. Use a picker, menu or other selection component.

### Anatomy
- Checkbox: a small, square button. Empty when off, a checkmark when on, a dash when mixed. Typically a title on its trailing side. In an editable checklist it can appear without a title or any other content.
- Radio button: a small, circular button followed by a label. Selected is a filled circle (the artwork: a white dot centred in a small circle with a dark fill); deselected is an empty circle.
- A group label may introduce a set of checkboxes.

### Variants and styles
- Checkbox (on, off, mixed), radio button (selected, deselected). Apple's artwork draws checkbox as a small rounded square with blue fill and white checkmark (on), no fill (off), blue fill and white hyphen (mixed).
- Radio buttons can be laid out vertically or horizontally.
- Checkboxes may be nested one level to show dependencies (alignment on the leading edge plus indentation).

### States
- Checkbox: on, off, mixed. Reflect the state accurately in its appearance.
- Mixed on a parent checkbox: shown when the subordinate checkboxes have different states. Example: a text-style setting that turns all styles on or off but also lets people choose a subset (bold, italic, underline).
- Radio button: selected or deselected. A radio can also display a mixed state (a dash) but this is rarely useful; use more radio buttons to express several states, or use a checkbox if an item really is mixed.
- Make the visual differences in state obvious: add or remove a colour fill, show or hide the background shape, change inner details such as a checkmark or dot. Avoid relying solely on different colours.

### Behaviour
- Keyboard, focus and activation are not described on the page.
- Mixed parent: a checkbox that globally turns subordinate checkboxes on and off shows mixed when they differ.
- Entering data: validate values as soon as people enter them and give feedback as soon as a problem is detected, so errors are corrected right away.
- When data entry is required before proceeding, make that clear; for example, make a Next or Continue button available only after the required data is entered.
- Prefill with reasonable default values to reduce decision making and speed up entry.

### Best practices
- **Use a toggle to help people choose between two opposing values that affect the state of content or a view.**
- **Clearly identify the setting, view or content the toggle affects.** Context usually says; in macOS you can also supply a label for the state controlled.
- **Make sure the visual differences in a toggle's state are obvious.** Avoid colour alone.
- **Use a checkbox instead of a switch if you need to present a hierarchy of settings.** Alignment (generally on the leading edge) and indentation show dependencies; a checkbox's state can govern subordinate checkboxes.
- **Consider using radio buttons if you need to present a set of more than two mutually exclusive options.** A unique label per option clarifies each.
- **Consider using a label to introduce a group of checkboxes if their relationship isn't clear.** Describe the set of options, and align the label's baseline with the first checkbox in the group.
- **Accurately reflect a checkbox's state in its appearance.** On, off or mixed.
- **Prefer a set of radio buttons to present mutually exclusive options.** To let people choose multiple options, use checkboxes.
- **Avoid listing too many radio buttons in a set.** A long list takes space and can overwhelm; more than about five options: use a pop-up button.
- **To present a single setting that can be on or off, prefer a checkbox.** The presence or absence of the checkmark is easier to read at a glance. In rare cases where a single checkbox does not clearly communicate the opposing states, use a pair of radio buttons each labelled with the state it controls.
- **Use consistent spacing when you display radio buttons horizontally.** Measure the space for the longest label and use that measurement for every item.
- **In general, don't replace a checkbox with a switch.** If a checkbox is already in use, keep it.
- Entering data: **be clear about the data you need** (intro label or prompt), prefill reasonable defaults, **dynamically validate field values**, and **make sure people understand that required data must be provided before they can proceed**.

### Do and don't
- Do: radio buttons for exclusive options (two to five); checkboxes for any number; a checkbox for a single on/off setting; equal column spacing when horizontal; a group label when the relationship is unclear.
- Don't: a switch in place of a checkbox; a long list of radios (more than about five); colour as the only difference between states; a mixed radio when more radios would do; a checkbox or radio in a toolbar or status bar.

### Measurements
- The page gives no pixel sizes. Numeric rules: radio sets of two to five; more than about five goes to a pop-up; one measured column width for horizontal radios (the longest label).

### Accessibility
- Avoid relying solely on colour to show state (the checkmark, dash and dot are the second channel).
- No other accessibility text on the page.

### macOS
- Everything above is the macOS section; Apple says the macOS toggle family is the switch, the checkbox and the radio button, and that checkbox and radio belong in the window body.
- "In an editable checklist, a checkbox can appear without a title or any additional content" (the row supplies the context).

### Other platforms
- iOS and iPadOS: switch only in a list row (no label needed, the row is the context); outside a list use a button that behaves like a toggle with a highlight; no checkbox or radio guidance. tvOS, visionOS, watchOS: no additional considerations.
- Entering data: no additional considerations for iOS, iPadOS, tvOS, visionOS, watchOS; the macOS item there is the expansion tooltip for clipped text (a text-field rule, not for this component).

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
- Checkboxes let users select one or more items from a list, or turn an item on or off. Use them to: select one or more options from a list; present a list containing sub-selections; turn an item on or off in a desktop environment; visually group similar options.
- Use checkboxes (instead of switches or radio buttons) if multiple options can be selected from a list. They group similar items and take less space than switches.
- Three main selection controls: checkboxes select multiple related options in a list; radio buttons select a single option in a list; switches select standalone or more verbose options, like settings.
- Radio buttons are the recommended way to make a single selection from a list; only one can be selected at a time. Use them to select a single option from a set, and to expose all available options.
- Radio buttons need clear inline labels. Use radio buttons (not switches) when only one item can be selected.
- Use radio buttons when there are five or fewer options. Consider a drop-down menu when space is constrained; it costs more clicks and cognitive effort.
- Avoid nesting radio buttons, and do not use radio buttons to select multiple options.
- Overview principles for both: the label should be scannable; selected items are more prominent than unselected items.
- Responsive: on expanded breakpoints (840 to 1199 dp, including desktop) checkboxes inside a contained region such as a side sheet help group related controls (for example genre filters).

### Anatomy
- Checkbox: 1 container, 2 icon. State layer is a third part in the colour diagram.
- Radio button: 1 selected icon, 2 adjacent label text, 3 unselected icon.
- Always pair a radio with an adjacent label saying what it selects; each choice needs its own label.

### Variants and styles
- Checkbox: unselected, selected, indeterminate, each also in an error form (new in M3: indeterminate and error states). Parent and child checkboxes.
- Radio: selected and unselected; no error or indeterminate tokens.
- Layouts: radios stacked vertically; horizontal lists are a caution.

### States
- Checkbox: enabled, disabled, hovered, focused, pressed (specs), plus error for unselected, selected and indeterminate (from tokens).
- Radio: enabled, hover, focus, pressed, disabled.
- Adjacent text label colour is `on surface` and stays the same however the control is interacted with or whether it is selected.

### Behaviour
- Multiple checkboxes in a list can be selected, independent of the others.
- Parent and child: checking the parent checks all children; unchecking the parent unchecks all children; if some but not all children are checked the parent becomes indeterminate; checking an indeterminate parent checks all child items. The parent has three states: selected, unselected, indeterminate.
- When selected, a checkbox clearly and instantly communicates its selected state. If used to turn something on or off, the action should be executed immediately.
- Radio: selecting one deselects any other. A group can start with one selected or none. Once one is selected the group cannot be deselected; to let people opt out give a "Not applicable" or "No option" radio, or a separate "Clear selection" control.
- A radio is selected when a person clicks or taps either the icon or the label. Radios take effect immediately unless they are in a dialog or page that needs to be saved.

### Best practices
- **Label should be scannable.**
- **Selected items are more prominent than unselected.**
- **Users select either the text label or the control** (checkbox and radio both).
- **A parent checkbox makes it efficient to select many items.**
- **Radio buttons should be vertically listed and have one option always selected** ("Radio buttons should always have one option pre-selected").
- **Avoid horizontal radio button lists** (caution).
- **Use radio buttons for five or fewer options.**
- **Do not apply density by default.** Denser layouts lower targets below the 48 x 48 CSS px best practice; offer a density choice (a denser layout or theme) and keep the targets that revert it at 48 x 48 CSS px.
- **Accessibility label equals the adjacent text.** For a radio group, the label equals the group's title.

### Do and don't
- Do: checkboxes for multiple selection with a parent for select-all; radios for a single selection; radios for five or fewer; a drop-down when space is constrained; a pre-selected radio; checkboxes nested under a parent.
- Don't: switches for a list of multiple options (use checkboxes); nested radios; radios that allow multiple selection; two radios selected at once; horizontal radio lists (caution).

### Measurements
- Checkbox: container 18 dp; container corner shape 2 dp; icon 18 dp, centre-aligned; state layer 40 dp; target 48 dp.
- Radio: icon 20 dp; state layer 40 dp; target 48 dp.

### Accessibility
- People must be able, with assistive technology, to navigate to the control, toggle (checkbox) or select (radio) it, and get feedback appropriate to the input type.
- Checkbox keyboard table on the page: Tab moves focus to the control; Space or Enter activates, selects or deselects; Arrows move focus. The page's table is copied from the chips component (it also lists Backspace or Delete removing an input chip), so only Tab and Space apply to a checkbox; Enter does not toggle a native checkbox.
- Radio keyboard: Tab moves focus into the group to the selected radio, or the first if none is selected. Shift+Tab the same, or the last if none selected. Arrows move focus and select the previous or next radio, wrapping between first and last. Space selects a focused radio; if already selected, does nothing.
- Screen readers read the UI text followed by the role when the text is linked to the control. A group's role is "Radio group", labelled by the category title; an individual radio is labelled by its text.
- The accessibility label of a checkbox is typically its adjacent text.

### Tokens
Checkbox (`_md-comp-checkbox.scss`, v0.192, web):
- Container: size 18 px; shape 2 px; icon size 18 px; state-layer size 40 px; state-layer shape `corner-full`.
- Selected: container `primary`; icon `on-primary`; outline width 0 px (also at hover, focus, pressed). Hover, focus and pressed keep container `primary` and icon `on-primary`. State layer: hover and focus `primary`, pressed `on-surface`; opacities come from `md-sys-state` (hover, focus, pressed; the numbers are not in the file).
- Selected disabled: container `on-surface` at opacity 0.38; icon `surface`; outline 0 px.
- Selected error: container `error`; icon `on-error` (also at hover, focus, pressed).
- Unselected (the outline carries it): container opacity when disabled 0.38; state layer hover and focus `on-surface`, pressed `primary`; outline width 2 px, colour `on-surface-variant`; hover, focus and pressed outline `on-surface` (2 px); disabled outline `on-surface` (2 px) at container opacity 0.38; error outline `error` (also at hover, focus, pressed).
- Error state layers: `error` colour with the focus, hover and pressed opacities.
- No indeterminate-specific tokens in this file; the indeterminate box uses the selected tokens.

Radio button (`_md-comp-radio-button.scss`):
- Icon size 20 px; state-layer size 40 px.
- Selected: icon `primary` (also hover, focus, pressed). State layer hover and focus `primary`, pressed `on-surface`.
- Unselected: icon `on-surface-variant`; hover, focus and pressed icon `on-surface`. State layer hover and focus `on-surface`, pressed `primary`.
- Disabled: selected and unselected icon `on-surface` at opacity 0.38.
- State-layer opacities from `md-sys-state`; no focus ring token, no error tokens, no label tokens.

### Do, don't and caution in full

Every Do, Don't and Caution caption on the tabs this note reads in full, word for word.

#### checkbox/guidelines (https://m3.material.io/components/checkbox/guidelines)

- Do: Checkboxes let users select one or more options from a list. A parent checkbox allows for easy selection or deselection of all items.
- Don't: If a list consists of multiple options, don't use switches. Instead, use checkboxes. Checkboxes imply the items are related, and take up less visual space.

#### radio-button/guidelines (https://m3.material.io/components/radio-button/guidelines)

- Do: Use radio buttons when only one option can be selected from a list
- Do: Use checkboxes when multiple options can be selected from a list
- Don't: Don’t nest radio buttons
- Don't: Don’t allow radio buttons to select multiple options
- Do: Use radio buttons when there are five or fewer options
- Do: Consider using a drop-down menu instead of radio buttons when space is constrained
- Do: Radio buttons should always have one option pre-selected
- Caution: Avoid using horizontal radio button lists

## Where they agree
- Checkbox for any number of options; radio for exactly one; a switch is not the answer for either.
- A radio set is for few options: Apple "about five", Material "five or fewer"; beyond that a pop-up or drop-down.
- A radio group needs a label per option, and a single on/off setting suits a checkbox.
- Mixed or indeterminate parent state when children differ; the parent can select or clear all.
- State must not rely on colour alone (Apple says so; Material uses a tick, dash and dot besides colour).
- Radios can be laid out vertically; horizontal is allowed with care.

## Where they differ
- Radio default: Material says always pre-select one; Apple's page does not say (Entering data suggests prefilling reasonable defaults). The system follows Material here (it matches its page: "One is chosen from the start").
- Radio orientation: Apple allows horizontal with equal spacing from the longest label; Material cautions against it. The system keeps vertical as the default and allows horizontal for short options at equal column width.
- Shape: Apple draws a small rounded square checkbox and a circular radio; Material a 2 dp corner checkbox and a circular radio with a 40 dp circular state layer. The system draws neither: cut corners on the checkbox (top left and bottom right), all four corners cut on the radio, no halo.
- Single option: Apple says one on/off setting is a checkbox and not a lone radio; Material does not discuss it beyond "turn an item on or off in a desktop environment". Follow Apple.
- Immediate effect: Material says a checkbox used to turn something on or off executes at once, radios take effect at once unless in a dialog or page that needs saving. The current page says a change takes effect when the form is saved. Resolution in the table: form checkboxes wait for the form; a standalone on/off setting is a switch (Apple: prefer switch for emphasised settings, checkbox for hierarchies).
- Hierarchy: Apple presents nested checkboxes through indentation and alignment; Material models parent and child behaviour (check all, uncheck all, indeterminate). Both are adopted.
- Target size: Material 48 dp (state layer 40 dp); Apple gives none. The system's minimum target is 28 px.
- Error: Material has error colours for checkbox; Apple has none. The system uses a group error with icon and word, and may add a danger border on the box only together with that message.
- Labels: Apple says baseline-align a group label with the first checkbox (label beside the group); Material labels a group with its category title (above). The system puts the legend above the group.
- Radio deselect: only Material says a group cannot be deselected and gives the "None" and "Clear selection" routes.
- Density: Material warns against applying density by default; the system's compact density is a chosen layout setting (40 px comfortable, 32 px compact rows), not a default.

## Pages read
- Apple Toggles, https://developer.apple.com/design/human-interface-guidelines/toggles: read in full.
- Apple Entering data, https://developer.apple.com/design/human-interface-guidelines/entering-data: read in full.
- Material Checkbox overview, specs, guidelines, accessibility (https://m3.material.io/components/checkbox/<tab>): read in full. The specs token tables are drawn by script and not in the text; the token file stands in.
- Material Radio button overview, specs, guidelines, accessibility (https://m3.material.io/components/radio-button/<tab>): read in full.
- Material token files `_md-comp-checkbox.scss` and `_md-comp-radio-button.scss` (v0_192): read in full.
- The current system: `page("checkbox-radio", ...)` with `_chk` and `_grp`, `.c-check`, `.c-radio`, `.c-choice` in `tokens-components.css`, and the checkbox rules in `components.extra.css`: read.
- No page or tab was unreadable.

## For this system

| ID | Practice | Verdict | How, or why left | Source | Guide page |
|---|---|---|---|---|---|
| checkbox-radio-01 | Use a checkbox for one option that is on or off, or for any number of options chosen from a list | adopt | Usage "Checkbox" and "Checkboxes" bullets | Apple toggles#Checkboxes; Material checkbox/guidelines#Usage | checkbox-radio |
| checkbox-radio-02 | Use a radio group for exactly one option from a set of two to five | adopt | Usage "Radios" bullet | Apple toggles#Radio buttons; Material radio-button/guidelines#Usage | checkbox-radio |
| checkbox-radio-03 | A single setting that is on or off is a checkbox, not a lone radio; if a checkbox cannot say the two states, use a pair of radios each labelled with its state | adopt | Add a line to Usage and one pair-of-radios example | Apple toggles#Radio buttons | checkbox-radio |
| checkbox-radio-04 | More than about five exclusive options go in a select, not a long radio list | adopt | Usage already says "six or more: Select" and links it | Apple toggles#Radio buttons; Material radio-button/guidelines#Usage | checkbox-radio |
| checkbox-radio-05 | Do not replace a checkbox with a switch; a setting that applies the moment it changes is a switch, an option saved with a form is a checkbox | adopt | Usage "Not for" links switch | Apple toggles#macOS; Material switch/guidelines#Usage | checkbox-radio |
| checkbox-radio-06 | Checkboxes (never switches) for several options chosen from a list; radios (never switches) for one | adopt | Do and don't pair already shows radios versus checkboxes; add the switch case in the don't text | Material checkbox/guidelines#Usage; Material radio-button/guidelines#Usage | checkbox-radio |
| checkbox-radio-07 | Use a checkbox, not a switch, when settings form a hierarchy; show the dependency by leading-edge alignment and indentation | adopt | Variants "Select all" uses `.x-ind` (indent = box width + 8 px gap = 24 px) | Apple toggles#Checkboxes | checkbox-radio |
| checkbox-radio-08 | A parent checkbox: checked checks every child; unchecked unchecks every child | adopt | Behaviour row "Click a select-all checkbox" | Material checkbox/guidelines#Behavior | checkbox-radio |
| checkbox-radio-09 | A parent shows the mixed (dash) state when some but not all children are on; clicking a mixed parent checks all children | adapt | Page says a second click turns all off; change the Behaviour row so a mixed parent goes to all on first | Apple toggles#Checkboxes; Material checkbox/guidelines#Behavior | checkbox-radio |
| checkbox-radio-10 | Mixed state is for a parent checkbox only; never on a radio (use a checkbox if an item is truly mixed) | adopt | State "Mixed" example is a checkbox; add the sentence | Apple toggles#Radio buttons | checkbox-radio |
| checkbox-radio-11 | Children stay selectable on their own whatever the others or the parent are | adopt | Variants "Select all" | Material checkbox/accessibility#Interaction & style | checkbox-radio |
| checkbox-radio-12 | Do not nest radios and never let a radio group select more than one | adopt | Add a don't line | Material radio-button/guidelines#Usage | checkbox-radio |
| checkbox-radio-13 | A radio group starts with one option chosen (the one most people need) | adopt | Best practices "Choose a radio from the start" | Material radio-button/guidelines#Placement; Apple entering-data#Best practices | checkbox-radio |
| checkbox-radio-14 | A group with no default is allowed only if "nothing chosen" is meaningful; once a radio is chosen the group cannot return to none, so offer a "None" or "Not applicable" radio or a "Clear selection" control | adopt | Best practices line already says it cannot go back; add the two routes | Material radio-button/accessibility#Interaction & style | checkbox-radio |
| checkbox-radio-15 | Prefill a checkbox group with the reasonable defaults so people decide less | adopt | Add to Best practices | Apple entering-data#Best practices | checkbox-radio |
| checkbox-radio-16 | Every radio has its own label; a checkbox has a title on its trailing (right) side | adopt | Anatomy "Label" | Apple toggles#Checkboxes; Material radio-button/guidelines#Anatomy | checkbox-radio |
| checkbox-radio-17 | A checkbox may appear without a title only in an editable checklist or table row, and then carries an `aria-label` naming the row | adopt | Add a row-selection example on the table page; state it here | Apple toggles#Checkboxes | checkbox-radio |
| checkbox-radio-18 | The label text stays `--text` in every state (not accent when on); the box carries the state | adopt | Specs "Label" is 14 px 400; state it | Material checkbox/specs#Adjacent text label color; Material radio-button/specs#Adjacent text label color | checkbox-radio |
| checkbox-radio-19 | The box and its label are one click target: clicking either toggles a checkbox or chooses a radio | adopt | Anatomy label; `<label>` wraps the input | Material checkbox/accessibility#Interaction & style; Material radio-button/guidelines#Behavior | interaction |
| checkbox-radio-20 | The clickable area is the whole row (box, gap and label), at least 28 px high, though the box is 16 px | adapt | 28 px replaces Material's 48 dp target and 40 dp state layer; `.c-choice` needs `min-height: var(--size-control-sm)` (the Specs row says 28 px, the class does not set it) | Material checkbox/specs#Measurements | interaction |
| checkbox-radio-21 | Write each label as the thing that happens when it is on; no double negatives ("Run tests", not "Do not skip tests") | adopt | Best practices and the second Do and don't pair | Apple toggles#Best practices; Material checkbox/overview | writing |
| checkbox-radio-22 | Labels are scannable and kept to one line; extra explanation goes in help text under the group | adopt | Best practices "Keep each label to one line" | Material checkbox/overview; Material radio-button/overview | writing |
| checkbox-radio-23 | Introduce a group with a group label when its relationship is not clear; it describes the set of options | adapt | `fieldset` plus `legend` (`.x-legend`) above the group, left-aligned with the boxes, in place of Apple's label beside the first box with a shared baseline | Apple toggles#Checkboxes | checkbox-radio |
| checkbox-radio-24 | Group label text names the question the options answer (the group label for radios is the category title) | adopt | Anatomy "Group label" | Material radio-button/accessibility#Labeling elements | writing |
| checkbox-radio-25 | Stack options in a column; each label next to its own box | adopt | Best practices "Stack options in a column" | Material radio-button/guidelines#Placement | checkbox-radio |
| checkbox-radio-26 | Horizontal radios only for two or three short options, in equal-width columns sized to the longest label | adapt | Material cautions against horizontal; Apple allows it with equal spacing: keep vertical as default and add the equal-column rule | Apple toggles#Radio buttons; Material radio-button/guidelines#Placement | checkbox-radio |
| checkbox-radio-27 | Place checkboxes and radios in the window body or form, never in a toolbar or status bar | adopt | Add to Usage "Not for" | Apple toggles#macOS | checkbox-radio |
| checkbox-radio-28 | Related option groups sit together in a contained region (panel or side sheet) on wide screens | adopt | Mention on the page with the filters example | Material checkbox/guidelines#Responsive layout | checkbox-radio |
| checkbox-radio-29 | A checkbox has three states: off (empty), on (tick) and mixed (dash); the mark, not only the colour, shows it | adopt | State section: Off, On, Mixed; check and dash drawn at 2 px stroke | Apple toggles#Checkboxes; Apple toggles#Best practices | checkbox-radio |
| checkbox-radio-30 | A radio has two states: off (empty box) and on (centre mark); the mark, not only the colour, shows it | adopt | State section "Radio off and on" | Apple toggles#Radio buttons | checkbox-radio |
| checkbox-radio-31 | Draw the checkbox as a 16 px square with a 4 px cut at top left and bottom right (`border-radius: 4px 0 4px 0` under `corner-shape: bevel`) | adapt | Cut corners in place of Apple's rounded square and Material's 2 dp radius; `--size-check` 16 px in place of 18 dp | Apple toggles#Checkboxes; Material checkbox/specs#Measurements | shape |
| checkbox-radio-32 | Draw the radio as a 16 px square with all four corners cut 4 px (an octagon), a 1 px border, and when on an 8 px accent centre mark inside a 3 px white ring; keep this and do not draw a circle. Distinct from a checkbox by its mark (a dot, never a tick), its cut on all four corners and its one-choice behaviour | adapt | Current `.c-radio { border-radius: 4px }` plus `box-shadow: inset 0 0 0 3px var(--surface)` already does this: keep it. The page's Anatomy text ("all four corners cut") matches the class | Apple toggles#Radio buttons | checkbox-radio |
| checkbox-radio-33 | A circular radio is not used | leave | Dawid's rule: no pills or fully rounded shapes. Apple and Material both draw a circle (Material radio icon 20 dp, state layer shape `corner-full`) | Apple toggles#Radio buttons; Material radio-button/specs | shape |
| checkbox-radio-34 | The state layer is not a 40 px circular halo around the box | leave | Dawid's rule: no pills or fully rounded shapes. Material's `state-layer-shape` is `corner-full`; hover, focus and pressed use the system state looks instead | Material checkbox/specs; Material radio-button/specs | interaction |
| checkbox-radio-35 | On: accent fill and border with a white check (2 px stroke) in a checkbox; the radio's centre mark is accent | adopt | Specs "On: fill and border", "Check and dash" | Material checkbox tokens selected-container-color primary, selected-icon-color on-primary; Material radio tokens selected-icon-color primary | checkbox-radio |
| checkbox-radio-36 | Off: `--surface` fill with a 1 px `--rule-strong` border | adapt | Material draws an outline in `on-surface-variant`, 2 px; the system uses 1 px `--rule-strong` as every other control | Material checkbox tokens unselected-outline-width 2px | checkbox-radio |
| checkbox-radio-37 | Hover, focus and pressed come from the interaction page and nothing moves, resizes or reflows on a state change | adapt | No Material state layer (opacities from `md-sys-state`) and no growth; the box changes border or fill only | Material checkbox/specs#States; Material radio-button/specs#States | interaction |
| checkbox-radio-38 | Focus shows the system focus ring (2 px `--accent`, 2 px offset) on the box | adapt | `:focus-visible` is global; replaces Material's focus state layer. Add `.c-choice:has(:focus-visible)` if the ring sits on the box only | Material checkbox/specs#States | accessibility |
| checkbox-radio-39 | Disabled: box `--sunken`, border `--rule`, label and mark `--text-faint`, `cursor: not-allowed` | adapt | Current rules in `components.extra.css`; Material uses 0.38 opacity | Material checkbox tokens selected-disabled-container-opacity 0.38; Material radio tokens disabled-selected-icon-opacity 0.38 | interaction |
| checkbox-radio-40 | Error: a group in error shows an error under its last option with an icon, the words and the danger colour, saying what happened and what to do | adopt | `_grp(..., err=...)` with `.c-err`; example "No check is chosen. Choose at least one to run." | Material checkbox tokens error-*; Apple entering-data#Best practices | writing |
| checkbox-radio-41 | A box in error may also take a `--danger` border (and a danger fill when on), only together with the error message; the group has `aria-invalid="true"` and `aria-describedby` pointing at the message | adapt | Material has error tokens (`error` outline, container, icon `on-error`); the system adds the icon and word so colour is never alone. Not in `.c-check` today | Material checkbox tokens selected-error-container-color, unselected-error-outline-color | accessibility |
| checkbox-radio-42 | Validate as soon as the value is chosen, and say a required group is required before the form can proceed | adopt | State example; a Continue button stays disabled until the required choice is made | Apple entering-data#Best practices | checkbox-radio |
| checkbox-radio-43 | Gap between box and label 8 px (`--s2`); indent for a child equals box width plus gap (24 px) | adopt | Specs "Box to label" | Apple toggles#Checkboxes | spacing |
| checkbox-radio-44 | Rows in a group are 28 px high in a single option; a comfortable group uses 40 px rows and a compact one 32 px | adapt | Specs row 28 px (`--size-control-sm`); density rows from layout | Material checkbox/accessibility#Avoid applying density by default | layout |
| checkbox-radio-45 | Do not make a control smaller than the 28 px target in the name of density; offer a density setting instead, and keep the density control itself at 28 px | adapt | 28 px replaces Material's 48 x 48 CSS px | Material checkbox/accessibility; Material radio-button/accessibility | layout |
| checkbox-radio-46 | Group label type is `--type-label` 500, 13 px; option label `--type-body` 400, 14 px; no tracked all caps | adopt | Specs rows | Apple toggles#Checkboxes | typography |
| checkbox-radio-47 | State change takes 100 ms (`--d-state`, `--ease-state`) on fill and border | adopt | Specs "State change" | Material checkbox/guidelines#Behavior ("clearly and instantly") | motion |
| checkbox-radio-48 | A checkbox in a form takes effect when the form is saved; a lone checkbox that must act at once is a switch; a form never mixes immediate and saved controls | adapt | Material says a checkbox that turns something on or off executes at once; the system gives that job to the switch and keeps checkbox for forms | Material checkbox/guidelines#Behavior; Apple toggles#macOS | checkbox-radio |
| checkbox-radio-49 | Radios in a dialog or page that is saved take effect on save; radios elsewhere take effect at once | adopt | Behaviour paragraph; add the radio case | Material radio-button/guidelines#Behavior | checkbox-radio |
| checkbox-radio-50 | Space toggles a focused checkbox; Enter does not | adopt | Behaviour table row "Space on a checkbox" | Material checkbox/accessibility#Keyboard navigation (table is copied from chips) | accessibility |
| checkbox-radio-51 | Tab enters a radio group at the chosen radio (the first if none is chosen; Shift+Tab enters at the chosen one, or the last if none); the group is one tab stop | adopt | Behaviour row "Tab into a radio group"; add the Shift+Tab sentence | Material radio-button/accessibility#Keyboard navigation | accessibility |
| checkbox-radio-52 | Arrow keys move focus within a radio group and choose the radio; they wrap from last to first and first to last | adopt | Behaviour row "Arrow keys in a radio group"; add the wrap | Material radio-button/accessibility#Keyboard navigation | accessibility |
| checkbox-radio-53 | Space on a radio chooses it; on an already chosen radio it does nothing | adopt | Add to the Behaviour table | Material radio-button/accessibility#Keyboard navigation | accessibility |
| checkbox-radio-54 | Use native `<input type="checkbox">` and `type="radio"` inside a `<label>`, so the label is the accessible name and the control reads "label, checkbox, state" or "label, radio button" | adopt | Accessibility "Use the native inputs" | Material checkbox/accessibility#Labeling elements | accessibility |
| checkbox-radio-55 | A radio group is a `<fieldset>` with a `<legend>` (role radio group); the legend is read before each option | adopt | Accessibility "Wrap a group in a fieldset" | Material radio-button/accessibility#Labeling elements | accessibility |
| checkbox-radio-56 | Mixed is set in code (`indeterminate = true`) and read as mixed | adopt | Accessibility "Set mixed in code" | Material checkbox/accessibility#Interaction & style | accessibility |
| checkbox-radio-57 | A checkbox without a visible label (a row-select box) has an `aria-label` naming the row, not "checkbox" | adopt | Add to Accessibility | Apple toggles#Checkboxes | accessibility |
| checkbox-radio-58 | State is never shown by colour alone: the tick, dash and dot are the second channel | adopt | State examples | Apple toggles#Best practices | accessibility |
