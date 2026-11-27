---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Microsoft Windows User Experience: Foreword"
document: windows-1999
chapters:
  - "Foreword"
  - "Introduction"
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 5-6 and 19-25 (printed pages unnumbered for the Foreword, xvii-xix for the Introduction); Contents read from PDF pages 7-18
read: in full
---

# Foreword and Introduction (Windows 1999)

## What it covers
The Foreword says the book is about the whole user experience of a Windows application, not only its interface. The Introduction says who the book is for, how to use it, how to apply the guidelines and which typographic conventions it uses. This note also lists every part and chapter of the book, taken from the Contents pages, so page writers know where each topic sits. The book is "Microsoft Windows User Experience: Official Guidelines for User Interface Developers and Designers" (Microsoft Press, 1999, ISBN 0-7356-0566-1).

Book layout (from the Contents, printed page numbers in brackets):
- **Introduction** (xvii): How to Use This Book, How to Apply These Guidelines, Conventions Used in This Book.
- **Part 1, Fundamentals of Designing User Interaction**
  - Chapter 1 Getting Started (3): What's New; The Importance of a Well-Designed Interface; The Need for Improved Simplicity; Key Areas for Improvement (setup and uninstall, file system, GUI overload, missed opportunities); Checklist for a Good Interface.
  - Chapter 2 Design Principles and Methodology (25): user-centered design principles (user in control, directness, consistency, forgiveness, feedback, aesthetics, simplicity); design methodology (balanced team, design cycle, usability assessment); understanding users; design tradeoffs.
  - Chapter 3 Basic Concepts (41): data-centered design; objects as metaphor (characteristics, relationships, composition, persistence); putting theory into practice.
  - Chapter 4 The Windows Environment (47): desktop, taskbar (Start button, Quick Launch bar, window buttons, status notification area), icons, windows.
  - Chapter 5 Input Basics (55): mouse input (pointers, actions); keyboard input (text keys, access keys, mode keys, shortcut keys).
  - Chapter 6 General Interaction Techniques (65): navigation; selection; common conventions for supporting operations; viewing, editing, transfer and creation operations; record processing.
- **Part 2, Windows Interface Components**
  - Chapter 7 Windows (117): common types of windows; primary window components (frames, title bars, title bar icons, title text, title bar buttons); basic window operations (activating, opening and closing, moving, resizing, scrolling, splitting).
  - Chapter 8 Menus, Controls, and Toolbars (139): menus (menu bar and drop-down menus, common drop-down menus, shortcut menus, cascading menus, menu titles, items, text); controls (buttons, list boxes, text fields, other general controls); toolbars and status bars.
  - Chapter 9 Secondary Windows (207): characteristics; property sheets and inspectors; dialog boxes (title bar text, commands, layout, common dialog box interfaces); palette windows; message boxes; pop-up windows.
- **Part 3, Design Specifications and Guidelines**
  - Chapter 10 Window Management (253): selecting a model; single-document window interface; workbooks; Web-application interface; projects; multiple-document interface.
  - Chapter 11 Integrating with the System (271): file system; registry (file types, icons, commands, New command, printing, InfoTips and more); installation; system settings and notifications; shell integration (taskbar, Control Panel, Recycle Bin, Active Desktop, folder Web views, themes, system sounds, desktop toolbars, full-screen display, folder metaphor); network computing; hardware devices; multiple monitors; Plug and Play.
  - Chapter 12 Working with OLE Embedded and Linked Objects (319): interaction model; creating, displaying, selecting and activating objects; visual editing; editing linked objects; properties; converting types; handles; messages.
  - Chapter 13 User Assistance (371): road map; contextual help (context-sensitive help, ToolTips, status bar messages, Help command button); procedural, reference and conceptual help; HTML Help (viewer, toolbar, navigation pane, topics pane, topic features); wizards (design and text guidelines).
  - Chapter 14 Visual Design (409): visual communication (colour, fonts, dimensionality); design of visual elements (border styles, visual states for controls); user interface text (font and size, writing interface text, title bars); layout (size, spacing and positioning, grouping, alignment, required and optional input, preview and sample boxes); graphic images (icon design, toolbar button images, common toolbar buttons, pointers); selection appearance; transfer, open and link appearance; animation.
  - Chapter 15 Special Design Considerations (477): sound; accessibility (disabilities, aids, screen-review utilities, point of focus, timing and navigation, colour, scalability, keyboard and mouse, accessible HTML, documentation and support, usability testing); localization (text, layout, graphics, keyboards, character sets, formats, access keys, unsupported features).
- **Part 4, Appendixes and References**: Appendix A Mouse Interface Summary (513: unmodified actions, SHIFT-modified, CTRL-modified); Appendix B Keyboard Interface Summary (521: navigation keys, shortcut keys, Windows keys, accessibility keys, access key assignments); Glossary (527); Bibliography (539); Index (543).

## Principles
- Making a great Windows application is about the user experience, the end-to-end relationship the user has with the application, not only the user interface.
- Sometimes the best user experience is no user interface at all.
- Windows is a platform; the applications make it valuable, so applications and Windows must treat the shared users together.
- Guidelines promote visual and functional consistency within and across the operating system, so users can transfer skills from one task to the next and learn new tasks more easily.
- Following the guidelines does not guarantee usability; they must be combined with design principles, task analysis, prototyping and usability evaluation.
- A user builds up expectations about how an interface works; inconsistencies confuse the user and add complexity.

## Rules and values
### Foreword
- Unnecessary or unintelligible error messages, terrible installation procedures, lack of foresight about what might cause problems or confusion, being unable to complete a task, being unable to find a command, and Help that does not help are named as the user's pain and a joint responsibility.
- Delivering a great user experience takes work, testing and a real desire to connect with users.
- The role asked of the reader: read the book, look at the application with a critical eye, listen hard to what customers want to accomplish and what keeps them from it.

### Introduction
- The book covers: new design features and issues; basic design principles and process; interface elements (what they are, when and how to use them); design details (style); additional information (glossary, quick reference, bibliography).
- Chapter 1 holds a summary of the most important information; it is the one chapter to read if reading only one.
- The book focuses on the design and elements of the interface; it does not generally cover technical implementation or APIs.

### How to Apply These Guidelines
- Adopting all guidelines is encouraged, but an application may adopt only the ones that suit it.
- Guidelines may be extended, provided this is done in the spirit of the principles they are based on.
- Maintain a reasonable level of consistency with the visual and behavioural aspects of the Windows interface.
- In general, avoid adding new elements or behaviours unless the interface does not otherwise support them.
- More importantly, avoid changing an existing behaviour of common elements.
- These guidelines supersede those for Windows 95 and earlier, and apply to Windows 98, Windows 2000 Professional and Windows 2000 Server. They have no direct relationship to guidelines for other operating systems.

### Conventions Used in This Book
| Convention | Indicates |
|---|---|
| Reference icon | A reference to related topics in this book or other resources |
| Note icon | Additional or special information about the topic |
| SMALL CAPITAL LETTERS | Names of keys on the keyboard, for example SHIFT, CTRL, ALT |
| KEY+KEY | Key combinations where the user holds one key then presses another, for example CTRL+P or ALT+F4 |
| Italic text | New terms and variable expressions such as parameters |
| Bold text | Win32 API keywords, registry key entries and user interface elements |
| Registry text | Examples of registry entries |
| [ ] | Optional information |

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-00-01 | Design the whole user experience, not only the interface: installation, errors, finding commands and Help are all part of it. | adopt | | principles |
| w99-00-02 | Sometimes the best user experience is no user interface at all; remove interface that does not serve the task. | adopt | | principles |
| w99-00-03 | Adopt the guidelines that suit the application; extend them only in the spirit of their principles. | adopt | | principles |
| w99-00-04 | Keep a reasonable level of visual and behavioural consistency with the host environment. | adapt | The host is the Apple desktop and the web at 1440 px; match platform conventions, taken from the Apple notes first. | principles, interaction |
| w99-00-05 | Avoid adding new elements or behaviours unless the interface cannot otherwise support them. | adopt | | principles |
| w99-00-06 | Never change an existing behaviour of a common element. | adopt | | principles, interaction |
| w99-00-07 | Following guidelines does not guarantee usability; combine them with principles, task analysis, prototyping and usability evaluation. | adopt | | principles |
| w99-00-08 | Guidelines supersede the earlier Windows 95 set and apply to Windows 98 and 2000 only. | leave | outside the desktop-only scope: names the operating-system versions the guide targets; a design system does not define OS version support. | - |
| w99-00-09 | Reader's role: look at the application with a critical eye and listen to what keeps customers from their goals. | adopt | | principles |
