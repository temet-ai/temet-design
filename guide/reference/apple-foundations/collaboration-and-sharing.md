---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Collaboration and sharing
source: https://developer.apple.com/design/human-interface-guidelines/collaboration-and-sharing
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/collaboration-and-sharing.json
section: Patterns
read: in full
applies_to_desktop: partly
guide_pages: [top-bar, popover-dialog, form, messages, tool-page, writing]
---

# Collaboration and sharing

> Great collaboration and sharing experiences are simple and responsive, letting people engage with the content while communicating effectively with others.

## Page structure

An intro on system interfaces, the Messages app, the Collaboration button, universal links and SharePlay, then Best practices and Platform considerations (visionOS, watchOS). The points are bold lead sentences with prose, illustrated by Notes-on-iPhone figures (toolbar with Share and More buttons, two share sheets with different permission summaries, the Collaboration button beside Share, the collaboration popover). No do and don't pairs, no tables.

## Rules and best practices

### Introduction

- System interfaces and the Messages app give consistent, convenient ways to collaborate and share: people can share content or begin a collaboration by dropping a document into a Messages conversation or choosing a destination in the share sheet.
- After a collaboration begins, people use the Collaboration button in your app to communicate with others, perform custom actions and manage details. They can also receive Messages notifications when collaborators mention them, make changes, join or leave.
- You can use Messages integration and the system sharing interfaces whether you implement collaboration through CloudKit, iCloud Drive or a custom solution. With custom collaboration infrastructure, make sure your app also supports universal links.
- With SharePlay, people can take part in your app's activities together in real time from their own devices.

### Best practices

- **Place the Share button in a convenient location, like a toolbar, to make it easy for people to start sharing or collaborating.** In iOS 16 the share sheet includes ways to choose a file-sharing method and set permissions for a new collaboration; iPadOS 16 and macOS 13 have similar appearance and function in the sharing popover. In SwiftUI, present a share link (ShareLink) that opens the system share sheet. Figure: Notes document toolbar with the Share button next to the More button.
- **If necessary, customize the share sheet or sharing popover to offer the types of file sharing your app supports.** With CloudKit, pass both the file and your collaboration object to the share sheet to get "send copy". With iCloud Drive, your collaboration object supports "send copy" by default. For custom collaboration, include a file, or a plain text representation of it, in your collaboration object.
- **Write succinct phrases that summarize the sharing permissions you support.** For example "Only invited people can edit" or "Everyone can make changes." The system uses your permission summary in a button that reveals the sharing options that define the collaboration. Figures: two share sheets, one set to "only invited people can edit", one to "everyone can make changes".
- **Provide a set of simple sharing options that streamline collaboration setup.** Customize the view behind the permission summary button: who can access the content, whether they can edit or only read, whether collaborators can add new participants. Keep custom choices to a minimum and group them so people understand them at a glance.
- **Prominently display the Collaboration button as soon as collaboration starts.** The Collaboration button reminds people the content is shared and who is sharing it. It typically appears after people use the share sheet or sharing popover, so placing it next to the Share button works well.
- **Provide custom actions in the collaboration popover only if needed.** The popover has three sections: the top lists collaborators with buttons that open Messages or FaceTime; the middle holds your custom items; the bottom has a button to manage the shared file. Offer only the most essential items so you don't overwhelm people; Notes summarizes the most recent updates with buttons to get more information or view more activities.
- **If it makes sense in your app, customize the title of the modal view's collaboration-management button.** The button is titled "Manage Shared File" by default and opens the view where people change settings and add or remove collaborators. With CloudKit sharing the system provides the management view; otherwise you create your own.
- **Consider posting collaboration event notifications in Messages.** Choose the type of event (a change in content, a change in membership, a mention of a participant) and include a universal link that opens the relevant view in your app.

## Platform considerations

*No additional considerations for iOS, iPadOS, or macOS. Not available in tvOS.*

### macOS

- No additional considerations for macOS. (The sharing popover with the Share and Collaboration buttons applies, per the Best practices above.)

### Other platforms

- visionOS: by default the system supports screen sharing for an app in the Shared Space by streaming the current window to collaborators; if one person moves the app to a Full Space during sharing, the stream pauses for others until the app returns to the Shared Space. Outside the desktop-only scope.
- watchOS: use ShareLink to present the system share sheet. Outside the desktop-only scope.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| collaboration-and-sharing-01 | Place the Share button in a convenient location such as the toolbar. | adopt | Share button in the top bar beside the overflow (More) button; opens a popover. | top-bar, popover-dialog |
| collaboration-and-sharing-02 | Customize the share sheet or popover to the kinds of sharing the app supports, including "send copy". | adapt | Share popover lists the app's own sharing methods, copy link and send a copy. | popover-dialog |
| collaboration-and-sharing-03 | Summarize the sharing permissions in a succinct phrase ("Only invited people can edit", "Everyone can make changes") on a button that reveals the options. | adopt | Permission summary button in the share popover. | popover-dialog, form |
| collaboration-and-sharing-04 | Provide a few simple sharing options: who can access, edit or read only, whether collaborators can add people; minimal and grouped. | adopt | Short grouped form of radio and switch rows. | form |
| collaboration-and-sharing-05 | Show the Collaboration button prominently as soon as collaboration starts, next to the Share button, identifying who shares. | adapt | Collaborator avatars button next to Share once the item is shared. | top-bar |
| collaboration-and-sharing-06 | The collaboration popover has three sections (collaborators with Messages or FaceTime buttons, custom items, a manage button); add custom actions only if needed, and only the essential ones. | adapt | Collaborator list with contact actions, optional recent-activity rows, then a manage button. | popover-dialog |
| collaboration-and-sharing-07 | Customize the title of the collaboration-management button ("Manage Shared File" by default) when it makes sense. | adapt | Name the button for the object ("Manage shared project"). | popover-dialog, writing |
| collaboration-and-sharing-08 | Consider posting collaboration event notifications (content change, membership change, mention) with a link to the relevant view. | adapt | Notification or inbox entries for mention, change, join and leave, each linking to the view. | messages |
| collaboration-and-sharing-09 | Support universal links so system sharing and Messages integration work with custom collaboration infrastructure. | adapt | Every shared item has a stable, deep-linkable URL. | tool-page |
| collaboration-and-sharing-10 | SharePlay: take part in activities together in real time from separate devices. | leave | outside the desktop-only scope: Apple platform service (SharePlay) | - |
| collaboration-and-sharing-11 | visionOS: window streaming in the Shared Space, paused in a Full Space. | leave | outside the desktop-only scope: headset | - |
| collaboration-and-sharing-12 | watchOS: use ShareLink for the share sheet. | leave | outside the desktop-only scope: watch | - |
