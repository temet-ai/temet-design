---
session_id:
  - 702eec7a-648c-49b5-bac2-3e5dde9cdd4a
component: button
title: Button
sources:
  apple:
    - title: Buttons
      url: https://developer.apple.com/design/human-interface-guidelines/buttons
    - title: Offering help (tooltips on buttons, help buttons)
      url: https://developer.apple.com/design/human-interface-guidelines/offering-help
  material:
    - title: All buttons – overview
      url: https://m3.material.io/components/all-buttons/overview
    - title: All buttons – specs
      url: https://m3.material.io/components/all-buttons/specs
    - title: All buttons – guidelines
      url: https://m3.material.io/components/all-buttons/guidelines
    - title: All buttons – accessibility
      url: https://m3.material.io/components/all-buttons/accessibility
    - title: Buttons – overview
      url: https://m3.material.io/components/buttons/overview
    - title: Buttons – specs
      url: https://m3.material.io/components/buttons/specs
    - title: Buttons – guidelines
      url: https://m3.material.io/components/buttons/guidelines
    - title: Buttons – accessibility
      url: https://m3.material.io/components/buttons/accessibility
    - title: Icon buttons – overview
      url: https://m3.material.io/components/icon-buttons/overview
    - title: Icon buttons – specs
      url: https://m3.material.io/components/icon-buttons/specs
    - title: Icon buttons – guidelines
      url: https://m3.material.io/components/icon-buttons/guidelines
    - title: Icon buttons – accessibility
      url: https://m3.material.io/components/icon-buttons/accessibility
    - title: Button groups – overview
      url: https://m3.material.io/components/button-groups/overview
    - title: Button groups – specs
      url: https://m3.material.io/components/button-groups/specs
    - title: Button groups – guidelines
      url: https://m3.material.io/components/button-groups/guidelines
    - title: Button groups – accessibility
      url: https://m3.material.io/components/button-groups/accessibility
    - title: Split button – overview
      url: https://m3.material.io/components/split-button/overview
    - title: Split button – specs
      url: https://m3.material.io/components/split-button/specs
    - title: Split button – guidelines
      url: https://m3.material.io/components/split-button/guidelines
    - title: Split button – accessibility
      url: https://m3.material.io/components/split-button/accessibility
    - title: Elevated button tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-elevated-button.scss
    - title: Filled button tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-button.scss
    - title: Filled tonal button tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-tonal-button.scss
    - title: Outlined button tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-outlined-button.scss
    - title: Text button tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-text-button.scss
    - title: Icon button tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-icon-button.scss
    - title: Filled icon button tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-icon-button.scss
    - title: Filled tonal icon button tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-tonal-icon-button.scss
    - title: Outlined icon button tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-outlined-icon-button.scss
---

# Button: reference notes

A button starts an action on the current page: save, start, delete, send. In the system it is the `c-btn` class
(`primary`, `secondary`, `quiet`, `danger`; `sm`, default, `lg`; `icon`; `loading`) on the Button page
(`page("button", ...)` in `pages_components.py`). Apple's Buttons page is the main source, with its macOS
push, square, help and image buttons, and the tooltip and help-button passages of Offering help. From Material the
note takes the Buttons, Icon buttons, Button groups and Split button pages (the nearest equivalents of push button,
square button, a row of buttons and a menu button) and the token files of the five label-button styles and the four
icon-button styles. Material's All buttons pages have no body text through the converter; the choice between button
types is in the Buttons guidelines. Links (text that navigates) have their own note, `link.md`; menus have
`menu.md`.

What the system has today, for the "adapt" lines: four variants (primary: accent fill; secondary: surface with a
`--rule-strong` border; quiet: no fill, `--sunken` on hover; danger: `--danger` fill); three heights (sm 28 px,
default 32 px, lg 40 px, from `--size-control-sm/-/-lg`); side padding 12/16/24 px; 8 px between icon and label;
corner `--cut-s` (5 px, top left and bottom right); label 14 px (13 px small, 16 px large) at weight 500; state change
100 ms; `.icon` buttons 32 px square (28 px small); a loading bar 2 px high along the bottom edge; disabled is `--sunken`
with `--text-faint`. Not yet on the page: toggle buttons, button groups, split buttons, menu buttons, help button,
image buttons, button order in dialogs and toolbars, the Return and Escape roles, a tooltip rule for icon-only buttons
beyond one line, a disabled-reason rule beyond one line.

## Apple

### Usage

- A button initiates an instantaneous action. It combines three attributes: style (size, colour, shape), content
  (symbol or icon, text label, or both) and role (a system-defined semantic meaning that can change its look).
- Many button-like components have distinct looks and behaviours for specific uses: toggles, pop-up buttons, segmented
  controls (and pull-down buttons, listed under Related).
- Use a prominent style for the most likely action in a view; use less prominent styles for the rest.
- Use a text label when a short label says more clearly than an icon; use a familiar icon for a familiar action.
- A square button initiates an action related to a view, such as adding or removing rows in a table.
- A help button opens app-specific help documentation.
- An image button displays an image, symbol or icon and can behave as a push button, a toggle or a pop-up button.
- Offering help: use buttons to direct people to information or options. A button can take people to the settings where
  they adjust a feature, or to more information such as a setup flow.

### Anatomy

- Three attributes: style, content, role (see Usage).
- Content is a symbol (icon), a text label, or both. A button that shows an activity indicator hides its image, if it has one.
- macOS push button: text, symbol, icon or image, or a combination; can be the default button in a view; can be tinted.
- Square (gradient) button: symbol or icon, no text.
- Help button: circular, consistently sized, a question mark inside.
- Image button: an image, symbol or icon, with padding between the image and the button edges. The edges define the
  clickable area even when they are not drawn.

### Variants and styles

- Platforms define different styles that express a hierarchy of actions. System buttons come with built-in
  interaction states, accessibility support and appearance adaptation.
- Prominent style: the system applies an accent colour to the button background. Buttons that use colour are the most
  distinctive and help people find the actions they are most likely to use.
- Roles: Normal (no specific meaning); Primary (the default button, the one people are most likely to choose); Cancel
  (cancels the current action); Destructive (an action that can destroy data). A primary button uses the app's accent
  colour; a destructive button uses the system red colour. In Apple's alert example the primary button has a blue accent
  fill, the destructive button is text in system red, and the secondary button is a standard button.
- macOS button types: push button (standard), flexible-height push button (same corner radius and content padding as
  a regular push button; for two lines of text or a tall icon), square (gradient) button, help button, image button.
- iOS and iPadOS: a button can show an activity indicator (see Behaviour).
- visionOS shapes: circle (icon-only), rounded rectangle or capsule (text-only), capsule (icon and text).
- watchOS: inline buttons are capsule-shaped; toolbar buttons in the corners get Liquid Glass.

### States

- Always include a press state for a custom button. Without one a button can feel unresponsive, and people wonder whether
  it is accepting their input.
- System buttons come with built-in interaction states.
- visionOS has four interaction states (images only; no names given in the text) and can also reveal a tooltip after
  a brief look. Buttons there do not support custom hover effects. Buttons that contain text do not generally need a tooltip.
- A loading state (iOS, iPadOS): an activity indicator appears next to the original or an alternative label, and the
  button's image is hidden.
- Tooltips can show different text for a control's different states.

### Behaviour

- A primary button that responds to the Return key makes it easy to confirm a choice quickly. When the button is in a
  temporary view (sheet, editable view, alert), assigning it the primary role lets the view close automatically when
  people press Return.
- Activity indicator (iOS, iPadOS): configure a button to show one when an action does not complete instantly. It saves
  space and says why there is a delay. The label can change alongside it: "Checkout" becomes "Checking out..." while the
  indicator, on the leading side of the label, is visible. It appears after people click or tap.
- macOS push button that opens another window, view or app gets a trailing ellipsis in its title; an ellipsis in a
  control title signals that people can provide more input (Safari Settings, AutoFill pane: the Edit buttons open views
  for editing values).
- macOS spring loading (Magic Trackpad): people drag selected items over a button and force click to activate it
  without dropping the items, then continue dragging.
- macOS: the system shows a tooltip after people hover over a button for a moment. It is a brief phrase explaining
  what the button does.
- A help button opens the help topic that matches the current context; if none applies, it opens the top level of the
  help documentation.
- visionOS plays a sound as feedback when people interact with a button, because the system does not play haptics.
- Escape for Cancel and Space to activate are not stated on the Buttons page. The page says only that the cancel role
  cancels the current action.

### Best practices

- **Make buttons easy for people to use.** Enough space around a button so people can tell it from nearby components and
  content, and select it with any input method. A button needs a hit region of at least 44x44 pt (60x60 pt in visionOS).
  (The Accessibility page lists macOS control size: default 28x28 pt, minimum 20x20 pt.)
- **Always include a press state for a custom button.**
- **In general, use a prominent visual style for the most likely action in a view.** Keep the number of prominent buttons
  to one or two per view. Too many prominent buttons raise cognitive load and slow the choice.
- **Use style, not size, to tell the preferred choice from the others.** Same-size buttons signal a coherent set of
  choices; two buttons of different sizes near each other look confusing and inconsistent. Mark the preferred option
  with a more prominent style and the rest with a less prominent one.
- **Avoid a similar colour for button labels and content-layer backgrounds.** If the content layer is bright and
  colourful, prefer the default monochrome label.
- **Ensure each button clearly communicates its purpose.**
- **Try to associate familiar actions with familiar icons.** Example: `square.and.arrow.up` means share.
- **Consider text when a short label is clearer than an icon.** A few words that describe what the button does, in
  title-style capitalisation (Apple), starting with a verb: "Add to Cart".
- **Assign the primary role to the button people are most likely to choose.**
- **Do not assign the primary role to a destructive button, even if that action is the most likely choice.** People
  sometimes choose a prominent button without reading it, so keep primary off buttons that can lose content.
- **Use a flexible-height push button only for tall or variable-height content** (two lines of text, a tall icon).
  Otherwise use the standard push button.
- **Append a trailing ellipsis to the title when a push button opens another window, view or app.**
- **Consider supporting spring loading.**
- **Square buttons:** use them in a view, not in the window frame (not in toolbars or status bars; use a toolbar item
  in a toolbar); prefer a symbol; avoid labels that introduce them, since they are tied to a specific view and their purpose
  is clear; place them close to the view they affect, usually within or beneath it.
- **Help buttons:** use the system-provided help button; open the related help topic when possible; include no more
  than one help button per window (several make the result hard to predict); position them where people expect them
  (table under Measurements); use one within a view, not in the window frame (not in a toolbar or status bar); avoid text
  that introduces a help button.
- **Image buttons:** use one in a view, not in the window frame (use a toolbar item in a toolbar); include about 10
  pixels of padding between the image edges and the button edges, because the edges are the clickable area and the padding
  makes a click register even when it is not precisely on the image; in general avoid a system-provided border on an
  image button; if a label is needed, put it below the image button.
- **iOS, iPadOS:** show an activity indicator in a button for an action that does not complete instantly; the label may change.
- **Tooltips (Offering help, macOS and visionOS):** describe only the control people point at; explain the action
  or task the control starts, often beginning with a verb ("Restore default settings", "Add or remove a language from
  the list"); avoid repeating the control's name; be brief, at most 60 to 75 characters (localisation changes length), as
  a sentence fragment without articles if that helps; use sentence case, and omit ending punctuation on full sentences unless
  the app's style needs it; consider context-sensitive text for different states; if a control needs a lot of text to
  describe it, simplify the interface.
- **Tips (Offering help):** a button can sit in a tip to take people to settings or to more information.

### Do and don't

- Do give each button one clear purpose, a verb-first label, and a press state.
- Do mark the most likely action with the prominent style and give the others a quieter one, at the same size.
- Do put the primary role on a non-destructive button.
- Don't use a button size difference to show preference.
- Don't give a destructive action the primary role.
- Don't use a square, help or image button in the window frame, toolbar or status bar.
- Don't put text next to a help button or a square button to introduce it.
- Don't show more than one help button in a window.
- Don't repeat the control's name in its tooltip; don't write a long tooltip.
- Don't colour a label in a hue close to the content behind it.
- Don't build a custom button with a white fill and black text (visionOS reserves it for the toggled state).

### Measurements

- Hit region at least 44x44 pt (visionOS 60x60 pt). macOS control size (Accessibility): default 28x28 pt, minimum
  20x20 pt. Padding around elements: about 12 pt around an element with a bezel, about 24 pt around an element without
  one (Accessibility).
- Image button: about 10 px of padding between image edge and button edge.
- Tooltip: 60 to 75 characters at most.
- Help button count: 1 per window. Prominent buttons: 1 or 2 per view.
- visionOS sizes: mini 28 pt, small 32 pt, regular 44 pt, large 52 pt, extra large 64 pt. Circular: all five; capsule
  text-only: small, regular, large; capsule text and icon: regular, large; rounded rectangle: small, regular, large.
  Centres at least 60 pt apart; for buttons of 60 pt or larger add 4 pt of padding. Avoid small or mini buttons in a
  vertical stack or a horizontal row.
- Help button location:

| View style | Help button location |
|---|---|
| Dialog with dismissal buttons (like OK and Cancel) | Lower corner, opposite to the dismissal buttons and vertically aligned with them |
| Dialog without dismissal buttons | Lower-left or lower-right corner |
| Settings window or pane | Lower-left or lower-right corner |

### Accessibility

- The system gives built-in accessibility support to system buttons.
- Enough space around a button helps selection by fingertip, pointer, eyes or remote.
- Colour alone must not mark interactivity or state (Color and Accessibility pages): use text labels or glyph shapes too.
- Text contrast (Accessibility): up to 17 pt, all weights: 4.5:1; 18 pt, all weights: 3:1; bold, any size: 3:1.
- Keyboard: people can use the keyboard alone (Full Keyboard Access). Return answers the primary button.
- Tooltips give the purpose of an icon-only button to pointer users.

### macOS

- Push buttons are the standard button. They can show text, a symbol, an icon or an image, can be the default
  button, and can be tinted. Flexible-height push buttons exist for tall or variable content and share the corner
  radius and padding.
- Trailing ellipsis when the button opens another window, view or app.
- Spring loading on a Magic Trackpad.
- Square (gradient) buttons: symbols or icons only; in a view, next to the view; behave like push buttons, toggles or
  pop-up buttons; not in toolbars or status bars (use a toolbar item); AppKit `smallSquare`.
- Help buttons: circular with a question mark; one per window; locations as in the table above.
- Image buttons: about 10 px padding; in a view; label below.
- The system tooltip on hover (see Behaviour).

### Other platforms

- iOS, iPadOS: a button can show an activity indicator and an alternative label while an action runs.
- visionOS: visible background shape and fill, circle or capsule shapes preferred, five sizes, 60 pt spacing, system
  sound feedback, thin or glass material backgrounds.
- watchOS: capsule inline buttons, toolbar buttons in the corners, full-width buttons for primary actions, same height
  for stacked buttons.
- tvOS: no additional considerations.

### Rules in full

Every rule the page states as a bold lead, word for word with its explanation, from the page body and its macOS section (other platforms are summarised above).

#### Buttons (https://developer.apple.com/design/human-interface-guidelines/buttons)

*Introduction*

- **Style.** A visual style based on size, color, and shape.
- **Content.** A symbol (or icon), text label, or both that a button displays to convey its purpose.
- **Role.** A system-defined role that identifies a button’s semantic meaning and can affect its appearance.

*Best practices*

- **Make buttons easy for people to use.** It’s essential to include enough space around a button so that people can visually distinguish it from surrounding components and content. Giving a button enough space is also critical for helping people select or activate it, regardless of the method of input they use. As a general rule, a button needs a hit region of at least 44x44 pt — in visionOS, 60x60 pt — to ensure that people can select it easily, whether they use a fingertip, a pointer, their eyes, or a remote.
- **Always include a press state for a custom button.** Without a press state, a button can feel unresponsive, making people wonder if it’s accepting their input.

*Style*

- **In general, use a button that has a prominent visual style for the most likely action in a view.** To draw people’s attention to a specific button, use a prominent button style so the system can apply an accent color to the button’s background. Buttons that use color tend to be the most visually distinctive, helping people quickly identify the actions they’re most likely to use. Keep the number of prominent buttons to one or two per view. Presenting too many prominent buttons increases cognitive load, requiring people to spend more time considering options before making a choice.
- **Use style — not size — to visually distinguish the preferred choice among multiple options.** When you use buttons of the same size to offer two or more options, you signal that the options form a coherent set of choices. By contrast, placing two buttons of different sizes near each other can make the interface look confusing and inconsistent. If you want to highlight the preferred or most likely option in a set, use a more prominent button style for that option and a less prominent style for the remaining ones.
- **Avoid applying a similar color to button labels and content layer backgrounds.** If your app already has bright, colorful content in the content layer, prefer using the default monochromatic appearance of button labels. For more guidance, see Liquid Glass color.

*Content*

- **Ensure that each button clearly communicates its purpose.** Depending on the platform, a button can contain a symbol (or icon), a text label, or both to help people understand what it does.
- **Try to associate familiar actions with familiar icons.** For example, people can predict that a button containing the `square.and.arrow.up` symbol will help them perform share-related activities. If it makes sense to use an icon in your button, consider using an existing or customized symbol. For a list of symbols that represent common actions, see Standard icons.
- **Consider using text when a short label communicates more clearly than an icon.** To use text, write a few words that succinctly describe what the button does. Using title-style capitalization, consider starting the label with a verb to help convey the button’s action — for example, a button that lets people add items to their shopping cart might use the label “Add to Cart.”

*Role*

- **Normal.** No specific meaning.
- **Primary.** The button is the default button — the button people are most likely to choose.
- **Cancel.** The button cancels the current action.
- **Destructive.** The button performs an action that can result in data destruction.
- **Assign the primary role to the button people are most likely to choose.** When a primary button responds to the Return key, it makes it easy for people to quickly confirm their choice. In addition, when the button is in a temporary view — like a sheet, an editable view, or an alert — assigning it the primary role means that the view can automatically close when people press Return.
- **Don’t assign the primary role to a button that performs a destructive action, even if that action is the most likely choice.** Because of its visual prominence, people sometimes choose a primary button without reading it first. Help people avoid losing content by assigning the primary role to nondestructive buttons.

*Platform considerations > macOS*

- **Use a flexible-height push button only when you need to display tall or variable height content.** Flexible-height buttons support the same configurations as regular push buttons — and they use the same corner radius and content padding — so they look consistent with other buttons in your interface. If you need to present a button that contains two lines of text or a tall icon, use a flexible-height button; otherwise, use a standard push button. For developer guidance, see NSButton.BezelStyle.flexiblePush.
- **Append a trailing ellipsis to the title when a push button opens another window, view, or app.** Throughout the system, an ellipsis in a control title signals that people can provide additional input. For example, the Edit buttons in the AutoFill pane of Safari Settings include ellipses because they open other views that let people modify autofill values.
- **Consider supporting spring loading.** On systems with a Magic Trackpad, *spring loading* lets people activate a button by dragging selected items over it and force clicking — that is, pressing harder — without dropping the selected items. After force clicking, people can continue dragging the items, possibly to perform additional actions.
- **Use square buttons in a view, not in the window frame.** Square buttons aren’t intended for use in toolbars or status bars. If you need a button in a toolbar, use a toolbar item.
- **Prefer using a symbol in a square button.** SF Symbols provides a wide range of symbols that automatically receive appropriate coloring in their default state and in response to user interaction.
- **Avoid using labels to introduce square buttons.** Because square buttons are closely connected with a specific view, their purpose is generally clear without the need for descriptive text.
- **Use the system-provided help button to display your help documentation.** People are familiar with the appearance of the standard help button and know that choosing it opens help content.
- **When possible, open the help topic that’s related to the current context.** For example, the help button in the Rules pane of Mail settings opens the Mail User Guide to a help topic that explains how to change these settings. If no specific help topic applies directly to the current context, open the top level of your app’s help documentation when people choose a help button.
- **Include no more than one help button per window.** Multiple help buttons in the same context make it hard for people to predict the result of clicking one.
- **Position help buttons where people expect to find them.** Use the following locations for guidance.
- **Use a help button within a view, not in the window frame.** For example, avoid placing a help button in a toolbar or status bar.
- **Avoid displaying text that introduces a help button.** People know what a help button does, so they don’t need additional descriptive text.
- **Use an image button in a view, not in the window frame.** For example, avoid placing an image button in a toolbar or status bar. If you need to use an image as a button in a toolbar, use a toolbar item. See Toolbars.
- **Include about 10 pixels of padding between the edges of the image and the button edges.** An image button’s edges define its clickable area even when they aren’t visible. Including padding ensures that a click registers correctly even if it’s not precisely within the image. In general, avoid including a system-provided border in an image button; for developer guidance, see isBordered.
- **If you need to include a label, position it below the image button.** For related guidance, see Labels.

## Material

### Usage

- Buttons prompt most actions in a UI. They sit in dialogs, modal windows, forms, cards and toolbars, and inside
  button groups. Use filled buttons for the most important actions.
- Buttons are one way to show actions and should not be overused: too many on a screen disrupt the visual hierarchy.
  Consider a navigation rail, chips, text links or icon buttons for additional actions. Put low-priority actions in
  overflow menus or as icon buttons.
- Use buttons for discrete actions.
- All buttons (overview): consider the emphasis each button type gives when choosing the right one. (The converted tabs
  carry only that line.)
- Toggle buttons are for binary selections such as Save or Favourite.
- Icon buttons show common actions. Default icon buttons can open other elements such as a menu or search. Toggle icon
  buttons are for binary actions such as favourite or bookmark.
- Button groups organise buttons that relate to each other and respond to each other.
- Split buttons add a menu of actions beside a main action, reducing visual complexity by hiding extra options.

### Anatomy

- Button: container, label text, icon (optional).
- Icon button: icon, container.
- Button group: container only (invisible; adds padding between buttons and can change button shape).
- Split button: leading button (icon and label text) and trailing button (menu icon). The leading button can have a
  label and icon, label only, or icon only. The trailing button always has a menu icon.

### Variants and styles

- Button variants: default and toggle (selection). Toggle is new in the May 2025 Expressive update.
- Five colour styles, in order of emphasis: elevated, filled, filled tonal, outlined, text. Toggle buttons do not use the
  text style, and default and toggle buttons use different colours.
- Five sizes: extra small, small (default), medium, large, extra large. Two shapes: round (default), square. Small button
  padding: 16 dp recommended; 24 dp no longer recommended.
- Elevated: the tonal button with a shadow. Use only when it must separate from a visually prominent background; higher
  elevation raises emphasis; for high emphasis use filled instead.
- Filled: most visual impact after the FAB; for important, final actions that complete a flow, such as Save, Join now,
  Confirm; use sparingly, ideally one action per page; can use tertiary colours.
- Tonal: lower-priority action that needs a little more emphasis than outlined, such as Next in an onboarding flow;
  secondary colour mapping.
- Outlined: medium emphasis, important but not the primary action; pairs with filled for alternative or secondary
  actions; stroke around the container, no fill by default; place on simple backgrounds (not images or video), though
  a colour gradient is fine; on images give it a contrasting fill or use filled.
- Text: lowest priority, especially among several options; container invisible until interaction; simple backgrounds;
  do not underline it; use hyperlinked body text to emphasise links; often in cards (keeps focus on the card content),
  dialogs (no container, so the action joins the dialog text) and snackbars; its label colour must always be
  recognisable from non-button text.
- Icon button colour styles, in order of emphasis: filled, tonal, outlined, standard. Filled for high-impact actions
  such as download or delete, used sparingly; tonal as the middle ground and for secondary actions beside a high-emphasis
  one (Raise hand beside End call); outlined for medium emphasis, such as browsing cards; standard for low emphasis or on
  a colourful surface. Use filled, tonal or outlined when the button needs more separation from the background.
- Icon button sizes: extra small 32 dp, small 40 dp (default), medium 56 dp, large 96 dp, extra large 136 dp. Widths:
  default, narrow, wide. Shapes: round, square.
- Button groups: standard (adjacent buttons respond to one another when one is selected) and connected (for selecting
  options, switching views or sorting; replaces the segmented button, which Material now deprecates).
- Split button sizes XS to XL, colours elevated, filled, tonal, outlined (the same as buttons).

### States

- Button states: enabled, disabled, hovered, focused, pressed, for every colour style, default and toggle (unselected and
  selected). The outlined and text container fill is invisible at rest, but the opacity and state layers act the same
  as for other styles. There is no toggle text button.
- State layers (icon buttons specs): hovered 8%, focused 10%, pressed 10%, disabled 10% (the token files give the
  disabled container 12% and disabled icon or label 38%; see Tokens).
- Elevated: elevation 1 by default, 0 when disabled (tokens: hover 2, focus 1, pressed 1). Filled and tonal: 0 at rest,
  focus and pressed; 1 on hover.
- Shape morph: when pressed, buttons can morph to be more square; round and square buttons share the same pressed
  shape. Toggle buttons also change the resting shape when selected, from round (unselected) to square (selected); if
  the unselected shape is square, the selected one is round.
- Split button: the inner corners change shape on hover, focus and pressed; the trailing button's icon becomes centred
  when selected; the split button colour does not change when selected, only a state layer applies.
- Icon button container for the standard style is invisible at rest and visible when a state layer is applied.
- Button group states: standard group, pressing a button changes the width and shape of that button and its neighbours;
  connected group, only the pressed button's shape changes.

### Behaviour

- Hover: icon buttons show a tooltip with the action's name, not the name of the icon; keep it clear and concise.
- Selection: toggle icon buttons select or deselect a single choice. In a button group the selected button changes shape.
  The icon becomes filled to show selection; with no filled version use semibold weight. Do not use a toggle icon
  button for an action with no selected state, such as an overflow menu.
- Toggle buttons may change colour, shape and label when pressed. If the label changes with the state, keep the
  character count similar: a big change is disruptive to the user and the page layout.
- Standard button group: a selected button changes shape and width, a selected toggle also changes colour, and adjacent
  buttons move and temporarily change width. Connected group: only the shape of the pressed button changes.
- Split button: the menu button rotates inwards 180 degrees when opened and closed (standard motion scheme, not
  expressive) and applies a shape morph. The menu aligns with the trailing button when possible (leading edge to leading
  edge); if not, to one side of the button; always to one edge of the button; 4 dp between the menu and the split button.
  It can be customised to open other components, such as cards. Do not change the menu in unusual ways.
- Rapid clicks (web): use a modified motion curve to avoid resonant effects from overlapping animations when several
  clicks in a row are expected.
- Keyboard: Tab goes to a button; Space or Enter activates it. Group: Tab to the group, arrow keys move inside it, Space
  or Enter activates the focused button. Split button: Tab moves between the two buttons, Space or Enter activates the
  focused one.
- Responsive: a button's width can stretch with the layout, but avoid long flat buttons in large windows; constrain the
  width or place buttons beside other elements. Icon and label stay centred and grouped as the width changes. Keep items,
  including buttons, in the same order at every window size for screen readers and keyboard navigation. Placement can
  change by size (end-aligned below content in a compact window, start-aligned beside it in a large one). A button group
  stays on one line (no wrapping); several groups can stack. Trailing buttons of a group can collapse into an overflow
  menu at the trailing end in small windows.

### Best practices

- **Buttons for discrete actions; do not clutter.** Too many buttons: use overflow menus or icon buttons.
- **Width follows the label.** A container is never narrower than its label; do not set a fixed width smaller than the
  label; responsive width is allowed.
- **Group buttons that relate; give the primary action higher emphasis** through size, colour or shape.
- **Toggle for binary selection.** Outlined icon unselected, filled icon selected; increase weight if no filled icon exists.
- **Label text** is the most important element; 1 to 3 words; sentence case ("Book with Flights", not "BOOK WITH
  FLIGHTS"); never truncated or wrapped; always on a single line.
- **Take care with outlined and text buttons near look-alikes** such as chips or large text. The outlined style is very
  similar to chips; consider filled or tonal instead.
- **Icon** goes on the leading side, before the label (to the right in right-to-left languages); it communicates the action
  clearly; no icon stacked above the text; no two icons in one button.
- **Elevated sparingly; filled ideally once per page.**
- **Do not underline a text button.** Use hyperlinked body text for links.
- **Text buttons in dialogs** are aligned to the trailing edge (right in left-to-right languages): for example Cancel and
  Subscribe.
- **Icon buttons:** clear, unambiguous icons; default icon buttons use filled icons; only a few at once; for common,
  easily understood actions; same size when equally important; vary size and colour to emphasise the main action
  (starting and stopping a timer); in dense layouts group many in a toolbar or button group; use a container for more
  visual separation; when mixing variants, use colour styles to make the primary action clear.
- **Selection is shown by two properties, not colour alone** (filled icon or heavier weight as well as colour); this
  does not apply to non-toggle buttons.
- **Button groups:** same size and shape within a group (different sizes only for hero moments; avoid mixing sizes;
  a different shape only when selected or to add meaning); use a connected group when the content is related and
  selectable, for single or multi-select with toggle buttons, not when no button can toggle; do not mix colour styles in a
  connected group; avoid standard icon buttons and text buttons in groups (no container); keep the primary action the largest,
  widest or most prominent at all breakpoints; do not stretch icon buttons beyond the wide width; in large windows give a
  connected group a maximum width; buttons outside the group are not affected.
- **Split buttons:** the leading label one or two words with the icon that best matches the action; do not use very long
  labels; do not change the trailing icon; mirror the layout in right-to-left languages; scale up for large windows or
  hero emphasis; can sit beside buttons and groups at other sizes.
- **Density:** do not apply density to icon buttons by default; offer a higher-density option the person chooses, and
  keep its targets at least 48x48 CSS px.
- **Adaptive design:** constrain width in large windows, keep order, keep icon and label grouped.

### Do and don't

- Do use buttons for discrete actions; do not use three buttons in a row at the bottom of a screen.
- Do let width fit the label; do not make it narrower than the label.
- Do keep toggle labels a similar length in both states ("Start" / "Reset", not "Start" / "Reset back to beginning").
- Do use sentence case; do not wrap the label.
- Do place the icon before the label; do not stack icon above text; do not use two icons.
- Do use an outlined button on a gradient; use caution on images.
- Do keep icon and label grouped and centred; do not anchor them to opposite sides of a wide button; do not stretch a
  button into a long flat bar.
- Do use toggle icon buttons for things that can be selected; do not use one for an overflow menu.
- Do keep icon buttons at 3:1 contrast or better; do not use colours below 3:1.
- Do use the same shape for buttons in a group; do not mix colour styles in a connected group.
- Do open a menu from a split button and align it to the trailing button; do not modify the menu unusually; do not use
  very long labels or change the trailing icon.

### Measurements

- Container height: 40 px for every label-button style in the token files (M3 baseline). M2 was 36 dp.
- Label button icon: 18 px in the token files; the Expressive guidance says 20 dp is now the standard size for leading
  and trailing icons. Icon-button icon 24 px; icon-button container (state layer) 40 x 40 px.
- Icon button sizes: 32, 40 (default), 56, 96, 136 dp; target at least 48x48 dp for extra small and small.
- Square-button corners: XS 12, S 12, M 16, L 28, XL 28 dp. Pressed: 8, 8, 12, 16, 16 dp. Round: fully rounded (full).
- Standard button group inner padding: XS 18, S 12, M 8, L 8, XL 8 dp (keeps a 48 dp target). Connected group padding:
  2 dp at every size; inner corner sizes XS 4, S 8, M 8, L 16, XL 20 dp; XS and S connected groups have 48 dp target
  areas and 48 dp minimum width.
- Split button: inner space always 2 dp; inner corner radius XS 4, S 4, M 4, L 8, XL 12 dp; menu icon offset from
  centre when unselected: XS -1, S -1, M -2, L -3, XL -6 dp; menu 4 dp from the split button.
- Contrast: 3:1 between an enabled button and its background (measured on the container for elevated, filled, tonal;
  on the label text for outlined and text); icon 3:1.
- Label: 1 to 3 words; button label at 200% text size within two lines (Android).
- Outline width 1 px. Disabled: container 12%, label and icon 38%, outline 12%.

### Accessibility

- Use cases: use a button to perform an action; navigate to and activate a button. Icon buttons: understand the icon's
  meaning; navigate to and activate; a tooltip where applicable. Groups: reach and use each button; identify which are
  selected. Split: reach each button and any element the trailing button opens; understand the selection state.
- Contrast 3:1 for enabled buttons (above).
- 200% text size (Android): keep labels short enough for two lines; if truncated, offer another way to reach the full
  text in one tap. Phone-only in origin.
- Rapid clicks: modified motion curve (web).
- Keyboard tables: Tab navigates to a button, Space or Enter activates; icon button: Tab focuses a non-disabled icon
  button, Space or Enter activates it; group: Tab navigates between buttons (initial focus on the first button, not
  the container, which is not focusable), arrow keys move inside, Space or Enter activates; split: Tab between the two
  buttons, Space or Enter activates. Initial focus on the leading button, then the trailing (depends on the operating
  system).
- Labels: the accessibility label matches the visible text ("Done", "Send", "Reply") and may add context. Icon buttons:
  the label names the action ("Add to favourites", "Bookmark", "Send message"). The group container needs no label;
  label each button. Split: leading button label same as a button ("Watch later"); the trailing button label says there
  are more options ("More watch options") and shows whether the menu is expanded or collapsed; label the open menu per
  the menu guidance.
- Target sizes: 48x48 dp minimum for icon buttons, buttons of extra small and small size, group buttons, split
  buttons, even when nested; XS and S groups have extra inner padding to reach it; do not reduce it.
- Icon accessibility: selected toggle with no filled icon: semibold, then bold if semibold is not enough, so
  selection uses two properties.
- Tooltip with the accessibility label on hover for web icon buttons.

### Tokens

All values from the M3 `v0_192` token files, light scheme. Colour roles are Material's names; this system maps them in
the For this system table. Typography values come from the `md-sys-typescale` file, which is not among the files read.

Common to all five label-button styles (elevated, filled, tonal, outlined, text):

- container height 40 px; shape `corner-full`; label type `label-large` (font, size, line height, weight and tracking
  from the type scale; tracking is a token, so the style is tracked unless the scale sets 0); icon size 18 px;
  disabled label colour `on-surface` at 38%; disabled icon colour `on-surface` at 38%.
- state-layer opacities come from `md-sys-state`: hover, focus and pressed (the Icon buttons specs state hover 8%, focus
  10%, pressed 10%).

Per style:

| Style | Container | Label and icon (rest, hover, focus, pressed) | State layer colour | Elevation: rest / hover / focus / pressed / disabled | Other |
|---|---|---|---|---|---|
| Elevated | `surface-container-low` | `primary` | `primary` | 1 / 2 / 1 / 1 / 0 | shadow colour `shadow`; disabled container `on-surface` 12% |
| Filled | `primary` | `on-primary` | `on-primary` | 0 / 1 / 0 / 0 / 0 | disabled container `on-surface` 12% |
| Filled tonal | `secondary-container` | `on-secondary-container` | `on-secondary-container` | 0 / 1 / 0 / 0 / 0 | disabled container `on-surface` 12% |
| Outlined | none | `primary` | `primary` | none | outline 1 px `outline`; hover and pressed outline `outline`; focus outline `primary`; disabled outline `on-surface` 12% |
| Text | none | `primary` | `primary` | none | no container, no outline |

Icon buttons (container 40 x 40 px, icon 24 px, shape `corner-full`):

| Style | Default | Toggle unselected | Toggle selected | Other |
|---|---|---|---|---|
| Standard | icon `on-surface-variant` | icon `on-surface-variant` | icon `primary` | state layer 40 x 40, `corner-full`; state layers match the icon colour |
| Filled | container `primary`, icon `on-primary` | container `surface-container-highest`; icon `primary` in the token file (the specs table says `on-surface-variant`) | container `primary`, icon `on-primary` | disabled container `on-surface` 12%, icon 38% |
| Filled tonal | container `secondary-container`, icon `on-secondary-container` | container `surface-container-highest`, icon `on-surface-variant` | container `secondary-container` in the token file (the specs table says `secondary`, icon `on-secondary`) | disabled as filled |
| Outlined | outline 1 px `outline`, icon `on-surface-variant` | same; pressed icon `on-surface` | container `inverse-surface`, icon `inverse-on-surface` | disabled outline and selected container `on-surface` 12%, icon 38%; focus state layer uses the hover opacity |

Colour roles per state for toggle label buttons (Buttons specs): elevated unselected `surface-container-low` with
`primary`; elevated selected `primary` with `on-primary`; filled unselected `surface-container` with
`on-surface-variant`; filled selected `primary` with `on-primary`; tonal unselected `secondary-container` with
`on-secondary-container`; tonal selected `secondary` with `on-secondary`; outlined unselected `outline-variant`
outline with `on-surface-variant`; outlined selected `inverse-surface` with `inverse-on-surface`; text: default only,
`primary`.

Focus indicator: no ring token in these files; focus is a state layer (10%). Elevation values are level numbers from
`md-sys-elevation`, whose dp values are not in these files.

### Do, don't and caution in full

Every Do, Don't and Caution caption on the tabs this note reads in full, word for word.

#### buttons/guidelines (https://m3.material.io/components/buttons/guidelines)

- Do: Use buttons for discrete actions
- Don't: Don’t clutter your UI with too many buttons. Consider presenting low-priority actions in overflow menus or as icon buttons.
- Do: A button container’s width is dynamically set to fit its label text
- Do: Button container width can be responsive, which allows it to stretch horizontally
- Don't: A button container’s width shouldn’t be narrower than its label text
- Do: When using toggleable buttons, keep the label character count a similar length for both states
- Don't: The label length shouldn’t change dramatically to be longer or shorter
- Do: Use sentence case for button label text, capitalizing the first word and proper nouns
- Don't: Don’t wrap text. For maximum legibility, label text should remain on a single line.
- Caution: The outlined button style is very similar to chips. Consider using a filled or tonal button instead.
- Do: A button’s width dynamically adjusts to the label text
- Don't: Avoid setting a fixed width smaller than the label text
- Do: Place the icon to the left of the label in buttons with text in left-to-right languages
- Do: Place the icon to the right of the label in buttons with text in right-to-left languages
- Do: Use icons that clearly communicate their meaning
- Don't: Don’t vertically align an icon and text in the center of a button
- Don't: Don’t use two icons in the same button
- Caution: Higher elevation increases the emphasis of a button
- Do: Outlined buttons can be used on backgrounds with a color gradient
- Do: Keep the icon and label text grouped and centered
- Don't: Don't ungroup the icon and label text or let them anchor to opposite sides of the button
- Don't: Don’t allow the button to stretch in a way that creates long, flat buttons with very little content inside

#### buttons/accessibility (https://m3.material.io/components/buttons/accessibility)

- Caution: Avoid excessive text wrapping or truncation by choosing concise strings

#### icon-buttons/guidelines (https://m3.material.io/components/icon-buttons/guidelines)

- Do: Use icons with a background to make them easy to see on any surface
- Do: When mixing button variants, use color styles to make the primary action clear
- Do: Use toggle icon buttons when the icon can be selected
- Don't: Don’t use toggle icon buttons for actions that don’t have a selected state, such as an icon button for an overflow menu

#### icon-buttons/accessibility (https://m3.material.io/components/icon-buttons/accessibility)

- Do: Icon buttons should have a 3:1 contrast ratio with the surface or background
- Don't: Avoid using colors with contrast below 3:1

#### button-groups/guidelines (https://m3.material.io/components/button-groups/guidelines)

- Do: Use the same shapes for buttons in a group, but change other properties like width and color
- Caution: Reserve shape differences in button groups for key interactions
- Don't: Don’t mix color styles in connected button groups

#### split-button/guidelines (https://m3.material.io/components/split-button/guidelines)

- Do: Open a menu from a split button
- Don't: Avoid modifying the menu in unusual ways
- Don't: Avoid using very long labels or changing the trailing icon

## Where they agree

- One prominent action: Apple "one or two prominent buttons per view", Material "filled, ideally one action on a page".
- Emphasis comes from style and colour, not from size alone, among peers; same-size buttons form a set (Apple); Material
  says buttons of similar importance should be the same size, and uses size only to lift a main action in a group.
- A button's label is a short verb phrase that says what happens; icons must be familiar.
- Icon-only buttons get a hover tooltip that describes the action (macOS and web).
- Every button has a press, hover and disabled response; people must be able to tell what is a button.
- Colour must not be the only signal (Apple Color; Material selected toggle needs a second property).
- Buttons in a dialog are text-weight actions placed in a consistent corner; a destructive action is clearly marked.
- Limit the number of buttons; do not use a button where something else fits better.
- Keyboard: Tab to reach, Space or Enter to activate (Material states it; Apple adds Return for the primary button).

## Where they differ

- Label case: Apple title-style capitalisation ("Add to Cart"); Material sentence case, and no all caps. The system
  follows sentence case (the writing rule, and Dawid's no tracked all-caps rule).
- Shape: Material's default is the fully rounded pill, with a square option; Apple macOS push buttons use a small
  corner radius; visionOS and watchOS prefer capsules and circles. The system uses cut corners at top left and bottom
  right only, no pills, no circular help button.
- Size: Apple macOS 28 pt default control, 20 pt minimum, advice of 44 pt hit region; Material 40 dp buttons with 48 dp
  targets; the system has heights of 28, 32 and 40 px and a minimum target of 28 px. The system keeps its own values.
- Prominent count: Apple one or two; Material ideally one. The system: one per area.
- Destructive action: Apple keeps the primary role off it and uses red text for it; Material gives no destructive
  style and filled buttons for important final actions. The system keeps a red filled danger button (page today), but
  must keep primary and Return on the safe choice.
- Variant count and names: Apple has roles (normal, primary, cancel, destructive) over a few styles; Material has five
  colour styles and an elevated shadow. The system has four variants and no elevated one.
- Text button: Material states it has a container only on hover and is never underlined; Apple has no text-only style in
  these pages (borderless colour use is cautioned in Color). The system's quiet button matches Material's text style.
- Shape morph on press and select (Material Expressive): Apple has none. The system keeps shapes still.
- Menu and split buttons: Material's split button rotates a chevron-like icon; Apple's pop-up and pull-down buttons are
  separate pages. The system must not use a chevron for expand and collapse.
- Loading: Apple (iOS) shows an activity indicator with an optional new label; Material buttons give no loading
  state in these pages. The system has its own bar.
- Help button: Apple only. It is a macOS standard; Material has none.
- Disabled: neither source says a disabled button should be avoided; the system's own rule (keep it enabled when you can)
  stays.
- Toolbars: Apple keeps square, help and image buttons out of the window frame and says to use toolbar items; Material
  puts icon buttons in app bars and toolbars. The system uses quiet icon buttons in toolbars as the toolbar items.

## Pages read

Apple (JSON converted to Markdown; all read in full):

- Buttons: https://developer.apple.com/design/human-interface-guidelines/buttons (read in full)
- Offering help: https://developer.apple.com/design/human-interface-guidelines/offering-help (read in full; tooltip, tips and button passages used)
- Also searched for the Accessibility and Color pages' passages on control size, contrast and colour alone; those pages are noted in full by another seat.

Material tabs (via r.jina.ai; all read in full):

- All buttons: overview, guidelines, specs, accessibility. The pages loaded but the converter returned no body text
  (title, one-line subtitle and, for specs, one image); nothing to record beyond the subtitle.
- Buttons: overview, specs, guidelines, accessibility (specs size and token tables are drawn by script; values taken from the token files).
- Icon buttons: overview, specs, guidelines, accessibility.
- Button groups: overview, specs, guidelines, accessibility (the guidelines file ends at "Selected buttons should
  change shape"; the page's last lines may be cut).
- Split button: overview, specs, guidelines, accessibility.

Material token files (read in full): `elevated-button.scss`, `filled-button.scss`, `filled-tonal-button.scss`,
`outlined-button.scss`, `text-button.scss`, `icon-button.scss`, `filled-icon-button.scss`,
`filled-tonal-icon-button.scss`, `outlined-icon-button.scss`. Not available: the `md-sys-state`, `md-sys-typescale`,
`md-sys-elevation` files, so the exact state-layer opacities for label buttons, the label font size and weight, and the
elevation dp values are not given; the opacities quoted are from the Icon buttons specs text.

The system today: `page("button", ...)` in `design/guide/pages_components.py` (from line 6) and the `c-btn` rules in
`design/guide/tokens-components.css`.

Not stated by either source: macOS button order in a dialog (Apple's page gives only the help button's place, opposite
the dismissal buttons); the Escape key for Cancel (taken from the brief).

## For this system

| ID | Practice | Verdict | How, or why left | Source | Guide page |
|---|---|---|---|---|---|
| button-01 | A button starts one instant action on the current page; going to another page is a link | adopt | Usage section already says it; keep the link cross-reference | Apple buttons (intro); Material buttons/guidelines#Usage | button |
| button-02 | A button has a style, a content (icon, label or both) and a role; each variant on the page states all three | adapt | Variants section names role beside each variant: primary, normal (secondary), cancel (quiet), destructive (danger) | Apple buttons#Role | button |
| button-03 | Give every button a press state; none may look dead when clicked | adopt | `:active` and `.is-pressed` exist for each variant; state row keeps Pressed | Apple buttons#Best practices | interaction |
| button-04 | Mark the most likely action in a view with the prominent style (primary, accent fill) | adopt | Primary variant | Apple buttons#Style; Material buttons/guidelines#Filled style | button |
| button-05 | One primary button per area (form, dialog, page header, panel); never more than two prominent buttons in a view | adapt | Apple allows one or two per view; the system sets one per area, which is stricter | Apple buttons#Style; Material buttons/guidelines#Filled style | button |
| button-06 | Show preference by style, not size: buttons side by side in one row share one height | adopt | Specs: one height per row; the large size is for a lone main action, not for ranking neighbours | Apple buttons#Style | button |
| button-07 | Do not set a button label in a colour close to the surface behind it; on coloured or image content use the monochrome (text) colour | adopt | Secondary and quiet labels use `--text`; primary text is `--on-accent` on the accent fill | Apple buttons#Style | button |
| button-08 | A button says what it does through a label, an icon or both; the purpose must be clear without the surrounding text | adopt | Anatomy lists icon and label | Apple buttons#Content | button |
| button-09 | Use a familiar icon for a familiar action (plus for add, close for dismiss, more for overflow, help for help) | adopt | Icon-only buttons only for well-known icons: close, more, filter, help | Apple buttons#Content; Material icon-buttons/overview | icons |
| button-10 | Use a text label when a short label is clearer than an icon; a few words, starting with a verb | adopt | Practices row "Name the action with a verb and its object" | Apple buttons#Content | button |
| button-11 | Write labels in sentence case, never in capitals | adapt | Apple's title-style capitalisation ("Add to Cart") is replaced by sentence case ("Add to cart"); Material agrees with sentence case | Apple buttons#Content; Material buttons/guidelines#Label text | writing |
| button-12 | Keep a label to one to three words and on one line; never wrap or truncate it | adopt | `white-space: nowrap` already set; add the one-to-three-word limit to the label rule | Material buttons/guidelines#Label text | button |
| button-13 | A button's width fits its label; never narrower than the label; in wide windows constrain the width instead of stretching it into a long flat bar | adopt | Buttons hug the label; a full-width button is allowed only in a narrow column such as a popover | Material buttons/guidelines#Usage and #Adaptive design | button |
| button-14 | Keep icon and label grouped and centred in the button, with the icon before the label | adopt | Anatomy: icon then label; 8 px between them | Material buttons/guidelines#Icon | button |
| button-15 | At most one icon per button; never stack an icon above the label | adopt | Add as a Don't pair | Material buttons/guidelines#Icon | button |
| button-16 | Use four roles: normal, primary, cancel, destructive; primary uses the accent, destructive uses the danger colour | adapt | Role table on the page: normal is secondary, cancel is quiet, primary is accent fill, destructive is the danger fill | Apple buttons#Role | button |
| button-17 | Give the primary role to the button people are most likely to choose; it is the default button and answers Return | adopt | State on the page that Return presses the primary button of a dialog or form | Apple buttons#Role | button |
| button-18 | Never give the primary role, or the default (Return) action, to a destructive button, even if it is the most likely choice | adapt | The page says "Danger replaces the primary button"; change it: a danger button is shown beside a safe default (secondary or primary on "Keep session") so Return never deletes | Apple buttons#Role | button |
| button-19 | In a dialog, sheet or alert the primary button closes the view when Return is pressed | adopt | Link to the popover-dialog page for the dialog behaviour | Apple buttons#Role | popover-dialog |
| button-20 | The cancel button answers Escape and closes without acting | adopt | Not on the Apple Buttons page (it states only that the cancel role cancels the current action); taken from the brief and the popover-dialog rule that Escape closes and focus returns | Apple buttons#Role; task brief | popover-dialog |
| button-21 | Space (and Enter) press a focused button; Tab reaches it | adopt | Accessibility rows already say Enter and Space; add Tab | Material buttons/accessibility#Keyboard | accessibility |
| button-22 | A button is a `button` element, never a styled link or div | adopt | Accessibility row exists | Material buttons/accessibility | button |
| button-23 | Order buttons in a row with the primary last (rightmost); in a dialog the buttons are trailing-aligned with Cancel before the primary | adapt | Neither source states a macOS button order; Material aligns dialog buttons to the trailing edge; the page's rule "primary last" stays | Material buttons/guidelines#Text style; current page | button |
| button-24 | Keep items in the same order at every window size so keyboard and screen-reader order matches the layout | adopt | Add under Practices; position may change, order may not | Material buttons/guidelines#Adaptive design | accessibility |
| button-25 | Put a trailing ellipsis in the label of a button that opens another window, view or dialog to collect more input ("Rename project...") | adopt | Add to label rules | Apple buttons#macOS, push buttons | writing |
| button-26 | Keep the ellipsis for "more input needed" only; a loading label does not end in one | adapt | Apple's loading example "Checking out..." and its ellipsis rule for buttons that open more input use the same mark; the system keeps the ellipsis for the second meaning and writes a loading label without it ("Starting session") | Apple buttons#macOS, push buttons; iOS, iPadOS | writing |
| button-27 | Do not make two-line buttons; one line of label, fixed height | adapt | Apple's flexible-height push button for tall content is not adopted; use a card or row for tall content. Material also says never wrap | Apple buttons#macOS, push buttons; Material buttons/guidelines#Label text | button |
| button-28 | Spring loading (drop items on a button with a force click) | leave | outside the desktop-only scope: depends on a Magic Trackpad force click a web page cannot read | Apple buttons#macOS, push buttons | button |
| button-29 | No elevated button style: buttons stay flat | adapt | Material elevated is a tonal button with a shadow, for separation from a prominent background; the system covers that need with the bordered secondary variant (elevation page owns shadows) | Material buttons/guidelines#Elevated style | button |
| button-30 | Map Material styles to the system: filled is primary, outlined is secondary, text is quiet, tonal is secondary (no separate tonal) | adapt | One secondary variant covers outlined and tonal; no sixth style | Material buttons/guidelines#Color styles | button |
| button-31 | Use outlined (secondary) and quiet buttons on plain surfaces; on an image or other busy background give them a contrasting fill or use primary | adopt | Add a Don't: quiet button on a photo | Material buttons/guidelines#Outlined style and #Text style | button |
| button-32 | Be careful with a secondary button next to chips, tags or large text, which it resembles; if they sit together, use a different variant | adopt | Add a Don't pair | Material buttons/guidelines#Label text | button |
| button-33 | A quiet (text) button has no visible container at rest; the container shows on hover, focus and press; its label colour must differ from plain text | adapt | `.c-btn.quiet` has no fill and `--sunken` on hover; quiet labels use `--text`, so they match body text: note that a quiet button is told from text by its height, padding and hover, and use it only among other buttons | Material buttons/guidelines#Container and #Text style | button |
| button-34 | Never underline a quiet button; use a link for navigation | adopt | Link note covers links; button page keeps the link cross-reference | Material buttons/guidelines#Text style | link |
| button-35 | Do not rely on colour alone to say a button is a button or what state it is in | adopt | Hover and pressed differ in fill, not only in hue; focus adds an outline; a toggle's selected state adds an icon change | Apple color#Best practices; Material icon-buttons/guidelines#Icon accessibility | colour |
| button-36 | Show the loading state with an indicator on the button, and say why there is a delay; the label may change to describe the wait | adapt | Keep the 2 px bar along the bottom edge (loading state). Apple shows a spinner on the leading side and hides the icon; the system keeps the bar and hides the icon while loading | Apple buttons#iOS, iPadOS | button |
| button-37 | A loading button announces itself and cannot be pressed twice | adopt | `aria-busy="true"` already on the page; add that the button ignores presses while busy (Apple says the indicator appears after the click) | Apple buttons#iOS, iPadOS | button |
| button-38 | Give disabled buttons the disabled look: label and icon at reduced strength, container fill reduced, no shadow, no hover | adapt | Material uses 38% for label and icon and 12% for the container; the system uses `--sunken` fill with `--text-faint`; keep that and add that a disabled button shows no hover or focus change | Material buttons tokens (disabled-*) | interaction |
| button-39 | Hover, focus and pressed change the fill or label by a state layer of about 8% (hover) and 10% (focus, pressed) | adapt | The system uses solid state colours (`--sunken`, `--fill-pressed`, `--accent-strong`); each state is one step darker; opacities stay as a reference for contrast checks | Material icon-buttons/specs#States | interaction |
| button-40 | Show a visible focus ring on every button | adopt | `:focus-visible` outline 2 px `--accent`, offset 2 px | Apple color#Best practices (macOS keyboard focus indicator); Material buttons/specs#States | accessibility |
| button-41 | Buttons do not move or resize when a state changes; only colour, border and outline change | adapt | Material morphs round to square on press and select, and moves neighbours in a standard group; none of that is adopted; state change takes 100 ms | Material buttons/specs#Shape morph; button-groups/guidelines#Behavior | motion |
| button-42 | Do not overlap animations on rapid clicks; a second click during a state change just restarts the transition | adopt | One 100 ms colour transition; no queued animations | Material buttons/accessibility#Rapid clicks | motion |
| button-43 | Give the button container a 3:1 contrast against its background (for a bordered or filled button), or 3:1 on the label for text-only styles | adapt | Primary and danger fills pass; the secondary border `#A6A6A6` on white is about 2.4:1, so the label (`--text`) carries the contrast; check any new button style | Material buttons/accessibility#Color contrast | colour |
| button-44 | Label text keeps at least 4.5:1 contrast (up to 17 pt) or 3:1 (18 pt, or bold) | adopt | Accent on white is 6.76:1; `--on-accent` on accent passes | Apple accessibility#Vision | colour |
| button-45 | The minimum target of a button is 28 px; a small icon-only button keeps the 28 px square | adapt | Material asks for 48 dp, Apple 44 pt (macOS control 28 pt default, 20 pt minimum); system minimum is 28 px (`--size-control-sm`) | Apple buttons#Best practices; Material buttons/specs#Target areas | interaction |
| button-46 | Leave clear space round a button: about 12 px round bordered buttons, about 24 px round unbordered (quiet) ones | adapt | Apple gives 12 pt and 24 pt for elements with and without a bezel; the system uses 8 px between neighbouring buttons in a row (`--s2`) and 12 and 24 px to other content | Apple accessibility#Motor | spacing |
| button-47 | The whole button shape is clickable, including its padding | adopt | Container is the click target | Apple buttons#Image buttons; Material icon-buttons/specs#Target sizes | interaction |
| button-48 | Use three heights: small 28 px, default 32 px, large 40 px; keep one height per row | adapt | Material has five sizes (XS to XL, 40 dp default); the system keeps three, from `--size-control` tokens | Material buttons/overview; buttons/specs#Measurements | button |
| button-49 | Side padding 12, 16, 24 px; icon 16 px; icon to label 8 px | adapt | Material small padding is 16 dp (24 dp not recommended) and icon 18 px in the token files; the system keeps its scale (`--s3`, `--s4`, `--s5`; icon 16 px) | Material buttons/specs#Configurations; buttons tokens | button |
| button-50 | Label type: body size, weight 500, no tracking | adapt | Material `label-large` has a tracking token; the system sets no tracking and no all caps | Material buttons tokens (label-text-*) | typography |
| button-51 | Corners: cut at top left and bottom right (`--cut-s`, 5 px); no round or pill buttons | adapt | Replaces Material's `corner-full` and its square radii (12, 12, 16, 28, 28 dp) and pressed radii | Material buttons/specs#Corner sizes | shape |
| button-52 | Do not use fully rounded (pill) buttons | leave | Dawid's rule: no pills or fully rounded shapes | Material buttons/guidelines#Container | shape |
| button-53 | Prefer circular or capsule buttons (visionOS), capsule inline buttons (watchOS) | leave | Dawid's rule: no pills or fully rounded shapes | Apple buttons#visionOS, #watchOS | shape |
| button-54 | visionOS and watchOS button rules (sizes, 60 pt spacing, glass material, toolbar corners, full-width buttons) | leave | outside the desktop-only scope: visionOS and watchOS | Apple buttons#visionOS, #watchOS | button |
| button-55 | Outline of a bordered button is 1 px | adopt | Secondary variant `1px solid var(--rule-strong)` | Material outlined-button tokens (outline-width 1px) | shape |
| button-56 | Hold elevation off buttons: no shadow at rest or on hover | adapt | Material gives elevated buttons level 1 and raises filled and tonal to level 1 on hover; the system uses fill change only | Material elevated, filled, tonal button tokens | elevation |
| button-57 | Dark colour schemes for buttons | leave | dark theme only: Material's dark scheme diagrams and inverse-surface roles for a dark scheme | Material buttons/specs#Color | colour |
| button-58 | Android text size 200%: labels must fit two lines | leave | outside the desktop-only scope: an Android system text-size setting | Material buttons/accessibility#200% text size | button |
| button-59 | Accessible name equals the visible label; extra context may follow | adopt | Accessibility row for labels | Material buttons/accessibility#Labeling elements | accessibility |
| button-60 | An icon-only button has an accessible name that says the action and its object ("More actions for temet-work") | adopt | Accessibility row exists | Material icon-buttons/accessibility#Labeling elements | accessibility |
| button-61 | Icon-only buttons show a tooltip on hover with the action, not the icon's name | adopt | Practices row on icon-only buttons; tooltip text is owned by the tooltip page | Apple buttons#Content; Material icon-buttons/guidelines#Hover | tooltip |
| button-62 | Tooltip text: describe only that control, start with a verb, do not repeat the control name, at most 60 to 75 characters, sentence case, no full stop on a full sentence | adopt | Tooltip page; button page links to it | Apple offering-help#macOS, visionOS | tooltip |
| button-63 | A control may show different tooltip text for different states (play / pause) | adopt | Tooltip page | Apple offering-help#macOS, visionOS | tooltip |
| button-64 | Icon buttons come in four styles by emphasis: filled, tonal, outlined, standard; the system has quiet (standard), secondary (outlined), primary (filled) | adapt | Icon variants reuse `.c-btn.icon` with primary, secondary and quiet; no tonal | Material icon-buttons/guidelines#Color | button |
| button-65 | Icon buttons are 32 px square (28 px small), icon 16 px | adapt | Material 40 dp with a 24 px icon (XS 32, M 56, L 96, XL 136 dp); the system uses `--size-control(-sm)` and the 16 px icon size | Material icon-buttons/guidelines#Size & width; icon-button tokens | button |
| button-66 | Do not make icon buttons narrow or wide variants | leave | outside the desktop-only scope: Material's narrow and wide widths are for touch targets on phones | Material icon-buttons/specs#Configurations | button |
| button-67 | Use only a few icon buttons together; group many in a toolbar or button group | adopt | Practices row | Material icon-buttons/guidelines#Placement | button |
| button-68 | Icon buttons of equal importance share one size; size and colour lift the main one | adopt | Same height rule as button-06 | Material icon-buttons/guidelines#Size & width | button |
| button-69 | Default icon buttons use filled icons | adapt | The icon set is one angular set with no filled variants; icons stay as drawn | Material icon-buttons/guidelines#Icon | icons |
| button-70 | A toggle button is for a binary selection; use it for favourite, bookmark, pin; never for an action with no selected state (such as an overflow menu) | adopt | Add a Toggle variant to the page | Material buttons/guidelines#Toggle buttons; icon-buttons/guidelines#Selection | button |
| button-71 | A toggle shows selection with two properties: fill and an icon change (or heavier weight), not colour alone; set `aria-pressed` | adapt | Material changes outlined to filled icon, or semibold, then bold; the system's icon set has no filled forms, so use the filled button container plus a check or heavier stroke; no shape change | Material icon-buttons/guidelines#Icon accessibility; buttons/guidelines#Toggle buttons | button |
| button-72 | Toggle buttons do not use the quiet (text) style | adopt | Toggle uses secondary (unselected) and primary or inverted (selected) | Material buttons/specs#Color | button |
| button-73 | Keep a toggle's label about the same length in both states | adopt | Add a Do and Don't pair ("Start" / "Reset") | Material buttons/guidelines#Toggle buttons | writing |
| button-74 | Selected toggle colour: primary container with `--on-accent`; unselected: surface with a border | adapt | Maps Material filled toggle roles to the system's accent and surface | Material buttons/specs#Color | colour |
| button-75 | Button group: a row of related buttons of one size and one shape, 8 px apart, on one line that never wraps | adapt | Material standard group padding is 18, 12, 8, 8, 8 dp by size; the system uses `--s2` 8 px; stack several groups rather than wrap | Material button-groups/guidelines#Resizing; button-groups/specs#Measurements | button |
| button-76 | Mix sizes within a group only for a hero moment; keep the primary action the most prominent at every width | adopt | Group example uses one height | Material button-groups/guidelines#Usage and #Resizing | button |
| button-77 | A group of toggle buttons for single or multi-select is a connected group; use it only when buttons can be selected; all buttons share one colour style | adapt | A connected group has no gap, buttons share borders (1 px), only the outer corners are cut; it replaces a segmented control for this | Material button-groups/guidelines#Usage and #Color; specs#Measurements | button |
| button-78 | Connected group inner padding is 2 px | adapt | Material gives 2 dp at every size; the system uses a shared 1 px border, so there is no gap | Material button-groups/specs#Measurements | button |
| button-79 | Do not put text buttons or standard icon buttons in a group: they have no container | adopt | Add to the group guidance | Material button-groups/specs#Color | button |
| button-80 | A group container is not focusable and has no label; Tab lands on the first button, arrow keys move between buttons, Space or Enter selects | adopt | Keyboard row on the page | Material button-groups/accessibility | accessibility |
| button-81 | A group at the trailing end may collapse extra buttons into an overflow menu when space runs out | adapt | At 1440 px this is rare; keep the rule for narrow panels | Material button-groups/guidelines#Presentation | button |
| button-82 | A group's buttons do not change width or shape when pressed, and neighbours do not shift | adapt | Material's standard group animates neighbours; the system does not (see button-41) | Material button-groups/guidelines#Behavior | motion |
| button-83 | A split button is a main action plus a menu button; use it when related actions can hide behind the main one | adopt | Add a Split button variant | Material split-button/overview; guidelines#Usage | button |
| button-84 | Split button leading label is one or two words with a matching icon; long labels are not allowed | adopt | Same label rule | Material split-button/guidelines#Anatomy | button |
| button-85 | The trailing button uses a menu icon that does not rotate or act as a chevron | adapt | Material's trailing button always shows the expand and collapse icon and rotates it 180 degrees; the system draws the menu mark without a chevron and without rotation, and shows the open state with fill and `aria-expanded` | Material split-button/guidelines#Anatomy and #Behavior | button |
| button-86 | Do not use a chevron to show expand and collapse on a menu or split button | leave | Dawid's rule: no chevrons for expand and collapse | Material split-button/guidelines#Anatomy | button |
| button-87 | The two parts of a split button are one height with a 2 px seam between them; only the outer corners are cut | adapt | Material uses 2 dp between parts and inner corners of 4, 4, 4, 8, 12 dp by size; the system keeps the 2 px gap and leaves the inner corners square | Material split-button/specs#Measurements | button |
| button-88 | The trailing button's accessible name says there are more options ("More watch options") and its state is expanded or collapsed | adopt | `aria-label` and `aria-expanded` on the trailing part | Material split-button/accessibility#Labeling elements | accessibility |
| button-89 | Focus goes to the leading button first, then the trailing; Tab moves between them; Space or Enter activates | adopt | Keyboard row | Material split-button/accessibility | accessibility |
| button-90 | The menu opens 4 px from the split button, aligned to the trailing button, or to a side of the button when there is no room | adapt | Material gives 4 dp (`--s1` = 4 px); the menu itself follows the menu note | Material split-button/guidelines#Behavior | menu |
| button-91 | A menu button (a button that opens a menu) shows `aria-haspopup` and `aria-expanded`, and leads to the menu page | adopt | Link to `menu`; Apple's pop-up and pull-down buttons are covered by other notes | Material icon-buttons/guidelines#Usage; Apple buttons (intro) | menu |
| button-92 | A square button (icon only, tied to a view) sits next to the view it changes, such as add and remove rows under a table | adapt | Maps to a quiet icon button in a table footer or list header; no label beside it | Apple buttons#macOS, square buttons | button |
| button-93 | Square, help and image buttons go in a view, never in the window frame; in a toolbar use the toolbar's own item | adapt | Toolbar items are small quiet icon buttons of the toolbar; do not add stand-alone help or image buttons to the title bar or status bar | Apple buttons#macOS | app-shell |
| button-94 | Help button: use the standard one (a question-mark icon button), at most one per window | adopt | Use the `help` icon in a quiet icon button; the circular outline is replaced by the system corner | Apple buttons#macOS, help buttons | button |
| button-95 | A help button's outline is not a circle | leave | Dawid's rule: no pills or fully rounded shapes | Apple buttons#macOS, help buttons | shape |
| button-96 | A help button opens the help topic for the current context, else the top of the help | adopt | Add to the help button text | Apple buttons#macOS, help buttons | button |
| button-97 | Place a help button in the lower corner opposite the dismissal buttons and aligned with them; in a dialog without dismissal buttons, or a settings pane, lower left or lower right | adopt | Placement table on the page | Apple buttons#macOS, help buttons | button |
| button-98 | No text introduces a help button or a square button | adopt | Add a Don't | Apple buttons#macOS | button |
| button-99 | An image button has padding between the image and its edge so that a click near the image registers (Apple: about 10 px) | adapt | 12 px (`--s3`), the nearest step above 10 on the 4 px scale | Apple buttons#macOS, image buttons | button |
| button-100 | An image button has no system-drawn border; if it needs a label, the label sits below it | adopt | Image buttons show no border at rest | Apple buttons#macOS, image buttons | button |
| button-101 | A button inside a tip or help text can lead to a setting or more information | adopt | Use a secondary or quiet button; leads to a link for a page | Apple offering-help#Creating tips | button |
| button-102 | In a tip or inline help, a button may lead to the setting or the setup flow it talks about | adopt | Same as button-101; kept as one row to cite | Apple offering-help#Creating tips | button |
| button-103 | In a dialog or toolbar, show which button is preferred by its variant (primary against secondary), never by making it larger | adopt | Do and Don't pair | Apple buttons#Style | button |
| button-104 | Do not apply density to icon buttons by default; a denser layout is the user's choice | adapt | The system has two densities, 40 and 32 px rows; icon buttons stay 28 px minimum in both | Material icon-buttons/accessibility#Layout & density | layout |
| button-105 | Group icon buttons for dense toolbars, in a connected or standard group, using one colour style | adopt | Toolbar row | Material icon-buttons/guidelines#Placement | button |
