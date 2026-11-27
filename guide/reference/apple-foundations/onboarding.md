---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Onboarding
source: https://developer.apple.com/design/human-interface-guidelines/onboarding
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/onboarding.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [popover-dialog, inline-message, app-shell, form, messages]
---

# Onboarding

> Onboarding can help people get a quick start using your app or game.

## Page structure

An introduction, then "Best practices" (five bold rules), "Additional content" (three) and "Additional requests" (three). All prose; no figures beyond the header sketch, no tables. Platform considerations says nothing extra for any platform.

## Rules and best practices

### Introduction

- Ideally people understand the app or game simply by experiencing it. If onboarding is necessary, design a flow that's fast, fun, and optional.
- When available, onboarding occurs after launching is complete; it isn't part of the launch experience.

### Best practices

- **Teach through interactivity.** People grasp and retain information better when they can perform the task rather than view instructional material. As much as possible, let them safely test an action, discover a feature, or try a game mechanic.
- **Consider providing a collection of context-specific tips instead of a single onboarding flow.** Contextually relevant tips help people learn about their current task while they make progress, and let them concentrate on a single action before meeting new information. When instructional content refers to a specific area of the interface, display it near that area.
- **If you need to present a prerequisite onboarding flow, design a brief, enjoyable experience that doesn't require people to memorize a lot of information.** Quick, entertaining onboarding is more likely to be completed; teaching too much overwhelms people and they remember less.
- **If it makes sense to offer a separate tutorial, consider making it optional.** If people skip it at first launch, don't present it again on later launches, but make it easy to find later, for example in a help, account or settings area.
- **Keep onboarding content focused on the experience you provide.** People enter onboarding to learn about your app, not how to use the system or the device.

### Additional content

- **Briefly display a splash screen if necessary.** Design a beautiful graphic that communicates succinctly, shown just long enough to absorb at a glance without feeling it delays the experience.
- **Don't let large downloads hinder onboarding.** People want to start immediately after first launch, whether they take part in onboarding or skip it. Include enough media and content in the software package so people don't wait for downloads before interacting (see Launching).
- **Avoid displaying licensing details within your onboarding flow.** Let the App Store display agreements and disclaimers so people can read them before downloading. If they must appear in onboarding, integrate them in a balanced way that doesn't disrupt the experience.

### Additional requests

- **Postpone nonessential setup flows or customization steps.** Provide reasonable default settings so most people can start interacting immediately without extra configuration.
- **If your app or game needs access to private data or resources before it can function, consider integrating the permission request into your onboarding flow.** There you can show why you need permission and the benefits of granting it. Otherwise, present the permission request when people first access the specific function that relies on the private data or resources (see Requesting permission).
- **Prefer letting people experience your app or game before prompting them for ratings or purchases.** People respond more positively after they have become engaged.

## Platform considerations

### macOS

- No additional considerations for macOS.

### Other platforms

- iOS, iPadOS, tvOS, visionOS, watchOS: no additional considerations.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| onboarding-01 | Onboarding should be fast, fun and optional; ideally the app is understood by experiencing it. | adopt | | app-shell |
| onboarding-02 | Onboarding happens after launch completes; it is not part of the launch experience. | adopt | | app-shell |
| onboarding-03 | Teach through interactivity: let people safely try an action, feature or mechanic rather than view instructions. | adopt | | popover-dialog, form |
| onboarding-04 | Prefer context-specific tips over a single onboarding flow; show instructions near the interface area they refer to. | adopt | | popover-dialog, inline-message |
| onboarding-05 | A prerequisite flow is brief, enjoyable and does not require memorizing much. | adopt | | popover-dialog |
| onboarding-06 | A separate tutorial is optional; once skipped do not show it again, but keep it findable (help, account or settings area). | adopt | | app-shell |
| onboarding-07 | Keep onboarding content on your app's experience, not on how to use the system or device. | adopt | | app-shell |
| onboarding-08 | Show a splash screen briefly and only if necessary: a succinct graphic shown just long enough to absorb at a glance. | adopt | | app-shell |
| onboarding-09 | Don't let large downloads hinder onboarding; bundle enough content that people don't wait. | adapt | Ship the first-run assets in the initial bundle; defer the rest. | app-shell |
| onboarding-10 | Avoid licensing details in onboarding; if needed, integrate in a balanced way. | adapt | Agreements are shown at sign-up or in a footer link, not as an onboarding step. | form |
| onboarding-11 | Postpone nonessential setup and customization; provide reasonable defaults. | adopt | | form, app-shell |
| onboarding-12 | Needed permissions: ask in onboarding to explain why and the benefit; otherwise ask when the function that uses them is first accessed. | adopt | | popover-dialog |
| onboarding-13 | Let people experience the app before asking for ratings or purchases. | adopt | | messages |
