---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Workouts
source: https://developer.apple.com/design/human-interface-guidelines/workouts
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/workouts.json
section: Patterns
read: in full
applies_to_desktop: no
guide_pages: [status-label, progress, text-styles, inline-message]
---

# Workouts

> A great workout or fitness experience encourages people to engage with their current activity and helps them track their progress on their devices.

## Page structure

An introduction on which devices people use for workouts, then one Best practices section of bold-lead rules. A three-column screenshot row shows the Workout app screens (controls, metrics, media), and a table of three checkmarked example texts from the Workout app covers missing sensor data. Platform considerations is one line.

## Rules and best practices

### Introduction

- People can wear Apple Watch during many workouts, and carry iPhone or iPad during walking, wheelchair pushing and running. Larger or more stationary devices (iPad Pro, Mac, Apple TV) are used to take part in live or recorded workout sessions alone or with others.
- You can create a workout experience for Apple Watch, iPhone or iPad that helps people reach goals by using the device's activity data and familiar components to display fitness metrics.

### Best practices

- **In a watchOS fitness app, use workout sessions to provide useful data and relevant controls.** During an active session watchOS keeps showing the app between wrist raises, so provide the data people most likely want: elapsed or remaining time, calories burned, distance traveled; and relevant controls like lap or interval markers.
- **Avoid distracting people from a workout with information that's not relevant.** People don't need the list of workouts you offer or other parts of your app while working out. A common watchOS arrangement, including Workout:
  - Figure: large buttons that control the in-progress session (End, Resume, New, Segment) on the leftmost screen.
  - Figure: metrics and other data on a dedicated screen readable at a glance (elapsed time, active calories, current heart rate, average pace, elevation, five lines).
  - Figure: if supported, media playback controls on the rightmost screen.
- **Use a distinct visual appearance to indicate an active workout.** People like to recognize an active session at a glance. The metrics page can show this because values update in real time; a unique layout can further distinguish it.
- **Provide workout controls that are easy to find and tap.** Make it easy to pause, resume and stop a workout, and give clear feedback when a session starts or stops.
- **Help people understand the health information your app records if sensor data is unavailable during a workout.** For example, water may prevent a heart-rate measurement but the app can still record distance swum and calories burned. For the Swimming or Other workout types, explain using language similar to the Workout app. Figure (do), three example texts:
  - "GPS is not used during a Pool Swim, and water may prevent a heart-rate measurement, but Apple Watch will still track your calories, laps, and distance using the built-in accelerometer."
  - "In this type of workout, you earn the calorie equivalent of a brisk walk anytime sensor readings are unavailable."
  - "GPS will only provide distance when you do a freestyle stroke. Water might prevent a heart-rate measurement, but calories will still be tracked using the built-in accelerometer."
- **Provide a summary at the end of a session.** A summary screen confirms the workout is finished and shows the recorded information. Consider adding Activity rings so people can check current progress.
- **Discard extremely brief workout sessions.** If a session ends a few seconds after it starts, discard the data automatically or ask whether to record it as a workout.
- **Make sure text is legible for when people are in motion.** When a session requires movement, use large font sizes, high-contrast colors, and arrange text so the most important information is easy to read.
- **Use Activity rings correctly.** The Activity rings view is an Apple-designed element of one or more rings whose colors and meanings match the Activity app. Use them only for their documented purpose.

## Platform considerations

### macOS

- Not supported in macOS (also not in tvOS or visionOS); no additional considerations for iOS, iPadOS or watchOS.

### Other platforms

- iOS, iPadOS, watchOS: no additional considerations; the page's rules are written for watchOS fitness apps, with iPhone and iPad as companions.
- tvOS, visionOS: not supported.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| workouts-01 | In a watchOS fitness app, use workout sessions to show useful data (elapsed or remaining time, calories burned, distance) and relevant controls (lap or interval markers) between wrist raises. | leave | outside the desktop-only scope: watchOS workout sessions. | - |
| workouts-02 | Don't distract from a workout with irrelevant information (the workout list, other app areas); use the three-screen arrangement of controls, metrics, media. | leave | outside the desktop-only scope: Apple Watch screens. | - |
| workouts-03 | Use a distinct visual appearance for an active session, for example live-updating metrics and a unique layout. | adapt | A running timer or process on a desktop page gets a distinct active look: live values plus a status label (icon, word, colour), as for any running job. | status-label |
| workouts-04 | Provide workout controls that are easy to find and tap (pause, resume, stop) and clear feedback when a session starts or stops. | adapt | For any long-running task: Pause, Resume, Stop buttons within reach, and a visible message when it starts and stops. | progress |
| workouts-05 | When sensor data is unavailable, explain what is still recorded, in plain language like the Workout app's example texts. | adapt | When data is missing, say which data is missing and why and what is still recorded; do not show blank or zero values. | inline-message |
| workouts-06 | Provide a summary at the end of a session that confirms completion and shows recorded information; consider Activity rings for progress. | adapt | A completion summary after any timed or long task; the rings are Apple-specific and are not used. | progress |
| workouts-07 | Discard extremely brief sessions (a few seconds), automatically or after asking whether to record. | adapt | A run that ends within seconds is discarded or the person is asked whether to keep it. | progress |
| workouts-08 | Make text legible in motion: large font sizes, high-contrast colours, most important information easiest to read. | adapt | Applies to any glanceable readout (timers, live counters): figures in Big Shoulders Display at large size, text contrast at least 4.5:1, key value first. | text-styles |
| workouts-09 | Use Activity rings only for their documented purpose (colours and meanings match the Activity app). | leave | outside the desktop-only scope: Apple Activity rings element. | - |
| workouts-10 | Platform considerations: no additional for iOS, iPadOS or watchOS; not supported in macOS, tvOS or visionOS. | leave | outside the desktop-only scope: workouts are not a macOS feature. | - |
