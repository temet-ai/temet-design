---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Feedback
source: https://developer.apple.com/design/human-interface-guidelines/feedback
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/feedback.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [messages, inline-message, popover-dialog, status-label, accessibility, progress, top-bar]
---

# Feedback

> Feedback helps people know what’s happening, discover what they can do next, understand the results of actions, and avoid mistakes.

## Page structure

An introduction listing four things feedback communicates and a principle about matching significance to delivery, then "Best practices" with six bold rules in prose. No figures beyond the header sketch, no tables. Platform considerations has one watchOS rule.

## Rules and best practices

### Introduction

- Clear, consistent feedback as people interact makes an app or game feel intuitive and encourages deeper exploration.
- Feedback can communicate: the current status of something; the success or failure of an important task or action; a warning about an action that can have negative consequences; an opportunity to correct a mistake or problematic situation.
- The most effective feedback matches the significance of the information to the way it is delivered. Status information often works well passively so people can view it when they need it. A warning about possible data loss needs to interrupt people so they can avoid the problem.

### Best practices

- **Make sure all feedback is accessible.** Using multiple ways to provide feedback reaches more people and lets them receive it in ways that work for them. Example: feedback through color, text, sound and haptics is received whether people silence the device, look away, or use VoiceOver (see Playing haptics).
- **Consider integrating status feedback into your interface.** Status near the items it describes gives important information without people having to act or leave their context. Example: Mail in iOS and iPadOS describes the most recent update and shows the number of unread messages in the toolbar of the mailbox screen, unobtrusive but easy to check.
- **Use alerts to deliver critical — and ideally actionable — information.** Alerts disrupt the current context, so match the importance of the information to the level of interruption. Alerts lose impact if used too often or for unimportant information (see Alerts).
- **Warn people when they initiate a task that can cause data loss that's unexpected and irreversible.** Don't warn when data loss is the expected result. Example: the Finder doesn't warn every time a file is thrown away, because deleting the file is the expected result.
- **When it makes sense, confirm that a significant action or task has completed.** Example: confirming a successful Apple Pay transaction. Reserve this for sufficiently important activities: people expect actions to succeed, so they only need to know when one doesn't.
- **Show people when a command can't be carried out and help them understand why.** Example: if people request directions without a destination, Maps says it can't provide directions to and from the same location.

## Platform considerations

### macOS

- No additional considerations for macOS.

### Other platforms

- iOS, iPadOS, tvOS, visionOS: no additional considerations.

#### watchOS

- **Avoid displaying an indeterminate progress indicator — such as a loading indicator — in a watchOS app.** An animated indicator can make people think they need to continue paying attention to the display, which isn't a good user experience. To provide a better experience, reassure people that they'll receive a notification when the process completes.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| feedback-01 | Make all feedback accessible by delivering it in more than one way (colour, text, sound, haptics). | adapt | Colour, icon and word together; announce through ARIA live regions; sound or haptics are optional extras. | messages, accessibility |
| feedback-02 | Integrate status feedback into the interface, near the items it describes, so people see it without acting or leaving context. | adopt | Status label and inline message beside the item; counts and last-updated text in the top bar. | status-label, inline-message, top-bar |
| feedback-03 | Use alerts only for critical, ideally actionable information; match the level of interruption to importance, and do not overuse them. | adapt | Alert becomes the dialog (popover-dialog); everything less goes to banner, toast or inline message. | popover-dialog, messages |
| feedback-04 | Warn before a task that causes unexpected, irreversible data loss; do not warn when loss is the expected result (deleting a file). | adopt | | popover-dialog, messages |
| feedback-05 | Confirm that a significant task completed when it makes sense; reserve it for important activities because success is expected. | adopt | Toast for completion of important tasks only. | messages |
| feedback-06 | Show when a command cannot be carried out and say why. | adopt | Disabled controls explain why; errors state the reason. | inline-message, messages |
| feedback-07 | Match the significance of information to how it is delivered: passive for status, interrupting for possible data loss. | adopt | | messages |
| feedback-08 | watchOS: avoid indeterminate progress indicators and reassure with a later notification. | adapt | Only for work that carries on after the person leaves the view: say it continues in the background and notify on completion. While people wait in the view, show progress as in loading-05. | progress |
