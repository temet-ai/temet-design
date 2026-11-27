---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: The Windows Interface Guidelines for Software Design: Introduction
document: windows-1995
chapters:
  - Introduction
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 1-24 (printed pages cover, i-xx)
read: in full
---

# Introduction (Windows 1995)

## What it covers
The Introduction says what changed in the Windows 95 interface (a move from application-centred to data-centred design), who the book is for, how strictly to apply it, and which typographic conventions the book uses. It has four sections in order: What's New, How to Use This Guide, How to Apply the Guidelines, Conventions Used in This Guide. The book itself (Microsoft Press, 1995, ISBN 1-55615-679-0) has four parts and 14 chapters plus appendixes, listed in full below from the Contents pages (PDF pages 5-16).

Book structure, from the Contents:

- **Introduction**: What's New; How to Use This Guide; How to Apply the Guidelines; Conventions Used in This Guide.
- **Part I, Fundamentals of Designing User Interaction**
  - Chapter 1, Design Principles and Methodology: User-Centered Design Principles (User in Control, Directness, Consistency, Forgiveness, Feedback, Aesthetics, Simplicity); Design Methodology (A Balanced Design Team, The Design Cycle, Usability Assessment in the Design Process); Understanding Users; Design Tradeoffs.
  - Chapter 2, Basic Concepts: Data-Centered Design; Objects as Metaphor (Object Characteristics, Relationships, Composition, Persistence); Putting Theory into Practice.
  - Chapter 3, The Windows Environment: The Desktop; The Taskbar (The Start Button, Window Buttons, The Status Area); Icons; Windows.
  - Chapter 4, Input Basics: Mouse Input (Mouse Pointers, Mouse Actions); Keyboard Input (Text Keys, Access Keys, Mode Keys, Shortcut Keys); Pen Input (Pen Pointers, Pen Gestures, Pen Recognition, Ink Input, Targeting).
  - Chapter 5, General Interaction Techniques: Navigation; Selection (Selection Feedback, Scope of Selection, Hierarchical Selection, Mouse Selection, Pen Selection, Keyboard Selection, Selection Shortcuts); Common Conventions for Supporting Operations (Operations for a Multiple Selection, Default Operations and Shortcut Techniques, View Operations); Editing Operations (Editing Text, Handles, Transactions, Properties, Pen-Specific Editing Techniques); Transfer Operations (Command Method, Direct Manipulation Method, Transfer Feedback, Specialized Transfer Commands, Shortcut Keys for Transfer Operations); Creation Operations (Copy, New, Insert, Using Controls, Using Templates); Operations on Linked Objects.
- **Part II, Windows Interface Components**
  - Chapter 6, Windows: Common Types of Windows; Primary Window Components (Window Frames, Title Bars, Title Bar Icons, Title Text, Title Bar Buttons); Basic Window Operations (Activating and Deactivating, Opening and Closing, Moving, Resizing, Scrolling, Splitting).
  - Chapter 7, Menus, Controls, and Toolbars: Menus (menu bar and drop-down menus, common drop-down menus, pop-up menus, pop-up menu interaction, common pop-up menus, cascading menus, menu titles, menu items); Controls (buttons, list boxes, text fields, other general controls, pen-specific controls); Toolbars and Status Bars (interaction with controls, support for user options, controls, common toolbar buttons).
  - Chapter 8, Secondary Windows: Characteristics of Secondary Windows (appearance and behavior, placement, modeless vs. modal, default buttons, navigation, validation of input); Property Sheets and Inspectors; Dialog Boxes (commands, layout, common dialog box interfaces); Palette Windows; Message Boxes (title bar text, types, command buttons, text); Pop-up Windows.
- **Part III, Design Specifications and Guidelines**
  - Chapter 9, Window Management: Single Document Window Interface; Multiple Document Interface (opening and closing, moving and sizing, switching between MDI child windows); MDI Alternatives (Workspaces, Workbooks, Projects); Selecting a Window Model.
  - Chapter 10, Integrating with the System: The Registry (application state, path, file extensions, creation, icons, commands, printing, OLE, shell extensions, Quick View, sound events); Installation; System Naming Conventions; Taskbar Integration; Application Desktop Toolbars; Full-Screen Display; Recycle Bin Integration; Control Panel Integration; Plug and Play Support; System Settings and Notification; Modeless Interaction.
  - Chapter 11, Working with OLE Embedded and OLE Linked Objects: the interaction model; creating OLE objects; displaying, selecting and activating objects; OLE visual editing; menu, keyboard, toolbar integration; opening embedded objects; editing linked objects; accessing properties; converting types; handles; undo; messages.
  - Chapter 12, User Assistance: Contextual User Assistance (context-sensitive Help, tooltips, status bar messages, the Help command button); Task-Oriented Help; Reference Help; The Help Topics Browser; Wizards.
  - Chapter 13, Visual Design: Visual Communication (composition and organization, colour, fonts, dimensionality); Design of Visual Elements (border styles, visual states for controls); Layout (font and size, capitalization, grouping and spacing, alignment, placement); Design of Graphic Images (icons, pointers); Selection Appearance; Transfer Appearance; Open Appearance; Animation.
  - Chapter 14, Special Design Considerations: Sound; Accessibility; Internationalization; Network Computing; Record Processing; Telephony; Microsoft Exchange.
- **Part IV, Appendixes**: A Mouse Interface Summary (unmodified, SHIFT-modified, CTRL-modified actions); B Keyboard Interface Summary (navigation keys, shortcut keys, Windows keys, accessibility keys, access key assignments); C Guidelines Summary (general design, design process, input and interaction, windows, control usage, integration, user assistance, visual design, sound, accessibility, international users, network users); D Supporting Specific Versions of Microsoft Windows (Windows 3.1, Windows NT 3.51); E International Word Lists; Glossary; Bibliography; Index.

PDF pages 2, 17 and 18 are blank; PDF page 4 is the copyright page; PDF page 23 is the Part I divider.

## Principles
- The interface of a product affects how a user experiences it more than anything else; the guide promotes good interface design and visual and functional consistency within and across Windows-based applications.
- Windows is moving from an application-centred interface to a data-centred one; applications become the engines behind the objects, and users work with data without thinking about applications.
- Following the guidelines lets users transfer skills from one task to the next and learn new tasks easily.
- Following the guidelines does not guarantee usability; they must be combined with design principles, task analysis, prototyping and usability evaluation.
- A user builds up expectations about how an interface works; inconsistencies confuse the user and add unnecessary complexity.

## Rules and values
### What's New
- Adapting existing software means rethinking its basic components and the operations and properties that apply to them.
- Consider these aspects when adapting existing software: title bar text and icons; property sheets; the transfer model (including drag and drop); pop-up menus; new controls; integration with the system; the Help interface; OLE embedding and OLE linking; visual design of windows, controls and icons; window management; presentation of minimized windows.

### How to Use This Guide
- Audience: those designing and developing Windows-based software, and anyone who wants to understand the environment and its human-computer interface principles.
- Content areas: basic design principles and process; interface elements (what each component is, when and how to use it); design details (style and detail when using the elements); additional information (summary and quick reference, bibliography, a word list in many languages for localisation, a glossary).
- The guide covers the design and elements of an application's user interface; it does not generally cover technical implementation or application programming interfaces (the Win32 SDK documentation covers those).

### How to Apply the Guidelines
- Following the guidelines is encouraged; authors are free to adopt those that best suit the software.
- Extend the guidelines only in the spirit of their principles, and keep a reasonable level of consistency with the visual and behavioural aspects of the Windows interface.
- In general, avoid adding new elements or behaviours unless the interface does not otherwise support them.
- Avoid changing an existing behaviour for common elements.
- Data-centred design blurs the lines between traditional application domains, which makes inconsistencies more obvious and distracting.
- These guidelines supersede those for Windows 3.1 and all earlier releases; they apply to Windows, Windows NT Workstation and Windows NT Server, and have no direct relation to guidelines for other operating systems.
- Appendix D covers supporting both Windows 95 and Windows NT.

### Conventions Used in This Guide
| Convention | Indicates |
|---|---|
| (margin icon) | A reference to related topics in this guide or other books |
| (margin icon) | Additional or special information about the topic |
| SMALL CAPITAL LETTERS | Names of keys, for example SHIFT, CTRL, ALT |
| KEY+KEY | Key combinations to press and hold one key then press another, for example CTRL+P or ALT+F4 |
| Italic text | New terms and variable expressions such as parameters |
| Bold text | Win32 API keywords and registry key entries |
| Registry text | Examples of registry entries |
| (margin icon) | Optional information |

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-00-01 | Keep visual and functional consistency within the product and across the platform so users carry skills from task to task. | adopt | | principles, interaction |
| w95-00-02 | Adopt the guidelines that suit the software, but extend them only in their spirit and stay reasonably consistent with the platform. | adopt | | principles |
| w95-00-03 | Avoid adding new elements or behaviours unless the interface has no way to do the job. | adopt | | principles |
| w95-00-04 | Do not change the behaviour of an existing common element; inconsistency confuses users and adds complexity. | adopt | | principles, interaction |
| w95-00-05 | Treat the guidelines as tools, not a usability guarantee; pair them with task analysis, prototyping and usability evaluation. | adopt | | principles |
| w95-00-06 | Design around data (objects the user works with) rather than around applications. | adapt | Pages are organised around the object shown (a record, a report, a file) and its actions, not around a tool name. | principles, layout |
| w95-00-07 | When adapting existing software, review title bars and icons, property sheets, the transfer model, pop-up menus, new controls, system integration, Help, OLE, visual design, window management and minimised windows. | leave | outside the desktop-only scope: a migration checklist for Windows 3.1 applications; OLE, system integration and minimised windows are operating-system plumbing | - |
| w95-00-08 | Cover implementation and programming interfaces in a separate source (the Win32 SDK), not in the design guide. | leave | outside the desktop-only scope: Win32 programming interfaces | - |
| w95-00-09 | Use a fixed set of typographic conventions (small capitals for key names, KEY+KEY for combinations, italic for new terms, bold for API keywords). | adapt | Key names appear in the guide as a keycap style on the key text, combinations joined with a plus sign; no all-caps tracking. | writing, typography |
