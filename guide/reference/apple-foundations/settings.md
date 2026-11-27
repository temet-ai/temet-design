---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Settings
source: https://developer.apple.com/design/human-interface-guidelines/settings
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/settings.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [form, nav-item, tabs, menu, app-shell, accessibility, panel, data-table, top-bar, page-header]
---

# Settings

> People expect apps and games to just work, but they also appreciate having ways to customize the experience to fit their needs.

## Page structure

An introduction of two paragraphs, then "Best practices" (five bold rules), "General settings", "Task-specific options" (with a game note) and "System settings", one bold rule each. Platform considerations has macOS (a lead paragraph and five bold rules) and watchOS. All prose; no figures beyond the header sketch, no tables.

## Rules and best practices

### Introduction

- On all Apple platforms the system Settings app adjusts overall appearance, network connections, account details, accessibility requirements, and language and region. On some platforms it also holds per-app settings: access to location, microphone or camera, and integration with notifications, Siri or Search.
- When necessary, provide a custom settings area for general settings that affect the whole experience, such as interface style or game-saving behavior.
- Settings that affect only a specific task go inside the task itself, so people don't have to leave the experience to customize it.

### Best practices

- **Aim to provide default settings that give the best experience to the largest number of people.** Example: maximize performance for the device automatically instead of asking players after launch. With appropriate defaults, people may not have to adjust anything before they can start enjoying the app or game.
- **Minimize the number of settings you offer.** People appreciate control, but too many settings make the experience less approachable and a particular setting hard to find.
- **Make settings available in ways people expect.** With a physical keyboard connected, people often use Command-Comma (,) to open an app's settings; in a game, players often use the Esc key.
- **Avoid using settings to ask for setup information you can get in other ways.** A game can detect a connected controller or accessory; an app can detect whether people are using Dark Mode.
- **Respect people's systemwide settings and avoid including redundant versions of them in your custom settings area.** People expect to manage global options such as accessibility accommodations, scrolling behavior and authentication methods in the system Settings app and expect all apps to adhere. Custom versions confuse people: they imply systemwide settings may not apply to your app and that changing your version may affect other apps.

### General settings

- **Put general, infrequently changed settings in your custom settings area.** People must suspend what they're doing to open settings, so include options they don't change all the time. Examples: window configuration options in an app; game-saving behavior and keyboard mappings in a game; account-related options in either.

### Task-specific options

- **When possible, prefer letting people modify task-specific options without going to your settings area.** Examples: showing or hiding parts of the current view, reordering a collection, filtering a list: put these in the screens they affect, where they are discoverable and convenient. A separate settings area disconnects them from context, makes people suspend the task, and often hides the results until the task resumes.
- Note: in games, players tend to adjust their approach to a task as part of gameplay, not as a settings option.

### System settings

- **Add only the most rarely changed options to the system-provided Settings app.** If it makes sense to add your settings there, consider a button that opens it directly from your interface.

## Platform considerations

### macOS

- When people choose the Settings item in the App menu, the custom settings window opens. Typically it contains a toolbar with buttons for switching between views, called panes, that each hold a group of related settings.
- **Include a settings item in the App menu.** Avoid adding settings buttons to a window's toolbar, because it decreases the space for essential, frequently used commands. If you provide document-level options, add this item to the File menu.
- **Dim a settings window's minimize and maximize buttons.** The standard Command-Comma (,) opens a settings window quickly, so there is no need to keep it in the Dock, and the window fits the current pane so people don't need to expand it.
- **In your settings window, use a noncustomizable toolbar that remains visible and always indicates the active toolbar button.** The toolbar identifies the areas people can customize and helps them navigate among them; people rely on a stable settings interface.
- **Update the window's title to reflect the currently visible pane.** If the window has no multiple panes, use the title *App Name* Settings.
- **Restore the most recently viewed pane.** People often adjust related settings more than once, so opening on the last-used pane is convenient.

### Other platforms

- iOS, iPadOS, tvOS, visionOS: no additional considerations.
- watchOS: apps and games don't add custom settings to the system Settings app; consider a small number of essential options at the bottom of the main view, or a More menu to reconfigure objects. (Outside desktop scope.)

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| settings-01 | Provide a custom settings area for general settings that affect the whole experience (interface style, saving behavior). | adopt | | app-shell, form |
| settings-02 | Settings affecting only a specific task live in the task itself. | adopt | | form, panel |
| settings-03 | Default settings give the best experience to the largest number of people; people should not need to adjust before starting. | adopt | | form |
| settings-04 | Minimize the number of settings. | adopt | | form |
| settings-05 | Make settings available in expected ways: Command-Comma (Ctrl-Comma off Apple platforms) opens settings; in a game, Esc. | adapt | Cmd or Ctrl plus Comma opens settings; Esc closes the window. Game Esc part not needed. | app-shell, menu |
| settings-06 | Don't ask in settings for setup information you can get another way (detect a controller, detect Dark Mode). | adapt | Detect colour scheme, language, region, reduced motion from the browser or OS instead of asking. | form, accessibility |
| settings-07 | Respect systemwide settings; no redundant custom versions of global options (accessibility, scrolling, authentication). | adapt | Honour `prefers-reduced-motion`, `prefers-contrast`, text size and zoom; add no app-level copies. | accessibility |
| settings-08 | Put general, infrequently changed settings in the custom settings area (window configuration, account options). | adopt | | app-shell, form |
| settings-09 | Prefer task-specific options in the screens they affect (show or hide parts of the view, reorder, filter) over a settings area. | adopt | | panel, data-table |
| settings-10 | Add only the most rarely changed options to the system Settings app, with a button that opens it. | leave | outside the desktop-only scope: Apple platform service (system Settings app) | - |
| settings-11 | macOS: the Settings item in the App menu opens a settings window; a toolbar switches between panes of related settings. | adapt | Settings window or page with a pane switcher (tabs or nav items); entry in the app menu. | app-shell, tabs, nav-item |
| settings-12 | macOS: include a settings item in the App menu, not a toolbar button; put document-level options in the File menu. | adapt | Settings entry in the app's account or app menu, not a top bar button; document options under the file menu. | menu, top-bar |
| settings-13 | macOS: dim a settings window's minimize and maximize buttons. | adapt | The settings window has no minimize or maximize; it sizes to the pane. | app-shell |
| settings-14 | macOS: use a noncustomizable toolbar that stays visible and always marks the active button. | adopt | Pane switcher stays fixed with a selected state on the active pane. | tabs, nav-item |
| settings-15 | macOS: update the window title to the visible pane; with one pane, use "App Name Settings". | adopt | | page-header, app-shell |
| settings-16 | macOS: restore the most recently viewed pane. | adopt | | app-shell |
| settings-17 | watchOS: no custom settings in the system app; a few essential options at the bottom of the main view or a More menu. | leave | outside the desktop-only scope: watch | - |
