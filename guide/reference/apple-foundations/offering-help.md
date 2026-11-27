---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Offering help
source: https://developer.apple.com/design/human-interface-guidelines/offering-help
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/offering-help.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [tooltip, popover-dialog, inline-message, button, writing, icons, messages]
---

# Offering help

> Although the most effective experiences are approachable and intuitive, you can provide contextual help when necessary.

## Page structure

"Best practices" (four bold rules), then "Creating tips" (a lead paragraph and six bold rules). A three-column figure row shows the tip types (Popover, Annotation, Hint, captioned); two do and don't pairs (marked with a checkmark in a circle for correct and an X in a circle for incorrect) cover tip symbols. Platform considerations has a "macOS, visionOS" section on tooltips with a Finder figure and six bold rules.

## Rules and best practices

### Best practices

- **Let your app's tasks inform the types of help people might need.** For simple one- or two-step tasks, display an inline view that succinctly describes the task. For complex or multistep tasks provide a tutorial that teaches larger goals. In general, relate help directly to the precise action or task people are doing right now and make it easy to dismiss or avoid the help.
- **Use relevant and consistent language and images in your help content.** Make guidance appropriate to the current context: if someone uses the Siri Remote with tvOS, don't show tips or images featuring a game controller. Terms and descriptions must be consistent with the platform: don't tell people to click a button on an iPhone or tap a menu item on a Mac.
- **Make sure all help content is inclusive.** See Inclusion.
- **Avoid bloating your help content by explaining how standard components or patterns work.** Describe the specific action or task a standard element performs in your app. If you introduce a unique control or expect an input device used in a nonstandard way, such as holding the Siri Remote rotated 90 degrees, orient people quickly, preferring animation or graphics to a lengthy description.

### Creating tips

- A tip is a small, transient view that briefly describes how to use a feature. Tips teach people about new or less obvious features, or faster ways to accomplish a task.
- **Use the most appropriate tip type for your app's user interface.** Display a popover tip to preserve the content flow, or an inline tip to ensure surrounding information is visible. Use an annotation-style inline tip when pointing to a specific UI element, or a hint-style tip when it is not related to a specific piece of UI.
- Figure (popover): the tip appears atop nearby content, pointing to a feature (blue star icon); the content beneath is obscured. Figure (annotation): the tip is embedded among the surrounding content, pointing to the feature; displaced text appears above and below. Figure (hint): embedded among the surrounding content with no pointer; displaced text above and below.
- **Use tips for simple features.** Tips suit features that are easy to describe and completed in a few simple steps. If a feature requires more than three actions, it is probably too complicated for a tip.
- **Make tips short, actionable, and engaging.** The goal is to encourage trying new features. Use direct, action-oriented language to say what the feature does and how to use it. Keep tips to one or two sentences and avoid promotional content or content related to a different feature or user flow. Promotional content is anything that advertises, sells, or isn't aligned with what the person is currently doing.
- **Define rules to help ensure your tips reach the intended audience.** People who have used a feature won't appreciate a tip describing it. Use parameter-based or event-based eligibility rules to control when a tip appears, and show it only if someone might benefit. With more than one tip, set the display frequency to a reasonable cadence, for example once every 24 hours.
- **If there's an image or symbol that people associate with the feature, consider including it in the tip, and prefer the filled variant.** Example: a star in a tip helps people see it relates to favorites. Figure (don't): hint-style tip with an unfilled blue star symbol on the leading side. Figure (do): the same tip with a filled blue star.
- If the feature is represented by an image that the tip connects to directly, avoid repeating the same image in both the tip and the UI. Figure (don't): an annotation-style tip pointing at a blue star icon and including a similar star symbol on its leading side. Figure (do): the same tip, text-only, with no symbol.
- **Use buttons to direct people to information or options.** If the feature has customizable settings, or you want to send people to learn more, add a button: it can go straight to the settings where they make adjustments, or to additional resources such as a setup flow.

## Platform considerations

### macOS

Section title on the page: "macOS, visionOS".

- A tooltip (called a help tag in user documentation) is a small, transient view that briefly describes how to use a component in the interface. In Mac apps, including iPhone and iPad apps, tooltips can appear when a person holds the pointer over an element.
- Figure: a Finder toolbar with the pointer over the Back button; a tooltip titled "See folders you viewed previously" appears beneath the pointer.
- **Describe only the control that people indicate interest in.** People who want to know how to use a specific control don't want to learn about nearby controls or a larger task.
- **Explain the action or task the control initiates.** Begin the description with a verb, for example "Restore default settings" or "Add or remove a language from the list."
- **In general, avoid repeating a control's name in its tooltip.** It takes up space and rarely adds value.
- **Be brief.** Limit tooltip content to a maximum of 60 to 75 characters (localization often changes length). To make a description brief and direct, consider using a sentence fragment and omitting articles. If you need a lot of text to describe a control, consider simplifying the interface design.
- **Use sentence case.** It appears more casual and approachable. If you write complete sentences, omit ending punctuation unless required to be consistent with your app's style.
- **Consider offering context-sensitive tooltips.** For example, different text for a control's different states.

### Other platforms

- visionOS: a tooltip can appear when a person looks at an element or holds the pointer over it.
- iOS, iPadOS, tvOS, watchOS: no additional considerations. Tip rules and the TipKit examples are written for iPhone-style apps; the tip content rules carry to desktop.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| offering-help-01 | Let the app's tasks decide the help: an inline description for one- or two-step tasks, a tutorial for complex or multistep ones; tie help to the current action and make it easy to dismiss or avoid. | adopt | | inline-message, popover-dialog |
| offering-help-02 | Use relevant, consistent language and images: match the input device and platform terms (do not say "click" for touch or "tap" for a mouse). | adapt | Say "select" or the key name; show shortcuts for the platform in use. | writing |
| offering-help-03 | Make all help content inclusive. | adopt | | writing |
| offering-help-04 | Don't explain how standard components work; describe what the element does in your app; for unique controls or nonstandard input, orient quickly with animation or graphics. | adopt | | writing, tooltip |
| offering-help-05 | A tip is a small, transient view describing how to use a feature; use for new or less obvious features and faster ways to do a task. | adapt | Tip as a small popover or an inline tip; the inline tip is a bordered or filled block with its icon, never a coloured left border. | popover-dialog, inline-message, messages |
| offering-help-06 | Choose the tip type: popover tip to preserve content flow, inline tip so surrounding information stays visible; annotation style when pointing at a UI element, hint style when not. | adapt | Popover tip and inline tip (with and without a pointer) on the popover and messages pages; the inline tip is a bordered or filled block with its icon, never a coloured left border. | popover-dialog, inline-message, messages |
| offering-help-07 | Use tips only for simple features; more than three actions is too complicated for a tip. | adopt | | popover-dialog |
| offering-help-08 | Tips are short (one or two sentences), actionable and engaging; direct action-oriented language; no promotional content or content about another feature or flow. | adopt | | writing, popover-dialog |
| offering-help-09 | Define eligibility rules (parameter or event based) so tips reach people who benefit; set a frequency such as once every 24 hours. | adopt | Store "seen" per tip; no repeat to people who used the feature. | popover-dialog |
| offering-help-10 | If there's an image or symbol people associate with the feature, consider including it in the tip, and prefer the filled variant (do: filled star; don't: unfilled). | adapt | Use the filled variant from the icon set. | icons, popover-dialog |
| offering-help-11 | Don't repeat in the tip the same image the tip points at in the UI; the tip is then text-only. | adopt | | popover-dialog, icons |
| offering-help-12 | Use buttons in a tip to direct people to settings or more information (such as a setup flow). | adopt | | popover-dialog, button |
| offering-help-13 | macOS and visionOS: a tooltip (help tag) is a small transient view that briefly describes a component, appearing when the pointer rests on an element. | adopt | Show on hover and on keyboard focus, after a short delay (the page gives no number: the delay is the tooltip component's to set, see the tooltip component note the component reading task writes in reference/components/tooltip.md). | tooltip |
| offering-help-14 | Tooltip describes only the control the person is interested in, not nearby controls or a larger task. | adopt | | tooltip |
| offering-help-15 | Tooltip explains the action the control starts, beginning with a verb ("Restore default settings"). | adopt | | tooltip |
| offering-help-16 | Don't repeat the control's name in its tooltip. | adopt | | tooltip |
| offering-help-17 | Be brief: at most 60 to 75 characters, allowing for localized text running longer; consider a sentence fragment without articles; if a control needs a lot of text, consider simplifying the interface. | adopt |  | tooltip |
| offering-help-18 | Use sentence case; omit ending punctuation on complete sentences unless the app's style needs it. | adopt | | tooltip, writing |
| offering-help-19 | Consider context-sensitive tooltips with different text for different control states. | adopt | e.g. a disabled control says why. | tooltip |
| offering-help-20 | visionOS: the tooltip can appear when looking at an element. | leave | outside the desktop-only scope: headset | - |
