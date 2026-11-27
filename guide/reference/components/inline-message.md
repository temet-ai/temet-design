---
session_id:
  - 702eec7a-648c-49b5-bac2-3e5dde9cdd4a
component: inline-message
title: Inline message
sources:
  apple:
    - title: Alerts
      url: https://developer.apple.com/design/human-interface-guidelines/alerts
    - title: Feedback
      url: https://developer.apple.com/design/human-interface-guidelines/feedback
    - title: Entering data (validation and error passages)
      url: https://developer.apple.com/design/human-interface-guidelines/entering-data
  material:
    - title: Snackbar – overview
      url: https://m3.material.io/components/snackbar/overview
    - title: Snackbar – specs
      url: https://m3.material.io/components/snackbar/specs
    - title: Snackbar – guidelines
      url: https://m3.material.io/components/snackbar/guidelines
    - title: Snackbar – accessibility
      url: https://m3.material.io/components/snackbar/accessibility
    - title: Text fields – overview, specs, guidelines, accessibility (error and supporting text parts)
      url: https://m3.material.io/components/text-fields/guidelines
    - title: Snackbar tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-snackbar.scss
    - title: Banner tokens (Material 3 has no banners page)
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-banner.scss
    - title: Filled text field tokens (error and supporting text)
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-text-field.scss
---

# Inline message: reference notes

An inline message sits in the page next to what it is about: a form error summary, a warning above a table, a note in a
panel. It stays until the cause is fixed and does not interrupt. Toasts, banners and callouts that come and go are the
"messages" pattern page, owned by another task; this note records their content and action rules and tags their
placement and timing rows with Guide page `messages`. Neither source has an "inline message" page. Apple's Alerts and
Feedback pages say when not to interrupt and how to word problems; Entering Data gives validation. Material's Snackbar
page gives message content, one-action and live-region rules; its Text fields page gives error text and supporting text.
Material 3 has no banners page (https://m3.material.io/components/banners redirects to the site home page), so
`banner.scss` is the only banner source here and is used for token values only. The system's own page is
`page("inline-message", ...)` in `design/guide/pages_components.py` with the `c-msg` and `c-errsum` rules in
`design/guide/tokens-components.css` (the error summary is used in the form pattern).

## Apple

### Usage

- **Feedback page.** Feedback helps people know what is happening, discover what they can do next, understand results
  and avoid mistakes. It can communicate the current status of something; success or failure of an important task; a
  warning about an action with negative consequences; and "an opportunity to correct a mistake or problematic
  situation". "The most effective feedback tends to match the significance of the information to the way it's
  delivered": passive status for information, interruption for a warning about data loss.
- **Alerts page.** An alert "gives people critical information they need right away": a problem, a warning when an
  action might destroy data, a confirmation of a purchase or other important action. It is a modal view.
- **Entering data.** Make data entry easy "without making mistakes"; validate as people type; feedback as soon as a
  problem is detected.

### Anatomy

- Alert: title, optional informative text, up to three buttons; on iOS, iPadOS, macOS and visionOS it can include a text
  field; macOS and visionOS alerts can include an icon and an accessory view; macOS alerts can add a suppression
  checkbox and a Help button.
- Apple gives no anatomy for an in-page message. Status feedback is "integrated into your interface", near the items it
  describes (Mail: the last update and unread count in the toolbar).

### Variants and styles

- Alert variants by platform (iOS, macOS, tvOS, visionOS, watchOS). macOS shows the app icon, or a supplied symbol; a
  caution symbol (`exclamationmark.triangle`) only when extra attention is needed.
- Apple's feedback page names four kinds of content: status, success or failure, warning, and a chance to correct a
  mistake. These map to the four tones.

### States

- Not stated. An alert is shown or dismissed. Feedback appears when something happens.

### Behaviour

- **Alerts interrupt.** "They interrupt the current task."
- Provide alternative ways to cancel: Escape or Command-Period on a keyboard (iOS, iPadOS, macOS, visionOS); Menu on the
  Apple TV remote; Home on iOS.
- Do not default to Cancel on a destructive alert; if there must be one button that is also default, use Done.
- **Entering data.** Verify values as soon as people enter them. For numbers, a number formatter accepts only numeric
  values and formats them. When data is required, make people understand they must provide it before they can proceed
  (for example, a Next button available only after the required data is entered).
- **Feedback.** On watchOS, avoid an indeterminate progress indicator; tell people they will be notified.

### Best practices

Alerts:

- **Use alerts sparingly.** Each offers only essential information and useful actions.
- **Avoid using an alert merely to provide information.** "Prefer finding an alternative way to communicate it within
  the relevant context."
- **Avoid displaying alerts for common, undoable actions, even when they're destructive.** Alert for an uncommon
  destructive action that cannot be undone.
- **Avoid showing an alert when your app starts.** Make new information discoverable; for a startup problem such as no
  network, show cached or placeholder data and a nonintrusive label.
- **In all alert copy, be direct, and use a neutral, approachable tone.** Avoid being oblique or accusatory, or masking
  severity.
- **Write a title that clearly and succinctly describes the situation.** Describe what happened, the context and why.
  Avoid "Error" or "Error 329347 occurred", and avoid titles over two lines. A full-sentence title uses sentence-style
  capitalisation and ending punctuation; a fragment uses title-style capitalisation and no ending punctuation.
- **Include informative text only if it adds value.** Short, complete sentences, sentence-style capitalisation and
  punctuation.
- **Avoid explaining alert buttons.** If you must guide the choice, say "choose" and refer to the button by its exact
  title without quotes.
- **If supported, include a text field only if you need people's input to resolve the situation.**
- **Create succinct, logical button titles.** One or two words, a verb or verb phrase that relates to the alert text
  ("View All", "Reply", "Ignore"); "OK" only in purely informational alerts, avoiding Yes and No; always "Cancel" to
  cancel; title-style capitalisation, no ending punctuation.
- **Avoid using OK as the default button title** unless the alert is purely informational; name the result ("Erase",
  "Convert", "Clear", "Delete").
- **Place buttons where people expect.** The most likely button on the trailing side of a row or at the top of a stack;
  the default button always trailing or top; Cancel leading or at the bottom.
- **Use the destructive style for a destructive action people didn't deliberately choose.** A deliberately chosen action
  (Empty Trash) does not get the style, so Return can confirm it.
- **If there's a destructive action, include a Cancel button**, and do not make Cancel the default.
- **Provide alternative ways to cancel** (Escape, Command-Period).
- iOS and iPadOS: use an action sheet for choices related to an intentional action; avoid an alert that scrolls.
- macOS: use a caution symbol sparingly; not for tasks whose only purpose is to overwrite or remove data (save, empty
  trash).

Feedback:

- **Make sure all feedback is accessible**: colour, text, sound and haptics together.
- **Consider integrating status feedback into your interface**, near the items it describes.
- **Use alerts to deliver critical, and ideally actionable, information.** Match the interruption to the importance;
  too many alerts lose their impact.
- **Warn people when they initiate a task that can cause data loss that is unexpected and irreversible.** Do not warn
  when the loss is the expected result (the Finder does not warn on every file thrown away).
- **When it makes sense, confirm that a significant action or task has completed** (an Apple Pay transaction). Reserve
  it for important activities, because "people typically expect their action or task to succeed, they only need to know
  when it doesn't".
- **Show people when a command can't be carried out and help them understand why** (Maps: it cannot give directions to
  and from the same location).

Entering data (validation):

- **Dynamically validate field values.** "People can get frustrated when they have to go back and correct mistakes
  after filling out a lengthy form. When you verify values as soon as people enter them, and provide feedback as soon as
  you detect a problem, you give them the opportunity to correct errors right away."
- **Be clear about the data you need** (a prompt such as "username@company.com", or a label such as "Email").
- **When data entry is necessary, make sure people understand that they must provide the required data before they can
  proceed.**

### Do and don't

- Do: be direct and neutral; say what happened and why; use a specific button title; give Cancel with a destructive
  action; offer Escape to cancel; validate as people type; show the reason a command cannot run.
- Don't: use "Error" or an error number as the title; use an alert for information, for a common undoable action or at
  startup; explain what each button does; make Cancel the default; default to OK on a non-informational alert; use the
  caution symbol on every alert; warn for expected data loss.

### Measurements

- Alert title: no more than two lines. Up to three buttons. Button titles one or two words.
- visionOS alert accessory view: maximum height 154 pt, corner radius 16 pt (outside this system's scope).
- Apple gives no size for an in-page message.

### Accessibility

- Feedback in several channels so people can receive it with VoiceOver, with the screen off or with sound muted.
- Accessibility page (recorded in the Apple foundations note): minimise time-boxed interface elements; "views and
  controls that auto-dismiss on a timer can be problematic for people who need longer to process information... prefer
  dismissing views with an explicit action"; convey information with more than colour alone.

### macOS

- An alert shows the app icon (or a supplied symbol), can suppress repeats of the same alert, can append a custom view
  and can include a Help button.
- Use the caution symbol sparingly: only when extra attention is really needed, as when confirming an action that might
  cause unexpected data loss.
- Entering data, macOS: consider an expansion tooltip to show the full version of clipped or truncated text in a field.

### Other platforms

- iOS, iPadOS: action sheets for related choices; avoid scrolling alerts. tvOS: Menu button cancels; no extras.
  visionOS: the alert sits in front of the window in the Shared Space or centred in a Full Space; accessory view maximum
  height 154 pt. watchOS: no additional alert considerations; avoid indeterminate indicators in feedback.

### Rules in full

Every rule the page states as a bold lead, word for word with its explanation, from the page body and its macOS section (other platforms are summarised above).

#### Alerts (https://developer.apple.com/design/human-interface-guidelines/alerts)

*Best practices*

- **Use alerts sparingly.** Alerts give people important information, but they interrupt the current task to do so. Encourage people to pay attention to your alerts by making certain that each one offers only essential information and useful actions.
- **Avoid using an alert merely to provide information.** People don’t appreciate an interruption from an alert that’s informative, but not actionable. If you need to provide only information, prefer finding an alternative way to communicate it within the relevant context. For example, when a server connection is unavailable, Mail displays an indicator that people can choose to learn more.
- **Avoid displaying alerts for common, undoable actions, even when they’re destructive.** For example, you don’t need to alert people about data loss every time they delete an email or file because they do so with the intention of discarding data, and they can undo the action. In comparison, when people take an uncommon destructive action that they can’t undo, it’s important to display an alert in case they initiated the action accidentally.
- **Avoid showing an alert when your app starts.** If you need to inform people about new or important information the moment they open your app, design a way to make the information easily discoverable. If your app detects a problem at startup, like no network connection, consider alternative ways to let people know. For example, you could show cached or placeholder data and a nonintrusive label that describes the problem.

*Content*

- **In all alert copy, be direct, and use a neutral, approachable tone.** Alerts often describe problems and serious situations, so avoid being oblique or accusatory, or masking the severity of the issue.
- **Write a title that clearly and succinctly describes the situation.** You need to help people quickly understand the situation, so be complete and specific, without being verbose. As much as possible, describe what happened, the context in which it happened, and why. Avoid writing a title that doesn’t convey useful information — like “Error” or “Error 329347 occurred” — but also avoid overly long titles that wrap to more than two lines. If the title is a complete sentence, use sentence-style capitalization and appropriate ending punctuation. If the title is a sentence fragment, use title-style capitalization, and don’t add ending punctuation.
- **Include informative text only if it adds value.** If you need to add an informative message, keep it as short as possible, using complete sentences, sentence-style capitalization, and appropriate punctuation.
- **Avoid explaining alert buttons.** If your alert text and button titles are clear, you don’t need to explain what the buttons do. In rare cases where you need to provide guidance on choosing a button, use a term like *choose* to account for people’s current device and interaction method, and refer to a button using its exact title without quotes. For guidance, see Buttons.
- **If supported, include a text field only if you need people’s input to resolve the situation.** For example, you might need to present a secure text field to receive a password.

*Buttons*

- **Create succinct, logical button titles.** Aim for a one- or two-word title that describes the result of selecting the button. Prefer verbs and verb phrases that relate directly to the alert text — for example, “View All,” “Reply,” or “Ignore.” In informational alerts only, you can use “OK” for acceptance, avoiding “Yes” and “No.” Always use “Cancel” to title a button that cancels the alert’s action. As with all button titles, use title-style capitalization and no ending punctuation.
- **Avoid using OK as the default button title unless the alert is purely informational.** The meaning of “OK” can be unclear even in alerts that ask people to confirm that they want to do something. For example, does “OK” mean “OK, I want to complete the action” or “OK, I now understand the negative results my action would have caused”? A specific button title like “Erase,” “Convert,” “Clear,” or “Delete” helps people understand the action they’re taking.
- **Place buttons where people expect.** In general, place the button people are most likely to choose on the trailing side in a row of buttons or at the top in a stack of buttons. Always place the default button on the trailing side of a row or at the top of a stack. Cancel buttons are typically on the leading side of a row or at the bottom of a stack.
- **Use the destructive style to identify a button that performs a destructive action people didn’t deliberately choose.** For example, when people deliberately choose a destructive action — such as Empty Trash — the resulting alert doesn’t apply the destructive style to the Empty Trash button because the button performs the person’s original intent. In this scenario, the convenience of pressing Return to confirm the deliberately chosen Empty Trash action outweighs the benefit of reaffirming that the button is destructive. In contrast, people appreciate an alert that draws their attention to a button that can perform a destructive action they didn’t originally intend.
- **If there’s a destructive action, include a Cancel button to give people a clear, safe way to avoid the action.** Always use the title “Cancel” for a button that cancels an alert’s action. Note that you don’t want to make a Cancel button the default button. If you want to encourage people to read an alert and not just automatically press Return to dismiss it, avoid making any button the default button. Similarly, if you must display an alert with a single button that’s also the default, use a Done button, not a Cancel button.
- **Provide alternative ways to cancel an alert when it makes sense.** In addition to choosing a Cancel button, people appreciate using keyboard shortcuts or other quick ways to cancel an onscreen alert. For example:

*Platform considerations > macOS*

- **Use a caution symbol sparingly.** Using a caution symbol like `exclamationmark.triangle` too frequently in your alerts diminishes its significance. Use the symbol only when extra attention is really needed, as when confirming an action that might result in unexpected loss of data. Don’t use the symbol for tasks whose only purpose is to overwrite or remove data, such as a save or empty trash.

#### Feedback (https://developer.apple.com/design/human-interface-guidelines/feedback)

*Best practices*

- **Make sure all feedback is accessible.** When you use multiple ways to provide feedback, you reach more people and give them the opportunity to receive the feedback in ways that work for them. For example, when you provide feedback using color, text, sound, and haptics, people can receive it whether they silence their device, look away from the screen, or use VoiceOver. (For guidance on providing haptic feedback, see Playing haptics.)
- **Consider integrating status feedback into your interface.** When status feedback is available near the items it describes, people get important information without having to take action or leave their current context. For example, Mail in iOS and iPadOS describes the most recent update and displays the number of unread messages in the toolbar of the mailbox screen, making the information unobtrusive but easy for people to check when they’re interested.
- **Use alerts to deliver critical — and ideally actionable — information.** By design, alerts disrupt the current context, so you need to match the importance of the information to the level of interruption. Alerts can lose their impact if you use them too often or to deliver unimportant information. For guidance, see Alerts.
- **Warn people when they initiate a task that can cause data loss that’s unexpected and irreversible.** In contrast, don’t warn people when data loss is the expected result of their action. For example, the Finder doesn’t warn people every time they throw away a file because deleting the file is the expected result.
- **When it makes sense, confirm that a significant action or task has completed.** For example, people appreciate getting feedback that confirms a successful Apple Pay transaction. It’s generally best to reserve this type of confirmation for activities that are sufficiently important — because people typically expect their action or task to succeed, they only need to know when it doesn’t.
- **Show people when a command can’t be carried out and help them understand why.** For example, if people request directions without specifying a destination, Maps tells them that it can’t provide directions to and from the same location.

## Material

Material has no inline message and (in Material 3) no banners page. The snackbar is its short message that does not
interrupt; the text field's error text is its in-place message. Banner values come from `banner.scss` only.

### Usage

- **Snackbar.** "Snackbars show short updates about app processes at the bottom of the screen", "inform users of a
  process that an app has performed or will perform", and "shouldn't interrupt the user experience. People can browse
  the page content without being required to interact with the snackbar."
- **Snackbar versus dialog.** Snackbars are low priority with an optional user action (they disappear automatically);
  dialogs are high priority and required: "Dialogs block app usage until the user takes a dialog action or exits".
  "Choose the right component based on the importance of the message."
- **Frequency**: only one snackbar at a time.
- **Text fields** show state (blank, with input, error) "visible at a glance", and "keep labels and error messages brief
  and easy to act on".
- **Banner**: no page. Tokens only.

### Anatomy

- Snackbar: container; supporting text; action (optional); close button or icon (optional). (The guidelines tab calls
  the fourth part a close button; the specs tab calls it an icon, an optional close affordance.)
- Text field: container, label, input, supporting text, character counter, leading and trailing icon, with a valid or
  error icon: "iconography can indicate both valid and invalid inputs, making error states clear for colorblind users".

### Variants and styles

- Snackbar configurations: single line; single line with action; two lines; two lines with action; two lines with a
  longer action (the action can go on a third line).
- Snackbar either "appear[s] temporarily (dismissive) or persist[s] until the user takes an action (non-dismissive)".
- Text field: filled and outlined. Error text replaces supporting text; supporting text and error text share one
  position.

### States

- Snackbar action and close icon: enabled, hovered, focused, pressed (ripple).
- Text field error states: enabled, focused, hovered, for empty and populated fields, in filled and outlined styles.

### Behaviour

- **Snackbar appearing and disappearing**: "Snackbars appear without warning, but they don't block users from
  interacting with page content." Without actions they can auto-dismiss after 4 to 10 seconds depending on platform
  ("avoid using auto-dismissing snackbars on web unless there's also inline feedback"). With actions they stay until the
  user acts or dismisses.
- **Consecutive snackbars** appear one at a time; an updated snackbar can immediately replace an outdated one. Do not
  stack them. Do not animate other components along with a snackbar.
- **Placement** (guidelines): at the bottom of the UI, in front of main content; nudged up to avoid a FAB or docked
  toolbar; not in front of navigation or frequently used touch targets; do not fully cover a focused element ("adjust
  the size of the snackbar to avoid blocking elements in focus"); span the full width only when no persistent navigation
  exists; above a FAB (not in front or behind); on medium and large windows scale horizontally, aim for a single line,
  ideal line length "between 40-60 characters"; left-aligned or centre-aligned if always in the same spot; not flush to
  one edge; not side by side.
- **Responsive**: compact windows expand vertically from 48 dp to 64 dp for one or two lines, with fixed distance from
  the leading, trailing and bottom edges.
- **Text field errors.** "Error messages are displayed below the text field as supporting text until fixed." For fields
  that validate content, "replace supporting text with error text. Swapping supporting text with error text prevents new
  lines of text from bumping content and changing the layout." Do not add error text in addition to supporting text.
  Long errors can wrap; "ensure padding between text fields is sufficient to prevent multi-lined errors from bumping
  layout content."
- **Supporting text** conveys extra information, ideally one line (may wrap), persistent or visible only on focus; a
  character or word counter shows used over limit, aligned to the trailing side.
- **Required fields**: an asterisk next to the label, explained in supporting text or by a single note at the start of
  the form; use the same colour for the asterisk as the required text if it has one; indicate all required fields.

### Best practices

- **Frequency**: only one snackbar at a time.
- **Actions**: "A snackbar can contain a single action. 'Dismiss' or 'cancel' actions are optional." An "Undo" action
  lets people amend choices (example "Email archived" with "Undo"). A dismiss action is unnecessary (caution) since
  the snackbar disappears on its own. Snackbars should not be the only way to reach a core use case.
- **Action style**: a single text button in coloured text to distinguish it from the label. "The text label shouldn't
  share the same color as the text button." "Don't use a filled or elevated button in a snackbar, as it draws too much
  attention." A long action can go on a third line.
- **Text label**: directly relates to the process; one line where possible; up to two lines on mobile (compact). "Avoid
  adding icons to snackbars. If your message needs an icon, consider using a different component such as a dialog."
  "Avoid using stylized text or inline links in snackbars... If your message needs a link, add a button instead, or use a
  different component."
- **Container**: rectangular, grey (inverse surface), completely opaque so text stays legible (slight transparency
  allowed if text is clearly legible); solid background with a shadow; do not significantly alter the shape; in wide
  layouts extend the container for longer text.
- **Contrast**: "Snackbars use a color intended to stand out against UI elements. Use the default color mapping."
- **Web, auto-dismiss**: information in an auto-dismissing snackbar must also be communicated inline or near the action
  (a Save button changes to "Saved" while a snackbar confirms), or the snackbar must have an action so it does not
  dismiss until acted on. "Snackbars with actions shouldn't auto-dismiss." Common acceptable durations are 4 to 10
  seconds; they must stay long enough to read.
- **Error text**: if one error is possible, describe how to avoid it; if several, describe how to avoid the most likely.
  It is "strongly recommended to show an error icon when the text field is in the error state", an important second visual
  indicator.
- **Outline contrast**: a text field's container outline has at least 3:1 contrast to the background.

### Do and don't

- Do: keep the snackbar to one line; use Undo for amending; show it in front of main content; extend wide for long text;
  adjust it so a focused element stays visible; swap error text for supporting text; show an error icon.
- Don't: add icons, stylised text or inline links; use a filled or elevated button for the action; share the label
  colour with the action; place it in front of navigation, behind or in front of a FAB, flush to one edge or side by
  side; stack snackbars; animate other components with it; let it hide a focused element; add error text on top of
  supporting text.

### Measurements

Snackbar (token file; the specs tab's table is drawn by script): single-line container height 48 px; two-line height
68 px; icon size 24 px; container shape `corner-extra-small` (4 px); elevation level 3 (6 px in `sys-elevation`);
supporting text body-medium (14 px / 20 px line); action label label-large (14 px / 20 px, medium weight, tracking
0.00625 rem). Compact: 48 to 64 dp tall. Wide: line length 40 to 60 characters.

Banner (`banner.scss`, no page): container `surface-container-low`, elevation level 1, shape `corner-none` (0 px); desktop
heights single line 52 px, two lines with image 72 px, three lines 90 px; mobile heights single line 54 px, two lines
112 px, two lines with image 120 px; supporting text `on-surface-variant`, body-medium (14 px / 20 px); image shape
`corner-full`, 40 px.

Text field supporting text (filled token file): supporting text body-small (12 px / 16 px line); top padding 4 dp;
padding between supporting text and character counter 16 dp; trailing icon 24 px.

### Accessibility

- **Snackbar use cases**: be alerted but not disrupted; move focus to an actionable snackbar; act using assistive tech.
- **Live region**: "On Android and web, use a live region with a polite (queued) announcement instead of an assertive
  announcement." iOS 17+ announces polite by default. A snackbar present at launch is announced after the page's title,
  without taking focus.
- **Focus**: "When a snackbar appears, announce the message but don't move focus." Don't trap focus. On web, a shortcut
  (for example Alt+G) should exist to move focus to snackbars with actions, and be documented. Focus returns to the
  element that triggered it or the next most logical element.
- **Keyboard**: Tab moves between interactive elements; Esc dismisses the snackbar when it has focus.
- **Text field errors**: "When there is an error, 'alert' is applied to the role and the error message to the text
  label." If both supporting and error text show, the label reads the supporting text first, then the error. An icon with
  no actionable role, such as an error icon, is labelled "Error". The character counter reads "Character count, 5/20".
  A required field's label includes the asterisk.
- Text field outline: 3:1 contrast.

### Tokens

Snackbar (`_md-comp-snackbar.scss`): container `inverse-surface`; supporting text `inverse-on-surface`, body-medium;
action label `inverse-primary`, label-large, state layers `inverse-primary` at hover 0.08, focus 0.12, pressed 0.12;
close icon `inverse-on-surface`, 24 px, state layers at the same opacities; shape `corner-extra-small` 4 px; elevation
level 3; heights 48 px (one line) and 68 px (two lines).

Banner (`_md-comp-banner.scss`): see Measurements above; supporting text colour `on-surface-variant`; no error or
status colour is defined (banners here are neutral).

Filled text field error tokens (`_md-comp-filled-text-field.scss`): `error` colour for the active indicator, label,
supporting text, trailing icon and caret in the error, focus and hover states; input text stays `on-surface`; supporting
text size body-small.

System tokens: `sys-shape` (corner-extra-small 4 px, corner-none 0, corner-full 9999 px), `sys-state` (0.08, 0.12, 0.12,
0.16), `sys-typescale` (body-medium 14/20 px, body-small 12/16 px, label-large 14/20 px), `sys-elevation` (levels 0 to 5:
0, 1, 3, 6, 8, 12), `sys-motion` (duration short1 50 ms to extra-long4 1000 ms).

### Do, don't and caution in full

Every Do, Don't and Caution caption on the tabs this note reads in full, word for word.

#### snackbar/guidelines (https://m3.material.io/components/snackbar/guidelines)

- Do: Keep the snackbar text label to one line long when possible
- Do: On mobile, the text label can be up to two lines long
- Caution: Avoid adding icons to snackbars. If your message needs an icon, consider using a different component such as a dialog.
- Don't: Avoid using stylized text or inline links in snackbars; they can add unwanted complexity. If your message needs a link, add a button instead, or use a different component.
- Don't: The text label shouldn’t share the same color as the text button
- Don't: Don’t use a filled or elevated button in a snackbar, as it draws too much attention
- Do: In wide layouts, extend the container width to accommodate longer text labels
- Caution: An app can apply slight transparency to the container background, as long as text remains clearly legible
- Don't: Avoid significantly altering the shape of a snackbar container
- Do: If an action is long, it can be displayed on a third line
- Do: To allow users to amend choices, display an "Undo" action
- Caution: A dismiss action is unnecessary, as snackbar disappears on their own by default
- Do: Place a snackbar in front of the main content
- Don't: Avoid placing snackbars in front of navigation components
- Do: Adjust the size of the snackbar to avoid blocking elements in focus
- Don't: Don’t let the snackbar fully cover elements in focus
- Don't: Don’t place a snackbar in front of a FAB
- Don't: Don’t place a snackbar behind a FAB
- Don't: Don’t place snackbars flush to one edge of the layout
- Don't: Don’t place consecutive snackbars side by side or next to one another
- Don't: Don’t stack snackbars on top of one another
- Don't: Don’t animate other components along with snackbar animations, such as the floating action button

## Where they agree

- An informational message must not interrupt: Apple (use an in-context alternative to an alert for information) and
  Material (snackbars "shouldn't interrupt the user experience").
- Reserve the interrupting component for important, actionable cases: Apple alerts, Material dialogs.
- Auto-dismissal is a problem for people who need more time: Apple's accessibility page ("prefer dismissing views with
  an explicit action") and Material's ("Snackbars with actions shouldn't auto-dismiss").
- Say what to do: Apple (alert titles that say what happened, why and in what context) and Material (error text
  "should describe how to avoid the error").
- Validate in place: Apple (verify as soon as people enter) and Material (error text under the field until fixed).
- Not colour alone: Apple (feedback in colour, text, sound, haptics) and Material (error icon "for colorblind users").

## Where they differ

- **Timing.** Material's snackbar is temporary (4 to 10 seconds) unless it has an action; an inline message is persistent.
  The system keeps its message until the cause is fixed (Apple's "passive status" and Material's "until fixed" for
  errors). Timing for toasts belongs to `messages` (the system toast time is 6000 ms, `--d-toast`).
- **Container.** Material's snackbar is a dark inverse-surface bar with a shadow (level 3) at the bottom; a banner is a
  surface-container-low panel at level 1. The system's inline message is a flat, tinted fill in the page with a 5 px cut
  corner; this system follows neither Material container.
- **Icons.** Material says to avoid icons in snackbars; this system requires one (status always icon plus word plus
  colour).
- **Links and buttons.** Material forbids inline links in snackbars and uses a text button; the system's inline message
  has one link at the end, as its action.
- **Live region.** Material uses polite announcements for snackbars and "alert" for a text field's error; the page's
  rule is `role="alert"` for danger and `role="status"` for the other tones. This note keeps the page's rule.
- **Corner.** Material: 4 px (snackbar), 0 (banner), but also a rounded banner image (`corner-full`). System: cut corners.
- **Close button.** Material's snackbar has an optional close icon; the page says an inline message has no close button.
  This note lets a result message carry one (row 25) and keeps a condition message without one.
- **Disabled required action.** Apple's "available only after people enter the data you require" versus a visible error
  summary on submit; this system uses both (row 34).
- **Text and token disagree.** The snackbar guidelines tab says compact snackbars expand from 48 dp to 64 dp; the token
  file gives 48 px (one line) and 68 px (two lines). Both are recorded; the tab is the current site.

## Pages read

Apple (JSON converted to Markdown):

- Alerts: https://developer.apple.com/design/human-interface-guidelines/alerts (read in full)
- Feedback: https://developer.apple.com/design/human-interface-guidelines/feedback (read in full)
- Entering data: https://developer.apple.com/design/human-interface-guidelines/entering-data (read in full; the validation, required-data and expansion-tooltip passages used)
- Accessibility (foundation page, searched for time-boxed elements and colour alone; passages quoted)

Material tabs (via r.jina.ai):

- Snackbar: overview, specs, guidelines, accessibility (read in full; the specs tab's token and measurement tables are drawn by script, so values come from the token file)
- Text fields: overview, accessibility (read in full); guidelines (read in full, the error text, supporting text, required indicator and error icon parts recorded); specs (read; error-state and supporting-text measurements recorded)
- Banners: no such page. https://m3.material.io/components/banners redirects to the home page; `banner.scss` used for token values only.

Material token files (read in full): `snackbar.scss`, `banner.scss`, `filled-text-field.scss` (error and supporting text tokens), and `sys-elevation.scss`, `sys-motion.scss`, `sys-shape.scss`, `sys-state.scss`, `sys-typescale.scss`.

The system today: `page("inline-message", ...)` (lines 762 to 835) with `_msg` in `design/guide/pages_components.py`; the `c-msg`
and `c-errsum` rules in `design/guide/tokens-components.css`; the error summary in use at `design/guide/pages_patterns.py` line 791.

Not stated by either source: an in-page error summary (rows 38 to 41 follow the system's own `c-errsum`); a coloured left
border (row 13 is recorded only so the page states the rule). The banner's heights are token values with no page text.

## For this system

| ID | Practice | Verdict | How, or why left | Source | Guide page |
|---|---|---|---|---|---|
| inline-message-01 | An inline message sits in the page next to what it is about, and says one thing about it | adopt | Page intro and Behaviour: top of the panel, above the table, under the group of fields | Apple feedback#Best practices (status near the items it describes) | inline-message |
| inline-message-02 | Use an inline message, not an alert, when the information is not critical, not blocking and needs no immediate decision | adopt | Usage "Use for" list; "Don't use for" sends one-off messages to `messages` | Apple alerts#Best practices; Apple feedback#Best practices | inline-message |
| inline-message-03 | Use an alert dialog only for critical, ideally actionable information that needs an answer now | adopt | Usage sends the reader to the popover-dialog page for the dialog | Apple alerts (intro, #Best practices) | popover-dialog |
| inline-message-04 | Use a toast for a short, low-priority update that needs no action and may go away; keep the message inline if it must stay | adapt | Material makes the snackbar low priority with an optional action; the toast is the `messages` pattern | Material snackbar/guidelines#Usage | messages |
| inline-message-05 | Never use an alert only to inform; put the information in context, in an inline message | adopt | This component is the in-context alternative | Apple alerts#Best practices | inline-message |
| inline-message-06 | Do not alert for common undoable actions, even destructive ones; alert only for an uncommon destructive action that cannot be undone | adopt | Alert rules belong with the dialog | Apple alerts#Best practices | popover-dialog |
| inline-message-07 | Do not show an alert at start; show cached or placeholder data with an inline message or a status label that describes the problem | adopt | e.g. "Sessions shown are from 10:05. The server is not reachable." | Apple alerts#Best practices | inline-message |
| inline-message-08 | Warn only about unexpected, irreversible data loss; do not warn when loss is the expected result | adopt | Message and dialog wording rule | Apple feedback#Best practices | popover-dialog |
| inline-message-09 | Confirm completion of a significant action with a success message where it happened; do not confirm every routine action | adopt | Variants: Success "An action here finished well" | Apple feedback#Best practices | inline-message |
| inline-message-10 | When a command cannot be carried out, say so and say why | adopt | A danger or warning message next to the command | Apple feedback#Best practices | inline-message |
| inline-message-11 | Four tones: info, success, warning, danger; each draws its status icon, a word-bearing sentence and its colour | adapt | Apple names status, success or failure, warning and correction; the page's four variants map to them. Icons are info, ok, warn and stop from the status-label page | Apple feedback (intro); Material text-fields/guidelines#Error icon | status-label |
| inline-message-12 | A message tone never shows by fill colour alone: the icon is always drawn and the text names the state | adopt | Do and don't (`x-noicon` pair); error icon "strongly recommended" becomes required | Apple color#Best practices; Material text-fields/guidelines#Error icon | status-label |
| inline-message-13 | Do not mark a message with a coloured left border as its highlight; the tone is shown by the icon, the word and the tinted fill | leave | Dawid's rule: no coloured left border as a highlight. Not in either source; recorded so the page states it | (neither source) | inline-message |
| inline-message-14 | Say what happened, then what to do; an error sentence is never only "Error" or an exit code | adopt | Do and don't "exit code 1"; the writing page owns the wording rule | Apple alerts#Content (title, "Error 329347"); Material text-fields/guidelines#Error text | writing |
| inline-message-15 | Wording is direct and neutral: no blame, no masking of severity | adopt | Message copy | Apple alerts#Content | writing |
| inline-message-16 | A complete-sentence message uses sentence case and ends with a full stop | adopt | Hero examples | Apple alerts#Content | writing |
| inline-message-17 | Keep the message short; add more text only if it adds value; one line where possible | adopt | Best practices | Apple alerts#Content; Material snackbar/guidelines#Text label | writing |
| inline-message-18 | Hold message text to a 40 to 60 character line measure, even in a wide container | adapt | Container fills its item's width; text is capped at about 60 characters per line | Material snackbar/guidelines#Responsive layout | inline-message |
| inline-message-19 | A message has at most one action; it is a link at the end of the first line, never a filled or elevated button | adapt | Material allows a single text button; here the action is the page's link, which says where it goes | Material snackbar/guidelines#Usage and #Action | inline-message |
| inline-message-20 | The action's text is not the colour of the message text; it reads as a link with weight 500 | adopt | `c-msg a` is weight 500; the link component owns the look | Material snackbar/guidelines#Action | link |
| inline-message-21 | The action says where it goes ("Open test log"), is not a bare "Dismiss", and makes sense read out alone | adopt | Page Accessibility last item | Apple alerts#Buttons; Material snackbar/guidelines#Action | writing |
| inline-message-22 | Do not use stylised text or several inline links inside the message text | adopt | Text is plain; the one link is separate at the end | Material snackbar/guidelines#Text label | inline-message |
| inline-message-23 | Do not explain what the action does; the message and link text are enough | adopt | Link text names the destination | Apple alerts#Content | writing |
| inline-message-24 | A message about a condition has no close button and stays until the cause is fixed | adopt | Behaviour section | Material text-fields/guidelines#Error text ("until fixed"); Apple feedback#Best practices | inline-message |
| inline-message-25 | A result message (success or info after an action) may carry a Dismiss icon button, named "Dismiss message", reached by Tab | adapt | Material's snackbar has an optional close icon (24 px); here only result messages get one, as an explicit action | Material snackbar/specs (close affordance); Apple accessibility (explicit action) | inline-message |
| inline-message-26 | A message never dismisses itself on a timer | adopt | Differs from toasts; the timer rule is the `messages` page | Apple accessibility#Cognitive; Material snackbar/accessibility | messages |
| inline-message-27 | A message that is replaced by newer information about the same cause updates in place; one message per cause | adapt | Material lets an updated snackbar replace an outdated one; here the same message changes its text | Material snackbar/guidelines#Consecutive snackbars | inline-message |
| inline-message-28 | Messages about different causes may sit together, each next to its own subject; do not stack several about one cause | adapt | Material allows one snackbar at a time; a page can hold several inline messages | Material snackbar/guidelines#Frequency | inline-message |
| inline-message-29 | Place the message beside its subject: the top of the panel, above the table, under the group of fields | adopt | Behaviour section | Apple feedback#Best practices | inline-message |
| inline-message-30 | A message never covers or pushes out a focused or actionable element; it sits in the page flow, not floating | adapt | Material tells snackbars not to hide a focused element; an inline message is in flow so it cannot | Material snackbar/guidelines#Placement | inline-message |
| inline-message-31 | An error on one field appears under that field in place of its supporting text, with the error icon; it never adds a line on top of supporting text | adapt | Material swaps supporting and error text so the layout does not move; the field page owns it | Material text-fields/guidelines#Error text | text-field |
| inline-message-32 | Field error text describes how to avoid the error; with several possible errors it describes the most likely | adopt | Text field page | Material text-fields/guidelines#Error text | text-field |
| inline-message-33 | Validate as people type or leave the field, and show the error at once, not after a long form | adopt | Form pattern | Apple entering-data#Best practices | text-field |
| inline-message-34 | Make clear which data is required before people proceed; a Continue button may wait for it, and a visible message says what is missing | adapt | Apple: make the button available only after required data; here an error summary also names the missing fields | Apple entering-data#Best practices | text-field |
| inline-message-35 | Long field errors wrap, with enough space between fields that a wrapped error does not bump the next one | adopt | Gap between fields allows two lines of 12 px error text | Material text-fields/guidelines#Error text | text-field |
| inline-message-36 | Mark a required field with an asterisk in its label and explain asterisks once at the top of the form or in supporting text | adopt | Form pattern | Material text-fields/guidelines#Required text indicator | text-field |
| inline-message-37 | Supporting text is one line where possible, persistent or only on focus; a counter shows used over limit, aligned to the trailing side | adopt | 4 dp top padding, 16 dp between supporting text and counter, 12 px text | Material text-fields/guidelines#Supporting text | text-field |
| inline-message-38 | A form with errors on submit shows an error summary at the top, one line per error, each linking to its field | adapt | The system's `c-errsum` has an icon heading ("Fix 2 fields to start the fleet") and a list; neither source gives a summary, so this follows the system's own control | System `c-errsum`; Apple entering-data#Best practices (feedback as soon as detected) | inline-message |
| inline-message-39 | The summary heading says how many fields to fix and what for; each list item names the field and the problem, and links to that field | adopt | The `c-errsum` `b` heading and `ul` | System `c-errsum` | inline-message |
| inline-message-40 | On submit with errors, move focus to the summary (it has `tabindex="-1"`), and each link moves focus to its field | adopt | The summary carries `role="alert"` | System `c-errsum` (form pattern) | accessibility |
| inline-message-41 | When the error is fixed, the line leaves the summary and its field message goes; when none are left the summary goes | adopt | Same "stays until fixed" rule | Material text-fields/guidelines#Error text | inline-message |
| inline-message-42 | A message that appears after the page has loaded is announced: `role="alert"` (assertive) for danger, `role="status"` (polite) for info, success and warning | adapt | Material snackbars use polite announcements; its text-field errors use `alert`; the system takes `alert` for danger only | Material snackbar/accessibility#Labeling elements; Material text-fields/accessibility | accessibility |
| inline-message-43 | A message present when the page loads has no live role; it is plain content read in order | adopt | Page Accessibility first item | Material snackbar/accessibility (a launch message is announced after the page title, without focus) | accessibility |
| inline-message-44 | Announcing a message never moves focus, except the error summary on submit; a message never traps focus | adapt | Material: announce, do not move focus, do not trap; the summary is the one exception | Material snackbar/accessibility#Focus | accessibility |
| inline-message-45 | The icon is hidden from screen readers (`aria-hidden`); the sentence says the state in words | adapt | Material labels a non-actionable error icon "Error"; here the text carries the state, so the icon is decorative | Material text-fields/accessibility#Labeling elements | inline-message |
| inline-message-46 | An error message in a field is read with the supporting text first, then the error text | adopt | Field page | Material text-fields/accessibility | text-field |
| inline-message-47 | Tab moves between the link and any Dismiss button; Escape does not close an in-flow message | adapt | Material: Esc dismisses a focused snackbar; an in-flow message is not a floating layer | Material snackbar/accessibility#Keyboard navigation | inline-message |
| inline-message-48 | Do not use colour alone to say a message is a problem: danger shows the stop icon and a sentence as well as the red fill | adopt | Page Do and don't | Apple accessibility#Vision; Apple feedback | status-label |
| inline-message-49 | The fill is decoration; meaning rests on the icon, the word and the text, so the fill does not need a 3:1 contrast against the page | adapt | Material asks outlines to reach 3:1; the tints are 1.2:1 or less, so the icon and the 14 px text carry it | Material text-fields/accessibility#Interaction & style | inline-message |
| inline-message-50 | Message text is 14 px `--text` (about 15.6:1 or better on every tint); the icon colour is at least 4.5:1 on its tint | adopt | `--type-body`; icon colours on tints measure 4.73 to 5.71 | Apple accessibility#Vision | colour |
| inline-message-51 | A message container is opaque with no shadow; it is flat in the page | adapt | Material's snackbar is opaque with a level 3 shadow; a banner is level 1; an in-flow message sits at the page level | Material snackbar/guidelines#Container; Material banner tokens | elevation |
| inline-message-52 | Message corner is a 5 px cut at top left and bottom right (`--cut-s`), never rounded | adapt | Material uses 4 px radius (snackbar) and 0 (banner) | Material snackbar tokens; Material banner tokens | shape |
| inline-message-53 | No rounded image or circular avatar in a message | leave | Dawid's rule: no pills or fully rounded shapes (Material banner image shape is `corner-full`, 40 px) | Material banner tokens | inline-message |
| inline-message-54 | Draw a message as a dark inverse-surface bar | leave | Dawid's rule: status always icon plus word plus colour; Material's grey container carries no tone and its guidance bans icons, so a status could not be shown | Material snackbar/specs#Color | inline-message |
| inline-message-55 | Drop the icon from a message because Material bans icons in snackbars | leave | Dawid's rule: status always icon plus word plus colour (Material: "Avoid adding icons to snackbars") | Material snackbar/guidelines#Text label | inline-message |
| inline-message-56 | Padding 10 px top and bottom, 12 px sides; icon 16 px aligned to the first line; 8 px between icon, text and link; icon starts 2 px below the text top | adopt | Page Specs: `--pad-msg-y`, `--s3`, `--size-icon`, `--s2` | System `c-msg` | inline-message |
| inline-message-57 | A message fills the width of the item it is about; it has no fixed height and grows with its text | adapt | Material fixes snackbars at 48 or 68 px and banners at 52, 72 or 90 px on desktop; here height follows content | Material snackbar tokens; Material banner tokens | inline-message |
| inline-message-58 | A toast's text stays to one line where possible, shows at the bottom in front of the content, never hides a focused element, and one toast shows at a time | adopt | Placement and timing belong to the messages page | Material snackbar/guidelines#Placement, #Behavior | messages |
| inline-message-59 | A toast that auto-dismisses repeats its information inline or has an action so it stays (Save becomes "Saved") | adopt | Inline message or label change; toast time is `--d-toast` | Material snackbar/accessibility#Accessibility requirements on web | messages |
| inline-message-60 | A toast with an action does not auto-dismiss; one without may, after a time long enough to read | adopt | 6000 ms (`--d-toast`) sits in Material's 4 to 10 s range | Material snackbar/guidelines#Behavior | messages |
| inline-message-61 | A toast gets a keyboard shortcut to move focus to it when it has an action, documented in help | adopt | Material suggests Alt+G; the messages page chooses the key | Material snackbar/accessibility#Focus | messages |
| inline-message-62 | Alert dialogs: a title that describes the situation in at most two lines, up to three buttons, verb titles of one or two words, Cancel for cancel, destructive style only for unintended destruction, Escape closes | adopt | Dialog behaviour is the popover-dialog page | Apple alerts#Content, #Buttons | popover-dialog |
| inline-message-63 | The macOS caution symbol is used sparingly, and not on actions that only overwrite or remove data | adapt | The warning icon marks a warning tone only, never a routine save | Apple alerts#macOS | status-label |
| inline-message-64 | Keep the "do not show again" checkbox, Help button and accessory view for the dialog; an inline message does not carry them | adapt | Dialog features, not message features | Apple alerts#macOS | popover-dialog |
| inline-message-65 | A button-like action is not placed under an alert title explaining itself ("Choose X"); use the exact title only when guidance is needed | adopt | Dialog wording | Apple alerts#Content | writing |
| inline-message-66 | Feedback comes in more than one form: icon, words and colour, so it works on a screen reader and for a colour-blind reader | adapt | Apple lists colour, text, sound and haptics; the desktop uses icon, word, colour | Apple feedback#Best practices | accessibility |
| inline-message-67 | A message at the top of a panel or page does the job of a banner: it is an inline message in that region, not a separate banner component | adapt | Material 3 has no banners page; `banner.scss` gives a surface-container-low panel at level 1 and 0 corner; treated as a panel message | Material banner tokens | inline-message |
| inline-message-68 | Right-to-left mirroring, bottom-of-screen FAB avoidance and compact (phone) heights of 48 to 64 dp | leave | outside the desktop-only scope: phone layouts and FABs | Material snackbar/guidelines#Placement, #Responsive layout | messages |
