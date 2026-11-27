---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Accessibility
source: https://developer.apple.com/design/human-interface-guidelines/accessibility
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/accessibility.json
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [accessibility, colour, typography, text-styles, interaction, button, motion, spacing, messages, chart, status-label, inline-message, images, layout, menu, popover-dialog, form]
---

# Accessibility

> Accessible user interfaces empower everyone to have a great experience with your app or game.

## Page structure

An introduction names three qualities of an accessible interface (intuitive, perceivable, adaptable) and points to Accessibility Inspector and Accessibility Nutrition Labels. Then five sections by kind of need: Vision, Hearing, Mobility, Speech, Cognitive, each opening with an illustration of five related symbols and a one-line framing of who it serves, followed by bold-lead rules. Values come as tables (type sizes, contrast ratios, control sizes); points are shown with side-by-side figure pairs, the don't marked with an X-in-a-circle image and the do with a checkmark image, plus captioned comparison pairs without marks. Platform considerations cover only visionOS, with a tabbed video and image set.

## Rules and best practices

### (Introduction)

- An accessible interface is **Intuitive** (familiar and consistent interactions that make tasks straightforward), **Perceivable** (doesn't rely on any single method to convey information; people can access and interact with content whether they use sight, hearing, speech or touch) and **Adaptable** (adapts to how people want to use their device, by supporting system accessibility features or letting people personalize settings).
- Audit the accessibility of your interface as you design. Use Accessibility Inspector to highlight issues and to see how the app represents itself to system accessibility features. Communicate how accessible the app is on the App Store with Accessibility Nutrition Labels.

### Vision

- People may be blind, color blind, or have low vision or light sensitivity; lighting conditions and screen brightness also affect them.
- **Support larger text sizes.** Let people adjust the size of text or icons to make them more legible, visible and comfortable. Ideally let people enlarge text by at least 200 percent (140 percent in watchOS apps). Support enlargement through custom UI or by adopting Dynamic Type, a systemwide setting for text size. See Typography, Supporting Dynamic Type.
- **Use recommended defaults for custom type sizes.** Each platform has default and minimum sizes for system type styles; custom type styles should follow them.

| Platform | Default size | Minimum size |
|---|---|---|
| iOS, iPadOS | 17 pt | 11 pt |
| macOS | 13 pt | 10 pt |
| tvOS | 29 pt | 23 pt |
| visionOS | 17 pt | 12 pt |
| watchOS | 16 pt | 12 pt |

- **Bear in mind that font weight can also impact how easy text is to read.** With a custom font in a thin weight, aim for larger than the recommended sizes.
- Figure pair (no marks): "Hello" bold at a small size, caption "Thicker weights are easier to read for smaller font sizes"; "Hello" thin at a large size, caption "Consider increasing the font size when using a thin weight".
- **Strive to meet color contrast minimum standards.** There must be enough contrast between foreground text and icons and background colors. Two standards: WCAG and APCA (Accessible Perceptual Contrast Algorithm). Use standard contrast calculators. Accessibility Inspector uses these WCAG Level AA values:

| Text size | Text weight | Minimum contrast ratio |
|---|---|---|
| Up to 17 pts | All | 4.5:1 |
| 18 pts | All | 3:1 |
| All | Bold | 3:1 |

- If the app doesn't provide this minimum contrast by default, it must at least provide a higher-contrast color scheme when Increase Contrast is on. If the app supports Dark Mode, check minimum contrast in both light and dark appearances.
- Figure (don't): a button whose title has insufficient contrast with its background. Figure (do): a button with sufficient contrast.
- **Prefer system-defined colors.** They have accessible variants that adapt automatically when people adjust color preferences, such as Increase Contrast or switching light and dark.
- Figure pair (no marks): iOS `systemRed` default color over a light and dark background, and the `systemRed` accessible color, which is considerably darker on the light side.
- **Convey information with more than color alone.** Some people have trouble telling certain colors and shades apart; color-blind people may have particular difficulty with red-green and blue-orange pairings. Offer visual indicators, like distinct shapes or icons, in addition to color, to show differences in function and changes in state. Consider letting people customize color schemes such as chart colors or game characters.
- Figure (don't): a green circle beside a red circle, caption "For someone with red-green color blindness, these indicators might appear the same." Figure (do): a green circle with a checkmark beside a red octagon with an X, caption "Both visual indicators and color help differentiate between indicators."
- **Describe your app's interface and content for VoiceOver.** VoiceOver is a screen reader that lets people use the interface without seeing the screen. See VoiceOver.

### Hearing

- People may be deaf or hard of hearing, or in noisy or public environments.
- **Support text-based ways to enjoy audio and video.** Dialogue and crucial information must not be communicated through audio alone. Give text-based ways to experience media, and let people customize the visual presentation of that text:
  - **Captions**: the textual equivalent of audible information in video or audio-only content; for game cutscenes and video clips where text synchronizes live with the media.
  - **Subtitles**: read live onscreen dialogue in the preferred language; for TV shows and movies.
  - **Audio descriptions**: spoken narration of important visual-only information, placed in natural pauses of the main audio.
  - **Transcripts**: a complete textual description of a video, audible and visual; for longer-form media like podcasts and audiobooks, to review as a whole or highlight as media plays.
- **Use haptics in addition to audio cues.** If the interface conveys information through audio cues (success chime, error sound, game feedback), pair the sound with matching haptics for people who can't perceive audio or have it off. In iOS and iPadOS, Music Haptics and Audio graphs let people experience music and infographics through vibration and texture. Figure: an iPhone vibrating as music plays.
- **Augment audio cues with visual cues.** Especially important for games and spatial apps where content may be off screen. When audio guides people toward an action, also add visual indicators pointing to where to interact.

### Mobility

- Offer a comfortable experience for people with limited dexterity or mobility.
- **Offer sufficiently sized controls.** Controls that are too small are hard to interact with and select. Meet the recommended minimum control size per platform so controls and menus are comfortable when tapping and clicking.

| Platform | Default control size | Minimum control size |
|---|---|---|
| iOS, iPadOS | 44x44 pt | 28x28 pt |
| macOS | 28x28 pt | 20x20 pt |
| tvOS | 66x66 pt | 56x56 pt |
| visionOS | 60x60 pt | 28x28 pt |
| watchOS | 44x44 pt | 28x28 pt |

- **Consider spacing between controls as important as size.** Include enough padding between elements to reduce mis-taps. Add about 12 points of padding around elements that include a bezel; about 24 points around the visible edges of elements without a bezel.
- Figure (don't): rewind, play and fast-forward buttons with insufficient padding. Figure (do): the same buttons with sufficient padding.
- **Support simple gestures for common interactions.** For frequent interactions use the simplest gesture possible; avoid custom multifinger and multihand gestures, so repetitive actions are comfortable and easy to remember.
- **Offer alternatives to gestures.** Core functionality must be reachable through more than one type of physical interaction; offer onscreen ways to the same outcome. Example: if a swipe dismisses a view, also provide a button. Figure pair (no marks): table in edit mode with delete buttons ("Edit and tap to delete"); a row swiped left to reveal delete ("Swipe to delete").
- **Let people use Voice Control to give guidance and enter information verbally.** With Voice Control people interact entirely by speaking: perform gestures, interact with elements, dictate and edit text. Label interface elements appropriately.
- **Integrate with Siri and Shortcuts to let people perform tasks using voice alone.** People can automate important, repetitive tasks and start them from Siri, the Action button on iPhone or Apple Watch, Home Screen shortcuts or Control Center.
- **Support mobility-related assistive technologies.** VoiceOver, AssistiveTouch, Full Keyboard Access, Pointer Control and Switch Control offer alternative ways to interact. Test that the app supports them and that interface elements are appropriately labeled.

### Speech

- Accessibility features help people with speech disabilities and people who prefer text-based interaction.
- **Let people use the keyboard alone to navigate and interact with your app.** People can turn on Full Keyboard Access to navigate with a physical keyboard. The system defines accessibility keyboard shortcuts and many other keyboard shortcuts people use all the time. Avoid overriding system-defined keyboard shortcuts; check the app works well with Full Keyboard Access. See Keyboards.
- **Support Switch Control.** Switch Control lets people control devices through separate hardware, game controllers, or sounds such as a click or a pop, to select, tap, type and draw.

### Cognitive

- When you minimize complexity, all people benefit.
- **Keep actions simple and intuitive.** People navigate with easy-to-remember, consistent interactions. Prefer familiar system gestures and behaviors over custom gestures people must learn and retain.
- **Minimize use of time-boxed interface elements.** Views and controls that auto-dismiss on a timer are a problem for people who need longer to process information and for assistive technologies that need more time to traverse the interface. Prefer dismissing views with an explicit action.
- **Consider offering difficulty accommodations in games.** Let people customize difficulty: reduce the criteria for completing a level, adjust reaction time, or enable control assistance.
- **Let people control audio and video playback.** Avoid autoplaying audio and video without controls to start and stop it. Make the controls discoverable and easy to act on; consider global settings to opt out of all autoplay.
- **Allow people to opt out of flashing lights in video playback.** A Dim Flashing Lights setting lets the system calculate, mitigate and inform people about flashing lights in media; video playback must respond to it.
- **Be cautious with fast-moving and blinking animations.** In excess they distract, cause dizziness, and can trigger epileptic episodes. When Reduce Motion is on, reduce automatic and repetitive animations, including zooming, scaling and peripheral motion. Other practices for reducing motion:
  - Tighten animation springs to reduce bounce.
  - Track animations directly with people's gestures.
  - Avoid animating depth changes in z-axis layers.
  - Replace transitions in x-, y- and z-axes with fades.
  - Avoid animating into and out of blurs.
- **Optimize your app's UI for Assistive Access.** Assistive Access (iOS and iPadOS) gives people with cognitive disabilities a streamlined version of the app with a default layout and control presentation that reduces cognitive load (figures: the Camera app with three large buttons, Photo, Video, Back; then Take Photo and Back). When it is on:
  - Identify core functionality; consider removing noncritical workflows and UI elements.
  - Break multistep workflows so people focus on a single interaction per screen.
  - Always ask for confirmation twice for actions that are difficult to recover from, such as deleting a file.

## Platform considerations

### macOS

No additional considerations for macOS. (macOS values appear in the main tables: default type 13 pt, minimum 10 pt; default control 28x28 pt, minimum 20x20 pt.)

### Other platforms

- iOS, iPadOS, tvOS, watchOS: no additional considerations; their values are in the tables.

#### visionOS

- Pointer Control (hand and head) and Zoom.
- **Prioritize comfort.** Keep elements in the field of view; prefer horizontal layouts to vertical ones that strain the neck; don't demand attention in different locations in quick succession; reduce the speed and intensity of animated objects, particularly in someone's peripheral vision; be gentle with camera and video motion, and avoid situations where someone may feel like the world around them is moving without their control; avoid anchoring content to the wearer's head, which may make them feel stuck and confined, and also prevent them from using assistive technologies like Pointer Control; minimize the need for large and repetitive gestures. Parts of this (don't demand attention in quick succession at different places, reduce peripheral motion) carry into accessibility-33.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| accessibility-01 | An accessible interface is intuitive, perceivable (no single method carries information) and adaptable (follows system accessibility settings and personal settings). | adopt | Opening principles of the accessibility page. | accessibility |
| accessibility-02 | Audit accessibility throughout design with an inspector tool. | adapt | Browser accessibility tree and an automated checker (axe or similar) in the guide's checks take Accessibility Inspector's place. | accessibility |
| accessibility-03 | Communicate accessibility support with Accessibility Nutrition Labels. | leave | outside the desktop-only scope: App Store service. | - |
| accessibility-04 | Let people enlarge text and icons, text by at least 200 percent. | adapt | All text sizes in rem and icon sizes in `em`, so icons scale with the text beside them; layouts must hold at 200% browser zoom and 200% default text size with no clipping or horizontal scroll at 1440 px. | typography, text-styles, accessibility |
| accessibility-05 | Custom type follows platform default and minimum sizes; on macOS default 13 pt, minimum 10 pt. | adapt | Desktop text styles: body no smaller than 13 px at 1x, nothing below 10 px (stated as rem tokens). Web body at 1440 may sit above 13; the floor is the rule. | typography, text-styles |
| accessibility-06 | With a thin font weight, use larger than the recommended sizes. | adopt | Thin and light Archivo / Big Shoulders weights only at display sizes. | typography |
| accessibility-07 | Meet contrast minimums: 4.5:1 for text up to 17 pt, 3:1 for 18 pt and larger, 3:1 for bold text of any size (WCAG AA). | adapt | 4.5:1 for text below 24 px (below 18.66 px when bold); 3:1 for text at 24 px or more, or 18.66 px bold or more; 3:1 for icons and control boundaries against their background (WCAG 1.4.11). Apple's 17/18 pt and 'All, Bold' rows are not used, because on the web they fall below WCAG AA. Dawid is red-green colour blind, so contrast, not hue, must carry legibility. | colour, accessibility |
| accessibility-08 | If default colours fall short, provide a higher-contrast scheme when Increase Contrast is on. | adapt | `@media (prefers-contrast: more)` raises grey and accent contrast; default already meets AA. | colour, accessibility |
| accessibility-09 | Check contrast in both light and dark appearances. | leave | dark theme only: the system is light theme only; light is checked by accessibility-07. | - |
| accessibility-10 | Prefer system colours that have accessible variants adapting to contrast settings. | adapt | Use the system's colour tokens only, each with a `prefers-contrast: more` variant; no raw hex in components. | colour |
| accessibility-11 | Convey information with more than colour alone; red-green and blue-orange pairings are hard for colour-blind people; add distinct shapes or icons for function and state changes. | adopt | Status always icon plus word plus colour; selected, error and disabled states also change shape, weight or icon, never hue alone. | colour, status-label, interaction, inline-message |
| accessibility-12 | Let people customize colour schemes such as chart colours. | adopt | Chart series distinguishable by marker shape and direct labels, and the palette swappable by tokens. | chart |
| accessibility-13 | Describe the interface and content for VoiceOver. | adapt | Every control and icon-only button has an accessible name and role (ARIA where native HTML lacks it); images have alt text. | accessibility |
| accessibility-14 | Don't communicate dialogue or crucial information through audio alone; offer captions, subtitles, audio descriptions and transcripts, with customizable text presentation. | adopt | Any video or audio in sites carries captions and a transcript. | accessibility, images |
| accessibility-15 | Pair audio cues with haptics. | leave | outside the desktop-only scope: haptics need a phone or watch. | - |
| accessibility-16 | Augment audio cues with visual cues pointing where to act. | adopt | Any sound has a visible equivalent (toast, banner, focus move). | messages |
| accessibility-17 | Meet minimum control sizes; on macOS default 28x28 pt, minimum 20x20 pt. | adapt | Control hit targets: default 28x28 px, never below 20x20 px (WCAG 2.2 target size 24 px with spacing also satisfied by accessibility-18). | button, interaction, accessibility |
| accessibility-18 | Space controls: about 12 pt padding around bezelled elements, about 24 pt around the visible edges of unbezelled ones. | adapt | 12 px and 24 px from the 4 px scale as spacing tokens between bordered and borderless controls. | spacing, button, layout |
| accessibility-19 | Use the simplest gesture for frequent interactions; avoid multifinger and multihand gestures. | adapt | Frequent actions take one click or one key; no path-based drags or multi-finger trackpad gestures (WCAG 2.5.1), and no chorded shortcuts, as the only way to do a common action. | accessibility, interaction |
| accessibility-20 | Core functions reachable by more than one physical interaction; every gesture (drag, swipe) has an onscreen button alternative. | adopt | Drag to reorder or dismiss always has a button or menu item too. | interaction, accessibility |
| accessibility-21 | Label elements so Voice Control can target them by speech. | adapt | Visible label text matches the accessible name (WCAG label in name) so speech control software works. | accessibility, button |
| accessibility-22 | Integrate with Siri and Shortcuts. | leave | outside the desktop-only scope: Apple platform service. | - |
| accessibility-23 | Support assistive technologies (screen readers, switch and pointer control, full keyboard access) and test with them; label elements appropriately. | adapt | Test with a screen reader (Orca, NVDA, VoiceOver for web) and keyboard only. | accessibility |
| accessibility-24 | Everything works with the keyboard alone; don't override system keyboard shortcuts. | adapt | Full keyboard operation with visible focus ring on every interactive element; app shortcuts never take browser or OS shortcuts. | interaction, accessibility, menu |
| accessibility-25 | Support Switch Control. | adapt | Follows from a logical focus order and keyboard operation; no time-dependent or hover-only actions. | accessibility |
| accessibility-26 | Keep actions simple and consistent; prefer familiar behaviours over custom ones. | adopt | Components behave like their native HTML counterparts. | interaction |
| accessibility-27 | Minimize time-boxed elements that auto-dismiss; prefer explicit dismissal. | adopt | Toasts holding actions or errors stay until dismissed; timed toasts only for confirmations, paused on hover and focus. | messages |
| accessibility-28 | Offer difficulty accommodations (the page's example is games): let people adjust how demanding an experience is. | adapt | Where a task has a time limit or demands speed, people can extend or turn off the limit (WCAG 2.2.1). | accessibility |
| accessibility-29 | No autoplaying audio or video without discoverable start and stop controls. | adopt | | images, motion |
| accessibility-30 | Let people opt out of flashing lights in video. | adopt | No flashing content; any video respects a reduced-motion or flashing preference. | motion |
| accessibility-31 | Be cautious with fast and blinking animation; under Reduce Motion cut automatic and repetitive animation, zooming, scaling, peripheral motion; tighten springs, track gestures directly, don't animate z-depth, replace x/y/z transitions with fades, don't animate into or out of blurs. | adapt | `@media (prefers-reduced-motion: reduce)` swaps movement for fades and removes scale, zoom and blur animation; motion tokens collapse. | motion |
| accessibility-32 | Assistive Access: strip to core functions, one interaction per screen, confirm twice for hard-to-undo actions such as deleting a file. | adapt | No Assistive Access on the web; keep the confirm-before-destructive rule: destructive actions need a confirming dialog naming the action. | popover-dialog, form |
| accessibility-33 | visionOS comfort: reduce speed and intensity of motion in the periphery; don't demand attention in different places in quick succession. (also visionOS: Prioritize comfort) | adopt | Holds on desktop: no simultaneous attention-grabbing animation in several places. | motion |
| accessibility-34 | visionOS: Pointer Control, Zoom, keep content in field of view, no head-anchored content. (also visionOS: Prioritize comfort) | leave | outside the desktop-only scope: headset. | - |
