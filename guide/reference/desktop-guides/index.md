---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
---

# Desktop interface guides from the archive, read in full

These are notes on seven desktop interface guides from the archive at https://aresluna.org/ui-style-guides/:

- NeXTSTEP User Interface Guidelines (1993)
- The Windows Interface Guidelines for Software Design (1995)
- Microsoft Windows User Experience (1999)
- the 2007 Office System user interface guidelines, which define the ribbon (2006)
- the GNOME Human Interface Guidelines in two forms: the archive's 3.0 copy (2014) and the current site
- the Java Look and Feel Design Guidelines, second edition (2001)

There is one note per chapter, and short chapters and back matter share a note. A guide page can trace each practice to the chapter that states it.

The 93 notes record 5,444 practices: 3,137 adopt, 1,580 adapt and 727 leave. Of the leaves, 59 are there because Apple says otherwise.

## How they were read

- **PDFs** (NeXTSTEP, both Windows books, Office): each was downloaded from the archive, and its text was extracted page by page with `pdftotext -layout`.
  - Three of the four are OCR of scanned books. Some pointer shapes, figure labels and underlined access-key letters did not survive. Each note marks those spots `(OCR unclear, PDF page N)`.
- **HTML guides** (GNOME 3.0, current GNOME, Java): each was crawled from its contents page, every linked page was fetched, and the pages were converted to text.
- **Reading**: every page of every document was read, in 16 slices of 23,000 to 65,000 words that each end on a chapter boundary. The exceptions are all back matter that holds no rules:
  - Back-of-book indexes were checked to be indexes, and no more.
  - The translation word lists and Java's graphics repository were extracted and sampled. Their notes give each list's scope, its languages and sample rows. These are Windows 1995 Appendix E and Java Appendixes B and C.
  - Java's no-frames contents page repeats `HIGTOC.html` and was read only in part.

No page failed to load. Pages left blank or printed as images only are named in their notes.

## What a note holds

- **Front matter:** the document, the chapter headings it covers (`chapters:`), the source URL, and the pages read.
- **What it covers.**
- **Principles.**
- **Rules and values:** one `###` per section of the chapter, in the source's order, with every value it gives (pixels, dialog units, points, timings, keys, labels, menu contents).
- **For this system:** one row per practice, each marked `adopt`, `adapt` (with how) or `leave` (with a reason).

A leave reason is one of BRIEF.md's allowed reasons, or `Apple says otherwise` citing an Apple note under `reference/apple-foundations/`, `reference/apple-desktop/`, `reference/components/` or `reference/patterns/`. Where these guides and Apple differ, Apple is followed.

## Checking the notes

Run from the repository root:

```
python3 -I design/guide/reference/desktop-guides/check.py              # notes, this index, live contents and PDFs
python3 -I design/guide/reference/desktop-guides/check.py --pdf-text   # also reads every heading in the live PDFs' text
```

It confirms that every chapter heading of each document has exactly one note, against the live source:

- For HTML guides, it fetches the contents page and lists its chapters.
- For PDFs, it asks the archive for the file and compares its size. With `--pdf-text`, it downloads each PDF and finds every heading in its text, and every chapter number and appendix letter its running heads name.

It also checks each note's front matter, its sections and its table: IDs in sequence, valid verdicts, a How for every adapt, allowed leave reasons, cited Apple notes that exist, and guide page ids that are in `ia.py`.

## Where to look, by topic

| Topic | Notes |
|---|---|
| Principles | nextstep-1993-ch02, windows-1995-ch01, windows-1999-ch01 and ch02, gnome-3-0-principles, gnome-current, java-2001-ch03 |
| Windows and panes | nextstep-1993-ch04, windows-1995-ch06 and ch09, windows-1999-ch07 and ch10, gnome-3-0-windows, gnome-current-patterns-containers, java-2001-ch07 |
| Menus | nextstep-1993-ch06, windows-1995-ch07, windows-1999-ch08, gnome-3-0-menus, gnome-current-patterns-controls, java-2001-ch09, office-2006-application-menu |
| Toolbars, ribbon and status bars | windows-1995-ch07, windows-1999-ch08, gnome-3-0-toolbars, java-2001-ch09, office-2006-ribbon, -ribbon-controls, -ribbon-resizing, -quick-access-toolbar, -contextual-tabs, -galleries, -mini-toolbar |
| Controls | nextstep-1993-ch07, windows-1995-ch07, windows-1999-ch08, gnome-3-0-controls, gnome-current-patterns-controls, java-2001-ch10, ch11 and ch12 |
| Dialogs, panels and alerts | nextstep-1993-ch05, windows-1995-ch08, windows-1999-ch09, gnome-3-0-windows, gnome-current-patterns-feedback, java-2001-ch08 |
| Keyboard and mouse | nextstep-1993-ch03, windows-1995-ch04, ch05 and appendixes, windows-1999-ch05, ch06 and appendixes, gnome-3-0-user-input, gnome-current-guidelines, gnome-current-reference, java-2001-ch06 and appendixes, office-2006-keyboard-access |
| Feedback and progress | windows-1995-ch05 and ch13, windows-1999-ch06 and ch14, gnome-3-0-feedback, gnome-current-patterns-feedback, java-2001-ch06 |
| Layout, spacing, colour, type and icons | windows-1995-ch13, windows-1999-ch14, gnome-3-0-visual-design and gnome-3-0-icons, gnome-current-guidelines and gnome-current-reference, java-2001-ch04 and ch05, office-2006-visual-appearance |
| Writing and help | windows-1995-ch12, windows-1999-ch13 and ch14, gnome-3-0-language, gnome-current-guidelines, office-2006-screentips |
| Accessibility | windows-1995-ch14, windows-1999-ch15, gnome-3-0-checklists, gnome-current-guidelines, java-2001-ch03 |

## NeXTSTEP User Interface Guidelines (1993)

- Source: https://aresluna.org/ui-style-guides/NeXT/NeXTSTEP%20User%20Interface%20Guidelines%20(1993).pdf
- Read: PDF, 202 pages: all of them (contents, introduction, chapters 1-8, glossary, index).

| Note | Chapters | Pages | Adopt | Adapt | Leave |
|---|---|---|---|---|---|
| [nextstep-1993.md](nextstep-1993.md) | Introduction | PDF pages 1-15 (printed pages front matter, contents, xi-xii; Chapter 1 opening page 1 is read in the Chapter 1 note) | 4 | 1 | 0 |
| [nextstep-1993-ch01-visual-guide.md](nextstep-1993-ch01-visual-guide.md) | Chapter 1: A Visual Guide to the User Interface | PDF pages 16-27 (printed pages 1-11) | 16 | 19 | 3 |
| [nextstep-1993-ch02-design-philosophy.md](nextstep-1993-ch02-design-philosophy.md) | Chapter 2: Design Philosophy | PDF pages 28-35 (printed pages 13-20) | 34 | 4 | 0 |
| [nextstep-1993-ch03-keyboard-and-mouse.md](nextstep-1993-ch03-keyboard-and-mouse.md) | Chapter 3: User Actions: The Keyboard and Mouse | PDF pages 35-64 (printed pages 21-50; PDF 36-64 are printed 22-50) | 58 | 20 | 17 |
| [nextstep-1993-ch04-windows.md](nextstep-1993-ch04-windows.md) | Chapter 4: The Window Interface to Applications | PDF pages 65-88 (printed pages 51-74); PDF page 89 is the opening of Chapter 5, read but covered by the Chapter 5 note | 30 | 29 | 21 |
| [nextstep-1993-ch05-panels.md](nextstep-1993-ch05-panels.md) | Chapter 5: Panels | PDF pages 89-112 (printed pages 75-98) | 31 | 18 | 7 |
| [nextstep-1993-ch06-menus.md](nextstep-1993-ch06-menus.md) | Chapter 6: Menus | PDF pages 113-146 (printed pages 99-132) | 57 | 30 | 13 |
| [nextstep-1993-ch07-controls.md](nextstep-1993-ch07-controls.md) | Chapter 7: Controls | PDF pages 147-170 (printed pages 133-156) | 69 | 27 | 5 |
| [nextstep-1993-ch08-file-system.md](nextstep-1993-ch08-file-system.md) | Chapter 8: The Interface to the File System | PDF pages 171-182 (printed pages 157-168, with Suggested Reading) | 6 | 4 | 16 |
| [nextstep-1993-glossary.md](nextstep-1993-glossary.md) | Glossary; Index | PDF pages 183-203 (printed pages 169-184, then back matter) | 12 | 15 | 6 |

## The Windows Interface Guidelines for Software Design (1995)

- Source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
- Read: PDF, 580 pages: all of them (contents, introduction, chapters 1-14, appendixes A-E, glossary, bibliography, index).

| Note | Chapters | Pages | Adopt | Adapt | Leave |
|---|---|---|---|---|---|
| [windows-1995.md](windows-1995.md) | Introduction | PDF pages 1-24 (printed pages cover, i-xx) | 5 | 2 | 2 |
| [windows-1995-ch01-design-principles.md](windows-1995-ch01-design-principles.md) | Chapter 1 Design Principles and Methodology | PDF pages 25-38 (printed pages 1-16) | 25 | 8 | 0 |
| [windows-1995-ch02-basic-concepts.md](windows-1995-ch02-basic-concepts.md) | Chapter 2 Basic Concepts | PDF pages 39-44 (printed pages 17-22) | 14 | 4 | 1 |
| [windows-1995-ch03-windows-environment.md](windows-1995-ch03-windows-environment.md) | Chapter 3 The Windows Environment | PDF pages 45-50 (printed pages 23-28) | 1 | 2 | 9 |
| [windows-1995-ch04-input-basics.md](windows-1995-ch04-input-basics.md) | Chapter 4 Input Basics | PDF pages 51-64 (printed pages 29-42) | 18 | 10 | 20 |
| [windows-1995-ch05-interaction-techniques.md](windows-1995-ch05-interaction-techniques.md) | Chapter 5 General Interaction Techniques | PDF pages 65-116 (printed pages 43-91; PDF 114 blank, 115 Part II divider, 116 blank) | 90 | 39 | 10 |
| [windows-1995-ch06-windows.md](windows-1995-ch06-windows.md) | Chapter 6 Windows | PDF pages 117-142 (printed pages 95-119) | 30 | 22 | 29 |
| [windows-1995-ch07-menus-controls-toolbars.md](windows-1995-ch07-menus-controls-toolbars.md) | Chapter 7 Menus, Controls, and Toolbars | PDF pages 143-200 (printed pages 121-178) | 116 | 67 | 24 |
| [windows-1995-ch08-secondary-windows.md](windows-1995-ch08-secondary-windows.md) | Chapter 8 Secondary Windows | PDF pages 201-240 (printed pages 179-215) | 79 | 38 | 22 |
| [windows-1995-ch09-window-management.md](windows-1995-ch09-window-management.md) | Chapter 9 Window Management | PDF pages 241-258 (printed pages 219-235; PDF 258 is a blank page) | 17 | 18 | 10 |
| [windows-1995-ch10-integrating-with-the-system.md](windows-1995-ch10-integrating-with-the-system.md) | Chapter 10 Integrating with the System | PDF pages 259-298 (printed pages 237-276) | 17 | 23 | 34 |
| [windows-1995-ch11-ole-objects.md](windows-1995-ch11-ole-objects.md) | Chapter 11 Working with OLE Embedded and OLE Linked Objects | PDF pages 299-360 (printed pages 277-337; PDF 360 is a blank page) | 77 | 24 | 3 |
| [windows-1995-ch12-user-assistance.md](windows-1995-ch12-user-assistance.md) | Chapter 12 User Assistance | PDF pages 361-386 (printed pages 339-363; PDF 386 is a blank page) | 49 | 21 | 1 |
| [windows-1995-ch13-visual-design.md](windows-1995-ch13-visual-design.md) | Chapter 13 Visual Design | PDF pages 387-422 (printed pages 365-400) | 51 | 46 | 8 |
| [windows-1995-ch14-special-design-considerations.md](windows-1995-ch14-special-design-considerations.md) | Chapter 14 Special Design Considerations | PDF pages 423-447 (printed pages 401-425) | 43 | 32 | 14 |
| [windows-1995-appendixes.md](windows-1995-appendixes.md) | Appendix A Mouse Interface Summary; Appendix B Keyboard Interface Summary; Appendix C Guidelines Summary; Appendix D Supporting Specific Versions of Windows; Appendix E International Word Lists | PDF pages 451-531 (printed pages 429-509); PDF pages 448, 449, 450 and 464 are blank or divider pages | 37 | 32 | 18 |
| [windows-1995-glossary.md](windows-1995-glossary.md) | Glossary; Bibliography; Index | PDF pages 532-581 (printed pages 511-end); PDF pages 532 and 548 are blank | 23 | 12 | 6 |

## Microsoft Windows User Experience: Official Guidelines for User Interface Developers and Designers (1999)

- Source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
- Read: PDF, 630 pages: all of them (foreword, contents, introduction, chapters 1-15, appendixes A-B, glossary, bibliography, index).

| Note | Chapters | Pages | Adopt | Adapt | Leave |
|---|---|---|---|---|---|
| [windows-1999.md](windows-1999.md) | Foreword; Introduction | PDF pages 5-6 and 19-25 (printed pages unnumbered for the Foreword, xvii-xix for the Introduction); Contents read from PDF pages 7-18 | 7 | 1 | 1 |
| [windows-1999-ch01-getting-started.md](windows-1999-ch01-getting-started.md) | Chapter 1 Getting Started | PDF pages 26-45 (printed pages 3-23; the chapter title page is PDF page 25) | 11 | 10 | 16 |
| [windows-1999-ch02-design-principles.md](windows-1999-ch02-design-principles.md) | Chapter 2 Design Principles and Methodology | PDF pages 46-61 (printed pages 25-39; the chapter title page is PDF page 47, printed 25) | 26 | 11 | 2 |
| [windows-1999-ch03-basic-concepts.md](windows-1999-ch03-basic-concepts.md) | Chapter 3 Basic Concepts | PDF pages 62-67 (printed pages 41-45; the chapter title page is PDF page 63, printed 41) | 12 | 5 | 0 |
| [windows-1999-ch04-windows-environment.md](windows-1999-ch04-windows-environment.md) | Chapter 4 The Windows Environment | PDF pages 68-75 (printed pages 47-53; the chapter title page is PDF page 69, printed 47) | 2 | 4 | 8 |
| [windows-1999-ch05-input-basics.md](windows-1999-ch05-input-basics.md) | Chapter 5 Input Basics | PDF pages 76-85 (printed pages 55-63; the chapter title page is PDF page 77, printed 55) | 32 | 13 | 4 |
| [windows-1999-ch06-interaction-techniques.md](windows-1999-ch06-interaction-techniques.md) | Chapter 6 General Interaction Techniques | PDF pages 86-137 (printed pages 65-114; the chapter title page is PDF page 87, printed 65; PDF 137 is the Part 2 divider) | 83 | 34 | 11 |
| [windows-1999-ch07-windows.md](windows-1999-ch07-windows.md) | Chapter 7 Windows | PDF pages 138-160 (printed pages 117-138) | 33 | 23 | 17 |
| [windows-1999-ch08-menus-controls-toolbars.md](windows-1999-ch08-menus-controls-toolbars.md) | Chapter 8 Menus, Controls, and Toolbars | PDF pages 161-227 (printed pages 139-205) | 175 | 67 | 23 |
| [windows-1999-ch09-secondary-windows.md](windows-1999-ch09-secondary-windows.md) | Chapter 9 Secondary Windows | PDF pages 229-272 (printed pages 207-250) | 96 | 43 | 20 |
| [windows-1999-ch10-window-management.md](windows-1999-ch10-window-management.md) | Chapter 10 Window Management | PDF pages 274-292 (printed pages 254-270) | 38 | 12 | 20 |
| [windows-1999-ch11-integrating-with-the-system.md](windows-1999-ch11-integrating-with-the-system.md) | Chapter 11 Integrating with the System | PDF pages 293-339 (printed pages 271-317) | 36 | 20 | 72 |
| [windows-1999-ch12-ole-objects.md](windows-1999-ch12-ole-objects.md) | Chapter 12 Working with OLE Embedded and Linked Objects | PDF pages 340-391 (printed pages 318-369) | 86 | 36 | 6 |
| [windows-1999-ch13-user-assistance.md](windows-1999-ch13-user-assistance.md) | Chapter 13 User Assistance | PDF pages 392-429 (printed pages 370-407) | 86 | 29 | 6 |
| [windows-1999-ch14-visual-design.md](windows-1999-ch14-visual-design.md) | Chapter 14 Visual Design | PDF pages 430-497 (printed pages 408-475; PDF page 430 is the tail of Chapter 13) | 126 | 100 | 20 |
| [windows-1999-ch15-special-design-considerations.md](windows-1999-ch15-special-design-considerations.md) | Chapter 15 Special Design Considerations | PDF pages 498-533 (printed pages 477-509; PDF pages 498 and 532 are blank, 533 is the Part 4 divider) | 68 | 31 | 21 |
| [windows-1999-appendixes.md](windows-1999-appendixes.md) | Appendix A Mouse Interface Summary; Appendix B Keyboard Interface Summary | PDF pages 534-547 (printed pages 511-525; PDF pages 534 and 542 are blank, 533 is the Part 4 divider) | 23 | 11 | 8 |
| [windows-1999-glossary.md](windows-1999-glossary.md) | Glossary; Bibliography; Index | PDF pages 548-631 (printed pages 527-542 for Glossary and Bibliography, then the Index; PDF pages 548, 560 and 629 are blank; PDF 628-630 hold a reply card and the back cover) | 11 | 4 | 2 |

## 2007 Microsoft Office System User Interface Design Guidelines (2006)

- Source: https://aresluna.org/ui-style-guides/Windows%20Office/2007%20Microsoft%20Office%20System%20User%20Interface%20Design%20Guidelines%20(2006).pdf
- Read: PDF, 119 pages: all of them (contents, introduction, the 13 required and optional sections, licence pages).

| Note | Chapters | Pages | Adopt | Adapt | Leave |
|---|---|---|---|---|---|
| [office-2006.md](office-2006.md) | Introduction | PDF pages 1-10 (printed pages 1-10; cover, licence and contents read for the document's structure) | 3 | 2 | 5 |
| [office-2006-application-menu.md](office-2006-application-menu.md) | Application Menu (Required) | PDF pages 11-16 (printed pages 11-16) | 13 | 9 | 0 |
| [office-2006-ribbon.md](office-2006-ribbon.md) | Ribbon (Required); Tabs (Required); Groups (Required) | PDF pages 17-27 (printed pages 17-27) | 56 | 13 | 2 |
| [office-2006-ribbon-controls.md](office-2006-ribbon-controls.md) | Controls (Required) | PDF pages 28-34 (printed pages 28-34) | 22 | 6 | 1 |
| [office-2006-ribbon-resizing.md](office-2006-ribbon-resizing.md) | Ribbon Resizing (Required) | PDF pages 35-48 (printed pages 35-48) | 12 | 8 | 14 |
| [office-2006-quick-access-toolbar.md](office-2006-quick-access-toolbar.md) | Quick Access Toolbar (Required) | PDF pages 49-54 (printed pages 49-54) | 23 | 6 | 1 |
| [office-2006-visual-appearance.md](office-2006-visual-appearance.md) | Visual Appearance (Required) | PDF pages 55-79 (printed pages 55-79) | 46 | 49 | 8 |
| [office-2006-keyboard-access.md](office-2006-keyboard-access.md) | Keyboard Access (Required) | PDF pages 80-88 (printed pages 80-88) | 3 | 10 | 23 |
| [office-2006-contextual-tabs.md](office-2006-contextual-tabs.md) | Contextual Tabs (Optional) | PDF pages 89-93 (printed pages 89-93) | 19 | 3 | 1 |
| [office-2006-galleries.md](office-2006-galleries.md) | Galleries (Optional) | PDF pages 94-106 (printed pages 94-106) | 35 | 6 | 0 |
| [office-2006-mini-toolbar.md](office-2006-mini-toolbar.md) | Mini Toolbar (Optional) | PDF pages 107-114 (printed pages 107-114) | 35 | 3 | 2 |
| [office-2006-screentips.md](office-2006-screentips.md) | ScreenTips (Optional) | PDF pages 115-119 (printed pages 115-119) | 4 | 14 | 1 |

## GNOME Human Interface Guidelines 3.0 (2014)

- Source: https://aresluna.org/ui-style-guides/GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html
- Read: HTML, 93 pages: every page linked from the contents, crawled from index.html.

| Note | Chapters | Pages | Adopt | Adapt | Leave |
|---|---|---|---|---|---|
| [gnome-3-0.md](gnome-3-0.md) | What's new?; Introduction; Applicability to GNOME 3; About This Document | 4 | 6 | 3 | 0 |
| [gnome-3-0-principles.md](gnome-3-0-principles.md) | Usability Principles | 10 | 28 | 2 | 0 |
| [gnome-3-0-desktop-integration.md](gnome-3-0-desktop-integration.md) | Desktop Integration | 4 | 6 | 10 | 7 |
| [gnome-3-0-windows.md](gnome-3-0-windows.md) | Windows | 8 | 70 | 26 | 10 |
| [gnome-3-0-menus.md](gnome-3-0-menus.md) | Menus | 5 | 48 | 35 | 0 |
| [gnome-3-0-toolbars.md](gnome-3-0-toolbars.md) | Toolbars | 4 | 25 | 6 | 0 |
| [gnome-3-0-controls.md](gnome-3-0-controls.md) | Controls | 20 | 69 | 26 | 6 |
| [gnome-3-0-feedback.md](gnome-3-0-feedback.md) | Feedback | 7 | 20 | 7 | 0 |
| [gnome-3-0-visual-design.md](gnome-3-0-visual-design.md) | Visual Design | 5 | 34 | 14 | 2 |
| [gnome-3-0-icons.md](gnome-3-0-icons.md) | Icons | 5 | 18 | 7 | 5 |
| [gnome-3-0-user-input.md](gnome-3-0-user-input.md) | User Input | 3 | 40 | 20 | 8 |
| [gnome-3-0-language.md](gnome-3-0-language.md) | Language | 4 | 10 | 3 | 1 |
| [gnome-3-0-checklists.md](gnome-3-0-checklists.md) | Checklists | 3 | 9 | 5 | 0 |
| [gnome-3-0-back-matter.md](gnome-3-0-back-matter.md) | GConf Keys; Credit; Bibliography; General Design; Graphical Design; Usability | 10 | 1 | 2 | 3 |

## GNOME Human Interface Guidelines (current)

- Source: https://developer.gnome.org/hig/
- Read: HTML, 56 pages: every page in the site's navigation, crawled from /hig/.

| Note | Chapters | Pages | Adopt | Adapt | Leave |
|---|---|---|---|---|---|
| [gnome-current.md](gnome-current.md) | GNOME Human Interface Guidelines (index); Design Principles (principles); Tools & Resources (resources) | 3 | 11 | 1 | 1 |
| [gnome-current-guidelines.md](gnome-current-guidelines.md) | Guidelines (guidelines); App Naming (guidelines/app-naming); App Icons (guidelines/app-icons); Pointer & Touch (guidelines/pointer-touch); Keyboard (guidelines/keyboard); UI Icons (guidelines/ui-icons); UI Styling (guidelines/ui-styling); Writing Style (guidelines/writing-style); Typography (guidelines/typography); Navigation (guidelines/navigation); Scaling & Adaptiveness (guidelines/adaptive); Accessibility (guidelines/accessibility) | 12 | 59 | 20 | 14 |
| [gnome-current-patterns-containers.md](gnome-current-patterns-containers.md) | Patterns (patterns); Containers (patterns/containers); Windows (patterns/containers/windows); Header Bars (patterns/containers/header-bars); Popovers (patterns/containers/popovers); Utility Panes (patterns/containers/utility-panes); Boxed Lists (patterns/containers/boxed-lists); Grid Views (patterns/containers/grid-views); List & Column Views (patterns/containers/list-column-views); Selection & Edit Modes (patterns/containers/selection-mode) | 10 | 34 | 14 | 6 |
| [gnome-current-patterns-navigation.md](gnome-current-patterns-navigation.md) | Navigation (patterns/nav); Browsing (patterns/nav/browsing); View Switchers (patterns/nav/view-switchers); Tabs (patterns/nav/tabs); Sidebars (patterns/nav/sidebars); Search (patterns/nav/search) | 6 | 25 | 7 | 1 |
| [gnome-current-patterns-controls.md](gnome-current-patterns-controls.md) | Controls (patterns/controls); Buttons (patterns/controls/buttons); Menus (patterns/controls/menus); Switches (patterns/controls/switches); Text Fields (patterns/controls/text-fields); Checkboxes (patterns/controls/checkboxes); Radio Buttons (patterns/controls/radio-buttons); Drop-Down Lists (patterns/controls/drop-downs); Sliders (patterns/controls/sliders); Spin Buttons (patterns/controls/spin-buttons); Overlaid Controls (patterns/controls/overlaid) | 11 | 45 | 24 | 2 |
| [gnome-current-patterns-feedback.md](gnome-current-patterns-feedback.md) | Feedback (patterns/feedback); Notifications (patterns/feedback/notifications); Toasts (patterns/feedback/toasts); Banners (patterns/feedback/banners); Progress Bars (patterns/feedback/progress-bars); Spinners (patterns/feedback/spinners); Dialogs (patterns/feedback/dialogs); Placeholder Pages (patterns/feedback/placeholders); Tooltips (patterns/feedback/tooltips) | 9 | 46 | 11 | 1 |
| [gnome-current-reference.md](gnome-current-reference.md) | Reference (reference); Standard Keyboard Shortcuts (reference/keyboard); Palette (reference/palette); Backgrounds (reference/backgrounds) | 4 | 0 | 11 | 5 |

## Java Look and Feel Design Guidelines, second edition (2001)

- Source: https://aresluna.org/ui-style-guides/Java/Java%20Look%20and%20Feel%20Design%20Guidelines%20(2001)/products/jlf/ed2/book/index.html
- Read: HTML, 104 pages: every page linked from the contents (HIGTOC.html), crawled from it.

| Note | Chapters | Pages | Adopt | Adapt | Leave |
|---|---|---|---|---|---|
| [java-2001.md](java-2001.md) | Foreword by James Gosling; Preface; Overview; Fundamental Java Application Design | 8 | 3 | 1 | 3 |
| [java-2001-ch01-look-and-feel.md](java-2001-ch01-look-and-feel.md) | The Java Look and Feel | 2 | 10 | 7 | 2 |
| [java-2001-ch02-foundation-classes.md](java-2001-ch02-foundation-classes.md) | The Java Foundation Classes | 3 | 6 | 3 | 2 |
| [java-2001-ch03-design-considerations.md](java-2001-ch03-design-considerations.md) | Design Considerations | 3 | 13 | 9 | 4 |
| [java-2001-ch04-visual-design.md](java-2001-ch04-visual-design.md) | Visual Design | 4 | 26 | 31 | 1 |
| [java-2001-ch05-application-graphics.md](java-2001-ch05-application-graphics.md) | Application Graphics | 7 | 21 | 20 | 3 |
| [java-2001-ch06-behavior.md](java-2001-ch06-behavior.md) | Behavior | 5 | 43 | 27 | 2 |
| [java-2001-ch07-windows-and-panes.md](java-2001-ch07-windows-and-panes.md) | The Components of the Java Foundation Classes; Windows and Panes | 6 | 17 | 7 | 6 |
| [java-2001-ch08-dialog-boxes.md](java-2001-ch08-dialog-boxes.md) | Dialog Boxes and Alert Boxes | 5 | 25 | 14 | 1 |
| [java-2001-ch09-menus-and-toolbars.md](java-2001-ch09-menus-and-toolbars.md) | Menus and Toolbars | 5 | 31 | 18 | 3 |
| [java-2001-ch10-basic-controls.md](java-2001-ch10-basic-controls.md) | Basic Controls | 7 | 31 | 11 | 1 |
| [java-2001-ch11-text-components.md](java-2001-ch11-text-components.md) | Text Components | 5 | 15 | 6 | 1 |
| [java-2001-ch12-lists-tables-trees.md](java-2001-ch12-lists-tables-trees.md) | Selectable Lists, Tables, and Tree Components | 3 | 21 | 8 | 3 |
| [java-2001-appendixes.md](java-2001-appendixes.md) | Backmatter; Keyboard Shortcuts, Mnemonics, and Other Keyboard Operations; Graphics Repository; Localization Word Lists; Switching Look and Feel Designs | 36 | 24 | 9 | 4 |
| [java-2001-glossary.md](java-2001-glossary.md) | Glossary; Colophon; Copyright | 3 | 16 | 5 | 5 |

