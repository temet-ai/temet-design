---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Undo and redo
source: https://developer.apple.com/design/human-interface-guidelines/undo-and-redo
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/undo-and-redo.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [menu, messages, button, top-bar, interaction]
---

# Undo and redo

> Undo and redo gives people easy ways to reverse many types of actions, which can also help people explore and experiment safely as they learn a new interface or task.

## Page structure

An introduction on why predictability matters, then "Best practices" with five bold rules in prose. Platform considerations has iOS and iPadOS (two rules) and macOS (one rule); visionOS has nothing extra and tvOS and watchOS do not support it. No figures beyond the header sketch, no tables.

## Rules and best practices

### Introduction

- People expect undo and redo to reverse recent actions, so they try undoing, often several times, until something changes. They may not remember which action an undo targets, which leads to unintended changes and frustration.
- To keep people in control, it is essential to help them predict the outcome of undoing and redoing and to highlight the results.

### Best practices

- **Help people predict the results of undo and redo as much as possible.** On iPhone, describe the result in the alert shown when people shake the device, with the option to perform or cancel. If you provide undo and redo menu items, modify their labels to identify the result, for example Undo Typing or Redo Bold in a document-based app.
- **Show the results of an undo or redo.** When the action to undo affected content or an area no longer visible, highlight the result of each undo and redo so people don't think the action had no effect and repeat it. Example: after undoing a paragraph deletion in a document area that's offscreen, scroll the document to show the restored paragraph.
- **Let people undo multiple times.** Avoid unnecessary limits on the number of undos or redos. People generally expect to undo every action since a logical step like opening a document or saving their work.
- **Consider giving people the option to revert multiple changes at once.** People may appreciate undoing a batch of discrete but related actions, such as incremental adjustments to one property, without undoing each. In other cases give a convenient way to undo all changes since opening a document or saving.
- **Provide undo and redo buttons only when necessary.** People expect to initiate undo and redo in system-supported ways: the Edit menu items in a macOS app, keyboard shortcuts on a Mac or iPad, shaking an iPhone. If dedicated buttons are important, use the standard system-provided symbols and put the buttons in a toolbar.

## Platform considerations

### macOS

- **Place undo and redo commands in the Edit menu and support the standard keyboard shortcuts.** Mac users expect undo and redo at the top of the Edit menu, and expect Command-Z for undo and Shift-Command-Z for redo.

### Other platforms

- visionOS: no additional considerations. tvOS and watchOS: not supported.

#### iOS, iPadOS

- **Avoid redefining standard gestures for undo and redo.** For example, people can use a three-finger swipe to initiate an undo or redo, or shake their iPhone. As with all standard gestures, redefining them in your interface runs the risk of confusing people and making your experience unpredictable.
- **Briefly and precisely describe the operation to be undone or redone.** The undo and redo alert title automatically includes a prefix of "Undo " or "Redo " (including the trailing space). You need to provide an additional word or two that describes what's being undone or redone, to appear after this prefix. For example, you might create alert titles such as "Undo Name" or "Redo Address Change."

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| undo-and-redo-01 | Help people predict the result of undo and redo; label undo and redo menu items with the result (Undo Typing, Redo Bold). | adopt | Menu items carry the action name; the same label in any undo toast. | menu, messages |
| undo-and-redo-02 | Show the result of an undo or redo; if the affected area is offscreen, scroll to it or highlight it. | adopt | Scroll into view and flash the restored item. | interaction, messages |
| undo-and-redo-03 | Let people undo multiple times; no unnecessary limit; every action since opening or saving. | adopt | | menu |
| undo-and-redo-04 | Offer reverting multiple changes at once: a batch of related adjustments, or all changes since opening or saving. | adopt | Revert-all action beside save. | menu, messages |
| undo-and-redo-05 | Provide undo and redo buttons only when necessary; if so use the standard symbols and place them in a toolbar. | adapt | Icon-only buttons from the icon set with tooltips and shortcut hints, in the top bar. | button, top-bar |
| undo-and-redo-06 | macOS: place Undo and Redo at the top of the Edit menu and support Command-Z and Shift-Command-Z. | adapt | Edit menu items at top, Cmd or Ctrl+Z and Shift+Cmd or Ctrl+Z (Ctrl+Y on Windows). | menu |
| undo-and-redo-07 | iOS and iPadOS: avoid redefining the standard undo and redo gestures. (also iOS, iPadOS: Avoid redefining standard gestures for undo and redo) | leave | outside the desktop-only scope: touch gestures | - |
| undo-and-redo-08 | iOS and iPadOS: describe the operation in a word or two after the automatic "Undo " or "Redo " prefix ("Undo Name", "Redo Address Change"). (also iOS, iPadOS: Briefly and precisely describe the operation to be undone or redone) | adapt | Same rule for menu item labels: a short noun after the verb. | menu |
