---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "OS X Human Interface Guidelines (2014): OS X Technologies"
document: OS X Human Interface Guidelines (2014)
source: https://aresluna.org/ui-style-guides/Apple%20Mac/OS%20X%20Human%20Interface%20Guidelines%20%282014%29.pdf
pdf_pages: "234-288"
printed_pages: "234-288"
chapters: [App Extensions, Notification Center, iCloud, Mission Control, Auto Save and Versions, The Finder, The Dock, Game Center, In-App Purchase, Accessing User Data, Preferences, VoiceOver and Accessibility, Colors and Fonts Windows, Printing, User Assistance, Dashboard, Gatekeeper, Security, The Multiuser Environment, Spotlight, Automator, Services, Sharing]
read: in full
guide_pages: [principles, popover-dialog, icons, dashboard, colour, card, progress, messages, interaction, status-label, data-table, form, inline-message, nav-item, shape, writing, button, top-bar, tool-page, accessibility, app-shell, motion, menu, reading-page, tooltip, text-field, panel, spacing]
---

# OS X Human Interface Guidelines (2014): OS X Technologies

## Chapter structure

Part VI, "OS X Technologies", opens with a contents page (PDF 234) listing 26 chapters; this note covers the first 23
(PDF 234-288); Drag and Drop, Keyboard Shortcuts and Pointers are in `2014-drag-keyboard-pointers.md`. Each chapter is
short (one to eight pages): what the OS feature is, a screenshot of it, then bold imperative guidelines, each with an
explanation and an Apple app as the example. Most chapters point to a programming guide for the code. Tables: 44-1
(types of app extensions). Bullet lists: notification styles, Gatekeeper settings, Keychain benefits, limited-privilege
restrictions, service information. App Extensions has sub-sections for Today, Share, Action and Finder Sync
extensions; Accessing User Data has Calendar Data and Contacts Data. Dashboard and Mission Control have almost no
rules.

## Rules

### App Extensions

- Extensions give access to focused parts of an app while users are in another (host) app; they ship inside a
  containing app from the App Store.
- Table 44-1: Today widget (quick update or task in the Today view of Notification Center); Share (post to a website or
  share content with others); Action (manipulate or view content within another app); Finder Sync (file sync status in
  the Finder).
- Enable a single task. An extension is not a mini version of the app; it performs a narrowly scoped task, like a
  modal task.
- Keep user interactions limited and streamlined: a few clicks or gestures, then back to the earlier context (post an
  image with one click).
- Incorporate the containing app's name into each extension's name; each extension has a unique name.
- In most cases, use the containing app's icon. Don't replicate OS X icons or images of Apple products.
- Avoid displaying a modal view on top of an extension; avoid layering modal views.

#### Today Widgets

- Approach the widget with the goal of earning a place among the user's most important items.
- Look at home in Notification Center: use the vibrant dark appearance and the default margins; draw content, not
  backgrounds or custom materials. OS X draws the app icon and title above the widget.
- Use the system font in the colour that matches the text's meaning (labelColor for primary, secondaryLabelColor for
  less important text).
- Provide a Notification Center experience: avoid making users scroll vertically to see the widget (it may expand, but
  not take too much height); avoid horizontal scrolling (it clashes with the dismiss gesture; use a fixed-size table);
  minimise interaction and typing; cache data so information shows immediately.
- If appropriate, let people open the app from the widget, by making the whole widget clickable or an item clickable to
  open the app focused on it. Don't provide an "Open App" button. Keep giving useful information in the widget; a
  widget whose only job is to launch the app is not wanted.

#### Share Extensions

- Reached from the Share menu (Share button or contextual menu) or Notification Center; usually takes the current
  context or selection as input.
- As much as possible, use the system-provided compose UI.
- Consider showing the progress of a long upload in the containing app; people expect to return to their context at
  once after Post; don't send a notification for every completed upload; notify if there is a problem.

#### Action Extensions

- Chosen from the Share menu, a toolbar button, or a button that appears over selected content. Two types: viewer (shows
  content without changing it) and editor (edits it and replaces the original once confirmed; Markup). OS X lists only
  extensions that handle the current content type.
- If appropriate, show the Action extension UI within the host app's context.
- Use a monochromatic version of the app icon (a stencil); a Share extension uses the full-colour icon. Several Action
  extensions can share a family of icons related to the app icon. An Action extension can be a toolbar item.

#### Finder Sync Extensions

- Provide sync badges, contextual menu items and Finder toolbar buttons for a synced folder.
- Use badges sparingly: badge files that are not synced rather than every synced file.

### Notification Center

- Two views: Today (an editable list of widgets) and Notifications (a sectioned list of recent items from chosen apps).
- Notify when a message arrives, an event is near, new data is available or a status changes. Local notifications are
  scheduled on the device; remote ones are pushed by a server. In the foreground, the app passes the information in its
  own way.
- Support as many notification styles as possible: banner (small view in the upper-right corner, disappears after a few
  seconds, with the small app icon), alert (standard alert, needs interaction to dismiss, with message, informative
  text, buttons and app icon), badge (small red oval with the count of pending items over the Dock icon; numbers only,
  size and colour fixed), sound (with any of the others).
- Respect users' Notification Center preferences.
- Don't use Notification Center to display error messages; use an alert in the app, with an action button that fixes
  the problem ("Turn WiFi On").
- Keep badge contents up to date; update as soon as users attend to the information. Zero removes the related items.
- Don't use a badge for anything but pending notifications; users may turn badges off.
- Don't copy the appearance of a badge.
- Don't send multiple notifications for the same event.
- Choose an appropriate default style: an alert for information users need right now, only when they'd rather be
  interrupted than miss it; never a banner for critical information, because it disappears.
- Provide a custom message without the app name (OS X adds it).
- A message doesn't rely on alert buttons to be understood; focuses on the information, not on what to click or how to
  open the app; fits in one or two lines; uses sentence-style capitalization and ending punctuation, a complete
  sentence where possible. Don't truncate it yourself.
- Label alert buttons with what they do (Snooze); OS X may truncate labels.
- Provide a sound users can choose to hear; a custom sound is short, distinctive and professionally produced.

### iCloud

- Aim for transparency: users don't think about where content is or which version they see.
- Respect the user's iCloud account: store user-created information, not app resources or content you can regenerate.
- Decide which information to store; store preferences only if users want them on every device (open files, not exact
  window positions); some preferences are better on the app's server.
- Behave reasonably when iCloud is unavailable; document apps show "Waiting" in the Open dialog; non-document apps can
  show that changes won't reach other devices until access returns.
- If appropriate, make it easy to enable iCloud: one choice, offered when the app opens, for all content.
- Let users choose which documents to store in iCloud; iCloud stays the default; allow saving on the Mac only.
- Warn users that deleting a document removes it from every device; confirm before deleting.
- Tell users about conflicts as soon as possible, but only when necessary; resolve automatically where possible;
  otherwise show the conflict unobtrusively and make versions easy to compare and choose.
- Include iCloud content in searches.

### Mission Control

- Shows all desktops, full-screen windows, Dashboard and the Dock; entered by keys, gesture or hot corner.
- Respect the "enter Mission Control" gesture: it must work at all times, whatever the app is doing.

### Auto Save and Versions

- With Auto Save the system writes document data as needed; Versions lets users browse and restore earlier versions.
- Avoid implying users will lose their work unless they choose File > Save; Save is for naming and placing a document.
  Save content in an untitled document automatically unless the user closes the window and declines to name it.
- As much as possible, avoid the dot in the close button that marks unsaved changes; only non-document apps show it
  regularly. When Auto Save is unavailable (disk full) the dot shows and the title bar menu says "Not Saved". Also avoid
  the dot beside the name in the Window menu.
- Don't ask users to save when they log out, restart or quit. Show a Save dialog only when users close a window whose
  content has never been named; otherwise save automatically.

### The Finder

- Give the app bundle the .app extension; the Finder shows or hides extensions per the user's setting.
- Supply Finder information in an Info.plist.
- Add the right filename extension to documents users create; file and creator types are optional.
- Avoid changing the creator type of existing documents made by other apps without explicit consent.
- Include a Quick Look generator for documents in formats other than HTML, RTF, plain text, TIFF, PNG, JPEG, PDF and
  QuickTime movies.
- Report disk size or usage consistently with the Finder and Activity Monitor: use GB (1,000,000,000 bytes), not GiB
  (1,073,741,824 bytes, 2^30).

### The Dock

- Take the Dock's position into account when creating or resizing windows; don't create windows that overlap it, and
  don't let users move or resize windows behind it.
- Respond to a click on the Dock icon: not running, open a new window (untitled in a document app, otherwise the main
  window); running, activate and bring unminimized windows forward, minimized ones stay; if all are minimized, restore
  the last one; if none are open, open a new window.
- Don't assume users want running indicators.
- Use badging for noncritical status information, unobtrusively (App Store update count); when there is nothing, the
  badge disappears, it doesn't show 0.
- Use bouncing only for serious information that needs attention; stop as soon as the user has dealt with it.

### Game Center

- Use the standard Game Center UI for most games; a custom UI to match a game's look is not necessarily better.
- Keep Game Center features consistent across versions of a game, but design the OS X app for the platform (not the
  iOS rounded-rectangle icon).
- Don't add custom UI to prompt sign-in; Game Center does it.
- Let users turn off voice chat; disable it by default; make turning it off obvious.
- Indicate when voice chat is on, and if possible who is speaking.

### In-App Purchase

- Store Kit authorises purchases; the app designs its own store. Products must be registered in the App Store.
- Integrate the purchasing interface elegantly with the app, not as a clumsy addition.
- Don't alter the default confirmation dialog, which prevents accidental purchases.

### Accessing User Data

#### Calendar Data

- Don't modify a user's Calendar data without permission; before a group change with significant effect, fully inform
  the user of what the app will do.
- Don't modify a user's Reminders data without permission; the same rule for group changes.

#### Contacts Data

- Show only the contact data relevant to the app (Mail shows email addresses).
- Don't use developer terms in the UI ("people picker", "picker"); name a contact window by its content as it relates to
  the app (Addresses, Contacts).
- Limit new UI from an action plug-in to a single window; anything more launches a separate app.
- Don't add UI to the Contacts app itself (no preferences pane); appear in its contextual menu instead.

### Preferences

- Preferences are settings the app remembers between sessions, for appearance and behaviour.
- Be picky about which features get preferences; focus on what users really want to change.
- Don't provide preferences that affect systemwide settings (sidebar icon size, Dock indicators); don't encourage users
  to change how the app handles automatic saving.
- Ensure users rarely need to reset preferences; settings changed every session or every task belong in a menu item or a
  panel control, not in preferences.
- Don't provide a preferences toolbar item; app preferences go in the app menu, document preferences in the File menu.

### VoiceOver and Accessibility

- Focus first on ease of use; supply descriptive information for assistive technologies.
- Don't override the built-in accessibility features (full keyboard operation of the UI).
- Avoid relying solely on one type of cue: colour coding is always redundant to text, position or highlighting; let
  users pick colours; make sound cues available visually; use the standard system alert sound, which users can pair
  with a visual flash.
- Provide keyboard-only alternatives; support full keyboard access in all custom elements (navigate and activate
  windows, menus, controls and system features by keyboard alone).
- Don't override keyboard navigation settings or the shortcuts used by assistive technologies; theirs take precedence.
- As much as possible, provide alternatives to drag and drop, except where it is intrinsic (dragging icons in the
  Finder).

### Colors and Fonts Windows

- Use the system Colors window (five colour models) rather than a custom colour picker.
- Use the Fonts window (standard and minimal versions; Typography inspector from its action menu) rather than a custom
  font picker.

### Printing

- Use the standard printing dialog instead of a custom one.

### User Assistance

- Two help features: help tags (short, context-sensitive) and Apple Help (full topics and tasks in Help Viewer).
- Don't create a custom help viewer; users seeking help are often frustrated and shouldn't learn a new mechanism.
- Apple Help is reached by the Help menu (last menu; first item the system Spotlight for Help search field, second
  "AppName Help"), Help buttons (send a search term or anchor), or a Help item first in a contextual menu.
- Only display a Help button where contextually relevant help exists; the Help menu is always there.
- Help tags appear when the pointer rests on an element for a few seconds, vanish when it leaves, and hide after about
  10 seconds if the pointer doesn't move. They differ from expansion tooltips, which show the full text of a truncated
  cell.
- Describe briefly what the element does; if it takes more than a few words, reconsider the design.
- In general, don't name the element in the tag; if you must, use the same name everywhere in the documentation.
- Describe only the element under the pointer.
- Describe controls unique to the app, not system controls (resize controls, scrollers).
- Focus on the action; begin with a verb ("Restores default settings", "Add or remove a language from the list").
- Use the fewest words: at most 60 to 75 characters; one concept; articles may be omitted; localisation adds 20 to 30
  percent.
- Use sentence-style capitalization.
- In general, use a sentence fragment; a full sentence ends with punctuation.
- Consider contextually sensitive tags, with different text per control state.

### Dashboard

- Dashboard shows widgets in a heads-up layer with one keystroke or gesture; widgets are small and narrowly focused.
  No further rules; the detail is in Dashboard Programming Topics.

### Gatekeeper

- Users choose to allow all apps, only Mac App Store apps, or Mac App Store and Developer ID apps (default). Unsigned
  apps are blocked with a warning.
- Vend the app from the Mac App Store, or sign it with a valid Developer ID.

### Security

- Factor privileged code into a separate process.
- Avoid storing passwords and secrets in plain-text files; use a keychain.
- Avoid inventing authentication schemes; use the authorization APIs.
- Be wary of code loaded or called from privileged code (no plug-ins, no system or popen).
- Avoid inappropriate assumptions: more than one user may be logged in; keychains may not be files.
- When feasible, don't rely solely on passwords; be ready for smart cards and biometrics.
- Use Keychain Services for sensitive data: a consistent experience, settings per group or per keychain, and Keychain
  Access to manage them.

### The Multiuser Environment

- Several users can be logged in at once (fast user switching).
- Be prepared for multiple users with different privileges: limited users may not reach all System Preferences panes,
  modify the Dock, change their password, burn discs, open certain apps or visit certain websites; only administrators
  write to /Applications.
- Don't assume the home directory is local; it may be a network volume.
- Name shared resources (caches, shared memory, semaphores, named pipes) with the session ID.

### Spotlight

- Use Spotlight to give advanced file search within the app (search for selected text, show results in a window).
- Consider Spotlight-powered search instead of a Finder-based Open dialog, so users find files by meaningful attributes
  rather than by location and name.
- Consider Spotlight behind the scenes to find needed files (back up every image wherever it is).
- Use Search Kit, not Spotlight, for fine-grained text search inside documents or database records.
- Include a Quick Look generator for uncommon formats; supply a Spotlight importer describing the file's metadata.

### Automator

- Actions are small, narrowly defined tasks users stack into workflows; ship a basic set with the app.
- Minimise the height of an action; use a pop-up menu instead of radio buttons, even for two choices.
- Don't use group boxes.
- Avoid tab views; use hidden tab views to switch control sets.
- Avoid labels that repeat the action's title or description.
- Conserve space: a disclosure triangle for optional settings, small controls and 10-point margins.
- Provide feedback with the right progress indicator.

### Services

- Services let apps offer capabilities to each other through the Services submenu of the app menu; an app vends data
  types, a menu command and an optional shortcut; the host app's shortcut wins a conflict.
- Give each service a short, focused, unique title that says exactly what it does; duplicates get the app name added.
- Title-style capitalization, usually without articles ("Look Up in Dictionary", "Make New Sticky Note").
- Avoid an "Open in My App" service; the Finder's Open With covers it.
- Don't use services for sharing user content; use a Share extension.

### Sharing

- The Share menu shows the built-in features and extensions that fit the context (a photo site only when a photo is
  selected).
- In general, use the Share button for content users want to share with other people (AirDrop, Mail, Messages, social
  services).
- Don't use the Share menu to edit content or pass it between apps; use a separate Export menu, and an Action menu for
  actions such as Duplicate, Move to Trash or Get Info. Share doesn't replace the Action menu.
- Add a Share item to the File menu with the same items and wording as the Share button.
- Sharing Service and the Social framework can integrate social networks into the app.

## What still holds

- Notifications: never for errors; never several for one event; the urgent ones interrupt, the rest don't; a message
  that stands alone in one or two lines, without the app name or instructions on what to click.
- A count badge only for pending items, kept current, gone at zero rather than showing 0.
- Auto save: the user's work is saved without being asked; Save names and places; no "save changes?" on quit.
- Ask before changing a person's own data, and say in full what a bulk change will do.
- No developer terms in the interface.
- Settings: few, decisive, rarely reset; per-session choices in a menu or panel, not settings; no settings button in a
  toolbar.
- Accessibility: keyboard alternatives for everything, colour never the only cue, sound cues shown visually, no
  overriding assistive shortcuts, an alternative route for every drag.
- Tooltip text: describes the one element, starts with a verb, 60 to 75 characters at most, sentence case, a fragment.
- Help is reachable from one place; a contextual help button only where specific help exists.
- Sizes as users see them elsewhere: GB of 10^9 bytes.
- Secrets never in plain text; no home-made authentication.
- Not taken: extensions, Notification Center, iCloud, Mission Control, the Finder, the Dock, Game Center, In-App
  Purchase, Contacts and Calendar frameworks, Dashboard, Gatekeeper, Spotlight, Automator and Services as OS features.
  The system draws none of them.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2014-technologies-01 | An extension performs one narrowly scoped task, not a mini version of the app | leave | outside the desktop-only scope; OS app extensions | principles |
| 2014-technologies-02 | Keep a focused task to a few clicks and return users to their context at once | adopt | Quick actions and popovers finish in a few steps and return focus to where they started | principles, popover-dialog |
| 2014-technologies-03 | Name extensions with the containing app's name and use its icon | leave | outside the desktop-only scope | icons |
| 2014-technologies-04 | Avoid a modal view on top of another modal view | adopt | No dialog opens over another dialog | popover-dialog |
| 2014-technologies-05 | Today widget: vibrant dark appearance, default margins, no custom backgrounds | leave | outside the desktop-only scope; Notification Center widgets (and dark theme only) | dashboard |
| 2014-technologies-06 | Text colour by meaning: primary and secondary label colours | adapt | `--text` for primary, `--text-muted` for secondary (colour and typography pages) | colour |
| 2014-technologies-07 | A small summary view shows its information without scrolling in either direction | adapt | Dashboard cards show their content without inner scroll; a card that needs more links to a page | dashboard, card |
| 2014-technologies-08 | Minimise typing and interaction in a glanceable summary | adopt | | dashboard |
| 2014-technologies-09 | Cache data so a summary shows recent information at once while it updates | adopt | Show the last value with its time, then update | dashboard, progress |
| 2014-technologies-10 | Make a summary item clickable to open the full view focused on it; no "Open App" button; keep the summary useful | adapt | A whole dashboard card or row links to its detail page; no "Open" button | card, dashboard |
| 2014-technologies-11 | Use the system compose UI in Share extensions | leave | outside the desktop-only scope | messages |
| 2014-technologies-12 | Show a long upload's progress in the main app; notify only on a problem, not every completion | adapt | Background transfers show progress in place; a toast appears only on failure | progress, messages |
| 2014-technologies-13 | Action extensions in viewer or editor types; editor replaces content after confirmation | leave | outside the desktop-only scope | interaction |
| 2014-technologies-14 | Monochrome stencil icons for actions, full-colour icon for the app | adapt | Interface icons are one-colour line icons in the text colour | icons |
| 2014-technologies-15 | Use status badges sparingly: mark the exceptions (not synced), not every item | adopt | Mark the rows that need attention only, each with icon, word and colour | status-label, data-table |
| 2014-technologies-16 | Support banner, alert, badge and sound notification styles per user preference | leave | outside the desktop-only scope; OS notification styles | messages |
| 2014-technologies-17 | Respect the user's notification preferences | adopt | Apps that notify honour a per-type on and off setting | messages, form |
| 2014-technologies-18 | Don't deliver error messages as notifications; use an in-app alert with an action that fixes it ("Turn WiFi On") | adopt | Errors appear inline or in a dialog with a fixing action, never only as a passing toast | messages, inline-message |
| 2014-technologies-19 | Keep a count badge current; clear it as soon as the user has seen the items | adopt | | nav-item, status-label |
| 2014-technologies-20 | A badge counts pending items only, numbers only; never used for other critical information | adopt | Count badges hold numbers; status goes in a status label | nav-item, status-label |
| 2014-technologies-21 | Badge is a small red oval | leave | Dawid's rule: no pills or fully rounded shapes; the count badge is a cut-corner rectangle in neutral colours | shape, nav-item |
| 2014-technologies-22 | Don't imitate a system badge | adopt | | nav-item |
| 2014-technologies-23 | Don't send several notifications for one event | adopt | One toast per event; repeats update the existing toast | messages |
| 2014-technologies-24 | Interrupt only for what users must know now; never put critical information in a message that disappears | adopt | Critical information goes in a banner or dialog that stays; toasts only for confirmations | messages |
| 2014-technologies-25 | Notification text omits the app name | adopt | | messages, writing |
| 2014-technologies-26 | Message stands alone without its buttons, states the information not the clicks, one or two lines | adopt | | messages, writing |
| 2014-technologies-27 | Messages in sentence case with ending punctuation, a complete sentence where possible | adapt | Sentence case; a toast or banner may be a fragment without a full stop, as the writing page sets | writing |
| 2014-technologies-28 | Message buttons name what they do (Snooze) | adopt | | messages, button |
| 2014-technologies-29 | Offer an optional, short, distinctive notification sound | leave | outside the desktop-only scope; the system plays no sounds | messages |
| 2014-technologies-30 | Sync is transparent: users don't think about where content lives or which version they see | adopt | Show sync state only when it matters (offline, conflict) | principles, status-label |
| 2014-technologies-31 | Store only user-created data in the user's paid storage; sync only preferences users want everywhere | leave | outside the desktop-only scope; iCloud storage | principles |
| 2014-technologies-32 | When sync is unavailable, say that changes won't reach other devices until it returns | adopt | Offline status with icon, word and colour in the top bar | status-label, top-bar |
| 2014-technologies-33 | Warn and confirm before a delete that removes content everywhere | adopt | Confirmation dialog names the scope of the delete | popover-dialog, writing |
| 2014-technologies-34 | Detect conflicts early, resolve automatically where possible, otherwise show them unobtrusively with versions easy to compare | adopt | | messages, inline-message |
| 2014-technologies-35 | Include all of the user's content (local and synced) in search | adopt | | tool-page |
| 2014-technologies-36 | Never block the system's own gestures and keys (Mission Control) | adapt | Never capture browser or OS shortcuts; see the keyboard note | accessibility |
| 2014-technologies-37 | Save automatically; never imply work is lost without Save; Save names and places a document | adopt | Edits save as they happen, with a saved status | principles, form |
| 2014-technologies-38 | Avoid an unsaved-changes dot; show "Not Saved" only when saving failed | adapt | No dirty marker in normal use; a "Not saved" status with icon appears only when saving fails | status-label |
| 2014-technologies-39 | Don't ask users to save on logout, restart or quit | adopt | No "Save changes?" on leaving a page; drafts persist | form, popover-dialog |
| 2014-technologies-40 | File extensions, Info.plist, creator types, Quick Look generators | leave | outside the desktop-only scope; the Finder's own internals | principles |
| 2014-technologies-41 | Report sizes consistently with the rest of the system; use GB of 1,000,000,000 bytes, not GiB | adopt | Decimal units (kB, MB, GB) with the unit always shown | writing |
| 2014-technologies-42 | Don't place or resize windows behind the Dock; Dock icon click behaviour | leave | outside the desktop-only scope | app-shell |
| 2014-technologies-43 | Badges for noncritical status; hidden, not 0, when there is nothing | adopt | A count badge disappears at zero | nav-item |
| 2014-technologies-44 | Use an attention-grabbing signal (bouncing) only for serious information; stop once dealt with | adapt | No bouncing or moving attention marks; serious issues get a persistent banner that clears when resolved | messages, motion |
| 2014-technologies-45 | Use the standard UI of a platform service rather than a custom one | adopt | Use the system's components rather than one-off styles | principles |
| 2014-technologies-46 | Game Center sign-in, voice chat off by default and shown when on | leave | outside the desktop-only scope; Game Center | principles |
| 2014-technologies-47 | Integrate purchasing smoothly; don't alter the confirmation dialog | leave | outside the desktop-only scope; In-App Purchase | popover-dialog |
| 2014-technologies-48 | Don't create, change or delete a user's calendar or reminder data without permission; fully inform before a bulk change | adopt | Bulk changes show a confirmation that states the count and the effect | popover-dialog, writing |
| 2014-technologies-49 | Show only the data relevant to the task | adopt | | principles |
| 2014-technologies-50 | Don't use developer terms in the UI ("picker"); name windows by their content | adopt | | writing |
| 2014-technologies-51 | Keep a plug-in's UI to one window; don't add UI to another app | leave | outside the desktop-only scope | principles |
| 2014-technologies-52 | Be picky about preferences; only what users really want to change | adopt | | form |
| 2014-technologies-53 | Don't offer settings that duplicate system-wide ones (including auto save) | adapt | Don't duplicate OS or browser settings (text size, reduced motion); follow them | form, accessibility |
| 2014-technologies-54 | Settings users change every session go in a menu or panel control, not preferences | adopt | | form, tool-page |
| 2014-technologies-55 | No preferences toolbar item; app settings are in the app menu | adapt | Settings sit in the account or app menu of the top bar, not as a toolbar button | top-bar, menu |
| 2014-technologies-56 | Ease of use first; give assistive technologies names and descriptions | adopt | | accessibility |
| 2014-technologies-57 | Don't override built-in accessibility features | adopt | | accessibility |
| 2014-technologies-58 | Colour is never the only cue; it is redundant to text, position or highlight | adopt | Colour never alone; status is icon, word and colour | accessibility, colour, status-label |
| 2014-technologies-59 | Sound cues are also available visually | adopt | | accessibility |
| 2014-technologies-60 | Keyboard-only alternatives for every custom element (full keyboard access) | adopt | | accessibility |
| 2014-technologies-61 | Don't override keyboard navigation or assistive technology shortcuts | adopt | | accessibility |
| 2014-technologies-62 | Provide an alternative to every drag-and-drop task | adopt | | accessibility, interaction |
| 2014-technologies-63 | Use the system colour and font pickers rather than custom ones | adapt | Use the native colour input inside the system's colour popover; font choice is a select | form |
| 2014-technologies-64 | Use the standard print dialog | adopt | Print opens the browser's print dialog; print styles hide the app shell | reading-page |
| 2014-technologies-65 | Don't build a custom help viewer; help lives in one familiar place | adapt | Help opens the product's documentation pages from the top bar help menu | top-bar |
| 2014-technologies-66 | Help menu is last, with a search field first and "AppName Help" second | adapt | The help menu is the last top bar item; it starts with search | top-bar, menu |
| 2014-technologies-67 | Help button only where contextually relevant help exists | adopt | | button, icons |
| 2014-technologies-68 | Help tags appear when the pointer rests a few seconds, vanish on leave, hide after about 10 s | adapt | Tooltip appears after `--d-tooltip-delay` (400 ms) and hides on leave; no 10 s timeout (tooltip-13, tooltip-15) | tooltip, motion |
| 2014-technologies-69 | Expansion tooltip shows the full text of a truncated cell | adopt | Matches tooltip-12 | tooltip, data-table |
| 2014-technologies-70 | Tooltip briefly says what the element does; needing more than a few words means rethinking the design | adopt | | tooltip |
| 2014-technologies-71 | Don't name the element in its tooltip unless the name helps and isn't on screen | adopt | | tooltip |
| 2014-technologies-72 | Tooltip describes only the element under the pointer | adopt | | tooltip |
| 2014-technologies-73 | Tooltips only for the app's own controls, not standard ones (scroll bars, resize) | adopt | | tooltip |
| 2014-technologies-74 | Tooltip begins with a verb | adopt | | tooltip, writing |
| 2014-technologies-75 | Tooltip at most 60 to 75 characters, one concept, articles may go; allow 20 to 30 percent for translation | adopt | | tooltip |
| 2014-technologies-76 | Tooltip in sentence case, a fragment; a full sentence ends with punctuation | adapt | Sentence case fragment, no full stop (tooltip-07) | tooltip, writing |
| 2014-technologies-77 | Tooltip text may change with control state | adopt | | tooltip |
| 2014-technologies-78 | Dashboard widgets | leave | outside the desktop-only scope; Dashboard widgets | dashboard |
| 2014-technologies-79 | Distribute signed apps (App Store or Developer ID) | leave | outside the desktop-only scope; Gatekeeper | principles |
| 2014-technologies-80 | Never store passwords or secrets in plain text; use the platform's secure store | adopt | Secret fields are masked and never echoed back in full | text-field, form |
| 2014-technologies-81 | Don't invent authentication schemes; prepare for methods beyond passwords | leave | outside the desktop-only scope; implementation, not drawn | form |
| 2014-technologies-82 | Privileged code in its own process; no plug-ins or shell calls from it | leave | outside the desktop-only scope; implementation | principles |
| 2014-technologies-83 | Don't assume one user, local home folders or full privileges; show what a limited user can't do | adapt | Controls a user lacks permission for are disabled with a reason in a tooltip, or hidden | interaction, tooltip |
| 2014-technologies-84 | Session IDs in shared resource names | leave | outside the desktop-only scope; implementation | principles |
| 2014-technologies-85 | Search by meaningful attributes rather than making users remember location and name | adopt | Search and filters over metadata on tool pages | tool-page |
| 2014-technologies-86 | Spotlight importers, Search Kit and Quick Look generators | leave | outside the desktop-only scope | tool-page |
| 2014-technologies-87 | Compact stacked panels: minimise height, a select instead of radio buttons, no group boxes, no tab views, no labels repeating the title | adapt | In a dense side pane use selects and section headings rather than nested frames or tabs | panel |
| 2014-technologies-88 | Conserve space with small controls and 10-point margins; hide optional settings | adapt | Dense panels use 28 px controls and `--s3` padding; optional settings open by clicking a section header (no chevron) | panel, spacing |
| 2014-technologies-89 | Show progress when an action takes time | adopt | | progress |
| 2014-technologies-90 | Short, focused, unique command titles that say exactly what they do | adopt | | menu, writing |
| 2014-technologies-91 | Title-style capitalization for menu commands, without articles | adapt | Sentence case; articles still left out ("Look up in dictionary") | menu, writing |
| 2014-technologies-92 | Services menu, "Open in My App" service | leave | outside the desktop-only scope | menu |
| 2014-technologies-93 | Share only for sending to people; edit and export go in their own commands, and Share doesn't replace the action menu | adopt | "Share" and "Export" are separate commands; the more menu keeps other actions | menu |
| 2014-technologies-94 | The Share command appears in the main menu with the same items and wording as the Share button | adopt | Same items and wording in every route to a command | menu, writing |
