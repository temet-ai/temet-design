---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: The Windows Interface Guidelines for Software Design: Chapter 3 The Windows Environment
document: windows-1995
chapters:
  - Chapter 3 The Windows Environment
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 45-50 (printed pages 23-28)
read: in full
---

# Chapter 3 The Windows Environment (Windows 1995)

## What it covers
The chapter gives a short tour of the shell elements Windows provides, which are landmarks for how users meet an application: the desktop, the taskbar (Start button, window buttons, status area), icons and windows. It is descriptive; the rules for each live in later chapters. Real title: The Windows Environment.

## Principles
- The shell elements are the backdrop and the landmarks of a user's interaction with an application.
- The taskbar is a home base: an operational anchor for the interface; because it is shared across applications, follow the conventions.
- Icons are pictorial representations of objects, not only of minimised windows.

## Rules and values
### The Desktop
- The desktop is the primary work area; it fills the screen and is the visual background for all operations (Figure 3.1).
- It can hold objects stored in the file system and, on a network, is a private work area through which the user browses networked objects.
- Figure 3.1: the desktop with an icon, a WordPad window (menu bar File, Edit, View, Insert, Format, Help; toolbar; status bar "For Help, press F1"), and the taskbar at the bottom with the Start button, window buttons and a status area showing the time (10:35 AM).

### The Taskbar
- The taskbar switches between open windows and reaches global commands and frequently used objects.
- It can be configured: the user can move it from its default location to another screen edge (Figure 3.2) and set display options.
- It can give the user access to the application, and show status information even when the application is not active.
- Because the taskbar is shared across applications, follow the conventions in this guide (see Chapter 10).
- Figure 3.2: the taskbar docked to the right edge with the same windows.

### The Start Button
- The Start button at the left of the taskbar opens a menu with commands for opening or finding files.
- The Programs entry includes Program Manager entries when the system is installed over Windows 3.1.
- When installing an application, add an entry by placing a shortcut icon in the system's Programs folder.

### Window Buttons
- Opening a primary window puts a button for it on the taskbar; the button gives access to the window's commands and a way to switch to it.
- The taskbar automatically sizes buttons to fit as many as possible; if the title must be abbreviated, the taskbar supplies a small pop-up window showing the full title (Figure 3.3).
- A minimised window's button stays on the taskbar; it is removed when the window closes.
- Taskbar buttons are drag and drop destinations: dragging over a button activates the window so the user can drop within it.
- Figure 3.3: taskbar buttons "Start", "Exploring - Hard disk (C:)", "Document ..." with a pop-up of the full title, and a clock reading 10:40 AM.

### The Status Area
- The status area is on the opposite side of the taskbar from the Start menu; an application can place status or notification indicators there, even when not active.

### Icons
- Icons may appear on the desktop and in windows; they are pictorial representations of objects.
- Software should provide and register icons for its application file and for its associated document or data files (see Chapter 10; icon design is in Chapter 13).
- Table 3.1: the basic icons Windows includes.

| Icon | Type | Function |
|---|---|---|
| My Computer | System Folder | Provides access to a user's private storage |
| Network Neighborhood | System Folder | Provides access to the network |
| Folder | Folder | Provides organization of files and folders |
| Shortcut to My Favorite Folder | Shortcut | Provides access to other objects; uses the icon of the type of file it is linked to, overlaid with the link symbol |
| All Files | Saved Search | Locates files or folders |
| Windows Explorer | Application | Allows browsing of the content of a user's computer or the network |
| Recycle Bin | System Folder | Stores deleted icons |
| Control Panel | System Folder | Provides access to properties of installed devices and resources (for example fonts, displays, keyboards) |

### Windows
- Icons open into windows; a window views and edits information and shows the content and properties of objects.
- Windows also display parameters to complete commands, palettes of controls, and messages (Figure 3.4).
- Figure 3.4: different uses of windows (document and tool windows; the OCR shows only the taskbar text) with a taskbar showing "Document - WordPad" and "untitled - Paint" and the time 5:54 PM.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-03-01 | The desktop is a user's primary work area and background, and may hold stored objects and network objects. | leave | outside the desktop-only scope: operating-system shell; the web page is the work area | - |
| w95-03-02 | A taskbar anchors the interface: switching between windows, global commands and frequent objects; it can move to another edge. | leave | outside the desktop-only scope: operating-system shell element | - |
| w95-03-03 | Follow the conventions for shared shell interfaces such as the taskbar. | leave | outside the desktop-only scope: operating-system shell element; the same advice applies to the app-shell, which has its own page | - |
| w95-03-04 | Add the application to the Start menu by placing a shortcut icon in the Programs folder. | leave | outside the desktop-only scope: installation and Start menu registration | - |
| w95-03-05 | Place a taskbar button for each primary window and show the full title in a pop-up when the button text is shortened. | leave | outside the desktop-only scope: operating-system taskbar | - |
| w95-03-06 | Keep a minimised window's button; remove it on close. | leave | outside the desktop-only scope: operating-system taskbar | - |
| w95-03-07 | Make taskbar buttons drop targets that activate their window on drag-over. | leave | outside the desktop-only scope: operating-system taskbar; the same idea (spring loading) is in apple-foundations/drag-and-drop.md | - |
| w95-03-08 | Put status or notification indicators in the status area even when the application is inactive. | leave | outside the desktop-only scope: operating-system notification area | - |
| w95-03-09 | Use icons to represent objects, not only minimised windows. | adopt | | icons |
| w95-03-10 | Provide and register icons for the application file and its document or data files. | leave | outside the desktop-only scope: icon registration and file associations | - |
| w95-03-11 | Use the system icons (computer, network, folder, shortcut with link symbol, saved search, recycle bin, control panel) with their stated meaning. | adapt | A folder, a link-overlay shortcut and a trash icon from the guide's own icon set, keeping the meanings; the other system icons have no counterpart. | icons |
| w95-03-12 | Icons open into windows; windows view and edit information and show content and properties, command parameters, control palettes and messages. | adapt | Objects open into a page, panel, dialog or message from the same set of components. | layout, popover-dialog |
