---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
---

# Apple's desktop interface guides, read in full

Four editions of Apple's desktop interface guidelines, from the archive of UI style guides at
https://aresluna.org/ui-style-guides/ ('Macintosh' and 'Mac' sections), read in full from their PDFs. There is one guide
note per document: what the document is, its front matter, preface or glossary, and a table of the whole book giving
the note for each chapter. There is also one note per chapter or group of chapters. In all: 43 notes and 3,677 practices (2,273 adopt, 867 adapt, 537 leave).

The notes take the principles and interaction rules that still hold for desktop apps and sites. They don't take the
period's visual style. Where a note and the current HIG notes in `reference/apple-foundations/` (or
`reference/components/` and `reference/patterns/`) differ, the current note wins. The row says so and names that note.

## Documents

| Document | PDF | PDF pages | Read | Not noted (navigation aids) | Chapter headings | Notes |
|---|---|---|---|---|---|---|
| Human Interface Guidelines: The Apple Desktop Interface (1987) | https://aresluna.org/ui-style-guides/Apple%20historic/Apple%20Human%20Interface%20Guidelines%20-%20The%20Apple%20Desktop%20Interface%20%281987%29.pdf | 164 | 1-10, 13-150 | 11-12 list of figures and tables; 151-164 index | 7 | 7 |
| Macintosh Human Interface Guidelines (1992) | https://aresluna.org/ui-style-guides/Apple%20historic/Macintosh%20Human%20Interface%20Guidelines%20%281992%29.pdf | 410 | 1-396 | 397-410 index | 16 | 14 |
| Apple Human Interface Guidelines (2009) | https://aresluna.org/ui-style-guides/Apple%20Mac/Apple%20Human%20Interface%20Guidelines%20%282009%29.pdf | 398 | 1-10, 19-386 | 11-18 list of figures and tables; 387-398 index | 20 | 12 |
| OS X Human Interface Guidelines (2014) | https://aresluna.org/ui-style-guides/Apple%20Mac/OS%20X%20Human%20Interface%20Guidelines%20%282014%29.pdf | 339 | 1-339 | none | 75 | 10 |

Chapter headings are the ones `check.py` reads from each PDF. For 2009 and 2014 they come from the PDF outline: every
top-level entry, with each Part replaced by its chapters. For 1987 and 1992, which have no outline, they come from the
contents pages. Contents, lists of figures and tables, and indexes are navigation aids, not chapters.

## How each document was read

- The PDF was downloaded from the archive and its text extracted with `pdftotext`. The text was cut into one file per
  group of chapters, with a marker before every PDF page. Each file was read line by line, every page, and its notes
  were written from the whole text.
- Blank pages are named in the notes. Figures are pictures with no text layer. Every figure or table that could hold
  values the text does not give was rendered as a page image and read from it, and its values are in the note. A
  figure that prints no values is named in its note as printing none. These were read from images:
  - 1987: Figures 2-6 and 2-8 and Table 2-1 (menus and pointers), Figures 3-22, 3-28, 3-36 and 3-38 to 3-40 (the
    standard menus and the font sizes), Figure 3-51 (the arrow keys) and Table 3-1 (pointers);
  - 1992: Figure 6-21 (dialog spacing: 13 and 23 pixels), Table 8-2 (flag colours and the patterns that replace them)
    and Figures 8-47 to 8-49, Figures 4-3, 4-64, 4-65 and 4-85 (menu bar, alert placement, the Size menu), and
    Figures 5-16 and 5-17 (window placement);
  - 2009: Appendix A's shortcut table (modifier keys and the reserved mark), the "required" checkmarks in the Menus
    chapter, Figure 7-2, Figures 14-3 and 14-4, Figures 15-31, 15-32, 15-37, 15-53, 15-54, 15-76, 15-85 and 15-86,
    and Figures 16-7, 16-8, 16-12 and 16-17 to 16-26 (control and grouping layout);
  - 2014: Table 68-3 (shortcut modifier keys and the reserved mark) and Table 69-1 (each pointer picture, described in
    words beside its name and meaning).
  The 2009 key tables in User Input and the 2014 menu tables were checked against images too. They spell their keys
  out in words and needed no change.
- The 1987 edition is an OCR of a scanned book. OCR slips are corrected where a note quotes the text. The OCR inside
  the 1987 figures is garbled, so those figures were read from page images, as listed above.

## Each note

Front matter: `title`, `document`, `source` (the PDF URL), `pdf_pages`, `printed_pages`, `chapters` (the exact
headings it covers), `read: in full`, `guide_pages`. Sections: Chapter structure; Rules, with a `###` heading for each
chapter and the book's own section headings under it, keeping every value the book gives; What still holds; For this
system.

**For this system** has one row per practice: `| ID | Practice | Verdict | How, or why left | Guide page |`. The ID is
the note's file stem and a number. Verdict is adopt (the default), adapt (How says how) or leave. A leave starts with
one of two kinds of reason:

- one of BRIEF.md's allowed reasons. "Outside the desktop-only scope" here covers hardware and the parts the operating
  system draws or runs for every app (floppy disks, the Chooser, window frames, window activation and placement,
  Dashboard, Game Center), which the system's own components never draw;
- `superseded by the current HIG: reference/<folder>/<note>.md`, naming the current note whose rule differs and wins.
  Most leaves for the period's look (bitmaps, gray patterns, pinstripes, brushed metal, Aqua gel) are of this kind.

Guide page holds the `ia.py` ids of the pages that own the practice. A leave that no page owns has `-`.

## Where to start, by topic

| Topic | Notes, newest first |
|---|---|
| Principles and feedback | [2014-design-strategies.md](2014-design-strategies.md), [2014-ui-design-basics.md](2014-ui-design-basics.md), [2009-design-fundamentals.md](2009-design-fundamentals.md), [1992-principles.md](1992-principles.md), [1987-philosophy.md](1987-philosophy.md) |
| Windows, toolbars and sidebars | [2014-windows.md](2014-windows.md), [2009-windows.md](2009-windows.md), [1992-windows.md](1992-windows.md), [1987-windows-and-dialogs.md](1987-windows-and-dialogs.md) |
| Panels, dialogs and alerts | [2014-panels-dialogs-alerts.md](2014-panels-dialogs-alerts.md), [2009-panels-and-dialogs.md](2009-panels-and-dialogs.md), [1992-dialog-boxes.md](1992-dialog-boxes.md), [1987-windows-and-dialogs.md](1987-windows-and-dialogs.md) |
| Menus | [2014-menus.md](2014-menus.md), [2009-menus.md](2009-menus.md), [1992-menus.md](1992-menus.md), [1992-standard-menus.md](1992-standard-menus.md), [1987-menus.md](1987-menus.md) |
| Controls | [2014-controls-and-views.md](2014-controls-and-views.md), [2009-controls.md](2009-controls.md), [2009-indicators-text-view-controls.md](2009-indicators-text-view-controls.md), [1992-controls.md](1992-controls.md) |
| Keyboard, selection and editing | [2014-drag-keyboard-pointers.md](2014-drag-keyboard-pointers.md), [2009-keyboard-shortcuts.md](2009-keyboard-shortcuts.md), [2009-user-input.md](2009-user-input.md), [1992-behaviors.md](1992-behaviors.md), [1987-input-and-editing.md](1987-input-and-editing.md) |
| Layout and spacing values | [2009-layout.md](2009-layout.md) |
| Language and labels | [2014-ui-design-basics.md](2014-ui-design-basics.md) (Terminology and Wording), [1992-language.md](1992-language.md) |
| Text, icons and colour | [2014-icons-and-images.md](2014-icons-and-images.md), [2009-text-icons-pointers.md](2009-text-icons-pointers.md), [1992-icons.md](1992-icons.md), [1992-color.md](1992-color.md) |
| A review checklist | [1992-appendices.md](1992-appendices.md) (Appendix C, every question) |
| OS services | [2014-technologies.md](2014-technologies.md), [2009-macos-experience.md](2009-macos-experience.md) |

## Notes

The guide notes are [1987.md](1987.md), [1992.md](1992.md), [2009.md](2009.md) and [2014.md](2014.md).

### 1987

| Note | Chapters | PDF pages | Adopt | Adapt | Leave |
|---|---|---|---|---|---|
| [1987-appendices.md](1987-appendices.md) | The Roots of the Apple Desktop Interface, Software for International Markets, Recommended Reading | 137-150 | 20 | 4 | 3 |
| [1987-elements.md](1987-elements.md) | Elements of the Desktop Interface | 33-52 | 60 | 19 | 14 |
| [1987-input-and-editing.md](1987-input-and-editing.md) | Specifications | 107-136 | 69 | 20 | 13 |
| [1987-menus.md](1987-menus.md) | Specifications | 79-106 | 55 | 17 | 25 |
| [1987-philosophy.md](1987-philosophy.md) | Philosophy | 15-32 | 66 | 8 | 2 |
| [1987-windows-and-dialogs.md](1987-windows-and-dialogs.md) | Specifications | 53-78 | 45 | 28 | 21 |
| [1987.md](1987.md) | Foreword | 1-10, 13-14 | 6 | 0 | 1 |

### 1992

| Note | Chapters | PDF pages | Adopt | Adapt | Leave |
|---|---|---|---|---|---|
| [1992-appendices.md](1992-appendices.md) | Resources, Bibliography, Checklist | 351, 353-386 | 106 | 29 | 30 |
| [1992-behaviors.md](1992-behaviors.md) | Behaviors | 291-328 | 73 | 23 | 8 |
| [1992-color.md](1992-color.md) | Color | 281-290 | 20 | 11 | 6 |
| [1992-controls.md](1992-controls.md) | Controls | 227-246 | 66 | 10 | 6 |
| [1992-design-considerations.md](1992-design-considerations.md) | General Design Considerations | 39-56 | 35 | 13 | 7 |
| [1992-development-process.md](1992-development-process.md) | Human Interface Design and the Development Process | 57-72 | 27 | 4 | 1 |
| [1992-dialog-boxes.md](1992-dialog-boxes.md) | Dialog Boxes | 199-226 | 50 | 35 | 15 |
| [1992-icons.md](1992-icons.md) | Icons | 247-280 | 36 | 10 | 14 |
| [1992-language.md](1992-language.md) | Language | 329-352 | 50 | 13 | 5 |
| [1992-menus.md](1992-menus.md) | Menus | 73-121 | 76 | 21 | 14 |
| [1992-principles.md](1992-principles.md) | Human Interface Principles | 27-38 | 45 | 7 | 2 |
| [1992-standard-menus.md](1992-standard-menus.md) | Menus | 122-154 | 53 | 21 | 15 |
| [1992-windows.md](1992-windows.md) | Windows | 155-198 | 42 | 30 | 31 |
| [1992.md](1992.md) | About This Book, Glossary | 1-26, 387-396 | 40 | 17 | 7 |

### 2009

| Note | Chapters | PDF pages | Adopt | Adapt | Leave |
|---|---|---|---|---|---|
| [2009-controls.md](2009-controls.md) | Controls | 255-310 | 70 | 60 | 19 |
| [2009-design-fundamentals.md](2009-design-fundamentals.md) | The Design Process, Characteristics of Great Software, Human Interface Design, Prioritizing Design Decisions | 23-58 | 121 | 11 | 12 |
| [2009-indicators-text-view-controls.md](2009-indicators-text-view-controls.md) | Controls | 310-346 | 68 | 40 | 15 |
| [2009-keyboard-shortcuts.md](2009-keyboard-shortcuts.md) | Appendix A: Keyboard Shortcuts Quick Reference | 367-374 | 14 | 13 | 13 |
| [2009-layout.md](2009-layout.md) | Layout Guidelines | 347-366 | 30 | 29 | 2 |
| [2009-macos-experience.md](2009-macos-experience.md) | The Mac OS X Environment, Using Mac OS X Technologies, Software Installation and Software Updates | 59-94 | 72 | 20 | 29 |
| [2009-menus.md](2009-menus.md) | Menus | 165-190 | 72 | 22 | 9 |
| [2009-panels-and-dialogs.md](2009-panels-and-dialogs.md) | Windows | 227-254 | 54 | 38 | 21 |
| [2009-text-icons-pointers.md](2009-text-icons-pointers.md) | Text, Icons, Pointers | 129-164 | 54 | 28 | 18 |
| [2009-user-input.md](2009-user-input.md) | User Input, Drag and Drop | 95-128 | 88 | 26 | 8 |
| [2009-windows.md](2009-windows.md) | Windows | 191-227 | 42 | 43 | 26 |
| [2009.md](2009.md) | Introduction, Glossary, Revision History | 1-10, 19-22, 375-386 | 58 | 24 | 15 |

### 2014

| Note | Chapters | PDF pages | Adopt | Adapt | Leave |
|---|---|---|---|---|---|
| [2014-controls-and-views.md](2014-controls-and-views.md) | About Controls and Views, Buttons, Menu Controls, Selection Controls, Indicator Controls, Text Controls, Content Views, Infrequently Used Controls | 175-233 | 94 | 38 | 17 |
| [2014-design-strategies.md](2014-design-strategies.md) | Design Principles, User-Centered Design | 60-69 | 29 | 1 | 0 |
| [2014-drag-keyboard-pointers.md](2014-drag-keyboard-pointers.md) | Drag and Drop, Keyboard Shortcuts, Pointers | 289-310 | 35 | 14 | 4 |
| [2014-icons-and-images.md](2014-icons-and-images.md) | App Icon Gallery, Designing App Icons, Toolbar Items, Sidebar Icons, System-Provided Images | 311-337 | 27 | 7 | 14 |
| [2014-menus.md](2014-menus.md) | About Menus, Naming Menus and Items, Grouping Menu Items, Changing a Menu’s Items, Icons and Symbols in Menus, Menu Bar Menus, Hierarchical Menus, Contextual Menus, Dock Menus | 70-112 | 70 | 22 | 9 |
| [2014-panels-dialogs-alerts.md](2014-panels-dialogs-alerts.md) | Panels, Dialogs, Alerts | 145-174 | 60 | 25 | 14 |
| [2014-technologies.md](2014-technologies.md) | App Extensions, Notification Center, iCloud, Mission Control, Auto Save and Versions, The Finder, The Dock, Game Center, In-App Purchase, Accessing User Data, Preferences, VoiceOver and Accessibility, Colors and Fonts Windows, Printing, User Assistance, Dashboard, Gatekeeper, Security, The Multiuser Environment, Spotlight, Automator, Services, Sharing | 234-288 | 53 | 20 | 21 |
| [2014-ui-design-basics.md](2014-ui-design-basics.md) | Designing for Yosemite, App Styles and Anatomy, Starting and Stopping, Modality, Interoperability, Feedback and Assistance, Interaction and Input, Animation, Branding, Color and Typography, Icons and Graphics, Terminology and Wording, Integrating with OS X | 11-59 | 79 | 13 | 19 |
| [2014-windows.md](2014-windows.md) | About Windows, Opening Windows, Naming Windows, Scrolling Windows, Searching In a Window, Full-Screen Windows, Toolbars, Source Lists (Sidebars) | 113-144 | 42 | 33 | 12 |
| [2014.md](2014.md) | Revision History | 1-10, 338-339 | 1 | 0 | 0 |

## Check

Run from the repository root: `python3 -I design/guide/reference/apple-desktop/check.py`. It downloads each PDF from the archive, keeping a cached copy that it fetches again when the archive's size or date for it changes. It reads the chapter headings from the PDF and fails when a heading has no note, when a note lists a heading its document lacks, or when a note's front matter, sections, IDs, verdicts, leave reasons or guide page ids are wrong. It needs `pdftotext` and `qpdf`.
