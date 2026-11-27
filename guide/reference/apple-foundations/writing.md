---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Writing
source: https://developer.apple.com/design/human-interface-guidelines/writing
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/writing.json
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [writing, button, link, text-field, form, messages, inline-message, popover-dialog, page-header, tool-page, text-styles, panel, card, data-table]
---

# Writing

> The words you choose within your app are an essential part of its user experience.

## Page structure

A one-paragraph introduction, then two sections of bold-lead rules: Getting started (voice, tone, clarity, writing for everyone) and Best practices (twelve rules on structure, labels, capitalization, flows, pronouns, devices, empty states, errors, delivery, settings, text fields). Points are made with short quoted good and bad examples inside the text; there are no do and don't marks. Figures are three Apple Watch and settings screenshots that illustrate tone and a settings description.

## Rules and best practices

### (Introduction)

- Whether building onboarding, writing an alert or describing an image for accessibility, designing through the lens of language helps people get the most from the app.

### Getting started

- **Determine your app's voice.** Think about who you're talking to, to choose vocabulary. What words are familiar to them? How do you want people to feel? A banking app might convey trust and stability; a game excitement and fun. Create a list of common terms and reference it to keep language consistent. Consistent language plus a voice that reflects the app's values makes everything feel cohesive.
- **Match your tone to the context.** Vary tone by situation. Consider what people are doing, in the physical world and in the app: reached an exercise goal, or got an error making a payment? Situation affects both what you say and how you display the text.
- Figures (no marks): Apple Watch Fall Detection, straightforward and direct: "it looks like you've taken a hard fall"; Activity, light and congratulatory: "you set a personal record for your longest daily Move streak, 35 days!"
- **Be clear.** Choose words that are easily understood and convey the right thing. Check each word needs to be there. If you can use fewer words, do. When in doubt, read your writing out loud.
- **Write for everyone.** Choose simple, plain language; write with accessibility and localization in mind; avoid jargon and gendered terminology. See Writing inclusively (Apple Style Guide) and VoiceOver.

### Best practices

- **Consider each screen's purpose.** Mind the order of elements; put the most important information first. Format text to be easy to read. If conveying more than one idea, consider breaking the text onto multiple screens and think about the flow across them.
- **Be action oriented.** Active voice and clear labels help people move step to step and screen to screen. Label buttons and links with a verb, almost always. Prioritize clarity; don't be cute or clever: "Send" works better than "Let's do it!" For links avoid "Click here"; use descriptive words such as "Learn more about UX Writing". Especially important for screen-reader users.
- **Build language patterns.** Consistency builds familiarity and makes the app feel cohesive, intuitive and thoughtfully designed; it also makes writing easier, as you reuse the patterns.
- **Adopt capitalization rules that align with your app's style, then apply them consistently.** Some components (button labels) have their own guidelines. Title case is generally formal; sentence case more casual. Choose a style per UI element type and use it everywhere, for example title case for all alerts or sentence case for all headlines.
- **Give clear guidance and use consistent language throughout processes with multiple steps.** Decide how to label the actions between steps. Begin with language like "Get Started" to show a flow is starting. The button label can hint at the next step, or use "Continue" or "Next", but be consistent. Mark completion with language like "Done".
- **Use possessive pronouns sparingly.** *My* and *your* are often unnecessary: "Favorites" says the same as "Your Favorites", more succinctly. If used, use them consistently and don't switch perspectives. Avoid *we* altogether; it's unclear who "we" is, especially in errors: "We're having trouble loading this content" is worse than "Unable to load content".
- **Write for how people use each device.** Keep language consistent across devices but adjust where helpful. Describe gestures correctly per device: don't say "click" on iPhone or iPad where you mean "tap". Use, screen size and location shape writing: iPhone and Apple Watch allow personalization but small screens require brevity; TVs sit in shared spaces where several people see the screen, so consider who you address; big screens also need brevity because text must be large to read from a distance.
- **Provide clear next steps on any blank screens.** An empty state (completed to-do list, empty bookmarks folder) is a chance to welcome people and teach the app, and can show its voice, but content must be useful and fit the context. Guide people on actions they can take and give a button or link to do so if possible. Empty states are usually temporary, so don't show crucial information there that could disappear.
- **Write clear error messages.** Best to help people avoid errors. When needed, show the message as close to the problem as possible, avoid blame, and say what someone can do to fix it: "Choose a password with at least 8 characters" beats "That password is too short". Interjections like "oops!" or "uh-oh" are unnecessary and can sound insincere. If language alone can't address an error likely to affect many people, rethink the interaction.
- **Choose the right delivery method.** Consider the urgency and importance of the message, the context it will be seen in, whether it needs immediate action, and how much supporting information is needed. Choose the correct delivery method and a fitting tone. See Notifications, Alerts, Action sheets.
- **Keep settings labels clear and simple.** Label settings as practically as possible. If the label isn't enough, add an explanation that describes what it does when turned on; people infer the opposite. Example: Handwashing Timer, "Apple Watch can detect when you're washing your hands and start a 20-second timer" (figure), with no need to say it won't start when off. To direct someone to a setting, provide a direct link or button instead of describing its location.
- **Show hints in text fields.** Label all fields clearly; use hint or placeholder text to show format, as an example ("name@example.com") or a description ("Your name"). Show errors right next to the field and say how to enter the information correctly instead of scolding: "Use only letters for your name" beats "Don't use numbers or symbols". Avoid robotic messages with no help, like "Invalid name".

## Platform considerations

### macOS

No additional considerations for macOS.

### Other platforms

- No additional considerations for iOS, iPadOS, tvOS, visionOS or watchOS.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| writing-01 | Determine the voice; keep a list of common terms and use it for consistent language. | adapt | The Writing page holds the voice and a term list. The voice is plain and factual: labels, data and instructions; no sentence manages the reader's feelings. | writing |
| writing-02 | Match tone to context: direct for serious situations, lighter for success. | adapt | Tone changes only in directness: errors and destructive actions are plain and specific; success is a short statement of what happened ('Saved', 'Export finished: 3 files'), no congratulation or exclamation. | writing, messages |
| writing-03 | Be clear: fewest words that are easily understood; read it aloud when in doubt. | adopt | | writing |
| writing-04 | Write for everyone: plain language, accessibility and localization in mind, no jargon or gendered terms. | adopt | | writing |
| writing-05 | Most important information first on each screen; split more than one idea across screens or steps. | adopt | | writing, page-header, tool-page |
| writing-06 | Label buttons and links with a verb; no cute labels ("Send", not "Let's do it!"); no "Click here", use descriptive link text. | adopt | | button, link, writing |
| writing-07 | Build and reuse language patterns. | adopt | | writing |
| writing-08 | Choose a capitalization style per UI element type (title case formal, sentence case casual) and apply it everywhere. | adopt | Guide states one case per element type (sentence case is the likely choice); no tracked all-caps labels. | writing, text-styles |
| writing-09 | In multistep flows: start with "Get Started", move with consistent "Continue" or "Next" (or a label that hints at the next step), finish with "Done". | adopt | | form, button, writing |
| writing-10 | Use possessive pronouns sparingly and consistently ("Favorites", not "Your Favorites"); never "we" ("Unable to load content"). | adopt | | writing, messages |
| writing-11 | Describe interactions correctly for the device: "click" for pointer, "tap" for touch. | adapt | Desktop copy says "click" or "select"; keyboard-neutral wording ("choose") where both apply. | writing |
| writing-12 | Empty states give clear next steps with a button or link, fit the context, and hold no crucial information. | adopt | Empty state names what is empty and the next action ('No exports yet' plus an Export button); no welcome copy. | panel, card, data-table, writing |
| writing-13 | Error messages sit as close to the problem as possible, don't blame, say how to fix ("Choose a password with at least 8 characters"), no "oops"; rethink an interaction that errors often. | adopt | | inline-message, messages, form, writing |
| writing-14 | Choose the delivery method by urgency, importance, context, need for action and supporting detail. | adapt | Notification becomes a toast (a banner when it must persist); alert becomes a dialog; action sheet becomes a menu, or a dialog listing the choices; guidance in place becomes a callout. | messages, popover-dialog |
| writing-15 | Settings labels practical; explanation says what it does when on; link directly to a setting instead of describing its location. | adopt | | form, writing |
| writing-16 | Label every text field; hint or placeholder shows the format ("name@example.com", "Your name"); errors beside the field, instructive ("Use only letters for your name"), never "Invalid name". | adopt | Placeholder supplements, never replaces, the visible label. | text-field, form |
