---
session_id:
  - 702eec7a-648c-49b5-bac2-3e5dde9cdd4a
component: tooltip
title: Tooltip
sources:
  apple:
    - title: Offering help (macOS, visionOS: tooltips; creating tips)
      url: https://developer.apple.com/design/human-interface-guidelines/offering-help
    - title: Buttons (the tooltip note)
      url: https://developer.apple.com/design/human-interface-guidelines/buttons
  material:
    - title: Tooltips – overview
      url: https://m3.material.io/components/tooltips/overview
    - title: Tooltips – specs
      url: https://m3.material.io/components/tooltips/specs
    - title: Tooltips – guidelines
      url: https://m3.material.io/components/tooltips/guidelines
    - title: Tooltips – accessibility
      url: https://m3.material.io/components/tooltips/accessibility
    - title: Plain tooltip tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-plain-tooltip.scss
    - title: Rich tooltip tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-rich-tooltip.scss
---

# Tooltip: reference notes

A tooltip is a small transient label next to a control: it names an icon-only button, describes what a control does,
or shows a clipped value in full. In the system it is `.c-tip` (an inverse surface, cut corner, raised level) on the
`tooltip` page. Apple's tooltip (help tag) guidance is in the macOS and visionOS part of Offering help, with a note on
Buttons; Material's Tooltips has two variants, plain and rich. Apple's "tips" (TipKit popovers and inline views) are
in the same page and relate to Material's persistent rich tooltip; they are kept here in short form.

## Apple

### Usage

- A tooltip (called a help tag in user documentation) displays a small, transient view that briefly describes how to use
  a component in the interface. In apps running on a Mac (including iPhone and iPad apps) tooltips can appear when a
  person holds the pointer over an element; in visionOS a tooltip can appear when a person looks at an element or holds
  the pointer over it.
- In macOS and visionOS the system displays a tooltip after people hover over a button for a moment. It displays a brief
  phrase that explains what the button does.
- Buttons that contain text generally do not need a tooltip because the label says what the button does.
- A tooltip is also the expansion tooltip: it shows the full text of a clipped or truncated value in a field (Text fields
  and Entering data).
- Offering help generally: let the app's tasks inform the type of help; help for a simple one or two step task can be
  an inline view; complex tasks might need a tutorial. Relate help to the action people are doing now and make it easy
  to dismiss or avoid.
- A tip is a small transient view that briefly describes how to use a feature; it teaches about new or less obvious
  features or faster ways to do a task. Tips are popover tips (preserve content flow) or inline tips (keep surrounding
  information visible); an inline tip is annotation style (points at a UI element) or hint style (not tied to one
  element).

### Anatomy

- Tooltip: a short text view next to the control, which appears beneath the pointer in Apple's example (Finder's Back
  button shows "See folders you viewed previously").
- Tip: text, optionally a symbol or image on the leading side, optionally a button.

### Variants and styles

- Tooltip (help tag): one variant on macOS and visionOS.
- Tip types: popover tip; inline tip as annotation style or hint style.
- Context-sensitive tooltips: different text for a control's different states.

### States

- A tooltip is shown or hidden. Apple gives it no other state.
- visionOS buttons can reveal a tooltip when people look at them for a brief time.

### Behaviour

- Pointer: a tooltip can appear when the pointer is held over an element, after hovering for a moment.
- It is transient: it describes briefly and goes away. The page gives no delay times.
- Context-sensitive text per state is allowed.
- Tips: use eligibility rules (parameter-based or event-based) so a tip shows only to people who might benefit; set the
  display frequency so tips show at a reasonable cadence (for example once every 24 hours).
- A tip can include a button that leads to settings or more information (such as a setup flow).

### Best practices

Tooltips (macOS, visionOS):

- **Describe only the control that people indicate interest in.** People who want to know about one control do not want
  to learn about nearby controls or a larger task.
- **Explain the action or task the control initiates.** It often works to begin with a verb: "Restore default settings",
  "Add or remove a language from the list".
- **In general, avoid repeating a control's name in its tooltip.** Repeating the name takes space and rarely adds value.
- **Be brief.** As much as possible, limit tooltip content to a maximum of 60 to 75 characters (localisation often
  changes text length). To make a description brief and direct consider a sentence fragment and omit articles. If you
  need a lot of text to describe a control, consider simplifying the interface design.
- **Use sentence case.** It appears more casual and approachable. If you write complete sentences, omit ending
  punctuation unless it is required to be consistent with your app's style.
- **Consider offering context-sensitive tooltips.** For example different text for a control's different states.

Buttons:

- Text buttons do not usually need a tooltip. Icon-only buttons get one (the system shows it after a brief hover).

General help:

- **Let your app's tasks inform the types of help people might need.** Simple one- or two-step tasks: an inline view;
  complex or multistep tasks: a tutorial. Relate help to the precise action or task people are doing now and make it
  easy to dismiss or avoid.
- **Use relevant and consistent language and images in help content.** Right for the current context; consistent with the
  platform (do not tell people to click on an iPhone or tap a menu item on a Mac).
- **Make sure all help content is inclusive.**
- **Avoid bloating help content by explaining how standard components or patterns work.** Describe the specific action or
  task an element performs in your app; for unique controls prefer animation or graphics to a lengthy description.

Tips:

- **Use the most appropriate tip type for your app's user interface.** Popover tip to preserve content flow; inline tip
  to keep surrounding information visible; annotation style when pointing to a specific element, hint style when not.
- **Use tips for simple features.** A feature that needs more than three actions is probably too complicated for a tip.
- **Make tips short, actionable and engaging.** Direct, action-oriented language that says what the feature does and how
  to use it; one or two sentences; no promotional content (anything that advertises, sells or does not fit what the
  person is doing now).
- **Define rules so tips reach the intended audience.** Not everyone benefits from every tip (people who already used the
  feature do not want one). Parameter-based or event-based eligibility; display frequency, for example once every 24
  hours.
- **If an image or symbol is associated with the feature, consider including it, and prefer the filled variant.** For
  example a star for favourites. If the tip connects to an image in the UI, do not repeat the same image in both the tip
  and the UI.
- **Use buttons to direct people to information or options.** Settings, or more information such as a setup flow.

### Do and don't

- Do: begin with a verb and describe the action ("Restore default settings"). Don't: repeat the control's name.
- Do: keep tooltip text to 60 to 75 characters, a fragment without articles, sentence case. Don't: write long
  explanations; simplify the interface instead.
- Do: describe only the control the pointer is on. Don't: describe nearby controls or a larger task.
- Do (tips): a filled symbol people associate with the feature. Don't: repeat the UI's image inside an annotation tip.
- Don't: explain how standard components work. Don't: put promotional content in a tip.

### Measurements

- Tooltip text: 60 to 75 characters at most.
- Tips: one or two sentences; a feature needing more than three actions is too complex for a tip; display frequency,
  for example once every 24 hours.
- Apple gives no delay, offset, width or size for a macOS tooltip.

### Accessibility

- Apple's help pages give no screen-reader text. Points that bear on access: help should be inclusive; tooltip text is
  brief and describes the control; visionOS shows it on gaze as well as pointer hold.

### macOS

- The whole tooltip guidance above is the macOS and visionOS section: pointer hold shows a tooltip; the six rules
  (describe only the control; explain the action; avoid repeating the name; be brief at 60 to 75 characters; sentence
  case; consider context-sensitive text).
- The expansion tooltip (Text fields, Entering data): a regular tooltip showing the full text of clipped or truncated
  text when the pointer rests on a field; applies to iOS and iPadOS apps running on a Mac too.
- The Help menu is the place for app help documentation (listed as Related).

### Other platforms

- visionOS: tooltips appear on look (after a brief time) or pointer hold; buttons do not support custom hover effects.
- iOS, iPadOS, tvOS, watchOS: no additional tooltip considerations; tips (TipKit) apply across Apple platforms.

### Rules in full

Every rule the page states as a bold lead, word for word with its explanation, from the page body and its macOS section (other platforms are summarised above).

#### Offering help (https://developer.apple.com/design/human-interface-guidelines/offering-help)

*Best practices*

- **Let your app’s tasks inform the types of help people might need.** For example, you might help people perform simple, one- or two-step tasks by displaying an inline view that succinctly describes the task. In contrast, if your app or game supports complex or multistep tasks you might want to provide a tutorial that teaches people how to accomplish larger goals. In general, directly relate the help you provide to the precise action or task people are doing right now and make it easy for people to dismiss or avoid the help if they don’t need it.
- **Use relevant and consistent language and images in your help content.** Always make sure guidance is appropriate for the current context. For example, if someone’s using the Siri Remote with your tvOS experience, don’t show tips or images that feature a game controller. Also be sure the terms and descriptions you use are consistent with the platform. For example, don’t write copy that tells people to click a button on an iPhone or tap a menu item on a Mac.
- **Make sure all help content is inclusive.** For guidance, see Inclusion.
- **Avoid bloating your help content by explaining how standard components or patterns work.** Instead, describe the specific action or task that a standard element performs in your app or game. If your experience introduces a unique control or expects people to use an input device in a nonstandard way — such as holding the Siri Remote rotated 90 degrees — orient people quickly, preferring animation or graphics to educate instead of a lengthy description.

*Creating tips*

- **Use the most appropriate tip type for your app’s user interface.** Display a popover tip when you want to preserve the content flow, or an inline tip when you want to ensure that surrounding information is visible. You can use an annotation-style inline tip when pointing to a specific UI element, or a hint-style tip when it’s not related to a specific piece of UI.
- **Use tips for simple features.** Tips work best on features that are easy to describe and that people can complete with a few simple steps. If a feature requires more than three actions, it’s probably too complicated for a tip.
- **Make tips short, actionable, and engaging.** A tip’s goal is to encourage people to try new features. Use direct, action-oriented language to describe what the feature does and explain how to use it. Keep your tips to one or two sentences and avoid including content that’s promotional or related to a different feature or user flow. Promotional content is anything that advertises, sells, or isn’t aligned with the current context of what the person is doing.
- **Define rules to help ensure your tips reach the intended audience.** Not everyone benefits from every tip. For example, people who’ve already used a feature won’t appreciate viewing a tip that describes it. Use parameter-based or event-based eligibility rules to control when a tip appears, and only display a tip if someone might benefit from its use. When your app has more than one tip, set the display frequency so tips display at a reasonable cadence — for example, once every 24 hours.
- **If there’s an image or symbol that people associate with the feature, consider including it in the tip, and prefer the filled variant.** For example, a tip with a star can help people understand that the tip is related to favorites.
- **Use buttons to direct people to information or options.** If your feature has settings people can customize, or you want to redirect people to an area where they can learn more about a feature, consider adding a button. Buttons can take people directly to the settings where they make adjustments. Or if there’s more information people might find useful, add a button to take them to additional resources, such as a setup flow.

## Material

### Usage

- A tooltip provides additional context for a UI element, usually a button. Two variants.
- **Plain tooltips** briefly describe a UI element. Best for labelling UI elements with no text, such as icon-only buttons
  and fields.
- **Rich tooltips** provide additional context: definitions or explanations, longer text, the value of a feature. They can
  have an optional subhead, buttons and hyperlinks.
- Use plain tooltips to describe elements or actions of icon buttons.

### Anatomy

- Plain tooltip: container; supporting text.
- Rich tooltip: subhead (optional); container; supporting text; text button (optional), up to two.
- Rich configurations: subhead, text and two buttons; subhead, text and one button; subhead and text; text and one
  button; text and two buttons.

### Variants and styles

- Plain; rich (transient, opened on hover or focus); persistent rich (opened by click, or on page load to explain a new
  feature).
- Differences from M2: new colour mappings and dynamic colour; rich tooltips have more rounded corners.

### States

- Hidden or shown. Rich tooltip buttons have enabled, hover, focus and pressed states (state layers; see Tokens).
- Plain tooltips stay on screen temporarily after the cursor moves away.
- Rich tooltips can appear when an element is selected, not only on hover or focus.

### Behaviour

- To show a tooltip, hover over the parent element on desktop (or touch and hold on mobile). Persistent rich tooltips
  appear only when clicked (or tapped).
- **Transient by default.** Plain and rich tooltips disappear 1.5 seconds after the pointer leaves the target region.
  Triggering a new tooltip immediately closes any other open tooltip: only one at a time.
- **Persistent rich tooltips** appear when the parent is clicked, or when the page loads and a new feature is being
  explained (a tooltip can then introduce several parent elements). They stay active when the pointer leaves the target
  region and disappear only once a person interacts with another UI element. Hovering does not trigger them. Avoid
  them on icon buttons.
- Tooltips appear on hover or focus of an actionable element (a button, a navigation rail item) to explain actions; they
  must not hide crucial information.
- Tooltips remain on screen long enough to be read without disrupting the person's flow or task.
- Placement: a plain tooltip is directly above the parent by default: 4 dp away when the parent has a visual boundary
  (a button), 8 dp when it has none (text baselines). If the element is in an app bar the tooltip appears below at the
  same distance. A rich tooltip is placed at the bottom right of the parent by default, adjusts to avoid going off
  screen, and does not cover the parent. Position adjusts in increments of 8 dp. On desktop rich tooltips may appear
  centred below the parent and stay visible while the pointer moves within the target region.
- Focus order within a rich tooltip: top to bottom between interactive elements (parent element, inline link, text
  button). Do not trap screen-reader or keyboard focus in a rich tooltip; people can move linearly through the rest of
  the page. Tooltip containers must not block important information or prevent an action.

### Best practices

- **Use plain tooltips to label icon-only buttons.** Don't use them when the element already has label text (an "Edit"
  button with an "Edit" tooltip).
- **Use rich tooltips for extra information and actions** about a UI element or a new feature. Don't hide critical
  information in tooltips, it is easy to miss; use an interruptive dialog (for example, a warning that an action is
  destructive and permanently deletes files).
- **Supporting text briefly describes a UI element.** Avoid wrapping text to multiple lines or including many pieces of
  information (for example a name and email address on separate lines in an account switcher tooltip).
- **Rich subheads are brief, ideally one line,** summarising the message; they matter most when the tooltip appears
  automatically (on page load). Don't wrap to more than one line.
- **Up to two text buttons**, brief and relevant, side by side; avoid stacking them.
- **Display only one tooltip at a time.**
- **Plain tooltips should remain on screen temporarily after the cursor moves away.**
- **Tooltips can appear on hover or focus to explain actions;** rich tooltips can also appear when an element is selected.
- **Don't use a persistent rich tooltip on an icon button.**

### Do and don't

- Do: plain tooltips label icon-only buttons. Don't: a plain tooltip on a button that has a label.
- Do: rich tooltips give extra information and actions. Don't: critical information in a tooltip (use a dialog).
- Do: briefly describe a UI element. Caution: avoid multi-line text and many pieces of information.
- Do: summarise a rich tooltip's message in a few words (subhead). Don't: wrap the subhead to several lines.
- Caution: avoid stacking two buttons.
- Don't: show two tooltips at once. Don't: a persistent rich tooltip on icon buttons.
- Do: plain tooltips remain temporarily after the cursor moves away.

### Measurements

| Variant | Attribute | Value |
|---|---|---|
| Plain | Container height | 24 dp |
| Plain | Padding | 8 dp |
| Plain | Distance from the parent | 4 dp with a visual boundary; 8 dp without (above by default; below in an app bar) |
| Rich | Top padding | 12 dp |
| Rich | Bottom padding | 8 dp |
| Rich | Left and right padding | 16 dp |
| Rich | Position step when adjusting | 8 dp |
| Both | Hide delay | 1.5 s after the pointer leaves the target region |

Material gives no maximum width, no show delay, and no duration for the show transition.

### Accessibility

- People using assistive technology must be able to receive a tooltip message, and to activate a tooltip with a keyboard
  or switch input.
- Plain and rich tooltips without required actions stay on screen long enough for the information to be received
  without disrupting flow; plain tooltips remain temporarily after the pointer leaves.
- Tooltips can appear on hover or focus of an actionable element; they must not hide crucial information. Rich tooltips
  can also appear by selecting the element.
- Focus order in a rich tooltip: parent element, inline link, text button, top to bottom. Avoid trapping screen-reader
  and keyboard focus.
- Keys: Tab, focus lands on a button if available; Space or Enter activates the focused element.
- Tooltips should have the Tooltip role (or similar); every element inside is labelled according to its own
  accessibility guidance.

### Tokens

Values from the v0_192 token files (light scheme). Typography from `md-sys-typescale`: body-small 12 px / 16 px,
tracking 0.4 px; body-medium 14 px / 20 px, tracking 0.25 px; title-small and label-large 14 px / 20 px, medium weight,
tracking 0.1 px. Shapes: corner-extra-small 4 px; corner-medium 12 px. State layers: hover 8%, focus 12%, pressed 12%.
Elevation: level2 is 3 dp.

| Token | Plain tooltip | Rich tooltip |
|---|---|---|
| Container colour | `inverse-surface` | `surface-container` |
| Container shape | corner-extra-small, 4 px | corner-medium, 12 px |
| Container elevation | none | level2; shadow colour `shadow` |
| Supporting text colour | `inverse-on-surface` | `on-surface-variant` |
| Supporting text type | body-small | body-medium |
| Subhead | none | `on-surface-variant`, title-small |
| Action (text button) label | none | `primary`, label-large; hover, focus and pressed label `primary` |
| Action state layers | none | colour `primary`; hover 8%, focus 12%, pressed 12% |

### Do, don't and caution in full

Every Do, Don't and Caution caption on the tabs this note reads in full, word for word.

#### tooltips/guidelines (https://m3.material.io/components/tooltips/guidelines)

- Do: Use plain tooltips to label icon-only buttons
- Don't: Plain tooltips aren't needed when the UI element already has label text
- Do: Use rich tooltips to provide extra information and actions about a UI element or new feature
- Don't: Don't hide critical information within tooltips as it’s easy to miss. Use an interruptive dialog instead.
- Do: Briefly describe a UI element
- Caution: Avoid wrapping text to multiple lines or including many pieces of information
- Do: Summarize the message in a few words
- Don't: Avoid wrapping to more than one line
- Caution: Avoid stacking buttons
- Don't: Only display one tooltip at a time
- Don't: Don’t use a persistent rich tooltip on icon buttons

#### tooltips/accessibility (https://m3.material.io/components/tooltips/accessibility)

- Do: Plain tooltips should remain on the screen temporarily after the cursor moves away

## Where they agree

- A tooltip describes one control briefly; it is transient and appears on hover (pointer).
- Do not repeat a visible label in a tooltip: Apple says avoid repeating the control's name; Material says a plain
  tooltip is not needed when the element has label text.
- Keep text short; keep the tooltip small; one tooltip at a time (Material); a new one closes the old one.
- Do not put essential information only in a tooltip.
- Icon-only buttons are the main case for a tooltip.

## Where they differ

- What the text says: Apple says explain the action ("Restore default settings") and not repeat the name; Material says
  a plain tooltip labels an icon-only element (the name). This system: for an icon-only button the tooltip is its name
  as a verb and an object ("Filter sessions"), because nothing else on screen carries the name; for a button with a
  visible label there is no tooltip, or one that adds something the label does not say.
- Length: Apple gives 60 to 75 characters at most; Material says avoid wrapping to several lines. This system: aim for
  one line, wrap only inside the 240 px maximum.
- Placement: Material puts a plain tooltip above (below in app bars); Apple's example shows it beneath the pointer.
  This system follows Apple: below, flipping above when there is no room.
- Hide: Material 1.5 s after the pointer leaves; Apple gives no time. This system adopts Material's 1.5 s for the hide
  delay so the tooltip can be reached and read; the motion page would hold the token.
- Rich tooltips: Apple has no rich tooltip; its tips are popover or inline views with eligibility rules. Material's
  rich tooltip has a subhead, text, up to two buttons and a persistent form. This system has no rich tooltip today; a
  click-opened one is a popover.
- Touch: Material's tap and hold and persistent tap; outside the scope.
- Corners: Material's rich tooltip has 12 px rounded corners; this system uses cut corners.
- Delay before showing: Apple "after hovering for a moment"; Material gives no value. The system value is 400 ms
  (`--d-tooltip-delay`).

## Pages read

Apple (JSON converted to Markdown; all read in full):

- Offering help: https://developer.apple.com/design/human-interface-guidelines/offering-help (read in full; the
  macOS and visionOS tooltip section is the core, the tips section is summarised)
- Buttons: https://developer.apple.com/design/human-interface-guidelines/buttons (read for the tooltip notes: the
  note after "Ensure that each button clearly communicates its purpose", and the visionOS look-to-show line)
- Also used: the expansion-tooltip passages in Text fields and Entering data (from the text-field note's sources).

Material tabs (via r.jina.ai; all read in full):

- Tooltips: overview, specs, guidelines, accessibility. The specs token tables are drawn by script; measurement
  tables and colour role lists came through as text.

Material token files (read in full): `plain-tooltip.scss`, `rich-tooltip.scss`, with `sys-typescale.scss`,
`sys-shape.scss`, `sys-elevation.scss` and `sys-state.scss` to resolve names. Not available: `md-ref-typeface`
(weights are named as regular and medium only).

The system today: `page("tooltip", ...)` in `design/guide/pages_components.py` (from line 895) and the `.c-tip` rule in
`design/guide/tokens-components.css` (line 184), with `--size-tooltip-max` and `--d-tooltip-delay` (400 ms) in the
token block; the motion page owns the delay.

Not stated by either source: Escape closes a tooltip; a tooltip on a disabled control; a show delay value (Apple
"for a moment", Material none); a maximum width.

## For this system

| ID | Practice | Verdict | How, or why left | Source | Guide page |
|---|---|---|---|---|---|
| tooltip-01 | A plain tooltip names an icon-only button or describes what a control does; it is short and gives no essential information | adopt | Usage and Best practices | Apple offering-help#macOS, visionOS; Material tooltips/guidelines#Usage | tooltip |
| tooltip-02 | A tooltip describes only the control the pointer is on, not neighbours or a larger task | adopt | Add to Best practices | Apple offering-help#macOS, visionOS | tooltip |
| tooltip-03 | The text explains the action or task the control starts, and often begins with a verb ("Restore default settings") | adopt | Best practices: "Name the action and its object" | Apple offering-help#macOS, visionOS | tooltip |
| tooltip-04 | Do not repeat a visible label in a tooltip; a button with a visible label has no tooltip unless the tooltip adds something | adopt | Do and don't pair "Start session" already shows it | Apple offering-help#macOS, visionOS; Material tooltips/guidelines#Usage | tooltip |
| tooltip-05 | Keep a tooltip to 60 to 75 characters at most; use a fragment without articles; if a control needs more, simplify the interface | adopt | Best practice; Specs: 240 px maximum width, then wrap | Apple offering-help#macOS, visionOS | tooltip |
| tooltip-06 | Aim for one line; do not wrap to many lines or pack several pieces of information into one tooltip | adapt | Current page allows one or two lines; Material asks to avoid wrapping, Apple allows 75 characters | Material tooltips/guidelines#Anatomy | tooltip |
| tooltip-07 | Write tooltips in sentence case; omit the full stop on a full sentence unless the app's style needs it | adopt | The writing page owns sentence case; this page links | Apple offering-help#macOS, visionOS | writing |
| tooltip-08 | Tooltip text for a control can change with its state (Play and Pause, Mute and Unmute) | adopt | Add to Best practices | Apple offering-help#macOS, visionOS | tooltip |
| tooltip-09 | For an icon-only button the tooltip is its accessible name written as verb and object; the button has `aria-label` with the same words | adopt | Accessibility list already says this | Material tooltips/guidelines#Usage; Apple offering-help#macOS, visionOS | tooltip |
| tooltip-10 | Do not put essential information only in a tooltip; critical information goes on the page or in a dialog | adopt | Best practice "Never put the only copy of something in a tooltip" | Material tooltips/guidelines#Usage | tooltip |
| tooltip-11 | A button with a text label does not need a tooltip | adopt | Best practice | Apple buttons#Platform considerations; Material tooltips/guidelines#Usage | tooltip |
| tooltip-12 | Show a tooltip for a clipped or truncated value so the whole value is readable, only while it is clipped | adopt | Variants: Full value; `data-tip-trunc` | Apple text-fields#Best practices; Apple entering-data#macOS | tooltip |
| tooltip-13 | Tooltip appears after the pointer rests on the control for `--d-tooltip-delay` (400 ms) | adopt | Behaviour; the motion page owns the delay | Apple buttons#Platform considerations | motion |
| tooltip-14 | Keyboard focus shows the tooltip too, after the same delay, on a control a person tabs to | adopt | Behaviour and Accessibility | Material tooltips/accessibility#Interaction & style | tooltip |
| tooltip-15 | A tooltip hides 1.5 s after the pointer leaves its trigger, unless another tooltip opens, focus moves or Escape is pressed; the pointer may move onto a rich tooltip | adapt | Today it hides when the pointer leaves; add a hide delay token (1500 ms) to the motion page | Material tooltips/guidelines#Behavior | motion |
| tooltip-16 | Only one tooltip is visible at a time; opening a new one closes the open one at once | adopt | Behaviour | Material tooltips/guidelines#Behavior | tooltip |
| tooltip-17 | Escape dismisses the tooltip without moving focus | adopt | Already on the page; neither source states Escape | System today (page tooltip, Accessibility) | tooltip |
| tooltip-18 | The tooltip is placed below its trigger and flips above when there is no room; it stays inside the window | adapt | Apple's example shows beneath; Material places above (below in app bars) | Apple offering-help#macOS, visionOS; Material tooltips/guidelines#Placement | tooltip |
| tooltip-19 | Gap from the trigger: 4 px (`--s1`) from a bordered or filled control; 8 px (`--s2`) from bare text | adapt | Replaces Material's 4 dp and 8 dp; today a single 4 px | Material tooltips/guidelines#Placement | tooltip |
| tooltip-20 | A tooltip never covers its trigger | adopt | Placement | Material tooltips/guidelines#Placement | tooltip |
| tooltip-21 | The tooltip container is an inverse surface (`--ink`) with `--on-ink` text | adopt | `.c-tip` | Material tooltips/specs#Plain tooltip colors | tooltip |
| tooltip-22 | Tooltip text is `--type-caption` (12 px) | adopt | `.c-tip`; matches Material body-small 12 px | Material plain-tooltip tokens | typography |
| tooltip-23 | Padding is 4 px by 8 px (`--s1` `--s2`), height about 24 px | adapt | Material 8 dp padding and 24 dp height; today's padding gives about 25 px with a 1.4 line height | Material tooltips/specs#Plain tooltip measurements | tooltip |
| tooltip-24 | Maximum width is `--size-tooltip-max` (240 px), then the text wraps | adopt | Specs | Material tooltips/guidelines#Anatomy | tooltip |
| tooltip-25 | The tooltip sits on the raised level (`--depth-raised`) | adapt | Material's plain tooltip has no elevation token; the rich one has level2; the system uses raised for both | Material rich-tooltip tokens | elevation |
| tooltip-26 | Container corner is a 5 px cut (`--cut-s`) | adapt | Replaces Material's 4 px plain and 12 px rich radius | Material tooltips/overview#Differences from M2 | shape |
| tooltip-27 | Rich tooltip corners are more rounded | leave | Dawid's rule: cut corners | Material tooltips/overview#Differences from M2 | shape |
| tooltip-28 | A rich tooltip (optional one-line subhead, supporting text, up to two text buttons) exists for definitions and explanations; it opens on hover or focus and stays open while the pointer is over it | adapt | New Rich variant on a surface with a 1 px border (like the popover), cut corners, raised level; width as the popover rules | Material tooltips/guidelines#Usage; Material tooltips/specs#Rich tooltip | tooltip |
| tooltip-29 | Rich tooltip layout: top padding 12 px, bottom 8 px, left and right 16 px (`--s3`, `--s2`, `--s4`) | adapt | Replaces Material's 12, 8 and 16 dp | Material tooltips/specs#Rich tooltip measurements | tooltip |
| tooltip-30 | A rich tooltip's subhead is one line; its buttons sit side by side and are never stacked; at most two | adopt | Anatomy of the Rich variant | Material tooltips/guidelines#Anatomy | tooltip |
| tooltip-31 | Rich tooltip colours: container `--surface`, subhead and text `--text`, buttons use the button page's quiet style | adapt | Replaces `surface-container`, `on-surface-variant` and `primary` roles | Material rich-tooltip tokens | tooltip |
| tooltip-32 | Focus order in a rich tooltip is top to bottom (trigger, link, button); focus is never trapped in it | adopt | Accessibility | Material tooltips/accessibility#Focus order | accessibility |
| tooltip-33 | A persistent rich tooltip (opened by click, or on page load to explain a new feature) is a popover; never on an icon button | adapt | Use the popover page; it closes on Escape and returns focus to the trigger | Material tooltips/guidelines#Behavior | popover-dialog |
| tooltip-34 | Rich tooltips can be selected (click) to open as well as hovered | adapt | Click opens the persistent form (popover) | Material tooltips/accessibility#Interaction & style | popover-dialog |
| tooltip-35 | The tooltip container has `role="tooltip"` and an `id`; the trigger points to it with `aria-describedby` when the tooltip adds to the name; an icon button's name stays in `aria-label` | adapt | Material says give the tooltip role; here the description is linked, and not read twice where it equals the name | Material tooltips/accessibility#Labeling elements | tooltip |
| tooltip-36 | A disabled control has no tooltip, unless the tooltip says why it is disabled and how to enable it | adopt | Neither source states this; a disabled control is not focusable, so the reason must be reachable by pointer and also written on the page | Brief for this note (neither source states it) | tooltip |
| tooltip-37 | Tooltips must stay on screen long enough to be read; do not hide the tooltip while the pointer is on it | adopt | Behaviour | Material tooltips/accessibility#Interaction & style | tooltip |
| tooltip-38 | A tooltip must not hide crucial information or block an action | adopt | Placement keeps it off the controls next to the trigger | Material tooltips/accessibility#Focus order | tooltip |
| tooltip-39 | Help matches the task: a simple one or two step task gets an inline description, a complex one a tutorial; help is easy to dismiss | adopt | Add to Usage | Apple offering-help#Best practices | tooltip |
| tooltip-40 | Use the platform's words in help (click and press on a desktop, never tap) and keep language consistent | adopt | The writing page owns the words | Apple offering-help#Best practices | writing |
| tooltip-41 | Do not explain how a standard component works; describe what the control does in this app | adopt | Add to Best practices | Apple offering-help#Best practices | tooltip |
| tooltip-42 | A tip is one or two sentences of direct, action-oriented text; no promotion; for features that take up to three actions | adapt | A tip is a popover; see the popover page | Apple offering-help#Creating tips | popover-dialog |
| tooltip-43 | Show a tip only to people who may benefit, and at a reasonable cadence (for example once every 24 hours) | adapt | Rules for eligibility sit with the popover page | Apple offering-help#Creating tips | popover-dialog |
| tooltip-44 | A tip about a feature that has an icon uses the same icon, as a plain system icon; no filled variant exists | adapt | The system has one angular, line icon set | Apple offering-help#Creating tips | icons |
| tooltip-45 | Do not repeat the UI's icon inside an annotation tip that points to it | adopt | Add to popover practice | Apple offering-help#Creating tips | popover-dialog |
| tooltip-46 | A tip may carry a button that leads to settings or more information | adopt | Use the button page's styles | Apple offering-help#Creating tips | popover-dialog |
| tooltip-47 | Touch and hold to show a tooltip; tap to open a persistent one | leave | outside the desktop-only scope: touch | Material tooltips/guidelines#Behavior | tooltip |
| tooltip-48 | Look-to-show tooltips on visionOS | leave | outside the desktop-only scope: visionOS | Apple offering-help#macOS, visionOS | tooltip |
| tooltip-49 | A tooltip's show and hide are a quick fade, with no movement | adapt | Neither source gives an animation; the motion page owns the duration | System today (motion page) | motion |
| tooltip-50 | Tooltip delay applies to the pointer; on keyboard focus it shows after the same delay, not at once | adopt | Behaviour | Apple buttons#Platform considerations; Material tooltips/accessibility | motion |
