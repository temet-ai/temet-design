---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Privacy
source: https://developer.apple.com/design/human-interface-guidelines/privacy
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/privacy.json
section: Foundations
read: in full
applies_to_desktop: partly
guide_pages: [writing, popover-dialog, form, button, accessibility, app-shell]
---

# Privacy

> Privacy is paramount: it’s critical to be transparent about the privacy-related data and resources you require and essential to protect the data people allow you to access.

## Page structure

An introduction on App Store privacy details (with a product-page screenshot), then Best practices, Requesting permission (with sub-sections Pre-alert screens, windows, or views and Tracking requests), Location button and Protecting data, then Platform considerations (macOS, visionOS), Resources and a change log. Points are made with bold lead rules, a three-row table of example purpose strings (checkmark and X images mark do and don't), tabbed screenshots of three standard permission alerts, and tabbed X-marked don't figures for prohibited tracking screens.

## Rules and best practices

### Introduction

- People use their devices in very personal ways and expect apps to help them preserve their privacy.
- When you submit a new or updated app, you must provide details about your privacy practices and the privacy-relevant data you collect so the App Store can display them on your product page (manageable any time in App Store Connect). People use these details to make an informed decision before they download the app. Figure: an App Privacy screen with a "Data Used to Track You" card and a "Data Linked to You" card.

### Best practices

- **Request access only to data that you actually need.** Asking for more data than a feature needs, or asking before a person shows interest in the feature, can make it hard for people to trust your app. Give people precise control over their data by making permission requests as specific as possible.
- **Be transparent about how your app collects and uses people's data.** People are less likely to be comfortable sharing data if they don't understand exactly how you plan to use it. Always respect people's choices to use system features like Hide My Email and Mail Privacy Protection, and be sure you understand your obligations regarding app tracking.
- **Process data on the device where possible.** In iOS, for example, use the Apple Neural Engine and custom CreateML models to process data on the device, avoiding lengthy and potentially risky round trips to a remote server.
- **Adopt system-defined privacy protections and follow security best practices.** For example, in iOS 15 and later, rely on CloudKit for encryption and key management for additional data types, like strings, numbers and dates.

### Requesting permission

- Examples of things you must request permission to access: personal data (location, health, financial, contact and other personally identifying information); user-generated content (emails, messages, calendar data, contacts, gameplay information, Apple Music activity, HomeKit data, audio, video and photo content); protected resources (Bluetooth peripherals, home automation features, Wi-Fi connections, local networks); device capabilities (camera and microphone); in a visionOS app in a Full Space, ARKit data (hand tracking, plane estimation, image anchoring, world tracking); the device's advertising identifier, which supports app tracking.
- The system provides a standard alert that lets people view each request. You supply copy that describes why your app needs access, and the system displays it in the alert. People can also view the description, and update their choice, in Settings > Privacy.
- **Request permission only when your app clearly needs access to the data or resource.** People are naturally suspicious of a request for personal information or a device capability, especially with no obvious need. Ideally, wait until people actually use an app feature that requires access. For example, use the location button to give people a way to share their location after they indicate interest in a feature that needs it.
- **Avoid requesting permission at launch unless the data or resource is required for your app to function.** People are less likely to be bothered by a launch-time request when it is obvious why you're making it. For example, a navigation app needs location before people can benefit from it; a visionOS game that bounces virtual objects off walls needs permission to access information about the surroundings.
- **Write copy that clearly describes how your app uses the ability, data, or resource you're requesting.** The standard alert displays your copy (a *purpose string* or *usage description string*) after the app name and before the buttons people use to grant or deny. Aim for a brief, complete sentence that's straightforward, specific and easy to understand. Use sentence case, avoid passive voice, and include a period at the end.

| | Example purpose string | Notes |
|---|---|---|
| Do (checkmark) | The app records during the night to detect snoring sounds. | An active sentence that clearly describes how and why the app collects the data. |
| Don't (X) | Microphone access is needed for a better experience. | A passive sentence that provides a vague, undefined justification. |
| Don't (X) | Turn on microphone access. | An imperative sentence that doesn't provide any justification. |

- Three standard alert examples (tabs). Example 1: "Allow Social Media to access your location? Turning on location will allow us to show you nearby post locations", a small map showing "Precise On", and a stack of three buttons: Allow Once, Allow While Using App, Don't Allow. Example 2: "Social Media Would Like to Access Your Photos. Allow access to photos to upload photos from your library", a stack of Select Photos, Allow Access to All Photos, Don't Allow. Example 3: "Social Media Would Like to Access Your Contacts. Find friends using Social Media and add them to your network", two side-by-side buttons: Don't Allow and Allow.

#### Pre-alert screens, windows, or views

- Ideally the current context helps people understand why you're requesting permission. If it is essential to give more detail, you can display a custom screen or window before the system alert. These guidelines apply to custom views before system alerts for protected data and resources, including camera, microphone, location, contact, calendar and tracking.
- **Include only one button and make it clear that it opens the system alert.** People can feel manipulated when a custom screen also has a button that doesn't open the alert, because it diverts them from making their choice. Another manipulation is titling the custom button "Allow": if it seems similar in meaning and visual weight to the alert's allow button, people may choose the alert's allow button without meaning to. Use a term like "Continue" or "Next" for the single button, clarifying that its action is to open the system alert. Figure (do): a pre-alert screen with explanatory text ("Turning on location services allows us to provide features like: alerts when your friends are nearby, news of events happening near you, tagging and sharing your location. You can change this later in the Settings app.") and one Next button.
- **Don't include additional actions in your custom screen or window, unless needed to obtain a legal consent.** For example, don't let people leave without viewing the system alert, like an option to close or cancel. Figure (don't): a Cancel button below Next. Figure (don't): a Close button in the top-left corner.

#### Tracking requests

- App tracking is a sensitive issue. In some cases it might make sense to display a custom screen or window that describes the benefits of tracking. If you want to perform app tracking as soon as people launch your app, you must display the system-provided alert before you collect any tracking data.
- **Never precede the system-provided alert with a custom screen or window that could confuse or mislead people.** People sometimes tap quickly to dismiss alerts without reading them. A custom screen that takes advantage of such behaviours to influence choices will lead to rejection by App Store review.
- Prohibited custom-screen designs that cause rejection include offering incentives, displaying a screen that looks like a request, displaying an image of the alert, and annotating the screen behind the alert. A consent screen shown before or after an App Tracking Transparency alert to comply with local privacy laws is allowed (App Review Guidelines 5.1.1 (iv)).
- Figure (don't), Incentive: "Allow tracking and get a $100 credit toward your next purchase" with a "Get $100 credit" button. Don't offer incentives for granting the request. You can't offer compensation for permission, and you can't withhold functionality or content or make your app unusable until people allow tracking.
- Figure (don't), Imitation request: "Allow tracking for a better experience" with a bar graph and an "Allow Tracking" button. Don't display a custom screen that mirrors the functionality of the system alert; in particular don't create a button title that uses "Allow" or similar terms, because people don't allow anything in a pre-alert screen.
- Figure (don't), Alert image: "Choose Allow when prompted" with an image of the system alert and a circled button. Don't show an image of the standard alert and modify it in any way.
- Figure (don't), Alert annotation: an upward arrow and "Choose Allow" in the lower third of the screen. Don't add a visual cue that draws attention to the system alert's Allow buttons.

### Location button

- In iOS, iPadOS and watchOS, Core Location provides a button so people can grant temporary authorization to access their location at the moment a task needs it. Its appearance can vary to match the app's UI and it always communicates the action of location sharing in an instantly recognizable way. Figure: a blue lozenge-shaped button with a white location arrow and the text "Current Location".
- The first time people open your app and tap a location button, the system displays a standard alert that explains how the button limits the app's access to their location and reminds them of the location indicator that appears when sharing starts. After people confirm, tapping the button gives one-time permission; each one-time authorization expires when people stop using the app, and they don't need to reconfirm their understanding of the button.
- Note: if the app has no authorization status, tapping the button has the same effect as Allow Once. If people previously chose While Using the App, tapping the button doesn't change the status.
- **Consider using the location button to give people a lightweight way to share their location for specific app features.** For example, attach a location to a message or post, find a store, or identify a building, plant or animal. If people often grant Allow Once, consider the button so they benefit without repeatedly interacting with the alert.
- **Consider customizing the location button to harmonize with your UI.** You can choose the system-provided title ("Current Location" or "Share My Current Location"), the filled or outlined location glyph, a background colour and a colour for title and glyph, and the button's corner radius.
- To help people recognize and trust location buttons, you can't customize other visual attributes. The system warns about low-contrast colour combinations or too much translucency. You are responsible for making sure the text fits the button, without truncation at all accessibility text sizes and when translated into other languages.
- Important: if the system identifies consistent problems with a customized location button, it won't give your app access to the device location when people tap it. Such a button can perform other app-specific actions, but people may lose trust if it doesn't work as expected.

### Protecting data

- Protect people's information by using system-provided security technologies when you store information locally, authorize people for specific operations and transport information across a network.
- **Avoid relying solely on passwords for authentication.** Where possible use passkeys to replace passwords. If you continue to use passwords, augment security by requiring two-factor authentication. To further protect access to apps that people keep logged in on their device, use biometric identification like Face ID, Optic ID or Touch ID.
- **Store sensitive information in a keychain.** A keychain provides a secure, predictable user experience when handling someone's private information.
- **Never store passwords or other secure content in plain-text files.** Even if you restrict access using file permissions, sensitive information is much safer in an encrypted keychain.
- **Avoid inventing custom authentication schemes.** If your app requires authentication, prefer system-provided features like passkeys, Sign in with Apple or Password AutoFill (see Managing accounts).

## Platform considerations

### macOS

- **Sign your app with a valid Developer ID.** If you distribute outside the store, signing with Developer ID identifies you as an Apple developer and confirms that your app is safe to use.
- **Protect people's data with app sandboxing.** Sandboxing provides access to system resources and user data while protecting it from malware. All apps submitted to the Mac App Store require sandboxing.
- **Avoid making assumptions about who is signed in.** Because of fast user switching, multiple people may be active on the same system.
- No additional considerations for iOS, iPadOS, tvOS or watchOS.

### Other platforms

- visionOS: by default ARKit algorithms (persistence, world mapping, segmentation, matting, environment lighting) always run in the Shared Space, but ARKit sends no data to apps there; ARKit APIs require a Full Space, and Plane Estimation, Scene Reconstruction, Image Anchoring and Hand Tracking require permission.
- visionOS: user input is private by design; the system shows hover effects when people look at interactive SwiftUI or RealityKit components without exposing where they look before they tap.
- visionOS: the back camera provides blank input (a compatibility convenience); the front camera provides input for spatial Personas only after permission. If an iOS or iPadOS app brought to visionOS needs camera access, remove it or replace it with an option to import content.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| privacy-01 | Provide details about privacy practices and the privacy-relevant data collected so the product page can show them; people use them to decide before they download. | adapt | A privacy notice on the product page or site footer and in the app's settings, listing what is collected, linked to the person and used to track; kept current. | writing |
| privacy-02 | Request access only to data you actually need; requests as specific as possible, giving people precise control; do not ask before a person shows interest in the feature. | adopt | Ask for the narrowest scope (one file or folder, not a whole disk; one contact, not all). | form, popover-dialog |
| privacy-03 | Be transparent about how the app collects and uses data; respect choices such as Hide My Email and Mail Privacy Protection; understand tracking obligations. | adapt | Say in plain words what is collected and why; honour email-relay and tracking-prevention choices and browser privacy signals (Global Privacy Control, Do Not Track); follow local tracking law. | writing |
| privacy-04 | Process data on the device where possible, avoiding round trips to a remote server (iOS example: Neural Engine, CreateML). | adapt | Process in the desktop app or the browser before sending anything to a server. | form |
| privacy-05 | Adopt system-defined privacy protections and follow security best practices (iOS example: CloudKit encryption and key management). | adapt | Use the platform's encryption, key storage and permission APIs rather than hand-built ones. | form |
| privacy-06 | Access that needs permission: personal data (location, health, financial, contact, other personally identifying information); user-generated content (emails, messages, calendar, contacts, gameplay, music activity, home data, audio, video, photos); protected resources (Bluetooth peripherals, home automation, Wi-Fi, local networks); camera and microphone; ARKit data in a visionOS Full Space; the advertising identifier. | adapt | Treat the equivalent desktop and browser capabilities (location, camera, microphone, contacts, files, Bluetooth, local network, clipboard, notifications) as permission-gated; ARKit and the advertising identifier items are outside the desktop scope. | popover-dialog |
| privacy-07 | The system shows a standard alert per request; you supply the copy; people can view the description and change their choice in Settings > Privacy. | adapt | The browser or OS shows its own prompt, never a custom imitation; the app has a settings page where people see what they granted and change it. | popover-dialog, form |
| privacy-08 | Request permission only when the app clearly needs access; ideally wait until people use a feature that requires it (for example a location button after they show interest). | adopt | Trigger the prompt from the click on the feature that needs it. | popover-dialog, form |
| privacy-09 | Avoid requesting permission at launch unless the data or resource is required for the app to function (a navigation app needs location). | adopt | No permission prompts on first load unless the product cannot work without it. | popover-dialog |
| privacy-10 | Write purpose copy that says how the app uses the ability, data or resource: a brief, complete sentence, straightforward, specific, easy to understand, sentence case, no passive voice, ending with a period; do: "The app records during the night to detect snoring sounds."; don't: "Microphone access is needed for a better experience." (passive, vague) and "Turn on microphone access." (imperative, no reason). | adopt | Applies to the reason line in every permission dialog and pre-prompt. | writing |
| privacy-11 | Standard alert examples: scoped choices (Allow Once, Allow While Using App, Don't Allow; Select Photos, Allow Access to All Photos, Don't Allow; Don't Allow and Allow side by side), with the app name and the reason before the buttons and a map showing "Precise On" for location. | adapt | Permission dialog: app name, reason sentence, then buttons in order of narrowest grant to refusal; offer a limited choice where the capability allows one. | popover-dialog |
| privacy-12 | Pre-alert screens: the current context should explain the request; use a custom screen or window before the system alert only if more detail is essential; applies to camera, microphone, location, contacts, calendar and tracking. | adopt | Prefer explaining in context; a pre-prompt dialog only when needed. | popover-dialog |
| privacy-13 | Include only one button on a pre-alert screen and make it clear that it opens the system alert; use "Continue" or "Next", never "Allow", because similar meaning and visual weight makes people hit the alert's allow button by mistake. | adapt | One primary button titled "Continue" or "Next" that triggers the browser or OS prompt; no secondary button. | popover-dialog, button |
| privacy-14 | Do not include additional actions (cancel, close) on a pre-alert screen unless needed to obtain legal consent. | adopt | Pre-prompt dialog has no Cancel or Close control except where legal consent requires it. | popover-dialog |
| privacy-15 | Tracking: if tracking starts at launch, show the system alert before collecting any tracking data; a custom screen describing the benefits is allowed. | adapt | No tracking data before the consent choice (cookie and analytics consent on sites). | popover-dialog |
| privacy-16 | Never precede the system alert with a custom screen that could confuse or mislead; people tap quickly to dismiss alerts. | adopt | No manipulative pre-prompts. | popover-dialog |
| privacy-17 | Do not offer incentives for granting the request, and do not withhold functionality or content or make the app unusable until people allow tracking. | adopt | No rewards for consent; the product works when tracking is refused. | popover-dialog, writing |
| privacy-18 | Do not display a custom screen that mirrors the system alert; no button title with "Allow" or similar, because people do not allow anything in a pre-alert screen. | adopt | Pre-prompt buttons say "Continue" or "Next", not "Allow". | popover-dialog, writing |
| privacy-19 | Do not show an image of the standard alert, modified in any way (for example with a circled button). | adopt | No screenshots or drawings of the system or browser prompt. | popover-dialog |
| privacy-20 | Do not add a visual cue (arrow, "Choose Allow") that draws attention to the alert's Allow buttons. | adopt | No arrows or highlights pointing at the prompt's buttons. | popover-dialog |
| privacy-21 | A consent screen shown before or after the tracking alert to comply with local privacy laws is allowed. | adapt | Legal consent dialogs (cookie and data consent) are allowed to carry the extra actions the law needs. | popover-dialog |
| privacy-22 | The location button gives temporary authorization for the moment a task needs it, with an instantly recognizable appearance and a one-time permission that expires when people stop using the app. | adapt | A "Use my location" button on the feature that triggers the browser's location prompt on click; the grant is not stored beyond the session unless people choose that. | button, form |
| privacy-23 | Consider using the location button as a lightweight way to share location for specific features (attach to a message or post, find a store, identify something); useful when people often choose Allow Once. | adapt | Offer location on demand at the feature instead of a blanket location permission. | form |
| privacy-24 | Consider customizing the location button: system title ("Current Location" or "Share My Current Location"), filled or outlined glyph, background colour, title and glyph colour, corner radius; no other visual change, so people recognize and trust it. | leave | outside the desktop-only scope: Core Location control with system-enforced styling | - |
| privacy-25 | Make sure button text fits without truncation at all accessibility text sizes and when translated; low contrast or too much translucency is flagged by the system. | adopt | Button labels wrap or the button grows at 200% text size and in longer translations; contrast stays at the button page's ratios. | button, accessibility |
| privacy-26 | If the system finds consistent problems with a customized location button, it will not give location on tap. | leave | outside the desktop-only scope: Core Location enforcement | - |
| privacy-27 | Avoid relying solely on passwords: use passkeys where possible, require two-factor authentication if passwords stay, and use biometric identification (Face ID, Optic ID, Touch ID) to protect kept-logged-in apps. | adapt | Offer passkeys (WebAuthn), two-factor authentication, and platform biometric unlock for kept-signed-in sessions. | form |
| privacy-28 | Store sensitive information in a keychain, for a secure and predictable experience. | adapt | Use the OS credential store (Keychain, Credential Manager, Secret Service) for desktop apps; the browser password manager for sites. | form |
| privacy-29 | Never store passwords or other secure content in plain-text files, even with restricted file permissions. | adopt | No plain-text secrets on disk. | form |
| privacy-30 | Avoid inventing custom authentication schemes; prefer passkeys, Sign in with Apple or Password AutoFill. | adapt | Use passkeys, standard single sign-on and password-manager autofill (correct `autocomplete` attributes on sign-in fields). | form |
| privacy-31 | macOS: sign your app with a valid Developer ID when distributing outside the store. | adapt | Code-sign and notarize desktop builds with the platform's signing identity. | - |
| privacy-32 | macOS: protect people's data with app sandboxing (required for the Mac App Store). | adapt | Run desktop apps with the narrowest file and system access the OS sandbox allows. | - |
| privacy-33 | macOS: avoid making assumptions about who is signed in; fast user switching means several people can be active on one system. | adopt | Do not cache the identity or data of one user for another; read the current user from the session. | app-shell |
| privacy-34 | visionOS: ARKit data (plane estimation, scene reconstruction, image anchoring, hand tracking) needs a Full Space and permission; ARKit runs by default in the Shared Space but sends no data. | leave | outside the desktop-only scope: visionOS ARKit | - |
| privacy-35 | visionOS: user input is private by design; hover effects appear when people look at components without exposing gaze before a tap. | leave | outside the desktop-only scope: visionOS gaze input | - |
| privacy-36 | visionOS: the back camera gives blank input, the front camera feeds spatial Personas after permission; replace camera features in ported apps with an import option. | leave | outside the desktop-only scope: visionOS camera access | - |
