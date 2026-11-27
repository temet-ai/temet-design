---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# Popover and dialog: reference note

Guide page: `popover-dialog` (patterns). Surfaces that open above the page for a short task: a popover beside the control that opened it, a dialog in the middle of the window over a scrim that holds the page until it closes, and an alert dialog that confirms a destructive or important choice.

## Sources read

| Source | Page | URL |
|---|---|---|
| Apple | Popovers | https://developer.apple.com/design/human-interface-guidelines/popovers |
| Apple | Sheets | https://developer.apple.com/design/human-interface-guidelines/sheets |
| Apple | Alerts | https://developer.apple.com/design/human-interface-guidelines/alerts |
| Apple | Modality | https://developer.apple.com/design/human-interface-guidelines/modality |
| Apple | Panels | https://developer.apple.com/design/human-interface-guidelines/panels |
| Apple | Action sheets | https://developer.apple.com/design/human-interface-guidelines/action-sheets |
| Material 3 | Dialogs: overview | https://m3.material.io/components/dialogs/overview |
| Material 3 | Dialogs: specs | https://m3.material.io/components/dialogs/specs |
| Material 3 | Dialogs: guidelines | https://m3.material.io/components/dialogs/guidelines |
| Material 3 | Dialogs: accessibility | https://m3.material.io/components/dialogs/accessibility |
| Material 3 | Side sheets: overview | https://m3.material.io/components/side-sheets/overview |
| Material 3 | Side sheets: specs | https://m3.material.io/components/side-sheets/specs |
| Material 3 | Side sheets: guidelines | https://m3.material.io/components/side-sheets/guidelines |
| Material 3 | Side sheets: accessibility | https://m3.material.io/components/side-sheets/accessibility |
| Material 3 | Bottom sheets: overview | https://m3.material.io/components/bottom-sheets/overview |
| Material 3 | Bottom sheets: guidelines | https://m3.material.io/components/bottom-sheets/guidelines |
| Material 3 | Tooltips: guidelines (rich tooltips) | https://m3.material.io/components/tooltips/guidelines |

The alerts page is written here in full; messages.md keeps its rules on when not to use an alert.

## Apple

### Popovers (https://developer.apple.com/design/human-interface-guidelines/popovers)

A popover is a transient view that appears above other content when people click a control or interactive area.

Best practices:
- **Use a popover to expose a small amount of information or functionality.** It disappears after people interact with it, so limit it to a few related tasks (a calendar event popover changes date, time or calendar, then goes away and people keep reviewing the calendar).
- **Consider popovers when you want more room for content.** Sidebars and panels take a lot of space; content needed only for a moment can go in a popover.
- **Position popovers appropriately.** The arrow points as directly as possible to the element that revealed it. Ideally the popover covers neither that element nor essential content people need while using it.
- **Use a Close button for confirmation and guidance only.** Cancel or Done is worth having when it adds clarity, such as exiting with or without saving. Otherwise a popover closes on a click outside it or on choosing an item in it. If several selections are possible, it stays open until people dismiss it or click outside.
- **Always save work when automatically closing a nonmodal popover.** People can close it by accident with a click outside; discard work only on an explicit Cancel.
- **Show one popover at a time.** Several clutter and confuse. Never a cascade or hierarchy of popovers where one comes out of another. To show a new one, close the open one first.
- **Don't show another view over a popover.** Nothing displays on top of a popover except an alert.
- **When possible, let people close one popover and open another with a single click.** Especially when several bar buttons each open a popover.
- **Avoid making a popover too big.** Only big enough for its contents and to point at where it came from; the system may adjust the size to fit.
- **Provide a smooth transition when changing the size of a popover.** For condensed and expanded views of the same content, animate the size change so it does not look like a new popover replaced the old one.
- **Avoid using the word "popover" in help documentation.** Name the task or selection instead ("Select the Show button", not "...at the bottom of the popover").
- **Avoid using a popover to show a warning.** People can miss or accidentally close it; use an alert.

Platform considerations: none extra for visionOS; not in tvOS or watchOS.
- iOS, iPadOS: avoid popovers in compact views; use a sheet there (phone scope).
- macOS (in full): a popover can be made detachable; dragging it turns it into a separate panel that stays on screen while people work on other content. Figure tabs: attached popover (Calendar event popover pointing at the event) and detached popover (the same popover standing beside it). **Consider letting people detach a popover**, so it stays visible while they look at other information. **Make minimal appearance changes to a detached popover**, so the panel still looks like the popover and people keep their context.

### Sheets (https://developer.apple.com/design/human-interface-guidelines/sheets)

A sheet helps people do a scoped task closely related to the current context: requesting specific information or a simple task completed before returning to the parent view (attaching a file, choosing where to save). On the Mac, the sheet is this system's dialog.

Anatomy:
- In macOS, tvOS, visionOS and watchOS a sheet is always modal: people cannot use the parent view until they dismiss it. In iOS and iPadOS it can be nonmodal (the Notes format sheet changes the selected text while staying open; two screenshots show this).
- Common buttons: **Cancel** (or Close) dismisses without saving, common to most sheets; **Done** dismisses after completing a task or explicitly saving; **Back** goes to a previous step in a multi-step flow, and does not dismiss the sheet. Placement varies per platform.

Best practices:
- **For complex or prolonged flows, consider alternatives to sheets.** On the Mac, open a new window or full-screen mode instead (a self-contained task such as editing a document works well in its own window; full screen suits media). iOS full-screen modal, visionOS Full Space are the other platforms' versions.
- **Display only one sheet at a time from the main interface.** Closing a sheet should return people to the parent view. If something in a sheet needs another sheet, close the first before showing the second; you may show the first again after the second closes.
- **Use a nonmodal view for supplementary items that affect the main task in the parent view**: a panel in macOS, a split view in visionOS, a nonmodal sheet in iOS.
- **Provide an alternative to the Done button.** Always pair Done with Cancel (or Back, to move to a previous step). Done alone implies finishing is the only way out. Figures: Don't, a sheet with Done alone at top right; Do, Cancel at top left and Done at top right.
- Avoid showing Cancel, Done and Back together. Figure, Don't: Back at top left with Cancel and Done together at top right.

Platform considerations: none extra for tvOS.
- iOS, iPadOS: Cancel on the leading edge of the top toolbar, Done on the trailing edge; multi-step flow tabs (first step Cancel + inactive Done; later steps Back + inactive Done; final step Back + Done); resizable sheets, grabber, large and medium detents, swipe to dismiss with an action sheet to confirm unsaved changes, page and form sheet styles on iPad (phone and tablet scope; the multi-step button placement bears on a desktop dialog only as the Back/Cancel/Done pairing above).
- macOS (in full): a sheet is a card-like view with rounded corners that floats on its parent window. The parent window is dimmed while the sheet is open, signalling that it cannot be used until the sheet is dismissed; people still expect to use other app windows. Screenshot: the What's New in Notes sheet centred on a dimmed Notes document.
  - **Present a sheet in a reasonable default size.** People don't generally expect to resize sheets, so pick a size that fits the content; where people want a clearer view of the content, supporting resizing is a good idea.
  - **Let people interact with other app windows without first dismissing a sheet.** When a sheet opens, bring its parent window to the front (and a document window's modeless panels); let people bring other windows forward before dismissing it.
  - **Use a panel instead of a sheet if people need to repeatedly give input and observe results**, such as find and replace one at a time.
- visionOS: sheet floats in front of and dims its window; centre it rather than rising from the bottom edge; default size that keeps context, avoid covering most of the window (headset scope; the "do not cover most of the window" point is the same as the size rule above).
- watchOS: full-screen semitransparent sheet; use only for a custom title or content; keep brief and occasional, not for navigation; prefer symbols over labels that look like a back button or page title (Don't figures: custom Back button, a "Page title" button; Do: default Cancel) (watch scope).

### Alerts (https://developer.apple.com/design/human-interface-guidelines/alerts)

An alert gives people critical information they need right away: telling them about a problem, warning when an action might destroy data, confirming a purchase or another important action they started. This system's alert dialog.

Best practices (see messages.md for how these bear on messages):
- **Use alerts sparingly.** Each interrupts the task, so each offers only essential information and useful actions.
- **Avoid using an alert merely to provide information.** Informative but not actionable interruptions are unwelcome; show it in context instead (Mail shows an indicator when the server is unavailable, which people can choose to learn more about).
- **Avoid alerts for common, undoable actions, even destructive ones.** No alert each time people delete an email or file: they meant to and can undo. Do alert for an uncommon destructive action that cannot be undone, in case it was an accident.
- **Avoid showing an alert when your app starts.** Make new or important information discoverable; for a startup problem such as no network, show cached or placeholder data with a nonintrusive label that describes the problem.

Anatomy: an alert is a modal view that looks different per platform (figure tabs for iOS, macOS, tvOS, visionOS, watchOS; the macOS one sits in the middle of the screen).

Content:
- All platforms: a title, optional informative text, up to three buttons. iOS, iPadOS, macOS, visionOS can add a text field; macOS and visionOS an icon and an accessory view; macOS a suppression checkbox and a Help button.
- **In all alert copy, be direct, and use a neutral, approachable tone.** Don't be oblique or accusatory or mask how serious it is.
- **Write a title that clearly and succinctly describes the situation.** Complete and specific without being verbose: what happened, in what context, why. Not "Error" or "Error 329347 occurred"; not so long it wraps past two lines. A sentence title takes sentence case and ending punctuation; a fragment takes title case and none.
- **Include informative text only if it adds value.** As short as possible, complete sentences, sentence case, punctuation.
- **Avoid explaining alert buttons.** Clear text and button titles need no explanation; if guidance is needed, use "choose" and the button's exact title without quotes.
- **Include a text field only if you need people's input to resolve the situation**, such as a secure field for a password.

Buttons:
- **Create succinct, logical button titles.** One or two words describing the result, verbs that relate to the alert text ("View All", "Reply", "Ignore"). "OK" only for acceptance in informational alerts; avoid "Yes" and "No". Always "Cancel" for the button that cancels. Title case, no ending punctuation.
- **Avoid OK as the default button title unless the alert is purely informational.** "OK" is ambiguous; "Erase", "Convert", "Clear", "Delete" say what happens.
- **Place buttons where people expect.** The most likely button on the trailing side of a row or at the top of a stack. The default button always trailing (or top). Cancel typically leading (or bottom).
- **Use the destructive style for a button that performs a destructive action people didn't deliberately choose.** When people chose the destructive action (Empty Trash), the confirming button is not styled destructive, because it does what they meant and pressing Return is convenient. Style it destructive when it could do something they didn't intend.
- **If there's a destructive action, include a Cancel button** as a clear, safe way out, always titled "Cancel". Don't make Cancel the default. To make people read rather than press Return, make no button the default. A single button that is also the default is Done, not Cancel.
- **Provide alternative ways to cancel an alert when it makes sense**: Escape or Command-Period on a keyboard (iOS, iPadOS, macOS, visionOS); Home Screen (iOS); Menu on the remote (tvOS).

Platform considerations: none extra for tvOS or watchOS.
- iOS, iPadOS: use an action sheet, not an alert, for choices related to an intentional action (Mail cancel: delete, save draft, keep editing); avoid an alert that scrolls, by short titles and a brief message only when needed. Both bear on desktop dialogs as written.
- macOS (in full): the app icon shows in an alert automatically; you may supply another icon or symbol. You may let people suppress repeats of the same alert, append a custom accessory view for extra information, and add a Help button that opens help. **Use a caution symbol sparingly.** Overuse weakens it; use it only when extra attention is needed, such as an action that might lose data unexpectedly; not for tasks whose only purpose is to overwrite or remove data, such as save or empty trash.
- visionOS: alert in front of the window, anchored to it, centred in a Full Space; accessory view max 154 pt high with a 16 pt corner radius (headset scope).

### Modality (https://developer.apple.com/design/human-interface-guidelines/modality)

Modality presents content in a separate mode that prevents interaction with the parent view and needs an explicit action to dismiss. It can: make sure people get critical information and act on it; give options to confirm or modify their latest action; help with a distinct, narrow task without losing context; give an immersive experience or concentration on a complex task. Components: alerts everywhere; sheets, popovers, confirmation dialogs or action sheets, activity views; on the Mac also a separate window. Full-screen modal for media or multistep editing; nonmodal full screen exists too.

Best practices:
- **Present content modally only when there's a clear benefit.** It takes people out of context and needs an action to dismiss.
- **Keep modal tasks simple, short, and streamlined.** Too complex and people lose track of the task they suspended, especially when the modal view hides it.
- **Avoid a modal experience that feels like an app within your app.** A hierarchy of views inside makes people forget how to get back. If subviews are needed, give one path through them and no buttons that look like the dismiss button.
- **Consider a full-screen modal style for in-depth content or a complex task** (video, photos, camera, marking up a document, editing a photo); it minimises distraction.
- **Always give people an obvious way to dismiss a modal view.** Follow platform conventions: in macOS people expect a button in the main content view.
- **When necessary, get confirmation before closing a modal view to avoid data loss.** Whether by gesture or button, if closing could lose user content, explain and give ways to resolve it (for example a save option).
- **Make it easy to identify a modal view's task.** A title naming the task, or text describing it, helps people keep their place.
- **Let people dismiss a modal view before presenting another one.** Several visible modal views clutter and add load, worst when one hides another. An alert may appear on top of everything, including other modal views, but never more than one alert at once.

Platform considerations: none extra on any platform.

### Panels (https://developer.apple.com/design/human-interface-guidelines/panels)

In macOS a panel floats above other windows with supplementary controls, options or information for the active window or selection. Less prominent than a main window; can take a dark translucent HUD style. On other platforms use a modal view instead. (macOS only; not in iOS, iPadOS, tvOS, visionOS, watchOS.) In this system the nonmodal counterpart is the side pane of app-shell, not a floating window.

Best practices:
- **Use a panel for quick access to important controls or information about the content people are working with**, such as settings for the selected item.
- **Consider a panel for inspector functionality.** An inspector shows the selected item's details and updates when the selection changes. An Info window keeps the same contents when the selection changes; use a regular window for that. A split view pane can also hold an inspector.
- **Prefer simple adjustment controls in a panel.** Avoid controls that need typing or selecting items to act on (multiple steps); prefer sliders and steppers for direct control.
- **Write a brief title that describes the panel's purpose.** It floats, so it needs a title bar to be moved. A noun or noun phrase in title case ("Fonts", "Colors", "Inspector").
- **Show and hide panels appropriately.** When the app becomes active, bring all its open panels to the front; hide them when it is inactive.
- **Avoid including panels in the Window menu's documents list.** Show and hide commands may go in the Window menu.
- **In general, avoid making a panel's minimize button available.**
- **Refer to panels by title.** Menus: "Show Fonts", "Show Inspector", without the word "panel". Help: by title, or title plus "window" ("Fonts window").

HUD-style panels: darker and translucent, for media-heavy or immersive apps (QuickTime inspector screenshot).
- **Prefer standard panels.** Use a HUD only in a media app, when a standard panel would hide essential content, and when no controls are needed (most system controls don't match a HUD; the disclosure triangle is the exception).
- **Maintain one panel style when your app switches modes.**
- **Use color sparingly in HUDs**; small amounts of high-contrast colour for important information.
- **Keep HUDs small**; never hide the content they adjust or compete with it.

### Action sheets (https://developer.apple.com/design/human-interface-guidelines/action-sheets)

A modal view with choices related to an action people started. On the desktop its counterpart is an alert dialog with more than one non-cancel choice.

Best practices:
- **Use an action sheet, not an alert, to offer choices related to an intentional action.** Mail cancel: delete draft or save draft (two screenshots, the compose view and the sheet open). An alert confirms or cancels but offers no other choices, and an alert is usually unexpected, about a problem or a change.
- **Use action sheets sparingly.** They interrupt.
- **Keep titles short enough for a single line**; long titles are slow to read and may truncate or scroll.
- **Provide a message only if necessary.** The title plus context usually suffices.
- **If necessary, provide a Cancel button that lets people reject an action that might destroy data.** Cancel at the bottom (upper left on watch).
- **Make destructive choices visually prominent.** Destructive style, placed at the top where they are most noticeable.

Platform considerations: none extra for macOS or tvOS; not in visionOS.
- iOS, iPadOS: an action sheet, not a menu, for choices related to an action (people expect a menu only when they choose to reveal it); avoid an action sheet that scrolls (more buttons take longer; scrolling risks a mis-tap).
- watchOS: title, optional message, Cancel and other buttons; styles Default, Destructive, Cancel; no more than four buttons including Cancel (watch scope; the button roles default, destructive and cancel apply to any confirming dialog).

## Material 3

### Dialogs: overview (https://m3.material.io/components/dialogs/overview)

Layout: bullet summary, one numbered figure, availability table, differences from M2.

- Use dialogs to make sure people act on information. Two variants: basic (urgent information, details or actions; alerts, quick selection, confirmation) and full-screen (fills the screen; a series of tasks, such as creating a calendar entry). Figure numbers 1 basic, 2 full-screen.
- Dedicated to completing a single task; can show information relevant to it; commonly used to confirm high-risk actions such as deleting progress.
- Differences from M2: colour mappings and dynamic colour; more padding for a larger corner radius and title; option to custom-position a basic dialog; larger corner radius; larger, darker headline.

### Dialogs: specs (https://m3.material.io/components/dialogs/specs)

Layout: per variant, a numbered anatomy figure, a colour-role figure and a measurements table.

Basic dialog anatomy: 1 container, 2 icon (optional), 3 headline (optional), 4 supporting text, 5 divider (optional), 6 button label text, 7 scrim.
Colour roles: 1 surface container high (container), 2 secondary (icon), 3 on surface (headline), 4 on surface variant (supporting text), 5 primary (button labels), 6 scrim.
Measurements: container shape 28dp corner radius; height dynamic; width min 280dp, max 560dp; divider 1dp; icon 24dp; aligned centre with icon, start without; padding 24dp on all four sides; 8dp between buttons; 16dp title to body; 16dp icon to title; 24dp body to actions.

Full-screen dialog anatomy: 1 container, 2 header, 3 icon (close affordance), 4 headline (optional), 5 text button, 6 divider (optional).
Colour roles: 1 surface container high, 2 on surface, 3 on surface, 4 primary, 5 on surface variant.
Measurements: corner 0dp; height dynamic; width container width, max 560dp; header 56dp high and full width; headline start-aligned; divider 1dp; close icon 24dp; bottom action bar 56dp high, full width; 24dp top, left, right padding; 8dp between elements.

### Dialogs: guidelines (https://m3.material.io/components/dialogs/guidelines)

Layout: usage with a do/don't pair and a comparison table, anatomy per variant, then sections per part (container and scrim, headline, buttons) with do/don't and caution figures, the two variants, adaptive design, behaviour.

Usage:
- A dialog is a modal window in front of app content giving critical information or asking for a decision. It disables all app functionality while open and stays until confirmed, dismissed or a required action is taken.
- Dialogs are purposefully interruptive, so use them sparingly. A less disruptive alternative is a dropdown menu.
- Do: use dialogs for prompts that block normal operation and for critical information needing a specific task, decision or acknowledgement. Don't: use dialogs for low- or medium-priority information; use a snackbar, which can be dismissed or disappear on its own.
- Similar components: choose by importance. Snackbar: low importance, action optional, may have no button, can disappear on its own. Dialog: high importance, action required, blocks main content until an action is confirmed.

Anatomy: basic (7 parts as in specs) and full-screen (1 container, 2 header region, 3 close icon, 4 headline optional, 5 button label text, 6 divider optional).

Container and scrim: the container sits above other elements and holds headline, text, buttons and list items. Surfaces behind are scrimmed with a temporary overlay to focus attention (figure: basic dialog over a scrim).

Headline (optional):
- The purpose is told by the headline and the buttons. Headlines contain a brief, clear statement or question; avoid apologies ("Sorry for the interruption"), alarm ("Warning!") or ambiguity ("Are you sure?").
- Do: "Use location service?" poses a specific question, says what is involved and gives clear actions. Don't: "Are you sure?", an ambiguous question.
- Always succinct; can wrap to a second line, and can be truncated. In full-screen dialogs, long or variable headlines (translations) go in the content area, not the app bar. Caution: a long headline truncated in the full-screen app bar may be misunderstood. Do: shorten app bar text and put the longer headline in the content area.

Buttons:
- Actions are mostly buttons that confirm, dismiss or acknowledge. Aligned to the trailing edge; the confirming button is always closest to the edge. Right-to-left languages mirror this.
- Do: disable the confirming action until a required choice is made; dismissive actions are never disabled. Don't: place the dismissive action to the right of the confirming one; it goes to the left.
- Do: a single action only if it is an acknowledgement ("OK"). Don't: "Cancel" and "Got it" when no clear action is proposed; Cancel makes no sense there.
- At most two actions: one alone is an acknowledgement; two are one confirming and one dismissing.
- Do: two text buttons side by side ("Disagree", "Agree"). Caution: stacked buttons fit longer text but take more room; the confirming action goes above the dismissive.
- A third action such as "Learn more" is not recommended: it takes people away and leaves the task unfinished. Use an inline expansion for more information, or give extensive information before the dialog. Caution figure: Learn more, Disagree, Agree; Learn more leaves the dialog in an indeterminate state.

Basic dialog: interrupts with urgent information, details or actions; alerts, quick selection, confirmation. Figures: it needs an action before it closes; it can confirm a choice before committing. Most often alerts or lists, but can hold lists, date pickers and time pickers (date picker dialog: pick a date then OK; time picker: move the hand then OK).

Full-screen dialog (compact breakpoints only, under 600dp; for medium and expanded use a basic dialog):
- Fills the screen; a series of tasks (calendar entry with title, date, location, time). The only dialogs other dialogs can appear over. Container transform from a FAB.
- Closed without saving: a basic dialog appears in front to confirm discarding.
- Use for: components that need keyboard input such as form fields; changes not saved instantly; components that open further dialogs.
- Saving selections: "Save" saves; the close icon or a dismissive action (Cancel, Back) closes.
- Confirmation: the confirming action says what happens next ("Send", "Create"), not "Done", "OK" or "Close". Only trigger an extra basic dialog if the action fails. Don't disable the confirming button. Do: a Create button is clear that the event will be created. Don't: trigger a basic dialog when the confirming action is chosen.
- Dismissing: a basic dialog confirms discarding unsaved changes. Do: a basic dialog with keep editing or discard. Don't: use the confirming action to dismiss.
- Error messages: errors about fields appear inline where they occur (text fields have built-in error text; checkboxes and radios need messages added next to them). General errors such as a network failure on save appear in a basic dialog when the confirming action fails. Errors say briefly what caused them and how to fix it; show all errors at once so people fix everything before trying again. Do: inline field errors in a full-screen dialog. Caution: errors unrelated to fields may go in a basic dialog (entries not saved because of a connection issue).
- Dialog windows: a full-screen dialog resets perceived elevation so simple menus or dialogs can appear above it.
- Navigation: the close "X" icon button is the only navigation in its app bar.

Adaptive design: variants can swap by breakpoint (full-screen on phone, basic on tablet; figure 1 and 2). Medium: basic dialogs centred by default; position can be overridden for ergonomics (figure: custom on the right side). Expanded (desktop): modal windows above a scrim, putting the dialog at the front of attention (figure: desktop dialog). Basic dialogs can be custom-positioned anywhere on large screens within a 56dp margin from the screen edges.

Behaviour:
- Appearing: dialogs appear without warning and stop the current task; use sparingly, as not every choice warrants interruption. Enter and exit transition pattern.
- Position: dialogs keep focus until dismissed or an action is taken. They are never obscured by other elements or partly off screen, except full-screen dialogs (figure: basic dialog covering a full-screen dialog).
- Scrolling: most dialog content avoids scrolling. When it must scroll, the title is pinned at the top and the buttons at the bottom, so the selection stays visible with them. Dialogs don't scroll with the background.

### Dialogs: accessibility (https://m3.material.io/components/dialogs/accessibility)

Layout: use cases, interaction and style with do/don't and caution figures, initial focus figures, keyboard table, labelling figures.

- Use cases: with assistive technology people can open and close a dialog, give and submit inputs (text field, selectable list), and scroll to all its content when it overflows.
- Use sparingly: dialogs interrupt the flow for screen-reader users too; only for critical information; less critical information goes in the flow of content. Do: non-critical information in other UI within the flow (an inline tooltip). Don't: non-critical information in a dialog.
- 200% text size: choose concise strings to avoid excessive wrapping or truncation. On Android, headlines fit within four lines at 200%; if truncated, give a one-tap way to the full content. Caution figure: at 200% the dialog wraps repeatedly and covers most of the screen.
- Elements inside follow their own guidelines (1 text fields, 2 typography, 3 buttons).
- Initial focus: lands on the first interactive element when the dialog appears. Tab moves through the interactive elements in a cycle; Shift+Tab the other way; Space or Enter commits the focused element (figures on a "Permanently delete?" dialog).
- Keyboard: Tab to the next element, or the first after the last; Shift+Tab to the previous, or the last from the first; Space or Enter triggers the focused element; Escape closes the dialog.
- Labelling: the accessible label is the dialog's title. On web, basic dialogs have the alert dialog role (figure: "Set up traffic updates?" labelled with that title, role Alert Dialog). Elements inside are labelled per their own guidelines (figure: "New event" with a Save button and a field, each labelled).

### Side sheets: overview (https://m3.material.io/components/side-sheets/overview)

Layout: bullet summary, numbered variant figure, availability (empty), differences from M2.

- Side sheets give optional content and actions without interrupting the main content. Variants: standard (does not block the primary content; medium and expanded sizes, tablet and desktop) and modal (in front of content, disables everything else until confirmed, dismissed or a required action is taken; often compact sizes). People can move to another region within the sheet; a back icon can provide navigation.
- Differences from M2: RTL support with a left side sheet; colour mappings; modal side sheets have a 16dp corner radius.

### Side sheets: specs (https://m3.material.io/components/side-sheets/specs)

Layout: per variant, numbered anatomy, colour roles, measurement table.

- Standard: 1 divider (optional), 2 headline, 3 container, 4 close icon button. Colour: 1 outline variant, 2 on surface variant, 3 surface, 4 on surface variant. Measurements: 24dp start/end padding; 12dp between top elements; bottom actions 72dp high, 16dp top and 24dp bottom padding, aligned left; max width 400dp; 16dp margins when detached.
- Modal: 1 back icon button (optional), 2 headline, 3 container, 4 close icon button, 5 divider (optional), 6 action buttons (optional), 7 scrim. Colour: 1 and 2 on surface variant, 3 surface container low, 4 on surface variant. Measurements: as standard, plus 16dp start padding with an icon.

### Side sheets: guidelines (https://m3.material.io/components/side-sheets/guidelines)

Layout: usage with figures and a do/don't pair, anatomy and one section per part, adaptive design, behaviour with a do/don't pair.

- Usage: standard side sheets are supplementary surfaces mostly at medium and expanded sizes, a consistent place for contextual actions and information; they stay visible while people work on the primary content. Common uses: actions that affect the primary content such as filters; supplemental content (figure: information about a photo). Modal side sheets are preferred in compact sizes; same kinds of content but must be dismissed to reach the content behind (figure: filter controls).
- Fixed width, typically full screen height; dimensions follow how the layout is divided into regions. Do: along the screen edge, usually the right so it does not interfere with navigation on the left; may be inset by 16dp. Don't: inset far beyond that margin; the position and scroll behaviour become unclear and it hides content.
- Anatomy: standard 4 parts, modal 7 parts (as specs). Container: holds everything; the only required element. Back icon button (optional): because the primary content is always visible, give a way to leave the sheet and return. Close icon button: a consistent way to dismiss; highly recommended, helps accessibility and makes a focused sheet easier to close. Action buttons (optional): "Save", "Edit", "Download"; use elevation, fill and tone to call attention to specific actions (figure: Save and Cancel at the bottom). Divider (optional): separates actions from content, and user content from system content. Content: from a list of actions to tabular supplemental content (figure: form controls for settings). Modal sheets on small screens can become standard ones on larger.
- Adaptive design: default width, resizable to the layout's needs. When a standard sheet opens, the body area shrinks to fit it while keeping a margin on its trailing edge. RTL: the sheet appears on the left with elements reversed.
- Behaviour: scrolls vertically independently of the rest of the UI, so each keeps its scroll position; never scrolls horizontally. Do: scroll internally when content exceeds the height. Don't: allow or suggest horizontal scrolling; the narrow width leaves too little room. Predictive back on Android (sheet detaches and scales with the gesture, previous screen previewed).

### Side sheets: accessibility (https://m3.material.io/components/side-sheets/accessibility)

Layout: use cases, interaction with a do/don't pair, focus order figure, keyboard table, labelling figure.

- People can dismiss the side sheet with assistive technology.
- A close affordance such as a close icon button is always present. Do: close icon at the upper right makes it easy to dismiss. Don't: no close button; people can't predict how it opens and closes or whether it is transient or permanent.
- Focus: actions are reached in tab order by keyboard or switch control; figure order 1 headline, 2 close, 3 cancel, 4 save.
- Keyboard: Tab lands on a (non-disabled) icon button; Space or Enter activates it.
- Labelling: the role of a side sheet is Dialog.

### Bottom sheets: overview (https://m3.material.io/components/bottom-sheets/overview)

Layout: bullet summary, variant figure, differences from M2. Mostly outside the desktop-only scope.

- For compact and medium sizes. Standard (does not block primary content, e.g. an audio player) and modal (blocks until confirmed, dismissed or an action is taken). Content is secondary, not the app's main content; can be dismissed to reach the main content.
- Differences from M2: 28dp top corner radius; max width 640dp; optional drag handle with a 48dp hit target.

### Bottom sheets: guidelines (https://m3.material.io/components/bottom-sheets/guidelines)

Layout: usage figures, anatomy with per-part figures, the two variants, responsive layout, behaviour. Mostly outside the desktop-only scope.

- Usage: supplementary content and actions on a mobile screen; menu items in a list or grid, actions, supplemental content.
- Anatomy: 1 container (the only required element; size follows content), 2 drag handle (optional), 3 scrim (modal only). Optional list items, dividers to separate related content, media (thumbnail, image, video).
- Standard: coexists with the main region, both usable (music player while browsing). At full height has a collapse icon in an app bar; can have preset positions from preview to full height.
- Modal: like dialogs, blocks until confirmed, dismissed or an action is taken; suits a menu to focus on choices. An alternative to inline menus or simple dialogs on mobile; mobile apps only. Initial position capped at 50% of screen height; taller content is pulled up and scrolled. Dismissed by choosing an item or action, tapping the scrim, swiping down, or a close affordance in its app bar; a full-screen modal bottom sheet shows a close affordance.
- Responsive: full width on compact; default max width on medium and expanded (overridable); for complex tasks consider a non-transient floating sheet; on desktop swap a bottom sheet for a side sheet with similar content.
- Behaviour: can toggle collapsed and expanded; drag handle cycles preset heights or closes; selecting the scrim always closes; a single-pointer alternative is required when there is no drag handle; can scroll horizontally; predictive back on Android.

### Tooltips: guidelines, rich tooltips (https://m3.material.io/components/tooltips/guidelines)

Layout: usage with do/don't pairs, anatomy per variant with do/don't and caution figures, placement, behaviour with don't figures. The plain tooltip belongs to the tooltip note; here is what bears on a popover (the rich tooltip is the nearest thing to one).

- Rich tooltips give extra context about an element: optional subhead, buttons and links; for longer text such as definitions. Do: extra information and actions about an element or new feature (subhead, description, learn more button). Don't: hide critical information in tooltips, as it is easy to miss; use an interruptive dialog (figure: a rich tooltip warning a delete is permanent).
- Anatomy: 1 subhead (optional), 2 container, 3 supporting text, 4 text button (optional). Subhead brief, ideally one line, summarising the message; include it when the tooltip appears on its own (page load). Do: summarise in a few words; Don't: subhead wrapping past one line. Up to two short text buttons relevant to the text, side by side; Caution: avoid stacking them.
- Placement: rich tooltips default to the bottom right of the element, move to stay on screen, never cover the element. Dynamic positioning moves in 8dp steps. On desktop may appear centred below the element and stay while the pointer is in the target region (figure: four positions).
- Behaviour: plain and rich tooltips disappear 1.5 s after leaving the target region; a new tooltip closes any other; Don't show two at once. Persistent rich tooltips appear on click (or on page load to explain a new feature), stay when the pointer leaves, and close once people interact with another element; hover does not trigger them. Don't use a persistent rich tooltip on icon buttons.

## Where they agree

- A modal surface is interruptive and used sparingly, only for critical information or a decision (Apple alerts, modality; Material dialogs usage and accessibility).
- One at a time: no popover from a popover, no sheet over a sheet, no dialog over a dialog, no two tooltips; the one exception both allow is a confirm layered on a large modal surface (Apple: an alert over anything; Material: a basic dialog over a full-screen dialog).
- A dialog holds focus and the page until it closes; the parent is dimmed (Apple macOS sheet; Material scrim).
- A title says what the dialog is for; no "Error", "Warning!" or "Are you sure?".
- Buttons are verbs that say what happens; avoid "OK" except for acknowledgement; Cancel on the leading side, confirming action trailing, closest to the edge.
- A destructive confirm comes with a safe Cancel.
- Escape closes.
- Keep modal tasks short; don't make an app inside the dialog; avoid scrolling.
- Confirm before closing a modal surface would lose people's work.
- Don't put a warning or critical information in a popover or tooltip; use an alert dialog.
- A popover or rich tooltip sits beside its trigger without covering it, and moves to stay on screen.
- Supplementary, nonmodal controls for the current selection belong in a side surface (Apple panel or inspector; Material standard side sheet), not a dialog.

## Where they differ

- Default button: Apple makes the confirming button the default (Return), but makes no button default when people must read the alert, and never Cancel. Material does not discuss a default button. This system follows Apple.
- Destructive style: Apple styles a button destructive only when it does something people did not deliberately choose. Material does not distinguish. This system follows Apple.
- Number of buttons: Apple allows up to three in an alert and several choices in an action sheet. Material allows at most two and advises against a third such as Learn more. This system follows Apple's three, keeping Material's advice against a navigating third action as an adopted extra.
- Disabled confirm: Material disables the confirming action of a basic dialog until a choice is made, but says never to disable it in a full-screen dialog. Apple does not say. This system takes Material's basic-dialog rule, since Apple is silent.
- Initial focus: Material puts it on the first interactive element. Apple does not say for the web. This system takes the first field, or the safe button in an alert dialog (as the guide page already states), so a destructive confirm is never one key away.
- Dismissing a popover: Apple closes on a click outside and saves the work on auto-close. Material's persistent rich tooltip closes on interacting with another element. This system follows Apple.
- Side surfaces: Material's modal side sheet is a dialog-role surface with a scrim; Apple's panel is a nonmodal floating window. This system follows Apple in that supplementary controls stay nonmodal (the app-shell side pane), and has no modal side sheet.
- Corners: Apple rounds sheets; Material uses 28dp (basic dialog) and 16dp (modal side sheet). This system cuts corners (Dawid's rule).

## Source rules, word for word

Every rule on the source pages this note carries, in the source's own words: each Apple paragraph that opens with a bold rule, and each Material do, don't and caution caption. After each, the rows of the "For this system" table that decide it. `check.py --live` reads the pages again and fails a rule that is missing here or has no row.

### Popovers (https://developer.apple.com/design/human-interface-guidelines/popovers)

Best practices:

- **Use a popover to expose a small amount of information or functionality.** → 01
- **Consider using popovers when you want more room for content.** → 02
- **Position popovers appropriately.** → 03,85
- **Use a Close button for confirmation and guidance only.** → 05
- **Always save work when automatically closing a nonmodal popover.** → 06
- **Show one popover at a time.** → 07
- **Don’t show another view over a popover.** → 08
- **When possible, let people close one popover and open another with a single click or tap.** → 09
- **Avoid making a popover too big.** → 10
- **Provide a smooth transition when changing the size of a popover.** → 11
- **Avoid using the word popover in help documentation.** → 12
- **Avoid using a popover to show a warning.** → 13

Platform considerations > iOS, iPadOS:

- **Avoid displaying popovers in compact views.** → 91

Platform considerations > macOS:

- **Consider letting people detach a popover.** → 14
- **Make minimal appearance changes to a detached popover.** → 14

### Sheets (https://developer.apple.com/design/human-interface-guidelines/sheets)

Best practices:

- **For complex or prolonged user flows, consider alternatives to sheets.** → 16
- **Display only one sheet at a time from the main interface.** → 19
- **Use a nonmodal view when you want to present supplementary items that affect the main task in the parent view.** → 23
- **Provide an alternative to the Done button.** → 21

Platform considerations > iOS, iPadOS:

- **In an iPhone app, consider supporting the medium detent to allow progressive disclosure of the sheet’s content.** → 83
- **Include a grabber in a resizable sheet.** → 83
- **Support swiping to dismiss a sheet.** → 83
- **Prefer using the page or form sheet presentation styles in an iPadOS app.** → 83

Platform considerations > macOS:

- **Present a sheet in a reasonable default size.** → 25
- **Let people interact with other app windows without first dismissing a sheet.** → 95
- **Use a panel instead of a sheet if people need to repeatedly provide input and observe results.** → 24

Platform considerations > visionOS:

- **Avoid displaying a sheet that emerges from the bottom edge of a window.** → 94
- **Present a sheet in a default size that helps people retain their context.** → 94

Platform considerations > watchOS:

- **Use a sheet only when your modal task requires a custom title or custom content presentation.** → 94
- **Keep sheet interactions brief and occasional.** → 94
- **If you change the default label, prefer using SF Symbols to represent the action.** → 94

### Alerts (https://developer.apple.com/design/human-interface-guidelines/alerts)

Best practices:

- **Use alerts sparingly.** → 46
- **Avoid using an alert merely to provide information.** → 47
- **Avoid displaying alerts for common, undoable actions, even when they’re destructive.** → 46
- **Avoid showing an alert when your app starts.** → 47

Content:

- **In all alert copy, be direct, and use a neutral, approachable tone.** → 35
- **Write a title that clearly and succinctly describes the situation.** → 31
- **Include informative text only if it adds value.** → 33
- **Avoid explaining alert buttons.** → 34
- **If supported, include a text field only if you need people’s input to resolve the situation.** → 36

Buttons:

- **Create succinct, logical button titles.** → 37
- **Avoid using OK as the default button title unless the alert is purely informational.** → 38
- **Place buttons where people expect.** → 40
- **Use the destructive style to identify a button that performs a destructive action people didn’t deliberately choose.** → 43
- **If there’s a destructive action, include a Cancel button to give people a clear, safe way to avoid the action.** → 44
- **Provide alternative ways to cancel an alert when it makes sense.** → 45

Platform considerations > iOS, iPadOS:

- **Use an action sheet — not an alert — to offer choices related to an intentional action.** → 92
- **When possible, avoid displaying an alert that scrolls.** → 92

Platform considerations > macOS:

- **Use a caution symbol sparingly.** → 50

### Modality (https://developer.apple.com/design/human-interface-guidelines/modality)

Best practices:

- **Present content modally only when there’s a clear benefit.** → 17
- **Aim to keep modal tasks simple, short, and streamlined.** → 18
- **Take care to avoid creating a modal experience that feels like an app within your app.** → 18
- **Consider using a full-screen modal style for in-depth content or a complex task.** → 16
- **Always give people an obvious way to dismiss a modal view.** → 45,76
- **When necessary, help people avoid data loss by getting confirmation before closing a modal view.** → 54
- **Make it easy to identify a modal view’s task.** → 30
- **Let people dismiss a modal view before presenting another one.** → 19

### Action sheets (https://developer.apple.com/design/human-interface-guidelines/action-sheets)

Best practices:

- **Use an action sheet — not an alert — to offer choices related to an intentional action.** → 48
- **Use action sheets sparingly.** → 46,48
- **Aim to keep titles short enough to display on a single line.** → 32
- **Provide a message only if necessary.** → 33
- **If necessary, provide a Cancel button that lets people reject an action that might destroy data.** → 44
- **Make destructive choices visually prominent.** → 49

Platform considerations > iOS, iPadOS:

- **Use an action sheet — not a menu — to provide choices related to an action.** → 93
- **Avoid letting an action sheet scroll.** → 93

Platform considerations > watchOS:

- **Avoid displaying more than four buttons in an action sheet, including the Cancel button.** → 93

### Dialogs: accessibility (https://m3.material.io/components/dialogs/accessibility)

- Caution: Avoid excessive text wrapping or truncation by choosing concise strings → 67

### Dialogs: guidelines (https://m3.material.io/components/dialogs/guidelines)

- Do: Use dialogs for prompts that block an app’s normal operation, and for critical information that requires a specific user task, decision, or acknowledgement → 15,17
- Don't: Don’t use dialogs for low- or medium-priority information. Instead use a snackbar, which can be dismissed or disappear automatically. → 47
- Do: This dialog title poses a specific question, concisely explains what’s involved in the request, and provides clear actions → 31
- Don't: Don’t use dialog titles that pose an ambiguous question → 31
- Caution: Avoid placing long headlines in a full-screen dialog’s app bar (1), as the truncated text may lead to misunderstanding → 74
- Do: Find ways to shorten app bar text, and place longer headlines into the content area (1) of a full-screen dialog → 74
- Do: Disable confirming actions (1) until a choice is made. Dismissive actions are never disabled. → 57
- Don't: Don’t place dismissive actions (1) to the right of confirming actions. Instead, place them to the left of confirming actions. → 40
- Do: A single action may be provided only if it’s an acknowledgement → 21,38
- Don't: Avoid presenting people with unclear choices. **Cancel** doesn't make sense here because no clear action is proposed. → 37
- Do: Display two text buttons next to one another → 40,41
- Caution: Stacked buttons accommodate longer button text, but take up more room. Confirming actions appear above dismissive actions. → 41
- Caution: The **Learn more** action (1) navigates away from this dialog, potentially leaving it in an indeterminate state → 39
- Do: A **Create** button is clear that the event will be created → 58
- Don't: Don’t trigger a basic dialog when the confirming action is selected → 59
- Do: Use a basic dialog to confirm that the user wants to discard unsaved changes → 55
- Don't: Don’t use the confirming action to dismiss the full-screen dialog → 55
- Do: Error messages related to the fields should be displayed inline → 56
- Caution: Errors unrelated to the fields can be displayed in a basic dialog → 56

### Tooltips: guidelines (https://m3.material.io/components/tooltips/guidelines)

- Do: Use plain tooltips to label icon-only buttons → 96
- Don't: Plain tooltips aren't needed when the UI element already has label text → 96
- Do: Use rich tooltips to provide extra information and actions about a UI element or new feature → 97
- Don't: Don't hide critical information within tooltips as it’s easy to miss. Use an interruptive dialog instead. → 13
- Do: Briefly describe a UI element → 98
- Caution: Avoid wrapping text to multiple lines or including many pieces of information → 98
- Do: Summarize the message in a few words → 98
- Don't: Avoid wrapping to more than one line → 98
- Caution: Avoid stacking buttons → 99
- Don't: Only display one tooltip at a time → 100
- Don't: Don’t use a persistent rich tooltip on icon buttons → 101

## Page sections

Source page format: Material splits dialogs and side sheets into four tabs: overview (bullet summary, numbered variant figure), specs (numbered anatomy figure, colour-role figure, measurement table per variant), guidelines (usage, anatomy with one part per section, variants, adaptive design, behaviour, each with do, don't and caution figures) and accessibility (use cases, initial focus figures, keyboard table, labelling). Apple's popovers, sheets, alerts and modality pages run abstract, anatomy or content, best practices with bold lead sentences, buttons, then platform considerations. The guide page copies Material's order of sections and numbered anatomy, Apple's bold-lead best practices, and Material's keyboard table for accessibility.

| Guide section | Rows |
|---|---|
| Usage | 01, 02, 13, 15-17, 23, 24, 46, 47, 75, 96, 97 |
| Anatomy | 30, 70, 72, 76, 84 |
| Variants | 36, 48, 49, 80, 87 |
| States | 57 |
| Behaviour | 03, 04, 06-09, 11, 14, 18-22, 25-29, 45, 53-56, 59, 60, 77-79, 81, 85, 86, 89, 90, 95, 99-101 |
| Best practices | 05, 10, 12, 31-35, 37-39, 44, 50-52, 58, 98 |
| Do and don't | 07, 31, 39, 43, 54, 55 |
| Specs | 40, 41, 70, 71, 73 |
| Accessibility | 42, 61-69 |
| Left out | 74, 82, 83, 88, 91-94 |

### Anatomy

1. **Container**: an overlay-level surface with a 14 px cut (--cut-l), up to --size-dialog wide. Source: Material's part 1 of the basic dialog figure; Apple's macOS sheet.
2. **Title**: names the dialog's task, sentence case, two lines at most. Source: Material's part 3 (headline); Apple's alert title and modality "make the task easy to identify".
3. **Close button**: a quiet icon button in the header; left out of alert dialogs. Source: Material's full-screen part 3 and side sheet close icon; Apple's Cancel/Close.
4. **Content**: text and fields; scrolls between a pinned title and pinned actions when it must. Source: Material's part 4 (supporting text); Apple's informative text.
5. **Actions**: Cancel first, the primary or danger button last, 8 px apart, on the trailing edge. Source: Material's part 6 (button label text); Apple's alert buttons.
6. **Scrim**: the dimmed page behind a dialog, from elevation. Source: Material's part 7; Apple's dimmed parent window. Not drawn yet in the anatomy figure (shown in the variants).

### Do and don't

1. **Do:** an alert dialog titled "Delete session temet-work?" with "Keep session" and a danger "Delete session". **Don't:** the same dialog titled "Are you sure?" with "No" and "Yes". Source: Material's "Use location service?" do and "Are you sure?" don't; Apple's button titles; rows 31, 37.
2. **Do:** one popover open below its Filter sessions button. **Don't:** a menu opened from inside that popover. Source: Apple's "Show one popover at a time"; row 07.
3. **Do:** a dialog with Cancel on the left and "Rename fleet" on the right. **Don't:** the confirming button on the left and Cancel on the right. Source: Material's don't on dismissive actions to the right; Apple's button placement; row 40.
4. **Do:** a rename dialog with two buttons, Cancel and "Rename fleet". **Don't:** the same dialog with a third "Learn more" button that leaves it. Source: Material's Learn more caution; row 39.
5. **Do:** pressing Escape on a changed form opens an alert dialog over it with "Keep editing" and "Discard changes". **Don't:** the form closes and the typed text is gone. Source: Material's discard do/don't; Apple's modality "get confirmation before closing"; rows 54, 55.
6. **Do:** a danger "Delete session" button for a delete that cannot be undone. **Don't:** an alert dialog shown for an everyday undoable action, such as archiving a session. Source: Apple's "Avoid alerts for common, undoable actions" and destructive style; rows 43, 46.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| popover-dialog-01 | Use a popover for a small amount of information or a few related controls for the thing that opened it | adopt | Usage: filters for a list, a few controls and Apply | popover-dialog |
| popover-dialog-02 | Use a popover instead of a permanent pane for content needed only for a moment | adopt | Usage, beside the side pane cross-reference | popover-dialog |
| popover-dialog-03 | Place the popover beside the control that opened it, pointing at it, covering neither it nor content needed while using it | adapt | Opens below the control aligned to its left edge, 4 px (--s1) away, above when there is no room; no arrow, the alignment shows the source | popover-dialog |
| popover-dialog-04 | A popover closes on a click outside or on choosing an item; with several selections it stays open until dismissed | adopt | Behaviour, Closing | popover-dialog |
| popover-dialog-05 | Give a popover Cancel or Done only where it clarifies leaving with or without saving | adopt | Popover with filters has Apply; plain popovers have no close button | popover-dialog |
| popover-dialog-06 | Save the work when a popover closes on a click outside; discard only on an explicit Cancel | adopt | Behaviour, Closing | popover-dialog |
| popover-dialog-07 | Show one popover at a time; never a popover, menu or dialog opened from inside a popover | adopt | Behaviour, One at a time; the existing do/don't pair | popover-dialog |
| popover-dialog-08 | Nothing shows over a popover except an alert dialog | adopt | Behaviour, One at a time | popover-dialog |
| popover-dialog-09 | One click on another trigger closes the open popover and opens the new one | adopt | Behaviour, Opening | popover-dialog |
| popover-dialog-10 | Make a popover only as big as its content; one that would scroll is a dialog or the side pane | adopt | Best practice "Keep popovers small"; width --size-popover | popover-dialog |
| popover-dialog-11 | Animate a popover's size change so it does not look replaced | adopt | Uses the expand timing; link to motion | motion |
| popover-dialog-12 | Name the task, not the word popover, in help text | adopt | Writing rule: name the control; page text never says "popover" to the user | writing |
| popover-dialog-13 | Never use a popover or tooltip for a warning or critical information; use an alert dialog | adopt | Usage, "Not for" list | popover-dialog |
| popover-dialog-14 | Let people detach a popover into a floating panel | adapt | No floating windows in a 1440 px web app; content that must stay open while people work goes in the app-shell side pane instead | app-shell |
| popover-dialog-15 | A dialog serves one scoped task related to the current context: a short form, a rename, choosing where something goes | adopt | Usage | popover-dialog |
| popover-dialog-16 | For a long or complex flow use a page of its own, not a dialog | adopt | Best practice: more than about four fields is a page | popover-dialog |
| popover-dialog-17 | Present content modally only when there is a clear benefit | adopt | Usage lede and "Not for" list | popover-dialog |
| popover-dialog-18 | Keep a dialog simple and short; no hierarchy of views inside it; if steps are needed, one path and a Back button that never looks like the close button | adopt | Best practices; a second step changes the content of the open dialog | popover-dialog |
| popover-dialog-19 | One dialog at a time; close the first before a second opens, and reopen it afterwards if needed | adopt | Behaviour, One at a time | popover-dialog |
| popover-dialog-20 | An alert dialog may sit over another dialog to confirm discarding its work; never two alert dialogs at once | adopt | The one exception to "no popout opens another", stated under One at a time | popover-dialog |
| popover-dialog-21 | Pair Done with Cancel or Back; never Done alone, and never Cancel, Done and Back together | adapt | Buttons are named by their action ("Rename fleet"), always with Cancel; a multi-step dialog shows Back and the step's action | popover-dialog |
| popover-dialog-22 | Cancel closes without saving; the confirming button saves and closes; Back moves a step and never closes | adopt | Anatomy part 5 and Behaviour | popover-dialog |
| popover-dialog-23 | Use a nonmodal surface, not a dialog, for supplementary controls people use while working on the page | adopt | Usage "Not for": the side pane of app-shell | app-shell |
| popover-dialog-24 | Use the side pane, not a dialog, when people give input again and again and watch the result | adopt | Usage "Not for" | app-shell |
| popover-dialog-25 | Open a dialog at a reasonable default size for its content; people do not resize it | adopt | Width up to --size-dialog, height from content | popover-dialog |
| popover-dialog-26 | Dim the page behind a dialog to show it cannot be used until the dialog closes | adopt | Scrim from elevation; link, no restating | elevation |
| popover-dialog-27 | Centre the dialog in the window | adopt | Behaviour, Opening | popover-dialog |
| popover-dialog-28 | Custom-position a dialog anywhere within a 56dp margin | adapt | Always centred; the scrim frame keeps --s6 (32 px) clear of the window edges | popover-dialog |
| popover-dialog-29 | A dialog is never covered by another element nor partly off screen | adopt | Behaviour, Opening; --depth-overlay is the highest level | popover-dialog |
| popover-dialog-30 | Give every dialog a title that names its task | adopt | Anatomy part 2 | popover-dialog |
| popover-dialog-31 | Title an alert dialog with what happened or will happen, specifically; never "Error", "Warning!", "Are you sure?" or an apology | adopt | Best practice and the "Are you sure?" do/don't pair | writing |
| popover-dialog-32 | Keep the title to two lines at most; a sentence title is sentence case with its punctuation | adapt | Sentence case always (writing owns case); title-case fragments not used | writing |
| popover-dialog-33 | Add body text only if it adds value: short, complete sentences; say what will be lost | adopt | Best practice "Say what will be lost" | popover-dialog |
| popover-dialog-34 | Don't explain the buttons in the text | adopt | Best practice; the don't example "Press Yes to go on" | writing |
| popover-dialog-35 | Be direct and neutral; neither accusing nor hiding how serious it is | adopt | Writing errors rule; link | writing |
| popover-dialog-36 | Include a field in an alert dialog only when the input resolves the situation, such as typing a name to confirm | adopt | Alert dialog variant note | popover-dialog |
| popover-dialog-37 | Button labels are one or two words for the result, a verb tied to the text; avoid Yes and No; Cancel is always "Cancel" | adapt | Verb and object ("Delete session", "Keep session" or "Cancel"); sentence case per writing, not title case | writing |
| popover-dialog-38 | Use OK only to acknowledge a purely informational dialog | adapt | No informational dialogs (they are messages); so no OK anywhere | popover-dialog |
| popover-dialog-39 | Up to three buttons; no third action such as Learn more that leaves the dialog unfinished | adopt | At most Cancel and two actions; extra information is inline in the content. Material allows only two | popover-dialog |
| popover-dialog-40 | Buttons in a row on the trailing edge: Cancel on the leading side, the confirming or most likely button last, closest to the edge, 8 px apart | adopt | Anatomy part 5; gap --s2; primary last is owned by button | button |
| popover-dialog-41 | Stack buttons only when labels are long, confirming above dismissive | adopt | Specs note: a row by default | popover-dialog |
| popover-dialog-42 | The confirming button is the default (Enter) except when people must read first; never make Cancel the default | adapt | Enter submits a form dialog; an alert dialog has no Enter default and its focus starts on the safe button | accessibility |
| popover-dialog-43 | Style a button as danger only when it destroys something people did not deliberately choose | adopt | Alert dialog: danger button for "Delete session"; a delete people chose from a list's Delete still uses danger only when it cannot be undone | button |
| popover-dialog-44 | Every destructive confirm has a Cancel (or "Keep ...") button as the safe way out | adopt | Alert dialog variant | popover-dialog |
| popover-dialog-45 | Escape cancels an alert dialog and closes any dialog or popover | adopt | Behaviour, Closing | popover-dialog |
| popover-dialog-46 | Alert only for uncommon destructive actions that cannot be undone; not for common undoable ones | adopt | Usage: alert dialog is for actions that destroy data; undoable deletes use a toast with Undo (messages) | popover-dialog |
| popover-dialog-47 | Avoid an alert dialog that only informs, or one shown when the product starts | adopt | Usage "Not for": a message; see messages.md | messages |
| popover-dialog-48 | Use an alert dialog with several named choices, not a menu, for choices about an action people just took (discard, save draft, keep editing) | adopt | Alert dialog variant: up to three buttons | popover-dialog |
| popover-dialog-49 | Put the destructive choice where it is noticed and style it danger | adapt | Last in the row with the danger style (Apple's action sheet puts it at the top of a stack) | popover-dialog |
| popover-dialog-50 | Use a caution icon in an alert dialog only for unexpected data loss, not for a save or a chosen delete | adapt | Warning icon from status-label beside the title only then; with icon, word and colour | status-label |
| popover-dialog-51 | Let people suppress a repeating alert with a "Don't ask again" checkbox | adopt | Optional checkbox in the content of an alert dialog; built from checkbox-radio | popover-dialog |
| popover-dialog-52 | A Help button in an alert opens help | adapt | A link in the body text to the help page, not a fourth button | popover-dialog |
| popover-dialog-53 | Avoid a dialog that scrolls; if it must, pin the title at the top and the buttons at the bottom; the page behind does not scroll with it | adopt | Behaviour, new Scrolling paragraph | popover-dialog |
| popover-dialog-54 | Confirm before closing a dialog would lose what people typed | adopt | Behaviour: Escape or Cancel on a changed form opens a discard alert over it | popover-dialog |
| popover-dialog-55 | Discard confirm: "Keep editing" and "Discard changes"; don't let the confirming action dismiss the dialog | adopt | Do/don't or best practice example | popover-dialog |
| popover-dialog-56 | Field errors appear inline at the field; an error that is not about a field (saving failed) shows in the dialog when the confirming action fails; all errors at once | adapt | Inline errors from form; a general failure shows as an inline-message at the top of the dialog content, not a second dialog | form |
| popover-dialog-57 | Disable the confirming button until a required choice is made; never disable Cancel | adapt | For a choice with nothing picked only; a form dialog keeps the button on and shows errors on submit (form owns this). Apple says nothing | form |
| popover-dialog-58 | Confirming labels say what happens next ("Create", "Send"), never Done, OK or Close | adopt | Same as row 37; example "Rename fleet" | writing |
| popover-dialog-59 | Don't ask for a second confirmation after a confirming action; only show a dialog if the action fails | adopt | Best practice | popover-dialog |
| popover-dialog-60 | A dialog appears with an enter transition and leaves with an exit transition | adopt | --d-small with --ease-out; link | motion |
| popover-dialog-61 | A dialog keeps focus until it closes; Tab and Shift+Tab cycle within it | adopt | Accessibility | accessibility |
| popover-dialog-62 | Initial focus lands on the first interactive element | adapt | First field of a form dialog; the Cancel/Keep button of an alert dialog | accessibility |
| popover-dialog-63 | Space or Enter activates the focused element | adopt | Accessibility, link | accessibility |
| popover-dialog-64 | The dialog's accessible name is its title; role dialog with aria-modal, alertdialog for a confirm | adopt | Accessibility | popover-dialog |
| popover-dialog-65 | Elements inside are labelled by their own rules | adopt | Link to button, text-field, checkbox-radio | accessibility |
| popover-dialog-66 | Assistive technology can open, close, fill in and scroll a dialog | adopt | Accessibility | accessibility |
| popover-dialog-67 | Keep strings short enough that large text does not wrap the title past four lines | adapt | Desktop zoom to 200% at 1440 px: the title stays within 2 lines at 100% and the dialog grows in height, never truncating | popover-dialog |
| popover-dialog-68 | Focus returns to the control that opened the dialog or popover when it closes | adopt | Accessibility | popover-dialog |
| popover-dialog-69 | The opening control states aria-expanded and aria-controls | adopt | Accessibility | popover-dialog |
| popover-dialog-70 | Dialog container: no rounding; 24 padding, 16 title to body, 24 body to actions, 8 between buttons, width 280 to 560 | adapt | Cut --cut-l; padding --s5, gap --s4, width up to --size-dialog (440 px); min 280 px from --size-popover | shape |
| popover-dialog-71 | Dialog colours: container on a raised surface, title in strong text, body in secondary text, buttons from the button roles, scrim behind | adapt | --surface at --depth-overlay; ink tokens; button variants; --scrim | elevation |
| popover-dialog-72 | An optional icon above the title centres the title | adapt | No centred layouts: a status icon sits inline before the title (row 50) | popover-dialog |
| popover-dialog-73 | Optional dividers separate scrolling content from the title and buttons | adopt | Only when content scrolls; 1 px rule from divider | divider |
| popover-dialog-74 | Full-screen dialog on small screens | leave | outside the desktop-only scope; phones only, a basic dialog at 1440 | popover-dialog |
| popover-dialog-75 | A list, date picker or time picker can be a dialog's content, confirmed with a button | adopt | Content may be any lower item; the confirm names the action | popover-dialog |
| popover-dialog-76 | A dialog with a close button in its header; alert dialogs have none | adopt | Anatomy part 3 | popover-dialog |
| popover-dialog-77 | A side surface has a fixed width, spans the main area's height, sits on the right edge; the main area narrows to fit it | adopt | The side pane; its width owned by app-shell | app-shell |
| popover-dialog-78 | A side surface scrolls vertically on its own and never horizontally | adopt | What scrolls is owned by app-shell | app-shell |
| popover-dialog-79 | A side surface always has a close button; Tab reaches headline, close, then actions; it has a name | adopt | Side pane header; link | app-shell |
| popover-dialog-80 | Modal side sheet with a scrim, 16dp corner, back button | adapt | No modal side sheets: a modal task is a dialog, a nonmodal one the side pane | popover-dialog |
| popover-dialog-81 | In right-to-left languages the side surface moves to the left edge, its parts mirrored | adopt | One line in the side pane's behaviour; dialog buttons mirror the same way | app-shell |
| popover-dialog-82 | Bottom sheets: drag handle, detents, 50% height cap, swipe and predictive back | leave | outside the desktop-only scope; phones and tablets only; on desktop a side surface replaces them | popover-dialog |
| popover-dialog-83 | Sheets: grabber, swipe to dismiss, medium detent, nonmodal sheet | leave | outside the desktop-only scope; iPhone and iPad | popover-dialog |
| popover-dialog-84 | A popover with a subhead, text and up to two short side-by-side buttons, no stacked buttons | adopt | Popover anatomy: optional title, content, Apply and Cancel in a row | popover-dialog |
| popover-dialog-85 | A popover moves to stay inside the window | adapt | Flips above the control, or aligns to its right edge, when there is no room | popover-dialog |
| popover-dialog-86 | A popover opens on click, never on hover; one that opens by itself (introducing a feature) closes on the next interaction | adapt | Only on click; no popovers open on their own | popover-dialog |
| popover-dialog-87 | Floating panels: a short noun title, no minimise button, shown with the app and hidden when it is inactive, named by title in menus ("Show Inspector") | adapt | The side pane takes this job: noun title, a close button and no minimise, opened by a command named by its title | app-shell |
| popover-dialog-88 | HUD-style dark translucent panels for media; one style across modes, little colour, kept small | leave | dark theme only; a light system has no HUD | popover-dialog |
| popover-dialog-89 | Prefer simple direct controls (sliders, steppers) over typing in a supplementary surface | adopt | Popover content: checkboxes, radios, switches; typing goes in a dialog | popover-dialog |
| popover-dialog-90 | An inspector updates with the selection; an info view does not | adopt | Side pane behaviour | app-shell |
| popover-dialog-91 | Avoid displaying popovers in compact views | leave | outside the desktop-only scope; iPhone and iPad compact views | popover-dialog |
| popover-dialog-92 | Alerts on iOS and iPadOS: use an action sheet, not an alert, for choices about an action; avoid an alert that scrolls | leave | outside the desktop-only scope; iOS and iPadOS alerts | popover-dialog |
| popover-dialog-93 | Action sheets on iOS, iPadOS and watchOS: use an action sheet, not a menu; avoid scrolling; at most four buttons on watchOS | leave | outside the desktop-only scope; iOS, iPadOS and watchOS action sheets | popover-dialog |
| popover-dialog-94 | Sheets on visionOS and watchOS: no bottom-edge sheet, default size, brief and occasional use, SF Symbols for a changed label | leave | outside the desktop-only scope; visionOS and watchOS sheets | popover-dialog |
| popover-dialog-95 | Let people use other app windows without dismissing a sheet | adapt | One window: a dialog holds the page behind its scrim until it closes; work that must go on beside the page goes in the side pane (row 23) | popover-dialog |
| popover-dialog-96 | A plain tooltip labels an icon-only button; none where the element already has label text | adopt | Tooltip page, Plain variant | tooltip |
| popover-dialog-97 | A rich tooltip gives extra information and actions about an element or a new feature | adopt | Tooltip page, Rich variant | tooltip |
| popover-dialog-98 | Keep tooltip text to a few words on one line, describing the element, not many pieces of information | adopt | Tooltip page, Best practices | tooltip |
| popover-dialog-99 | Do not stack buttons in a tooltip | adopt | Tooltip page, Rich variant | tooltip |
| popover-dialog-100 | Show only one tooltip at a time | adopt | Tooltip page, Behaviour | tooltip |
| popover-dialog-101 | Do not use a persistent rich tooltip on an icon button | adopt | Tooltip page, Behaviour | tooltip |
