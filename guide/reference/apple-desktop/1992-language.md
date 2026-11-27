---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Macintosh Human Interface Guidelines (1992): Language"
document: "Macintosh Human Interface Guidelines (1992)"
source: https://aresluna.org/ui-style-guides/Apple%20historic/Macintosh%20Human%20Interface%20Guidelines%20%281992%29.pdf
pdf_pages: "329-352"
printed_pages: "305-328"
chapters: [Language]
read: in full
guide_pages: [writing, checkbox-radio, panel, menu, button, popover-dialog, principles, top-bar, motion, tooltip, icons, select, text-field]
---

# Macintosh Human Interface Guidelines (1992): Language

## Chapter structure

Chapter 11 covers words in the product, from button names to manuals. Sections in order: Style (the Apple
Publications Style Guide and its three backing references), Terminology (developer and user terms, Table 11-1;
terms often misused: click, checkbox, document, file, utility window), Labels for Interface Elements, Dialog Box
Messages, User Documentation, Online Help Systems (five principles), and Balloon Help (when to use a balloon, how to
write one, and wording for specific balloon types: buttons, menu titles, menu items, radio buttons, checkboxes,
groups, palette tools, window parts, a modal dialog on screen, icons, text entry boxes). Figures are screen examples
of capitalization, button names, a poor, improved and well-written alert, colon use, and one help balloon per item
type. Rules are prose, with "Don't" sentences and two tables. PDF pages 350 and 352 are blank; 351 is the
Appendixes part opener (covered in the appendices note).

## Rules

### Language

#### Introduction

- Consistent language helps users learn the Macintosh. Use language clearly, consistently and concisely everywhere,
  from the interface to paper manuals.
- Any time words are involved, the design team includes a skilled writer responsible for the documentation and for
  the words on screen.

#### Style

- The Apple Publications Style Guide codifies terms for interface elements and their capitalization, spelling and
  hyphenation; consult it.
- Beyond it, Apple relies on The American Heritage Dictionary, The Chicago Manual of Style and Words Into Type. Where
  they conflict, Chicago wins on usage and American Heritage on spelling.

#### Developer Terms and User Terms

- Use terms users know and that are consistent across the product line, not the developer's terms. Don't use
  technical jargon or computer science terms; never programming terms in menus, dialog boxes or user books.
- Don't use file type names for documents; use the terms in the Finder's Kind column. Table 11-1: adev → network
  extension; cdev → control panel; DA → desk accessory; ddev → database extension; FKEY → function key; INIT → system
  extension (not startup document); MultiFinder icon → active-application icon; RDEV → Chooser extension; standard
  file dialog box → directory dialog box.

#### Terms That Are Often Misused

- Click: the user clicks objects, not "clicks on" them ("Click the Open button"). "Click in a window" is fine. Don't
  write "click and drag": the user clicks or drags.
- Checkbox: the user clicks a checkbox, not "checks" it. On shows an x in the box; off is empty.
- Document: a file the user creates and can open, edit and print (HyperCard's are stacks). Use document in user
  material, not file.
- File: any entity on a disk; a computer science term, best avoided; allowed in developer documentation if defined.
- Utility window: a window with some but not all regular window features, also called a palette or miniwindow; don't
  say windoid or floating window.

#### Labels for Interface Elements

- Make labels easy to understand; speak the user's language.
- Menu items, checkboxes, radio buttons and push buttons use book title capitalization (caps/lowercase): capitalize
  every word except articles (a, an, the), coordinating conjunctions (and, or) and prepositions of three or fewer
  letters (unless part of a verb phrase).
- The menu title fits its items (the Font menu holds font families, not Cut and Copy).
- Menu titles are singular unless the singular makes no sense (Graphics). Be consistent: Size and Style, not Sizes
  and Style. Use Apple's standard titles (File, Edit, Font).
- Name radio buttons, push buttons and checkboxes as specifically as possible, concise and clear; don't sacrifice
  clarity for space (Figure 11-2; more under "Button Names", page 206).

#### Dialog Box Messages

- Mostly about caution and stop alerts, but applies to all dialogs. The message must let the user understand what is
  going on when you are not there to explain.
- Messages are descriptive, not evaluative. Imagine how the user will feel reading it.
- A good alert message says what went wrong, why, and what the user can do about it, in the user's vocabulary
  (Figures 11-3 to 11-5: poor, improved, well-written).
- Don't put a colon after a phrase introducing a list of options when the phrase is not a complete sentence and the
  items complete it ("The objects included are" radio buttons, checkboxes ...).
- Use a colon after an introduction that contains "as follows" or "the following".

#### User Documentation

- Documentation is part of the interface; give it the same care. Tailor it to the audience; beginners and experts
  need different kinds.
- Plan a learning path: setting up or installing (brief, easy steps); learning (a tutorial on core concepts and
  skills and why to use the product, ideally interactive exercises); using (detailed instructions for tasks,
  troubleshooting, advanced features).
- Write task-oriented documentation that teaches the tasks the application is for; avoid system-oriented
  documentation that lists everything it can do.
- Use standard, nontechnical terms; define technical terms at first use; add a glossary when there are many. Be
  consistent; terms on screen match the documentation.
- Translate all documentation (tutorials, online help, books) when localizing.
- Documentation cannot fix an interface that is hard to use; fix the interface.

#### Online Help Systems

- Help can be added to the Help menu (see "The Help Menu", page 125).
- Provide concurrent help: show instructions inside the working context so the user can act on them; don't obscure
  or replace their work, and don't switch them to a separate application or mode. Balloon Help is the example.
- Provide multiple levels of help, for example Tutorial (new users, overview), Help (casual and regular users at an
  impasse) and Shortcuts (intermediate users) in the Help menu.
- Answer users' questions, by category (Table 11-2): procedural ("How do I copy a paragraph?"), descriptive ("What is
  an alias?"), troubleshooting ("Why do extra characters appear when I print?"). Balloon Help gives descriptive help
  for items on screen; the help system adds the rest. Find the questions by involving users; showing how to do work
  is the core.
- Keep help simple: a few words of instruction ("click here", "select a topic") at most; not a complicated
  application. Users want the answer and to get back to work.
- Design help as an interactive coach: use the user's context; sounds, animations and movies where appropriate;
  bring the relevant information when needed, like a teacher, without requiring study.

#### Balloon Help

- Balloons describe items on screen. When Balloon Help is on, the balloon appears when the pointer is on an item and
  stays until the pointer leaves. (Implementation in Inside Macintosh: More Macintosh Toolbox; one line, Toolbox
  detail. "How to Write Balloons" and the Balloon Writer User's Guide hold more.)

#### When to Use a Help Balloon

- Balloon Help is always available, even with a modal dialog box on screen.
- Use balloons for elements that might confuse a new user or help a user become an expert; they identify elements or
  explain how to use them. Think about elements not found in other applications, the users' experience, and
  unfamiliar terminology.
- Short and easy to understand; no lengthy instructions or numbered steps; clear, concise language; say what the
  object does, what happens if it is used.
- Don't name every object, especially one already named on screen; how to use it matters more than its name.
  Exceptions: items whose name explains use (palette tools, ruler controls, paint tools, unnamed icons).
- Give separate balloons for each state of a menu item or dialog item (selected, unselected, unavailable radio buttons
  and checkboxes), with parallel wording.
- Write a special balloon for a situation that is hard to figure out (a Preferences choice that dims a command).
- A group of controls may share one balloon (margin radio buttons left, right, center); a balloon may describe what a
  complicated dialog box can do.

#### How to Write a Balloon

- Use the fewest possible words. Text can be up to 255 characters (or 32 KB with graphics such as styled text); keep
  English to about 180 characters to leave room for translation.
- Use active voice: "To resize the window, drag this box", not "This size box is used to resize the window...".
- Sentence fragments are fine, without a subject when the item is named on screen. Put what the user most wants to
  know first ("Saves changes to the active document"). Use fragments for menu commands, unavailable checkboxes and
  radio buttons, and selected radio buttons.
- Define unfamiliar words with other words: "Cancels your last action", not "Undoes your last action".
- Describe only one way, the simplest, to do something; leave others to the documentation.
- Hints for a few interesting, discoverable features may go on a separate line at the end; be selective; none for
  obscure features; not too many.

#### Wording for Specific Balloon Types

- Use similar wording in similar balloons; unnecessary variation distracts.
- Buttons with words: "To [perform action], click this button."
- Menu titles: give the menu's title, then the kinds of commands in it (some titles are icons).
- Pop-up menus: say what to do with the menu, without naming it ("Use this pop-up menu to describe items you want to
  find").
- Menu items: don't name the item; begin with a verb saying what happens. For a dimmed item, a separate balloon
  (Figure 11-11). For an item that opens a dialog, don't say a dialog appears; say what choosing it accomplishes.
- Radio buttons: separate balloons for selected, unselected and unavailable. Selected: what it does, beginning with a
  verb, then say it is selected. Unselected: what happens when selected ("To align the objects at the left margin of
  the document, click this button."). Unavailable: a verb fragment of what it does, then why it is unavailable
  ("Aligns objects at the left margin of the document. Not available because no objects are selected.").
- Checkboxes: the current state, what the option does, and how to turn it on or off; skip the state if obvious or
  only "This option is not on", and skip the explanation if not needed. The phrasing carries the state: "To turn on
  text smoothing, click this box" means it is off. Unavailable checkboxes: what it does, then why unavailable.
- Groups of checkboxes or radio buttons: one balloon saying what the options do, how to use them and how to tell
  which is selected.
- Tools in palettes: name the tool, then one or two likely uses; don't list every modifier trick.
- Window parts: Apple supplies standard balloons; for nonstandard parts, follow the general rules and name only what
  the user needs.
- Modal dialog box on screen: end each unavailable item's balloon with "Not available because a modal dialog box is
  on the screen."
- Icons: Apple supplies standard balloons; you may provide one for your application and its special files, but not
  for document icons. Don't say how to open icons.
- Text entry boxes: use "here" for the area; don't name it or describe standard editing (Figure 11-17).

## What still holds

- A writer owns every word on screen and in help, not only the manual.
- User terms over developer terms: no jargon, no programming or file-type words in the interface.
- Click a thing, not "click on"; "click" or "drag", never "click and drag".
- Labels are specific and clear; never trade clarity for space.
- Alerts say what happened, why, and what to do, descriptively, in the user's words.
- Help sits in the working context and answers procedural, descriptive and troubleshooting questions; task-based, not
  feature lists.
- Tooltip wording: short, active, starts with a verb, does not repeat the visible name, one way only, different text
  per state, and a disabled control says why it is unavailable.
- Not taken: book title capitalization (this system uses sentence case), Balloon Help's on/off switch and 255
  character limit, Finder type codes and the Apple-supplied balloon catalogue.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1992-language-01 | Use language clearly, consistently and concisely in every part of the product. | adopt | | writing |
| 1992-language-02 | A skilled writer on the team owns both documentation and the words on screen. | adopt | | writing |
| 1992-language-03 | Follow one house style guide for terms, capitalization, spelling and hyphenation. | adopt | The writing page is the house style. | writing |
| 1992-language-04 | Where references conflict, Chicago wins on usage and American Heritage on spelling. | adapt | The writing page decides; British spelling in guide prose only where the system already uses it. | writing |
| 1992-language-05 | Use the users' terms, consistent across products, not the developer's. | adopt | | writing |
| 1992-language-06 | No technical jargon or computer science terms; never programming terms in menus, dialogs or help. | adopt | | writing |
| 1992-language-07 | Don't show file type codes; use the Kind names users see (Table 11-1 translations). | adapt | Name things by what the person knows them as; Table 11-1's Mac terms themselves are period detail. | writing |
| 1992-language-08 | The user clicks an object, not "clicks on" it; "click in a window" is fine. | adopt | | writing |
| 1992-language-09 | Don't write "click and drag"; write click or drag. | adopt | | writing |
| 1992-language-10 | The user clicks a checkbox, not "checks" it. | adapt | Write "select" or "turn on" for a checkbox, matching the current HIG's device-neutral verbs: reference/apple-foundations/writing.md. | writing, checkbox-radio |
| 1992-language-11 | A checked checkbox shows an x; an unchecked one is empty. | leave | superseded by the current HIG: reference/components/checkbox-radio.md; a checkmark glyph. | checkbox-radio |
| 1992-language-12 | Say document, not file, in user-facing text; file is a technical term. | adapt | Use the name of the thing in the app (project, report); "file" only for real files. | writing |
| 1992-language-13 | Call a partial window a utility window or palette, never windoid or floating window. | adapt | Use the system's own names (panel, side pane, popover) consistently. | writing, panel |
| 1992-language-14 | Make labels easy to understand, in the user's language. | adopt | | writing |
| 1992-language-15 | Menu items, checkboxes, radio buttons and push buttons use book title capitalization (caps/lowercase). | leave | superseded by the current HIG: reference/apple-foundations/writing.md; this system uses sentence case everywhere. | writing |
| 1992-language-16 | A menu's title fits all its items; no editing commands in a Font menu. | adopt | | menu |
| 1992-language-17 | Menu titles are singular unless that makes no sense, and consistent in number across the bar. | adopt | | menu, writing |
| 1992-language-18 | Use the standard menu titles (File, Edit, Font) for standard menus. | adopt | Desktop apps keep the platform's standard menus. | menu |
| 1992-language-19 | Name buttons, checkboxes and radio buttons specifically and concisely; never sacrifice clarity for space. | adopt | | button, writing |
| 1992-language-20 | Alert and dialog text must make the situation clear without you there to explain. | adopt | | writing, popover-dialog |
| 1992-language-21 | Messages are descriptive, not evaluative; imagine how the user will feel. | adopt | No blame, no "illegal" or "invalid" judgement words. | writing |
| 1992-language-22 | An alert says what went wrong, why, and what the user can do, in the user's vocabulary. | adopt | Errors say what happened and what to do. | writing |
| 1992-language-23 | No colon after an introductory phrase that the list items complete. | adopt | | writing |
| 1992-language-24 | Use a colon after an introduction containing "as follows" or "the following". | adopt | | writing |
| 1992-language-25 | Documentation is part of the interface and gets the same care. | adopt | | writing |
| 1992-language-26 | Tailor documentation to the audience; give beginners and experts different kinds. | adopt | | writing |
| 1992-language-27 | Plan a learning path: set up, learn with an interactive tutorial, then task instructions, troubleshooting and advanced features. | adopt | | writing |
| 1992-language-28 | Write task-oriented documentation, not a list of everything the application can do. | adopt | | writing |
| 1992-language-29 | Define technical terms at first use; add a glossary when there are many. | adopt | | writing |
| 1992-language-30 | Terms on screen match the documentation exactly. | adopt | | writing |
| 1992-language-31 | Translate all documentation and help when localizing. | adopt | | writing |
| 1992-language-32 | Documentation cannot fix a hard interface; fix the interface. | adopt | | principles |
| 1992-language-33 | Put help in the Help menu. | adapt | A Help item in the app menu or top bar on desktop; a help link on a site. | menu, top-bar |
| 1992-language-34 | Concurrent help: show it in the working context; don't hide the work or switch the user to another application or mode. | adopt | Help opens in a side pane or popover beside the work, not a separate page that replaces it. | panel, popover-dialog |
| 1992-language-35 | Offer several levels of help (Tutorial, Help, Shortcuts). | adopt | | writing |
| 1992-language-36 | Help answers procedural, descriptive and troubleshooting questions; showing how to do work is its core. | adopt | | writing |
| 1992-language-37 | Find users' real questions by involving users in design. | adopt | | principles |
| 1992-language-38 | Keep the help system simple; no help that needs its own lengthy instructions. | adopt | | writing |
| 1992-language-39 | Help acts as an interactive coach that uses the user's context and may use animation or movies. | adopt | Animation follows the motion page and reduced motion. | writing, motion |
| 1992-language-40 | A balloon appears while the pointer is over an item and disappears when it leaves; Balloon Help is turned on by the user. | adapt | A tooltip shows on hover and keyboard focus after a delay, with no global on switch: reference/apple-foundations/offering-help.md. | tooltip |
| 1992-language-41 | Help balloons remain available while a modal dialog box is open. | adopt | Tooltips work inside dialogs. | tooltip |
| 1992-language-42 | Give balloons to elements that may confuse a new user or help an expert, especially nonstandard ones and unfamiliar terms. | adopt | | tooltip |
| 1992-language-43 | Balloons are short; no long instructions or numbered steps; say what the object does. | adopt | | tooltip |
| 1992-language-44 | Don't name an object already named on screen; how to use it matters more. Name tools and unlabeled icons. | adopt | An icon-only button's tooltip names it. | tooltip, icons |
| 1992-language-45 | Separate balloons for each state of an item, with parallel wording. | adopt | | tooltip |
| 1992-language-46 | A special balloon explains a hard-to-figure situation, such as a command dimmed by a preference. | adopt | A disabled control's tooltip says why. | tooltip |
| 1992-language-47 | One balloon may describe a whole group of related controls. | adopt | | tooltip |
| 1992-language-48 | Up to 255 characters; aim for about 180 in English to allow for translation. | leave | superseded by the current HIG: reference/apple-foundations/offering-help.md; 60 to 75 characters at most. | tooltip |
| 1992-language-49 | Use active voice ("To resize the window, drag this box"). | adopt | | writing, tooltip |
| 1992-language-50 | Sentence fragments without a subject are fine; put what the user most wants to know first ("Saves changes to the active document"). | adopt | | tooltip |
| 1992-language-51 | Define an unfamiliar word with other words ("Cancels your last action", not "Undoes your last action"). | adopt | | tooltip, writing |
| 1992-language-52 | Describe only the simplest way to do something. | adopt | | tooltip |
| 1992-language-53 | An occasional hint for a discoverable feature goes on its own last line; be selective. | adapt | No hints in tooltips; the current HIG limits a tooltip to the control itself: reference/apple-foundations/offering-help.md. | tooltip |
| 1992-language-54 | Use the same wording pattern in similar balloons. | adopt | | tooltip |
| 1992-language-55 | Button balloon: "To [perform action], click this button." | adapt | A verb-first fragment ("Restore default settings"): reference/apple-foundations/offering-help.md. | tooltip |
| 1992-language-56 | Menu title balloon: give the title, then the kinds of commands in it. | adopt | Needed only where the menu button is an icon. | tooltip, menu |
| 1992-language-57 | Pop-up menu balloon: say what to do with the menu, without naming it. | adopt | | tooltip, select |
| 1992-language-58 | Menu item balloon: don't name the item; start with a verb; a separate balloon for the dimmed state. | adopt | | tooltip, menu |
| 1992-language-59 | For a menu item that opens a dialog, say what it accomplishes, not that a dialog appears. | adopt | | tooltip |
| 1992-language-60 | Radio button balloons per state: selected (verb, then "selected"), unselected ("To ..., click this button"), unavailable (verb fragment, then why not available). | adapt | Verb-first fragments in every state; the unavailable one ends with the reason ("Not available because no objects are selected"). | tooltip |
| 1992-language-61 | Checkbox balloon: current state, what the option does and how to toggle it; phrasing carries the state ("To turn on text smoothing ..."). | adapt | A verb fragment naming the result ("Turn on text smoothing"); state is shown by the control itself. | tooltip |
| 1992-language-62 | An unavailable checkbox's balloon says what it does, then why it is unavailable. | adopt | | tooltip |
| 1992-language-63 | One balloon for a group says what the options do, how to use them and how to tell which is selected. | adopt | | tooltip |
| 1992-language-64 | Palette tool balloon: name the tool, then one or two likely uses; no list of modifier tricks. | adopt | | tooltip |
| 1992-language-65 | Window parts use the standard balloons; name only the parts the user needs. | leave | outside the desktop-only scope; OS-supplied window chrome help. | tooltip |
| 1992-language-66 | With a modal dialog open, unavailable items' balloons end "Not available because a modal dialog box is on the screen." | adapt | Behind a dialog nothing is reachable; the scrim says it. No tooltip behind a dialog. | popover-dialog |
| 1992-language-67 | Provide balloons for your application and its special files, not for document icons; don't explain how to open icons. | leave | outside the desktop-only scope; Finder icons. | tooltip |
| 1992-language-68 | Text entry box balloon: use "here"; don't name the area or explain standard editing. | adapt | Use the field's label and hint text instead of a tooltip; never explain standard editing. | text-field |
