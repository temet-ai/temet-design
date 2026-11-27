---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "GNOME Human Interface Guidelines: Controls (patterns/controls)"
document: gnome-current
chapters:
  - Controls (patterns/controls)
  - Buttons (patterns/controls/buttons)
  - Menus (patterns/controls/menus)
  - Switches (patterns/controls/switches)
  - Text Fields (patterns/controls/text-fields)
  - Checkboxes (patterns/controls/checkboxes)
  - Radio Buttons (patterns/controls/radio-buttons)
  - Drop-Down Lists (patterns/controls/drop-downs)
  - Sliders (patterns/controls/sliders)
  - Spin Buttons (patterns/controls/spin-buttons)
  - Overlaid Controls (patterns/controls/overlaid)
source: https://developer.gnome.org/hig/
pages: 11
read: in full
---

# Controls (patterns/controls) (GNOME HIG (current))

## What it covers
Controls are the basic interactive elements: buttons, menus, switches, text fields, checkboxes, radio buttons, drop-down lists, sliders, spin buttons and overlaid controls. Each page says when to use the control, how to label it and how it behaves. Pages follow the order of the chapter list above.

## Principles
- Pick the control that fits the data: binary (switch, checkbox), small set (radio buttons), long set (drop-down), range (slider), exact number (spin button).
- Make invalid actions insensitive rather than reporting an error on click.
- Give positive feedback for valid input rather than negative feedback while editing.
- One suggested or destructive button per view.

## Rules and values
### Controls (patterns/controls)
- Controls are the most basic interactive elements, such as buttons and switches. Pages: Buttons, Menus, Switches, Text Fields, Checkboxes, Radio Buttons, Drop-Down Lists, Sliders, Spin Buttons, Overlaid Controls.

### Buttons (patterns/controls/buttons)
#### Intro
- Buttons are among the most common and basic UI elements. Figure: buttons, light and dark.
#### General Guidelines
- Follow the guidelines for buttons in header bars.
- Outside header bars a button holds an icon or a label, not both.
- Use no more than one or two button widths in a window; adjacent buttons have the same width.
- Do not assign actions to double-clicking or right-clicking a button (undiscoverable, distorts expectations of other buttons).
- Make invalid buttons insensitive rather than showing an error on click.
- Labels are imperative verbs in header capitalization (Save, Update).
- Labels are short to keep buttons narrow; consider how width changes when localised.
#### Toggle Buttons
- Toggle buttons switch between set and unset, shown as "pushed in" or "popped out".
- Use for modes or settings with an obvious binary nature, generally when space is limited, as an alternative to switches.
- Linked toggle buttons make a control for one of a series of options when options are not binary and fit short labels. Mainly for short spaces such as a list row or header bar; otherwise radio buttons may be better. Example: the Flap demo in the Libadwaita demo app.
#### Button Styles
- Predefined styles adapt buttons; custom styles (especially custom colours) are possible (see UI Styling).
#### Suggested & Destructive Actions
- Both give buttons a strong colour that conveys meaning. Figure: suggested and destructive buttons.
- Suggested action highlights an affirmative action: the next step in a process or a call to action.
- Destructive action is a warning: it draws attention to potentially damaging consequences.
- Each view includes only one button using either style.
#### Alternative Shapes
- The pill and circular styles change a button's shape. Figure: button shapes.
- Pill: for a text button in open space that is the primary action for the view; the larger rounder shape suits its surroundings and is a more inviting click target.
- Circular: less common; for several small buttons placed close together.
#### API Reference
- GTK 4 GtkButton, GtkToggleButton; Libadwaita Button Styles.

### Menus (patterns/controls/menus)
#### Intro
- In GNOME menus appear as primary, secondary and context menus. Figure: popover menu list.
#### General Guidelines
- Applies to all menus.
#### Menu Items
- Label items with verbs for commands and adjectives for settings, in header capitalization.
- Items can include check boxes and radio buttons.
- Two linked actions may share one item by changing its label (Play to Pause), only when they are logical opposites obvious to users. Do not use this for settings; use check boxes or radio buttons.
- Provide an access key for every item. The same key may appear on different menus; avoid duplicates on one menu.
#### Menu Size & Structure
- Menus contain three to twelve items; submenus three to six.
- Order logically: by importance, task order or expected frequency. Top and bottom positions are more noticeable and easily targeted; reserve them for important or interesting functions.
- Group similar items. Single-item groups go at the top or bottom, or together with other single items. Do not mix item types in a group (actions, check boxes, radio buttons stay separate).
- Do not nest submenus (ergonomically hard, hard to navigate).
#### Primary Menus
- Most apps have a primary menu, the home of standard features every app is expected to have.
- Its button uses the open-menu-symbolic icon.
- It sits at the end of the header bar (right in Western locales), with two exceptions: with hierarchical navigation it is visible only on the top-level view (other views may use a secondary menu); with a sidebar it goes above the sidebar list.
- The button tooltip and accessibility label call it "Main Menu".
#### Standard Primary Menu Items
- Standard items go in a group at the end of the menu:

| Item | Function |
|---|---|
| Preferences | Opens the app's preferences dialog, if it has one |
| Keyboard Shortcuts | Opens the app's keyboard shortcuts dialog, if it has one |
| Help | Opens the app's user documentation in the Help app |
| About App | Opens the about dialog; includes the app name (About Photos, About Calculator); every primary menu includes it |

- No Close or Quit items: windows close with the header bar close button, and a close item is ambiguous.
#### Secondary Menus
- Located in the header bar; contain actions and settings for a view or content item (document, contact, conversation, photo); primary menus relate to the whole app.
- Typically used with hierarchical navigation and sidebars; optional, only when enough actions need a menu; generally do not repeat Preferences and About.
#### API Reference
- GTK 4 GtkMenuButton, GtkPopoverMenu.

### Switches (patterns/controls/switches)
#### Intro
- For features, settings or hardware with clear on/off logic. Figure: switches.
#### When to Use
- Real-world correspondence guides when to use one.
- Switches are preferred to check boxes (larger click target, fit modern layouts, more action-oriented); check boxes remain allowed where a switch does not fit.
- Only for clear binary options. If the label cannot explain both states, use a radio button.
#### General Guidelines
- Label with nouns in header capitalization (Automatic Location, Notifications).
- Give the label an access key to focus the control.
#### Switch States
- On or off is shown by the background colour, which can change independently of the knob position, to show a service switched on but not yet online (useful with delays).
- If a feature is disabled or unavailable, make the switch insensitive so it does not suggest the service should respond.
#### API Reference
- GTK 4 GtkSwitch.

### Text Fields (patterns/controls/text-fields)
#### Intro
- Single-line text entry and editing. Figure: text fields.
#### When to Use
- For actions needing text input (search, messaging). Also forms and preferences, where an entry row is often preferable.
#### Guidelines
- A field has placeholder text or a label. Placeholder is often preferred (more elegant layouts); use a label if the purpose is unclear while the field holds text.
- Labels use header capitalization and an access key on the label.
- Placeholders are phrased like labels, or, if the field performs an action, as an instruction ending in an ellipsis: "Search for a city…", "Write a message…".
- Size fields to the likely content size as a cue to expected input.
- When a field holds a property or setting, apply changes on Return or when the field loses focus.
- Buttons and icons may be embedded (a spinner for progress, a clear button); they use the symbolic style.
#### Text Validation
- For formatted content (URL, hex colour) give effective feedback.
- Prefer positive feedback when valid over negative feedback while invalid, to avoid distracting people mid-edit.
- Show feedback in real time as the field is edited, not only on loss of focus.
#### Password Fields
- A dedicated control hides entered text, revealed by a button; use for any sensitive text. Example: Entry, Password Entry demo in the GTK 4 demo app.
#### Automatic Suggestions
- Suggest text as the user types (an address field shows previous locations); reduces work and errors. Example: Entry, Completion in the GTK 4 demo app.
#### Tags
- Tags or tokens suit some fields (recipients in an email To field); aid readability and make removal easy. Needs a custom implementation; example: Entry, Tagged Entry in the GTK 4 demo app.
#### API Reference
- GTK 4 GtkEntry, GtkTextView, GtkPasswordEntry.

### Checkboxes (patterns/controls/checkboxes)
#### Intro
- Control binary options or properties. Switches are generally preferred; a checkbox may suit some situations. Figure: checkboxes.
#### Guidelines
- Sentence capitalization for labels ("Use custom font").
- Label so the effect of both checked and unchecked is clear ("Show icons in menus"). If both states cannot be communicated, use two radio buttons so each gets a label.
- Avoid negative labels: "Play alert sound", not "Disable alert sound".
- Clicking a checkbox does not change other controls' values; it may change their sensitivity or visibility.
- If it changes other controls' sensitivity, place it immediately above the controls it affects.
#### Mixed States
- For a property of several items set on some and not others, show the mixed state.
- Clicking a mixed checkbox: once checks it and applies the setting to all selected objects; twice unchecks and unsets for all; three times returns to mixed, restoring each object's original value.
#### API Reference
- GTK 4 GtkCheckButton.

### Radio Buttons (patterns/controls/radio-buttons)
#### Intro
- Choose from a set of options. Figure: radio buttons.
#### When to Use
- Each option is individually labelled, which is needed when options are not mutually exclusive (sort by author or by date); more appropriate than switches here.
- All options show without disclosure, so best for small sets; longer sets suit a drop-down list.
#### Guidelines
- One button in the set is always selected, except when the radio button represents a property of multiple items present for some and not others; then show the mixed state.
- Sentence capitalization for labels ("Single click to open").
#### API Reference
- GTK 4 GtkCheckButton.

### Drop-Down Lists (patterns/controls/drop-downs)
#### Intro
- Select one item from a mutually exclusive set. Example: Lists, Selections demo in the GTK 4 demo app.
#### When to Use
- When the list is long; when hidden contents are obvious from the label and selected item (a "Month" drop-down showing "January"); when space is scarce, such as header bars.
- If not, radio buttons may be better since they show all options.
#### Guidelines
- Not for fewer than three items; use radio or toggle buttons for two options.
- Label with sentence capitalization and an access key that focuses the drop-down.
- Items use sentence capitalization.
- Every item gets an access key, unique within the enclosing window or dialog, not just within the menu.
#### API Reference
- GTK 4 GtkDropDown.

### Sliders (patterns/controls/sliders)
#### Intro
- Quickly select a value from a range: seeking audio or video, volume, image editor values. Figure: sliders.
#### When to use
- The range is fixed and ordered; relative adjustment matters more than an absolute value; the user benefits from controlling the rate of change in real time; the number of possible values is high.
- If the range has no fixed minimum or maximum, use a spin button.
#### Guidelines
- Give real-time feedback as the slider moves (speaker volume, live image preview).
- Follow placement conventions where they exist (a horizontal seek bar along the bottom of a video player identifies itself). Otherwise label with text or an icon.
- Mark significant values with text or ticks (left, right, centre on an audio balance control).
- Where exact values are sometimes needed, link a text field or spin button to the slider's value.
#### API Reference
- GTK 4 GtkScale.

### Spin Buttons (patterns/controls/spin-buttons)
#### Intro
- A text field that accepts a range of values with buttons to raise or lower it by a fixed amount. Use only when the exact numeric value is meaningful; otherwise a slider may be better. Figure: spin button.
#### General Guidelines
- Label in sentence capitalization with an access key that focuses the spin box.
- Right-justify the content unless the locale's convention differs (lets numbers compare when controls sit in columns).
- Link a spin button with a slider only when: approximate control and exact values are both useful; immediate feedback for value changes is possible; controlling the rate of change in real time is useful.
#### API Reference
- GTK 4 GtkSpinButton.

### Overlaid Controls (patterns/controls/overlaid)
#### Intro
- Controls are typically opaque and always visible; sometimes semi-transparent controls over content are wanted. Figure: OSD toolbar.
#### When to Use
- When fewer controls should show while the user is not interacting (a video player).
- Not when they hide relevant content (image editing controls that block seeing the effects).
#### Guidelines
- Follow conventions: left and right browse buttons in image viewers; player controls at the bottom edge for video.
- Show controls when the pointer moves over the content, or on a tap with touch.
- They attach to the content or window edge, or float freely.
#### API Reference
- Libadwaita .osd style class; GTK 4 GtkOverlay.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| gnc-04-01 | Outside header bars a button has an icon or a label, not both. | adapt | Apple says otherwise: reference/components/button.md: buttons may carry a label with a leading icon; keep icon-only for toolbars and label-only elsewhere by default | button, icons |
| gnc-04-02 | Use at most one or two button widths per window; adjacent buttons share a width. | adopt | | button, layout |
| gnc-04-03 | No actions on double-click or right-click of a button. | adopt | | button, interaction |
| gnc-04-04 | Make invalid buttons insensitive instead of erroring on click. | adapt | Disabled state from the button tokens, with the reason shown nearby (the button page's disabled-reason rule) | button, form |
| gnc-04-05 | Button labels are imperative verbs in header capitalization (Save, Update). | adapt | Imperative verb, sentence case (the system's button rule and no all caps) | button, writing |
| gnc-04-06 | Keep button labels short; allow for longer translations. | adopt | | button, writing |
| gnc-04-07 | Toggle buttons for obvious binary modes or settings when space is limited, shown pushed in or popped out. | adapt | Pressed state from the button state tokens, with a visible selected fill, not 3D | button |
| gnc-04-08 | Linked toggle buttons select one of several short options in tight spaces; radio buttons otherwise. | adapt | A segmented set of buttons for tight toolbars; radios elsewhere | button, checkbox-radio |
| gnc-04-09 | Suggested action style highlights the next step or call to action. | adopt | | button |
| gnc-04-10 | Destructive action style warns of damaging consequences. | adapt | Danger colour plus an icon and the word, never colour alone | button, status-label |
| gnc-04-11 | Only one suggested or destructive button per view. | adopt | | button |
| gnc-04-12 | Pill style for a primary text button in open space. | leave | Dawid's rule: no pills or fully rounded shapes: use the standard button with cut corners | - |
| gnc-04-13 | Circular buttons for small buttons close together. | leave | Dawid's rule: no pills or fully rounded shapes: use square icon buttons | - |
| gnc-04-14 | Menu items: verbs for commands, adjectives for settings, header capitalization. | adapt | Same verb and adjective split; sentence case per the system's writing rule | menu, writing |
| gnc-04-15 | Menu items may include check boxes and radio buttons. | adopt | | menu |
| gnc-04-16 | A pair of opposite actions can share one item that changes its label (Play, Pause); not for settings. | adopt | | menu |
| gnc-04-17 | Give every menu item an access key; no duplicates on one menu. | adapt | Where access keys exist, an underlined letter from a token; Apple menus rely on shortcuts instead | menu, interaction |
| gnc-04-18 | Menus have three to twelve items; submenus three to six. | adopt | | menu |
| gnc-04-19 | Order menu items by importance, task order or frequency; top and bottom slots go to important items. | adopt | | menu |
| gnc-04-20 | Group similar items; single-item groups at top or bottom; do not mix action, check box and radio items in a group. | adopt | | menu, divider |
| gnc-04-21 | Do not nest submenus. | adapt | Apple says otherwise: reference/components/menu.md: Apple allows submenus; keep nesting to one level | menu |
| gnc-04-22 | Primary menu button uses the open-menu icon, sits at the end of the header bar. | adapt | An application menu button at the end of the top bar using a menu icon from the sprite | menu, top-bar |
| gnc-04-23 | With hierarchical navigation, the primary menu shows only at the top level; with a sidebar, above the sidebar list. | adopt | | menu, nav-bar |
| gnc-04-24 | The menu button's tooltip and accessible label say "Main Menu". | adopt | | menu, tooltip, accessibility |
| gnc-04-25 | Standard primary menu items, grouped at the end: Preferences, Keyboard Shortcuts, Help, About App. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: Apple puts About, Preferences and Services in the application menu; use Apple's order with the same items | menu |
| gnc-04-26 | About item names the app (About Photos). | adopt | | menu, writing |
| gnc-04-27 | No Close or Quit items in a primary menu. | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: Apple's application menu has Quit; keep Quit, leave Close to the window | menu |
| gnc-04-28 | Secondary menus hold actions and settings for a view or item, are optional, and do not repeat primary items. | adopt | | menu |
| gnc-04-29 | Use switches for clear on/off features, settings or hardware; preferred to checkboxes. | adopt | | switch, checkbox-radio |
| gnc-04-30 | If a switch label cannot explain both states, use a radio button. | adopt | | switch, checkbox-radio |
| gnc-04-31 | Switch labels are nouns in header capitalization (Notifications), with an access key. | adapt | Noun labels, sentence case; access key only where offered | switch, writing |
| gnc-04-32 | Switch colour can show on-but-not-yet-online independent of knob position. | adapt | Show the pending state with a spinner or status label, icon plus word plus colour | switch, status-label |
| gnc-04-33 | An unavailable feature gets an insensitive switch. | adopt | | switch |
| gnc-04-34 | Text fields for text input (search, messaging); entry rows for forms and preferences. | adopt | | text-field, form |
| gnc-04-35 | A field has placeholder text or a label; label when purpose is unclear while it holds text. | adapt | Apple says otherwise: reference/components/text-field.md: Apple gives fields a visible label; keep a visible label and use placeholders only as hints | text-field, form |
| gnc-04-36 | Field labels in header capitalization with an access key. | adapt | Sentence case labels; access key only where offered | text-field, writing |
| gnc-04-37 | Placeholders as labels or as an instruction ending in an ellipsis ("Search for a city…"). | adopt | | text-field, writing |
| gnc-04-38 | Size text fields to the expected content. | adopt | | text-field, form |
| gnc-04-39 | Apply a field's change on Return or when focus leaves. | adopt | | text-field, interaction |
| gnc-04-40 | Embedded symbolic buttons and icons in fields (spinner, clear button). | adopt | | text-field, icons |
| gnc-04-41 | Validate formatted input in real time; prefer positive feedback when valid over negative while invalid. | adapt | Positive feedback while typing; the error message shows on blur, with icon plus word plus colour | text-field, inline-message |
| gnc-04-42 | Password fields hide text with a button to reveal it. | adopt | | text-field |
| gnc-04-43 | Suggest completions as the user types. | adopt | | text-field |
| gnc-04-44 | Tags or tokens for list-valued fields (email recipients). | adopt | | text-field |
| gnc-04-45 | Checkbox labels use sentence capitalization. | adopt | | checkbox-radio, writing |
| gnc-04-46 | Checkbox labels make both checked and unchecked effects clear; use two radios if they cannot. | adopt | | checkbox-radio, writing |
| gnc-04-47 | Avoid negative checkbox labels ("Play alert sound", not "Disable alert sound"). | adopt | | checkbox-radio, writing |
| gnc-04-48 | A checkbox does not change other controls' values, only their sensitivity or visibility. | adopt | | checkbox-radio, form |
| gnc-04-49 | A checkbox that enables other controls sits immediately above them. | adopt | | checkbox-radio, form |
| gnc-04-50 | Mixed state for a property set on some selected items; click cycle: check all, uncheck all, restore originals. | adapt | Mixed state drawn with a dash; the click cycle is kept | checkbox-radio |
| gnc-04-51 | Radio buttons for small sets with individually labelled options; drop-down for longer sets. | adopt | | checkbox-radio, select |
| gnc-04-52 | One radio is always selected, except mixed state for multi-item properties. | adopt | | checkbox-radio |
| gnc-04-53 | Radio labels use sentence capitalization. | adopt | | checkbox-radio, writing |
| gnc-04-54 | Drop-downs suit long lists, obvious hidden contents, and tight space. | adopt | | select |
| gnc-04-55 | No drop-down for fewer than three items; use radios or toggle buttons for two. | adopt | | select, checkbox-radio |
| gnc-04-56 | Drop-down labels and items use sentence capitalization; label has an access key. | adapt | Sentence case; access key only where offered | select, writing |
| gnc-04-57 | Every drop-down item has an access key unique within the window or dialog. | adapt | Same as gnc-04-17; only where access keys exist | select |
| gnc-04-58 | Sliders for fixed ordered ranges, relative adjustment, real-time rate control, many values; spin button if no fixed bounds. | adapt | The component list has no slider; draw a slider only in a form or tool page that needs it, from track and thumb tokens | form, tool-page |
| gnc-04-59 | Give real-time feedback while a slider moves. | adopt | | form, tool-page |
| gnc-04-60 | Follow placement conventions for sliders (bottom seek bar); otherwise label with text or an icon. | adopt | | form, tool-page |
| gnc-04-61 | Mark significant slider values with text or ticks. | adopt | | form |
| gnc-04-62 | Link a text field or spin button to a slider for exact values. | adopt | | form |
| gnc-04-63 | Spin buttons only when the exact number matters; otherwise a slider. | adopt | | form, text-field |
| gnc-04-64 | Spin button label in sentence case with an access key. | adapt | Sentence case; access key only where offered | form, writing |
| gnc-04-65 | Right-justify spin box content (locale permitting) so columns compare. | adopt | | form, data-table |
| gnc-04-66 | Link spin button and slider only when approximate and exact control are both useful, feedback is immediate, and rate control helps. | adopt | | form |
| gnc-04-67 | Overlaid semi-transparent controls when fewer controls should show during non-interaction (video). | adapt | Apple says otherwise: reference/apple-foundations/materials.md: controls over content sit on a material, not plain transparency; use a blurred surface token | surface, images |
| gnc-04-68 | Do not overlay controls that hide relevant content (image editing). | adopt | | images, tool-page |
| gnc-04-69 | Follow conventions for overlaid controls (browse buttons in image viewers, player controls at the bottom). | adopt | | images |
| gnc-04-70 | Show overlaid controls when the pointer moves over the content, or on a tap. | adapt | Show on pointer move or keyboard focus; GNOME also says not to rely on hover, so keyboard focus shows them too | images, interaction |
| gnc-04-71 | Overlaid controls attach to an edge or float freely. | adopt | | images |
