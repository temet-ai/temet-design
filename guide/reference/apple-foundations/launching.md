---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Launching
source: https://developer.apple.com/design/human-interface-guidelines/launching
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/launching.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [app-shell, progress, top-bar]
---

# Launching

> A streamlined launch experience helps people start using your app or game immediately.

## Page structure

An introduction defining launching, "Best practices" (four bold rules) and "Launch screens" (four bold rules, not applicable to macOS). Platform considerations covers iOS and iPadOS, tvOS (with a note) and visionOS. All prose; no figures beyond the header sketch, no tables.

## Rules and best practices

### Introduction

- Launching begins when someone opens the app or game, includes an initial download, and ends when the first screen is ready. After launching completes you might offer onboarding, which can give a high-level view of the app.

### Best practices

- **Launch instantly.** People want to start interacting right away, and sometimes don't want to wait more than a couple of seconds.
- **If the platform requires it, provide a launch screen.** In iOS, iPadOS and tvOS the system shows your launch screen the moment the app starts and quickly replaces it with the first screen, giving the impression of a fast, responsive experience. macOS, visionOS and watchOS don't require launch screens.
- **If you need a splash screen, consider displaying it at the beginning of your onboarding flow.** A splash screen is a beautiful graphic that succinctly communicates branding and other information you need to provide. Without onboarding, show it as soon as launching completes.
- **Restore the previous state when your app restarts so people can continue where they left off.** Avoid making people retrace steps. Restore granular details of the previous state as much as possible, for example scroll the view to the most recent position and display windows in the same state and location people left them.

### Launch screens

- Not applicable for macOS, visionOS or watchOS.
- **Downplay the launch experience.** A launch screen isn't onboarding or a splash screen, and isn't a chance for artistic expression. Its sole function is to enhance the perception that the experience is quick to launch and immediately ready to use.
- **Design a launch screen that's nearly identical to the first screen of your app or game.** Elements that look different when launching completes cause an unpleasant flash. If the app shows a solid color before the first screen, make the launch screen only that solid color. Match the device's current orientation and appearance mode.
- **Avoid including text on your launch screen, even if your first screen displays text.** Launch screen content doesn't change, so any text isn't localized.
- **Don't advertise.** The launch screen isn't a branding opportunity. Avoid a screen that looks like a splash screen or an "About" window, and don't include logos or other branding unless they're a fixed part of the first screen.

## Platform considerations

### macOS

- No additional considerations for macOS. macOS does not require a launch screen, and the launch screen rules do not apply to it.

### Other platforms

- iOS, iPadOS: launch in the appropriate orientation: the device's current orientation if both portrait and landscape are supported; the single supported orientation otherwise, and a landscape-only interface must respond correctly whether people rotate left or right.
- watchOS: no additional considerations.

#### tvOS

- Unlike the layered images throughout much of a tvOS app, the launch screen is static.
- **In a live-viewing app, consider automatically starting playback soon after people start the app.** People come to your app to watch TV, so you might want to start playing new or recently viewed live content after a few seconds of inactivity. For guidance, see Live-viewing apps.

#### visionOS

- **Consider launching in the Shared Space even if your app is fully immersive.** Opening a window in the Shared Space lets you provide more context about your app or game while giving it time to load, and it also lets you present a control that people can use to open your fully immersive experience. In general, people appreciate being able to choose when to transition to a Full Space, especially if they're currently running other apps in the Shared Space. For guidance, see Immersive experiences.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| launching-01 | Launching runs from opening the app, through any initial download, to the first screen being ready; onboarding follows it. | adopt | | app-shell |
| launching-02 | Launch instantly; people don't want to wait more than a couple of seconds. | adopt | Aim for first usable content in about two seconds. | app-shell, progress |
| launching-03 | Provide a launch screen only if the platform requires it (iOS, iPadOS, tvOS; not macOS). | adapt | Desktop: no launch screen; show the app shell frame at once. | app-shell |
| launching-04 | Show a splash screen, if needed, at the start of onboarding, or right after launching when there is no onboarding. | adopt | | app-shell |
| launching-05 | Restore the previous state on restart: scroll position, windows in the same state and place; avoid retracing steps. | adopt | Restore route, scroll, open panels and filters. | app-shell |
| launching-06 | Downplay the launch screen: it is not onboarding, a splash screen or artistic expression; it only makes the app feel fast. | adapt | The initial paint is the app shell in its loaded layout with empty surfaces, never a splash, an onboarding step or a piece of art. | app-shell, top-bar |
| launching-07 | Make the launch screen nearly identical to the first screen (a solid colour only if the app starts with one); match orientation and appearance. | adapt | Initial paint (first HTML and CSS) matches the loaded app shell so nothing flashes. | app-shell |
| launching-08 | No text on a launch screen, because it is not localized. | leave | outside the desktop-only scope: launch screens are not used on macOS | - |
| launching-09 | Don't advertise on the launch screen; no logos or branding unless fixed in the first screen. | adapt | The initial paint and any loading state show no logo, wordmark or About-style panel unless that logo is a fixed part of the loaded top bar. | app-shell, top-bar |
| launching-10 | iOS and iPadOS: launch in the appropriate orientation. | leave | outside the desktop-only scope: phone and tablet orientation | - |
| launching-11 | tvOS: static launch screen; live-viewing apps may auto-start playback after a few seconds. (also tvOS: In a live-viewing app, consider automatically starting playback soon after people start the app) | leave | outside the desktop-only scope: TV | - |
| launching-12 | visionOS: launch in the Shared Space even for fully immersive apps. (also visionOS: Consider launching in the Shared Space even if your app is fully immersive) | leave | outside the desktop-only scope: headset | - |
