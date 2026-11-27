---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Managing notifications
source: https://developer.apple.com/design/human-interface-guidelines/managing-notifications
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/managing-notifications.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [messages, form, inline-message, status-label, popover-dialog]
---

# Managing notifications

> Notifications can give people timely and important information, whether the device is locked or in use.

## Page structure

An intro on permission, then Integrating with Focus (Focus, delivery scheduling, communication and noncommunication notifications, four interruption levels and a table of how each behaves), Best practices, Sending marketing notifications and Platform considerations (watchOS). Mostly prose with bold lead sentences, one table, no figures apart from the page artwork.

## Rules and best practices

### Introduction

- You need to get permission before sending any notification. The system lets people change this decision in settings, where they can also silence all notifications (except government alerts in some locales).

### Integrating with Focus

- People like notifications for what they care about but not interruptions, so the system lets them specify delivery times and set up a Focus.
- A Focus filters notifications during a time period reserved for an activity such as sleeping, working, reading or driving.
- Delivery scheduling lets people receive alerts immediately or in a summary delivered at times they choose.
- People identify the contacts and apps that can break through a Focus. In a Work Focus, for example, people might want alerts from colleagues, family and work apps right away, and all Time Sensitive alerts. A *Time Sensitive* notification contains essential information people appreciate getting right away.
- Important: even if a Focus delays the alert, the notification itself is available as soon as it arrives.
- First identify the types of notification your app or game can send. For direct communications (phone calls, messages) use *communication* notifications; for everything else use *noncommunication* notifications. Communication notifications adopt SiriKit intents so people can use Siri to customize behavior.
- Specify a system-defined interruption level for each noncommunication notification; the system uses it to decide when to deliver the alert. For a communication notification the system uses the sender.
- The four interruption levels for noncommunication notifications:
  - *Passive*: information people can view at leisure, like a restaurant recommendation.
  - *Active* (the default): information people might appreciate knowing when it arrives, like a score update for a favorite team.
  - *Time Sensitive*: information that directly impacts the person and requires immediate attention, like an account security issue or a package delivery.
  - *Critical*: urgent health and safety information that directly impacts the person and demands immediate attention; extremely rare, typically from governmental and public agencies or apps that help manage health or home.

| Interruption level | Overrides scheduled delivery | Breaks through Focus | Overrides Ring/Silent switch on iPhone and iPad |
|---|---|---|---|
| Passive | No | No | No |
| Active | No | No | No |
| Time Sensitive | Yes | Yes | No |
| Critical | Yes | Yes | Yes |

- Note: a Critical notification can override the Ring/Silent switch and break through scheduled delivery and Focus, so you must get an entitlement to send one.

### Best practices

- **Build trust by accurately representing the urgency of each notification.** People can adjust how they receive notifications, including turning all off, so assign interruption levels as realistically as possible. Don't make people feel a notification uses high urgency to interrupt them with low-priority information.
- **Use the Time Sensitive interruption level only for notifications that are relevant in the moment.** Make sure it's about an event happening now or within an hour. The first time a Time Sensitive notification arrives, the system explains how it works and lets people turn it off if they disagree it needs immediate attention; later it periodically lets people re-evaluate it.

### Sending marketing notifications

- Don't use notifications for marketing or promotional content unless people explicitly agree to receive it. People can grant permission to hear about new features, content or events; a subscription app can offer a subscription, a game a special offer for a live event.
- **Never use the Time Sensitive interruption level to send a marketing notification.** Even if people agreed to marketing notifications, they must never break through a Focus or scheduled delivery.
- **Get people's permission if you want to send them promotional or marketing notifications.** Get explicit permission first, with an alert, modal view or other interface that describes the types of information you want to send and gives a clear way to opt in or out.
- **Make sure people can manage their notification settings within your app.** As well as asking permission for informational or marketing notifications, provide an in-app settings screen where people change their choice (see Settings).

## Platform considerations

*No additional considerations for iOS, iPadOS, macOS, tvOS, or visionOS.*

### macOS

- No additional considerations for macOS.

### Other platforms

- watchOS: the notification settings for apps on iPhone apply by default to the same apps on Apple Watch; people manage them in the Apple Watch app on iPhone, or per notification by swiping left on the watch (Mute 1 Hour, Turn off Time Sensitive). Outside the desktop-only scope.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| managing-notifications-01 | Get permission before sending any notification; people can change the decision and silence all notifications. | adapt | Ask for browser or OS notification permission at a relevant moment; link to the setting that revokes it. | messages, form |
| managing-notifications-02 | Support people's filtering: a Focus for a period of activity, delivery scheduling (immediately or in a summary at chosen times). | adapt | Do-not-disturb and digest options in notification settings. | form |
| managing-notifications-03 | Let people choose which contacts and apps may break through a Focus; a Time Sensitive notification carries essential information. | adapt | Per-source allow list in notification settings. | form |
| managing-notifications-04 | A delayed alert's notification is still available at once on arrival. | adopt | Inbox entry appears immediately even when the alert is held. | messages |
| managing-notifications-05 | Identify the types of notification you send: communication (calls, messages) versus noncommunication; communication adopts SiriKit intents. | adapt | Separate message-type and task-type notifications; the Siri part has no desktop equivalent. | messages |
| managing-notifications-06 | Give every noncommunication notification an interruption level; for communication ones the sender decides. | adapt | Level field on each notification. | messages |
| managing-notifications-07 | Use the four levels: Passive (at leisure), Active (default, on arrival), Time Sensitive (immediate attention, e.g. security issue or delivery), Critical (health and safety, extremely rare, governmental or health and home apps). | adapt | Passive: inbox only; Active: default toast; Time Sensitive: persistent banner; Critical: reserved. Status colour with icon and word. | messages, status-label |
| managing-notifications-08 | Behavior table: Passive and Active override nothing; Time Sensitive overrides scheduled delivery and Focus; Critical also overrides the Ring/Silent switch and needs an entitlement. | adapt | Ring/Silent switch has no desktop equivalent; the delivery and Focus columns carry over. | messages |
| managing-notifications-09 | Build trust by representing urgency accurately; never use high urgency for low-priority information. | adopt | | messages |
| managing-notifications-10 | Time Sensitive only for events happening now or within an hour; explain it the first time and let people turn it off; re-offer the choice periodically. | adopt | | messages, inline-message |
| managing-notifications-11 | No marketing or promotional notifications without explicit agreement; examples are a subscription offer or a live-event offer. | adopt | | messages |
| managing-notifications-12 | Never use Time Sensitive for marketing, even when marketing is agreed. | adopt | | messages |
| managing-notifications-13 | Get explicit permission for marketing with an alert, modal view or other interface that describes the information and gives a clear opt-in and opt-out. | adopt | Dialog with two clear buttons. | popover-dialog, messages |
| managing-notifications-14 | Provide an in-app settings screen to change the notification choice. | adopt | | form |
| managing-notifications-15 | watchOS: settings follow the iPhone, with per-notification options (Mute 1 Hour, Turn off Time Sensitive). | leave | outside the desktop-only scope: watch | - |
