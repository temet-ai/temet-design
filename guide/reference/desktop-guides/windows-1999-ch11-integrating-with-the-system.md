---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Microsoft Windows User Experience: Chapter 11 Integrating with the System"
document: windows-1999
chapters:
  - Chapter 11 Integrating with the System
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 293-339 (printed pages 271-317)
read: in full
---

# Chapter 11 Integrating with the System (Windows 1999)

## What it covers
How an application fits the operating system: the file system, the registry, installation and removal, and the shell (taskbar, Control Panel, Recycle Bin, Active Desktop, Web views, themes, system sounds, desktop toolbars, full-screen display, folders), then networks, hardware devices, multiple monitors and Plug and Play. The chapter says it is an overview and that some conventions need the Platform SDK. Most of it is operating-system plumbing; the rules that reach a design system are file naming and display, notification, full-screen display, remembering window state and sound as feedback.

## Principles
- Users value seamless integration between the system and their applications.
- Integration with the file system matters to the smooth operation of the application and to the usability and reliability of the whole system.
- Convenience must not clutter shared places (Start menu, desktop, Quick Launch, status notification area).
- Notify without interrupting: flash and balloon rather than a message box over the active window.
- The more often a sound plays, the less obtrusive it should be.
- The network is an expansion of the user's local space; its interface must not be more complex than the desktop.
- Let users choose: warn and ask before taking over file types or adding shell extensions; make notification icons off by default.

## Rules and values
### Using the File System
- The file system is one of the most significant application services of Windows.

#### Location of Files
- Store application files and files it generates in system-defined folders (Program Files, My Documents, Application Data). Avoid putting files in the root folder of the user's disk unless the user chose it as the target.
- These locations keep user data and application code apart, ease administration and backup, support shared use, and make the system more robust.

| Folder | What to store |
|---|---|
| My Documents | User-created documents or data files |
| My Documents\My Pictures | User-created images, including those from cameras or scanners |
| Program Files\Application Name | Read-only implementation files and libraries or samples |
| Program Files\Common Files\Company Name | Shared services or components |
| Documents and Settings\User Name\Application Data\Application Name | User-customisable per-user application data available to roaming users |
| Documents and Settings\User Name\Application Data\Local Settings\Application Name | Discardable or local per-user application data not needed for roaming users |
| Documents and Settings\All Users\Application Data\Application Name | Other local-user dynamic data that applies to all users |

- The SHGetFolderPath() API (Shfolder.dll) finds the locations and localised names of the standard folders.

#### Program Files
- Create a subfolder in Program Files for read-only files: executables, .dll files, Help files, clip art and other fixed library files, support files. Shared components (such as .dll files) can go in Common Files.
- Set the hidden file attribute for files the user should not reach directly.
- Consider special folders for documents, templates, conversion tools or other files the user accesses directly.

#### Documents and Other User-Created Data Files
- Save all user-created documents in My Documents; make it the default location of the Save As dialog. Save user-generated images in My Pictures.
- Avoid creating your own subfolders in My Documents and My Pictures unless the application generates several related files; then keep the related files together in a structure.

#### Application Data
- Put other files the user does not access directly in Application Data: custom dictionaries, mail stores, user history and other caches, index files, log files. With several applications, make a company-name folder with a subfolder per product.
- Three Application Data folders: User Name folder (per-user customisation files; for Windows 2000, C:\Documents and Settings\user name); Local Settings folder (per-user files that do not roam, such as discardable data or temporary files); All Users folder (local data common to all users, such as log files, hidden databases, index files).

### File Naming Conventions
- Avoid cryptic file names and obscure abbreviations. Long file names (up to 255 characters) allow comprehensible names.
- Always use the long file name when displaying a file name. A long name can contain any character except `\ / : * ? " < > |` (OCR shows only `\ < >` clearly, PDF page 296).
- When the application supplies a name automatically, use a name that says how it was created: the application-supplied type name or short type name as the proposed name, for example "worksheet" or "document".
- If a file of that name exists in the target folder, add a number at the end, for example "Document (2)", using the first number of an ordinal sequence that does not conflict.
- The system creates an MS-DOS alias automatically.
- Do not display file name extensions (the "dot 3 extension") unless the user chose to display extensions or the file type is not registered. Use SHGetFileInfo() or GetFileTitle to display names correctly by user preference.
- Do not use extensions to tell forms of the same type apart. A backup of a file is "Backup of file name.ext" (existing extension kept) or an equivalent, not "file name.bak". Do not use a Windows extension unless the file fits the type description.
- When saving, preserve the creation date and other attributes stored apart from the content. If the application writes a temporary file, deletes the original and renames the temporary file, copy the creation date, security information and other external data from the old file to the new one (ReplaceFile() in Windows 2000 does this).
- A copy gets "Copy of" in its name, for example "Copy of Sample". If that prefix is already used, add a number in parentheses: "Copy (2) of Sample". Links use the prefix "Link to" or "Shortcut to".
- Support UNC paths: `\\Server\Share\Folder\Filename.ext`. They let users browse the network and open files without explicit connections.
- Wherever possible show the full name of a file (without extension). The characters shown depend on font and context; supply enough that users can tell names apart, allowing for prefixes such as "Copy of" or "Shortcut to". If the name is truncated, add an ellipsis at the cutoff.
- Where a name is displayed and cannot be edited, abbreviate path names with ellipses: keep at least the first two entries at the start and at the end, with ellipses for the middle, for example `\\My Server\My Share\...\My Folder\My File`.
- An icon for a network resource is labelled with the resource name. When the network context must show without a UNC path, use "Resource Name on Computer Name".

### Shared User Data Files
- A file stored in the shared network space must be readily accessible to all users and designed to be opened by several users at once. The level of concurrent access depends on the file type (by word, paragraph, section, page and so on).
- Give clear visual cues about what can be changed and what cannot.
- When concurrent access is hard to support, offer the option to open a copy if the original is already open.

### Disk Cleaners
- If you provide a temporary file cache the user can empty, register a Disk Cleanup manager (a COM object implementing IEmptyVolumeCache). The system dialog for managing temporary storage (from the low-disk-space message box, the Maintenance Wizard, the disk properties window) calls it.

### Using the Registry
- The registry is the central configuration database for user, application and computer information. It is not for direct user access, but its content decides the icons, commands and features shown for files, and eases administration and removes redundant information.
- Example entries show only the hierarchy of keys. An application should never fail to write an entry because it is already installed: use the registry creation functions.

#### Registering New File Types
- Every file the program creates, even hidden or rarely seen, should have a registered type so users can understand how any file was made. Use conventional Windows types where possible. For unique types, at least register an icon and a friendly type name. Files users should not modify can be registered with a NoOpen option.
- Each registered type needs at least two entries: a file name extension key and a file type (class) identifier key.

#### The File Name Extension Key
- Create a subkey of HKEY_CLASSES_ROOT named for the extension including the period (`.ext = FileTypeIdentifier`).
- Consider a longer extension (four to five characters) to reduce collisions.
- The file type identifier (Prog ID) is a unique string used internally, not shown to users, not localised.
- Avoid assigning several extensions to one identifier; each extension should have a unique identifier so users can tell types apart. Utility files users never touch still get an extension (and icon), preferably the same extension, and the hidden attribute.
- Define unique identifiers, check the registry so you do not overwrite existing extension entries, and avoid common system extensions. To support an existing type see Taking Over a File Type.

#### The File Type Identifier Key
- Using the same string, create a class-definition key whose default value is the type name. Under it go shell and COM properties. Include it even with no extra information: it labels the type and registers the icon.
- The type name (MainUserTypeName) is the human-readable form of the identifier and should convey the object's name, behaviour or capability.

| Element of a type name | Function |
|---|---|
| Company name | Communicates product identity |
| Application name | Indicates which application activates the data object |
| Data type | Basic category of the object (drawing, spreadsheet, sound); at most 15 characters |
| Version | Distinguishes versions of the same basic type; may be used for upgrades |

- Use book title capitalisation; at most 40 characters. Recommended forms:
  - Company Name Application Name [Version] Data Type, for example "Microsoft Excel Worksheet".
  - Company Name-Application Name [Version] Data Type, when company and application name are the same, for example "ExampleWare 2.0 Document".
  - Company Name Application Name [Version], when the application name describes the data type, for example "Microsoft Graph".
- Type names give users a precise language for objects and make them aware of an object's type and behaviour.
- Also supply a short type name (the data type part). COM applications always include one. Use it in drop-down and shortcut menus; a Microsoft Excel Worksheet is just "Worksheet" on menus. Register it as AuxUserType 2 under the CLSID subkey.
- If no short name is registered, use the full type name. Controls showing the full type name need room for 40 characters; for the short name design for 15 characters.

#### Registering Icons
- Register an icon for every data file type that users should tell apart. Create a DefaultIcon subkey whose value is the file containing the icon and an index (`path[,index]`). A positive number is the icon's position in the file; a negative number is the inverse of the icon's resource ID. The application's own icon is always the first icon resource, so data file indexes are greater than 0.
- Instead of the executable, register a .dll, .ico or .bmp file.
- If no icon is registered, the system derives one from the registered application's icon, or a generic icon. These do not make files uniquely identifiable, so design and register icons for both the application and its data file types.
- Include 16-colour and 256-colour versions at 16 x 16, 32 x 32 and 48 x 48 pixels. (See Chapter 14.)

#### Registering Commands
- Many icon commands (Send To, Cut, Copy, Paste, Create Shortcut, Delete, Rename, Properties) come from the container (folder or desktop). You provide the icon's primary commands, called verbs, such as Open, Edit, Play and Print, and may register others, even for other file types.
- Register a shell subkey, a subkey per verb, and a command subkey per menu command name (`shell [= default verb][,verb2...]`; `verb [= Menu Command Name]`; `command = pathname [parameters]`).
- A verb is a language-independent name of the command. For verbs other than "open", "print", "find" and "explore" you must supply menu command names localised for the Windows version. Windows supplies localised names and access keys for those four. The menu command name is the default value of the verb subkey.
- The names appear on a folder's File menu or the icon's shortcut menu, at the top. The order of verbs in the shell key's value sets the order; the first verb is the default command.
- Capitalisation follows the menu command name value (the system capitalises Open, Print, Explore, Find). An ampersand before a character sets the access key; otherwise the first letter is the access key.
- Provide the application path (or a DDE command string); command-line switches are allowed; `%1` is the placeholder for the selected file. Example: `analyze = &Analyze`, `command = C:\Program Files\Stock Analysis\Stock.exe /A`.
- Each command may use a different application.
- A file type users should not open gets a NoOpen value (optional message text). The system warns the user when opening; it does not prevent it.

#### Supporting the New Command
- Registered types appear in the New command on desktop and folder menus and in the Open and Save As common dialogs, so users create an object without finding the application (a more data-centred design).
- Register a ShellNew subkey under the type's subkey with one of four methods:

| Value name | Value | Result |
|---|---|---|
| NullFile | (none) | Creates an empty file of this type |
| Data | binary data | Creates a file containing the data |
| FileName | path | Creates a file by copying the specified file |
| Command | file name | Carries out the command (for example runs a wizard) |

- The system provides a unique file name from the registered type name.
- With FileName, store the template in the system-managed Templates folder (SHGetFolderPath with CSIDL_TEMPLATES or CSIDL_COMMON_TEMPLATES) so a roaming user does not break a full path.

#### Enabling Printing
- If files can be printed, include a "print" verb under the shell subkey. Print then shows on the icon's shortcut menu and the folder's File menu.
- Also register Print To so a file can be dragged onto a printer icon. Print To is on no menu; the printer's shortcut menu (secondary-button drop) has Print Here as default.
- Preferably print without opening the application's primary window (for example a switch such as `WordPad.exe /p`).
- Show feedback that printing started and its progress, for example a modeless message box "Printing page m of n on printer name" with a Cancel button; a progress indicator may be included.

#### Supporting InfoTips
- For a new file type include an InfoTip description; the system shows it as a ToolTip when the pointer is over an icon of that type (InfoTip value on the extension subkey).
- For a shortcut to a program in the Programs folder of the Start menu, put a text description in the Comment field of its properties.

#### Setting Other File Type Values
- An EditFlag value can mark a type safe to download or keep it out of the Recent Documents folder.

#### Taking Over a File Type
- To handle another application's type or a common type (text, HTML), take over the "open" verb so opening or double-clicking runs your application. Other verbs may also be taken or added.
- Always warn the user during installation before taking over a type, and offer the choice. With a silent install, do not take over or ask until the user runs the application.
- Always store the previous association, provide an option in the application to restore it, and restore it automatically on uninstall.
- In Windows 2000, an association the user changed explicitly is kept even if you overwrite it.

#### Registering NoOpenWith
- If the application supports only its own type, or an .exe does a very specific job, keep it out of the system's Open With dialog by adding a NoOpenWith subkey under the Applications entry.
- Types the user cannot open (a NoOpen subkey on the Prog ID) suit files that could be corrupted by opening; they remain reachable through Open With.

#### Registering Application State Information
- Store state information in the registry (the data once kept in .ini files): subkeys under Software in HKEY_LOCAL_MACHINE (computer-specific) and HKEY_CURRENT_USER (user-specific), as CompanyName\ProductName\Version.
- Use the registry instead of initialisation files where possible.
- Save state whenever appropriate, for example when the user closes the primary window. In most cases restore a window to its previous state when the user reopens it.
- When the user shuts down with the window open, you may store state so it is restored at the next start: write the state in your HKEY_CURRENT_USER entries on the shutdown notice, and add a value to the RunOnce subkey (Software\Microsoft\Windows\CurrentVersion) with a command line (for example `WordPad Document 1 = C:\Program Files\Wordpad.exe Letter to Bill /restore`). Several instances can have an entry each or one consolidated entry.
- Use Run and RunOnce sparingly: many windows at once at start of a session is a bad experience. Windows 2000 can serialise them.
- A RunOnce entry under HKEY_LOCAL_MACHINE runs before start-up, for applications needing user input that affects how Windows starts; it affects all users. RunOnce entries are removed automatically, so always save state at shutdown. Run entries run after start and are kept (for example a virus checker). A file or shortcut in the Startup folder does the same.
- Restoring depends on the application and data files being available; if deleted or on another network login, state may not be restored.

#### Registering Application Path Information
- "Per application" paths: register an AppPaths subkey under HKEY_LOCAL_MACHINE named for the executable, default value its path; an optional Path value gives the location of .dll files. The system uses it when the file is not found on the PATH (the Run command or a shortcut with no path). The system updates it when the user moves or renames the executable in the shell.
- Register system-wide shared .dll files under SharedDLLs, incrementing the usage count if the file exists.

#### Adding Features to File Types
- Shell extensions (COM in-process .dll objects) add menu items or property pages to other file types, instance icons, drag-and-drop support, and file-transfer monitoring. Use them judiciously: they add to the user's existing interface.
- If extensions change interfaces of files other than your own, tell users during installation, let them accept, and give a way to disable or remove them.

| Handler | Function |
|---|---|
| Shortcut (context) menu handler | Adds menu items to the shortcut menu for a file type |
| Drag handler | Supports OLE data transfer for drag-and-drop of a file type |
| Drop handler | Does something when the user drops objects on a file type |
| Nondefault drag-and-drop handler | Shortcut menu handlers called when the user drops with the secondary button |
| Icon handler | Per-instance icons or icons for all files of a type |
| Property sheet handler | Adds pages to a file object's property sheet |
| Copy-hook handler | Called when a folder or printer is about to be moved, copied, deleted or renamed; can allow or prevent it |
| Thumbnail extractor | Shows the type in thumbnail view and the Web view preview |
| Details handler | Adds columns to the folder details view |

### Installation
- Following these rules improves stability, reduces clutter of irrelevant files when browsing, reduces redundancy of common files and eases updates.
- Support the Windows Installer (or a third-party toolkit that does): install, uninstall, on-demand features, repair; integrates with Add/Remove Programs and Active Directory.

#### Copying Files
- Avoid copying into the Windows folder or its System subfolder (locked-down computers may not allow it). Create one folder named for the application in Program Files (or the user's chosen place) with the executable, for example My Application\My Application.exe.
- In it, create a subfolder named System for support files users do not access (.dll, Help). Hide the support files and the System folder and register its location as the Path value in App Paths.
- Shared file install steps: (1) check whether the file is present; (2) if present, compare date and size to see if it is the same version; if so increment its usage count; (3) if yours is not more recent, do not overwrite; (4) if absent, copy it. (Ver.dll helps with version checks.)
- The Windows System folder is for system files only; avoid it unless needed for compatibility. If you store a file there, register it under SharedDLLs.
- Files shared only among your applications go in `C:\Program Files\Common Files\Company Name`. For a suite: executables in `C:\Program Files\Suite Name`, shared support files in `C:\Program Files\Suite Name\System`; register the path under App Paths.
- Updating a shared file: ensure it is upwardly compatible, or use a different file name (for example Vbrun301.dll).
- Windows no longer needs Autoexec.bat and Config.sys; do not require them. Use App Paths to make a program reachable from the command window or Run dialog without changing PATH.
- Do not write to Win.ini or keep your own initialisation file; use the registry (per-computer or per-user, accessible across a network).
- Register the supported types and icons with the application icons, and other information such as printing.

#### Providing Access to Your Application
- Put a shortcut to the application in the Programs folder of the Start menu. Do not add an entry for every application in the product; limit Programs entries to what users use frequently.
- Do not put Readme, Help or Uninstall entries on the Programs menu.
- For several applications, one entry for the most used; other important utilities may go in a Programs folder.
- Decide whether entries are for all users or per user (user profiles).
- Avoid adding items at the top of the Start menu (for key system features and user customisation).
- Avoid adding icons to the desktop; offer an option in the application for adding a shortcut icon.
- Avoid using Quick Launch or the status notification area as a launch point: Quick Launch is for system services and user customisation; the notification area is for events and information users must respond to. Overloading defeats the taskbar and is not effective for novice and intermediate users.

#### Designing Your Installation Program
- Offer installation options:
  - Typical setup (default): common defaults, only the most common files.
  - Compact setup: minimum files needed; for conserving disk space (laptops). A Portable setup option may add function for laptop, portable and docked configurations.
  - Custom setup (experienced users): choose where to copy files and which options or features, including ones not in compact or typical.
  - CD-ROM setup: install from CD; users choose files to put on disk and files to run from the CD.
  - Silent setup: a command-line switch; no visible UI, for batch files.
- The installer must be a well-designed Windows application following this book and these guidelines:
  - Supply a default response to every option so users can step through by pressing enter.
  - Tell users how much disk space is needed before proceeding; in custom setup adjust the figure as options change; tell them if space is insufficient.
  - Offer the option to quit before finishing; keep a log of files copied and settings made for cleanup; handle a previously failed or incomplete uninstall.
  - Ask users to insert a disk only once; lay out files so a disk is not reinserted.
  - Give a visual prompt and an audio cue when the next disk is needed.
  - Support installation from any location, any valid UNC path, not only a logical drive such as A.
  - Provide a progress indicator.
  - Do not require restart unless unavoidable.
  - Avoid non-essential information: keep legal statements minimal and no Readme.
  - Keep supplemental windows to a minimum, preferably a single window; consider the wizard control or design. (See Chapter 13.)
- Name the program Setup.exe or Install.exe (or localised equivalent) in the root folder of the disk so Add/Remove Programs can run it from its Install button.

#### Installing Fonts
- Check whether the font is already present; if so rename your font file (for example append a number). After copying, register it with the system font installation interface so it is usable at once.

#### Installing Your Application on a Network
- For client-server applications provide separate installers: one lets the administrator prepare the server component; one installs client files and settings to connect to the server.
- Design the client so an administrator can deploy it over the network and it configures itself when the user starts it.
- Do not assume you can store information in the main Windows folder on a server, and do not store shared application files in the user's "home" folder.
- Support UNC paths in the installer, and use UNC paths for shortcut icons installed in the Start Menu folder.

#### Uninstalling Your Application
- Provide an uninstall program that removes the files and settings, including registry entries and Start menu shortcuts. Do not delete user-created files unless the user confirms.
- Uninstall guidelines:
  - Show a window with progress; optionally a silent mode for batch files.
  - Show clear, helpful messages for errors.
  - Decrease the usage count of each shared component; if it reaches zero, offer to delete it with a warning that other applications may use it and fail without it.
  - If installed from CD-ROM, do not require the disc to start uninstall.
  - Restore any file associations the application took over.
- Remove all files in Program Files that it uniquely owns; files you are unsure about should not have been stored there. Shared files are the exception.
- Register the uninstaller in the Uninstall subkey (HKEY_LOCAL_MACHINE\Software\Microsoft\Windows\CurrentVersion\Uninstall\ApplicationName) with DisplayName and UninstallString (the full command line, run directly, not through a batch file or subprocess). Both must be complete for the entry to appear in Add/Remove Programs.

#### Supporting AutoPlay
- Windows can run a file automatically when removable media with insertion notification (CD-ROM, PC Card, hard disk, flash ROM card) is inserted. AutoPlay allows a custom icon for the media type, a custom program started automatically, and custom shortcut menu entries for the media icon.

### Using System Settings and Notifications
- The system provides standard metrics and settings (colours, fonts, border width, drag rectangle for detecting a drag start) and notifies running applications when they change.
- At start, query the system and set your interface to match, for visual and operational consistency. Adjust when the system notifies you of changes. (GetSystemMetrics, GetSysColor, SystemParametersInfo, WM_SETTINGCHANGE.)

### Integrating with the Shell
- Programming interfaces let you extend the shell and build similar conventions in your own application.

#### Taskbar Integration
##### Taskbar Window Buttons
- A primary window gets a taskbar button automatically and loses it when closed. A background application that needs no primary window should provide reasonable control through the application icon's commands and should have no taskbar entry. Secondary windows should not appear as taskbar buttons.
- Dragging an object over a taskbar button restores the window so the user can drop it there.

##### Quick Launch Toolbar
- Unless the application replaces a user system service (a browser or e-mail service), do not pre-install an icon on Quick Launch; it is for user customisation.

##### Status Notification
- The taskbar is a shared resource: add only information that is global or that the user needs to monitor while working in other applications.
- Do not install a status notification icon automatically just to give access to features or properties; it adds clutter for typical users. You may offer an option to show it, always off by default.
- Present status as a graphic supplied by the application (Figure 11.1: Status indicator in the taskbar, small icons at the right end beside the clock).
- A status indicator must support:
  - A click with the primary button shows a pop-up window with further information or controls (the speaker indicator shows a volume control). Use a pop-up window, not a dialog, so a click elsewhere dismisses it. Place it near the indicator. Avoid other secondary windows, which need explicit dismissal. If no information or control applies, show nothing.
  - A click with the secondary button shows the object's shortcut menu with commands that open property sheets or related windows (audio properties, Volume Control mixer).
  - A double-click carries out the shortcut menu's default command.
  - A ToolTip says what the indicator represents (its name, a value, or both).
  - An option to not show the indicator, preferably in the object's property sheet; offer another way to convey the status when it is off.
- Use balloon tips for message notifications on the taskbar icon: they draw attention or tell of state changes that need no immediate interaction.

##### Message Notification
- When the window is inactive but needs to show a message, avoid showing a message box over the active window and switching focus. Flash the title bar and taskbar window button; when the user activates the window, show the message box.
- Flash at the system's cursor blink rate so users can set a comfortable frequency.
- Rather than flashing continually, flash a limited number of times (for example three) and leave the button highlighted so the user knows a message is pending (Figure 11.2: Flashing a taskbar button to notify a user of a pending message).
- The status notification area and balloon tips are less intrusive alternatives to a message box. After the user resolves the condition, remove the icon and balloon tip.

#### Control Panel Integration
- Control Panel objects configure overall settings of the operating environment. An application can add an object or add property pages to existing objects.

##### Adding Control Panel Objects
- Create a Control Panel object (CPL) only when the settings: represent a Windows system component (not application-centric); are user-oriented, not administrator-oriented (those use policy interfaces); are best designed for manual interaction (automatable settings do not appear); need high, centralised visibility; are pervasive with significant impact on interaction (mouse, keyboard); cannot logically extend existing UI (extend existing CPLs with extra pages instead, for example Display for a graphics adapter); are not for product support (for help desk settings include a program in the application's folder or utilities folder); provide parameters users are likely to change and not only status.
- Choose a user-friendly name that generically describes the function, not a technology. Icon consistent with Windows guidelines; may represent a product (a type of mouse) but keep the name generic.
- For an object such as keyboard or mouse, the icon name is "[object]" and the window title "[object] Properties". For a concept such as Regional or Accessibility, use the concept name plus "Options" ("Regional Options") for both icon and window title.
- Use a single secondary window, typically a property sheet or wizard, for the settings.
- A CPL is a .dll with the .cpl extension in the Windows System folder.

#### Recycle Bin Integration
- If the application deletes files, support the Recycle Bin through the system file operation interfaces (SHFileOperation).
- Support OLE drag and drop into the Recycle Bin. The bin cannot store application data, so support Undo to restore data after a drag to the bin, and/or show a warning message box that the data will be deleted permanently.

#### Creating Active Desktop Items
- Active Desktop items deliver content to the desktop without a window. They are not visible or accessible to many users, so never make one the sole interface to the application or data.
- Keep It Simple, Small, and Unobtrusive: desktop space is limited and an active work area. Limit the update area even for continuous content (stock or news ticker) to avoid distraction and performance cost. Obtrusive items get removed.
- Avoid Relying on an Active Connection: items are often viewed offline; support caching of updated content and consider showing when the content was last updated.
- Make It Personal: let users customise the content (specific stocks or news types).

#### Creating Folder Web Views
- Web views are HTML pages that form a backdrop for folders. Keep the design simple and relatively passive.
- Corporate branding is an example use (Figure 11.3: Example of a Web view, the Control Panel folder with a left panel of text and links, and 24 object icons).
- Use branding only in Web view folders, not in dialog boxes (Add/Remove, Search, Printer, Organize Favorites, Http Errors). Branding uses scarce screen space, especially in smaller formats, and may be replaced by Plus Pack themes.

#### Creating Themes
- A theme is a collection of visual and audio system settings for a consistent design across Windows. Elements: wallpaper; icons (at least My Computer, My Documents, Network Neighborhood, Recycle Bin full and empty); pointers (the fourteen standard system pointers); system sounds (the 20 system sounds); Web views; one or more screen savers; palette (colour) settings; display scheme (fonts, font sizes, icon spacing, system colour scheme, desktop background colours).
- Design guidelines: all sounds at the same reasonable volume and fitting together as a collection; pleasant, natural sounds that do not annoy with use; consider multi-monitor and password protection for screen savers; colour scheme with sufficient contrast, especially for readable fonts; wallpapers not cluttered, so screen-saver and desktop content do not conflict; pointers with obvious hotspots; icons for all recommended sizes and colour palettes; some consistency between screen saver and wallpaper.
- Install all elements in a single folder; define and register a theme file (ASCII text) with path names to all elements.

#### Creating System Sounds
- System sounds should be subtle. There is no overall amplitude control, so set the relative amplitude of each sound: critical notification sounds slightly louder than frequent window open and close sounds. Do not normalise individual sounds. Compare new sound amplitudes with the default Windows event sound.

| Sound event | When it plays |
|---|---|
| Asterisk | An information message box giving results of a command appears |
| Close program | Users quit a program |
| Critical Stop | A critical message box about a serious problem needing intervention appears |
| Default sound | A program indicates a process has finished, an invalid click, or a generic notification |
| Empty Recycle Bin | Users empty the Recycle Bin |
| Exclamation | A warning message box asks for input before proceeding |
| Exit Windows | Users shut down Windows |
| Maximize | A window is maximised |
| Menu command | A command is chosen from a menu |
| Menu popup | A menu or submenu appears |
| Minimize | A window is minimised |
| New Mail Notification | A new mail message arrives |
| Open program | Users start a program |
| Program error | A General Protection fault and message appear |
| Question | A message box with a question mark appears (older cautionary messages phrased as a question) |
| Restore Down | A window is restored from maximised |
| Restore Up | A window is restored from minimised |
| RingIn | An incoming call |
| RingOut | An outgoing call |
| Start Windows | Users log on |

- Applications can add their own sound events.

##### Format
- Sounds must be .wav; 8-bit or 16-bit, up to a 44K sample rate, mono or stereo, may be compressed. Recommended: 16-bit, 22kHz.
- The format depends on the target platform: sounds go through only one translation, so a 16-bit stereo ADPCM-compressed file cannot play on an 8-bit card. If compressing, use 16-bit mono; if not, 16-bit stereo works on most systems.
- Use commercial tools with good down-sampling to make final sounds (Sound Recorder is adequate).

##### Guidelines for Sounds
- Sounds complement their graphical or functional event; the most common ones convey functional or navigational information about what the user is doing.
- The more often a sound plays, the less obtrusive it should be; subtle, even barely noticeable, except for infrequent novelty applications or themes. A good scheme is barely noticeable but missed if absent.
- Reflect the physics of the dominant interface metaphor (a bird chirp on every new window is fine only for a novelty children's theme).
- Shorter sounds for the most common notification and alert sounds. Five seconds would not suit Menu popup but might suit Exit Windows.
- Avoid repetitive sounds with too much low-frequency content (a swish for Open or Close program should not sound like a stormy wind gust); equalisation that cuts low frequencies helps users tolerate repetition.

##### Registering Sound Events
- Register events to which users can assign sound files, under HKEY_CURRENT_USER\AppEvents\EventLabels (`EventName = Event Name`, a readable name shown in Control Panel). The application must trigger the event.
- Defining as many sound events as possible helps users who need additional feedback (visual and some cognitive impairments). You need not give default sounds to all events; simply assign none by default.
- Always specify sounds through registry entries, not file names or resources, which Control Panel cannot customise and accessibility aids cannot interpret.
- Always trigger the standard sound events for equivalent actions (a critical message box equivalent plays SND_ALIAS_SYSTEMEXCLAMATION).

#### Creating Application Desktop Toolbars
- Desktop toolbars (access bars, appbars) work like the taskbar. First consider whether the tasks need one: it can reduce the visible work area of all applications. Include one only for frequently used interfaces that apply across applications. If it applies to specific applications, consider removing it when they close. Make it optional: users can close it or choose that it not appear.
- Behave like the taskbar: support auto-hide (visible only when the pointer moves to the screen edge); the system supports auto-hide for one desktop toolbar per display edge. Support drag-and-drop transfers if it holds objects that support transfer.
- Support undocking and redocking. An undocked toolbar is a palette window that no longer constrains other windows; with Always on Top, it stays above other application windows. (See Chapter 8.)
- Provide a shortcut menu for the toolbar as a whole (Close, Move, Size, Properties). Do not include commands that are on the toolbar itself (Minimize All Windows). If system customisation does not fit, provide your own property sheet.
- Show it when a specific application runs, or as a separate application with a shortcut in the Startup folder. Set initial size and position so it does not interfere with other desktop toolbars or the taskbar. Several can dock on one edge; the taskbar goes outermost when sharing an edge.

#### Supporting Full-Screen Display
- Windows can occupy the full display, overriding taskbar and toolbar clipping. Use it only for very special circumstances such as a slide presentation, and only when users explicitly choose a command for it.
- Make it easy to return to normal: for example an on-screen button; keyboard interfaces such as alt+tab and esc should restore the display automatically.
- Auto-hide of the taskbar and desktop toolbars may be enough: consider it before requiring full screen. Advising users to close or hide desktop toolbars may give enough space.
- Some users depend on accessibility aids that must stay visible (an on-screen keyboard). In full-screen mode they may position themselves over your window; do not prevent it by requiring your window always on top.

#### Using the Folder Metaphor
- If you use the folder metaphor for collections, support the full range of folder behaviours: drag-and-drop; property sheets on contained objects; large icon, small icon, list and details views; Web view of contents; common commands for contents (Cut, Copy, Paste, Rename, Delete, Create Shortcut); standard file verbs (Open, Edit).
- If you cannot provide reasonable consistency, use a list box or list view control in a dialog box instead.

### Supporting Network Computing
- The network is an expansion of the user's local space; the interface for network objects must not differ significantly from or be more complex than the desktop.
- Use UNC paths for objects in the file system (transparent network access).
- Use system-supported user identification to determine access; no separate password interface.
- Adjust window sizes and positions to the local screen properties.
- Do not assume a local hard disk (diskless workstations).

### Supporting Hardware Devices
- Avoid your own setup and configuration UI for a device; use the system interfaces and conventions (Device Manager supports basic property settings; extend with an Advanced tab on the system property sheet).
- Avoid adding objects to Control Panel, taskbar notification or the Start menu for a device except as this chapter recommends. See the PC Design Guide for drivers and hardware.

### Supporting Multiple-Monitor Configuration Devices
- Handle an arbitrarily large coordinate space.
- Unless the user moves a window to another monitor, show it on the primary monitor. Open secondary windows on the same monitor as their primary window unless the user moved them.
- Always open a window at the location, size and position it had last time, unless its task must start in a specific state. Check system settings and adjust windows to the latest configuration.

### Supporting Plug and Play
- Adapt to Plug and Play hardware. Examples: resize windows and toolbars as the screen size changes; prompt users to shut down and save data on a low-power warning; warn about open network files when users undock; save and close files properly when removable media is ejected or network connections break.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-11-01 | Store application and generated files in system-defined folders (Program Files, My Documents, Application Data); keep user data apart from code; avoid the disk root | leave | outside the desktop-only scope: where files live on disk is operating-system file system plumbing | - |
| w99-11-02 | Folder table: My Documents, My Pictures, Program Files, Common Files, per-user and All Users Application Data | leave | outside the desktop-only scope: Windows folder locations, not a UI design rule | - |
| w99-11-03 | Hide support files; make special folders for user-accessed documents and templates; keep related generated files together | leave | outside the desktop-only scope: file-system layout and the hidden file attribute | - |
| w99-11-04 | Default the Save As dialog to the user's documents folder | adopt | The save dialog opens at the user's documents location; images at the pictures location | popover-dialog, form |
| w99-11-05 | Avoid cryptic file names and obscure abbreviations; always show the long name | adopt | Show the full human name of an object; avoid codes in labels | writing, data-table |
| w99-11-06 | Forbidden file name characters (`\ / : * ? " < > \|`) | leave | outside the desktop-only scope: file system rule, not a UI design rule | - |
| w99-11-07 | A generated name says how the file was made (type name, e.g. "document"); on a clash add the first free number, "Document (2)" | adopt | Same scheme for new objects; the number in parentheses after the name | writing, form |
| w99-11-08 | Do not show file extensions unless the user chose to or the type is unregistered | adopt | Show display names without extensions | writing, data-table |
| w99-11-09 | Do not use extensions to tell forms of one type apart ("Backup of x.ext", not x.bak); use an extension only when the file fits the type | leave | outside the desktop-only scope: file extension and type registration rules | - |
| w99-11-10 | Preserve creation date and other external attributes when saving | leave | outside the desktop-only scope: file-system attributes handled by system calls | - |
| w99-11-11 | A copy is named "Copy of X"; a further copy "Copy (2) of X"; links "Link to" or "Shortcut to" | adapt | Duplicate names "X copy", "X copy 2" (Apple duplicates add the word "copy"); keep a number to keep names unique | writing |
| w99-11-12 | Support UNC paths (`\\Server\Share\...`) | leave | outside the desktop-only scope: network path syntax is operating-system plumbing | - |
| w99-11-13 | Show a name in full where possible; enough characters to tell names apart; add an ellipsis where truncated | adopt | Truncate with an ellipsis and give the full name in a tooltip; keep distinguishing characters visible | data-table, tooltip, typography |
| w99-11-14 | Abbreviate long non-editable paths by keeping at least the first two and last two entries and an ellipsis in the middle | adopt | Middle-truncate long paths, keeping start and end | data-table, typography |
| w99-11-15 | Label a network resource icon with its name; show network context as "Resource Name on Computer Name" | adopt | Same wording where a resource's host must show | writing |
| w99-11-16 | Files in shared network space must allow several users at once, with clear cues to what can and cannot be changed; offer a copy when concurrent access is hard | adapt | Mark read-only parts with a lock icon plus word; offer "Open a copy" in the dialog | form, status-label, popover-dialog |
| w99-11-17 | Register a Disk Cleanup manager for an emptiable temporary cache | leave | outside the desktop-only scope: COM interface registration | - |
| w99-11-18 | The registry holds the configuration that decides icons, commands and features shown for files | leave | outside the desktop-only scope: registry entries | - |
| w99-11-19 | Never fail to write a registry entry because it exists; use the creation functions | leave | outside the desktop-only scope: registry programming | - |
| w99-11-20 | Every file the program creates, even hidden, has a registered file type with an icon and friendly name | leave | outside the desktop-only scope: file type registration | - |
| w99-11-21 | Extension key: unique extensions (four to five characters), unique identifiers per extension, do not overwrite system extensions | leave | outside the desktop-only scope: registry entries and file associations | - |
| w99-11-22 | File type identifier key and class definition | leave | outside the desktop-only scope: registry entries | - |
| w99-11-23 | A type name conveys name, behaviour or capability; elements are company, application, data type (at most 15 characters) and version | leave | outside the desktop-only scope: registered type names are registry entries | - |
| w99-11-24 | Type names use book title capitalisation, at most 40 characters, in the three recommended forms | adapt | Object type labels in title case here; sentence case under the guide's writing rule; keep to 40 characters | writing |
| w99-11-25 | Use a short type name ("Worksheet") in menus; room for 40 characters for the full name, 15 for the short | adopt | Menus use the short type word; labels hold 40 characters for the full name | menu, writing |
| w99-11-26 | Register an icon per data file type, 16, 32 and 48 pixels in 16 and 256 colours; the application icon is the first resource | leave | outside the desktop-only scope: icon registration and 16-colour bitmaps; icon design itself is covered by the Chapter 14 note | - |
| w99-11-27 | Register verbs (Open, Edit, Play, Print) and menu command names; the first verb is the default; the order is set by the shell value; use an ampersand for an access key | leave | outside the desktop-only scope: registry shell verbs | - |
| w99-11-28 | Menu command names for non-standard verbs must be localised; Windows localises open, print, find, explore | leave | outside the desktop-only scope: registry shell verbs | - |
| w99-11-29 | A file type users should not open has a NoOpen value that warns without preventing | leave | outside the desktop-only scope: registry entry | - |
| w99-11-30 | The New command lists registered types in desktop, folder, Open and Save As menus so users create an object without finding the application | adapt | A New menu in the app lists object types; creation does not need the user to find the application | menu, popover-dialog |
| w99-11-31 | ShellNew value methods (NullFile, Data, FileName, Command) and templates kept in the Templates folder | leave | outside the desktop-only scope: registry entries | - |
| w99-11-32 | A printable type has a print verb and a Print To entry; print without opening the primary window | leave | outside the desktop-only scope: registry entries and printer drag and drop | - |
| w99-11-33 | Printing shows feedback that it started and its progress ("Printing page m of n on printer name" with Cancel; optional progress indicator) | adopt | A progress message with Cancel, using the progress component | progress, messages |
| w99-11-34 | Give each new file type an InfoTip that shows as a ToolTip on hover; a program shortcut uses its Comment field | adapt | A tooltip on an object row or icon describes its type | tooltip |
| w99-11-35 | EditFlag values (safe to download, keep out of Recent Documents) | leave | outside the desktop-only scope: registry entries | - |
| w99-11-36 | Taking over a file type: warn and offer the choice at installation; with a silent install, wait until first run | leave | outside the desktop-only scope: file associations | - |
| w99-11-37 | Store the previous association, offer an option to restore it, and restore it on uninstall | leave | outside the desktop-only scope: file associations | - |
| w99-11-38 | Keep an application out of Open With (NoOpenWith) | leave | outside the desktop-only scope: registry entries | - |
| w99-11-39 | Store application state in the registry under company, product and version, computer-specific in one hive, user-specific in another | leave | outside the desktop-only scope: registry entries | - |
| w99-11-40 | Save state when the user closes the primary window and restore the window to its previous state when reopened | adopt | Reopen to the last page, scroll position and open panels | app-shell, interaction |
| w99-11-41 | On shutdown with a window open, store state and a RunOnce command so the state is restored at next start; use Run and RunOnce sparingly | leave | outside the desktop-only scope: registry start-up entries | - |
| w99-11-42 | State restore depends on the application and files being available; may fail if they are gone | adapt | If the saved object is gone, open the home page and say so in an inline message | inline-message, app-shell |
| w99-11-43 | Register per-application paths (App Paths, Path value) and shared .dll usage counts | leave | outside the desktop-only scope: registry entries | - |
| w99-11-44 | Shell extensions (menu, drag, drop, icon, property sheet, copy-hook, thumbnail, details handlers): use judiciously | leave | outside the desktop-only scope: COM shell extension interfaces | - |
| w99-11-45 | Tell users during installation before extensions change other file types, let them accept, and let them disable or remove the extension | adopt | Any change to behaviour outside your own objects is opt-in and reversible in settings | form, principles |
| w99-11-46 | Support the Windows Installer, with on-demand features and repair | leave | outside the desktop-only scope: installation | - |
| w99-11-47 | Do not copy files into the Windows or System folder; one application folder in Program Files with a hidden System subfolder | leave | outside the desktop-only scope: installation and file layout | - |
| w99-11-48 | Shared file install steps (check presence, compare date and size, usage counts, do not overwrite newer) | leave | outside the desktop-only scope: installation | - |
| w99-11-49 | Shared files in Common Files\Company Name or suite folders; upwardly compatible updates | leave | outside the desktop-only scope: installation | - |
| w99-11-50 | Do not need Autoexec.bat, Config.sys or Win.ini; do not keep your own initialisation file | leave | outside the desktop-only scope: installation and system configuration files | - |
| w99-11-51 | Shortcut in the Programs folder only for frequently used applications; no Readme, Help or Uninstall entries; decide all-users or per-user | leave | outside the desktop-only scope: Start menu entries | - |
| w99-11-52 | Do not add items at the top of the Start menu, icons to the desktop, or launch points in Quick Launch or the notification area; offer an option instead | leave | outside the desktop-only scope: shell placement of application entries | - |
| w99-11-53 | Installation options: Typical (default), Compact (optionally Portable), Custom, CD-ROM, Silent | leave | outside the desktop-only scope: installation | - |
| w99-11-54 | Installer gives a default response to every option so enter steps through | adopt | The primary button is the default and enter activates it in multi-step flows | button, popover-dialog |
| w99-11-55 | Show required disk space before proceeding, updated in Custom, and say if there is not enough | adopt | Show the cost or size before a large action and update it as options change | form, inline-message |
| w99-11-56 | Let users quit before finishing; keep a log for cleanup; handle a previously failed uninstall | adopt | Every multi-step flow has Cancel and leaves no half state | popover-dialog, interaction |
| w99-11-57 | Ask to insert a disk once; visual and audio prompt for the next disk | leave | outside the desktop-only scope: removable media installation | - |
| w99-11-58 | Install from any location, any UNC path, not only a drive letter | leave | outside the desktop-only scope: installation paths | - |
| w99-11-59 | Installer shows a progress indicator | adopt | Progress component | progress |
| w99-11-60 | Do not require restart unless unavoidable | adopt | Apply settings live; ask for a restart only when needed and say why | interaction, messages |
| w99-11-61 | Keep setup free of non-essential information: minimal legal text, no Readme | adopt | Setup and first-run screens carry only essential text | writing, form |
| w99-11-62 | Keep supplemental windows to a minimum; one window if possible, a wizard design for the rest | adopt | One dialog for a short flow; stepped dialog for long ones | popover-dialog |
| w99-11-63 | Name the installer Setup.exe or Install.exe in the disk root | leave | outside the desktop-only scope: installation | - |
| w99-11-64 | Installing fonts: rename if present, register after copying | leave | outside the desktop-only scope: font installation interfaces | - |
| w99-11-65 | Network installs: separate server and client installers; self-configuring client; no shared files in the home folder; UNC paths for shortcuts | leave | outside the desktop-only scope: network installation | - |
| w99-11-66 | Provide an uninstall program that removes files, settings, registry entries and shortcuts, but never user files without confirmation | leave | outside the desktop-only scope: uninstallation | - |
| w99-11-67 | Uninstall shows progress, a silent mode, and clear error messages | adopt | Progress component; messages use the writing rules | progress, messages |
| w99-11-68 | Shared component usage count; at zero offer deletion with a warning that others may need it | leave | outside the desktop-only scope: shared .dll bookkeeping | - |
| w99-11-69 | Do not require the CD to start uninstall; restore taken-over associations; remove uniquely owned files | leave | outside the desktop-only scope: uninstallation | - |
| w99-11-70 | Register the uninstaller with DisplayName and UninstallString so it lists in Add/Remove Programs | leave | outside the desktop-only scope: registry entries | - |
| w99-11-71 | AutoPlay for removable media: custom icon, program and shortcut entries | leave | outside the desktop-only scope: removable media and operating-system AutoPlay | - |
| w99-11-72 | At start query system metrics and settings (colours, fonts, border width, drag rectangle) and follow changes | adapt | Read system colour scheme, text size and reduced-motion preference and follow changes; the drag threshold is a token | accessibility, interaction, motion |
| w99-11-73 | A primary window gets a taskbar button; background applications have none; secondary windows have none | leave | outside the desktop-only scope: taskbar buttons are operating-system shell | - |
| w99-11-74 | Dragging an object over a taskbar button restores the window | leave | outside the desktop-only scope: taskbar drag and drop | - |
| w99-11-75 | Do not pre-install a Quick Launch icon unless replacing a user system service | leave | outside the desktop-only scope: Quick Launch | - |
| w99-11-76 | Put only global or monitored information on the shared taskbar; no automatic notification icon just for access; offer an option, off by default | leave | outside the desktop-only scope: taskbar status notification area | - |
| w99-11-77 | Status shown as an application-supplied graphic | adapt | A status indicator is icon plus word plus colour | status-label |
| w99-11-78 | Primary click on a status indicator shows a pop-up with more information or controls near it; dismissed by clicking elsewhere; shows nothing if none applies | adopt | Popover anchored to the indicator, light dismiss | popover-dialog, status-label |
| w99-11-79 | Secondary click on a status indicator shows a shortcut menu with commands for property sheets and related windows | adopt | Context menu on the indicator | menu |
| w99-11-80 | Double-click on a status indicator runs the default command of its shortcut menu | adopt | | interaction |
| w99-11-81 | A ToolTip says what the status indicator is (name, value, or both) | adopt | | tooltip |
| w99-11-82 | An option to hide the status indicator, preferably in the object's properties, with another way to convey the status | adopt | A switch in settings; the status stays in another place in the app | switch, status-label |
| w99-11-83 | Balloon tips carry message notifications that need no immediate interaction | adapt | A toast-style inline message that does not take focus; no balloon shape | messages, inline-message |
| w99-11-84 | When the window is inactive, do not show a message box over the active window or steal focus; flash the title bar and taskbar button; show the message on activation | adapt | Never steal focus; mark the tab title and show the message when the app is next active | messages, interaction |
| w99-11-85 | Flash at the system cursor blink rate; flash a limited number of times (for example three) then leave highlighted | adapt | At most three pulses, none at all with reduced motion; then a static highlight | motion, accessibility |
| w99-11-86 | Notification area and balloon tips are less intrusive than a message box; remove them when the condition is resolved | adopt | Remove the notice as soon as its cause is gone | messages, inline-message |
| w99-11-87 | Criteria for a Control Panel object: system component, user-oriented, manual, centrally visible, pervasive, not extendable elsewhere, not for support, changeable parameters | leave | outside the desktop-only scope: Control Panel objects belong to the operating system | - |
| w99-11-88 | Extend existing Control Panel pages instead of adding new objects | leave | outside the desktop-only scope: Control Panel objects belong to the operating system | - |
| w99-11-89 | Control Panel names: generic function name, not a technology or product; "[object] Properties" for objects; concept plus "Options" for concepts | adopt | Settings pages are named by function in plain words ("Regional Options") | writing, tool-page |
| w99-11-90 | Show Control Panel settings in a single secondary window, a property sheet or wizard | adapt | One settings page with tabs | tabs, tool-page |
| w99-11-91 | A CPL is a .dll with a .cpl extension in the System folder | leave | outside the desktop-only scope: Control Panel file format | - |
| w99-11-92 | Delete through the Recycle Bin interface; support drag into it | leave | outside the desktop-only scope: operating-system Recycle Bin interface | - |
| w99-11-93 | When data cannot go to the Recycle Bin, support Undo and/or warn that deletion is permanent | adopt | Offer Undo for a delete; confirm only when the delete cannot be undone | popover-dialog, messages, interaction |
| w99-11-94 | Active Desktop items are not visible to everyone; never make one the sole interface | leave | outside the desktop-only scope: Active Desktop is operating-system desktop content | - |
| w99-11-95 | Keep desktop items simple, small and unobtrusive; limit the update area of tickers | adopt | Live regions update a small area and never move other content | dashboard, interaction |
| w99-11-96 | Do not rely on an active connection: cache content and show when it was last updated | adopt | Show "Updated at" time on live data; keep last values when offline | dashboard, chart, status-label |
| w99-11-97 | Let users personalise the content of a desktop item (specific stocks or news types) | adopt | Dashboards let users choose what they watch | dashboard |
| w99-11-98 | Folder Web views: simple and relatively passive; branding only there, not in dialogs, because it uses scarce screen space | adopt | Brand only in the shell header; dialogs carry none | app-shell, popover-dialog |
| w99-11-99 | A theme bundles wallpaper, icons, pointers, sounds, Web views, screen savers, palette and display scheme | leave | outside the desktop-only scope: operating-system themes | - |
| w99-11-100 | Theme colour scheme has sufficient contrast, especially for readable fonts | adopt | Contrast pairs checked in the colour tokens | colour, accessibility |
| w99-11-101 | Wallpapers are simple so they do not conflict with content; pointers have obvious hotspots | leave | outside the desktop-only scope: wallpaper and pointer themes | - |
| w99-11-102 | Install all theme elements in one folder with a registered ASCII theme file | leave | outside the desktop-only scope: theme files | - |
| w99-11-103 | System sounds are subtle; relative amplitudes (critical slightly louder than frequent open and close); not normalised | leave | outside the desktop-only scope: operating-system sounds | - |
| w99-11-104 | The 20 standard sound events (Asterisk to Start Windows) | leave | outside the desktop-only scope: operating-system sound events | - |
| w99-11-105 | Sound format .wav, 16-bit, 22kHz recommended; 16-bit mono if compressed | leave | outside the desktop-only scope: audio file format | - |
| w99-11-106 | Sound complements its event; frequent sounds are less obtrusive; barely noticeable but missed if absent | adapt | Sound is optional and off by default in the web app; if used, keep to this | interaction |
| w99-11-107 | Shorter sounds for common events; avoid heavy low frequencies in repeated sounds | leave | outside the desktop-only scope: sound design | - |
| w99-11-108 | Register sound events users can assign sounds to, shown with readable names; defining many helps users with visual or cognitive impairments | adapt | Sound and haptic cues are optional extras beside the visible cue; never the only signal | accessibility, messages |
| w99-11-109 | Specify sounds by registry entries, not file names, so aids can read their meaning; trigger standard events for equivalent actions | leave | outside the desktop-only scope: registry sound events | - |
| w99-11-110 | Desktop toolbars (appbars) only for frequently used cross-application interfaces; remove when their applications close; make optional | leave | outside the desktop-only scope: desktop toolbars belong to the operating system | - |
| w99-11-111 | Desktop toolbar behaves like the taskbar: auto-hide, drag and drop, undock into a palette, Always on Top | leave | outside the desktop-only scope: desktop toolbars belong to the operating system | - |
| w99-11-112 | Desktop toolbar shortcut menu has Close, Move, Size, Properties, without commands on the toolbar itself | leave | outside the desktop-only scope: desktop toolbars belong to the operating system | - |
| w99-11-113 | Place desktop toolbars so they do not interfere; several can dock on one edge, taskbar outermost | leave | outside the desktop-only scope: desktop toolbars belong to the operating system | - |
| w99-11-114 | Use full-screen display only for special cases such as a slide presentation, and only when the user chooses it | adopt | Full screen is user-chosen and Apple lists it in View (reference/apple-foundations/going-full-screen.md) | interaction, app-shell |
| w99-11-115 | Make it easy to leave full screen: an on-screen button; esc and alt+tab restore | adapt | A visible exit control and esc; alt+tab belongs to the system | interaction, button |
| w99-11-116 | Consider auto-hide of taskbars before requiring full screen | adapt | Collapse the nav bar and top bar instead of a mode | nav-bar, top-bar |
| w99-11-117 | Do not force the window always on top in full screen so accessibility aids (on-screen keyboard) can overlay | adopt | No always-on-top layers over the system | accessibility |
| w99-11-118 | A folder-like container supports drag-and-drop, property sheets, four views, Web view, common commands and standard verbs, or else use a list box or list view | adapt | A list or table that acts as a folder supports selection, drag, context menu and view switch; otherwise a plain list | data-table, menu |
| w99-11-119 | Network objects should not be harder to reach than local ones | adopt | Remote and local objects share one list and one open action | data-table, app-shell |
| w99-11-120 | Use system user identification instead of an own password interface | adapt | Use single sign-on from the host; no separate password form | form |
| w99-11-121 | Adjust window size and position to the local screen | leave | outside the desktop-only scope: widths other than 1440 and window geometry | - |
| w99-11-122 | Do not assume a local hard disk | leave | outside the desktop-only scope: hardware and operating-system assumption | - |
| w99-11-123 | Use system interfaces for device setup rather than your own UI; extend with an Advanced tab | adapt | Device settings go in the shared settings page, extra options on an Advanced tab | tabs, tool-page |
| w99-11-124 | Do not add Control Panel, notification or Start menu objects for a device | leave | outside the desktop-only scope: shell placement | - |
| w99-11-125 | Multi-monitor: handle a large coordinate space; windows open on the primary monitor, secondary windows on their primary window's monitor | leave | outside the desktop-only scope: multiple monitors and window placement belong to the operating system | - |
| w99-11-126 | Open a window at its last location, size and position unless the task must begin in a set state; recheck settings | adopt | Reopen at the last state (see w99-11-40) | app-shell |
| w99-11-127 | Plug and Play: resize windows and toolbars as the screen changes | leave | outside the desktop-only scope: hardware changes and widths other than 1440 | - |
| w99-11-128 | On a low-power warning prompt to save; warn about open network files on undock; save and close files when media is ejected or the network breaks | adapt | Autosave drafts and warn about unsaved work when connection is lost | messages, inline-message |
