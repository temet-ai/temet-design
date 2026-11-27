---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: NeXTSTEP User Interface Guidelines: Chapter 8: The Interface to the File System
document: nextstep-1993
chapters:
  - "Chapter 8: The Interface to the File System"
source: https://aresluna.org/ui-style-guides/NeXT/NeXTSTEP%20User%20Interface%20Guidelines%20(1993).pdf
pages: PDF pages 171-182 (printed pages 157-168, with Suggested Reading)
read: in full
---

# Chapter 8: The Interface to the File System (NeXTSTEP 1993)

## What it covers
The chapter describes how the Workspace Manager gives a graphical interface to the UNIX file system, how the NeXTSTEP folders are laid out, and what applications should do about paths, file name extensions, file packages, files they create unasked, and how they show file names. Sections in order: the chapter opening, How the File System Is Organized (Home Folders, NeXT Folders, Local and Personal Folders, Net, Paths, File Name Extensions, File Packages), Using Paths, Using File Name Extensions, Using File Packages, Creating Unrequested Files and Folders, Displaying File Names. The two pages that follow (Suggested Reading) are noted at the end. Page 180 of the slice carries no text.

## Principles
- The interface should be a simple, graphical way into the operating system: users manage files by manipulating their iconic representations.
- The user's home folder belongs to the user. An application must not leave there anything that belongs to the application and not to the user.
- Put files the application creates unasked where the user can find them but where they are not likely to get in the user's way.

## Rules and values
### The Interface to the File System (chapter opening)
- A goal of the interface is a simple graphical interface to the UNIX operating system, mainly the job of the Workspace Manager, which appears after login. It substitutes for a UNIX command interpreter (shell): it locates files, shows folder contents, associates files with applications and icons, starts applications, and tracks the user's home folder and working environment.
- For command-line work, users open a window that emulates a VT-100 terminal and runs a standard shell, provided by the Terminal application started from the Workspace Manager.
- Terminal is documented in NeXTSTEP Development Tools and Techniques; the Workspace Manager in the User's Guide.

### How the File System Is Organized
- The file system is arranged like a traditional UNIX one, but by default the Workspace Manager shows only a small number of folders for the tools and information users most need. Under the root (/) folder: LocalAdmin, LocalApps, LocalDeveloper, LocalLibrary, me, Net, NextAdmin, NextApps, NextDeveloper, NextLibrary, user.

### Home Folders
- The folder labelled "user" stands for the user's home folder. Other users' home folders may also be visible. Home folders are named for the login name; the default user name is "me" and the home folder /me.
- If the machine uses a file server, home folders are likely on the server; the figure shows the default location on the startup disk. Home folders on remote machines are reached through the Net folder.
- When typing a file name, the user can write ~ for the home folder: ~/Apps is the Apps folder in the current user's home folder.

### NeXT Folders
- Four top-level folders begin with "Next": NextApps, NextAdmin, NextDeveloper, NextLibrary. They hold documents, resources and applications bundled with the computer.
- NextApps: supported applications for NeXTSTEP users, such as Edit, Preferences, Mail, PrintManager.
- NextAdmin: supported applications used mainly by system administrators and network managers, not general users.
- NextDeveloper: applications and files necessary for developing NeXTSTEP applications. Folders that can appear:
  - Apps: developers' applications (debuggers, profiling tools, language-specific editors and other window-based tools); may not exist on all systems; run from the Workspace Manager like all applications in the four Next folders. Command-line debuggers and profilers are in standard UNIX folders such as /bin and /usr/bin.
  - Demos: programs demonstrating NeXTSTEP capabilities; not full applications and not supported; includes games and utilities of interest to users.
  - Examples: source code of example programs; may not exist on all systems.
- NextLibrary: resource files in several folders (not all on every system), for example /NextLibrary/Documentation (technical documentation) and /NextLibrary/Fonts (the PostScript fonts available to all applications).

### Local and Personal Folders
- The four Next folders can be matched by four identical folders with a "Local" prefix, organised like their Next counterparts, holding information and applications provided for all users at a local site. Any user who logs in to or boots from the machine over a network can use its Local folders. A font added for all users of a network lives in /LocalLibrary/Fonts.
- Local folders are created as needed and are not on the release disk.
- Users can add unprefixed Library and Apps folders in their home folders for things they alone use. Utilities a user writes for themselves, or private copies of a word processor and spreadsheet, go in ~/Apps.

### Net
- The Net folder gives access to file systems physically on remote machines. Folders directly under Net name the machines; the next level names the roots of the file systems on those machines. Example: /Net/willow/misc is where the misc file system on the willow computer is mounted.
- Net has folders only if the computer is set up to connect to other machines over a network.
- All folders in the root, including Net, are physically on the boot disk. A user booting from a local hard disk has NextLibrary and its folders on the local disk. Remote folders are mounted only under Net.

### Paths
- The Workspace Manager looks for executables with a search path, an ordered set of folders. The default path lists six folders, in order: ~/Apps, /LocalApps, /NextApps, /NextDeveloper/Apps, /NextAdmin, /NextDeveloper/Demos.
- It uses the path to: find the icons to show for files associated with an application; find the application to start when the user double-clicks a file; find services offered by applications.
- Before the path, it checks the dock. An application icon in the dock stands for one application in one folder; putting it there states a preference for that version.
- If the application is not in the dock, it looks in the current working folder (the folder holding the file to open), and only then in the path.
- In the path, the order lets users' software override sitewide software and lets sitewide software override NeXT-supplied software.
- Users can change the path by setting the ApplicationPaths parameter in the defaults database, for example to add /LocalAdmin or /LocalDeveloper/Apps.

### File Name Extensions
- Applications identify file types by extension: the last period in the name and all characters after it. Mail uses ".mbox" (Active.mbox, Outgoing.mbox).
- The Workspace Manager uses extensions to identify types and to associate documents with applications. Every application that defines its own data format appends an identifying extension to its document names.

### File Packages
- A file package is a folder the Workspace Manager presents as a file. Users normally do not look inside (unless they open it as a folder), so are unlikely to change its contents.

### Using Paths
- An application that looks up data that could be in several places uses an ordered path like the Workspace Manager's. Example: a template that the user or the administrator may supply is searched first in a folder under ~/Library, then in the same folder under /LocalLibrary.

### Using File Name Extensions
- Use your own unique extension for your documents. After the period it may contain only letters and digits and must be at least three characters long (NeXT reserves all extensions under three characters). ".example" is acceptable; ".eg" is not.
- Ask NeXT Technical Services' Extension Registry to register and reserve an extension (postal address, electronic mail ask_next@NeXT.COM). The request lists a first and second choice, the application name, name and company, postal and email address, and a phone number. NeXT replies when registered or refused, and provides the list of registered extensions.
- Registering reserves the extension; if you do not register, someone else may.

### Using File Packages
- Create a file package when you have a group of files that must stay together: independent text files an application displays, a private utility program, archived objects from Interface Builder ".nib" files, kept near the executable. An application's file package has the ".app" extension.
- A document split into several files (text in one, artwork in another) can also be a file package.
- A document file package has the same extension as the application's single-file documents (a word processor package for a document with artwork has the same extension as one without).
- Opening and naming files inside a document package is the application's responsibility.

### Creating Unrequested Files and Folders
- Applications sometimes create files and folders other than by Save.
- Files tied to one document are grouped with it in a file package.
- Otherwise location and naming depend on whether the user needs direct access:
  - If the user never needs them apart from the application, put them in ~/.AppInfo. If there are many, use the application's own folder inside it: ~/.AppInfo/MyApp. Create ~/.AppInfo if it does not exist.
  - If the user might sometimes need them apart from the application (for example templates), put them under ~/Library and name each file or folder so the user can tell which application put it there.
- Note: generally use the defaults system, not files, for small amounts of data.

### Displaying File Names
- File names usually appear in a browser where the path is visible. When only text is possible, show the name followed by two spaces, an em dash, two spaces and the path: "jobRecords — /Net/machine/home/records".
- When space is tight (for example in a menu command), shorten the path to the minimum that tells the names apart and replace the hidden part with three dots. One file called jobRecords is listed as "jobRecords". Two files called jobRecords: "jobRecords — .../records" and "jobRecords — .../backup".

### Suggested Reading
- User interface concepts: The Art of Human-Computer Interface Design (Brenda Laurel, ed., Addison-Wesley, 1990); The Design of Everyday Things (Donald Norman, Doubleday, 1990); Designing the User Interface: Strategies for Effective Human-Computer Interaction (Ben Shneiderman, Addison-Wesley, 1987); Tog on Interface (Bruce Tognazzini, Addison-Wesley, 1992). Also ACM SIGCHI (address, phone and fax given).
- NeXTSTEP programming: NeXTSTEP General Reference: Release 3; NeXTSTEP Programming Interface Summary: Release 3 (together the programming interface for applications); NeXTSTEP Development Tools and Techniques: Release 3 (NeXT Publications, Addison-Wesley, 1992); more titles on the back cover.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| nx93-08-01 | The interface is a simple graphical way into the operating system; users manage files by manipulating their iconic representations | adapt | Files are rows or tiles with an icon plus a name and kind; drag to move, as Apple's drag-and-drop note says | data-table, interaction |
| nx93-08-02 | A terminal window gives command-line access | leave | outside the desktop-only scope: operating-system plumbing; a terminal is an application, not a UI pattern this system defines | - |
| nx93-08-03 | Show only the few folders users most need by default, hiding traditional system folders | adopt | A file browser starts at the user's home and the shared locations, not the system root | data-table, nav-bar |
| nx93-08-04 | The root folders: LocalAdmin, LocalApps, LocalDeveloper, LocalLibrary, me, Net, NextAdmin, NextApps, NextDeveloper, NextLibrary, user | leave | outside the desktop-only scope: operating-system plumbing; the folder layout of NeXTSTEP is not a UI design | - |
| nx93-08-05 | Home folders bear the login name (default "me", /me) and remote home folders are reached through Net | leave | outside the desktop-only scope: operating-system plumbing; account and mount layout | - |
| nx93-08-06 | A typed file name may use ~ for the home folder | leave | outside the desktop-only scope: operating-system plumbing; a path syntax is a shell feature | - |
| nx93-08-07 | The four Next folders hold bundled applications (NextApps), admin applications (NextAdmin), developer tools (NextDeveloper: Apps, Demos, Examples) and resources (NextLibrary: Documentation, Fonts) | leave | outside the desktop-only scope: operating-system plumbing; installation layout | - |
| nx93-08-08 | Four Local folders mirror the Next folders for site-wide software, and users add Library and Apps folders of their own | leave | outside the desktop-only scope: operating-system plumbing; installation layout | - |
| nx93-08-09 | Net shows remote machines and their file systems, only when connected | leave | outside the desktop-only scope: operating-system plumbing; network mounting | - |
| nx93-08-10 | The Workspace Manager finds applications through an ordered path of six folders (~/Apps, /LocalApps, /NextApps, /NextDeveloper/Apps, /NextAdmin, /NextDeveloper/Demos) after the dock and the working folder | leave | outside the desktop-only scope: operating-system plumbing; application lookup and file associations | - |
| nx93-08-11 | The path order lets user software override site software, which overrides vendor software | adopt | Where a setting or template can come from several levels, the user level overrides site, which overrides default | form, panel |
| nx93-08-12 | A dock icon expresses the user's preference for one version of an application | leave | outside the desktop-only scope: operating-system plumbing; dock and file associations | - |
| nx93-08-13 | The user can change the search path in the defaults database | leave | outside the desktop-only scope: operating-system plumbing; a registry-style setting | - |
| nx93-08-14 | File types are identified by the extension after the last period | leave | outside the desktop-only scope: operating-system plumbing; file associations | - |
| nx93-08-15 | A file package is a folder presented as one file; users do not look inside it unless they open it as a folder | adapt | A bundle shows as one item with one icon in a file list; "Show contents" is an explicit command | data-table, icons |
| nx93-08-16 | An application looks up shared data through an ordered path (user, then site) | adopt | Search the user's templates first, then the site's | form, panel |
| nx93-08-17 | An application uses its own unique extension: letters and digits only, at least three characters after the period; register it with the vendor | leave | outside the desktop-only scope: file associations and extension registry | - |
| nx93-08-18 | Keep groups of files that must stay together, or multi-file documents, in a file package, with the document extension | adapt | A multi-file document shows as one item in lists and dialogs | data-table |
| nx93-08-19 | Opening and naming files inside a document package is the application's job | leave | outside the desktop-only scope: operating-system plumbing; package internals | - |
| nx93-08-20 | Files made unasked for one document are grouped with it in its package | adopt | Side files stay with the document they belong to | data-table |
| nx93-08-21 | Unrequested files the user never needs go in ~/.AppInfo (or ~/.AppInfo/MyApp); ones the user may need go in ~/Library, named so the application is clear | leave | outside the desktop-only scope: operating-system plumbing; the specific folder names are NeXTSTEP file system conventions | - |
| nx93-08-22 | The home folder belongs to the user; an application leaves nothing there that is its own | adopt | Do not litter the user's visible space with application files | principles |
| nx93-08-23 | Use the defaults system rather than files for small amounts of data | leave | outside the desktop-only scope: programming interface; a persistence API | - |
| nx93-08-24 | Show a file name with its path as name, two spaces, an em dash, two spaces and the path | adapt | Show the name with the path beside it in a muted text style (name, then path), or the path as a breadcrumb | data-table, text-styles |
| nx93-08-25 | In tight space (a menu command) shorten the path to what tells names apart, replacing the rest with three dots; show the bare name when it is unique | adopt | Truncate the middle of paths with an ellipsis and show the bare name when unique | menu, data-table |
| nx93-08-26 | Suggested reading lists books and programming manuals | leave | outside the desktop-only scope: bibliography, not a design practice | - |
