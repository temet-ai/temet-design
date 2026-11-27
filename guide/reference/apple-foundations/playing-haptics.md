---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Playing haptics
source: https://developer.apple.com/design/human-interface-guidelines/playing-haptics
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/playing-haptics.json
section: Patterns
read: in full
applies_to_desktop: partly
guide_pages: [interaction, motion, accessibility, status-label]
---

# Playing haptics

> Playing haptics can engage people's sense of touch and bring their familiarity with the physical world into your app or game.

## Page structure

An introduction listing where haptics come from (built-in and external devices), then Best practices, Custom haptics, and Platform considerations for iOS (notification, impact and selection patterns shown as short animated videos with captions in columns), macOS (a table of three patterns) and watchOS (eight haptics in tabs, each with a video). No do and don't figures.

## Rules and best practices

### Introduction

- The system can play haptics in addition to visual and auditory feedback. Switches, sliders and pickers play haptics automatically on supported iPhone models; on Apple Watch the Taptic Engine generates haptics for built-in feedback patterns, combined with an audible tone. On a Mac with a Force Touch trackpad, an app can play haptics while people drag content or when they force click to change the speed of media controls.
- External input devices can play haptics too: game controllers in iPadOS, macOS, tvOS or visionOS apps and games (Playing Haptics on Game Controllers); Apple Pencil Pro and some trackpads connected to certain iPad models.

### Best practices

- **Use system-provided haptic patterns according to their documented meanings.** People recognize standard haptics because the system plays them consistently on standard controls. If a pattern's documented use doesn't fit your app, don't use it to mean something else; use a generic pattern or create your own where supported.
- **Use haptics consistently throughout your app or game.** Build a clear, causal relationship between each haptic and the action that causes it so people learn to associate patterns with experiences. A haptic that doesn't reinforce cause and effect is confusing and seems gratuitous. For example, if a game plays one pattern when a character fails a mission, people associate it with a negative outcome; using the same pattern for a level completion confuses them.
- **Prefer using haptics to complement other feedback in your app or game.** When visual, auditory and tactile feedback are in harmony the experience is more coherent and natural. Match the intensity and sharpness of a haptic with the intensity and sharpness of the animation it accompanies. Sound can be synchronized with haptics (Delivering Rich App Experiences with Haptics).
- **Avoid overusing haptics.** A haptic that feels right occasionally can become tiresome when frequent. User testing helps find a balance. Often the best haptic experience is one people may not be conscious of, but miss when it's turned off.
- **In most apps, prefer playing short haptics that complement discrete events.** Long-running haptics can enhance gameplay flow, but in an app they dilute the meaning of feedback and distract from the task. On Apple Pencil Pro, continuous or long-lasting haptics don't tend to clarify writing or drawing and can make holding the pencil less pleasant.
- **Make haptics optional.** Let people turn off or mute haptics, and make sure they can still enjoy your app or game without them.
- **Be aware that playing haptics might impact other user experiences.** Haptics produce enough physical force to feel. Ensure vibrations don't disrupt experiences involving device features like the camera, gyroscope, or microphone.

### Custom haptics

- Games often use custom haptics to enhance gameplay; nongame apps might use them less commonly for a richer experience.
- Custom patterns can vary dynamically with user input or context. For example, the impact when a game character jumps from a tree can be stronger than when it jumps in place, and a collision or hit can feel very different from subtle footsteps or looming danger.
- Two building blocks: *transient* events are brief and compact, like taps or impulses (the Flashlight button on the Home Screen); *continuous* events feel like sustained vibrations (the lasers effect in a message).
- Either type can be given *sharpness* and *intensity*. Sharpness abstracts the experience into the waveform that produces the sensation and relays your intent: soft, rounded or organic versus crisp, precise or mechanical. Intensity is the strength of the haptic.
- Combining transient and continuous events, varying sharpness and intensity, and adding optional audio gives a wide range of experiences (Core Haptics).

## Platform considerations

### macOS

- When a Magic Trackpad is available, an app can provide one of three haptic patterns in response to a drag operation or force click.

| Haptic feedback pattern | Description |
|---|---|
| Alignment | Indicates the alignment of a dragged item. For example, in a drawing app when people drag a shape into alignment with another shape. Other scenarios: scaling an object to fit within specific dimensions, positioning an object at a preferred location, or reaching the beginning/end or minimum/maximum of something like a scrubber in a video app. |
| Level change | Indicates movement between discrete levels of pressure. For example, as people press a fast-forward button on a video player, playback could increase or decrease and haptic feedback could be provided as different levels of pressure are reached. |
| Generic | Intended for providing general feedback when the other patterns don't apply. |

- Developer guidance: NSHapticFeedbackPerformer.

### Other platforms

- iOS: add haptics through standard components (toggles, sliders, pickers) that play system haptics by default, or through a feedback generator (UIFeedbackGenerator) with predefined patterns in three categories:
  - Notification (outcome of a task, such as depositing a check or unlocking a vehicle): Success (task or action completed), Warning (produced a warning), Error (an error occurred).
  - Impact (physical metaphor complementing a visual, such as a tap when a view snaps into place or a thud when heavy objects collide): Light (small or lightweight UI objects), Medium (medium-sized or medium-weight), Heavy (large or heavyweight), Rigid (hard or inflexible), Soft (soft or flexible).
  - Selection (feedback while the values of a UI element change): Selection.

#### watchOS

- Apple Watch Series 4 and later provides haptic feedback for the Digital Crown, which gives people a more tactile experience as they scroll through content. By default, the system provides linear haptic detents that people can feel as they rotate the Digital Crown. Some system controls, like table views, provide detents as new items scroll onto the screen. For developer guidance, see WKHapticType.
- watchOS defines the following set of haptics, each of which conveys a specific meaning to people (each is shown on the page as a tab with an animation of pulses).
- **Notification.** Tells the person that something significant or out of the ordinary has happened and requires their attention. The system plays this same haptic when a local or remote notification arrives.
- **Up.** Tells the person that an important value increased above a significant threshold.
- **Down.** Tells the person that an important value decreased below a significant threshold.
- **Success.** Tells the person that an action completed successfully.
- **Failure.** Tells the person that an action failed.
- **Retry.** Tells the person that an action failed but they can retry it.
- **Start.** Tells the person that an activity started. Use this haptic when starting a timer or any other activity that a person can explicitly start and stop. The stop haptic usually follows this haptic.
- **Stop.** Tells the person that an activity stopped. Use this haptic when stopping a timer or other activity that the person previously started.
- **Click.** Provides the sensation of a dial clicking, helping you communicate progress at predefined increments or intervals. Overusing the click haptic tends to diminish its utility and can even be confusing when clicks overlap each other.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| playing-haptics-01 | Use system-provided haptic patterns only for their documented meanings; otherwise use a generic or custom pattern. | adapt | Where a desktop app can play trackpad haptics, use the system patterns only for the matching event (alignment, level change, generic); never a pattern for another meaning. | interaction |
| playing-haptics-02 | Use haptics consistently: each haptic has one clear causal action, so people learn the association (the same pattern is not used for failure and for success). | adopt | The same rule holds for any feedback cue: one cue per outcome, shared with the status icon and word. | status-label |
| playing-haptics-03 | Complement other feedback: visual, auditory and tactile feedback in harmony; match haptic intensity and sharpness to the animation it accompanies; sound can sync with haptics. | adapt | Where trackpad haptics are used, time them with the motion token that animates the same event; haptics never carry a state alone. | motion |
| playing-haptics-04 | Avoid overusing haptics; the best haptic is one people may not notice but miss when off; user-test the balance. | adopt | Use trackpad haptics sparingly, only at alignment snaps and level changes. | interaction |
| playing-haptics-05 | In most apps prefer short haptics for discrete events; long-running haptics dilute meaning and distract. | adopt | No continuous haptics in a tool or site. | interaction |
| playing-haptics-06 | Make haptics optional: people can turn off or mute them and still enjoy the app. | adopt | A setting for trackpad haptics, on by default only where the OS has them on; nothing depends on them. | accessibility |
| playing-haptics-07 | Check that haptics do not disrupt camera, gyroscope or microphone experiences. | adapt | Do not play haptics while the app records audio with the microphone on a laptop, where vibration would be picked up. | accessibility |
| playing-haptics-08 | Custom haptics: vary dynamically with input or context; strong events (collision, hit) feel different from subtle ones (footsteps, looming danger). | leave | outside the desktop-only scope: custom Core Haptics patterns for games on touch and controller devices. | - |
| playing-haptics-09 | Custom haptic building blocks: transient events (taps, impulses) and continuous events (sustained vibrations), each with sharpness (soft, rounded, organic versus crisp, precise, mechanical) and intensity (strength), optionally with audio. | leave | outside the desktop-only scope: Core Haptics authoring. | - |
| playing-haptics-10 | macOS Alignment haptic (Magic Trackpad, drag or force click): when a dragged item aligns with another (drawing shape), fits a size, reaches a preferred location, or hits the start, end, minimum or maximum of a scrubber. | adapt | Snap points in drag and scrub interactions (alignment guides, a scrubber end stop) call the system alignment haptic where the platform offers one; the visible snap (guide line or end stop) always shows the same event. | interaction |
| playing-haptics-11 | macOS Level change haptic: movement between discrete pressure levels, for example a video fast-forward button that speeds up as pressure increases. | adapt | Only for a force-sensitive control with discrete levels, with a click or key alternative for each level. | interaction |
| playing-haptics-12 | macOS Generic haptic: general feedback when the other two patterns don't apply. | adapt | Allowed as a fallback, subject to playing-haptics-04. | interaction |
| playing-haptics-13 | iOS: standard toggles, sliders and pickers play system haptics by default; feedback generators give Notification (Success, Warning, Error), Impact (Light, Medium, Heavy, Rigid, Soft) and Selection patterns. | leave | outside the desktop-only scope: iPhone Taptic Engine and UIFeedbackGenerator. | - |
| playing-haptics-14 | watchOS haptics set (Notification, Up, Down, Success, Failure, Retry, Start, Stop, Click) and Digital Crown detents; overusing Click diminishes it. | leave | outside the desktop-only scope: Apple Watch Taptic Engine and Digital Crown. | - |
| playing-haptics-15 | External devices (game controllers, Apple Pencil Pro, iPad trackpads) can play haptics. | leave | outside the desktop-only scope: game controllers and Apple Pencil. | - |
| playing-haptics-16 | watchOS Notification haptic: tells the person that something significant or out of the ordinary has happened and requires their attention; the system plays it when a local or remote notification arrives. | leave | outside the desktop-only scope: watchOS haptic a desktop cannot play (the desktop cue is the notification itself, see feedback-03) | - |
| playing-haptics-17 | watchOS Down haptic: tells the person that an important value decreased below a significant threshold. | leave | outside the desktop-only scope: watchOS haptic a desktop cannot play (a desktop shows a threshold crossing with a status label, icon plus word plus colour) | - |
| playing-haptics-18 | watchOS Success haptic: tells the person that an action completed successfully. | leave | outside the desktop-only scope: watchOS haptic a desktop cannot play (completion is shown by toast or status label) | - |
| playing-haptics-19 | watchOS Failure haptic: tells the person that an action failed. | leave | outside the desktop-only scope: watchOS haptic a desktop cannot play (failure is shown by an inline message with icon and word) | - |
| playing-haptics-20 | watchOS Retry haptic: tells the person that an action failed but they can retry it. | leave | outside the desktop-only scope: watchOS haptic a desktop cannot play (a retry button in the error message carries it) | - |
| playing-haptics-21 | watchOS Start haptic: tells the person that an activity started, for example a timer or any activity they can explicitly start and stop; the stop haptic usually follows. | leave | outside the desktop-only scope: watchOS haptic a desktop cannot play | - |
| playing-haptics-22 | watchOS Stop haptic: tells the person that an activity stopped, for example a timer or other activity they previously started. | leave | outside the desktop-only scope: watchOS haptic a desktop cannot play | - |
