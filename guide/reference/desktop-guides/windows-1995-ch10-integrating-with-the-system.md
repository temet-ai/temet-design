---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "The Windows Interface Guidelines for Software Design: Chapter 10 Integrating with the System"
document: windows-1995
chapters:
  - "Chapter 10 Integrating with the System"
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 259-298 (printed pages 237-276)
read: in full
---

# Chapter 10 Integrating with the System (Windows 1995)

## What it covers
How an application fits the Windows 95 shell: the registry, installation, naming, and shell features (taskbar, Control Panel, Recycle Bin). Most of it is operating-system plumbing; a few parts are design practice (type names, file naming, status and message notification, feedback while printing, modeless behaviour). Sections in order: The Registry; Registering Application State Information; Registering Application Path Information; Registering File Extensions (filename extension key, application identifier key); Supporting Creation; Registering Icons; Registering Commands; Enabling Printing; Registering OLE; Registering Shell Extensions; Supporting the Quick View Command; Registering Sound Events; Installation (copying files, access to the application, installation program, fonts, network, uninstalling); Supporting AutoPlay; System Naming Conventions; Taskbar Integration; Application Desktop Toolbars; Full-Screen Display; Recycle Bin Integration; Control Panel Integration; Plug and Play Support; System Settings and Notification; Modeless Interaction. The real chapter title is "Integrating with the System".

## Principles
- Users appreciate seamless integration between the system and applications.
- The registry is not for direct user access, but what is registered decides the icons, commands and other features users see for files.
- Data-centred design: users create a new object from the shell without finding and running its application.
- Registered type names give users a precise language for objects, and make them aware of an object's type and behaviour.
- Cooperate with the user's current work: notify without stealing focus; keep the app as modeless and interactive as possible.
- Shared places (the taskbar, the screen edges, installation folders) are shared resources: add only what is global, optional and well-behaved.
- Match system settings (colours, fonts, metrics) and follow them when they change.

## Rules and values
### The Registry
- The registry is a central configuration database for user-, application- and computer-specific information. It is a hierarchy: each node is a key; a key can hold subkeys and data entries called values.
- Key names cannot contain a space, a backslash (\) or a wildcard (* or ?). In HKEY_CLASSES_ROOT, names starting with a period (.) are reserved for filename extensions; a period inside a key name is allowed. A subkey name must be unique within its parent. Key names are not localised; their values may be.
- A key can have any number of values. A value entry has three parts: name, data type, value. Value entries larger than 2048 bytes should be stored as files, with the filename stored in the registry.
- When the user installs the application, register keys for where its data is stored, for filename extensions, icons, shell commands, OLE registration data, and any special extensions. Register through a registration file merged with the Registry Editor, other utilities, or the registry functions.
- The system stores only installed, required entries; an application should never fail to write an entry because it is not already installed. Use the registry creation functions when adding an entry.

### Registering Application State Information
- Store application state in the registry, as you may have stored it in .INI files before. Create subkeys under Software in HKEY_LOCAL_MACHINE (computer-specific data) and HKEY_CURRENT_USER (user-specific data), using the path Software\CompanyName\ProductName\Version.
- Define your own structure under your application's subkey. Initialisation files are still supported but use the registry wherever possible.
- Save application state when appropriate, such as when the user closes the primary window. Usually restore a window to its previous state when it is reopened.
- Optionally, when the user shuts down with your window open, store state so it is restored at the next start: store window and application state under HKEY_CURRENT_USER when the system announces shutdown, and add a name-value pair to the RunOnce subkey (HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\RunOnce, "application identifier = command line"). The system does this for folders.
- With several instances open, add one value per instance or one combined entry with command-line switches. Examples given: `WordPad Document 1 = C:\Program Files\Wordpad.exe Letter to Bill /restore`; `WordPad Document 2 = C:\Program Files\Wordpad.exe Letter to Paul /restore`; `Paint = C:\Program Files\Paint.exe Abstract.bmp Cubist.bmp`.
- A RunOnce entry under HKEY_LOCAL_MACHINE runs the application before startup completes; use it for applications that need to ask the user something that affects how Windows starts. It affects all users of the computer.
- RunOnce entries are removed automatically after startup, but the application must always save state at shutdown. A Run subkey (in both HKEY_CURRENT_USER and HKEY_LOCAL_MACHINE) runs entries after startup without removing them (for example a virus checker). A file or shortcut in the Startup folder does the same; the Startup folder location is a value under HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Explorer\Shell Folders.
- Restoring state depends on the application and its data files being available; if deleted, or the user logged in over a network without them, restore may fail.

### Registering Application Path Information
- Register a per-application path in the App Paths subkey of HKEY_LOCAL_MACHINE (Software\Microsoft\Windows\CurrentVersion\App Paths). Create a key named for the executable filename; its Default value is the path of the executable. Windows sets PATH to the registered path when it starts the application. The system uses the entry to find the application, for example when the user types only the filename in the Start menu's Run command or a shortcut has no path.
- For DLLs in a separate directory, add a value named Path set to their directory.
- The system updates these entries if the user moves or renames the executable through the shell.
- Register system-wide shared DLLs under SharedDLLs in HKEY_LOCAL_MACHINE (Software\Microsoft\Windows\CurrentVersion\SharedDLLs, "filename [= usage count index]"). If the file already exists, increment its usage count.

### Registering File Extensions
- If the application creates and maintains files, register the file types exposed to users and that they should tell apart. For each registered type, include at least two entries: a filename-extension key and an application (class) identifier key.
- If a type is not registered: it shows the generic file icon, its extension is always displayed, and double-clicking does not open it (Open With is the default command).
- Figure 10.1: system-generated icons for unregistered types (a generic file icon with the name and extension).

### The Filename Extension Key
- To register an extension create a subkey of HKEY_CLASSES_ROOT named with the three-letter extension including the period, with a value of the application identifier (programmatic identifier, Prog ID): `.ext = ApplicationIdentifier`. The identifier uniquely names a class; it is used internally and need not be localised.
- Avoid assigning several extensions to one application identifier, so every file type can be told apart. Give each extension its own identifier.
- Utility files the user does not touch should still get an extension and icon (preferably the same extension) and the hidden file attribute.
- The system does not arbitrate between applications using the same extension: define unique identifiers, check the registry, and do not overwrite existing entries. Avoid common system extensions (Table 10.1). Investigate extensions of popular applications to avoid conflicts, unless you mean to replace or extend them.

### Table 10.1 Common Filename Extensions Supported by Windows
| Extension | Type description |
|---|---|
| 386 | Windows virtual device driver |
| 3GR | Screen grabber for MS-DOS-based applications |
| ACM | Audio compression manager driver |
| ADF | Administration configuration files |
| ANI | Animated pointer |
| AVI | Video clip |
| AWD | FAX viewer document |
| AWP | FAX key viewer |
| AWS | FAX signature viewer |
| BAK | Backed-up file |
| BAT | MS-DOS batch file |
| BFC | Briefcase |
| BIN | Binary data file |
| BMP | Picture (Windows bitmap) |
| CAB | Windows Setup file |
| CAL | Windows Calendar file |
| CDA | CD audio track |
| CFG | Configuration file |
| CNT | Help contents |
| COM | MS-DOS-based application |
| CPD | FAX cover page |
| CPE | FAX cover page |
| CPI | International code page |
| CPL | Control Panel extension |
| CRD | Windows Cardfile document |
| CSV | Comma-separated data file (OCR reads "Command-separated") |
| CUR | Cursor (pointer) |
| DAT | System data file |
| DCX | FAX viewer document |
| DLL | Application extension (dynamic-link library) |
| DOC | WordPad document |
| DOS | MS-DOS file (also extension for NDIS2 net card and protocol drivers) |
| DRV | Device driver |
| EXE | Application |
| FND | Saved search |
| FON | Font file |
| FOT | Shortcut to font (OCR reads "EOT") |
| GR3 | Windows 3.0 screen grabber |
| GRP | Program group file |
| HLP | Help file |
| HT | HyperTerminal file |
| ICM | ICM profile |
| ICO | Icon |
| IDF | MIDI instrument definition |
| INF | Setup information |
| INI | Initialization file (configuration settings) |
| KBD | Keyboard layout |
| LGO | Windows logo driver |
| LIB | Static-link library |
| LNK | Shortcut |
| LOG | Log file |
| MCI | MCI command set |
| MDB | File viewer extension |
| MID | MIDI sequence |
| MIF | MIDI instrument file |
| MMF | Microsoft Mail message file |
| MMM | Animation |
| MPD | Mini-port driver |
| MSG | Microsoft Exchange mail document |
| MSN | Microsoft Network home base |
| NLS | Natural language services driver |
| PAB | Microsoft Exchange personal address book |
| PCX | Bitmap picture (PCX format) |
| PDR | Port driver |
| PF | ICM profile |
| PIF | Shortcut to MS-DOS-based application |
| PPD | PostScript printer description file |
| PRT | Printer formatted file (result of Print to File option) |
| PST | Microsoft Exchange personal information store |
| PWL | Password list |
| QIC | Backup set for Microsoft Backup |
| REC | Windows Recorder file |
| REG | Application registration file |
| RLE | Picture (RLE format) |
| RMI | MIDI sequence |
| RTF | Document (rich-text format) |
| SCR | Screen saver |
| SET | File set for Microsoft Backup |
| SHB | Shortcut into a document |
| SHS | Scrap |
| SPD | PostScript printer description file |
| SWF | Virtual memory storage |
| SYS | System file |
| TIF | Picture (TIFF format) |
| TMP | Temporary file |
| TRN | Translation file |
| TSP | Windows telephony service provider |
| TTF | TrueType font |
| TXT | Text document |
| VBX | Microsoft Visual Basic control file |
| VER | Version description file |
| VXD | Virtual device driver |
| WAV | Sound wave |
| WPC | WordPad file converter |
| WRI | Windows Write document |

### The Application Identifier Key
- The second entry for a file type is its class-definition (Prog ID) key: create a key with the same string as the extension's value and set its value to a type name (`ApplicationIdentifier = Type Name`). Under it go shell and OLE properties. Provide it even with nothing else under it, since it labels the file type for users and registers the type's icon.
- The type name (MainUserTypeName) is the human-readable form of the identifier or class name. It should tell the user the object's name, behaviour or capability. It can contain: 1. Company Name (product identity); 2. Application Name (which application activates the data object); 3. Data Type (basic category such as drawing, spreadsheet or sound; at most 15 characters); 4. Version (when several versions of the same type exist, for upgrades).
- Use title capitalisation. The type name is at most 40 characters. Use one of three forms:
  1. `Company Name Application Name [Version] Data Type`, for example Microsoft Excel Worksheet.
  2. `Company Name-Application Name [Version] Data Type`, when company and application name are the same, for example ExampleWare 2.0 Document.
  3. `Company Name Application Name [Version]`, when the application sufficiently describes the data type, for example Microsoft Graph.
- Type names appear throughout the interface, so users become aware of an object's type and behaviour.
- Because the full name is long, also give a short type name: the data-type portion of the full name. OLE applications always register one. Use the short type name in drop-down and pop-up menus; for example a Microsoft Excel Worksheet is just "Worksheet" in menus. Register it as AuxUserType 2 under the CLSID subkey.
- If no short type name was registered, use the full type name.
- Controls that show the full type name must allow 40 characters of width; controls that show the short type name need only 15.

### Supporting Creation
- The system supports creating new objects in system containers (desktop, folders) through the New command on their menus and on the Open and Save As common dialog boxes. Register each file type you want listed. This is data-centred: users create an object without finding and running its application.
- Register by creating a ShellNew subkey under the Application Identifier subkey of the extension. Give it one value entry that names the creation method:

| Value name | Value | Result |
|---|---|---|
| NullFile | (none) | Creates a new empty (null) file of this type. |
| Data | binary data | Creates a new file containing the binary data. |
| FileName | path | Creates a new file by copying the specified file. |
| Command | filename | Carries out the command, to run your own code (for example a wizard). |

- The system supplies a unique filename for the new file from the type name you register.
- With a Command value, put the application file in the directory the system uses for these files (the Templates value in the Shell Folders subkey under HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Explorer); then register only the filename.

### Registering Icons
- Register an icon for every data file type users should tell apart: a DefaultIcon subkey under the application identifier subkey, whose value is the file with the icon, normally the executable plus the icon index. A positive index is the icon's position in the file; a negative number is the inverse of the icon's resource ID. The application's icon should be the first icon resource in the executable (the system always uses the first for executables), so data file indexes are greater than 0.
- Instead of the executable you can register a DLL, an .ICO file or a .BMP file.
- If no icon is registered, the system derives one from the registered application's icon; failing that, a generic icon. These do not make files uniquely identifiable, so design and register icons for both the application and each data file type.
- Include these sizes: 16 x 16 pixels (16 colours), 32 x 32 pixels (16 colours), and 48 x 48 pixels (256 colours).

### Registering Commands
- The container (folder or desktop) provides many icon commands: Send To, Cut, Copy, Paste, Create Shortcut, Delete, Rename, Properties. The application must provide the primary commands (verbs) such as Open, Edit, Play and Print. It may also register extras such as What's This? and commands for other file types.
- Register a shell subkey with a subkey per verb and a command subkey per menu command name (`shell [= default verb [,verb2 [,...]]]`, `verb [= Menu Command Name]`, `command = pathname [parameters]`). A DDE command can be registered instead (ddeexec, Application, Topic).
- A verb is a language-independent command name. The system defines Open, Print, Find and Explore as standard verbs and supplies localised menu names and access keys for them. For any other verb, supply a menu command name localised for the installed Windows version, as the default value of the verb subkey.
- Menu command names show on the folder's File menu and on the icon's pop-up menu, at the top. The order of verbs in the shell value is the menu order; the first verb is the default command.
- Capitalisation follows what you enter in the menu command name (the system capitalises the standard commands itself). Set the access key by prefixing the letter with an ampersand (&); otherwise the first letter is the access key.
- Supply the application path or a DDE string with optional switches; in paths include a %1 parameter as the placeholder for the selected file.
- Example given: `stockfile = Stock Data`; `shell = analyze`; `analyze = &Analyze`; `command = C:\Program Files\Stock Analysis\Stock.exe /A`.
- Different commands may use different applications (one for Open, another for Print) or the same one.

### Enabling Printing
- If file types are printable, register a Print verb under shell. The Print command then appears on the icon's pop-up menu and on the File menu of the folder when the icon is selected. The system runs the registered application.
- Also register a Print To entry. It enables dragging a file onto a printer icon. It is on no menu, but the printer's pop-up menu (shown when dropping with button 2) has Print Here as the default.
- For both, print without opening the application's primary window if possible, for example with a switch such as `WordPad.exe /p`.
- Give feedback that shows whether printing started and its progress, for example a modeless message box "Printing page m of n on printer name" with a Cancel button. You may add a progress indicator control.

### Registering OLE
- OLE applications register class types, operations and properties in HKEY_CLASSES_ROOT, in subkeys under CLSID and in the class description (Prog ID) subkey. (Details are in the Win32 SDK OLE documentation.)

### Registering Shell Extensions
- A shell extension adds ways to handle file objects, to browse the file system, or to reach tools. It needs a handler: a 32-bit OLE InProc server in a DLL. Handler types: pop-up (context) menu handlers; drag handlers; drop handlers; nondefault drag and drop handlers (pop-up menu handlers called after a button-2 drop); icon handlers (per-instance icons, or icons for all files of a type); property sheet handlers (add pages to a file object's property sheet); copy-hook handlers (called when a folder or printer is about to be moved, copied, deleted or renamed, and can allow or prevent it).
- Register handlers in HKEY_CLASSES_ROOT: the CLSID subkey lists class identifiers (each a globally unique identifier, for example {00030000-0000-0000-C000-000000000046}); also create a shellex subkey under the application's class identification entry. Special keys such as *, Folder, Drives and Printers register handlers for system objects (for example * for every file object).
- A pop-up menu handler may add commands but may not delete or modify existing ones. Multiple handlers are allowed; subkey order is menu order. Handler items always follow registered command names.
- To add a command to every file of a type, register a normal command; create a pop-up menu handler only for conditional commands (such as by file length or timestamp).
- For per-instance icons, set DefaultIcon to %1.

### Supporting the Quick View Command
- The system gives fast, read-only views of many file types through the Quick View command on a file's menu, without opening the application.
- For an unsupported type, install a file parser that converts it for the system viewer (easy, but limited to the system's interaction), or build your own viewer with the system interfaces, or register a viewer for an already registered type.
- You can also support Quick View for data objects inside your interface, with a specific viewer, or by writing the data to a temporary file and running a viewer on it.

### Registering Sound Events
- Register events to which users can assign sound files: a key under HKEY_CURRENT_USER\AppEvents\EventLabels, `EventName = Event Name` (a human-readable name). Registering makes the event available in Control Panel; your application must supply the code to trigger it.

### Installation
- Goal: less clutter of irrelevant files when browsing, less duplication of common files, easier updates of applications and the system.

### Copying Files
- Do not copy files into the Windows directory or its System subdirectory; it clutters them and can slow the system. Make one directory named after the application in Program Files (or the user's chosen location) and put the executable there (example: My Application\My Application.exe).
- Find Program Files from the ProgramFilesDir value under HKEY_LOCAL_MACHINE\Software\Microsoft\Windows\CurrentVersion; the real directory name may be localised. Networks without long filenames may need MS-DOS names.
- Inside the application directory make a System subdirectory for support files the user does not touch (DLLs, Help files), for example Program Files\My Application\System\My Application.dll. Hide the support files and the System directory and register its location with a Path value under App Paths. Support files may sit with the executable, but a subdirectory avoids confusion.
- Shared non-user files (such as Vbrun300.dll) go in the System subdirectory of the Windows directory. Installing shared files: 1. verify the file is not already present (Ver.dll helps); 2. if present, compare date and size to see if it is the same version; if so, increment the usage count in its registry entry; 3. if the file you install is not newer, do not overwrite; 4. if absent, copy it. A new file in the Windows System directory gets an entry under SharedDLL in HKEY_LOCAL_MACHINE.
- Files shared only among your own applications go in a subdirectory named for your application under Common Files in Program Files (find it with CommonFilesDir). For a suite, make a suite subdirectory in Program Files with the executables, and a System subdirectory inside it for suite-only support files. Register the path with Path under App Paths in both cases.
- When updating a shared file, make sure the new one is upward compatible, or use a different filename (for example Vbrun301.dll).
- Name executables, DLLs and other non-user files that may be shared on networks using MS-DOS 8.3 names, not long filenames.
- Do not require Autoexec.bat or Config.sys; consider converting MS-DOS device drivers to Windows virtual device drivers (dynamically loadable). The registry's App Paths removes the need for path information in Autoexec.bat.
- Do not write to Win.ini, and avoid your own initialisation file; use the registry (per machine or per user, available across a network).
- Register the types your application supports and their icons together with the application's icons, plus other information such as printing support.

### Providing Access to Your Application
- Put a shortcut icon to the application in the Programs folder (path from the Shell Folders subkey under HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Explorer). It appears in the Programs submenu of the Start button.
- Avoid an entry for every application in your software, which overloads the menu. Optionally let the user choose which icons to add. Avoid a folder as your entry in Programs (it makes a multilevel hierarchy); one entry is simpler.
- A Windows 3.1 DDE "program group" entry is possible but not recommended for Windows 95 and later installs.
- Plan the layout of files you ship: Windows 95 folders are more flexible than Program Manager. Besides the executable and its support files, consider folders for documents, templates, conversion tools or other files users reach directly.

### Designing Your Installation Program
- Offer installation options: Typical Setup (common defaults, copies the most common files; make it the default option); Compact Setup (minimum files, for example for laptops; optionally add a Portable setup for laptops, portables and docking stations); Custom Setup (for experienced users: choose location and options or features, which may include components not in compact or typical); CD-ROM Setup (choose files to install from the CD and run the rest from the CD); Silent Setup (command-line switch so setup runs from a batch file).
- The installer must itself be a well-designed Windows application following this guide, and:
  - give a common response to every option so the user can step through by confirming defaults (pressing ENTER);
  - tell users how much disk space is needed before proceeding; in Custom Setup update the figure as options change; if disk space is short, say so but let the user override;
  - let the user quit before it finishes; keep a log of files copied and settings made so a cancelled install can be cleaned up;
  - ask the user to insert a disk only once; lay out files on disk so the same disk is not reinserted;
  - give both a visual prompt and an audio cue when the next disk is needed;
  - support installing from any location; do not assume a logical MS-DOS drive such as A; support any valid UNC path;
  - provide a progress indicator message box showing how far the install has gone.
- If you build your own installer, consider the wizard control and the wizard guidelines (Chapter 12) for consistency.
- Name the installer Setup.exe or Install.exe (or localised equivalent) in the root directory of the disk so the system recognises it and runs it from Add/Remove Programs in Control Panel (Install button).

### Installing Fonts
- When installing fonts locally, check whether the font is already present; if so rename your file (for example append a number). After copying, register the font under the Fonts subkey.

### Installing Your Application on a Network
- For a client-server application, make separate installers: one for the administrator to prepare the server component, one for the client that installs client files and connection settings. Design the client so an administrator can deploy it over the network and it configures itself automatically at first start.
- Do not assume you can write to the main Windows directory on the server (Windows itself may be shared). Do not store shared application files in the user's home directory.
- Support UNC paths in the installer and in any shortcut icons placed in the Start Menu folder.

### Uninstalling Your Application
- Provide an uninstall program that removes the application's files and settings, including registry entries and Start menu shortcuts. Do not delete user files unless the user confirms.
- The uninstaller follows this guide, and should: show a window with progress (optionally a "silent" mode for batch files); show clear, helpful messages for any errors; decrement the usage count of each shared component in the registry, and if it reaches zero offer to delete it, warning that other applications may use the file and fail without it.
- Register the uninstaller in the Uninstall subkey of HKEY_LOCAL_MACHINE\Software\Microsoft\Windows\CurrentVersion\Uninstall\ApplicationName with DisplayName (= application name) and UninstallString (= path [switches]); both must be present and complete for the application to appear on the Uninstall page of Add/Remove Programs. UninstallString must be the full command line and run the uninstaller directly, not through a batch file or subprocess.

### Supporting AutoPlay
- Windows can run a file automatically when removable media that report insertion (CD-ROM, PCMCIA hard disks, flash ROM cards) is inserted. Put a file named Autorun.inf in the media root with `[autorun]` and `open = filename`. Without a path the file is looked up in the media root; a subdirectory path is relative to the root (`open = My Directory\My File.exe`). Running from a subdirectory does not change the current directory. The command line may include parameters or switches.
- The file you run should give visual feedback quickly to confirm the media was recognised; consider a start-up window with a graphic or animation. If the automated process loads slowly or needs input, offer a way to cancel.
- Avoid writing files to the user's local disk without confirmation; even with confirmation keep storage small, particularly for CD-ROM games or education software. Do not depend on AutoPlay for anything required, since an administrator or user can disable it.
- Define the media's icon with `icon = filename` (an icon, bitmap, executable or DLL; add a resource number after the filename, for example `My File.exe, 1`; the path is relative to Autorun.inf), or an absolute path with `defaulticon = path`.
- The system gives the icon a pop-up menu with AutoPlay as the default command (double-click runs the open = line). Add commands: `shell\verb\command = filename` and `shell\verb = Menu Item Name`; prefix an ampersand for the access key (example: `shell\readme\command = Notepad.exe My Directory\Readme.txt`, `shell\readme = Read &Me First`). Change the default with `shell = verb`.

### System Naming Conventions
- Filenames can be up to 255 characters. Show the long filename when displaying a file's name. The system formats a name correctly if you use SHGetFileInfo or GetFileTitle.
- Avoid showing the filename extension unless the user chose to show extensions or the file type is not registered.
- Do not use extensions to tell forms of the same file type apart. A backup file is "Backup of filename.ext" (keep the extension), not filename.bak, which implies a changed type. Do not use a Windows filename extension unless the file fits that type's description.
- Long filenames may use any character except the nine printed as `\ / : * ? < > ! "` (OCR unclear, PDF page 288: the `!` may be a vertical bar and a quotation mark may be missing).
- When the application proposes a filename, use a name that says how it was created: the application-supplied type name or short type name (for example "worksheet" or "document"). If that name exists in the target directory, add a number, for example "Document (2)", using the first number of an ordinal sequence that does not conflict.
- When saving, preserve the file's creation date. Apps that write a temporary file, delete the original and rename the temporary file must copy the creation date across with the system functions.
- The system makes an MS-DOS alias for each long name and shows both on the file's property sheet.
- A copy gets the prefix "Copy of", for example "Copy of Sample". If that name is taken, add a number in parentheses: "Copy (2) of Sample". Links use the same scheme with the prefix "Link to" or "Shortcut to".
- Support UNC paths for locating files and folders, of the form `\\Server\Share\Directory\Filename.ext`, so users can browse the network and open files without explicit connections.
- Show the full name of a file (without extension) where possible. How many characters fit depends on the font and context; show enough that names can be told apart, allowing for prefixes such as "Copy of" or "Shortcut to". If the name is truncated, append an ellipsis.
- In a display-only (not editable) setting you may abbreviate a path with ellipses, keeping at least the first two and last two entries, for example `\\My Server\My Share\...\My Folder\My File`.
- Label an icon for a network resource with the resource's name. To show the network context without a UNC path, use `Resource Name on Computer Name`.

### Taskbar Integration
- Integrate your interface with the taskbar as described below.

### Taskbar Window Buttons
- The system adds a taskbar button for each primary window and removes it when the window closes.
- Some background applications need no primary window: give reasonable control through the commands on the application's icon, and do not show an entry on the taskbar. Secondary windows should not get taskbar buttons either.
- Taskbar buttons accept drag and drop in a special way: dragging an object over a button restores the window, and the user can then drop the object in it.

### Status Notification
- Add status or notification information to the taskbar only if it is global or needs monitoring while the user works in other applications, because the taskbar is a shared resource. Present it as a graphic from your application (Figure 10.2: a status indicator, a small speaker icon, in the taskbar tray).
- Support these interactions: button 1 click shows a pop-up window with further information or controls for the object (the audio indicator shows a volume control). Use a pop-up window, not a dialog box, so the user can dismiss it by clicking elsewhere; place it near the indicator; avoid other secondary windows because they need explicit dismissal; if nothing applies, show nothing.
- Button 2 click shows a pop-up menu with commands that open property sheets or related windows (the audio indicator offers audio properties and the Volume Control mixer).
- Double-click carries out the default command of that pop-up menu.
- Show a tooltip saying what the indicator represents (its name, a value, or both).
- Give the user an option not to show the indicator, preferably in the property sheet of the object that shows it, so the user decides what is in this shared space. You may need another way to deliver the status information when it is turned off.

### Message Notification
- When your window is inactive but must show a message, do not put a message box over the active window and take input focus. Flash your title bar and taskbar window button to announce the pending message, which avoids interrupting the user's work. When the user activates your window, you can show the message box.
- Use the system cursor blink rate for your flash rate, so the user controls the frequency (GetCaretBlinkTime).
- Rather than flashing forever, flash the button a limited number of times (for example three), then leave it in the highlighted state to show a message is still pending (Figure 10.3: a taskbar button left highlighted among others, clock 12:45 PM).
- Use this cooperative notification unless the message concerns the integrity of the user's data; then you may show a system modal message box immediately. In that case flush the input queue so the user cannot choose an option by accident.

### Application Desktop Toolbars
- Applications may supply desktop toolbars (access bars, appbars) that work like the taskbar, docked to screen edges, offering controls for specific functions.
- The system supports auto-hide (visible only when the pointer moves to the screen edge) and "always on top" for them as for the taskbar. With Always on top the taskbar is above windows in Z order and acts as a boundary for windows that maximise to screen size.
- A desktop toolbar can be undocked as a palette window or redocked at another edge. Undocked, it no longer constrains other windows; with Always on Top it stays above other application windows. (See Chapter 7 for undocking and redocking.)
- Before building one, ask whether the tasks need it: it can reduce the visible area for every application. Provide one only for frequently used interfaces that apply across applications, always make it optional (the user can close it or configure it away), and consider removing it when particular applications close.
- Model its behaviour on the taskbar. Consider using the system's notification when the taskbar's auto-hide or Always on Top changes; otherwise give your own property sheet for these attributes. The system supports auto-hide for only one desktop toolbar per display edge.
- Always give a pop-up menu for commands that apply to the toolbar itself, such as Close, Move, Size and Properties (not the commands on the toolbar).
- Show it when a specific application runs, or by a separate application whose shortcut is in the Startup folder. Set an initial size and position that do not interfere with other desktop toolbars or the taskbar. Several desktop toolbars may dock on one edge; the taskbar sits outermost on its edge.
- A desktop toolbar can hold any control and can be a drag and drop target; follow this guide's interaction recommendations.

### Full-Screen Display
- A window can fill the whole screen, ignoring the taskbar and desktop toolbars. Consider this only for special cases such as a slide show, and only when the user explicitly chooses a command for it.
- Provide an easy way back to normal display: for example an on-screen button that appears when the pointer moves and restores the display on click; ALT+TAB and ESC should restore it automatically.
- Taskbar and desktop toolbars support auto-hide to reduce their visual impact; consider whether auto-hide is enough before requiring full screen. Advising users to close or hide desktop toolbars may give enough room.

### Recycle Bin Integration
- If the application can delete files, support the Recycle Bin (SHFileOperation). For non-file objects, write the deleted data to a temporary file and then use the system functions that support the Recycle Bin.

### Control Panel Integration
- Your application can add Control Panel objects or property pages to existing objects' property sheets.

### Adding Control Panel Objects
- Most Control Panel objects show one secondary window, typically a property sheet. Make the object stand for a concrete object, not an abstract idea.
- Each Control Panel object is a DLL: use the extension .CPL and install it in the Windows System directory so the system loads it automatically. The system caches information about such objects for quick access if the right interfaces are supported.

### Adding to the Passwords Object
- The Passwords object has a property sheet for security options and password management for all password-protected services. It lets you add your service's name to its list and use the Windows login password for all services.
- A service added there appears in the Select Password dialog box (Change Other Passwords) and in the Change Windows Password dialog box, with a check box beside it: set it to keep the service password the same as the Windows login password; clear it to separate them.
- Register the service under HKEY_LOCAL_MACHINE\System\CurrentControlSet\Control\PwdProvider\ProviderName. Add a page to the Passwords property sheet if your application offers security features beyond simple activation and changing passwords, following the shell extension conventions.

### Plug and Play Support
- Support Plug and Play changes so the application is easier to use: resize windows and toolbars to screen-size changes; prompt users to shut down and save data on a low power warning; warn users about open network files when undocking; save and close files appropriately when removable media or storage is ejected or removed or network connections break.

### System Settings and Notification
- The system provides standard metrics and settings for colours, fonts, border width and the drag rectangle (used to detect the start of a drag). At startup query the system and set the interface to match for visual and operational consistency. Adjust when the system notifies of a change (GetSystemMetrics, GetSysColor, SystemParametersInfo, WM_SETTINGCHANGE).

### Modeless Interaction
- Make the application as interactive and nonmodal as possible: use modeless secondary windows wherever possible; split processes such as printing so the whole application need not load; run long processes in the background and keep the foreground interactive (for example while printing it should still be possible to minimise the window even if the document cannot be changed), using separate processes or threads.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-10-01 | Keep configuration in the registry (hierarchical keys, values, 2048-byte limit, key naming rules, registration at install). | leave | outside the desktop-only scope: operating-system plumbing (registry structure and entries); a UI design system defines none. | - |
| w95-10-02 | Store application state per computer and per user under Software\CompanyName\ProductName\Version; avoid .INI files. | leave | outside the desktop-only scope: registry storage locations. | - |
| w95-10-03 | Save application state at close and restore a window to its previous state on reopening. | adopt | Restore size, position, tab and selection when a page is reopened. | app-shell, tabs |
| w95-10-04 | Optionally restore open windows after a restart through RunOnce entries, one value per instance, with command-line switches. | leave | outside the desktop-only scope: registry RunOnce and Run entries and the Startup folder; session restore is an operating-system job. | - |
| w95-10-05 | Warn that restoring state may fail if the app or its data files are missing. | adapt | A restore that cannot find its file shows a message naming the file and offers to open another. | messages |
| w95-10-06 | Register per-application paths (App Paths, Path value, SharedDLLs with usage count). | leave | outside the desktop-only scope: registry path and shared library entries. | - |
| w95-10-07 | Register a filename extension key and an application identifier key for each file type; do not register conflicting extensions; give utility files the hidden attribute. | leave | outside the desktop-only scope: file associations and registry entries. | - |
| w95-10-08 | Table 10.1 of extensions the system already uses. | leave | outside the desktop-only scope: operating-system file extension registry. | - |
| w95-10-09 | An unregistered type shows a generic icon and its extension, and cannot be opened by double-click. | adapt | An unknown file type shows a generic icon and a visible extension with an Open With command; known types show a type icon. | icons, menu |
| w95-10-10 | Build a type name from Company Name, Application Name, Data Type (15 characters at most) and Version, in title case, up to 40 characters, in one of three forms. | adapt | Type labels read as company, app and data type in title case; keep the data type short. | writing, status-label |
| w95-10-11 | Offer a short type name (the data-type part) for menus; fall back to the full type name if none. | adopt | Menu items such as Paste Worksheet use the short type; full name when none is set. | menu, writing |
| w95-10-12 | Reserve 40 characters of width for full type names and 15 for short type names. | adapt | Set a min width in the field or column for the longer string; truncate with an ellipsis and a tooltip with the full text. | data-table, text-field |
| w95-10-13 | Register file types for the New command on desktop, folders and file dialogs, with four creation methods (NullFile, Data, FileName, Command) and a unique name from the type name. | adapt | A New menu lists the creatable types and creates a document with a unique default name, without launching the app first. | menu |
| w95-10-14 | Register icons by type (DefaultIcon, index, first icon resource is the app icon) and design icons for both app and data file types. | adapt | One icon per file type from the icon set; the app icon is separate. | icons |
| w95-10-15 | Include icon sizes 16 x 16 (16 colours), 32 x 32 (16 colours) and 48 x 48 (256 colours). | adapt | Draw each file-type icon at the system's sizes in full colour; no 16-colour palette. | icons |
| w95-10-16 | The application supplies the primary verbs (Open, Edit, Play, Print) and may add others such as What's This?; the container supplies Send To, Cut, Copy, Paste, Create Shortcut, Delete, Rename, Properties. | adapt | Context menu: object commands first, then standard edit commands, then Properties. | menu |
| w95-10-17 | Verb order sets menu order and the first verb is the default; standard verbs Open, Print, Find, Explore are localised for you; custom verbs need localised names. | adopt | Default action first and bold or marked; standard verbs get shared labels. | menu |
| w95-10-18 | Capitalise menu command names as entered; set the access key with an ampersand, otherwise the first letter. | adapt | Underline an access letter on menu items; keep unique within a menu. | menu, accessibility |
| w95-10-19 | A command may be served by one application for Open and another for Print. | leave | outside the desktop-only scope: registry shell verbs and DDE command strings. | - |
| w95-10-20 | Register a Print verb so Print is on the icon menu and the File menu; register Print To for drop on a printer; Print Here is the default of the printer's drop menu. | adapt | Print is in the File and context menus; dropping onto a printer target is left. | menu |
| w95-10-21 | Print without opening the application's primary window (for example a /p switch). | leave | outside the desktop-only scope: command-line switches and application launch. | - |
| w95-10-22 | Show feedback that printing started and its progress: a modeless message "Printing page m of n on printer name" with Cancel, optionally a progress indicator. | adopt | Non-blocking progress message with the page count, printer name and Cancel. | progress, messages |
| w95-10-23 | Register OLE class types, operations and properties in the registry. | leave | outside the desktop-only scope: OLE and registry programming interfaces. | - |
| w95-10-24 | Shell extension handlers: pop-up menu, drag, drop, nondefault drop, icon, property sheet and copy-hook handlers. | leave | outside the desktop-only scope: operating-system shell extension programming interfaces. | - |
| w95-10-25 | A pop-up menu handler adds to a menu but never deletes or changes existing commands; its items follow the registered commands. | adapt | Plug-in menu items append after built-in commands and cannot remove them. | menu |
| w95-10-26 | Use a handler only for conditional commands; commands for every file of a type use normal registration. | adopt | Show an item only when its condition holds; otherwise always show it, dimmed when unavailable. | menu |
| w95-10-27 | Quick View gives a fast read-only view of a file without opening the application. | adapt | A preview pane or panel shows read-only content without opening the editor. | panel, reading-page |
| w95-10-28 | Register sound events that users assign sound files to in Control Panel. | leave | outside the desktop-only scope: operating-system sound event registration (and the guide defines no sound). | - |
| w95-10-29 | Do not copy files into the Windows or System directories; install into one directory named after the application in Program Files; keep support files in a hidden System subdirectory. | leave | outside the desktop-only scope: installation and file layout. | - |
| w95-10-30 | Install shared files by checking presence, comparing date and size, keeping a usage count, never overwriting a newer file, and using upward compatible updates. | leave | outside the desktop-only scope: installation and shared-library management. | - |
| w95-10-31 | Use 8.3 names for non-user files that may be shared on a network. | leave | outside the desktop-only scope: installation file naming. | - |
| w95-10-32 | Do not require Autoexec.bat, Config.sys or Win.ini entries; use the registry. | leave | outside the desktop-only scope: operating-system configuration files. | - |
| w95-10-33 | Give one entry in the Programs menu, not a folder and not one per application; optionally let the user choose icons. | leave | outside the desktop-only scope: Start menu hierarchy. | - |
| w95-10-34 | Offer Typical (default), Compact, Custom, CD-ROM and Silent setup options. | leave | outside the desktop-only scope: installation program design. | - |
| w95-10-35 | Installer: every option has a default so ENTER steps through; show the disk space needed and update it as options change, with an override; offer quit with a log for clean-up; ask for a disk once; give a visual and an audio cue for the next disk; support any UNC path; show a progress indicator. | leave | outside the desktop-only scope: installation program behaviour (the defaults, quit and progress ideas are covered by wizard and progress rules in chapter 12 and the progress component). | - |
| w95-10-36 | Name the installer Setup.exe or Install.exe in the disk root so Add/Remove Programs can run it. | leave | outside the desktop-only scope: operating-system install conventions. | - |
| w95-10-37 | Install fonts only if absent (rename a duplicate) and register them in Fonts. | leave | outside the desktop-only scope: installation. | - |
| w95-10-38 | Provide separate server and client installers for networked apps; do not write to the shared Windows directory or home directory; use UNC paths. | leave | outside the desktop-only scope: installation and network deployment. | - |
| w95-10-39 | Provide an uninstaller that removes files, settings, registry entries and shortcuts, keeps user files unless confirmed, shows progress and clear errors, offers a silent mode, and asks before deleting a shared component whose count hits zero. | leave | outside the desktop-only scope: uninstall programs and registry entries. | - |
| w95-10-40 | Support AutoPlay with Autorun.inf, quick visual feedback on insertion, a cancel option for slow starts, no writing to disk without confirmation, and no required dependency on AutoPlay. | leave | outside the desktop-only scope: removable media and Autorun.inf. | - |
| w95-10-41 | Define a media icon and extra menu commands in Autorun.inf. | leave | outside the desktop-only scope: Autorun.inf entries. | - |
| w95-10-42 | Display the long filename; hide the extension unless the user chose to show extensions or the type is unregistered. | adopt | One preference decides whether extensions show, applied everywhere (Apple: reference/apple-foundations/file-management.md hides extensions by default). | data-table, form |
| w95-10-43 | Do not use extensions to mark variants of one type; a backup is "Backup of filename.ext". | adopt | Derived file names add a prefix and keep the extension. | writing |
| w95-10-44 | Do not allow the characters the source lists as invalid in a long filename: \ / : * ? < > ! " (OCR unclear). | adopt | Validate file name fields and say which characters are not allowed. | text-field, form |
| w95-10-45 | A proposed filename uses the type name or short type name, and adds the first free number in parentheses when the name exists, for example "Document (2)". | adopt | New documents are named "Document", then "Document (2)". | form, writing |
| w95-10-46 | Preserve the creation date when saving through a temporary file. | leave | outside the desktop-only scope: file system metadata handled by the operating system. | - |
| w95-10-47 | The system keeps an MS-DOS alias for each long name and shows both on the property sheet. | leave | outside the desktop-only scope: MS-DOS name aliases. | - |
| w95-10-48 | A copy is named "Copy of X", then "Copy (2) of X"; links use "Link to" or "Shortcut to". | adopt | Duplicated items use the same prefixes and numbering. | writing |
| w95-10-49 | Use UNC paths (\\Server\Share\Directory\Filename.ext) so users browse the network without explicit connections. | leave | outside the desktop-only scope: network path syntax of the operating system. | - |
| w95-10-50 | Show the full file name where possible, enough to tell names apart allowing for prefixes, and append an ellipsis when truncated. | adopt | Truncate with an ellipsis, show the full name in a tooltip, and leave room for prefixes. | data-table, text-styles |
| w95-10-51 | In read-only displays abbreviate a path with ellipses, keeping at least the first two and last two entries. | adopt | Middle-truncate paths in display-only text, keeping the two first and two last segments. | data-table, text-styles |
| w95-10-52 | Label a network resource icon with the resource name; show context as "Resource Name on Computer Name". | adopt | Label reads "Resource on Computer". | writing, icons |
| w95-10-53 | The system adds a taskbar button for each primary window; background apps without a primary window and secondary windows get no taskbar entry. | leave | outside the desktop-only scope: operating-system taskbar. | - |
| w95-10-54 | Dragging an object over a taskbar button restores that window so the object can be dropped in it. | adapt | Dragging over a collapsed tab or panel header activates it after a short hover. | tabs, interaction |
| w95-10-55 | Put only global or monitored status in the shared taskbar notification area, shown as a graphic. | leave | outside the desktop-only scope: taskbar notification area. | - |
| w95-10-56 | A status indicator opens a pop-up window (not a dialog) on button 1 click, near the indicator, and shows nothing if there is nothing to show. | adapt | A popover anchored to the indicator, closed by a click elsewhere. | popover-dialog |
| w95-10-57 | Button 2 on a status indicator shows a menu of property and related window commands; double-click runs its default. | adapt | Context menu with the default item first; double-click runs the default. | menu |
| w95-10-58 | A status indicator has a tooltip with its name, value or both. | adopt | Tooltip with name and value (status always icon plus word plus colour). | tooltip, status-label |
| w95-10-59 | Give users an option to hide a status indicator, preferably in its property sheet, and provide another way to show the status when hidden. | adopt | A settings toggle for each indicator and a fallback place for the information. | form, status-label |
| w95-10-60 | When the window is inactive, do not open a message box over the active window and steal focus; flash the title bar and taskbar button and show the message on activation. | adapt | Show a non-blocking badge or notification, no focus steal; Apple: reference/apple-foundations/managing-notifications.md uses interruption levels, not flashing. | messages, inline-message |
| w95-10-61 | Use the system cursor blink rate as the flash rate. | leave | outside the desktop-only scope: system caret blink rate and taskbar window flashing. | - |
| w95-10-62 | Flash a limited number of times (for example three), then leave the button highlighted to show a message is pending. | adapt | Pulse a badge a few times at most, then leave a static badge. | status-label, motion |
| w95-10-63 | Use a system modal message box only for messages about the integrity of the user's data, and flush the input queue so a stray keypress does not choose an option. | adapt | Modal alert only for data-loss risk; ignore keystrokes for a short moment after it opens. | popover-dialog, messages |
| w95-10-64 | Desktop toolbars (appbars) dock to screen edges with auto-hide, always-on-top, undock as a palette, one auto-hide bar per edge, taskbar outermost. | leave | outside the desktop-only scope: operating-system desktop toolbars and screen edges. | - |
| w95-10-65 | Build a desktop toolbar only for frequently used interfaces that apply across applications; make it optional and closeable; give it a menu with Close, Move, Size and Properties. | adapt | Optional, closeable tool strips with their own context menu of strip commands. | top-bar, menu |
| w95-10-66 | Desktop toolbars may hold any control and be drag and drop targets. | leave | outside the desktop-only scope: operating-system desktop toolbars. | - |
| w95-10-67 | Full-screen display only for special cases and only when the user explicitly asks; give an easy way back (on-screen button on pointer move, ALT+TAB, ESC). | adapt | Full-screen mode is user-chosen and exits with Escape and a visible control; Apple: reference/apple-foundations/going-full-screen.md says let people choose when to exit. | tool-page, interaction |
| w95-10-68 | Consider auto-hide and hiding toolbars before requiring full screen. | adopt | Let users collapse bars to gain room before offering full screen. | app-shell |
| w95-10-69 | Support the Recycle Bin for deleted files, and for non-file objects by writing them to a temporary file. | adapt | Delete moves items to a recoverable Trash state with Undo, not a permanent delete. | messages, interaction |
| w95-10-70 | Control Panel objects: one concrete object per property sheet, a .CPL DLL in the System directory. | leave | outside the desktop-only scope: Control Panel programming interface. | - |
| w95-10-71 | Add a service to the Passwords object with a check box to keep its password equal to the login password; register under PwdProvider. | leave | outside the desktop-only scope: operating-system password provider interface. | - |
| w95-10-72 | Respond to Plug and Play changes: resize to screen changes, prompt to save on low power, warn about open network files on undock, save and close files on media removal or lost connection. | adapt | Handle window resize and lost connection with a clear message that saves work first. | messages |
| w95-10-73 | Read system colours, fonts, border width and drag rectangle at startup and adjust when they change. | adapt | Use tokens; honour user text size and contrast preferences; drag threshold is a token. | accessibility, text-styles |
| w95-10-74 | Be as modeless and interactive as possible: modeless secondary windows, segmented processes, long jobs in the background with the foreground interactive. | adopt | Non-blocking panels and background tasks with progress; no full-page blocking spinners. | popover-dialog, progress |
