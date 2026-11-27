---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Going full screen
source: https://developer.apple.com/design/human-interface-guidelines/going-full-screen
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/going-full-screen.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [app-shell, tool-page, reading-page, top-bar, nav-bar, layout, menu]
---

# Going full screen

> iPhone, iPad, and Mac offer full-screen modes that let people expand a window to fill the screen, hiding system controls and providing a distraction-free environment.

## Page structure

An intro (which platforms have full-screen modes and why the others don't), Best practices (eight rules) and Platform considerations (iOS and iPadOS, macOS). Bold lead sentences with prose; no figures beyond the page artwork, no tables or do and don't pairs.

## Rules and best practices

### Introduction

- Apple TV and Apple Watch have no full-screen modes because apps and games already fill the screen. Apple Vision Pro has none because people can expand a window to fill more of their view or use the Digital Crown to hide passthrough and move to a more immersive experience (see Immersive experiences).

### Best practices

- **Support full-screen mode when it makes sense for your experience.** People want it to concentrate on a task or be immersed in content. Consider it if people play a game, view media such as videos or photo slideshows, or perform an in-depth task that benefits from a distraction-free environment.
- **If necessary, adjust your layout in full-screen mode, but don't programmatically resize your window.** When the window is larger in full screen, keep essential content prominent while using the extra space well: adjust the proportions of the interface without changing which items appear. Keep adjustments subtle enough to stay consistent and avoid visually jarring transitions between modes.
- **Continue to provide access to essential features and controls so people can complete their task without exiting full-screen mode.** A full-screen media experience makes playback controls persistently available or easy to reveal.
- **Except in games, let people reveal the Dock while your iPadOS or macOS app is in full-screen mode.** Preserve access to the Dock so people can quickly open other apps and Dock items. To stop people revealing the Dock by accident in a full-screen game, you can ask iPadOS to ignore an initial swipe up from the bottom edge or hide the Dock entirely in macOS (preferredScreenEdgesDeferringSystemGestures, hideDock).
- **After people switch away from your full-screen experience, help them resume where they left off when they return.** A game or slideshow pauses automatically when people leave so they don't miss anything.
- **Let people choose when to exit full-screen mode.** People don't expect full screen to end automatically when they switch to a different experience or finish an absorbing activity such as a game or a movie.
- **Prioritize content by temporarily hiding toolbars and navigation controls.** Hide elements when content is the primary focus, such as full-screen photos or reading a document. If you do, let people restore the hidden elements with a familiar gesture or action: tapping, swiping down or moving the cursor to the top of the screen. Keep controls visible when they're essential for navigation or tasks. A visionOS window can hide its toolbars or navigation controls, but people expect different types of immersive experiences on Apple Vision Pro (see Immersive experiences).

## Platform considerations

*Not supported in tvOS, visionOS, or watchOS.*

### macOS

- **Use the system-provided full-screen experience.** It makes sure your full-screen window works in all contexts; for example some Mac models have a camera housing at the top centre of the screen, which system full-screen support accommodates automatically (toggleFullScreen).
- **In a game, don't change the display mode when players go full screen.** People expect to control their display mode, and changing it automatically doesn't improve performance. (Managing your game window for Metal in macOS has more developer guidance.)
- **Always let people choose when to enter full-screen mode.** Prefer the window's Enter Full Screen button, a View menu item, or the Control-Command-F keyboard shortcut. Avoid a custom menu of window modes. In a game you might also provide a custom toggle that turns full screen on and off.

### Other platforms

- iOS and iPadOS: consider deferring system gestures to prevent accidental exits in a full-screen app or game. By default the Home Screen indicator hides shortly after switching to your app and reappears when people interact with the bottom of the screen, so one swipe exits; retain this familiar behavior where possible. If it causes unexpected exits, enable two swipes instead of one. Outside the desktop-only scope.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| going-full-screen-01 | Support full screen when it fits the experience (games, media, in-depth tasks that benefit from no distraction). | adopt | Full-screen via the Fullscreen API for media viewers and focused tool pages. | tool-page, reading-page |
| going-full-screen-02 | In full screen adjust the layout subtly (proportions, not which items appear); never resize the window by code; no jarring transitions. | adopt | Layout tokens change proportions only; the window is never resized by script. | layout, app-shell |
| going-full-screen-03 | Keep essential features and controls available without leaving full screen (media: persistent or easy-to-reveal playback controls). | adopt | | tool-page, top-bar |
| going-full-screen-04 | Except in games, let people reveal the Dock in full screen on iPadOS and macOS. | adapt | Don't suppress the OS taskbar or dock reveal; no custom lock of the screen edges outside games. | app-shell |
| going-full-screen-05 | After switching away from a full-screen experience, resume where people left off; games and slideshows pause automatically. | adopt | | tool-page |
| going-full-screen-06 | Let people choose when to exit full screen; don't end it automatically on switching experience or finishing an activity. | adopt | | tool-page |
| going-full-screen-07 | Temporarily hide toolbars and navigation controls to prioritize content (photos, reading) and restore them with a familiar action: tap, swipe down, or move the cursor to the top of the screen; keep controls that are essential. | adapt | Auto-hiding top bar and nav bar in reading and viewer modes, restored on moving the pointer to the top edge or on keypress; focus also restores them. | top-bar, nav-bar, reading-page |
| going-full-screen-08 | macOS: use the system-provided full-screen experience so it works in every context (such as the camera housing area). | adapt | Use the Fullscreen API, not a hand-built maximized window. | app-shell |
| going-full-screen-09 | macOS games: don't change the display mode when going full screen. | adopt | Never change display or zoom settings on entering full screen. | tool-page |
| going-full-screen-10 | macOS: always let people choose when to enter full screen, with the window button, a View menu item or Control-Command-F; no custom menu of window modes; a game may add a toggle. | adapt | Enter Full Screen as a View menu item and button; F11 or the OS shortcut works unmodified. | top-bar, menu |
| going-full-screen-11 | iOS and iPadOS: defer system gestures to prevent accidental exits (one swipe by default, two if needed). | leave | outside the desktop-only scope: touch Home indicator gesture | - |
