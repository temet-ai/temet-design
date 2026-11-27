---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Drag and drop
source: https://developer.apple.com/design/human-interface-guidelines/drag-and-drop
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/drag-and-drop.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [interaction, data-table, menu, progress, accessibility, motion, messages, tabs, nav-item, form, text-styles]
---

# Drag and drop

> Using drag and drop, people can move or duplicate selected photos, text, and other content by dragging the selection from one location to another.

## Page structure

An intro (source and destination, move versus copy, how each platform performs it), then Best practices, Providing feedback, Accepting drops and Platform considerations (iOS and iPadOS, macOS, visionOS). Every point is a bold lead sentence with prose; there are no do and don't pairs, tables or figures apart from one visionOS video.

## Rules and best practices

### Introduction

- People select content in one location, the *source*, and drop it in another, the *destination*. These can be in the same container (a text view), in different containers (text views on opposite sides of a split view) or in different apps.
- Depending on various factors, the action might *move* the content or *copy* it. After a successful drop, moved content exists only in the destination; copied content exists in both.
- As a general rule, dropping selected content within the same container moves it; dropping into a different container copies it. Dragging and dropping between apps always results in a copy.
- People perform it differently by platform: visionOS pinch and hold in any direction including the z-axis; iOS and iPadOS by touch gestures, pointing device and Full Keyboard Access; Universal Control drags content between a Mac and an iPad; on a Mac, by pointing device, Full Keyboard Access, VoiceOver or directly on a touch display.

### Best practices

- **As much as possible, support drag and drop throughout your app.** Most people are familiar with it and often try it everywhere. System-provided components such as text fields and text views have built-in support.
- **Offer alternative ways to accomplish drag-and-drop actions.** Drag and drop is sometimes inconvenient or impossible, so provide other ways to do the same things, for example menu commands to copy an item and move it elsewhere. In iOS and iPadOS, use accessibility APIs (accessibilityDragSourceDescriptors, accessibilityDropPointDescriptors) to identify sources and destinations so assistive technologies can drag and drop.
- **Determine when dragging and dropping content within your app results in a move or a copy.** A move makes sense when source and destination containers are the same (text within a document); a copy makes sense when they differ (an image from one document to another). Before changing these defaults, consider the behavior most people expect and prefer the one least likely to cause frustration or data loss.
- **Support multi-item drag and drop when it makes sense.** People appreciate dragging a group of items instead of each separately. In iOS, iPadOS, macOS and visionOS people can select multiple items and drag them as a group; macOS also lets people select items from several apps and drag them as a group. In iPadOS people can start dragging an item and add others without stopping the drag.
- **Prefer letting people undo a drag-and-drop operation.** People drop content in the wrong place by accident. You might also ask for confirmation before completing an operation that can't be undone: the Finder asks for confirmation when a file is dragged into a write-only folder, because people won't be able to open the folder and remove the item. Where undo isn't possible, consider a way to reverse the result: Photos lets people cancel photo sharing after dropping a photo into a shared photo stream.
- **Consider offering multiple versions of dragged content, ordered from highest to lowest fidelity.** The destination picks the highest quality it can accept. A line drawing: a PDF vector representation, then a lossless PNG with transparency, then a lossy JPEG without transparency. A rich object like a chart: the native chart object, then an image of the chart for destinations that don't support chart objects.
- **Consider supporting spring loading.** Dragging selected content over a control such as a button or segmented control activates it. Calendar lets people drag an event over the day, week, month or year segments in the toolbar to move it to a different date. On a Mac with a Magic Trackpad a button or segmented control can activate when people force-click it while holding the content; on iPad it can activate on hover while holding the content.

### Providing feedback

- Drag and drop is dynamic and can have several outcomes; to keep people in control, provide clear and continuous feedback throughout.
- **Display a drag image as soon as people drag a selection about three points.** A translucent representation of the dragged content works well: translucency distinguishes it from the original and lets people see destinations as they pass over them. Display it until people drop the content.
- **If it adds clarity, modify the drag image to help people predict the result of a drag-and-drop operation.** For a photo dragged into a document, the drag image could expand to the photo's default size in the document. Use drag *flocking* to visually group multiple drag items, so people confirm they haven't missed one, and ungroup them on drop. Avoid a distracting experience in which the drag image constantly and radically changes.
- **Show people whether a destination can accept dragged content.** Display an insertion point or highlight a containing view only when the destination can accept the item; show no feedback, or an explicit "not allowed" image like `circle.slash` from SF Symbols, when it can't. Display highlighting only while the content is above the destination and remove it when people drag away. With multiple possible destinations, provide cues that identify one at a time.
- **When people drop an item on an invalid destination, or when dropping fails, provide visual feedback.** The item can move back to its source (if still visible), or scale up and fade out so it seems to evaporate instead of landing.

### Accepting drops

- **Scroll the contents of a destination when necessary.** In a scrolling container with a lot of content, the content can scroll automatically as people move the item over it, making the right drop place easy to find. If the drag continues outside the container, automatic scrolling is no longer necessary. System text views and text fields do this by default.
- **When there's a choice, pick the richest version of dropped content your app can accept.** If a chart is dragged in with both a native chart object and an image, extract the native chart if your app supports charts; otherwise use the image.
- **Extract only the relevant portion of dropped content if necessary.** Dragging a contact to an email recipient field shows only the name and email address in Mail, not the address information.
- **When a physical keyboard is attached, check for the Option key at drop time.** Holding Option while dragging forces a drag within the same container to behave like a copy. If people stop holding Option before dropping in the same container, the result is a move.
- **Provide feedback when dropped content needs time to transfer.** Display a progress indicator to help people estimate the time. In collections, lists and tables, also display a placeholder at the drop location so people know where the content will be when the transfer finishes. The system can display an alert when a time-consuming transfer occurs between apps.
- **Provide feedback when dropped content initiates a task or action.** If content dropped on a control starts a task such as printing, show that the task has begun and keep people informed of its progress.
- **Apply appropriate styling to dropped text.** If source and destination support the same text styles, keep the dropped text's original font, typeface, size and other attributes. Otherwise apply the destination's style.
- **After a drop, maintain the content's selection state in the destination, updating it in the source as needed.** People expect dropped content to stay selected so they can act on it. In the same container, a move makes the content disappear from its original location. A copy within the same container removes the selection state from the content that remains in the original location. Dragging selected content to a different container deselects it in the source.

## Platform considerations

*Not supported in tvOS or watchOS.*

### macOS

- **Consider letting people drag content from your app into the Finder.** Present the content in a format your app can open later. Calendar lets people drag an event to the Finder as a `.ics` file that can be shared or dragged back to Calendar. When necessary, output dragged content as a *clipping*, a temporary container for dragged content; most system apps let people drag text to the Finder, where it appears as a clipping that can later be dragged into a text field or other location accepting text. A drag-and-drop clipping isn't related to the Clipboard.
- **Let people drag selected content from an inactive window without first making the window active.** Selected content in an inactive window is a *background selection* and looks different from selected content in the active window. People expect to drag a background selection to the active window without bringing the inactive window forward.
- **When possible, let people drag individual items from an inactive window without affecting an existing background selection.** People can drag an unselected file from an inactive Finder window without deselecting the window's selected files.
- **Consider displaying a badge during multi-item drag operations.** A badge is a small filled oval containing a number, indicating how many items are being dragged. If the destination can accept only a subset, update the badge to the new number.
- **Consider changing the pointer appearance to indicate what will happen when people drop content.** Besides the *copy* pointer, use the *drag link*, *disappearing item* and *operation not allowed* pointers as the situation needs (see Pointers in the Pointing devices page).
- **As much as possible, let people select and drag content with a single motion.** Unless people are selecting multiple items, they shouldn't have to pause between selecting and starting the drag.

### Other platforms

#### iOS and iPadOS

- **Let people perform multiple simultaneous drag activities.** In iPadOS, people can sequentially add items to an in-progress drag session, gathering as many items as their fingers can handle. For example, people can select an app icon on the Home Screen, start dragging it, and select additional app icons before dropping all of them in a different Home Screen or in a folder. To support this interaction, you need to let people add items during a drag — providing visual feedback through flocking — and accept multiple, simultaneous drops.

#### visionOS

- **When possible, launch your app to handle content that people drop into empty space.** When you associate a user activity with draggable app content, your app can open a window or scene that handles the content when people drop it. For example, when people drop a URL into empty space, it launches Safari; when people drop Quick Look–supported content, Quick Look launches to display it. For developer guidance, see NSUserActivity.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| drag-and-drop-01 | Support drag and drop throughout the app; system text components already do. | adopt | Native HTML text inputs keep their built-in drop; draggable rows, cards and files use the HTML drag events with a stated drag source and drop target. | interaction |
| drag-and-drop-02 | Offer alternative ways to do every drag-and-drop action (menu commands to copy and move). | adopt | Every drag has a menu command or button route, plus keyboard operation; assistive names and roles on sources and drop points via ARIA. | interaction, accessibility, menu |
| drag-and-drop-03 | Within one container a drop moves; into a different container it copies; between apps always copies. Change the default only toward the least data loss. | adopt | State the move-or-copy default in the dragged-state description. | interaction |
| drag-and-drop-04 | Support multi-item drag when it makes sense. | adopt | Selected rows of a data table drag as one group. | data-table, interaction |
| drag-and-drop-05 | Let people undo a drop; confirm before an irreversible one; offer a reversal where undo is impossible. | adopt | Undo toast after a drop; confirmation dialog for irreversible drops. | interaction, messages |
| drag-and-drop-06 | Offer several versions of dragged content from highest to lowest fidelity; the destination takes the richest it supports. | adapt | Set several MIME types on the drag payload, richest first (native object, then image, then text). | interaction |
| drag-and-drop-07 | Consider spring loading: dragging over a button or segmented control activates it. | adapt | Hover over a tab, nav item or segment while dragging for a short delay activates it; the force-click variant has no desktop-web equivalent. | interaction, tabs, nav-item |
| drag-and-drop-08 | Provide clear and continuous feedback during the whole drag. | adopt | Dragged, over-target and dropped states all drawn. | interaction |
| drag-and-drop-09 | Display a drag image once the selection has moved about 3 points (3 px here); make it a translucent representation; keep it until the drop. | adopt | Dragged state uses a translucent copy of the item; threshold token of 3 px. | interaction |
| drag-and-drop-10 | Modify the drag image only if it clarifies the result (expand to the dropped size, flock multiple items); never constantly and radically. | adopt | Flocked group stacks with a count. | interaction |
| drag-and-drop-11 | Show whether a destination accepts the content: insertion point or highlight only when it can, nothing or a "not allowed" image when it can't; highlight only while above it; one destination at a time. | adopt | Drop-target state uses the accent insertion line or tint; "not allowed" uses the system icon plus the not-allowed cursor. | interaction |
| drag-and-drop-12 | On an invalid or failed drop, give visual feedback: return to the source, or scale up and fade out. | adopt | Return animation or scale-and-fade, collapsing to nothing under reduced motion. | interaction, motion |
| drag-and-drop-13 | Scroll a destination automatically while dragging over a long scrolling container; stop once the drag leaves it. | adopt | Edge auto-scroll in scroll containers and tables. | interaction, data-table |
| drag-and-drop-14 | Pick the richest version of dropped content your app accepts. | adapt | Read the richest MIME type the destination supports. | interaction |
| drag-and-drop-15 | Extract only the relevant portion of dropped content (a contact becomes name and email). | adopt | | form |
| drag-and-drop-16 | With a physical keyboard, check Option at drop time: Option forces a copy within one container; releasing it before the drop gives a move. | adapt | Option on macOS keyboards, Alt in the browser: read the modifier from the drop event. | interaction |
| drag-and-drop-17 | Show a progress indicator while dropped content transfers, and a placeholder at the drop location in collections, lists and tables. | adopt | Placeholder row plus progress bar. | progress, data-table |
| drag-and-drop-18 | Show that a task started when a drop initiates one (such as printing) and keep people informed of progress. | adopt | | progress, messages |
| drag-and-drop-19 | Keep a dropped text's font, typeface, size and attributes when both sides share the styles; otherwise apply the destination's style. | adopt | | text-styles |
| drag-and-drop-20 | After a drop keep the content selected in the destination; remove it from the source on a move, deselect the remaining original on a copy in the same container, deselect the source when dragging to a different container. | adopt | Selected state carries over to the dropped items. | interaction |
| drag-and-drop-21 | macOS: consider letting people drag content out to the Finder in a format the app can reopen (a `.ics` file, a clipping for text). | adapt | Drag-out produces a downloadable file of an openable format (DownloadURL or file drop). | interaction |
| drag-and-drop-22 | macOS: let people drag selected content from an inactive window without activating it; a background selection looks different from an active selection. | adopt | Selected state has an inactive-window variant; dragging doesn't raise the window. | interaction |
| drag-and-drop-23 | macOS: let people drag individual items from an inactive window without disturbing its background selection. | adopt | | interaction |
| drag-and-drop-24 | macOS: consider a badge (small filled oval with a number) during multi-item drags; update it if only a subset can be accepted. | adapt | Count badge on the drag image; cut-cornered, not an oval (Dawid's rule: cut corners). | interaction |
| drag-and-drop-25 | macOS: consider changing the pointer to show the drop result (copy, drag link, disappearing item, operation not allowed). | adapt | CSS cursors `copy`, `alias`, `no-drop`. | interaction |
| drag-and-drop-26 | macOS: let people select and drag with a single motion unless they are selecting several items. | adopt | No pause or second click between pressing and dragging. | interaction |
| drag-and-drop-27 | iOS and iPadOS: add items to an in-progress drag, with flocking and several simultaneous drops. (also iOS and iPadOS: Let people perform multiple simultaneous drag activities) | leave | outside the desktop-only scope: touch multi-finger drag sessions | - |
| drag-and-drop-28 | visionOS: launch the app for content dropped into empty space via a user activity. (also visionOS: When possible, launch your app to handle content that people drop into empty space) | leave | outside the desktop-only scope: headset empty space | - |
