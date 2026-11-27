---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Managing accounts
source: https://developer.apple.com/design/human-interface-guidelines/managing-accounts
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/managing-accounts.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [form, text-field, button, messages, writing, status-label, inline-message, nav-bar]
---

# Managing accounts

> When it doesn't create an unnecessary barrier to your experience, an account can be a convenient way for people to access their content and track personal details.

## Page structure

An intro (ask for an account only if core functionality needs it; consider Sign in with Apple), then Best practices, Deleting accounts (with an Important note, a Developer note and a Note), TV provider accounts and Platform considerations (tvOS, watchOS). Bold lead sentences with prose; no figures, tables or do and don't pairs.

## Rules and best practices

### Introduction

- Ask people to create an account only if your core functionality requires it; otherwise let them enjoy your app or game without one.
- If you require an account, consider Sign in with Apple for a consistent, trusted sign-in experience without remembering multiple accounts and authentication methods.

### Best practices

- **Explain the benefits of creating an account and how to sign up.** If an account is required, write a brief, friendly description of the reasons and benefits and display it in your sign-in view.
- **Delay sign-in for as long as possible.** People often abandon apps that force sign-in before anything useful. Let them get a sense of what the app does first; a shopping app can let people browse as much as they want and require sign-in only at purchase.
- **If you don't use Sign in with Apple in your iOS, iPadOS, macOS, or visionOS app, prefer using a passkey.** Passkeys simplify account creation and authentication and remove passwords: people provide just their user name to create an account or sign in. If you must continue using passwords, add security by requiring two-factor authentication.
- **Always identify the authentication method you offer.** A button for signing in with Face ID is titled "Sign In with Face ID", not a generic "Sign In."
- **Refer only to authentication methods that are available in the current context.** Don't reference Face ID on a device that doesn't offer it; check the device's capabilities and use the right terminology (LABiometryType).
- **In general, avoid offering an app-specific setting for opting in to biometric authentication.** People turn it on at the system level, so an in-app setting is redundant and could confuse.
- **Avoid using the term *passcode* to refer to account authentication.** People create a passcode to unlock the device or authenticate for Apple services; using the term might make them think you're asking them to reuse it.

### Deleting accounts

- If you help people create an account within your app or game, you must also help them delete it, not just deactivate it. Comply with your region's legal requirements on account deletion and the right to be forgotten.
- Important: if legal requirements compel you to maintain accounts or information (such as digital health records) or to follow a specific deletion process, describe the situation clearly so people understand what you must maintain and the process you must follow.
- **Provide a clear way to initiate account deletion within your app or game.** If people can't delete within the app, provide a direct link to the webpage where they can, and make it easy to discover: don't bury it in the Privacy Policy or Terms of Service pages.
- Developer note: if people used Sign in with Apple to create the account, revoke the associated tokens when they delete it (Token revocation).
- **Provide a consistent account-deletion experience whether people perform it within your app or game or on the website.** Don't make one version longer or more complicated than the other.
- **Consider letting people schedule account deletion to occur in the future.** People may want to use remaining services or wait until a subscription auto-renews. If you offer scheduled deletion, offer immediate deletion too.
- **Tell people when account deletion will complete, and notify them when it's finished.** Deletion can take a while, so keep people informed of its status.
- **If you support in-app purchases, help people understand how billing and cancellation work when they delete their account.** Billing for an auto-renewable subscription continues through Apple until people cancel it, whether or not they delete the account; after deleting the account people need to cancel the subscription or request a refund. Also describe how to cancel subscriptions and manage purchases (see Helping people manage their subscriptions and Providing help in Apple In-App Purchase).
- Note: even if people didn't use your app to buy the subscription, you still need to support account deletion.

### TV provider accounts

- Many TV providers let people sign in at the system level, removing per-app authentication. If your TV provider app requires sign-in, use TV Provider Authentication for the most efficient onboarding.
- **Avoid displaying a sign-out option when people are signed in at the system level.** If your app must include one, invoking it prompts people to go to Settings > TV Provider to sign out.
- **Never instruct people to sign out by adjusting privacy controls.** The TV provider controls in Settings > Privacy aren't a sign-out mechanism; they manage which apps can access the TV provider account.

## Platform considerations

*No additional considerations for iOS, iPadOS, macOS, or visionOS.*

### macOS

- No additional considerations for macOS.

### Other platforms

- watchOS: use iCloud synchronization for Keychain access so people can autofill user names and passwords and keep app settings. Outside the desktop-only scope.

#### tvOS

- Most people interact with Apple TV using a remote, not a keyboard, so ask for the minimum amount of information necessary.
- **Prefer letting people use another device to sign up or authenticate.** When you configure your app's associated domains, Apple TV can work with other devices to safely suggest sign-in credentials, including Sign in with Apple. For developer guidance, see Configuring an associated domain.
- **When people are signed in to a shared account, avoid asking them to choose their profile every time they become the current user.** In tvOS 16 and later, your app can share its credentials with all users while storing each individual's profile and user data separately. When you support this type of sharing, your app can automatically use the current user's profile without asking each person to sign in separately to a shared account. For developer guidance, see kSecUseUserIndependentKeychain and User Management Entitlement.
- **Minimize data entry.** If you need to gather more than a small amount of information, ask people to visit a website from another device. If you need an email address, show the email keyboard screen, which includes a list of recently entered addresses.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| managing-accounts-01 | Ask for an account only if the core functionality requires it; otherwise let people use the product without one. | adopt | | form |
| managing-accounts-02 | If an account is required, consider a trusted single sign-in (Sign in with Apple). | adapt | Offer the system's passkey or a single-sign-on provider the people already have; no platform button is required. | form |
| managing-accounts-03 | Explain the benefits of creating an account and how to sign up, briefly and in a friendly tone, in the sign-in view. | adopt | Short benefit text above the sign-in form. | form, writing |
| managing-accounts-04 | Delay sign-in as long as possible; let people see what the product does first (browse, sign in at purchase). | adopt | | form |
| managing-accounts-05 | Without Sign in with Apple, prefer a passkey; keep passwords only with two-factor authentication. | adapt | WebAuthn passkeys by default; user name only to sign in. | form, text-field |
| managing-accounts-06 | Always name the authentication method on the button ("Sign In with Face ID", not "Sign In"). | adopt | "Sign in with passkey", "Sign in with Windows Hello". | button, writing |
| managing-accounts-07 | Mention only authentication methods available in the current context (check device capabilities). | adopt | Feature-detect before naming a method. | form, writing |
| managing-accounts-08 | Avoid an app-specific setting to opt in to biometric authentication; it is set at the system level. | adopt | | form |
| managing-accounts-09 | Avoid the word "passcode" for account authentication. | adopt | Use "password" or "passkey". | writing |
| managing-accounts-10 | If people can create an account, they must be able to delete it, not only deactivate it; follow regional law on deletion and the right to be forgotten. | adopt | | form |
| managing-accounts-11 | When legal requirements force you to keep accounts or data or follow a specific deletion process, describe it clearly. | adopt | Plain notice in the deletion flow. | inline-message |
| managing-accounts-12 | Provide a clear way to start deletion in the app; if not possible in-app, a direct, discoverable link to the web page (not buried in the Privacy Policy or Terms). | adopt | | form, nav-bar |
| managing-accounts-13 | When an account was created with a single-sign-on token, revoke the token on deletion. | adapt | Revoke the provider's token on deletion. | form |
| managing-accounts-14 | Keep the deletion experience consistent between the app and the website; neither is longer or more complicated. | adopt | | form |
| managing-accounts-15 | Consider scheduled deletion in the future, and always also offer immediate deletion. | adopt | | form |
| managing-accounts-16 | Tell people when deletion will complete and notify them when it's finished. | adopt | Status shown with icon, word and date; completion message. | status-label, messages |
| managing-accounts-17 | With in-app purchases, explain billing and cancellation on deletion (subscription billing continues until cancelled; cancel or ask for a refund afterwards); say how to cancel and manage purchases; account deletion is required even when the subscription was bought elsewhere. | adapt | Same text for the product's own subscriptions and billing. | inline-message, form |
| managing-accounts-18 | TV provider apps: use TV Provider Authentication; no sign-out option when signed in at system level; point to Settings > TV Provider; never tell people to sign out via privacy controls. | leave | outside the desktop-only scope: TV provider platform service | - |
| managing-accounts-19 | tvOS: prefer sign-up on another device; no profile choice every time on a shared account; minimize data entry; email keyboard with recent addresses. | leave | outside the desktop-only scope: TV remote | - |
| managing-accounts-20 | watchOS: sync the Keychain through iCloud to autofill user names and passwords. | leave | outside the desktop-only scope: watch | - |
| managing-accounts-21 | tvOS: Prefer letting people use another device to sign up or authenticate (associated domains let the device suggest sign-in credentials, including Sign in with Apple). | adapt | Offer passkeys, a password manager and federated sign-in (Sign in with Apple, Google) so people can authenticate with another device or a saved credential instead of typing; use the browser's autocomplete attributes on sign-in fields. | form, text-field |
| managing-accounts-22 | tvOS: When people are signed in to a shared account, avoid asking them to choose their profile every time they become the current user (share credentials, keep each person's profile and data separate). | adapt | On a shared account, remember the last profile used on this device and open it directly; switching profile is an explicit action, not a prompt at each visit. | form |
| managing-accounts-23 | tvOS: Minimize data entry; for more than a small amount of information send people to a website on another device; for an email address show the email keyboard with recently entered addresses. | adopt | Ask for the least a task needs; email fields use type email and autocomplete so recent addresses are suggested. | form, text-field |
