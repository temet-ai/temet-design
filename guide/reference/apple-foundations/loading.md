---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Loading
source: https://developer.apple.com/design/human-interface-guidelines/loading
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/loading.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [progress, messages, app-shell]
---

# Loading

> The best content-loading experience finishes before people become aware of it.

## Page structure

An introduction, "Best practices" (four bold rules) and "Showing progress" (two bold rules), all prose with no figures beyond the header sketch and no tables. Platform considerations has one watchOS rule.

## Rules and best practices

### Introduction

- If your app or game loads assets, levels or other content, design the behavior so it doesn't disrupt or negatively impact the user experience.

### Best practices

- **Show something as soon as possible.** If people must wait for loading to finish before anything is displayed, they may read the lack of content as a problem. Show placeholder text, graphics or animations while content loads, replacing them as content becomes available.
- **Let people do other things in your app or game while they wait for content to load.** Load in the background so other actions stay available. Example: a game loads content in the background while players learn about the next level or view an in-game menu.
- **If loading takes an unavoidably long time, give people something interesting to view while they wait.** For example gameplay hints, display tips or an introduction to new features. Gauge the remaining loading time as accurately as possible to avoid too little time to enjoy the placeholder content, or so much time that you need to repeat it.
- **Improve installation and launch time by downloading large assets in the background.** Use the Background Assets framework to schedule downloads (level packs, 3D character models, textures) immediately after installation, during updates, or at other nondisruptive times.

### Showing progress

- **Clearly communicate that content is loading and how long it might take to complete.** Ideally content displays instantly; where loading takes more than a moment or two, use progress indicators. Use a determinate progress indicator when you know how long loading will take, and an indeterminate one when you don't (see Progress indicators).
- **For games, consider creating a custom loading view.** Standard progress indicators suit most apps but can feel out of place in a game; design a more engaging experience with custom animations and elements that match the game's style.

## Platform considerations

### macOS

- No additional considerations for macOS.

### Other platforms

- iOS, iPadOS, tvOS, visionOS: no additional considerations.

#### watchOS

- **As much as possible, avoid showing a loading indicator in your watchOS experience.** People expect quick interactions with their Apple Watch, so aim to display content immediately. In situations where content needs a second or two to load, it's better to display a loading indicator than a blank screen.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| loading-01 | Show something as soon as possible; use placeholder text, graphics or animations while content loads and replace them as content arrives. | adopt | Skeleton or placeholder blocks that keep the final layout. | progress, app-shell |
| loading-02 | Let people do other things while content loads; load in the background. | adopt | | progress, app-shell |
| loading-03 | For unavoidably long loads, give people something worth viewing (hints, tips, new features) and gauge the remaining time so it is neither too short nor repeated. | adopt |  | progress, messages |
| loading-04 | Download large assets in the background (after installation, during updates, or at other nondisruptive times) to improve install and launch time. | adapt | Background Assets becomes preloading, prefetching and service-worker caching of large assets after first paint. | app-shell |
| loading-05 | Communicate that content is loading and how long it may take; determinate indicator when duration is known, indeterminate when not; content ideally shows instantly, indicators for more than a moment or two. | adopt | Content ideally shows at once; an indicator appears only for waits of more than a moment or two (the page gives no number: the delay before an indicator shows is the progress component's to set, see the HIG's Progress indicators page, recorded by the component reading task in reference/components/progress.md). | progress |
| loading-06 | Standard progress indicators work well in most apps; a custom loading view with its own animations suits a product whose style they would break (the page's example is a game). | adapt | The guide's progress component is the default for every app and site; a custom loading view only for a product with its own visual style, still with a determinate or indeterminate reading. | progress |
| loading-07 | watchOS: avoid loading indicators where possible; if content needs a second or two, an indicator beats a blank screen. | adapt | The "indicator beats a blank screen" half holds on desktop and restates loading-01: never leave a blank area while loading. | progress |
