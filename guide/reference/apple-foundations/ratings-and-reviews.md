---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Ratings and reviews
source: https://developer.apple.com/design/human-interface-guidelines/ratings-and-reviews
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/ratings-and-reviews.json
section: Patterns
read: in full
applies_to_desktop: partly
guide_pages: [popover-dialog, messages, writing, overview]
---

# Ratings and reviews

> People often view the ratings and reviews for an app or game before they download it.

## Page structure

An intro on when to ask for feedback, then Best practices (five rules) and a Platform considerations note with nothing additional. Bold lead sentences with prose; one illustration of the macOS rating prompt; no tables or do and don't pairs.

## Rules and best practices

### Introduction

- Delivering a great overall experience is the best way to encourage positive ratings and reviews, but choosing the right time to ask for feedback is also crucial. Ways to find the time: how many times or how frequently people launch the app, the number of features someone explores, or the number of tasks they complete.
- People can always rate your app within the App Store.

### Best practices

- **Ask for a rating only after people have demonstrated engagement with your app or game.** For example when they complete a game level or a significant task. Avoid asking on first launch or during onboarding: people haven't had time to understand the value or form an opinion, and may be more likely to leave negative feedback if asked before they have used the app. Figure: the rating prompt in macOS.
- **Avoid interrupting people while they're performing a task or playing a game.** Asking can disrupt the experience and feel like a burden; look for natural breaks or stopping points.
- **Avoid pestering people.** Repeated requests are irritating and can lower opinion of your app. Allow at least a week or two between requests, and prompt again after people demonstrate additional engagement.
- **Prefer the system-provided prompt.** iOS, iPadOS and macOS offer a consistent, nonintrusive prompt. When you mark places where feedback makes sense, the system checks for previous feedback and, if none, displays an in-app prompt for a rating and an optional written review. People can supply feedback or dismiss it with a single tap or click, and can opt out of these prompts for all their apps. The system limits the prompt to three occurrences per app in a 365-day period (RequestReviewAction).
- **Weigh the benefits of resetting your summary rating against the potential disadvantage of showing fewer ratings.** On a new version you can reset the summary of ratings received since the last reset: ratings then reflect the current version, but there are usually fewer overall, which can discourage some people from downloading.

## Platform considerations

*No additional considerations for iOS, iPadOS, macOS, tvOS, visionOS, or watchOS.*

### macOS

- No additional considerations for macOS. (Best practices cover the macOS rating prompt, shown in the page's figure.)

### Other platforms

- No additional considerations for any other platform.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| ratings-and-reviews-01 | Ask for a rating or feedback only after people have shown engagement (a finished significant task or level); never on first launch or in onboarding. | adopt | Feedback prompts triggered by completed tasks or features explored, never at start. | messages, popover-dialog |
| ratings-and-reviews-02 | Don't interrupt a task or game; ask at natural breaks or stopping points. | adopt | | messages |
| ratings-and-reviews-03 | Don't pester: at least a week or two between requests, and ask again only after further engagement. | adopt | Minimum 1 week between requests, stored per person. | messages |
| ratings-and-reviews-04 | Prefer the system-provided prompt: consistent and nonintrusive, a rating plus an optional written review, one tap or click to answer or dismiss, opt-out, limited to three occurrences per app in 365 days. | adapt | One consistent, dismissible in-product feedback prompt (rating plus optional text), a permanent "don't ask again" option, and a cap of 3 per 365 days. | popover-dialog, writing |
| ratings-and-reviews-05 | Weigh resetting the summary rating (current version only) against showing fewer ratings overall. | leave | outside the desktop-only scope: App Store summary rating | - |
| ratings-and-reviews-06 | Delivering a great overall experience is the best way to earn positive ratings and reviews. | adopt | | overview |
