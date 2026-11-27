---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: GNOME Human Interface Guidelines 3.0: Usability Principles
document: gnome-3-0
chapters:
  - Usability Principles
source: https://aresluna.org/ui-style-guides/GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html
pages: 10
read: in full
---

# Usability Principles (GNOME HIG 3.0)

## What it covers
The basic principles behind the technical guidelines, said to matter for all application development. Nine sections in order: Design for People, Don't Limit Your User Base (accessibility, internationalization and localization), Create a Match Between Your Application and the Real World, Make Your Application Consistent, Keep the User Informed, Keep It Simple and Pretty, Put the User in Control, Forgive the User, Provide Direct Manipulation.

## Principles
- Know who the users are and what you want to enable them to do.
- Do not limit the user base: serve users with disabilities and users of other languages.
- Use the user's words and real-world metaphors, neither too literally nor stretched.
- Be consistent with the application itself and with other applications; incomplete consistency is worse than none.
- Always keep the user informed with accurate, timely feedback.
- Show only useful, relevant elements; keep the interface simple and pleasing.
- The user is always in control; avoid modes; avoid too much configuration.
- Forgive the user: allow quick undo; the user's work is sacrosanct.
- Let users act on objects directly.

## Rules and values
### Design for People
- First establish who the users are and what the application should enable them to do (examples: engineers making diagrams, administrators configuring a web server, school students learning maths).
- Know the audience, their goals and the tasks needed to reach them; design methods from professional interaction designers help (see the Bibliography).
- Most methods come down to understanding users, understanding the tasks to support, and finding ways to support those tasks.

### Don't Limit Your User Base
- An application for a group (engineers, children, administrators) must work for all of that group, including people with disabilities and native speakers of other languages.

#### 1.2.1. Accessibility
- Do not rely only on colour-coding to tell types of information apart (colour-blind users).
- Do not rely on sounds for critical information (users with hearing impairments).
- Provide keyboard equivalents for commands (users with limited movement).
- The software should work with voice interfaces, screen readers (example: Gnopernicus), alternate input devices and other assistive technologies. The standard GNOME libraries (ATK and GAIL) do most of this work.

#### 1.2.2. Internationalization and Localization
- Internationalization (i18n) is designing software to work in different language environments; localization (l10n) is translating messages, labels and other interface elements.
- Use the standard APIs for displaying text and messages so others can localize the application.
- Be sensitive to cultural and political connotations of icons, sounds and colours.
- Avoid: pictures of flags or money; maps showing political boundaries or contentious place names; lists of countries or cities in non-alphabetical order (unless the context requires it); icons depicting animals; icons depicting only hands or feet.

### Create a Match Between Your Application and the Real World
- Use words, phrases and concepts familiar to the user, not terms from the underlying system (example: a medical application says "patient chart", not "patient database record").
- Use metaphors from the outside world (a file folder image suggests a container for documents; a waste basket suggests a container for discarded items).
- Do not take a metaphor too literally (a folder's capacity is not limited to a few documents).
- Do not extend a metaphor beyond its reasonable use (a waste basket only holds discarded files; do not use it to eject a disk).

### Make Your Application Consistent
- Be consistent with the application itself and with other applications, in appearance and behaviour. It is one of the most important principles.
- Where this document gives no guideline, follow other applications' conventions.
- Consistency lets users apply existing knowledge and builds comfort and trust.
- Mis-applied or incomplete consistency is often worse than inconsistency: an Undo menu item that is always disabled reduces trust in Undo elsewhere. Either support Undo or remove the item.

### Keep the User Informed
- Let the user know what is happening, with appropriate feedback at an appropriate time; the user should never have to guess the status of the system or application.
- When the user acts, give feedback that the input was received and is being processed. Feedback can be visual, audio or both.
- For long operations, give as much feedback as possible about how long it will take.
- Helpful feedback: cursor changes, animated throbbers, progress indicators, audio feedback such as a beep, and error messages.
- Error messages use simple language, state the problem clearly, and give solutions or a way out where possible.
- Feedback must be accurate and precise: an inaccurate determinate progress indicator, or a generic error without enough detail to diagnose, loses the user's trust.
- See Chapter 7 Feedback and Section 3.4 Alerts.

### Keep It Simple and Pretty
- Let the user concentrate on the task: show only useful, relevant information and elements; every extra element competes with the relevant ones.
- Do not clutter the interface or overload it with buttons, menu options, icons or irrelevant information. Use progressive disclosure and other techniques to limit what the user sees at a given moment.
- Present elements in an aesthetically pleasing manner; a disorganised, cluttered interface with few elements is as distracting as an organised one with too many.
- Align dialog elements cleanly; do not overuse or misuse colour or graphics. Seek a graphic designer's advice if possible.
- See Chapter 8 Visual Design and Chapter 9 Icons.

### Put the User in Control
- The user should always feel in control, able to do what they want when they want.
- Generally avoid modes; users should be able to switch between tasks (and windows) at any time. See Section 3.1.3 Modality.
- Let users tailor the environment to their preferences, but avoid too much configuration and parameters most users will not understand or find useful.
- Wherever possible inherit visual and behavioural parameters from global preferences and settings such as the current GTK+ theme.

### Forgive the User
- Allow users to quickly undo the results of their actions.
- If an action is very dangerous and cannot be undone, warn the user and ask for confirmation, but only in extreme cases; users who see such messages often start ignoring them.
- The user's work is sacrosanct: nothing the application does should lose or destroy it without explicit user action. Techniques: auto-saved backups and multiple levels of undo.

### Provide Direct Manipulation
- Wherever possible let users act on objects and data directly rather than through dialogs or explicit commands (example: drag a circle in a diagram rather than choose a Move command; attach files to a message by dragging them from the file manager onto the compose window).
- See Chapter 10 User Input.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| g30-01-01 | Establish who the users are and what they should be able to do before designing. | adopt | | principles |
| g30-01-02 | Serve everyone in the target group, including people with disabilities and other languages. | adopt | | principles, accessibility |
| g30-01-03 | Never rely on colour alone to tell information types apart. | adopt | Status always shows icon plus word plus colour. | accessibility, colour, status-label |
| g30-01-04 | Never rely on sound for critical information. | adopt | | accessibility, interaction |
| g30-01-05 | Give every command a keyboard equivalent. | adopt | | accessibility, interaction, menu |
| g30-01-06 | Work with screen readers, voice interfaces and alternate input devices. | adopt | Semantic markup, labels and roles on every control. | accessibility |
| g30-01-07 | Use the standard text APIs so the application can be localized. | adapt | Copy lives in strings, not in drawn images; layouts take longer text without breaking. | writing, layout |
| g30-01-08 | Take care with cultural and political connotations of icons, sounds and colours. | adopt | | icons, colour |
| g30-01-09 | Avoid flags, money, maps with borders, animal icons, and icons of only hands or feet. | adopt | | icons, images |
| g30-01-10 | Order lists of countries or cities alphabetically unless the context requires otherwise. | adopt | | select, data-table |
| g30-01-11 | Use the user's words and concepts, not terms from the underlying system. | adopt | | writing |
| g30-01-12 | Use real-world metaphors, neither too literally nor stretched beyond their use. | adopt | | icons, writing |
| g30-01-13 | Be consistent with the application itself and with other applications. | adopt | | principles, overview |
| g30-01-14 | Where the guide is silent, follow other applications' conventions. | adopt | | principles |
| g30-01-15 | Do not show a command that the application does not support (an always-disabled Undo). | adopt | | menu, interaction |
| g30-01-16 | Always tell the user what is happening, at the right time; never make them guess the status. | adopt | | principles, interaction, progress, messages |
| g30-01-17 | Confirm that input was received and is being processed; give audio or visual feedback. | adopt | | interaction, progress |
| g30-01-18 | For long operations, show how long it will take. | adopt | | progress |
| g30-01-19 | Feedback must be accurate and precise (an accurate determinate indicator; specific errors). | adopt | | progress, inline-message, messages |
| g30-01-20 | Error messages use simple language, state the problem and give a way forward. | adopt | | writing, inline-message, messages |
| g30-01-21 | Show only useful, relevant information and controls; do not clutter. | adopt | | principles, layout |
| g30-01-22 | Use progressive disclosure to limit what is visible at one time. | adopt | | principles, layout |
| g30-01-23 | Align dialog elements cleanly; do not overuse or misuse colour or graphics. | adopt | | spacing, colour, popover-dialog |
| g30-01-24 | The user is always in control; avoid modes and let users switch tasks and windows at any time. | adopt | | principles, interaction, popover-dialog |
| g30-01-25 | Let users tailor the environment, but avoid too much configuration. | adopt | | principles |
| g30-01-26 | Inherit visual and behavioural parameters from global preferences and the theme. | adapt | Inherit every visual value from tokens; there is no per-user theme in the guide. | colour, typography |
| g30-01-27 | Allow quick undo of actions. | adopt | | interaction, messages |
| g30-01-28 | Confirm only dangerous, non-undoable actions, and sparingly. | adopt | | popover-dialog, messages |
| g30-01-29 | Never lose the user's work without explicit user action: auto-save backups, multiple undo levels. | adopt | | interaction |
| g30-01-30 | Let users act on objects directly (drag, drop) rather than through dialogs or commands. | adopt | | interaction |
