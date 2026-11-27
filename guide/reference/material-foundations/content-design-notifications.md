---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Notifications
source: https://m3.material.io/foundations/content-design/notifications
section: Foundations
read: in full
applies_to_desktop: partly
guide_pages: [messages, writing]
---

# Notifications

> Notifications help people see information they need or want at the right time

## Page structure

No tabs and no "On this page" list in the capture. Opens with a figure (no alt) and a four-item list of what
notifications should be, then 13 H3 rules. Most rules are a paragraph and a do / don't pair of Android notification
screenshots, captioned "check Do" / "close Don't" with one sentence. Some rules have only a Do ("Mind your
characters", "Opting in and out") or only a Don't ("Don't interrupt the flow"). The last five figures have no alt text.
About 24 figures. No tables or widgets.

## Rules, guidance and values

**Notifications should:** be about the user, not the product; be precise, timely, actionable, contextual and
relevant; give easy controls to opt out; never carry unsolicited ads.

**Put important information at the top.** People skim, often in an F shape. Most important information first, at
the front of sentences, where it isn't overlooked or truncated.
- Do: the point of the notification in the header. Don't: waste characters on app names, niceties or unimportant information.

**Tell users what they can do.** Make a prompted action clear; calls to action are concise, specific, actionable;
add the motivation if known.
- Do: guide clearly to the next action. Don't: bury next steps.

**Make it relevant and personal.** Don't send to everyone; the broader audience and message, the less relevant. Use
segments, in-app behaviour and personal information to reach people who benefit.
- Do: specific (a downtown location in Memphis). Don't: so generic it loses value (the whole city).

**Avoid dynamic text.** Engineering-inserted words (a campaign name, "good afternoon") break character limits,
especially translated titles; truncated titles don't expand even in expandable notifications. If dynamic text must go
in the title, pair it with at most one more word; write a backup notification that fits when the primary won't.
- Do: dynamic text in the body, or very short in the title. Don't: dynamic text in a long title.

**Mind your characters.** Title under 29 characters; collapsed body under 40; expanded body under 80, starting from
the collapsed body and adding to it; 1 to 2 buttons of 1 to 2 words each. Later Android versions allow more, but
keep the limits for small devices.
- Do: short and information-dense.

**SMS messages.** For important or urgent messages only, when people may lack access to their account. Limits to avoid
splitting into several paid messages: Latin languages under 160 characters; non-Latin under 134. Tell translators the
limit in the message description.
- Do: brief and important, sensitive information truncated. Don't: full emails or website links.

**Emoji with caution.** Use sparingly; many don't translate or aren't understood across cultures. Face and hand
gesture emoji tested better than generic ones. Emoji enhance content, never replace it. Never use emoji to stress bad
news (strong negative reaction to frowning, anguished, weary faces). Generations invent new meanings.
- Do: emoji only to enhance (coffee emoji after the header). Don't: add negative emotion; replace words with emoji.

**Don't overdo delight.** Funny or cute may not land; be useful.
- Do: straightforward, useful. Don't: jokes (an app calling the user "human" reads as creepy).

**Be day-specific.** Use days of the week, not "today", "tomorrow", "tonight"; about 20% of people don't see a
notification on the day it is sent. Exception: a notification that auto-dismisses at a set time.
- Do: name the weekday. Don't: relative terms.

**Don't interrupt the flow.** Onboarding notifications or emails must not fire during onboarding.
- Don't: interrupt an important moment.

**Don't name the product (again).** The OS already shows the app name and icon.
- Do: use the space for useful information. Don't: repeat what the OS shows.

**Opting in and out.** Offer opt-out in context, not only in settings; when offering opt-in or opt-out, say what
benefit is gained or lost.
- Do: make starting and stopping easy.

## Where Apple's guidance differs

Apple agrees and goes further on delivery: interruption levels and never overstating urgency
(apple-foundations/managing-notifications.md#managing-notifications-07, #managing-notifications-09) and explicit
permission before any notification, marketing only with explicit agreement (#managing-notifications-01, #-11,
#-13), plus an in-app settings screen (#-14). Follow Apple on those; Material's text rules sit alongside.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| content-design-notifications-01 | A notification is about the person and their work, not the product. | adopt | | messages |
| content-design-notifications-02 | Notifications are precise, timely, actionable, contextual and relevant. | adopt | | messages |
| content-design-notifications-03 | Easy controls to opt out of notifications. | adapt | Apple differs (apple-foundations/managing-notifications.md#managing-notifications-01): follow Apple: ask permission first, and offer opt-out in context plus a settings screen (#-14). | messages, form |
| content-design-notifications-04 | Never send unsolicited ads. | adopt | Apple's #managing-notifications-11 agrees: marketing only with explicit agreement. | messages |
| content-design-notifications-05 | Most important information first, at the front of the title and sentences. | adopt | | messages, writing |
| content-design-notifications-06 | Don't spend characters on the app name, niceties or unimportant information. | adopt | | messages |
| content-design-notifications-07 | Make the next action clear; actions concise, specific and actionable, with the motivation when known. | adopt | Action buttons are a verb and its object (BRIEF.md writing rule). | messages, button |
| content-design-notifications-08 | Send only to people who benefit; be specific, not generic. | adopt | | messages |
| content-design-notifications-09 | Avoid dynamic text in titles; if needed, at most one more word beside it, and a fallback string that fits. | adopt | Session or fleet names go in the body; titles stay fixed text. | messages |
| content-design-notifications-10 | Character limits: title under 29, collapsed body under 40, expanded body under 80 (extends the collapsed body), 1 to 2 buttons of 1 to 2 words. | adapt | Toasts and desktop notifications keep title under 29 and body under 80 characters, 1 to 2 actions of 1 to 2 words; no collapsed state. | messages |
| content-design-notifications-11 | SMS only for important or urgent messages, under 160 (Latin) or 134 (non-Latin) characters, no full links. | leave | outside the desktop-only scope: phone SMS. | - |
| content-design-notifications-12 | Emoji sparingly, only to enhance, never replacing words, never with bad news. | adapt | No emoji in UI text; meaning comes from the icon set (icons) and words. | writing, messages |
| content-design-notifications-13 | Don't overdo delight; no jokes in notifications. | adopt | Ties to inclusion-07. | writing, messages |
| content-design-notifications-14 | Name the day of the week, not "today" or "tomorrow", unless the notification auto-dismisses at a set time. | adopt | Writing page's dates and times rule. | writing, messages |
| content-design-notifications-15 | Don't send notifications that interrupt onboarding or an important moment. | adopt | | messages |
| content-design-notifications-16 | Don't repeat the product name the container already shows. | adopt | | messages |
| content-design-notifications-17 | Offer opt-in and opt-out in context and say what benefit is gained or lost. | adopt | | messages, form |
