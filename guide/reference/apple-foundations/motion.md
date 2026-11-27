---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Motion
source: https://developer.apple.com/design/human-interface-guidelines/motion
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/motion.json
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [motion, accessibility, interaction, icons, popover-dialog, progress, app-shell, images]
---

# Motion

> Beautiful, fluid motions bring the interface to life, conveying status, providing feedback and instruction, and enriching the visual experience of your app or game.

## Page structure

A short introduction, then "Best practices" (two bold rules), "Providing feedback" (five bold rules) and "Leveraging platform capabilities" (two bold rules, about games). Platform considerations cover visionOS (six bold rules and a note) and watchOS (a note on easing); iOS, iPadOS, macOS and tvOS have none. The page has only its header sketch: no figures, do and don't pairs, tables or videos.

## Rules and best practices

### Introduction

- Many system components include motion automatically, giving familiar, consistent experiences, and may adjust their motion to accessibility settings or input method. Example: Liquid Glass responds to direct touch with greater emphasis, for a tactile feel, and with a more subdued effect when a person uses a trackpad.
- If you design custom motion, follow the guidelines below.

### Best practices

- **Add motion purposefully, supporting the experience without overshadowing it.** Don't add motion for the sake of it. Gratuitous or excessive animation can distract people and may make them feel disconnected or physically uncomfortable.
- **Make motion optional.** Not everyone can or wants to experience motion, so never use it as the only way to communicate important information. Supplement visual feedback with alternatives like haptics and audio.

### Providing feedback

- **Strive for realistic feedback motion that follows people's gestures and expectations.** In nongame apps, accurate, realistic motion helps people understand how something works; motion that doesn't make sense disorients. Example: a view revealed by sliding down from the top shouldn't be dismissed by sliding to the side.
- **Aim for brevity and precision in feedback animations.** Brief, precise feedback feels lightweight and unobtrusive and often conveys information better than prominent animation. Examples: a game's succinct animation tied precisely to a successful action; in visionOS, tapping a panorama in Photos quickly and smoothly expands it to fill the space, so people track the transition without waiting.
- **In apps, generally avoid adding motion to UI interactions that occur frequently.** The system already gives subtle animations for standard elements. For a custom element, don't make people spend extra time on unnecessary motion every time they interact with it.
- **Let people cancel motion.** As much as possible, don't make people wait for an animation to finish before they can act, especially an animation they meet more than once.
- **Consider using animated symbols where it makes sense.** With SF Symbols 5 or later you can animate SF Symbols or custom symbols (see SF Symbols > Animations).

### Leveraging platform capabilities

- **Make sure your game's motion looks great by default on each platform you support.** In most games a consistent frame rate of 30 to 60 fps gives a smooth experience. Use each device's graphics capabilities to enable default settings so people don't have to change settings first.
- **Let people customize the visual experience of your game to optimize performance or battery life.** For example, let people switch power modes when the system detects an external power source.

## Platform considerations

### macOS

- No additional considerations for macOS.

### Other platforms

- iOS, iPadOS, tvOS: no additional considerations.
#### visionOS

- Motion combines with depth for feedback when people look at interactive elements; avoid distraction, confusion or discomfort.
- **As much as possible, avoid displaying motion at the edges of a person's field of view.** People can be particularly sensitive to motion that occurs in their peripheral vision: in addition to being distracting, such motion can even cause discomfort because it can make people feel like they or their surroundings are moving. If you need to show an object moving in the periphery during an immersive experience, make sure the object's brightness level is similar to the rest of the visible content.
- **Help people remain comfortable when showing the movement of large virtual objects.** If an object is large enough to fill a lot of the field of view, occluding most or all of passthrough, people can naturally perceive it as being part of their surroundings. To help people perceive the object's movement without making them think that they or their surroundings are moving, you can increase the object's translucency, helping people see through it, or lower its contrast to make its motion less noticeable.
- Discomfort happens even when people move a large object such as a window themselves, so keep a window's size fairly small.
- **Consider using fades when you need to relocate an object.** When an object moves from one location to another, people naturally watch the movement. If such movement doesn't communicate anything useful to people, you can fade the object out before moving it and fade it back in after it's in the new location.
- **In general, avoid letting people rotate a virtual world.** When a virtual world rotates, the experience typically upsets people's sense of stability, even when they control the rotation and the movement is subtle. Instead, consider using instantaneous directional changes during a quick fade-out.
- **Consider giving people a stationary frame of reference.** It can be easier for people to handle visual movement when it's contained within an area that doesn't move. In contrast, if the entire surrounding area appears to move (for example, in a game that automatically moves a player through space) people can feel unwell.
- **Avoid showing objects that oscillate in a sustained way.** In particular, you want to avoid showing an oscillation that has a frequency of around 0.2 Hz because people can be very sensitive to this frequency. If you need to show objects oscillating, aim to keep the amplitude low and consider making the content translucent.
#### watchOS

- SwiftUI for motion, WKInterfaceImage for WatchKit animation; all layout and appearance animations have built-in easing at start and end that can't be turned off or customised.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| motion-01 | Components carry their own standard motion, and adjust it to accessibility settings and input method (subdued for pointer input). | adapt | Motion lives in duration and easing tokens used by `c-*` components; pointer interactions use the subtle end of the scale. | motion |
| motion-02 | Add motion purposefully, supporting the experience without overshadowing it; no gratuitous or excessive animation. | adopt | | motion |
| motion-03 | Make motion optional; never the only way to communicate important information; supplement with other channels (haptics, audio). | adapt | Every animated state change also changes text or an icon; colour changes only together with one of them; under `prefers-reduced-motion` motion becomes an instant change or a short fade. | motion, accessibility |
| motion-04 | Feedback motion is realistic and follows gestures and expectations; a view revealed from the top is dismissed the same way. | adopt | Popovers and drawers leave in the direction they came from. | motion, popover-dialog |
| motion-05 | Keep feedback animations brief and precise. | adapt | Feedback uses the short duration tokens only. Apple's Motion page gives no durations or easing curves: duration and easing token values come from the design language (see reference/material-foundations/ for Material's motion values). | motion, interaction |
| motion-06 | Avoid adding motion to UI interactions that occur frequently. | adopt | Hover, focus and selection in lists and tables change instantly or with the shortest token. | motion, interaction |
| motion-07 | Let people cancel motion; don't make them wait for an animation to finish before acting. | adopt | Transitions are interruptible; controls accept input during animation. | motion |
| motion-08 | Consider animated symbols where it makes sense. | adapt | Icons in `sprite.html` may animate (e.g. a spinner, a state change) within the motion tokens and reduced-motion rules. | icons, motion |
| motion-09 | Game motion at a consistent 30 to 60 fps, good by default on each platform. | adapt | Animations use only transform and opacity so they hold the display frame rate; no setting needed for smooth defaults. | motion |
| motion-10 | Let people customise the visual experience to save performance or battery. | adapt | Heavy effects (`backdrop-filter` blur, large animations) can be switched off, and are off under `prefers-reduced-motion` and `prefers-reduced-transparency`. | motion, accessibility |
| motion-11 | Avoid motion at the edges of the field of view. (also visionOS: As much as possible, avoid displaying motion at the edges of a person's field of view) | adapt | Keep motion out of the edges of the 1440 px screen (nav bar, top bar, side panels) while the reader works in the centre; any edge motion stays low in brightness change and contrast against its surface. | motion, app-shell |
| motion-12 | Large moving objects: raise translucency or lower contrast; keep windows fairly small. (also visionOS: Help people remain comfortable when showing the movement of large virtual objects) | adapt | When a surface covering much of the page moves (a full-width drawer, a background layer), lower its contrast or make it translucent while it moves, and keep movable panels small enough that the page around them stays in view. Under `prefers-reduced-transparency`, lower contrast only. | motion, app-shell |
| motion-13 | Use a fade, not a visible move, to relocate an object when the movement says nothing useful. (also visionOS: Consider using fades when you need to relocate an object) | adopt | When the move says nothing (e.g. a refresh re-sorts the list), relocated items fade out and in; a reorder the person made animates the item to its new place. | motion |
| motion-14 | Avoid letting people rotate a virtual world. (also visionOS: In general, avoid letting people rotate a virtual world) | adapt | Never rotate or tilt the whole page or a full-viewport scene; change a 3D view's direction with a quick fade instead of a visible spin (the stationary frame of reference is motion-17). | motion |
| motion-15 | Avoid sustained oscillation, especially near 0.2 Hz; keep amplitude low. (also visionOS: Avoid showing objects that oscillate in a sustained way) | adopt | No decorative looping animation. Ongoing-activity icons (sf-symbols-28, -29, -33, -34) and loading indicators may loop only while the activity runs, with low amplitude, no cycle near 5 s (0.2 Hz), and they stop under `prefers-reduced-motion`. | motion, progress |
| motion-16 | Animations ease in at start and out at end (watchOS built-in easing). | adapt | Default easing token is ease-in-out; linear only for continuous progress. | motion |
| motion-17 | Contain visual movement within an area that doesn't move. (also visionOS: Consider giving people a stationary frame of reference) (page order: between motion-14 and motion-15) | adapt | The top bar and nav bar never move during content transitions; motion stays inside the panel that changed; the reading content and the app shell never move with scroll. On a site, a background layer may shift with scroll under the layered-image rules (images-11) and stays still under `prefers-reduced-motion`. | motion, app-shell, images |
