---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Entering data
source: https://developer.apple.com/design/human-interface-guidelines/entering-data
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/entering-data.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [form, text-field, select, tooltip, button, inline-message]
---

# Entering data

> When you need information from people, design ways that make it easy for them to provide it without making mistakes.

## Page structure

An introduction with two ways to improve data entry, then "Best practices" with eight bold rules in plain prose. No figures beyond the header sketch, no tables. Platform considerations has one macOS item (expansion tooltip) and says nothing extra for the other platforms.

## Rules and best practices

### Introduction

- Entering information can be tedious whatever the interaction method. Improve it by pre-gathering as much information as possible to minimize the data people must supply.
- Improve it by supporting all available input methods so people can choose the method that works for them.

### Best practices

- **Get information from the system whenever possible.** Don't ask people to enter information you can gather automatically, such as from settings, or by getting their permission, such as their location or calendar information.
- **Be clear about the data you need.** Show a prompt in a text field, like "username@company.com", or an introductory label that describes the information, like "Email." You can also prefill fields with reasonable default values, which minimizes decision making and speeds entry.
- **Use a secure text-entry field when appropriate.** If the app needs sensitive data, use a field that obscures input as it is entered, typically by showing a small filled circle for each character. (tvOS digit entry views can also obscure numerals; in visionOS the system shows entered data to the wearer but not to anyone else, and a secure field blurs when streamed with AirPlay.)
- **Never prepopulate a password field.** Always ask people to enter their password or use biometric or keychain authentication (see Managing accounts).
- **When possible, offer choices instead of requiring text entry.** Choosing from lists is usually easier and more efficient than typing, even with a keyboard at hand. Where it makes sense use a picker, menu or other selection component.
- **As much as possible, let people provide data by dragging and dropping it or by pasting it.** This eases entry and makes the experience feel more integrated with the system.
- **Dynamically validate field values.** People are frustrated by going back to correct mistakes after a lengthy form. Verify values as soon as they are entered and give feedback as soon as a problem is detected so errors are corrected right away. For numeric data consider a number formatter, which configures a text field to accept only numeric values; a formatter can also display the value a specific way, such as a number of decimal places, a percentage, or currency.
- **When data entry is necessary, make sure people understand that they must provide the required data before they can proceed.** Example: if a Next or Continue button follows a set of text fields, make the button available only after people enter the required data.

## Platform considerations

### macOS

- **Consider using an expansion tooltip to show the full version of clipped or truncated text in a field.** An expansion tooltip behaves like a regular tooltip, appearing when the pointer rests on top of a field. macOS apps, including iOS and iPadOS apps running on a Mac, can use it to show the complete data entered when a text field is too small to display it (see Offering help > macOS, visionOS).

### Other platforms

- iOS, iPadOS, tvOS, visionOS, watchOS: no additional considerations. The secure-field note mentions tvOS digit entry views and visionOS wearer-only display (outside desktop scope).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| entering-data-01 | Pre-gather information so people supply as little as possible. | adopt | | form |
| entering-data-02 | Support all available input methods (keyboard, pointer, paste, drag and drop). | adopt | | form, text-field |
| entering-data-03 | Get information from the system (settings, permissions) instead of asking. | adapt | Browser or app settings, saved profile and permission APIs such as location. | form |
| entering-data-04 | Be clear about the data needed: placeholder prompt like "username@company.com", an introductory label like "Email", and reasonable prefilled defaults. | adopt | Label above the field; placeholder is an example, never the label. | text-field, form |
| entering-data-05 | Use a secure text-entry field for sensitive data, obscuring each character with a small filled circle. | adopt | `type=password` with filled-circle masking. | text-field |
| entering-data-06 | Never prepopulate a password field; ask for it or use biometric or keychain authentication. | adapt | Autofill from the password manager is allowed; the system never fills it with a stored value itself. Biometric and keychain sign-in become passkeys (WebAuthn) and the browser's password manager. | text-field, form |
| entering-data-07 | Offer choices (picker, menu, selection component) instead of text entry when possible, even when a keyboard is at hand. | adopt |  | form, select |
| entering-data-08 | Let people provide data by drag and drop or paste. | adopt | | form, text-field |
| entering-data-09 | Validate dynamically: check each value as soon as it is entered and give feedback at once; for numeric data consider a formatter that makes the field accept only numbers and shows them with set decimal places, as a percentage or as currency. | adopt | Inline message under the field. | form, text-field, inline-message |
| entering-data-10 | Make required data clear before proceeding; enable Next or Continue only after required data is entered. | adopt | | form, button |
| entering-data-11 | macOS: consider an expansion tooltip showing the full text of a clipped or truncated field when the pointer rests on it. | adapt | A tooltip on hover (and focus) of a truncated field; see the tooltip page. | text-field, tooltip |
