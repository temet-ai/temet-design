---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Modality
source: https://developer.apple.com/design/human-interface-guidelines/modality
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/modality.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [popover-dialog, messages, app-shell, button, interaction, accessibility]
---

# Modality

> Modality is a design technique that presents content in a separate, dedicated mode that prevents interaction with the parent view and requires an explicit action to dismiss.

## Page structure

An introduction listing four reasons for modality and the components platforms use, then "Best practices" with eight bold rules in prose. No figures beyond the header sketch, no tables. Platform considerations says nothing extra for any platform.

## Rules and best practices

### Introduction

- Presenting content modally can: ensure people receive critical information and, if necessary, act on it; provide options to confirm or modify their most recent action; help people perform a distinct, narrowly scoped task without losing track of their previous context; give an immersive experience or help people concentrate on a complex task.
- Components differ by platform. All platforms can present an alert, a modal view that delivers important information related to the app. Each platform may also define modal views for context-specific options, such as activity views, sheets, and confirmation dialogs or action sheets.
- For a distinct task, iOS, iPadOS and macOS apps tend to use sheets or popovers; iPadOS, macOS and visionOS apps might also use a separate window.
- For a temporary experience like viewing media, or a distinct multistep task like editing content, apps can offer a full-screen modal experience. Apps may also offer nonmodal full-screen experiences (see Going full screen). visionOS apps can offer immersive experiences.

### Best practices

- **Present content modally only when there's a clear benefit.** A modal experience takes people out of their context and requires an action to dismiss, so use it only when it helps people focus or make choices that affect their content or device.
- **Aim to keep modal tasks simple, short, and streamlined.** If a modal task is too complicated, people can lose track of the task they suspended, especially if the modal view obscures their previous context.
- **Take care to avoid creating a modal experience that feels like an app within your app.** A hierarchy of views within a modal task can make people forget how to retrace their steps. If a modal task must contain subviews, provide a single path through the hierarchy and avoid buttons that people might mistake for the button that dismisses the modal view.
- **Consider using a full-screen modal style for in-depth content or a complex task.** Filling a window or the display minimizes distractions, so it suits videos, photos or camera views, or multistep tasks like marking up a document or editing a photo. (visionOS: in the Shared Space a full-screen modal fills a window; in a Full Space it can become more immersive.)
- **Always give people an obvious way to dismiss a modal view.** Follow platform conventions: in iOS, iPadOS and watchOS people expect a button in the top toolbar or a swipe down; in macOS and tvOS people expect a button in the main content view.
- **When necessary, help people avoid data loss by getting confirmation before closing a modal view.** Whether people use a dismiss gesture or a button, if closing could lose user-generated content, explain the situation and give ways to resolve it. Example: in iOS, an action sheet that includes a save option.
- **Make it easy to identify a modal view's task.** People switch away from their previous context and may not return right away. A title that names the task, or additional text that describes it or gives guidance, helps them keep their place.
- **Let people dismiss a modal view before presenting another one.** Several modal views visible at once cause clutter, make the app seem scattered, and add to cognitive load, especially when one hides another. An alert can appear on top of all other content, including other modal views, but never display more than one alert at the same time.

## Platform considerations

### macOS

- No additional considerations for macOS. (In the body: macOS apps tend to use sheets or popovers for a distinct task, may use a separate window, and people expect the dismiss button in the main content view.)

### Other platforms

- iOS, iPadOS, tvOS, visionOS, watchOS: no additional considerations. Dismissal conventions differ (top toolbar button or swipe down on iOS, iPadOS, watchOS; main content view button on tvOS); visionOS has Shared Space and Full Space behavior.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| modality-01 | Modal content prevents interaction with the parent view and requires an explicit action to dismiss; use it to deliver critical information, confirm or modify the last action, perform a distinct narrow task, or concentrate on a complex task. | adopt | Dialog dims and blocks the page behind it; focus moves into the dialog, stays inside it until it closes, and returns to the control that opened it; `role=dialog` (`alertdialog` for an alert) with the title as its name. | popover-dialog, interaction, accessibility |
| modality-02 | Components by type: alert for important information; sheets or popovers for distinct tasks; a separate window as an option; full-screen modal for temporary or multistep tasks. | adapt | Alert = dialog, sheet = dialog attached to the window, popover = popover; full-screen modal as a large dialog or page. | popover-dialog |
| modality-03 | Present content modally only when there is a clear benefit. | adopt | | popover-dialog |
| modality-04 | Keep modal tasks simple, short and streamlined. | adopt | | popover-dialog |
| modality-05 | Avoid a modal that feels like an app within the app; if subviews are needed, give a single path and no buttons that look like the dismiss button. | adopt | | popover-dialog |
| modality-06 | Consider a full-screen modal style for in-depth content or a complex task (media, markup, editing). | adapt | A dialog that fills the app window (the viewport) for media viewing or multistep editing, with its title and a visible Close; a dedicated page when the task needs its own address. | popover-dialog, app-shell |
| modality-07 | Always give an obvious way to dismiss; on macOS, a button in the main content view. | adopt | Close or Cancel button in the dialog, plus Esc. | popover-dialog, button |
| modality-08 | Confirm before closing a modal when it could lose user-generated content: explain and offer ways to resolve (such as save). | adopt | | popover-dialog, messages |
| modality-09 | Identify the modal's task with a title, or text that describes it or gives guidance. | adopt | | popover-dialog |
| modality-10 | Let people dismiss a modal before presenting another; never show more than one alert at once, though an alert may appear above other modals. | adopt | | popover-dialog |
| modality-11 | iOS, iPadOS, watchOS: dismiss through a top toolbar button or swipe down; tvOS and macOS: button in the main content view. | adapt | Desktop uses the button convention of modality-07 (this row restates it for the other platforms); swipe down does not apply. | popover-dialog |
| modality-12 | visionOS immersive experiences, Shared Space and Full Space presentations. | leave | outside the desktop-only scope: headset | - |
