---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Playing video
source: https://developer.apple.com/design/human-interface-guidelines/playing-video
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/playing-video.json
section: Patterns
read: in full
applies_to_desktop: partly
guide_pages: [images, interaction, progress, motion, tabs, app-shell, popover-dialog, messages]
---

# Playing video

> People expect to enjoy rich video experiences on their devices, regardless of the app or game they're using.

## Page structure

An introduction on the system video players and their two aspect-ratio playback modes, then Best practices (with a tabbed do and don't figure pair on embedded padding, a checkmark for correct and an X for incorrect), Integrating with the TV app (with Loading content and Exiting playback), Platform considerations (tvOS, visionOS, watchOS) and a watchOS encoding table.

## Rules and best practices

### Introduction

- The system provides video players to embed playback in iOS, iPadOS, macOS, tvOS and visionOS apps and games. Content can also be offered through the TV app.
- The system players support different aspect-ratio playback modes and, on most platforms, Picture in Picture (PiP). People can switch modes, but by default the system picks one by the video's aspect ratio:
  - Full-screen, or aspect-fill: the video scales to fill the display and some edge cropping may occur. Default for wide video (2:1 through 2.40:1) (resizeAspectFill).
  - Fit-to-screen, or aspect: the entire video is visible, with letterboxing or pillarboxing as needed. Default for standard video (4:3, 16:9, and anything up to 2:1) and ultrawide video (anything above 2.40:1) (resizeAspect).
- In visionOS and tvOS the built-in player also has transport controls (turn on subtitles, change audio language, add a show to a library, favorite a clip) and, below them, content tabs such as Info, Episodes or Chapters. In visionOS the transport controls appear as an ornament.

### Best practices

- **Use the system video player to give people a familiar and convenient experience.** The built-in player gives consistent interactions and behaviors. If your app truly requires a custom player, reference the behavior and interface of the system player so people understand it instantly. A custom experience that diverges slightly causes frustration because people don't know which habitual interactions still work.
- **Always display video content at its original aspect ratio.** Embedded letterbox or pillarbox padding can stop the system scaling the video correctly for the current mode; padding inside the frame makes videos appear smaller in both full-screen and fit-to-screen modes and stops them displaying correctly in edge-to-edge, non-full-screen contexts like Picture in Picture on iPad.
- Figure (do): a 4:3 video with no embedded padding fills past the AVKit safe area in full-screen mode; a 21:9 video with no padding reaches the top and bottom device edges in fit-to-screen mode. Figure (don't): the same 4:3 video with embedded pillarboxes and the 21:9 video with embedded letterboxes, which shrink the visible picture. Legend: blue is the AVKit safe area, purple the video area, pink the embedded padding.
- **Provide additional information when it adds value.** In iOS, iPadOS, tvOS and visionOS you can supply an image, title, description and other information (externalMetadata). Restrict this content so it doesn't obscure playback.
- **Support the interactions people expect, regardless of the input device they're using to control playback.** For example, people expect to press Space on a connected keyboard to play or pause on Apple Vision Pro, Mac, iPhone, iPad and Apple TV; on Apple TV they expect familiar Siri Remote gestures (see Keyboards and Remotes).
- **If people need to access playback options or content-specific information in your tvOS app, consider adding a transport control or a custom content tab.** People open these while watching, so provide only the most useful actions and information. Keep actions to a step or two and content succinct. Use a transport control for a playback-related action like favoriting; use custom content tabs for supplementary information or recommendations.
- **Avoid allowing audio from different sources to mix as viewers switch between modes.** Mixed audio is unpleasant and frustrating. It mixes when at least one source fails to handle secondary audio correctly. Scenario: a viewer moves a full-screen video to the PiP window, where the system mutes it; in the full-screen window they start a game with background music, then unmute the PiP video; if the game doesn't handle secondary audio appropriately, the two mix (silenceSecondaryAudioHintNotification).

### Integrating with the TV app

- The TV app gives global access to favorite, recently played and recommended video from across the system. When people start playback in your app, the TV app opens your app and transitions to it. Follow these guidelines so the TV app experience feels integrated.
- **Ensure a smooth transition to your app.** The TV app fades to black when transitioning and doesn't show your launch screen. Keep visual continuity by presenting your own black screen immediately, before starting or resuming content.
- **Show the expected content immediately.** Content should begin as soon as the transition completes, especially when resuming. Go from your black screen straight to content; avoid splash screens, detail screens, intro animations or other barriers. If you must show an interstitial, people can choose Select to step through it, or Play to skip it and start playback.
- **Avoid asking people if they want to resume playback.** If playback can be resumed, do so automatically without confirmation.
- **Play or pause playback when people press Space on a connected Bluetooth keyboard.** People expect this regardless of the keyboard they use.
- **Make sure content plays for the correct viewer.** If the app supports multiple profiles, the TV app can specify one in the playback request; automatically switch to it before playback. If a request doesn't specify a profile, ask the viewer to choose one before playback so it's available in future.
- **Use the previous end time when resuming playback of a long video clip.** Resuming at the previous stopping point lets people continue where they left off.

#### Loading content

- **Avoid displaying loading screens when possible.** Unnecessary if content loads quickly; if loading takes more than two seconds, consider a black loading screen with a centered activity spinner and no surrounding content.
- **Start playback immediately.** If you must show a loading screen, show it only until enough content loads for playback to begin; continue loading the rest in the background.
- **Minimize loading screen content.** If you include branding or images, keep them minimal and keep the black background for a seamless transition to playback.

#### Exiting playback

- After exiting playback people remain in your app rather than returning to the TV app, so help them avoid becoming disoriented.
- **Show a contextually relevant screen.** Display a detail view for the content just watched with an option to resume. If none is available, show a menu that lists this content or the app's main menu.
- **Be prepared for an immediate exit.** Prepare an exit view as soon as possible after receiving a playback notification, in case people exit immediately after playback begins.

## Platform considerations

### macOS

- No additional considerations for iOS, iPadOS, or macOS.

### Other platforms

- tvOS: **Defer to content when displaying logos or noninteractive overlays above video.** A small, unobtrusive logo or countdown timer may be fine; avoid large, distracting overlays that don't enhance viewing. Some devices are prone to image retention, so keep overlays short and prefer translucent Standard Dynamic Range (SDR) graphics to bright, opaque content. **Show interactive overlays gracefully.** For quizzes, surveys and progress check-ins, implement a minimum delay of 0.5 seconds to pause media and display the overlay, and give people a clear way to dismiss it and resume playback.


The audio values apply to both movies and audio-only assets.

#### visionOS

- **Help people stay comfortable when playing video in your app.** Often, an app doesn't control the content in the videos it plays, but you can help people stay comfortable by: letting them choose when to start playing a video; using a small window for playback, letting people resize it if they want; making sure people can see their surroundings during playback.
- **In a fully immersive experience, avoid letting virtual content obscure playback or transport controls.** In a fully immersive context, the system automatically places the video player at a predictable location that provides an optimal viewing experience. Use this location to help make sure that no virtual content occludes the default playback or transport controls in the ornament near the bottom of the player.
- **Avoid automatically starting a fully immersive video playback experience.** People need control over their experience and they're unlikely to appreciate being launched into a fully immersive video without warning.
- **Create a thumbnail track if you want to support scrubbing.** The system displays thumbnails as people scrub to different times in the video, helping them choose the section they want. To improve performance, supply a set of thumbnails that each measure 160 px in width. For developer guidance, see HTTP Live Streaming (HLS) Authoring Specification for Apple Devices > Trick Play.
- **Avoid expanding an inline video player to fill a window.** When you display the system-provided player view in a window, playback controls appear in the same plane as the player view and not in an ornament that floats above the window. Inline video needs to be 2D and you want to make sure that window content remains visible around the player so people don't expect a more immersive playback experience. For developer guidance, see AVPlayerViewController.
- **Use a RealityKit video player if you need to play video in a view like a splash screen or a transitional view.** In situations like these, people generally expect the video to lead into the next experience, so they don't need playback controls or system-provided integration, like dimming and view anchoring. The RealityKit video player automatically uses the correct aspect ratio for both 2D and 3D video and supports closed captions. RealityKit can also help you play video as a special effect on the surface of a custom view or object. For developer guidance, see RealityKit.

#### watchOS

- In watchOS, the system manages video playback. Apps can play short video clips while the app is active and running in the foreground. You can use a movie element to embed clips in your interface and play video inline, or you can play a clip in a separate interface. For developer guidance, see VideoPlayer.
- **Keep video clips short.** Prefer shorter clips of no longer than 30 seconds. Long clips consume more disk space and require people to keep their wrists raised for longer periods of time, which can cause fatigue.
- **Use the recommended sizes and encoding values for media assets.** In particular, avoid scaling video clips, which affects performance and results in a suboptimal appearance. The following table lists the recommended encoding and resolution values for video assets. The audio encoding values apply to both movies and audio-only assets.

  | Attribute | Value |
  |---|---|
  | Video codec | H.264 High Profile |
  | Video bit rate | 160 kbps at up to 30 fps |
  | Resolution (full screen) | 208x260 px (portrait orientation) |
  | Resolution (16:9) | 320x180 px (landscape orientation) |
  | Audio | 64 kbps HE-AAC |

- **Avoid creating a poster image that looks like a system control.** You want people to understand that they can tap a movie element for playback; you don't want to confuse people by making movie elements look like something else.
- **Consider creating a poster image that represents a video clip's contents.** When people tap a poster image, the system replaces the image with the video and begins inline playback. A relevant poster image can help people make an informed decision about whether to view the video. In general, avoid creating a poster image that has nothing to do with the content or that people might mistake for a control.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| playing-video-01 | System players offer aspect-ratio playback modes and Picture in Picture; people can switch modes during playback. | adapt | The native video element's fullscreen and Picture in Picture stay available; a custom player keeps both. | images |
| playing-video-02 | Full-screen (aspect-fill) mode scales to fill the display with some edge cropping; default for wide video 2:1 through 2.40:1. | adapt | Use `object-fit: cover` only when cropping is acceptable and the person chose a fill mode; never the default for informational video. | images |
| playing-video-03 | Fit-to-screen (aspect) mode shows the whole video with letterboxing or pillarboxing; default for 4:3, 16:9, up to 2:1, and for ultrawide above 2.40:1. | adapt | Default to `object-fit: contain` inside a container with the video's own `aspect-ratio`; letterbox bars are drawn by the container, not the file. | images |
| playing-video-04 | tvOS and visionOS players have transport controls (subtitles, audio language, library, favorite) and content tabs (Info, Episodes, Chapters). | adapt | A desktop player has a control bar with captions and audio-track menus; supporting content sits in tabs below the player. | tabs |
| playing-video-05 | Use the system video player for a familiar experience; if custom, mirror the system player's behaviour and interface so habitual interactions still work. | adapt | Prefer the native `<video controls>`; a custom player copies its controls, shortcuts and order. | images |
| playing-video-06 | Always display video at its original aspect ratio; no letterbox or pillarbox padding embedded in the frame, which shrinks the picture and breaks edge-to-edge and PiP display. | adopt | The page reserves the video's native ratio with CSS `aspect-ratio` and never bakes bars into the file. | images |
| playing-video-07 | Do/don't figure: 4:3 video and 21:9 video without embedded padding (do) versus with embedded pillarboxes or letterboxes (don't). | adopt | Draw as a do and don't pair in the images page: a video box at native ratio versus one with baked-in bars. | images |
| playing-video-08 | Provide additional information (image, title, description) when it adds value, restricted so it doesn't obscure playback. | adapt | Poster image, title and description sit beside or below the player, not over the picture while it plays. | images |
| playing-video-09 | Support the interactions people expect on any input device: Space plays or pauses on Mac and with any keyboard. | adopt | Space toggles play and pause on a focused player, plus arrow keys to seek and a visible focus ring. | interaction |
| playing-video-10 | tvOS: add a transport control or custom content tab for playback options or content info; only the most useful actions, within a step or two, succinct content; actions for playback (favoriting), tabs for supplementary information. | adapt | A player's control bar holds only the most used playback actions, each done in one or two clicks, and supplementary information or recommendations go in short tabs below the player. | images, tabs |
| playing-video-11 | Avoid mixing audio from different sources when viewers switch modes (PiP muted video plus a game's music, unmuted). | adapt | Only one media element plays audio at a time on a page; starting one pauses or mutes the other, including a PiP window. | interaction |
| playing-video-12 | TV app: show a black screen at once, then content immediately; no splash, detail screen or intro animation; interstitials skippable with Play. | adapt | Pressing Play or opening a video link starts the video straight away, with no splash, intro animation or detail page in between; any pre-roll has a labelled Skip. | images, progress |
| playing-video-13 | Avoid asking people whether to resume playback; resume automatically. | adapt | Resume from the saved position without a confirm dialog; offer Start over as a secondary action. | progress |
| playing-video-14 | Play or pause when people press Space on a connected Bluetooth keyboard. | adopt | Same as playing-video-09: Space on any keyboard. | interaction |
| playing-video-15 | Make sure content plays for the correct viewer: switch to the requested profile before playback; if none is given, ask the viewer to choose one. | leave | outside the desktop-only scope: TV app profile handoff. | - |
| playing-video-16 | Use the previous end time when resuming a long clip. | adopt | Store the last position per person and video; resume there. | progress |
| playing-video-17 | Avoid loading screens when possible; if loading exceeds 2 seconds, show a black loading screen with a centered activity spinner and no surrounding content. | adapt | Show the video container at its final size with a spinner and word after 2 seconds; no layout shift. | progress |
| playing-video-18 | Start playback as soon as enough content has loaded; continue loading the rest in the background. | adopt | Buffer ahead; start when ready. | progress |
| playing-video-19 | Minimize loading screen content; keep any branding minimal on a black background. | adapt | A loading state inside the player shows the poster or a flat dark box, spinner and word only. | progress |
| playing-video-20 | On exit, show a contextually relevant screen: the detail view for the content just watched with a resume option, else a list of this content or the main menu. | adapt | Leaving a player returns to the content's detail page with Resume. | app-shell |
| playing-video-21 | Prepare an exit view as soon as playback starts in case people exit immediately. | leave | outside the desktop-only scope: TV app hand-off timing. | - |
| playing-video-22 | tvOS: defer to content for logos and noninteractive overlays; small, unobtrusive logo or countdown only; avoid image retention by keeping overlays short and preferring translucent SDR graphics over bright opaque ones. | adapt | Keep watermarks and overlays on a video small, translucent and brief; nothing large over the picture. | images |
| playing-video-23 | tvOS: show interactive overlays (quizzes, surveys, check-ins) after a minimum 0.5 s delay that pauses playback, with a clear way to dismiss and resume. | adapt | An overlay that interrupts a video pauses it after at least 0.5 s and offers a labelled dismiss that resumes. | popover-dialog |
| playing-video-24 | visionOS: help people stay comfortable: they choose when playback starts, a small window they can resize, they can see surroundings. (also visionOS: Help people stay comfortable when playing video in your app) | adapt | Video never autoplays with sound; the player is resizable; the person chooses to start. | motion |
| playing-video-25 | visionOS: in a fully immersive experience keep virtual content from covering playback or transport controls. (also visionOS: In a fully immersive experience, avoid letting virtual content obscure playback or transport controls) | adapt | Toasts, popovers and overlays never cover a player's control bar; they sit outside the player box or above the bar. | images, messages |
| playing-video-26 | visionOS: avoid automatically starting a fully immersive video experience; people need control. | adapt | The desktop equivalent is never autoplaying video, especially with sound or full screen. | motion |
| playing-video-27 | visionOS: create a thumbnail track to support scrubbing; thumbnails 160 px wide each. (also visionOS: Create a thumbnail track if you want to support scrubbing) | adapt | A scrub bar on a long video shows a preview thumbnail 160 px wide at the pointer position. | progress |
| playing-video-28 | visionOS: avoid expanding an inline player to fill a window; keep window content visible around it; controls sit in the player's plane. (also visionOS: Avoid expanding an inline video player to fill a window) | adapt | An inline video keeps its size in the page flow with the surrounding content visible, and fills the window only through the player's own fullscreen control. | images |
| playing-video-29 | visionOS: use a RealityKit player for splash or transitional video that needs no controls, with correct aspect ratio for 2D and 3D and closed captions. (also visionOS: Use a RealityKit video player if you need to play video in a view like a splash screen or a transitional view) | adapt | A splash or transition clip that needs no player controls is a muted `<video>` under 5 seconds (anything longer needs the start and stop controls of accessibility-29), kept at its own ratio with CSS `aspect-ratio`, with a captions `<track>` if it has speech. | images |
| playing-video-30 | watchOS: keep video clips to 30 seconds or less. (also watchOS: Keep video clips short) | leave | outside the desktop-only scope: watch wrist fatigue and disk budget. | - |
| playing-video-31 | watchOS: recommended encoding: H.264 High Profile, 160 kbps at up to 30 fps; 208x260 px portrait, 320x180 px 16:9 landscape; audio 64 kbps HE-AAC; don't scale clips. (also watchOS: Use the recommended sizes and encoding values for media assets) | leave | outside the desktop-only scope: watchOS asset budget. | - |
| playing-video-32 | watchOS: don't make a poster image look like a system control; make it represent the clip's contents so people can decide to view. (also watchOS: Avoid creating a poster image that looks like a system control; Consider creating a poster image that represents a video clip's contents) | adapt | A video poster shows a frame of the content and does not imitate a button; the play affordance is the standard one. | images |
| playing-video-33 | macOS: no additional considerations. | adopt | No separate macOS rules; the aspect-ratio, Space-key and audio rules above apply. | images |
