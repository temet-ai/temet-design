---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Multitasking
source: https://developer.apple.com/design/human-interface-guidelines/multitasking
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/multitasking.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [app-shell, tool-page, layout, messages, progress, interaction]
---

# Multitasking

> Multitasking lets people switch quickly from one app to another, performing tasks in each.

## Page structure

An intro on why every app needs to work with multitasking, then Best practices (save and restore context, pause, audio, background tasks, notifications) and Platform considerations for iOS, iPadOS, macOS, tvOS and visionOS. Bold lead sentences with prose; screenshots with captions for iPhone and iPad, one visionOS video, no tables or do and don't pairs.

## Rules and best practices

### Introduction

- People expect multitasking and may think something is wrong if your app doesn't allow it. With rare exceptions (some games, and Apple Vision Pro apps in a Full Space) every app needs to work well with multitasking.
- Multitasking can present different experiences on different devices, besides app switching.

### Best practices

- A great multitasking experience helps people accomplish tasks in multiple apps by managing content in a variety of simultaneous contexts. You don't know when people will start multitasking, so always be prepared to save and restore their context.
- **Pause activities that require people's attention or active participation when they switch away.** For a game or media-viewing app, make sure people don't miss anything; when they switch back, let them continue as if they never left.
- **Respond smoothly to audio interruptions.** Audio from another app or the system (an incoming phone call, a playlist started by Siri) may interrupt yours. Pause audio indefinitely for primary audio interruptions such as music, podcasts or audiobooks. Temporarily lower the volume or pause for shorter interruptions such as GPS directional notifications, and resume the original volume or playback when the interruption ends (see Playing audio).
- **Finish user-initiated tasks in the background.** When someone starts a task like downloading assets or processing a video file, they expect it to finish even if they switch away. If a task needs no more input, complete it in the background before suspending.
- **Use notifications sparingly.** A suspended or background app can send notifications. People who start an important or time-sensitive task and switch away might appreciate a notification when it completes so they can switch back for the next step. People don't generally need to know the moment a routine or secondary task completes: skip the notification and let them check when they return (see Managing notifications).

## Platform considerations

*Not supported in watchOS.*

### macOS

- On Mac, multitasking is the default experience because people typically run more than one app at a time and switch between windows and tasks as they work.
- When multiple app windows are open, macOS applies drop shadows that make the windows appear layered on the desktop, and applies other visual effects that help people distinguish window states (see macOS window states in Windows).

### Other platforms

- iOS: multitasking lets people use FaceTime or watch a Picture in Picture video while using another app. Figures: the app switcher with four open apps; Mail with a FaceTime call continuing in the bottom-left corner. Outside the desktop-only scope.
- iPadOS: people view and interact with windows of several apps at once; an app can have multiple windows. Full-screen apps switch through the app switcher; windowed apps are resizable and arranged as on macOS, with system window controls for common tiling configurations, full screen, minimizing and closing; the frontmost window is identified by coloured window controls and a drop shadow cast on windows behind it. Videos and FaceTime play in Picture in Picture above other content. Apps don't control or see the multitasking configuration, so adapt gracefully to different screen sizes (see Layout and Windows). The window-state and adapt-to-size ideas carry over.
- tvOS: people can play or browse content while playing a movie or show in Picture in Picture where supported. Outside the desktop-only scope.

#### visionOS

- On Apple Vision Pro, people can run multiple apps at the same time in the Shared Space, viewing and switching between windows and volumes throughout the space.
- Only one window is active at a time in the Shared Space. When people look from one window to another, the window they're currently looking at becomes active while the previous window becomes more translucent and appears to recede along the z-axis. Closing an app window in the Shared Space transitions the app to the background without quitting it.
- Note: When an app is the Now Playing app, closing its window automatically pauses audio playback; if people want to resume playback, they can do so in Control Center without opening the window.
- **Avoid interfering with the system-provided multitasking behavior.** When people look from one window to another, visionOS applies a feathered mask to the window they look away from to clarify its changed state. To avoid interfering with this visual feedback, don't change the appearance of a window's edges. Figure: Notes and Settings in the Shared Space, with feathering on whichever window is inactive.
- **Don't pause a window's video playback when people look away from it.** In visionOS, as in macOS, people expect the playback they start in one window to continue while they view or perform a task in another window.
- **Be prepared for situations where your audio can duck.** Unless an app is currently the Now Playing app, its audio can duck when people look away from it to another app.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| multitasking-01 | Work well with multitasking; people may think something is wrong if the app doesn't. | adapt | Pages and apps keep working in resized, tiled and background windows. | app-shell |
| multitasking-02 | Always be ready to save and restore context, since you don't know when people switch away. | adopt | Persist and restore state (drafts, scroll, selection) across tab discards and reloads. | tool-page |
| multitasking-03 | Pause attention-demanding activities on switching away; resume as if people never left. | adapt | Pause on `visibilitychange`. | tool-page, interaction |
| multitasking-04 | Respond smoothly to audio interruptions: pause for primary interruptions (music, podcasts, audiobooks); lower or pause for short ones (GPS prompts) and resume on end. | adapt | Pause or duck audio when another source takes over; resume afterwards. | interaction |
| multitasking-05 | Finish user-initiated tasks (downloads, video processing) in the background. | adapt | Background-friendly uploads and downloads; task status stays visible on return. | progress |
| multitasking-06 | Use notifications sparingly: notify on completion of important or time-sensitive tasks; not for routine or secondary ones. | adopt | | messages |
| multitasking-07 | macOS: multitasking is the default, with several windows and tasks open at once. | adopt | Layouts assume other windows are open beside this one. | app-shell, layout |
| multitasking-08 | macOS: open windows get drop shadows that layer them, plus other effects that distinguish window states (see Windows). | adapt | Active window has elevation; inactive windows drop to a lower level with muted controls. | app-shell, interaction |
| multitasking-09 | iPadOS: the frontmost window shows coloured window controls and a drop shadow cast on windows behind it. | adapt | Same active-window signal as multitasking-08. | interaction |
| multitasking-10 | iPadOS: apps can't see the user's multitasking configuration; adapt gracefully to different window sizes. | adopt | Layouts respond to any width, not only 1440 px. | layout, app-shell |
| multitasking-11 | iPadOS: an app can support multiple open windows. | adapt | Open a document or view in its own window or tab. | app-shell |
| multitasking-12 | iPadOS: videos and calls play in Picture in Picture over other content. | adapt | Picture-in-picture for video where supported. | tool-page |
| multitasking-13 | iOS and tvOS: Picture in Picture and app switcher behavior. | leave | outside the desktop-only scope: phone and TV system features | - |
| multitasking-14 | visionOS: don't change window edge appearance, which carries the system's active-window feedback. (also visionOS: Avoid interfering with the system-provided multitasking behavior) | leave | outside the desktop-only scope: headset feathered mask | - |
| multitasking-15 | visionOS (and macOS): don't pause a window's video playback when people look away or switch to another window. (also visionOS: Don't pause a window's video playback when people look away from it) | adopt | Playback continues while another window is active unless the person pauses it. | tool-page |
| multitasking-16 | visionOS: be prepared for your audio to duck when you aren't the Now Playing app; closing the Now Playing window pauses audio. (also visionOS: Be prepared for situations where your audio can duck) | leave | outside the desktop-only scope: headset Shared Space | - |
