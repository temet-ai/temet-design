---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Immersive experiences
source: https://developer.apple.com/design/human-interface-guidelines/immersive-experiences
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/immersive-experiences.json
section: Foundations
read: in full
applies_to_desktop: no
guide_pages: [motion, popover-dialog, accessibility, app-shell, elevation, layout, button, images]
---

# Immersive experiences

> In visionOS, you can design apps and games that extend beyond windows and volumes, immersing people in your content.

## Page structure

An introduction to the Shared Space and Full Space, then Immersion and passthrough (with an Immersion styles sub-section), Best practices, Promoting comfort, Transitioning between immersive styles, Displaying virtual hands and Creating an environment, then Platform considerations, Resources and a change log. Points are made with bold lead rules, tabbed screenshots (dimmed versus undimmed passthrough, the three Full Space styles) and videos; there are no do and don't pairs and no tables.

## Rules and best practices

### Introduction

- You can choose whether your visionOS app or game launches in the Shared Space or in a Full Space. In the *Shared Space*, your software runs alongside other experiences and people can switch between them much as they do on a Mac; in a *Full Space*, your app runs alone, hiding other experiences. Apps can support different types of immersion and transition fluidly between the Shared Space and a Full Space at any time.

### Immersion and passthrough

- *Passthrough* provides real-time video from the device's external cameras, helping people feel comfortable and connected to their physical context.
- People can use the Digital Crown at any time to manage content or adjust passthrough: press and hold to recenter content in the field of view; double-click to briefly hide all content and show passthrough.
- The system automatically changes the opacity of content in certain situations. In `mixed` immersion, if someone gets too close to a physical object, the content in front of them dims briefly. In `progressive` and `full` styles, the system defines a boundary of about 1.5 meters from the initial position of the wearer's head; as the head nears it the whole experience fades and passthrough increases; beyond it the immersive visuals are replaced in space by the app's icon, and restored when the wearer returns or recenters with the Digital Crown.

#### Immersion styles

- When your app transitions to a Full Space, the system hides other apps. In a Full Space you can display 3D content not bound by a window, in addition to content in standard windows and volumes.
- **Use dimmed passthrough to bring attention to your content.** You can subtly dim or tint passthrough and other visible content to bring attention to your app in the Shared Space without hiding other apps, or create a more focused experience in a Full Space. Passthrough is tinted black by default; you can apply a custom tint color. Figure: a Shared Space window without and with dimmed passthrough (tabs).
- **Create unbounded 3D experiences.** Use the `mixed` immersion style in a Full Space to blend content with passthrough. You can request information about nearby physical objects and room layout to place virtual content in the surroundings. `mixed` defines no boundary; when a person gets too close to a physical object the system makes nearby content semi-opaque.
- **Use `progressive` immersion to blend your custom environment with a person's surroundings.** In a Full Space, a custom environment partially replaces passthrough. You can define a specific range of immersion and display content in portrait or landscape. People use the Digital Crown to adjust immersion within the default range of 120 to 360 degrees or a custom range. The system defines an approximately 1.5-meter boundary when an experience transitions to `progressive`. Figure: a video player window over an environment while the Digital Crown increases passthrough.
- **Use `full` immersion to create a fully immersive experience.** In a Full Space, a 360-degree custom environment completely replaces passthrough. As with `progressive`, the system defines an approximately 1.5-meter boundary. Figure: three tabs, mixed, progressive and full, in a Full Space.

### Best practices

- **Offer multiple ways to use your app or game.** In addition to giving people the freedom to choose their experiences, design your software to support the accessibility features people use to personalize the ways they interact with their devices.
- **Prefer launching your app or game in the Shared Space or using the `mixed` immersion style.** Launching in the Shared Space lets people reference your app while using other running software and enables seamless switching. If the app provides a fully immersive or `progressive` experience, launching in `mixed` or with a window-based Shared Space experience gives people more control, letting them choose when to increase immersion.
- **Reserve immersion for meaningful moments and content.** Not every task benefits from immersion, and not every immersive task needs to be fully immersive. People often want to stay grounded in their surroundings and use other software and system features at the same time. Design ways for people to immerse themselves in the individual tasks and content that make the experience unique. For example, people browse albums in Photos in a familiar window in the Shared Space, and temporarily move to a Full Space to expand a single photo.
- **Help people engage with key moments in your app or game, regardless of the level of immersion.** Cues like dimming, tinting, motion, scale and Spatial Audio can draw attention to a specific area of content, in a Shared Space window or a fully immersive Full Space. Start with subtle cues that gently guide attention, strengthening them only when there is a good reason.
- **Prefer subtle tint colors for passthrough.** In visionOS 2 and later you can tint passthrough so surroundings visually coordinate with your content and the person's hands look like they belong. Avoid bright or dramatic tints that distract and diminish immersion.

### Promoting comfort

- **Be mindful of people's visual comfort.** Although 3D content can be placed anywhere in a Full Space, prefer placing it within people's field of view. Display motion in comfortable ways in a Full Space to avoid distraction, confusion or discomfort (see Motion).
- **Choose a style of immersion that supports the movements people might make while they're in your app or game.** People make minor movements (shifting weight, turning around, sitting or standing) but excessive movement can make the system interrupt some experiences. Avoid `progressive` or `full`, or transition back to `mixed`, if people might need to move beyond the 1.5-meter boundary.
- **Avoid encouraging people to move while they're in a progressive or fully immersive experience.** Some people may not want to move, or can't because of a disability or their surroundings. Design ways to interact without moving; for example, let people bring a virtual object closer instead of expecting them to move closer to it.
- **If you use the `mixed` immersion style, avoid obscuring passthrough too much.** People use passthrough to understand and navigate their surroundings. If virtual objects could substantially obscure passthrough, use `full` or `progressive` instead of `mixed`.
- **Adopt ARKit if you want to blend custom content with someone's surroundings.** For example, integrate virtual content into the surroundings or use hand positions. If you need these sensitive data you must request permission (see Privacy).

### Transitioning between immersive styles

- **Design smooth, predictable transitions when changing immersion.** Provide gentle transitions that let people visually track changes. Avoid sudden, jarring transitions that might be disorienting or uncomfortable.
- **Let people choose when to enter or exit a more immersive experience.** It can be disorienting to suddenly enter a more immersive experience. Provide a clear action to enter or exit immersion. For example, Keynote provides a prominent Exit button in its fully immersive Rehearsal environment to return to the slide-viewing window. Avoid requiring people to use system controls to reduce immersion.
- **Indicate the purpose of an exit control.** Make sure the button clarifies whether it returns to a previous, less immersive context or quits an experience altogether. If exiting also quits the app or game, consider controls that let people pause or return to a place where they can save progress before quitting.

### Displaying virtual hands

- When your immersive app transitions to a Full Space it can ask permission to hide a person's hands and show virtual hands that represent them.
- **Prefer virtual hands that match familiar characteristics.** Match the positions and gestures of the viewer's hands so they can keep interacting naturally; hands that work in familiar ways help people stay immersed in fully virtual worlds.
- **Use caution if you create virtual hands that are larger than the viewer's hands.** Significantly bigger hands can prevent people from seeing the content they want, make interactions clumsy, and seem out of proportion, too close to the viewer's face.
- **If there's an interruption in hand-tracking data, fade out virtual hands and reveal the viewer's own hands.** Don't let virtual hands become unresponsive and appear frozen. When tracking data returns, fade them back in.

### Creating an environment

- When your app transitions to a Full Space you can replace passthrough with a custom environment that partially or completely surrounds a person.
- **Minimize distracting content.** To help immerse people in a primary task like watching a video, avoid a lot of movement or high-contrast details in the environment. To draw attention to certain areas, use the highest quality textures and shapes in the important area and lower quality assets and dimming in less important areas.
- **Help people distinguish interactive objects in your environment.** People use an object's proximity to decide if they can interact with it: a 3D object placed far away is usually not touched, one placed close is likely to be interacted with.
- **Keep animation subtle.** Small, gentle movements, like clouds drifting or transforming, can enrich the environment without distracting people or making them uncomfortable. Always avoid too much movement near the edges of a person's field of view (see Motion).
- **Create an expansive environment, regardless of the place it depicts.** A small, restrictive environment can make people feel uncomfortable and even claustrophobic.
- **Use Spatial Audio to create atmosphere.** Spatial Audio plays sound people perceive as coming from specific locations in space. Keep the soundscape fresh by avoiding too much repetition or looping. If people can play other audio in your environment (for example while watching a movie), lower the soundscape volume or stop it.
- **In general, avoid using a flat 360-degree image to create your environment.** It doesn't give a sense of scale and reduces immersiveness. Prefer object meshes that include lighting, and shaders for subtle animations like clouds, leaves or reflections.
- **Help people feel grounded.** Always provide a ground plane mesh so people don't feel they are floating. If you must use a flat 360-degree image, adding a ground plane mesh helps it feel more realistic.
- **Minimize asset redundancy.** Using the same assets or models too frequently makes an environment feel less realistic.

## Platform considerations

### macOS

- Not supported in iOS, iPadOS, macOS, tvOS or watchOS.

### Other platforms

- visionOS: the whole page; Shared Space and Full Space, passthrough, the immersion styles `mixed`, `progressive` and `full`, comfort, transitions, virtual hands and environments. Outside the desktop-only scope except for the practices carried into the table below.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| immersive-experiences-01 | Launch in the Shared Space or Full Space; support different immersion types and transition between them at any time. | leave | outside the desktop-only scope: visionOS Shared Space and Full Space | - |
| immersive-experiences-02 | Passthrough shows the surroundings through the external cameras; the Digital Crown recenters content (press and hold) or briefly hides all content (double-click). | leave | outside the desktop-only scope: visionOS passthrough and Digital Crown | - |
| immersive-experiences-03 | The system fades content as people get close to objects (`mixed`) or near a boundary of about 1.5 meters from the head's initial position (`progressive`, `full`), replacing visuals with the app icon beyond it. | leave | outside the desktop-only scope: visionOS boundary behaviour | - |
| immersive-experiences-04 | Use dimmed passthrough to bring attention to your content: subtly dim or tint what is around it, black by default, or a custom tint. | adapt | Dim the page behind a modal dialog or focus mode with a translucent scrim so attention goes to the dialog, without hiding the rest. | popover-dialog |
| immersive-experiences-05 | Create unbounded 3D experiences with `mixed` immersion, blending content with passthrough and placing it using room information. | leave | outside the desktop-only scope: visionOS mixed immersion | - |
| immersive-experiences-06 | Use `progressive` immersion: a custom environment partly replaces passthrough; immersion range default 120 to 360 degrees or custom; portrait or landscape; about 1.5-meter boundary. | leave | outside the desktop-only scope: visionOS progressive immersion | - |
| immersive-experiences-07 | Use `full` immersion: a 360-degree environment fully replaces passthrough; about 1.5-meter boundary. | leave | outside the desktop-only scope: visionOS full immersion | - |
| immersive-experiences-08 | Offer multiple ways to use the app, and support the accessibility features people use to personalize how they interact with their devices. | adopt | More than one way to do each task; supports text size, contrast, motion and keyboard preferences. | accessibility |
| immersive-experiences-09 | Prefer launching in the Shared Space or `mixed` immersion, so people can reference the app alongside other software and choose when to increase immersion. | leave | outside the desktop-only scope: visionOS launch spaces | - |
| immersive-experiences-10 | Reserve immersion for meaningful moments and content; immerse in individual tasks (expand one photo) while the rest stays in a familiar window. | adapt | Full-screen, focus or takeover modes are reserved for moments that need them (viewing one image, presenting); everything else stays in the normal window. | app-shell |
| immersive-experiences-11 | Help people engage with key moments regardless of immersion level, using cues (dimming, tinting, motion, scale, Spatial Audio); start subtle and strengthen cues only for a good reason. | adapt | Direct attention with subtle dimming, elevation, motion and scale before stronger cues; no spatial audio on desktop. | motion, elevation |
| immersive-experiences-12 | Prefer subtle tint colours for passthrough; avoid bright or dramatic tints that distract and diminish immersion. | leave | outside the desktop-only scope: visionOS passthrough tint | - |
| immersive-experiences-13 | Be mindful of visual comfort: place 3D content within the field of view and display motion comfortably in a Full Space. | adapt | Keep important content in the main viewport and keep motion comfortable (see the motion page). | motion, layout |
| immersive-experiences-14 | Choose an immersion style that supports the movements people make; avoid `progressive` or `full` if they may need to move beyond the 1.5-meter boundary. | leave | outside the desktop-only scope: visionOS boundary | - |
| immersive-experiences-15 | Avoid encouraging people to move in a progressive or fully immersive experience; design ways to interact without moving (bring the object closer instead of expecting people to move closer). | adapt | Do not require physical effort or travel (long pointer or scroll travel, precise movement); offer a way to bring content to the person. | accessibility |
| immersive-experiences-16 | With `mixed` immersion, avoid obscuring passthrough too much; use `full` or `progressive` if objects could substantially obscure it. | leave | outside the desktop-only scope: visionOS passthrough | - |
| immersive-experiences-17 | Adopt ARKit to blend custom content with the surroundings; sensitive data needs permission. | leave | outside the desktop-only scope: visionOS ARKit | - |
| immersive-experiences-18 | Design smooth, predictable transitions when changing immersion; gentle transitions people can visually track; avoid sudden, jarring ones. | adapt | Mode and view changes (entering full screen, opening focus mode) use a tracked motion at the system's duration token, never a sudden swap; respects `prefers-reduced-motion`. | motion |
| immersive-experiences-19 | Let people choose when to enter or exit a more immersive experience with a clear action; avoid requiring system controls to reduce immersion; for example a prominent Exit button. | adapt | Entering and leaving a focus or full-screen mode is an explicit in-app control; Esc also leaves; no reliance on browser or OS chrome. | app-shell, button |
| immersive-experiences-20 | Indicate the purpose of an exit control: return to a less immersive context or quit; if exit quits, offer pause or a place to save progress first. | adapt | Exit buttons say what they do ("Back to the list", "Close the app"); when closing loses state, offer to save first. | button, popover-dialog |
| immersive-experiences-21 | Prefer virtual hands that match familiar characteristics (positions and gestures of the viewer's hands). | leave | outside the desktop-only scope: visionOS virtual hands | - |
| immersive-experiences-22 | Use caution with virtual hands larger than the viewer's hands; they block content, feel clumsy and seem too close to the face. | leave | outside the desktop-only scope: visionOS virtual hands | - |
| immersive-experiences-23 | If hand-tracking data is interrupted, fade out the virtual hands and reveal the viewer's own; fade back in when data returns. | leave | outside the desktop-only scope: visionOS hand tracking | - |
| immersive-experiences-24 | Minimize distracting content: avoid a lot of movement or high-contrast detail around a primary task; use the best textures in the important area and lower quality plus dimming elsewhere. | adapt | Backgrounds and imagery around a primary task are calm: little motion, low contrast detail; detail is kept for the focus area. | images, motion |
| immersive-experiences-25 | Help people distinguish interactive objects; nearer objects invite interaction, far ones do not. | leave | outside the desktop-only scope: visionOS 3D proximity | - |
| immersive-experiences-26 | Keep animation subtle (clouds drifting); avoid too much movement near the edges of the field of view. | adapt | Ambient animation is small and gentle and kept away from the edges of the viewport. | motion |
| immersive-experiences-27 | Create an expansive environment; a small, restrictive one feels claustrophobic. | leave | outside the desktop-only scope: visionOS environments | - |
| immersive-experiences-28 | Use Spatial Audio to create atmosphere; avoid repetition and looping; lower or stop the soundscape when other audio plays. | leave | outside the desktop-only scope: visionOS Spatial Audio | - |
| immersive-experiences-29 | Avoid a flat 360-degree image for the environment; use meshes with lighting and shaders for subtle animation. | leave | outside the desktop-only scope: visionOS environments | - |
| immersive-experiences-30 | Help people feel grounded with a ground plane mesh, also under a flat 360-degree image. | leave | outside the desktop-only scope: visionOS environments | - |
| immersive-experiences-31 | Minimize asset redundancy; reusing the same assets or models too often makes an environment feel less real. | leave | outside the desktop-only scope: visionOS environments | - |
| immersive-experiences-32 | Not supported in iOS, iPadOS, macOS, tvOS or watchOS. | leave | outside the desktop-only scope: visionOS only | - |
