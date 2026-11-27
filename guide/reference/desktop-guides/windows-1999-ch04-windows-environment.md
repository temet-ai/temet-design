---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Microsoft Windows User Experience: Chapter 4 The Windows Environment"
document: windows-1999
chapters:
  - "Chapter 4 The Windows Environment"
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 68-75 (printed pages 47-53; the chapter title page is PDF page 69, printed 47)
read: in full
---

# Chapter 4 The Windows Environment (Windows 1999)

## What it covers
The chapter introduces the shell elements the user controls and your application interacts with. Sections in order: The Desktop; The Taskbar (The Start Button, The Quick Launch Bar, Window Buttons, The Status Notification Area); Icons; Windows. The real title is "The Windows Environment".

## Principles
- The desktop is the user's primary work area and private workspace, not only a background.
- The taskbar is a home base, an operational anchor for the interface, shared across applications.
- Icons are pictorial representations of objects; applications supply and register icons for their files.
- Windows are the means of viewing and editing information, and of showing parameters, palettes and messages.

## Rules and values
### The Desktop
- Figure 4.1: the desktop with an icon, the desktop itself, Start button, Quick Launch, window button, taskbar and status notification area.
- The desktop fills the screen and is the visual background for all operations; it is a convenient place for objects stored in the file system; on a networked computer it is a private workspace to browse and access network objects.

### The Taskbar
- The taskbar switches between open windows and gives access to global commands and frequently used objects.
- The user can configure the taskbar, including moving it to another screen edge (Figure 4.2: the taskbar at the right edge with window buttons stacked, the clock at the bottom).
- The taskbar gives access to your application and provides notifications even when the application is not active; its conventions are shared across applications.

### The Start Button
- The Start button at the left of the taskbar shows a menu with commands for opening or finding files.
- Add a Start menu entry at installation by placing a shortcut icon in the system's Programs folder.

### The Quick Launch Bar
- Next to the Start button; easy access to the Web, e-mail, the desktop and other basic services, and to programs or icons the user uses most. It is generally reserved for the user to customise; read Chapter 11 before adding a program.

### Window Buttons
- Opening an application opens a primary window and puts a button for it on the taskbar; the button gives access to the window and switches between applications.
- The taskbar sizes buttons automatically to fit as many as possible. When the title is abbreviated the taskbar shows a ToolTip with the full title (Figure 4.3).
- A minimised window keeps its button; a closed window loses it.
- Dragging an object onto a taskbar button and holding the pointer there opens the window so the object can be dropped inside it.

### The Status Notification Area
- At the opposite end of the taskbar from the Start menu; by default holds the clock and the volume indicator. Chapter 11 says when to add entries.

### Icons
- Icons appear on the desktop and in windows. Supply and register icons for your application file and its associated document and data files.
- Basic object icons:

| Icon name | Type | Function |
|---|---|---|
| My Computer | System folder | Provides access to a user's private storage. |
| My Network Places | System folder | Provides access to the network. |
| Folder | Folder | Provides organisation of files and folders. |
| Shortcut to My Favorite Folder | Shortcut | Provides quick access to another object. A shortcut icon uses the icon of the type of file it is linked to, overlaid with the link symbol. |
| Windows Explorer | Application | Displays the content on a user's computer or on the network. |
| Recycle Bin | System folder | Stores deleted files and folders. |
| Control Panel | System folder | Provides access to the properties of installed devices and resources (fonts, monitors, keyboards). |
| My Documents | System folder | Standard location for storing user-generated document and data files. |
| My Pictures | System folder | Standard location for storing user-generated picture files. |

### Windows
- Windows open from icons. They view and edit information and show the content and properties of objects.
- Windows also display: parameters and user input needed to complete commands; palettes of options, settings or tools; messages informing the user of a situation. Figure 4.4 shows the different uses of windows.
- See Chapter 7 "Windows" and Chapter 9 "Secondary Windows" for detail.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-04-01 | The desktop is the user's primary work area and private workspace for objects they store. | leave | outside the desktop-only scope: the operating-system desktop is shell plumbing, not an application surface. | - |
| w99-04-02 | The taskbar is a configurable home base for switching windows and reaching global commands; it can move to another screen edge. | leave | outside the desktop-only scope: the operating-system taskbar. The idea of a persistent home-base navigation is covered by nav-bar and app-shell. | - |
| w99-04-03 | The taskbar gives access to the application and notifications even when it is not active. | leave | outside the desktop-only scope: operating-system taskbar notifications. | - |
| w99-04-04 | Start menu entries are added by placing a shortcut in the Programs folder. | leave | outside the desktop-only scope: Start menu registration is installation plumbing. | - |
| w99-04-05 | The Quick Launch bar is reserved for user customisation. | leave | outside the desktop-only scope: Windows Quick Launch toolbar. | - |
| w99-04-06 | Each open primary window has a taskbar button; the button is sized automatically; a ToolTip shows the full title when abbreviated. | adapt | Tabs or list items truncate long titles with an ellipsis and show the full title in a tooltip. | tabs, nav-item, tooltip |
| w99-04-07 | A minimised window keeps its button; a closed window loses it. | leave | outside the desktop-only scope: taskbar behaviour for minimised windows. | - |
| w99-04-08 | Dragging an object onto a taskbar button and holding opens the window to drop into. | adapt | Hovering a dragged item over a tab or nav item for a moment activates it so the item can be dropped inside. | tabs, nav-item, interaction |
| w99-04-09 | The status notification area holds the clock and volume by default. | leave | outside the desktop-only scope: operating-system notification area. | - |
| w99-04-10 | Supply and register icons for the application and its document and data files. | adapt | Supply an icon for the application and each item type shown in lists; no file-type registration. | icons |
| w99-04-11 | Basic object icons: My Computer (private storage), My Network Places (network), Folder, Shortcut (type icon with link overlay), Windows Explorer, Recycle Bin, Control Panel, My Documents, My Pictures. | leave | outside the desktop-only scope: Windows system object icons. The shortcut-with-link-overlay idea is a pattern: a link badge on the type icon. | - |
| w99-04-12 | A shortcut icon uses the icon of the linked file's type with a link symbol overlaid. | adapt | An alias or link item shows its target type's icon with a small link badge. | icons |
| w99-04-13 | Windows view and edit information and show content and properties of objects. | adopt | | surface, tool-page |
| w99-04-14 | Windows also show command parameters and input, palettes of options or tools, and messages. | adopt | Dialogs for parameters, panels for palettes, messages for situations. | popover-dialog, panel, messages |
