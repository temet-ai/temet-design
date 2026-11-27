---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Microsoft Windows User Experience: Chapter 1 Getting Started"
document: windows-1999
chapters:
  - "Chapter 1 Getting Started"
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 26-45 (printed pages 3-23; the chapter title page is PDF page 25)
read: in full
---

# Chapter 1 Getting Started (Windows 1999)

## What it covers
The chapter summarises what is new in Windows 98 and 2000 and the most common design problems in Windows applications. Sections in order: What's New; The Importance of a Well-Designed Interface; The Need for Improved Simplicity; Key Areas for Improvement (Confusing or Awkward Setup and Uninstall Design, Improper Use of the File System, GUI Overload, Missed Opportunities); Checklist for a Good Interface. The real title is "Getting Started".

## Principles
- Usability is essential to an application's success; design investment affects the current and future bottom line.
- Computers are still too complicated; users complain about too many features they cannot find or figure out.
- Users expect a computer to be as easy, predictable and reliable as an appliance.
- Simplicity is not just removing functions; it takes work and code, and pays back in lower training and support costs and loyal customers.
- The first experience (installation and first five minutes) strongly shapes a user's trust and success.
- The screen is the user's work area, not a place to advertise or compete for attention.
- The best strategy for messages is to avoid them.
- Support the widest range of users (locale, keyboard, preferences, multiple monitors); a little extra effort widens the audience.

## Rules and values
### What's New
- New input conventions: automatic (hover) selection and wheel mouse button actions (Chapters 5 and 6).
- New controls: date picker, HTML control, toolbar frames (Chapter 8).
- New file common dialog boxes: File Open, File Save As, File Print, Browse for File (Chapter 9).
- New Help support: HTML Help, balloon tips, InfoTips, simple wizards (Chapter 13).
- New folder conventions: My Documents, My Pictures, thumbnails, Web views, Active Desktop (Chapter 11).
- New system integration: multiple file association support, NoOpen file registration, operating system protected files, Quick Launch toolbar, multiple monitor support, Disk Cleanup, Windows Installer (Chapter 11).
- The book gives recommendations for Web-style applications but does not include Web page design guidelines.

### The Importance of a Well-Designed Interface
- The investment in design supports existing customers and expands the customer base.
- Common dialog boxes and controls have increased consistency between applications; accessibility and localization widen the audience.

### The Need for Improved Simplicity
- Simplicity of design must be addressed by everyone building applications.
- Delivering simplicity does not mean just removing functions.

### Key Areas for Improvement
The section introduces the most common design issues, grouped into the four headings below.

#### Confusing or Awkward Setup and Uninstall Design
- Setup is the first interface users see; address it early, not near the end of development.
- Complex, cluttered setup: offer typical and custom installation options. The typical option should be smooth, not overwhelm with options, and have defaults giving a reasonable configuration.
- Do not require the user to supply the target folder; show the recommended subfolder of Program Files as the default.
- Reduce mouse clicks and pages of options, especially for typical installation.
- Avoid the "three R's": reboots, Readme files, random windows. Avoid requiring a restart unless absolutely necessary (it can cause lost data).
- The installer should detect whether running .dll or .exe files are to be replaced and let the user close affected applications.
- Avoid modifying core system components or installing files in the Windows System or System32 folder.
- Avoid unnecessary information in a Readme; plan so users need not know special circumstances.
- Do not put technical support information on the Start menu or as an option in setup; add an entry to the Help menu or leave the file in the application folder.
- Avoid unnecessary message windows during install; consolidate progress messages; use the IShellLink interface (not DDE) to create Start menu entries.
- First experience: the user should be productive within the first five minutes.
- Include a setup option to start the application automatically; tell the user how to start it later by showing or referring to its Start menu entry.
- Promote key features, for example with an initial screen that shows key features and how to use them; a guided tour alone is often not enough.
- Do not overwhelm users with all features; consider exposing features gradually through contextual tips or intelligent help that tracks experience.
- Every first use of a new feature is an initial experience; design the first use of each aspect.
- Include an uninstall option. Users complain about uninstallers that need the CD, do not remove everything or cannot recover from a failed uninstall.
- Test uninstall with previous versions and when the process fails midway (power failure, user ends the process without cancelling); leftover files can block re-install.
- Use Windows Installer (self-repair, Install on Demand, integrated with Control Panel, distribution through Windows 2000 Active Directory).

#### Improper Use of the File System
- Do not hard-code names or paths of standard folders; use Shfolder.dll to locate them (names can be localized and locations vary).
- Use My Documents as the default location for user-created documents; My Pictures for images. Create own subfolders for specialised groups.
- Benefits: faster opening from the desktop and File Open; per-user storage; roaming; IT management of user documents.
- Do not install application files at the root of the hard disk; create a single folder in Program Files. Store read-only files (.exe, .dll, Help, clip art, samples, libraries) there. No per-user files; only files the application and uninstaller may modify or remove. Shared components go in Program Files\Common Files.
- Files that fit neither My Documents nor Program Files go in a folder named for the application inside Application Data (custom dictionaries, log files, user history, e-mail stores).
- Discardable files, or those that need not roam, go in Application Data\Local Settings. The All Users Application Data folder holds only local dynamic, non-user-specific data (logs, hidden databases, index files).
- Scattered temporary storage: make discardable files manageable from the Disk Cleanup utility.
- Avoid cryptic file names and obscure abbreviations; use long file names.
- Use appropriate capitalisation in file and folder names; acronyms such as "MS-DOS" in all caps. Localize file names through registry mappings if needed.
- Use existing data types where possible. For every new file type: register the file type, register a user-friendly type description, register an icon, even if the files cannot be edited.
- If the user can open or edit the type, register the application to handle it. If the type is not unique to the application, ask before reassociating and provide a way to restore the previous association.
- Hide files the user need not edit. Hidden plus system files are not displayed in Windows 2000 ("protected"); use with care.

#### GUI Overload
- Start menu abuse: place only entries the user needs frequently; limit an application to a single item; for suites, one entry per significant application on the Programs submenu; secondary utilities in a separate group; no entries for Help, Readme, Uninstall; no entries at the first level of the Start menu (users expect only primary system commands). Figure 1.1: good use, less-used programs in a subgroup and frequently used programs as individual entries. Figure 1.2: bad use, entries at the top level, primary program not linked directly in Programs, inappropriate entries.
- Desktop icon abuse: avoid creating desktop icons except for general information services (e-mail, Internet browsers, online services). Users consider the desktop their space. Offer a desktop shortcut as an option or in response to a user action, not pre-installed.
- Start-up overload: avoid displaying a dialog box when the system starts; integrate configuration options into setup; wait until the application has started before showing introductory product information. If a start dialog is needed, use the Windows 2000 queue so dialog boxes show one at a time. Figure 1.3: bad start-up experience with many competing windows.
- Status notification area abuse: use it only for quick short-term notification (a document is printing) or status of an ongoing process (low battery warning). A taskbar icon should persist only if the user needs it available (for example a dial-up connection). Do not auto-place icons just to give quick access to configuration; offer an option, default off. Figure 1.4: bad use.
- Quick Launch toolbar (Figure 1.5): one-click access to icons the user chooses, basic tasks (e-mail) and basic locations (Web, desktop). Do not install an application there unless it replaces a system function such as e-mail.
- Poor message design: messages disrupt task flow and are often poorly worded. Figure 1.6: an error "Cannot rename My Document: Access is denied." with an OK button, shown beside what the user sees ("I am not worthy").
- Avoid messages: disable commands or options when unavailable; handle any input and fail gracefully; use less intrusive feedback such as balloon-style ToolTips (Figure 1.7).
- When message text is needed: use non-technical language, avoid blaming the user, give a clear course of action.

#### Missed Opportunities
- Overlooking the system locale: use system functions to find standard folders. For double-byte languages (Japanese, Chinese, Korean) access keys are shown as the character in parentheses instead of an underlined letter.
- To support multiple languages, create a single worldwide binary with separate language components (.dll files); include U.S. English resources that run on any language system; the interface must be changeable dynamically.
- Query for and design to the default interface font; system font name and size vary across languages and affect positioning and spacing.
- Lack of adequate keyboard support: provide keyboard access to all functions; confirm a logical tab navigation order. Essential for sight-impaired users and those with repetitive-stress injuries.
- Complex secondary window design: use the appropriate control; use recommended layout conventions; use appropriate labelling; use appropriate alignment; use appropriate sizing, spacing and margins.
  - OK and Cancel, or Yes and No, are aligned at the top right or bottom right of the dialog (reversible in right-to-left Windows). OK is first, then Cancel, then other buttons. With no OK, Cancel follows all other buttons. OK and Cancel map to ENTER and ESC, so no access keys are needed.
  - Use appropriate capitalisation and access key assignments. Include a colon when static text labels another control (also a cue for screen readers).
  - Align the baselines of text labels with their text boxes.
  - Recommended spacing between controls is 7 dialog units (DLUs). Recommended button size is 50 x 14 DLUs unless the label needs more. The book's guidelines are minimum space; do not cram controls together when space is available.
- Lack of support for user colour and font preferences: use system font settings, especially for menus, icons and window title bars; use system colour settings; if colours vary, use colours similar to the user's settings. Respond to the High Contrast system flag and to the WM_SETTINGCHANGE event.
- Misuse of colour: adapt to display colour depth; use the standard halftone palette at 8-bit colour to avoid palette flashes; handle WM_DISPLAYCHANGE. Icons need colour and size conventions for the application and all file types.
- Neglecting multiple monitor support: handle an arbitrarily large coordinate space. Unless the user explicitly moves a secondary window to another monitor, display it on top of its primary window (Figure 1.8 wrong place, Figure 1.9 correct place). Test with this scenario.
- Missing support for character sets: handle input and output for different character sets and code pages (for example the rich text box control, the Fonts common dialog box); respond to WM_INPUTLANGCHANGEREQUEST.

### Checklist for a Good Interface
- Installs easily in a minimum number of steps; installation does not require a restart; no Readme required before use.
- User-generated data files stored by default in My Documents; no cryptic user-visible file names.
- No folders outside Program Files; no files written to the root of the hard disk.
- A disk cache is registered with Disk Cleanup.
- No Start menu entries for Help, Readme and Uninstall.
- No icons installed on the desktop without permission.
- If run at startup, loads without splash screens and dialog boxes.
- Notification area used only to alert the user of an important change; not for status, launching, or querying properties.
- Applies the colour choices the user selected in Display properties.
- Keyboard accessible; works correctly if the user increases the default font size.
- Supports the standard keyboard shortcuts where applicable.
- Uninstall leaves no files or registry entries other than files created by the user.
- No jargon in interface text; industry or technical terms only if clearly understood by the user.
- Adjusts when the display resolution changes and for multiple-monitor configurations.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-01-01 | Offer typical and custom setup; defaults give a reasonable configuration and the user need not supply a target folder. | leave | outside the desktop-only scope: installation programs are operating-system plumbing. The principle (sensible defaults, fewest steps) carries over to onboarding in form. | - |
| w99-01-02 | Avoid restarts, Readme files and random windows during setup; consolidate progress messages. | leave | outside the desktop-only scope: installation program behaviour. | - |
| w99-01-03 | Do not put technical support, Help, Readme or Uninstall entries on the Start menu; limit an application to one entry. | leave | outside the desktop-only scope: Start menu is operating-system shell plumbing. | - |
| w99-01-04 | The user should be productive within the first five minutes; show key features at first start. | adapt | Empty states and first-run content show key actions; follows reference/apple-foundations/onboarding.md. | overview, principles |
| w99-01-05 | Expose features gradually through contextual tips; every first use of a feature is an initial experience. | adapt | Progressive disclosure and contextual tooltips; no global tour. | principles, tooltip |
| w99-01-06 | Provide an uninstall option that is complete, tested after failures and recoverable. | leave | outside the desktop-only scope: uninstall and Windows Installer are operating-system plumbing. | - |
| w99-01-07 | Locate standard folders through the system, never hard-coded; use My Documents for user files, Program Files for read-only files, Application Data for support files. | leave | outside the desktop-only scope: Windows folder structure and Shfolder.dll are operating-system plumbing. | - |
| w99-01-08 | Register discardable files with Disk Cleanup. | leave | outside the desktop-only scope: Windows Disk Cleanup utility. | - |
| w99-01-09 | Avoid cryptic file names and obscure abbreviations; use correct capitalisation for names and acronyms. | adopt | Applies to every visible file, folder and item name shown in a table or tree. | writing, data-table |
| w99-01-10 | Register file type, a friendly type description and an icon for each new file type; ask before reassociating a type. | leave | outside the desktop-only scope: registry and file associations. The friendly type name and icon appear in lists and are covered by icons. | - |
| w99-01-11 | Hide files the user does not need to edit. | leave | outside the desktop-only scope: hidden and system file attributes of the Windows file system. | - |
| w99-01-12 | Do not use the desktop, Start menu or other shell areas as advertising space; the screen is the user's work area. | adopt | Applies to the app: no promotional banners or unsolicited content in the work area. | principles |
| w99-01-13 | Do not put icons on the desktop automatically; offer a shortcut as an option or after a user action. | leave | outside the desktop-only scope: desktop icons are operating-system shell. | - |
| w99-01-14 | Avoid dialogs at start-up; configure inside setup; show introductory information only after the application has started; queue unavoidable dialogs so they show one at a time. | adapt | No modal on load; at most one dialog at a time; introductory content appears in the page after load. | popover-dialog, messages |
| w99-01-15 | Use the notification area only for short-term notification or ongoing status; a persistent icon only if the user needs it; extra icons default to off. | adapt | Persistent status in the top bar only when needed; notifications are transient or tied to an ongoing process. | messages, top-bar |
| w99-01-16 | Do not install an application on the Quick Launch toolbar unless it replaces a system function. | leave | outside the desktop-only scope: Windows taskbar plumbing. | - |
| w99-01-17 | The best strategy for messages is to avoid them: disable unavailable commands, handle any input and fail gracefully, prefer less intrusive feedback such as balloon ToolTips. | adopt | Disabled states with a reason in a tooltip; inline messages before dialogs. | messages, inline-message, tooltip |
| w99-01-18 | Message text uses non-technical language, does not blame the user and gives a clear course of action. | adopt | | writing, messages |
| w99-01-19 | Design to the system locale and default font: never assume folder names, font name or font size. | adapt | Layout tolerates other languages and larger text; fonts come from tokens, widths are not fixed to one string. | typography, layout |
| w99-01-20 | Build one worldwide binary with separate language resources. | leave | outside the desktop-only scope: .dll resource packaging. | - |
| w99-01-21 | Show access keys for double-byte languages as the character in parentheses. | leave | outside the desktop-only scope: localisation of Japanese, Chinese and Korean access keys; the guide is English only. | - |
| w99-01-22 | Provide keyboard access to all functions and a logical tab order. | adopt | | accessibility, interaction |
| w99-01-23 | Use the appropriate control for each function; a wrong control hurts efficiency and confuses purpose. | adopt | | form, interaction |
| w99-01-24 | Place OK and Cancel (or Yes and No) at the bottom right or top right, OK first then Cancel then other buttons; with no OK, Cancel follows all others. | leave | Apple says otherwise: reference/apple-desktop/1992-dialog-boxes.md: action button at the lower right with Cancel to its left (Cancel before the action button). | popover-dialog, button |
| w99-01-25 | OK and Cancel map to ENTER and ESC, so they need no access keys. | adopt | Enter activates the primary action, Esc cancels. | popover-dialog, interaction |
| w99-01-26 | Label controls with static text ending in a colon; use correct capitalisation. | adapt | Labels sit above or beside fields; the colon is optional on the web but the label must be programmatically tied to the field. | form, text-field, writing |
| w99-01-27 | Align the baselines of text labels with their text boxes. | adopt | | form, layout |
| w99-01-28 | Space controls 7 DLUs apart; buttons 50 x 14 DLUs unless the label needs more; guideline values are minimums, do not cram. | adapt | Convert to px spacing and button-height tokens (about 11 px per 7 DLUs horizontally, 21 px per 14 DLUs at 96 dpi, which the spacing tokens round to a scale step). | spacing, button, form |
| w99-01-29 | Use system font and colour settings, especially for menus, icons and title bars; respond to the High Contrast flag. | adapt | Use tokens; honour the forced-colours media feature and prefers-contrast; light theme only. | colour, accessibility |
| w99-01-30 | Adapt to display colour depth; use the halftone palette at 8-bit colour. | leave | outside the desktop-only scope: 8-bit display palettes. | - |
| w99-01-31 | Icons need colour and size conventions for the application and all file types. | adopt | One icon set with fixed sizes. | icons |
| w99-01-32 | Secondary windows open over their primary window unless the user moves them to another monitor; support an arbitrarily large coordinate space. | leave | outside the desktop-only scope: multiple monitors; a page is drawn at 1440 px. Dialogs still open over their parent window. | - |
| w99-01-33 | Handle other character sets, code pages and keyboard language changes. | adapt | Text fields accept any Unicode input and keep it; no input is filtered to ASCII. | text-field |
| w99-01-34 | Checklist: user-generated data in the default documents location. | leave | outside the desktop-only scope: My Documents is a Windows folder. | - |
| w99-01-35 | Checklist: works correctly if the user enlarges the default font; adjusts to resolution changes. | adapt | Text scales to 200 percent without clipping at 1440 px; layout is fixed at 1440 px otherwise. | accessibility, layout |
| w99-01-36 | Checklist: no jargon in interface text; technical terms only if the user clearly understands them. | adopt | | writing |
| w99-01-37 | Checklist: supports the standard keyboard shortcuts where applicable. | adopt | | interaction, menu |
