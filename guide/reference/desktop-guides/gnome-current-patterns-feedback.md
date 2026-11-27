---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "GNOME Human Interface Guidelines: Feedback (patterns/feedback)"
document: gnome-current
chapters:
  - Feedback (patterns/feedback)
  - Notifications (patterns/feedback/notifications)
  - Toasts (patterns/feedback/toasts)
  - Banners (patterns/feedback/banners)
  - Progress Bars (patterns/feedback/progress-bars)
  - Spinners (patterns/feedback/spinners)
  - Dialogs (patterns/feedback/dialogs)
  - Placeholder Pages (patterns/feedback/placeholders)
  - Tooltips (patterns/feedback/tooltips)
source: https://developer.gnome.org/hig/
pages: 9
read: in full
---

# Feedback (patterns/feedback) (GNOME HIG (current))

## What it covers
Feedback patterns show information about events and status and prompt for a response: notifications (system), toasts (transient, in-app), banners (persistent state), progress bars, spinners, dialogs, placeholder pages (empty states) and tooltips. Each page says when to use the pattern and how to write it.

## Principles
- Match the message to its lifetime: events go in toasts or notifications, ongoing state in banners.
- Prefer undo to confirmation; prefer non-modal feedback to dialogs.
- Do not distract: question whether users need to be told.
- Do not rely on one channel (notifications, tooltips) for essential information.

## Rules and values
### Feedback (patterns/feedback)
- Feedback patterns show information about events and status, and prompt users for a response. Pages: Notifications, Toasts, Banners, Progress Bars, Spinners, Dialogs, Placeholders, Tooltips.

### Notifications (patterns/feedback/notifications)
#### Intro
- Inform users about relevant events: a download or long operation finished, new content, a message received. Figure: notification.
- Shown by the system, so they reach users in other apps. If a message matters only while the app is in use, toasts are better.
#### General Guidelines
- Do not distract needlessly; ask whether users need to know.
- Apps with many events (email, social) should limit frequency (a periodic summary instead of one per message) and let users disable or reduce notifications.
- Remove notifications that are no longer valid (a revoked weather warning, emails since read).
- Do not rely solely on notifications; the app window independently communicates all the information in them.
#### Notification Elements

| Element | Description |
|---|---|
| App Icon | Indicates which app sent the notification |
| Title | Short, concise summary of the triggering event, in header capitalization; understandable from the title alone |
| Body | Optional sentence with extra detail, in sentence capitalization |
| Default Action | Triggered when the body is clicked; dismisses the notification and shows the relevant part of the source app window |
| Actions | Each notification can include up to three buttons |
#### Notification Actions
- Use only when the functionality is often required.
- Related to the content of the notification.
- Do not replace UI controls elsewhere; the same actions are available in the app windows.
- Do not duplicate the default action (a new-mail notification needs no Open button).
#### API Reference
- GIO GNotification.

### Toasts (patterns/feedback/toasts)
#### Intro
- Popup banners with a label and sometimes a button; always transient and user-dismissible. Figure: toast overlay.
#### When to Use
- Messages and actions in the context of using an app, typically after a user action; a common use is an undo button after a destructive action.
- Transient, so best for single events, not ongoing states (banners serve those).
- Shown only in the app window, so for feedback useful while the app is in use; otherwise use a notification.
#### Guidelines
- Short, simple title.
- Not always a button; only if directly relevant and generally useful.
- Positioned toward the bottom of the parent window, horizontally centred, not over a particular area.
- Titles use the informal heading style.
#### API Reference
- Libadwaita AdwToast.

### Banners (patterns/feedback/banners)
#### Intro
- A strip along the top of a view with a title and an optional button, for persistent states: app offline, document read-only; also supplementary information about special locations or items. Figure: banner.
#### When to Use
- Banners do not hide automatically; they show for ongoing periods, suiting states or location-specific information.
- Not for events, one-time messages or short-lived states (use notifications or toasts).
- They are deliberately attention-grabbing, so only for important information.
#### Guidelines
- A single title, short and to the point, in informal heading style; no lengthy explanations; precise factual statements.
- Good titles: "Metered network ‒ automatic updates paused", "Unlock to change settings", "Working offline".
#### API Reference
- Libadwaita AdwBanner.

### Progress Bars (patterns/feedback/progress-bars)
#### Intro
- Indicate task progress, typically the proportion completed, unlike spinners. Most suitable for long tasks (rule of thumb: over 30 seconds); shorter tasks suit spinners. Figure: progress bar.
#### The Bar
- The bar indicates the time remaining; calculate it accurately if possible, otherwise estimate.
- Overestimates: pause at 100% with text such as "Almost done". Underestimates: skip ahead as needed.
- If time cannot be estimated, activity mode moves the bar back and forth without showing progress; avoid it wherever possible, especially for long periods.
#### Progress Text
- Give a text label saying how much is done. Shorter tasks use task units: "13 of 19 images rotated", "12.1 of 30 MB downloaded".
- Long tasks can show time remaining alone or with progress detail; an estimate uses "about": "About 3 minutes left".
#### Task Stages
- With staged tasks, make one composite estimate for the whole task; mention stages only when relevant.
- When part of a task can be estimated and part cannot, the bar may enter activity mode for that part; not for long, and keep mode changes to an absolute minimum.
#### Subtasks
- For simultaneous subtasks (several downloads) show one bar of combined progress.
- Rarely show a bar per subtask, only if per-subtask progress is useful or a subtask may need pausing or stopping.
#### Thin Progress Bars
- For background progress where text matters less: smaller than regular bars, no status text, attached to the bottom of the header bar. Figure: thin progress bar.
#### General Guidelines
- Potentially destructive or resource-intensive operations may get pause and/or cancel buttons.
- Display bars inline, close to the items or controls representing the task.
- Progress windows (secondary windows with bars) are not recommended: the effect of closing is unclear and they obscure controls and content.
#### API Reference
- GTK 4 GtkProgressBar.

### Spinners (patterns/feedback/spinners)
#### Intro
- Indicate ongoing progress on an action. Figure: spinner.
#### When to Use
- Show progress whenever an operation takes more than around three seconds, to show it is happening and no error occurred; under three seconds needs no indicator.
- Spinners show neither proportion nor time remaining, so suit shorter operations; over 30 seconds suggests a progress bar.
#### General Guidelines
- Do not show spinners briefly (distracting); for variable operations show the spinner only after some time has passed.
- Place near or within the related UI elements.
- Generally only one spinner at a time.
- A label next to a spinner may clarify the task.
- If shown long, add a progress label: a percentage, time remaining, or sub-component progress (items downloaded, pages exported).
#### API Reference
- GTK 4 GtkSpinner.

### Dialogs (patterns/feedback/dialogs)
#### Intro
- Dialog windows present options, choices or information that users must respond to in order to continue. Two types: alert dialogs and action dialogs.
#### Alert Dialogs
- Present a message or question with one to three response buttons. Right when the user must see and respond; disruptive, so consider alternatives. Figure: alert dialog.
#### Confirmation Dialogs
- A standard alert dialog that checks the user wants to do an action before it runs. Two buttons: confirm and cancel.
- Destructive actions always get either a confirmation dialog or an offer to undo (typically a toast). People click through confirmations habitually, so undo is typically better: no interruption, recovery from errors, more time to change their mind.
- When undo is impossible, a confirmation dialog is still recommended: it alerts to risk, clarifies which action will be taken and allows cancelling.
#### Error Dialogs
- Alert dialogs presenting an error, often with a single close button. Avoid where possible (disruptive); toasts suit simple non-critical errors.
#### Action Dialogs
- Present options and/or information about an action before it runs (Print, Save). Figure: action dialog.
- They obscure the parent window and force a context switch, so inline controls are often better (compose email in the primary window).
- Action dialogs have a header bar, a heading describing the action, and two primary buttons: one carries out the action, one cancels.
- Label the affirmative button with a specific imperative verb (Save, Print), not OK or Done.
- If options must be chosen first, keep the affirmative button insensitive until they are.
#### General Guidelines
- Never pop up a dialog unexpectedly; only in immediate response to a deliberate user action.
- Dialogs always have a parent window and are modal to it.
- On opening, give initial keyboard focus to the component the user is expected to operate first (important for keyboard users).
- The cancel button comes first, before the affirmative button; on the left in left-to-right locales (so users learn of cancelling before the affirmative button).
- Return activates the affirmative button, except when its action is irreversible, destructive or inconvenient; if no button is appropriate as default, set none.
- Esc activates the cancel button, if there is one. A single-button alert dialog can bind both Esc and Return to that button.
#### API Reference
- Libadwaita AdwAlertDialog.

### Placeholder Pages (patterns/feedback/placeholders)
#### Intro
- Fill a view with an image, a heading and an optional line of text where content would usually be. Two styles: illustration (colourful graphic) and symbolic (simple monochrome icon). Figures: illustration and symbolic placeholders, light and dark.
#### When to Use
- Illustration style: mainly the main view of an empty app, to avoid an awkward empty first state; gives guidance, sets a positive note, builds a relationship. Only when the initial empty state is unavoidable.
- Symbolic style: other spaces that often hold content but are empty (empty folders, albums, search results).
#### Guidelines
- Every placeholder has a heading that states the empty state and gives guidance ("Empty Folder").
- Often add a description with extra guidance ("Use the + button to add items.").
- Can add controls for relevant actions (add content, start a setup assistant); a place where the suggested button style fits.
- Illustration placeholders in onboarding: rich and colourful image, positive and upbeat text, may address the user directly.
- Symbolic placeholders: subtle; default symbolic icon colour; neutral text tone.
#### API Reference
- Libadwaita AdwStatusPage.

### Tooltips (patterns/feedback/tooltips)
#### Intro
- Tooltips can be set for any UI element; mainly say what controls (often icon buttons) do, but may show extra information about content.
#### When to Use
- All controls in primary window header bars have tooltips. Elsewhere only when really useful: information users look for or that improves the experience (the full URL of a link; a syntax error in a code editor).
- Otherwise keep usage minimal: they get in the way when shown by accident and are not always accessible (touch). Never rely on them for essential information.
- If one control in a container has a tooltip, all the others in it do too.
#### Tooltip Text
- Short, in header capitalization.

| Good tooltip | Bad tooltip |
|---|---|
| Recently Used Documents | Open recently used documents |
| Grid View | Switch to grid view |
| Fullscreen | Show the current image in fullscreen mode |

- For controls that already have labels, do not repeat the label; add useful information or rephrase.

| Button label | Tooltip |
|---|---|
| Open… | Select a File |
| Add user… | Create an Account |
| Connect | Open Address |

- Standard tooltip labels:

| Button | Tooltip | Notes |
|---|---|---|
| Go back | Back | |
| Search | Search | Sometimes specify the content type: Search Documents |
| Primary menu | Main Menu | |
| Secondary menu | Menu | Where possible name the item the menu applies to: Document Menu |
| New tab | New Tab | |
| Open bookmarks | Bookmarks | |
#### API Reference
- GTK 4 GtkTooltip.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| gnc-05-01 | Notifications tell users about relevant events (finished downloads, new content, messages). | leave | outside the desktop-only scope: system notifications are operating-system plumbing | - |
| gnc-05-02 | Use toasts, not notifications, for messages relevant only while the app is open. | adopt | | messages |
| gnc-05-03 | Do not distract: question whether users need the notification; limit frequency; offer an option to reduce or disable. | adopt | | messages, principles |
| gnc-05-04 | Remove notifications that are no longer valid. | adopt | | messages |
| gnc-05-05 | The app window independently shows all information a notification carries. | adopt | | messages |
| gnc-05-06 | Notification elements: app icon, title (header capitalization, understandable alone), optional body (sentence case), default action, up to three buttons. | adapt | Use the same structure for an in-page message: icon, title, optional body, up to three actions; sentence case title | messages, writing |
| gnc-05-07 | Notification actions only for frequently needed functions, related to the content, not replacing app controls, not duplicating the default action. | adopt | | messages |
| gnc-05-08 | Toasts: transient, user-dismissible popup banners with a label and sometimes a button. | adapt | A transient message component with a dismiss control; no timeout shorter than the motion token allows reading | messages |
| gnc-05-09 | Toasts show events after a user action, often an undo button after a destructive action. | adopt | | messages, interaction |
| gnc-05-10 | Toasts suit single events; banners suit ongoing states. | adopt | | messages, inline-message |
| gnc-05-11 | A toast has a short, simple title and a button only when directly relevant and useful. | adopt | | messages |
| gnc-05-12 | Toasts sit toward the bottom of the window, horizontally centred, not over a specific area. | adapt | Bottom centre of the 1440px page frame | messages, layout |
| gnc-05-13 | Toast titles use informal heading style. | adopt | | messages, writing |
| gnc-05-14 | Banners: a strip along the top of a view with a title and optional button, for persistent states (offline, read-only). | adapt | Inline message at the top of the view with icon plus word plus colour | inline-message, messages |
| gnc-05-15 | Banners do not auto-hide; do not use them for events or short-lived states. | adopt | | inline-message |
| gnc-05-16 | Banners are attention-grabbing, so only for important information. | adopt | | inline-message |
| gnc-05-17 | Banner has one short factual title in informal heading style ("Working offline"). | adopt | | inline-message, writing |
| gnc-05-18 | Progress bars for tasks over about 30 seconds; spinners for shorter ones. | adopt | | progress |
| gnc-05-19 | The bar shows time remaining, calculated or estimated; pause at 100% with "Almost done" when over-estimated; skip ahead when under-estimated. | adopt | | progress |
| gnc-05-20 | Activity (indeterminate) mode only when time cannot be estimated; avoid, especially for long periods. | adopt | | progress |
| gnc-05-21 | Progress text in task units ("13 of 19 images rotated", "12.1 of 30 MB downloaded") and, for long tasks, "About 3 minutes left". | adopt | | progress, writing |
| gnc-05-22 | Staged tasks give one composite estimate; mention stages only if relevant; keep mode changes to a minimum. | adopt | | progress |
| gnc-05-23 | Simultaneous subtasks show one combined bar; per-subtask bars only when needed or when a subtask can be paused. | adopt | | progress |
| gnc-05-24 | Thin progress bar for background progress, no text, attached to the bottom of the header bar. | adapt | A 2px bar along the bottom edge of the top bar, per the button loading bar in the button note | progress, top-bar |
| gnc-05-25 | Offer pause or cancel on destructive or resource-heavy operations. | adopt | | progress, button |
| gnc-05-26 | Show progress inline, close to the item that represents the task. | adopt | | progress |
| gnc-05-27 | Avoid progress windows. | adopt | | progress, popover-dialog |
| gnc-05-28 | Show an indicator when an operation takes more than about three seconds; none under three. | adopt | | progress |
| gnc-05-29 | Spinners show no proportion; use for shorter operations; over 30 seconds a progress bar. | adopt | | progress |
| gnc-05-30 | Do not flash spinners briefly; delay the spinner for variable operations. | adopt | | progress, motion |
| gnc-05-31 | Place a spinner near or inside the related element; one at a time; optional label; long waits add percent, time left or item counts. | adopt | | progress |
| gnc-05-32 | Alert dialogs: a message or question with one to three buttons, only when a response is essential; they are disruptive. | adopt | | popover-dialog |
| gnc-05-33 | Confirmation dialogs have two buttons: confirm and cancel. | adopt | | popover-dialog |
| gnc-05-34 | Destructive actions always get a confirmation or an undo; undo is typically better. | adopt | | popover-dialog, messages |
| gnc-05-35 | Where undo is impossible, still confirm: alert to risk, name the action, allow cancel. | adopt | | popover-dialog |
| gnc-05-36 | Avoid error dialogs; use toasts for simple non-critical errors; an error dialog has a single close button. | adopt | | popover-dialog, messages |
| gnc-05-37 | Action dialogs have a header bar, a heading describing the action, and two primary buttons (do it, cancel); prefer inline controls when possible. | adapt | A dialog with a title bar area, heading, two buttons | popover-dialog |
| gnc-05-38 | Affirmative button uses a specific imperative verb (Save, Print), not OK or Done. | adopt | | popover-dialog, button, writing |
| gnc-05-39 | Keep the affirmative button insensitive until required options are chosen. | adopt | | popover-dialog, form |
| gnc-05-40 | Never pop up a dialog unexpectedly; only after a deliberate user action. | adopt | | popover-dialog |
| gnc-05-41 | A dialog always has a parent window and is modal to it. | adapt | A modal dialog over the page with a scrim | popover-dialog |
| gnc-05-42 | On opening a dialog, give keyboard focus to the first control to operate. | adopt | | popover-dialog, accessibility |
| gnc-05-43 | Cancel button first, on the left in left-to-right locales, before the affirmative button. | adapt | Apple says otherwise: reference/apple-desktop/2014-panels-dialogs-alerts.md: Apple puts the default button at the right and Cancel to its left; same left-to-right order, with the default at the right end | popover-dialog, button |
| gnc-05-44 | Return activates the affirmative button unless its action is irreversible, destructive or inconvenient; set no default if none fits. | adopt | | popover-dialog, interaction |
| gnc-05-45 | Esc activates cancel; a single-button alert binds both Esc and Return to it. | adopt | | popover-dialog, interaction |
| gnc-05-46 | Placeholder pages fill an empty view with an image, a heading and an optional line of text. | adopt | | messages, page-header |
| gnc-05-47 | Illustration placeholder only for an unavoidable empty initial state of the main view; colourful and upbeat; may address the user. | adapt | A flat illustration from palette tokens; upbeat copy only | messages, images |
| gnc-05-48 | Symbolic placeholder for other empty spaces (folders, albums, search results). | adopt | | messages, icons |
| gnc-05-49 | Every placeholder has a heading naming the empty state ("Empty Folder"). | adopt | | messages, writing |
| gnc-05-50 | Add a description of how to add items ("Use the + button to add items."). | adopt | | messages, writing |
| gnc-05-51 | Add relevant action controls, with the suggested style where fitting. | adopt | | messages, button |
| gnc-05-52 | Symbolic placeholders are subtle: default icon colour, neutral text. | adopt | | messages |
| gnc-05-53 | All controls in primary header bars have tooltips; elsewhere only when really useful. | adopt | | tooltip, top-bar |
| gnc-05-54 | Keep tooltips to a minimum; never rely on them for essential information. | adopt | | tooltip, accessibility |
| gnc-05-55 | If one control in a container has a tooltip, all its siblings do. | adopt | | tooltip |
| gnc-05-56 | Tooltip text is short, in header capitalization, a noun phrase ("Grid View"), not a sentence. | adapt | Short noun phrase, sentence case | tooltip, writing |
| gnc-05-57 | On labelled controls, a tooltip adds information or rephrases ("Open…" gives "Select a File"). | adopt | | tooltip, writing |
| gnc-05-58 | Standard tooltip labels: Back, Search (or Search Documents), Main Menu, Menu (or Document Menu), New Tab, Bookmarks. | adapt | Same wording, sentence case ("Main menu") | tooltip, writing |
