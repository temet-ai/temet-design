---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Spatial layout
source: https://developer.apple.com/design/human-interface-guidelines/spatial-layout
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/spatial-layout.json
section: Foundations
read: in full
applies_to_desktop: partly
guide_pages: [elevation, layout, app-shell, accessibility, interaction, surface, popover-dialog, typography, spacing]
---

# Spatial layout

> Spatial layout techniques help you take advantage of the infinite canvas of Apple Vision Pro and present your content in engaging, comfortable ways.

## Page structure

Four sections in order: Field of view, Depth, Scale and Best practices, then Platform considerations, Resources and a change log. Points are made with bold lead rules, an Important note, tabbed videos (upright and angled viewing; dynamic and fixed scale), a screenshot of concentric 30, 60 and 90 degree field-of-view circles and a Notes window screenshot. There are no do and don't pairs and no tables.

## Rules and best practices

### Field of view

- A person's *field of view* is the space they can see without moving their head. Its dimensions while wearing Apple Vision Pro vary with factors like how people configure the Light Seal and the extent of their peripheral acuity. Figure: a blank visionOS window with concentric circles marking 30-, 60- and 90-degree fields of view.
- Important: the system doesn't provide information about a person's field of view.
- **Center important content within the field of view.** By default visionOS launches an app directly in front of people, within their field of view. In an immersive experience, keep important content centered and don't display distracting motion or bright, high-contrast objects in the periphery. Figures (tabs): upright viewing (person sitting upright facing a window centred in their view) and angled viewing (person reclining, window raised and tilted toward them).
- **Avoid anchoring content to the wearer's head.** Although the app should generally stay within the field of view, content fixed statically in front of someone can make them feel stuck, confined and uncomfortable, especially if it obscures a lot of passthrough and reduces the apparent stability of their surroundings. Anchor content in people's space instead, so they can look around naturally and view different objects in different locations.

### Depth

- People rely on visual cues like distance, occlusion and shadow to perceive depth. On Apple Vision Pro the system automatically uses effects like color temperature, reflections and shadow to help people perceive the depth of virtual content; when people move an object, or their position relative to it, the effects change the object's apparent depth.
- Because people can view content from any angle, incorporating small amounts of depth throughout your interface, even in standard windows, can help it look more natural. With SwiftUI the system adds visual effects to views in a 2D window so they appear to have depth. Figure: a 2D Notes window with a note titled "Nature Walks".
- For additional depth, create a 3D object with RealityKit; you can display it anywhere, or in a *volume*, a component that displays 3D content, similar to a window but without a visible frame. Figure: a 3D satellite model in a volume whose light reflections change with the viewer's position and the model's angle.
- **Provide visual cues that accurately communicate the depth of your content.** If visual cues are missing or conflict with a person's real-world experience, people can experience visual discomfort.
- **Use depth to communicate hierarchy.** Depth helps an object stand out from surrounding content. People also notice changes in depth: when a sheet appears over a window, the window recedes along the z-axis, letting the sheet come forward and become visually prominent.
- **In general, avoid adding depth to text.** Text that appears to hover above its background is difficult to read, which slows people down and can cause vision discomfort.
- **Make sure depth adds value.** Use depth to clarify and delight, not everywhere. Consider the size and relative importance of objects. Depth is great for separating large, important elements, like making a tab bar or toolbar stand out from a window, but may not work as well on small objects: using depth to make a button's symbol stand out from its background can make the button less legible and harder to use. Also review how often you use different depths; people refocus their eyes to perceive each difference in depth, and doing so too often or quickly can be tiring.

### Scale

- visionOS defines two types of scale to preserve the appearance of depth while optimizing usability.
- *Dynamic scale* keeps content comfortably legible and interactive regardless of proximity: visionOS automatically increases a window's scale as it moves away from the wearer and decreases it as it moves closer, so the window appears the same size at all distances.
- *Fixed scale* means an object keeps the same scale regardless of proximity, so it looks smaller when farther away along the z-axis, like a physical object.
- To support dynamic scaling and the appearance of depth, visionOS defines a point as an angle, unlike other platforms where a point is a number of pixels that can vary with the resolution of a 2D display.
- **Consider using fixed scale when you want a virtual object to look exactly like a physical object.** For example, keep the life-size scale of a product so it looks more realistic in someone's space. Because interactive content needs to scale to stay usable as it gets closer or farther, apply fixed scale sparingly, reserving it for noninteractive objects that need it.

### Best practices

- **Avoid displaying too many windows.** Too many windows can obscure people's surroundings, making them feel overwhelmed, constricted and uncomfortable, and make it cumbersome to relocate the app because many windows must be moved.
- **Prioritize standard, indirect gestures.** An *indirect* gesture can be made without moving the hand into the field of view; a *direct* gesture requires touching the virtual object with a finger, which can be tiring, especially when the object is at or above the line of sight. People use indirect gestures to perform the standard gestures they know, on any object they look at, whatever its distance. If you support direct gestures, reserve them for nearby objects that invite close inspection or manipulation for short periods.
- **Rely on the Digital Crown to help people recenter windows in their field of view.** When people move or turn their head, content may no longer appear where they want it; pressing the Digital Crown recenters content in front of them. Your app doesn't need to do anything to support this.
- **Include enough space around interactive components to make them easy for people to look at.** When people look at an interactive element, visionOS shows a hover effect that confirms it is the one they want. Leave enough space so looking at it is easy and comfortable, and the hover effect doesn't crowd other content. For example, place multiple regular-size buttons with centers at least 60 points apart, leaving 16 points or more between them. Don't let controls overlap other interactive elements or views, because it makes selecting a single element difficult.
- **Let people use your app with minimal or no physical movement.** Unless some movement is essential to the experience, help everyone enjoy it while remaining stationary.
- **Use the floor to help you place a large immersive experience.** If immersive content extends up from the floor, place it using a flat horizontal plane aligned with the floor so it blends with the surroundings and feels more intuitive.
- For windows and volumes in visionOS see Windows > visionOS; for laying content within a window see Layout > visionOS.

## Platform considerations

### macOS

- Not supported in iOS, iPadOS, macOS, tvOS or watchOS.

### Other platforms

- visionOS: the whole page (field of view, depth, dynamic and fixed scale, gestures, Digital Crown, floor placement). Outside the desktop-only scope except for the practices carried into the table below.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| spatial-layout-01 | The field of view is the space seen without moving the head; its size varies with the Light Seal and peripheral acuity (figure: 30-, 60- and 90-degree circles); the system gives no field-of-view information. | leave | outside the desktop-only scope: headset field of view | - |
| spatial-layout-02 | Center important content within the field of view; in an immersive experience keep it centered and avoid distracting motion or bright, high-contrast objects in the periphery. | adapt | Put the primary content in the central column of the 1440 px viewport; no motion or bright, high-contrast elements at the edges competing with it. | layout, app-shell |
| spatial-layout-03 | Avoid anchoring content to the wearer's head (fixed in front of them); anchor it in space so people can look around. | leave | outside the desktop-only scope: head-anchored content in a headset | - |
| spatial-layout-04 | People use distance, occlusion and shadow as depth cues; the system adds colour temperature, reflections and shadow to virtual content. | adapt | The four elevation levels use shadow and occlusion consistently as the depth cue. | elevation |
| spatial-layout-05 | Add small amounts of depth throughout the interface, even in standard windows, so it looks more natural. | adapt | Use the elevation levels and translucent surfaces for bars, sidebars and popovers; flat is allowed where a level is not needed. | elevation, surface |
| spatial-layout-06 | For more depth use a 3D object (RealityKit) or a volume (a window without a visible frame). | leave | outside the desktop-only scope: visionOS 3D content and volumes | - |
| spatial-layout-07 | Provide visual cues that accurately communicate the depth of content; missing or conflicting cues cause visual discomfort. | adapt | Shadow, overlap and blur agree with the elevation level; no element whose shadow contradicts its stacking. | elevation |
| spatial-layout-08 | Use depth to communicate hierarchy: when a sheet appears over a window, the window recedes and the sheet comes forward; people notice changes in depth. | adopt | A dialog or popover sits at a higher elevation level than the page, and the page recedes (scrim or dim). | elevation, popover-dialog |
| spatial-layout-09 | In general, avoid adding depth to text; text that appears to hover above its background is hard to read. | adapt | No text shadows, glow or lift on text; legibility comes from contrast and type. | elevation, typography |
| spatial-layout-10 | Make sure depth adds value: use it for large, important elements (tab bar, toolbar over a window), not small objects (a button's symbol); review how often different depths are used, since each change forces refocusing. | adapt | Elevation goes on large containers (bars, panels, dialogs), not on icons or button glyphs; keep the number of distinct levels per screen low (four available). | elevation |
| spatial-layout-11 | Dynamic scale: windows scale up as they move away and down as they move closer, so they appear the same size at all distances. | leave | outside the desktop-only scope: visionOS dynamic scale | - |
| spatial-layout-12 | Fixed scale: an object keeps its scale regardless of proximity and looks smaller when farther away. | leave | outside the desktop-only scope: visionOS fixed scale | - |
| spatial-layout-13 | visionOS defines a point as an angle, not a number of pixels that varies with 2D display resolution. | leave | outside the desktop-only scope: angular point unit | - |
| spatial-layout-14 | Consider fixed scale for objects that must look like physical objects (life-size product); apply sparingly, only to noninteractive objects. | leave | outside the desktop-only scope: visionOS fixed scale | - |
| spatial-layout-15 | Avoid displaying too many windows; too many obscure surroundings, overwhelm and make relocating the app cumbersome. | adapt | Limit simultaneously open windows, panels and floating layers; prefer one window with panels and a split. | app-shell |
| spatial-layout-16 | Prioritize standard, indirect gestures (made without moving the hand into the field of view); reserve direct gestures for nearby objects and short manipulation. | leave | outside the desktop-only scope: visionOS gestures | - |
| spatial-layout-17 | Rely on the Digital Crown to recenter windows in the field of view; the app does nothing. | leave | outside the desktop-only scope: Digital Crown | - |
| spatial-layout-18 | Include enough space around interactive components so they are easy to look at and the hover effect does not crowd other content: regular buttons with centers at least 60 points apart and 16 points or more between them; controls must not overlap other interactive elements or views. | adapt | The 60 pt and 16 pt figures are visionOS gaze targets; here the principle holds: enough space around every control that its hover and focus states do not crowd neighbours (spacing tokens on the 4 px scale), and no overlapping interactive elements. | interaction, spacing |
| spatial-layout-19 | Let people use the app with minimal or no physical movement unless movement is essential. | adapt | Operable with little pointer travel and fully by keyboard; no gesture or movement is required. | accessibility |
| spatial-layout-20 | Use the floor to place a large immersive experience on a flat horizontal plane aligned with it. | leave | outside the desktop-only scope: visionOS floor placement | - |
| spatial-layout-21 | Not supported in iOS, iPadOS, macOS, tvOS or watchOS. | leave | outside the desktop-only scope: visionOS only | - |
