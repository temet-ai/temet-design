---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Live-viewing apps
source: https://developer.apple.com/design/human-interface-guidelines/live-viewing-apps
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/live-viewing-apps.json
section: Patterns
read: in full
applies_to_desktop: partly
guide_pages: [status-label, tabs, progress, data-table, interaction, button, nav-item, panel, surface, app-shell, checkbox-radio, form]
---

# Live-viewing apps

> As you design a live-viewing app, prioritize the content and create fun, fluid interactions that encourage immersion in the live-viewing experience.

## Page structure

An introduction, then Best practices, EPG experience and Cloud DVR sections, each a list of bold-lead rules. There are no figures beyond the decorative sketch, no tables, and no do and don't pairs. Platform considerations says there are none.

## Rules and best practices

### Introduction

- Live-viewing apps need to elevate and prioritize live content. In every screen, draw attention to live content and make sure people can distinguish it from video-on-demand (VOD) content at a glance.

### Best practices

- **Feature live content prominently and make it easy to access.** People come to watch, so minimize the interval between starting the app and playing content. When live content is in the first tab, people don't have to tap more than once to start viewing it.
- **Let people tap once — or not at all — to start playback.** For example, a Watch Now button on top of featured or recently viewed live content. When tapped it immediately disappears and playback begins, replacing the app's UI with a full-screen, immersive viewing experience.
- **Make sure live content looks live.** People need to distinguish live from VOD. Simply playing live content is the best way to make it feel live; you can also mark it, for example other channels in a collection row titled "Live" with a visual indicator such as a badge, symbol or sash on each item.
- **Consider indicating the progress of currently playing live content.** People appreciate knowing where they'll land when jumping into in-progress live content. Use a progress bar or other indicator to show how much content remains.
- **Give people additional actions and viewing alternatives.** Playback always stays the primary action; make it easy to record, restart, download and do other supported actions. Display these actions in the same order throughout the app, for example Watch, Start Over, Record, Favorite. If the content plays again at other times, show this so people can schedule their viewing.
- **Consider using a content footer for browsing channels during playback.** A content footer lets people browse without leaving live playback. If you use one:
  - Give it a subtle treatment, such as a darkening, to keep text legible and keep all items distinct from the content behind it.
  - Make the thumbnail for the currently playing content easy to identify, for example by badging the thumbnail or tinting its progress bar.
  - Match the categories in the footer to those in your electronic program guide.
  - Design a simple, predictable way to invoke and dismiss it; for example if swiping up invokes it, swiping down dismisses it.
- **Provide instant visual feedback when people change channels.** Essential for two reasons: people need confirmation they've arrived at the channel they want, and feedback gives the streaming content time to load.
- **Match audio to the current context.** When people start live content they expect audio to match even if they switch to browsing while it plays in the background. When they navigate away from the live tab they leave the live-viewing context, so audio needs to stop.

### EPG experience

- Live-viewing apps typically provide an electronic program guide (EPG) of scheduled programming. Follow these guidelines for a streamlined EPG that feels designed for your app.
- **Prominently display current information and make it easy to return to playback.** When people first open the EPG, the current program, channel and time must be easy to spot so they can instantly return to the current channel.
- **Make browsing the EPG effortless.** An EPG holds a lot of information, so help people page, scroll or jump through it easily. Consider a My Channels or Favorites group for quick access to the content they view most.
- **Group content into familiar categories to help people find it more easily.** For example Movies, TV Shows, Kids, Sports, Popular. If the app has a content footer, organize its thumbnails in the same categories as the EPG.
- **Let people browse the EPG without leaving their current content.** For example, keep playing in picture-in-picture (PiP) mode or in the background while they browse.

### Cloud DVR

- If you support cloud digital video recording (DVR), follow these guidelines.
- **Let people start and stop recording from the info panel.** While live-streaming, people want to reveal the info panel and start recording immediately.
- **Let people record a future program in a view that provides details about the content.** Also let them record only that program or all future episodes.
- **Help people adapt the recording experience to their needs.** Let them specify precisely what to record, such as only the current episode, only new episodes, or only games that involve specific teams.
- **Allow playback and other content-specific actions within your cloud DVR area.** When people open a content-details view in the DVR section, let them play or delete content and, if applicable, adjust recording settings.
- **Consider offering a control that lets people manage cloud DVR settings.** For example, delete recordings already watched or content older than a certain number of days. Ideally help people avoid running out of space with automatic storage management that overwrites the oldest or already viewed content.

## Platform considerations

### macOS

- No additional considerations for iOS, iPadOS, macOS, tvOS, visionOS, or watchOS.

### Other platforms

- None; the page states no additional considerations for any platform.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| live-viewing-apps-01 | Elevate and prioritize live content; on every screen make live distinguishable from video-on-demand at a glance. | adopt | Live items carry a status label (icon, the word Live, colour), never colour alone. | status-label |
| live-viewing-apps-02 | Feature live content prominently in the first tab, one click or tap to start viewing. | adopt | Live content sits first in the nav; one click starts it. | nav-item |
| live-viewing-apps-03 | One tap, or none, to start playback; a Watch Now button on featured or recent live content disappears on press and playback replaces the UI full screen. | adapt | A Watch now button on the featured item starts playback in place, with an option to go full screen; no extra confirm step. | button |
| live-viewing-apps-04 | Make live content look live: mark it with a badge, symbol or sash and group it in a "Live" row. | adapt | A live status label (angular dot icon, the word Live, accent or danger colour) and a "Live" row heading; no sash. | status-label |
| live-viewing-apps-05 | Consider indicating the progress of in-progress live content with a progress bar or other indicator of how much remains. | adopt | A progress bar on each live item shows elapsed against scheduled length. | progress |
| live-viewing-apps-06 | Keep playback the primary action; offer record, restart, download and others in the same order everywhere (Watch, Start Over, Record, Favorite); show other airtimes so people can schedule. | adopt | Primary button for Watch; secondary buttons in a fixed order across pages; a list of other airtimes on the detail view. | button |
| live-viewing-apps-07 | Consider a content footer for browsing channels during playback. | adapt | A strip of channel thumbnails below or over the player that doesn't stop playback. | panel |
| live-viewing-apps-08 | Content footer: subtle treatment such as a darkening so text stays legible and items stay distinct from the content behind. | adapt | Translucent blurred surface (`backdrop-filter`) with a scrim that keeps the 4.5:1 text contrast; a solid fallback under `prefers-reduced-transparency`. | surface |
| live-viewing-apps-09 | Content footer: make the thumbnail of the playing content easy to identify, by badge or tinted progress bar. | adapt | Playing item gets the selected state and a Now playing status label, not a coloured left border. | interaction |
| live-viewing-apps-10 | Content footer categories match the EPG categories. | adopt | One category list shared by footer and guide. | data-table |
| live-viewing-apps-11 | Give the content footer a simple, predictable invoke and dismiss (swipe up opens, swipe down closes). | adapt | A button and a keyboard shortcut open and close it, and Escape dismisses; the same control does both. | interaction |
| live-viewing-apps-12 | Provide instant visual feedback on a channel change: confirms arrival and buys loading time. | adopt | Show the new channel's name and a loading state in the first frame, before video arrives. | progress |
| live-viewing-apps-13 | Match audio to context: live audio continues while browsing, and stops when people leave the live tab. | adopt | Audio belongs to the live view; leaving it stops audio (or hands over to PiP). | interaction |
| live-viewing-apps-14 | EPG: show the current program, channel and time prominently, and make it easy to return to playback on the current channel. | adopt | A highlighted now row and a Back to live button. | data-table |
| live-viewing-apps-15 | Make browsing the EPG effortless: page, scroll or jump; offer My Channels or Favorites. | adopt | Time-jump control, sticky channel column and header, a Favorites filter. | data-table |
| live-viewing-apps-16 | Group content into familiar categories (Movies, TV Shows, Kids, Sports, Popular). | adopt | Category tabs or filters above the guide. | tabs |
| live-viewing-apps-17 | Let people browse the EPG without leaving current content; keep playing in PiP or the background. | adopt | Browsing opens beside or over the player; playback continues in a small player. | app-shell |
| live-viewing-apps-18 | Cloud DVR: start and stop recording from the info panel while live-streaming. | adopt | A Record toggle in the info panel. | button |
| live-viewing-apps-19 | Cloud DVR: record a future program from a content-details view, with a choice of that program only or all future episodes. | adopt | A radio group on the detail view: this program or all future episodes. | checkbox-radio |
| live-viewing-apps-20 | Cloud DVR: let people specify precisely what to record (current episode only, only new episodes, games with specific teams). | adopt | A recording rule form with those options. | form |
| live-viewing-apps-21 | Cloud DVR: allow playback, delete and recording-settings changes from the content-details view. | adopt | Play, Delete and Settings on the same detail view. | button |
| live-viewing-apps-22 | Cloud DVR: consider a settings control to delete watched or older-than-N-days recordings, with automatic storage management that overwrites oldest or watched content. | adopt | A settings panel with a days field and an automatic-clean-up switch, plus a storage-used progress bar. | panel |
| live-viewing-apps-23 | Platform considerations: none for any platform. | leave | outside the desktop-only scope: the page states nothing platform specific (the live-viewing rules above are carried as written). | - |
