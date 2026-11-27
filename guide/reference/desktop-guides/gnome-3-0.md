---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: GNOME Human Interface Guidelines 3.0: What's new?
document: gnome-3-0
chapters:
  - What's new?
  - Introduction
  - Applicability to GNOME 3
  - About This Document
source: https://aresluna.org/ui-style-guides/GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html
pages: 4
read: in full
---

# What's new? (GNOME HIG 3.0)

## What it covers
The front matter of the guide: the change log (What's new?), the Introduction, the note on how far the guide applies to GNOME 3 (Applicability to GNOME 3), and the About This Document page (authors, copyright, licence). The index page lists the whole guide; its chapters are listed below. The pages carry the label "GNOME Human Interface Guidelines 2.2.2" (the archive's 2014 copy is titled 3.0); the guide was written for GNOME 2 applications.

The whole guide, from index.html: 1 Usability Principles (1.1 Design for People, 1.2 Don't Limit Your User Base, 1.3 Create a Match Between Your Application and the Real World, 1.4 Make Your Application Consistent, 1.5 Keep the User Informed, 1.6 Keep It Simple and Pretty, 1.7 Put the User in Control, 1.8 Forgive the User, 1.9 Provide Direct Manipulation); 2 Desktop Integration (2.1 Placing Entries in the Applications Menu, 2.2 GConf Keys, 2.3 Mapping Document Types to Applications, 2.4 Using the Status Notification Area); 3 Windows (3.1 Parts of Windows and System Interaction, 3.2 Primary Windows, 3.3 Utility Windows, 3.4 Alerts, 3.5 Progress Windows, 3.6 Dialogs, 3.7 Assistants); 4 Menus (4.1 The Menubar, 4.2 Types of Menu, 4.3 Designing a Menu, 4.4 Standard Menus); 5 Toolbars (5.1 Appearance and Content, 5.2 Controlling Display and Appearance, 5.3 Labels and Tooltips); 6 Controls (6.1 Using Controls Effectively, 6.2 Terminology, 6.3 Sensitivity, 6.4 Text Entry Fields, 6.5 Spin Boxes, 6.6 Sliders, 6.7 Buttons, 6.8 Check Boxes, 6.9 Radio Buttons, 6.10 Toggle Buttons, 6.11 Drop-down Lists, 6.12 Drop-down Combination Boxes, 6.13 Scrollbars, 6.14 Lists, 6.15 Trees, 6.16 Tabbed Notebooks, 6.17 Progress Bars, 6.18 Statusbars, 6.19 Frames and Separators); 7 Feedback (7.1 Characteristics of Responsive Applications, 7.2 Acceptable Response Times, 7.3 Responding to User Requests, 7.4 Types of Visual Feedback, 7.5 Choosing Appropriate Feedback, 7.6 Allowing Interruptions); 8 Visual Design (8.1 Color, 8.2 Window Layout, 8.3 Text Labels, 8.4 Fonts); 9 Icons (9.1 Style, 9.2 Kinds of Icons, 9.3 Designing Effective Icons, 9.4 Designing Accessible Icons); 10 User Input (10.1 Mouse Interaction, 10.2 Keyboard Interaction); 11 Language (11.1 Labels, 11.2 Warning and Error Messages, 11.3 Online Help); 12 Checklists (12.1 Things You Can Do Yourself, 12.2 Things You Can Do With Other People); 13 Credit (13.1 Active Authors, 13.2 Additional Illustrations, 13.3 Retired/Inactive Authors, 13.4 Reviewers and Contributors); Bibliography (General Design, Graphical Design, Usability).

## Principles
- The guide exists so that applications look right, behave properly and fit the GNOME interface as a whole.
- Interface elements should look and behave the way users already know them, so users learn programs faster.
- Following the guidelines makes the designer's job easier, not harder ("Remember...").
- Recommendations build on what worked in other systems (Mac OS, Windows, Java, KDE) and keep a distinct GNOME flavour.
- Most of the GNOME 2 principles and guidelines still apply to GNOME 3 and should still be followed.

## Rules and values
### What's new?
- Change log, v2.2.2: Applicability to GNOME 3 was added, on how relevant the guide is to GNOME 3.
- Change log, v2.2.1: Section 3.5 Progress Windows now says in-place progress indicators are preferred to modal progress dialog windows.
- Change log, v2.2.1: the advice that a progress window has the same title as its primary text was replaced (it caused redundancy). The progress window title should now summarise the overall operation.
- Sections added in v2.0: 2.2 GConf Keys; 3.1.5 Showing and Hiding Windows; 2.4 Using the Status Notification Area; 3.5 Progress Windows; 5.1.2 Media Player Toolbars; 6.13 Scrollbars; 6.14.1 Sortable Lists; 6.15.1 Sortable Trees; 6.16.1 Status Indicators; 6.17 Progress Bars; 9.4 Designing Accessible Icons; Bibliography.
- New or revised guidelines in v2.0: 1.2.2 Internationalization and Localization; Chapter 2 Desktop Integration; 3.2 Primary Windows; 3.3 Utility Windows; 3.4.6 Confirmation Alerts; 3.7 Assistants; 4.1 The Menubar; 4.4.1 File; 4.4.3 View; 4.4.6 Bookmarks; 4.4.7 Go; 4.4.8 Windows; 6.18 Statusbars; 6.4 Text Entry Fields; 6.19 Frames and Separators; 7.5 Choosing Appropriate Feedback; 7.6 Allowing Interruptions; 8.3.2 Capitalization; 10.1.1 Buttons; 10.1.2 Selecting Objects; 10.1.3 Drag and Drop; 10.2.2 Choosing Access Keys; 10.2.3 Choosing Shortcut Keys; 10.2.4 Standard Application Shortcut Keys.
- Terminology change in v2.0: "Option menus" are now called "Drop-down lists".
- Terminology change in v2.0: "Combo boxes" are now called "Drop-down combination boxes".

### Introduction
- The document is for interface designers, graphic artists and software developers. It covers specific advice on using interface elements and the philosophy and design principles behind the interface.
- Benefit: users learn the program faster because elements look and behave as they are used to.
- Benefit: novice and advanced users complete tasks quickly because the interface is not confusing.
- Benefit: the application has an attractive look that fits the rest of the desktop.
- Benefit: the application keeps looking good when users change desktop themes, fonts and colours.
- Benefit: the application is accessible to all users, including those with disabilities or special needs.
- The guide covers basic interface elements, how to use and combine them, and how to integrate with the desktop.

### Applicability to GNOME 3
- The guide was written for GNOME 2 applications; the advice and illustrations reflect that.
- Many guidelines apply equally to GNOME 3; the majority of the usability principles and guidelines should still be followed in a GNOME 3 application.
- An updated GNOME 3 guide was promised; meanwhile some GNOME 3 guidance is on the GNOME Shell Guidelines wiki page. (Dated March 2011, GNOME Usability Project.)

### About This Document
- Author: The GNOME Usability Project. Copyright 2002-2011 Calum Benson, Adam Elman, Seth Nickell, colin z robertson.
- Licence: GNU Free Documentation License 1.1 or later, with no Invariant Sections, no Front-Cover Texts and no Back-Cover Texts.
- Company product names used in the text are printed in caps or initial caps where they are known trademarks.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| g30-00-01 | Applications should look right, behave properly and fit the whole interface. | adopt | | overview, principles |
| g30-00-02 | Elements look and behave as users already know them, so new screens are learned faster. | adopt | | principles, interaction |
| g30-00-03 | The application keeps looking good when users change themes, fonts and colours. | adapt | One light theme drawn from tokens: every colour, size and font comes from a token, so a token change updates every component. No user theme switch. | colour, typography |
| g30-00-04 | The application is accessible to all users, including those with disabilities. | adopt | | accessibility |
| g30-00-05 | Build on practices that worked in other systems while keeping a distinct flavour. | adopt | | overview, principles |
| g30-00-06 | The GNOME 2 guide still applies to GNOME 3 for most principles and guidelines. | adapt | Treat the guide as older guidance: Apple wins where they differ, and each practice is checked on its own row. | overview |
| g30-00-07 | Prefer in-place progress indicators to modal progress dialogs. | adopt | | progress, popover-dialog |
| g30-00-08 | A progress window's title summarises the overall operation, not its primary text. | adopt | | progress, popover-dialog |
| g30-00-09 | Use the terms "drop-down list" and "drop-down combination box" (not option menu, combo box). | adapt | Name the component "select" for a closed list and "select with text entry" for the combination; keep one name per control in all copy. | select, writing |
