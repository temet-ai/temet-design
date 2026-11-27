---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: GNOME Human Interface Guidelines 3.0: Checklists
document: gnome-3-0
chapters:
  - Checklists
source: https://aresluna.org/ui-style-guides/GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html
pages: 3
read: in full
---

# Checklists (GNOME HIG 3.0)

## What it covers
Chapter 12 lists checks a developer can run alone and checks that need other people. The first part covers what to do before starting, keyboard access and focus, theming, colour and contrast, and animation. The second part covers early feedback and internationalisation.

## Principles
- Write scenarios (stories of tasks) rather than click sequences, so the same scenarios can test and compare designs.
- Implement keyboard operation together with mouse operation, not at the end.
- Test early, on paper or in a prototype, before coding the interface.

## Rules and values
### Checklists (chapter index)
- Two sections: 12.1 Things You Can Do Yourself; 12.2 Things You Can Do With Other People.

### Things You Can Do Yourself
- Four sub-sections: Before You Start, Keyboard Access and Focus, Theming, Colors and Contrast, Animation.

### 12.1.1. Before You Start
- Write down the type of people you expect to use the application.
- For each type write "scenarios": short stories of typical tasks, such as "Fred needs to find an email about widgets that he received last week", not "Fred clicks on the Find button and types widgets into the dialog".
- Use the scenarios to test and compare interface designs and to spot missing functionality.
- Commit the user descriptions and scenarios with the documentation so other contributors learn the users and can add scenarios.

### 12.1.2. Keyboard Access and Focus
- Once implementing, hide the mouse and check that everything can be done from the keyboard. Implement keyboard functionality at the same time as mouse functionality.
- Using only the keyboard, move focus through all menu bars and toolbars, and confirm:
  - Context sensitive menus display correctly (Shift+F10).
  - Tooltips can be popped up and down for all controls that have them (Ctrl+F1, Esc).
  - All functions listed on the toolbar can be performed using the keyboard.
  - Every control in the client area and in dialogs can be operated.
  - Text and objects within the client area can be selected.
  - Any keyboard enhancements or shortcut keys work as designed.
  - The visual focus indicator is easy to identify at all times when moving among objects.

### 12.1.3. Theming, Colors and Contrast
- Test several themes to see that the application respects all available settings.
- Test with black and white high contrast themes and confirm all information is still conveyed. If no high contrast theme is available, print screenshots in black and white (not greyscale) and check that all important information is visible.

### 12.1.4. Animation
- Provide an option to turn off any animation (for accessibility) and check it works. Turn animation off and confirm all information is still conveyed.

### Things You Can Do With Other People
- Two sub-sections: Get Early Feedback; Internationalization and Localization.

### 12.2.1. Get Early Feedback
- Do not start coding the interface straight away: sketch on paper, or in Glade or HTML, without adding functionality.
- Show the prototypes to other people (mailing lists and IRC) and have them run through your scenarios; their questions ("how would I do X", "which menu is Y on") show the user's view; suggestions are worth considering.
- Consider asking the GNOME Usability team to spot problems before the design is hard to change.
- Once the basic design is chosen and parts coded, find someone (not necessarily the same person) to try it again; problems hard to see on a static paper prototype will surface while still cheap to fix.

### 12.2.2. Internationalization and Localization
- If the application will be translated, show draft designs to the Translation Team: they spot too little space for translated labels, shortcut keys that fail on other keyboard layouts and new terms that are hard to translate.
- If possible try the application with users from the target locales: whether they understand it, perceive graphics and colours as intended, and whether any words or images offend.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| g30-12-01 | Describe the expected users and write task scenarios (stories, not click sequences) | adopt | Each template page states its user and one scenario | principles, overview |
| g30-12-02 | Use scenarios to test and compare designs and to find missing functionality | adopt | | principles |
| g30-12-03 | Commit user descriptions and scenarios with the documentation | adopt | | overview |
| g30-12-04 | Implement keyboard operation with mouse operation, and test with the mouse hidden | adopt | | accessibility, interaction |
| g30-12-05 | Keyboard check: reach menus and toolbars; context menu on Shift+F10; tooltips pop up and down on Ctrl+F1 and Esc; all toolbar functions; every control; text and object selection; shortcuts; visible focus indicator at all times | adapt | Menu key or Shift+F10 for context menus; tooltips on focus and dismissed with Esc; visible focus ring on every control | accessibility, interaction, tooltip |
| g30-12-06 | Test several themes so the application respects the settings | adapt | Test forced-colours and zoom; light theme only is drawn | accessibility, colour |
| g30-12-07 | Test in black and white high contrast, or print black and white (not greyscale) screenshots | adopt | Check every page in a black and white screenshot and in the colour-blind simulation | accessibility, colour |
| g30-12-08 | Provide a switch to turn off animation and check that information is still conveyed | adapt | Honour `prefers-reduced-motion`; no information carried only by motion | motion, accessibility |
| g30-12-09 | Sketch on paper, in a layout tool or in HTML before coding, with no functionality | adopt | | overview |
| g30-12-10 | Show prototypes to others, have them run the scenarios, and weigh their questions and suggestions | adopt | | overview |
| g30-12-11 | Ask the usability team for an early review | adapt | Stated as process guidance on the principles page: ask for a design review early, before the page is built. | principles |
| g30-12-12 | Test again with a new person once the basic design is coded | adopt | | overview |
| g30-12-13 | Show drafts to translators to find space, shortcut and terminology problems | adapt | Check label growth at 1440 px and keyboard shortcuts on other layouts | writing, layout |
| g30-12-14 | Try the application with users from the target locales for understanding, graphics, colours and offence | adopt | | writing, accessibility |
