---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# Toast, banner and callout: reference note

Guide page: `messages` (patterns). Messages about something people did not ask to see: a toast reports the result of an action, a banner reports the state of the whole product, and a callout reports something about the content of one page.

## Sources read

| Source | Page | URL |
|---|---|---|
| Apple | Notifications | https://developer.apple.com/design/human-interface-guidelines/notifications |
| Apple | Managing notifications | https://developer.apple.com/design/human-interface-guidelines/managing-notifications |
| Apple | Feedback | https://developer.apple.com/design/human-interface-guidelines/feedback |
| Apple | Loading | https://developer.apple.com/design/human-interface-guidelines/loading |
| Apple | Undo and redo | https://developer.apple.com/design/human-interface-guidelines/undo-and-redo |
| Apple | Alerts (when to use one) | https://developer.apple.com/design/human-interface-guidelines/alerts |
| Material 3 | Snackbar: overview | https://m3.material.io/components/snackbar/overview |
| Material 3 | Snackbar: specs | https://m3.material.io/components/snackbar/specs |
| Material 3 | Snackbar: guidelines | https://m3.material.io/components/snackbar/guidelines |
| Material 3 | Snackbar: accessibility | https://m3.material.io/components/snackbar/accessibility |
| Material 3 | Content design: notifications | https://m3.material.io/foundations/content-design/notifications |
| Material 3 | Banners | https://m3.material.io/components/banners/overview (not on the site: 404) |

## Apple

### Notifications (https://developer.apple.com/design/human-interface-guidelines/notifications)

A notification gives timely, high-value information people can understand at a glance. System push notifications need consent and are tuned in system settings; those mechanics are outside the desktop-only scope. Their content and timing rules are kept here for in-product messages.

Anatomy: a banner or view on the lock screen, home screen or desktop; a badge on the app icon; an item in Notification Center. Communication notifications show contact images and group names instead of the app icon.

Best practices:
- **Provide concise, informative notifications.** People want quick updates; give valuable information succinctly.
- **Avoid sending multiple notifications for the same thing, even if someone hasn't responded.** People attend to them when convenient; repeats fill the list and lead people to turn them all off.
- **Avoid a notification that tells people to perform specific tasks in your app.** Offer a notification action for a simple task; otherwise instructions are forgotten once the notification is dismissed.
- **Use an alert, not a notification, to display an error message.** Don't confuse people with the wrong component.
- **Handle notifications gracefully when your app is in the foreground.** Present the information discoverably but without distraction: increment a badge or insert the new data into the current view (Mail adds a new message to the list it is showing rather than notifying).
- **Avoid sensitive, personal or confidential information**; others may see it.

Content:
- The title shows at the top, most visible. **Create a short title if it gives context**: a headline, event name, email subject; skip a generic one ("New Document"). Title case, no ending punctuation.
- **Write succinct, easy-to-read content.** Complete sentences, sentence case, proper punctuation; don't truncate it yourself.
- **Provide generically descriptive text for when previews are hidden** ("Friend request", "New comment", "Reminder", "Shipment"), sentence case.
- **Avoid including your app name or icon**; the system shows them.
- **Consider a sound** that is short, distinctive and well made; never rely on it for important information, as people may not hear it.

Notification actions (up to four buttons in a detail view; Calendar's Snooze):
- **Provide beneficial actions that make sense in context**: common, time-saving tasks; short title-case labels describing the result; no app name or extra words; brief to avoid truncation; mind localisation.
- **Avoid an action that merely opens the app**; clicking the notification already does that.
- **Prefer nondestructive actions.** If one is destructive, give enough context to avoid mistakes; it gets a distinct look.
- **Give each action a simple, recognisable icon**, shown on the trailing side of the title.

Badging (a small filled oval with a number on the app icon, for unread notifications):
- **Use a badge only for how many unread notifications there are**, not weather, dates, prices or scores.
- **Don't make a badge the only way to communicate essential information**; people can turn badges off; make important information easy to find on opening the app.
- **Keep badges up to date** as soon as people open the notifications.
- **Don't mimic a badge** with a custom image or component.

Platform considerations: none extra for iOS, iPadOS, macOS, tvOS, visionOS. watchOS: short look (wrist raised, brief; never the only channel for critical information; keep it private), long look (static and dynamic interfaces, sash, background colour white at 18% opacity to match system, up to four custom actions above a system Dismiss), double tap runs the first nondestructive action (watch scope). The "a brief message is never the only channel" point is kept below.

### Managing notifications (https://developer.apple.com/design/human-interface-guidelines/managing-notifications)

Permission, Focus, delivery scheduling and interruption levels are system features. The levels are kept because they rank how much a message may interrupt.

- Focus filters notifications during an activity; scheduled delivery bundles them into a summary. A Focus may delay the alert but the notification is available as soon as it arrives.
- Communication vs noncommunication notifications; each noncommunication notification gets an interruption level:
  - Passive: view at leisure (a restaurant recommendation).
  - Active (default): worth knowing on arrival (a score update).
  - Time Sensitive: directly affects the person and needs immediate attention (account security, a delivery).
  - Critical: urgent health and safety; extremely rare; needs an entitlement.
- Table: Passive and Active override nothing; Time Sensitive overrides scheduled delivery and breaks through Focus but not the Ring/Silent switch; Critical overrides all three.

Best practices:
- **Build trust by accurately representing the urgency of each notification.** Don't interrupt with low-priority information at a high level.
- **Use Time Sensitive only for what is relevant in the moment**: happening now or within an hour. The system explains it the first time and periodically lets people turn it off.

Marketing notifications: only with explicit consent. **Never use Time Sensitive for marketing.** **Get permission for promotional notifications** with an interface describing what will be sent and a clear opt in or out. **Let people manage notification settings within your app.**

Platform considerations: none extra except watchOS (settings mirror iPhone; swipe left for per-notification options) (watch scope).

### Feedback (https://developer.apple.com/design/human-interface-guidelines/feedback)

Feedback helps people know what's happening, discover what to do next, understand the results of actions and avoid mistakes. It can tell the current status of something, the success or failure of an important task, a warning about an action with negative consequences, or a chance to correct a mistake. Match how significant the information is to how it is delivered: status passively, so people look when they need it; a warning about possible data loss interrupts.

Best practices:
- **Make sure all feedback is accessible.** Several channels (colour, text, sound, haptics) reach people whether they silence the device, look away or use a screen reader.
- **Consider integrating status feedback into your interface.** Near the items it describes, people get it without acting or leaving context (Mail shows the last update and unread count in the mailbox toolbar).
- **Use alerts to deliver critical, and ideally actionable, information.** Alerts lose impact if used too often or for unimportant things.
- **Warn people when they start a task that can cause unexpected, irreversible data loss.** Don't warn when data loss is the expected result (Finder doesn't warn on every move to the trash).
- **When it makes sense, confirm that a significant action or task has completed** (a successful payment). Reserve it for important activities: people expect success and need to know only when it fails.
- **Show people when a command can't be carried out and help them understand why** (Maps: no directions from and to the same place).

Platform considerations: none extra except watchOS (avoid indeterminate indicators; promise a notification when the process completes) (watch scope).

### Loading (https://developer.apple.com/design/human-interface-guidelines/loading)

The best loading finishes before people notice it. Loading feeds messages where waiting is reported; the progress indicator itself belongs to its own page.

Best practices:
- **Show something as soon as possible.** A blank wait reads as a fault; show placeholder text, graphics or animation and replace them as content arrives.
- **Let people do other things while content loads** in the background.
- **If loading takes unavoidably long, give people something interesting to view** (tips, new features), timed to the remaining wait so it is neither cut short nor repeated.
- **Download large assets in the background** after installation or at other nondisruptive times.

Showing progress:
- **Clearly communicate that content is loading and how long it might take.** For more than a moment or two use a progress indicator: determinate when the duration is known, indeterminate when not.
- **For games, consider a custom loading view** (game scope).

Platform considerations: none extra except watchOS (avoid loading indicators; better than a blank screen for a second or two) (watch scope).

### Undo and redo (https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)

Undo and redo let people reverse actions and explore safely. People try undo, often repeatedly, and may not remember what it targets; help them predict the outcome and highlight results.

Best practices:
- **Help people predict the results of undo and redo.** Describe the result: menu labels such as "Undo Typing", "Redo Bold".
- **Show the results of an undo or redo.** If the affected content is off screen, bring it into view (scroll to the restored paragraph) so people don't think it did nothing and repeat it.
- **Let people undo multiple times**, back to a logical step such as opening or saving.
- **Consider letting people revert multiple changes at once**, such as a batch of adjustments to one property, or all changes since opening or saving.
- **Provide undo and redo buttons only when necessary**; people expect the Edit menu and shortcuts; dedicated buttons use the standard symbols in a toolbar.

Platform considerations: none extra for visionOS; not in tvOS or watchOS.
- iOS, iPadOS: don't redefine the three-finger swipe or shake; describe the operation in a word or two after the "Undo " or "Redo " prefix ("Undo Name", "Redo Address Change") (the naming rule applies to any undo label).
- macOS (in full): **Place undo and redo commands in the Edit menu and support the standard keyboard shortcuts**: at the top of the Edit menu; Command-Z undoes and Shift-Command-Z redoes.

### Alerts: when to use one (https://developer.apple.com/design/human-interface-guidelines/alerts)

See popover-dialog.md for the rest of this page. What bears on messages:
- **Use alerts sparingly**; they interrupt the task.
- **Avoid using an alert merely to provide information.** Informative but not actionable belongs in context (Mail's server-unavailable indicator people can open to learn more).
- **Avoid alerts for common, undoable actions, even destructive ones.** Deleting an email or file is intended and undoable: no alert. Only an uncommon destructive action that can't be undone gets one.
- **Avoid showing an alert when your app starts.** Make new information discoverable; for a startup problem such as no network, show cached or placeholder data and a nonintrusive label describing the problem.

## Material 3

### Snackbar: overview (https://m3.material.io/components/snackbar/overview)

Layout: bullet summary, placement figure, availability table, differences from M2.

- Snackbars show short updates about app processes at the bottom of the screen. They don't interrupt; usually appear at the bottom; can disappear on their own or stay until people act.
- Web implementation: unavailable.
- Differences from M2: colour mappings; clarified that a snackbar can be temporary (dismissive) or persist until people act (non-dismissive).

### Snackbar: specs (https://m3.material.io/components/snackbar/specs)

Layout: numbered anatomy figure, token table (empty in the text), colour-role figure, measurement figure, configurations figure.

- Anatomy: 1 container, 2 icon (optional close affordance), 3 action (optional), 4 supporting text.
- Colour roles: 1 inverse surface (container), 2 inverse on surface (text), 3 inverse primary (action), 4 inverse on surface (close icon).
- Measurements: given only as a figure ("padding and size measurements"); no values in the text.
- Configurations: 1 single line, 2 single line with action, 3 two lines, 4 two lines with action, 5 two lines with a longer action (on its own line).

### Snackbar: guidelines (https://m3.material.io/components/snackbar/guidelines)

Layout: usage with a comparison table and web accessibility requirements, anatomy with per-part do/don't and caution figures, placement, responsive layout, behaviour.

Usage:
- Snackbars tell people about a process the app has performed or will perform; temporary, near the bottom. They don't interrupt: people can keep browsing without acting on them.
- Frequency: only one at a time. Actions: a single action; "Dismiss" or "Cancel" optional (figure: "Email archived" with Undo).
- Similar components: dialogs also show important messages; choose by importance. Snackbar: low priority, action optional, disappears on its own. Dialog: high priority, action required, blocks until people act or exit (figure: a sign-in dialog; dismissing stops progress).
- When to use: messages that are minimally interruptive and need no action.
- Accessibility requirements for web: auto-dismissing snackbars fail people with low vision or who need more time. Fix one of two ways: (1) add inline feedback: also communicate the information inline or near the action that triggered it, such as changing "Save" to "Saved" while a snackbar says the same; (2) make it actionable so it doesn't dismiss until acted on. Figure: Save becomes Saved and a snackbar confirms.

Anatomy: 1 container, 2 supporting text, 3 action (optional), 4 close button (optional).
- Text label: relates directly to the process; up to two lines on compact screens (figure "Saved in Vacation album"). Do: one line when possible. Do: up to two lines on mobile. Caution: avoid icons; if the message needs one, use another component such as a dialog. Don't: stylised text or inline links; use a button or another component.
- Container: rectangular, grey, completely opaque so text stays legible; solid colour with a shadow to stand out (figure: light text on a black container). Don't: text the same colour as the text button. Don't: a filled or elevated button in a snackbar; it draws too much attention. Do: in wide layouts, widen the container for longer text. Caution: slight transparency is allowed if text stays legible. Don't: significantly alter the container's shape.
- Action: a single text button acting on the process. A snackbar is never the only way to reach a core use case. Text buttons use coloured text to stand apart from the label. Do: a long action goes on a third line. Do: "Undo" to let people amend a choice. Caution: a dismiss action is unnecessary since snackbars disappear by default.

Placement:
- At the bottom of the UI, in front of main content; nudge up to clear FABs or docked toolbars. Avoid covering frequent targets or navigation. Do: in front of the main content. Don't: in front of navigation.
- For keyboard users on web, never completely cover actionable elements; covered elements make focus hard to follow. Do: size it so the focused element stays visible. Don't: fully cover the focused element.
- Full width only when there are no persistent navigation components; a full-width snackbar can push up FABs. Caution: never in front of navigation or FABs. Snackbars appear above FABs; Don't place one in front of or behind a FAB.

Responsive layout:
- Compact: grows from 48dp to 64dp for one or two lines, at a fixed distance from leading, trailing and bottom edges (phone scope).
- Medium and expanded (tablet, desktop): scale horizontally for longer strings; ideal line length 40 to 60 characters. A flexible distance from the trailing edge. Aim for a single line with an optional button.
- In wider layouts, left-aligned or centre-aligned, as long as consistently in the same spot at the bottom (figures: left-aligned, centre-aligned). Don't: flush to one edge of the layout. Don't: consecutive snackbars side by side.

Behaviour:
- Appearing and disappearing: appear without warning but don't block the page. Without actions, auto-dismiss after 4 to 10 seconds depending on platform; avoid auto-dismiss on web unless there is also inline feedback. With actions, stay until people act or dismiss.
- Consecutive snackbars appear one at a time; a snackbar with updated information can immediately replace an outdated one. Don't stack them. Don't animate other components (the FAB) along with the snackbar.

### Snackbar: accessibility (https://m3.material.io/components/snackbar/accessibility)

Layout: use cases, interaction and style figures, web requirements, focus with two videos, keyboard table, labelling figure.

- Use cases: people are alerted but not disrupted when it appears; can move focus to an actionable snackbar; can act on it with assistive technology.
- Snackbars with actions don't auto-dismiss, so people act at their own pace. Without actions, auto-dismiss after enough time (commonly 4 to 10 s), still hard on web without extra feedback. Figure: "Email marked as read" stays long enough to read.
- Colour: meant to stand out from the UI; use the default mapping to avoid colour conflicts (figure: dark container on a light page).
- Web requirements: inline feedback or an actionable snackbar, as in guidelines; actionable ones don't auto-dismiss. Material Web has no snackbar; the guidance applies to custom ones.
- Focus: announce the message without moving focus; never move focus automatically; never trap focus; people move in and out freely. On web, provide a documented shortcut (such as Alt+G) to move focus to an actionable snackbar. Focus leaving the snackbar returns to the element that triggered it, or the next logical element if that element is gone (two videos).
- Keyboard: Tab moves between interactive elements; Esc dismisses the snackbar when it has focus.
- Labelling: announce on appearing without grabbing focus or blocking the current task; on web and Android a polite (queued) live region, not assertive; iOS 17 polite by default. A snackbar shown at launch is announced after the page title, without focus.

### Content design: notifications (https://m3.material.io/foundations/content-design/notifications)

Layout: four-bullet summary, then one section per rule with do/don't figures. Written for system notifications; its content and timing rules apply to in-product messages.

- Notifications are about the user, not the product; precise, timely, actionable, contextual and relevant; give easy controls to opt out; never unsolicited ads.
- **Put important information at the top.** People skim in an F shape; move the critical part to the front of sentences where it is not overlooked or truncated. Do: prioritise the most important information. Don't: waste characters on app names, niceties or unimportant information.
- **Tell users what they can do.** Calls to action are concise, specific and actionable; add the motivation if known. Do: clearly guide to the next action. Don't: bury next steps.
- **Make it relevant and personal.** Not to everyone; target by behaviour and personal information. Do: be specific (location downtown). Don't: so generic it loses value.
- **Avoid dynamic text** (names inserted by code, "good afternoon"); it breaks character limits, especially in translated headlines, and truncated headlines don't expand. If used in a headline, pair it with at most one more word; have a fallback that fits. Do: dynamic text in the body, or very short in the title. Don't: dynamic text in a long title.
- **Mind your characters**: title under 29; collapsed body under 40; expanded body under 80, built from the collapsed body; 1 to 2 buttons of 1 to 2 words. Do: short and information-dense.
- SMS: important or urgent only; under 160 characters (Latin), 134 (non-Latin); tell translators the limits. Do: brief and important. Don't: full emails or long links (outside this system's scope: no SMS).
- **Emoji with caution**: sparingly; never to accentuate bad news; never in place of words. Do: only to enhance a message. Don't: negative emotion, or an emoji replacing a word.
- **Don't overdo delight.** Be useful; jokes aren't appropriate. Do: straightforward and useful. Don't: a "funny" message that comes across as creepy.
- **Be day-specific.** Use weekday names, not "today", "tomorrow", "tonight"; about 20% read it a day later. Exception: a notification that auto-dismisses at a set time. Do: name the day. Don't: relative terms.
- **Don't interrupt the flow**, such as during onboarding. Don't: a notification that interrupts an important moment.
- **Don't name the product (again)**; it is already shown. Do: use the space for useful information. Don't: repeat what the OS already shows.
- **Opting in and out**: let people opt out in context, saying what they gain or lose. Do: make it easy to start or stop receiving notifications.

### Banners (https://m3.material.io/components/banners/overview)

Not on the site: 404. Material 3 has no banner page; the banner's rules here come from Apple's feedback, alerts and notifications pages and from the snackbar's priority model.

## Where they agree

- Match the weight of the message to its importance: low priority is passive and non-blocking, critical or blocking information is an alert dialog (Apple feedback and alerts; Material snackbar vs dialog table).
- Don't use an interrupting dialog for information people need not act on; show it in context.
- One message at a time; replace an outdated one, never stack or repeat the same thing.
- Keep text short, specific, important part first; no product name, no niceties, no jokes.
- An action in a message is a short verb for its result; Undo is the model action; never the only way to do something (Material: never the only path to a core use case; Apple: a badge or short look is never the only channel).
- Give people a way to reverse an action instead of a confirmation (Apple: no alert for undoable deletes; Material: Undo in the snackbar).
- Announce messages to assistive technology; use several channels, not colour alone.
- Integrate status near what it describes (Apple: status in the toolbar; Material: inline feedback beside the triggering control).

## Where they differ

- Icons in a toast: Material cautions against icons in a snackbar. Apple gives each notification action an icon and asks for feedback in several channels. Dawid's rule also requires status as icon, word and colour. This system follows Apple: the toast carries its status icon.
- Inline links: Material forbids inline links in a snackbar and wants a text button. Apple does not discuss. This system keeps the action as a link-styled control named with a verb and object (the existing c-toast), which is Material's single action in another look; adopt the "one action, no links inside the sentence" part.
- Container colour: Material uses an inverse (dark) container. Apple does not prescribe. This system uses a raised light surface with the status icon (existing c-toast); it follows neither inverse colour.
- Auto-dismiss: Material allows 4 to 10 s and on web requires inline feedback or an action. Apple's feedback page asks for confirmation only for significant actions. This system follows Apple on when to confirm and takes Material's web rule as the guard (the guide's toast time is 6 s and the result also shows on the page).
- Placement: Material puts the snackbar at the bottom, left- or centre-aligned, not flush to an edge. Apple shows desktop banners at the top right corner of the screen. This system follows its own fixed choice (lower right corner of the window, 16 px in), which keeps Material's "consistent spot, not flush to an edge".
- Capitalisation: Apple uses title case for titles and action labels. This system's writing page sets sentence case.

## Source rules, word for word

Every rule on the source pages this note carries, in the source's own words: each Apple paragraph that opens with a bold rule, and each Material do, don't and caution caption. After each, the rows of the "For this system" table that decide it. `check.py --live` reads the pages again and fails a rule that is missing here or has no row.

### Notifications (https://developer.apple.com/design/human-interface-guidelines/notifications)

Best practices:

- **Provide concise, informative notifications.** → 39
- **Avoid sending multiple notifications for the same thing, even if someone hasn’t responded.** → 13
- **Avoid sending a notification that tells people to perform specific tasks within your app.** → 41
- **Use an alert — not a notification — to display an error message.** → 77
- **Handle notifications gracefully when your app is in the foreground.** → 51
- **Avoid including sensitive, personal, or confidential information in a notification.** → 49

Content:

- **Create a short title if it provides context for the notification content.** → 42
- **Write succinct, easy-to-read notification content.** → 43
- **Provide generically descriptive text to display when notification previews aren’t available.** → 59
- **Avoid including your app name or icon.** → 39
- **Consider providing a sound to supplement your notifications.** → 58

Notification actions:

- **Provide beneficial actions that make sense in the context of your notification.** → 40, 53
- **Avoid providing an action that merely opens your app.** → 54
- **Prefer nondestructive actions.** → 53
- **Provide a simple, recognizable interface icon for each notification action.** → 55

Badging:

- **Use a badge only to show people how many unread notifications they have.** → 52
- **Make sure badging isn’t the only method you use to communicate essential information.** → 52
- **Keep badges up to date.** → 52
- **Avoid creating a custom image or component that mimics the appearance or behavior of a badge.** → 52

Platform considerations > watchOS:

- **Avoid using a short look as the only way to communicate important information.** → 60
- **Keep privacy in mind.** → 60
- **Consider using a rich, custom long-look notification to let people get the information they need without launching your app.** → 60
- **At the minimum, provide a static interface; prefer providing a dynamic interface too.** → 60
- **Choose a background appearance for the sash.** → 60
- **Choose a background color for the content area.** → 60
- **Provide up to four custom actions below the content area.** → 60
- **Keep double tap in mind when choosing the order of custom actions you present as responses to a notification.** → 60

### Managing notifications (https://developer.apple.com/design/human-interface-guidelines/managing-notifications)

Best practices:

- **Build trust by accurately representing the urgency of each notification.** → 50
- **Use the Time Sensitive interruption level only for notifications that are relevant in the moment.** → 50

Sending marketing notifications:

- **Never use the Time Sensitive interruption level to send a marketing notification.** → 50, 57
- **Get people’s permission if you want to send them promotional or marketing notifications.** → 57
- **Make sure people can manage their notification settings within your app.** → 56

### Feedback (https://developer.apple.com/design/human-interface-guidelines/feedback)

Best practices:

- **Make sure all feedback is accessible.** → 11
- **Consider integrating status feedback into your interface.** → 10
- **Use alerts to deliver critical — and ideally actionable — information.** → 05
- **Warn people when they initiate a task that can cause data loss that’s unexpected and irreversible.** → 08
- **When it makes sense, confirm that a significant action or task has completed.** → 03
- **Show people when a command can’t be carried out and help them understand why.** → 04

Platform considerations > watchOS:

- **Avoid displaying an indeterminate progress indicator — such as a loading indicator — in a watchOS app.** → 60

### Loading (https://developer.apple.com/design/human-interface-guidelines/loading)

Best practices:

- **Show something as soon as possible.** → 62
- **Let people do other things in your app or game while they wait for content to load.** → 63
- **If loading takes an unavoidably long time, give people something interesting to view while they wait.** → 65
- **Improve installation and launch time by downloading large assets in the background.** → 66

Showing progress:

- **Clearly communicate that content is loading and how long it might take to complete.** → 64
- **For games, consider creating a custom loading view.** → 66

Platform considerations > watchOS:

- **As much as possible, avoid showing a loading indicator in your watchOS experience.** → 60

### Undo and redo (https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)

Best practices:

- **Help people predict the results of undo and redo as much as possible.** → 67
- **Show the results of an undo or redo.** → 68
- **Let people undo multiple times.** → 69
- **Consider giving people the option to revert multiple changes at once.** → 70
- **Provide undo and redo buttons only when necessary.** → 71

Platform considerations > iOS, iPadOS:

- **Avoid redefining standard gestures for undo and redo.** → 78
- **Briefly and precisely describe the operation to be undone or redone.** → 67

Platform considerations > macOS:

- **Place undo and redo commands in the Edit menu and support the standard keyboard shortcuts.** → 71

### Snackbar: guidelines (https://m3.material.io/components/snackbar/guidelines)

- Do: Keep the snackbar text label to one line long when possible → 26
- Do: On mobile, the text label can be up to two lines long → 26
- Caution: Avoid adding icons to snackbars. If your message needs an icon, consider using a different component such as a dialog. → 28
- Don't: Avoid using stylized text or inline links in snackbars; they can add unwanted complexity. If your message needs a link, add a button instead, or use a different component. → 29
- Don't: The text label shouldn’t share the same color as the text button → 31
- Don't: Don’t use a filled or elevated button in a snackbar, as it draws too much attention → 31
- Do: In wide layouts, extend the container width to accommodate longer text labels → 27
- Caution: An app can apply slight transparency to the container background, as long as text remains clearly legible → 30
- Don't: Avoid significantly altering the shape of a snackbar container → 33
- Do: If an action is long, it can be displayed on a third line → 26
- Do: To allow users to amend choices, display an "Undo" action → 16
- Caution: A dismiss action is unnecessary, as snackbar disappears on their own by default → 15
- Do: Place a snackbar in front of the main content → 34
- Don't: Avoid placing snackbars in front of navigation components → 34
- Do: Adjust the size of the snackbar to avoid blocking elements in focus → 35
- Don't: Don’t let the snackbar fully cover elements in focus → 35
- Don't: Don’t place a snackbar in front of a FAB → 79
- Don't: Don’t place a snackbar behind a FAB → 79
- Don't: Don’t place snackbars flush to one edge of the layout → 34
- Don't: Don’t place consecutive snackbars side by side or next to one another → 12
- Don't: Don’t stack snackbars on top of one another → 12
- Don't: Don’t animate other components along with snackbar animations, such as the floating action button → 36

### Content design - Material Design 3 - Notifications: notifications (https://m3.material.io/foundations/content-design/notifications)

- Do: Prioritize the most important information → 39
- Don't: Don't waste characters on app names, niceties, or unimportant information → 39
- Do: Clearly guide the user to their next action → 40
- Don't: Don't bury next steps → 40
- Do: Be specific to capture user attention → 80
- Don't: Don’t be so generic as to lose value → 80
- Do: Place dynamic text in the notification body, where there is more space. If you place dynamic text in the title, keep it very short. → 45
- Don't: Don’t place dynamic text in a long notification title → 45
- Do: Keep notifications short and information-dense → 44
- Do: SMS messages should be brief and important → 61
- Don't: Don’t use full emails or website links for text length → 61
- Do: Use emoji only to enhance a message → 47
- Don't: Don’t add negative emotions to a message. Don’t replace words with emoji. → 47
- Do: Prioritize straightforward and useful messages → 39, 47
- Don't: Jokes aren’t appropriate for notifications → 47
- Do: Specify the day of the week so that it makes sense if someone reads it the following day → 46
- Don't: Don’t use relative terms like “today” or “tomorrow” → 46
- Don't: Don't prompt the user with a notification or email that might interrupt an important moment → 48
- Do: Use the available space for useful information → 39
- Don't: Don’t waste space repeating information that is already included by the OS → 39
- Do: Make it easy for users to start or stop receiving notifications → 56

## Page sections

Source page format: Material's snackbar has four tabs: overview (bullet summary, placement figure), specs (numbered anatomy figure, colour-role figure, measurement figure, five numbered configurations), guidelines (usage with a snackbar-versus-dialog table, anatomy with one part per section, placement, responsive layout, behaviour, each with do, don't and caution figures) and accessibility (use cases, focus videos, keyboard table, labelling). Its content design notifications page is one rule per section, each with a do and don't pair. Apple's notifications, feedback, loading and undo pages run abstract, best practices with bold lead sentences, content, then platform considerations. The guide page copies Material's order of sections, numbered anatomy, comparison table and keyboard table, and Apple's bold-lead best practices.

| Guide section | Rows |
|---|---|
| Usage | 01, 02, 05, 06, 09, 10, 50, 72-74, 77 |
| Anatomy | 15, 26, 29, 30, 42 |
| Variants | 07, 16, 72, 73 |
| States | none |
| Behaviour | 03, 04, 12-14, 17-20, 23, 34-36, 38, 48, 51, 56, 58, 63, 68-70, 79 |
| Best practices | 08, 11, 39-41, 43-47, 49, 52-55, 57, 62, 64, 65, 67, 71, 75, 76, 80 |
| Do and don't | 07, 12, 14, 28, 29, 75 |
| Specs | 19, 26, 27, 30-34 |
| Accessibility | 11, 21-25 |
| Left out | 37, 59-61, 66, 78 |

### Anatomy

1. **Container**: a raised surface with a 9 px cut (--cut-m) for a toast; banners and callouts use their status's subtle fill. Source: Material's part 1 of the snackbar figure.
2. **Status icon**: the status's icon in its colour, at the start; with the word it makes the status. Source: Apple's feedback "make all feedback accessible" and Dawid's status rule (Material cautions against icons).
3. **Text**: what happened, and what to do if anything; one or two lines. Source: Material's part 4 (supporting text); Apple's notification content.
4. **Action**: optional, one control named with a verb and its object ("Undo", "Open fleet"). Source: Material's part 3 (action); Apple's notification actions.
5. **Close button**: on toasts; banners and callouts that report a state have none. Source: Material's part 2 (optional close affordance).

### Do and don't

1. **Do:** a danger callout on the page, "The tests check failed in worker 1. Open the check to see the 3 failing tests." **Don't:** the same failure as a toast that leaves on its own. Source: Material's web rule on auto-dismissing snackbars; Apple's alerts "provide information in context"; row 75.
2. **Do:** one warning banner under the top bar. **Don't:** three banners stacked under it. Source: Material's "don't stack snackbars"; Apple's "avoid multiple notifications for the same thing"; row 14.
3. **Do:** a toast "Session temet-work deleted." with an Undo action. **Don't:** an alert dialog asking to confirm that everyday delete. Source: Material's Undo do; Apple's "avoid alerts for common, undoable actions"; row 07.
4. **Do:** one toast in the lower right corner; a newer result replaces it. **Don't:** two toasts side by side or stacked. Source: Material's "don't place consecutive snackbars side by side" and "don't stack"; row 12.
5. **Do:** a toast whose text is one sentence and whose one action sits beside it. **Don't:** a toast with a bold word and an inline link inside the sentence. Source: Material's don't on stylised text and inline links; row 29.
6. **Do:** a success toast with its tick icon, the word in the text and the success colour. **Don't:** a toast that shows its status by colour alone, with no icon. Source: Apple's feedback "make all feedback accessible"; Dawid's status rule; row 28.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| messages-01 | Match the message to how significant it is: passive status where people look, interruption only for possible data loss | adopt | Usage table: toast, banner, callout; a blocking choice goes to popover-dialog | messages |
| messages-02 | A toast reports the result of an action people just took; it does not interrupt and needs no action | adopt | Usage table, Toast row | messages |
| messages-03 | Confirm completion only for significant actions; people expect success and need to know when it fails | adopt | Best practice: no toast for routine saves; a failure always reports | messages |
| messages-04 | Show when a command can't be carried out and say why | adopt | Danger toast or callout with what happened and what to do; wording from writing | messages |
| messages-05 | Use an alert dialog, not a message, for critical information that needs a decision | adopt | Usage opening paragraph, link to popover-dialog | popover-dialog |
| messages-06 | Don't interrupt with information people need not act on; show it in context | adopt | Callout and banner in place of an informational dialog | messages |
| messages-07 | No confirmation dialog for common, undoable actions; offer Undo in a toast instead | adopt | Toast variant "Session deleted. Undo" | messages |
| messages-08 | Warn only when data loss is unexpected and irreversible, not when it is the expected result | adopt | Alert dialog rule; link | popover-dialog |
| messages-09 | Nothing interrupts at startup; show a startup problem as a quiet label with cached data | adopt | Banner for a product state such as "Capture is paused on deus" when the product opens | messages |
| messages-10 | Integrate status near the item it describes | adopt | Callout sits next to what it is about; status-label for row status | messages |
| messages-11 | Make all feedback reach people by several channels, never colour alone | adopt | Icon, word and colour on every message; announced to screen readers | status-label |
| messages-12 | Only one toast at a time; an updated one replaces the outdated one; never stacked or side by side | adopt | Behaviour, Toast | messages |
| messages-13 | Don't send several messages about the same thing | adopt | Best practice: one banner per state; the same toast is not repeated | messages |
| messages-14 | One banner at a time; the more serious state shows | adopt | Behaviour, Banner; the stacked-banners don't | messages |
| messages-15 | A toast has at most one action; Dismiss or Cancel as an action is unnecessary | adopt | Anatomy part 4; the close button is separate | messages |
| messages-16 | Offer Undo in a toast to let people reverse what they did | adopt | Toast variant | messages |
| messages-17 | A toast is never the only way to do something; its action is also on the page | adopt | Behaviour, Toast | messages |
| messages-18 | A toast with an action stays until people act or close it | adopt | A toast with an action stays until it is acted on or closed; one without an action closes after the toast time, and hover or focus holds it | messages |
| messages-19 | A toast without an action leaves on its own after 4 to 10 s | adapt | --d-toast (6000 ms), set in motion | motion |
| messages-20 | On the web, what an auto-closing toast says also shows inline near the action (Save becomes Saved) | adopt | Best practice: the trigger shows the result too | messages |
| messages-21 | Announce a toast politely without moving or trapping focus | adopt | role="status" (polite live region); Accessibility | accessibility |
| messages-22 | Give a documented shortcut to move focus to an actionable toast | adopt | A keyboard shortcut moves focus to an actionable toast; the accessibility page names the key and lists it with the others | accessibility |
| messages-23 | When focus leaves a toast it returns to the element that triggered it, or the next logical one | adopt | Accessibility | accessibility |
| messages-24 | Escape closes a toast that has focus; Tab moves through its controls | adopt | Accessibility | messages |
| messages-25 | A message shown on load is announced after the page title | adopt | Banner announced after the page title, no focus | accessibility |
| messages-26 | A toast's text is one line where possible, two at most; a long action goes on its own line | adapt | Width --size-toast (360 px), up to 2 lines; action stays in the row | messages |
| messages-27 | In wide layouts the container grows for longer text, 40 to 60 characters per line | adapt | Fixed 360 px toast; longer text is a sign the message belongs in a callout | messages |
| messages-28 | Avoid icons in a snackbar | adapt | Dawid's rule makes the status icon required; the toast always has its status icon, word and colour; no decorative icons | status-label |
| messages-29 | No stylised text or inline links inside the message sentence; the one action is separate | adopt | Anatomy: text part 3, action part 4 | messages |
| messages-30 | The container is opaque with a shadow so text stays legible | adopt | --surface with --depth-raised; link to elevation | elevation |
| messages-31 | The action's text differs from the label's colour; no filled or raised button in a toast | adapt | Action uses the link line (accent use) from colour; never a primary button | colour |
| messages-32 | Inverse (dark) container colours | adapt | Raised light surface and status icon; the toast stands out by level, not inverse fill | elevation |
| messages-33 | Don't change the container's shape | adapt | Same cut as other surfaces: --cut-m | shape |
| messages-34 | Place the toast in front of the main content, in a consistent spot, never flush to an edge, never over navigation | adapt | Lower right corner of the window, --s4 (16 px) in, above everything; app-shell keeps the nav bar clear | messages |
| messages-35 | Don't fully cover the focused element | adopt | Toast moves up above a focused control near the corner | messages |
| messages-36 | Don't animate other components with the toast | adopt | Only the toast moves; link to motion's "what does not animate" | motion |
| messages-37 | Snackbar sizes on compact screens (48 to 64dp, full width) | leave | outside the desktop-only scope; phones only | messages |
| messages-38 | A toast appears without warning and leaves on its own | adopt | Slide-in from motion; link | motion |
| messages-39 | Write concise, informative messages: the important part first, no product name, no niceties | adopt | Best practice "Write what happened and what to do"; writing owns wording | writing |
| messages-40 | Tell people what they can do; a call to action is concise and specific | adopt | Action named with a verb and its object | writing |
| messages-41 | Don't tell people to do tasks elsewhere in the product in the text; give the action instead | adopt | The action link does the task ("Restart capture") | messages |
| messages-42 | Give a message a short title only where it adds context | adapt | Messages have no title; the first words carry it | messages |
| messages-43 | Complete sentences, sentence case, punctuation; don't truncate | adopt | Writing; text wraps to its line limit | writing |
| messages-44 | Keep text short: title under 29, body under 40 (80 expanded) characters; actions 1 to 2 words | adapt | Toast under 60 characters, banner one line at 1440, action 2 to 3 words (verb and object) | writing |
| messages-45 | Avoid dynamic text in the first words; keep inserted names short | adopt | Names (fleet, session) stay short and go after the verb | writing |
| messages-46 | Name the day, not "today" or "tomorrow", unless the message expires that day | adopt | Writing's dates and times rule; link | writing |
| messages-47 | No jokes, no delight, no emoji in messages | adopt | Writing; also Dawid's "no emoji as decoration" | writing |
| messages-48 | Don't interrupt an important moment such as a first run | adopt | No toasts during a running dialog or setup | messages |
| messages-49 | No sensitive or confidential information in a message | adopt | Best practice: tokens and keys are never shown in a toast | messages |
| messages-50 | Represent urgency honestly: passive, active, time-sensitive, critical | adapt | Callout (passive), toast (active), banner (time-sensitive state), alert dialog (critical); never a higher one for low-priority news | messages |
| messages-51 | When the product is in front, insert new data quietly rather than notify (a new item appears in the list) | adopt | Best practice: no toast for data that simply arrives in the view | messages |
| messages-52 | A count badge shows only unread items; never the only channel; kept up to date; never mimicked | adopt | Count belongs to the nav bar item; link | app-shell |
| messages-53 | Message actions are useful and nondestructive; a destructive one has enough context | adopt | Toast and banner actions never destroy; deletion goes through an alert dialog | messages |
| messages-54 | Don't offer an action that only opens what clicking the message already opens | adopt | The message is not itself a link; its one action is distinct | messages |
| messages-55 | An action can carry an icon that reinforces it | adapt | Actions are text only; the one icon is the status icon at the start | icons |
| messages-56 | Let people opt out of a kind of message in context, saying what they gain or lose | adopt | A banner that recurs offers "Don't show again" where it can be silenced | messages |
| messages-57 | Never send promotional messages without consent; no ads | adopt | Writing: messages report state and results only | messages |
| messages-58 | Sound to supplement notifications, never relied on | adapt | Messages make no sound, so none relies on one: each is seen on screen and announced to screen readers | messages |
| messages-59 | Push notification permission, Focus, scheduled delivery, lock screen, badges on the app icon | leave | outside the desktop-only scope; system notifications on phones and OS level | messages |
| messages-60 | watchOS short and long looks, double tap | leave | outside the desktop-only scope; watch | messages |
| messages-61 | SMS character limits | leave | outside the desktop-only scope; text messages to phones | messages |
| messages-62 | Show something as soon as possible while loading: placeholders replaced as content arrives | adopt | Skeletons from motion's "waiting shows progress"; link | motion |
| messages-63 | Let people keep working while something loads in the background; report the end with a toast | adopt | A long task reports its result in a toast | messages |
| messages-64 | Say that content is loading and how long; determinate when the time is known, indeterminate when not | adopt | Link to progress | motion |
| messages-65 | Give something useful to read during an unavoidably long wait | adopt | A callout with what is happening, in the place of the content | messages |
| messages-66 | Custom game loading views; background asset downloads | leave | outside the desktop-only scope; games and app installs | messages |
| messages-67 | Say what an undo will reverse ("Undo delete session") | adopt | Toast action "Undo"; menu item "Undo delete session" | writing |
| messages-68 | Show the result of an undo: bring the restored item into view and highlight it | adopt | Behaviour: after Undo the restored row scrolls into view and shows selected | interaction |
| messages-69 | Let people undo several times, back to a logical step | adopt | Best practice in behaviour | messages |
| messages-70 | Offer reverting a batch of changes at once | adopt | "Undo 4 changes" when one action changed several items | messages |
| messages-71 | Undo and redo through the standard shortcuts (Ctrl+Z, Ctrl+Shift+Z) and an Edit command; buttons only when needed | adapt | Ctrl replaces Command on Linux; listed on accessibility's keyboard table | accessibility |
| messages-72 | A banner reports a state of the whole product and leaves when the state ends; no close button while the state holds | adopt | Usage table and Behaviour, Banner | messages |
| messages-73 | A callout reports something about this page's content and changes when it does | adopt | Usage table and Behaviour, Callout | messages |
| messages-74 | Field errors stay on the page next to the field, not in a toast | adopt | Usage: link to form | form |
| messages-75 | An error people must act on stays visible (callout), never in a toast that leaves | adopt | The existing do/don't pair | messages |
| messages-76 | Each message carries one status: icon, word and colour together | adopt | Best practice; link | status-label |
| messages-77 | An error is shown as a danger callout or toast with what happened and what to do; an alert dialog only when the error needs a decision | adapt | Apple asks for an alert, not a notification, for an error; here an error that people must act on stays on the page (row 75) and a blocking choice goes to popover-dialog | messages |
| messages-78 | Don't redefine the standard gestures for undo and redo (three-finger swipe, shake) | leave | outside the desktop-only scope; iOS and iPadOS touch gestures | messages |
| messages-79 | A toast is never placed in front of or behind a floating action button | adapt | This system has no floating action button; the toast keeps clear of any fixed control in its corner | messages |
| messages-80 | Be specific: name the thing and what happened; a message so generic it says nothing loses its value | adopt | Best practice: "Session temet-work deleted", not "Done"; writing owns wording | writing |
