---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "NeXTSTEP User Interface Guidelines (Release 3, 1993): Introduction"
document: nextstep-1993
chapters:
  - Introduction
source: https://aresluna.org/ui-style-guides/NeXT/NeXTSTEP%20User%20Interface%20Guidelines%20(1993).pdf
pages: PDF pages 1-15 (printed pages front matter, contents, xi-xii; Chapter 1 opening page 1 is read in the Chapter 1 note)
read: in full
---

# Introduction (NeXTSTEP 1993)

## What it covers
The Introduction says who the manual is for (programmers writing NeXTSTEP applications), why it exists, how the book is
organised, and which text conventions it uses. Its sections, in order: the opening statement of purpose, "How This
Manual is Organized", and "Conventions". The front matter (cover, title page, copyright, contents) shows the book's
full structure, which is listed below.

Front matter facts: title "NeXTSTEP User Interface Guidelines", NeXTSTEP Developer's Library, Release 3, NeXT Computer,
Inc., Addison-Wesley Publishing Company; third printing, November 1993; ISBN 0-201-63250-0; copyright 1990-1992 NeXT
Computer, Inc. The manual describes NeXTSTEP Release 3. It was written by NeXT Publications and produced on NeXT
computers. An on-line version is available through Digital Librarian, with Release Notes.

Whole-book structure (from the Contents pages; printed page numbers in brackets):

| Part | Sections |
|---|---|
| Introduction [xi] | Purpose, organisation, conventions |
| Chapter 1: A Visual Guide to the User Interface [1] | An Application's Windows (Standard Windows, Panels, Menus, Miniwindows, Application Icons); Controls (Buttons, Text Fields, Sliders, Color Wells, Scrollers, Browsers and Selection Lists) |
| Chapter 2: Design Philosophy [13] | Basic Principles (Consistency, User Control, Naturalness, Using the Mouse); Action Paradigms (Direct Manipulation, Targeted Action, Modal Tool); Extensions; Testing User Interfaces |
| Chapter 3: User Actions: The Keyboard and Mouse [21] | How the Keyboard and Mouse Work (keyboard, mouse, selection); Implementing Special Keys; Implementing Mouse Actions; Managing the Cursor; Implementing Selection |
| Chapter 4: The Window Interface to Applications [51] | How Windows Work (order, behaviour, application and window status); Implementing Windows; Implementing Standard Windows; Implementing Window and Application Status |
| Chapter 5: Panels [75] | How Panels Work (ordinary, attention); Implementing Ordinary Panels; Implementing Attention Panels (naming, default option, dismissing, button names, optional explanations); Standard Panels (Close, Find, Help, Info, Link Inspector, Open, Preferences, Quit, Save) |
| Chapter 6: Menus [99] | How Menus Work (main menu, submenus, commands); Implementing Menus (hierarchy, command names, disabling, graphical devices); Standard Menus and Commands (Info, Document, Edit, Link, Find, Format, Font, Text, Windows, Services, Tools) |
| Chapter 7: Controls [133] | Buttons (pop-up and pull-down lists, link buttons, stop buttons); Text Fields; Sliders; Color Wells; Scrollers; Browsers and Selection Lists; Choosing the Appropriate Control |
| Chapter 8: The Interface to the File System [157] | How the File System Is Organized (home folders, NeXT folders, local and personal folders, Net, paths, file name extensions, file packages); Using Paths; Using File Name Extensions; Using File Packages; Creating Unrequested Files and Folders; Displaying File Names |
| Back matter | Suggested Reading [167]; Glossary [169]; Index [179] |

## Principles
- When the interface to an application is consistent with other NeXTSTEP applications, users find it more familiar,
  quicker to learn and easier to use.

## Rules and values
### Introduction
- The manual discusses the NeXTSTEP user interface from the programmer's point of view, as a bridge between using NeXTSTEP
  and writing applications for other users.
- It explains the user interface and some of its rationale, so that applications are easier to design.
- It gives guidelines that all applications should follow.

### How This Manual is Organized
- Much of the look and function of the interface is built into the Window Server and Application Kit: windows, buttons,
  scrollers and other graphic objects are provided. Detailed discussions are therefore split into two parts: what is
  built in, and what the programmer must do.
- Some chapters add a third part listing standard objects that may or may not need implementing (for example Chapter 5
  lists the standard panels such as Info, Print and Quit).
- When thinking about adding a panel to an application, a standard panel must be used if one is appropriate.
- The first two chapters are an overview: Chapter 1 shows what the standard objects look like, Chapter 2 gives the guiding
  principles. A good understanding of the principles is needed to build applications with a great interface.
- Chapters 3 and 4 give guidelines for the most basic communication with the user: mouse and keyboard actions, and how
  windows (which hold the bulk of the information) should work.
- Chapters 5, 6 and 7 give detailed guidelines for panels, menus and controls. Chapter 7 ends with a summary of which
  control to use in which circumstance.
- Chapter 8 covers how an application treats files and folders.

### Conventions
- "Note:" paragraphs hold incidental information that curious readers may want but can skip.
- "Important:" paragraphs hold important information.
- "Warning:" paragraphs hold information that is extremely important to read.
- Gray boxes ("Programming Note" and similar) hold information not needed to understand the nearby guidelines but useful
  when implementing them.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| nx93-00-01 | Keep every application consistent with the others so it is familiar, quick to learn and easy to use. | adopt | | principles, overview |
| nx93-00-02 | Use the standard object (standard panel, standard menu) whenever one fits instead of building a new one. | adopt | | overview, popover-dialog |
| nx93-00-03 | Separate guidance into what the framework already does and what the builder must do. | adopt | Each guide page states what the `c-*` class and tokens already provide and what the page author must still decide. | overview |
| nx93-00-04 | Mark paragraphs as Note (skippable), Important and Warning (must read). | adapt | Three inline-message levels, each with an icon, a word and a colour, never colour alone. | inline-message, accessibility |
| nx93-00-05 | Publish the manual on-line alongside the release notes with last-minute changes. | adopt | The guide is one searchable page set. | overview |
