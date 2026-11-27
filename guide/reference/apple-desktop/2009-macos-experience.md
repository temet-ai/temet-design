---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Apple Human Interface Guidelines (2009): The Macintosh Experience"
document: "Apple Human Interface Guidelines (2009)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/Apple%20Human%20Interface%20Guidelines%20%282009%29.pdf
pdf_pages: "59-94"
printed_pages: "59-94"
chapters: [The Mac OS X Environment, Using Mac OS X Technologies, Software Installation and Software Updates]
read: in full
guide_pages: [principles, colour, typography, motion, icons, writing, accessibility, surface, text-styles, layout, interaction, button, menu, text-field, checkbox-radio, tabs, nav-item, inline-message, progress, tooltip, top-bar, app-shell, panel, data-table, images, form, popover-dialog, messages, tool-page, reading-page, dashboard]
---

# Apple Human Interface Guidelines (2009): The Macintosh Experience

## Chapter structure

Part II has a one-page introduction (PDF 59) and three chapters. Chapter 5, The Mac OS X Environment (61-66), covers
the always-on environment, disk size reporting, displays, the Dock, the Finder, file formats, internationalisation,
multiple users, resource management and threads, as short bulleted lists. Chapter 6, Using Mac OS X Technologies
(67-84), takes one system technology per section (Address Book, Animation, Automator, Bonjour, Colors, Dashboard,
Fonts, Preferences, Printing, Security, Services, Speech, Spotlight, User Assistance), with screenshots of the
system windows (people picker, Colors window, Fonts window, Spotlight, a help tag) and one time-lapse figure of
animation. Chapter 7, Software Installation and Software Updates (85-94), covers packaging, installation, installer
guidelines, setup assistants and a numbered update procedure, with figures of an assistant window, an update
preferences pane and two update alerts. Rules are imperative bullets; many lists point to programming guides.

## Rules

### The Mac OS X Environment

#### The Always-On Environment

- A computer may stay on for months. Don't rely on a restart to clear cached or temporary files; remove them
  yourself.
- Don't rely on startup or login items to start user-level processes.
- Don't require a reboot for installation or update unless absolutely necessary; it interrupts other open
  applications.

#### Disk Size and Usage Information

- Report disk sizes consistently with the Finder and Activity Monitor: use GB (1,000,000,000 bytes), not GiB
  (1,073,741,824 bytes, 2^30).

#### Displays

- Don't assume display size. Mac OS X runs on screens as small as 800 x 600; users may have several high-resolution
  displays. Unless you know the display, optimise for 1024 x 768. 640 x 480 exists for some uses, but design for at
  least 800 x 600.
- Don't assume aspect ratio: rotation turns 800 x 600 (1.33:1) into 600 x 800 (0.75:1).
- Screen reconfiguration callbacks (API detail, one line).

#### The Dock

- New windows must not overlap the Dock; don't let users move or resize windows behind it (API detail for the
  available screen area).

#### Conveying Information in the Dock

- Use a badge on the Dock icon for unobtrusive status (Mail's unread count).
- Use a notification (the icon bounces) for serious information such as errors; stop it once the user has
  addressed the problem.

#### Clicking in the Dock

- Clicking an application's Dock icon always makes a window active.
- If the application isn't open, it opens a new window: a new untitled document for document-based applications,
  otherwise the main window.
- If open, the application becomes active and all unminimised windows come to the front; minimised windows stay in
  the Dock. If none is unminimised, the last minimised window expands. If none is open, a new window opens.
- Press and hold on a running application's icon: Exposé shows its windows and a minimal Dock menu offers Quit,
  Hide or Show, Show in Finder, Keep in Dock and Open at Login. On a non-running one: Open, Show in Finder, Remove
  from Dock, Open at Login.
- Control-click on a running application's icon: the customisable Dock menu with those items, all open windows
  (minimised too) and application-specific items. Non-running: the minimal menu.

#### The Finder

- Give the bundle a .app extension; the Finder shows or hides it per the "Show all file extensions" preference.
- Package CFM applications in a bundle; use an information property list (technical detail).
- Give saved documents appropriate filename extensions; file and creator types are optional.
- Don't change the creator type of other applications' documents without explicit consent.
- For content types other than HTML, RTF, plain text, TIFF, PNG, JPEG, PDF and QuickTime, include a Quick Look
  generator.

#### File Formats and Filename Extensions

- Support industry-standard file formats so data goes in and out easily.
- Store user-configurable data in a plain-text file the user can modify (XML).
- Include a filename extension appropriate to the content; respect the user's extension display preference when
  showing names.

#### Internationalization

- Checklist: implement as a bundle; support Unicode; load user-visible strings from .strings files; store interface
  data in nib files.

#### Multiple User Issues

- Several users may share the computer at once (fast user switching). Label shared memory, caches, semaphores and
  pipes with the session ID; assume no exclusive access to resources such as a CD or DVD drive.
- Not all users have the same privileges; they may be unable to open all System Preferences panes, modify the Dock,
  change their password, burn discs or open certain applications.
- The home directory may be on a network volume.

#### Resource Management

- Put every required resource inside the bundle; localise only the files that need it.
- Install optional resources (templates) in Library/Application Support in an application-named folder.
- Don't store data in the resource fork.

#### Threads

- Move long calculations off the main event loop into threads to keep the interface responsive; protect shared
  data.

### Using Mac OS X Technologies

- Use the system's technologies instead of custom solutions for generic tasks.

#### Address Book

- Manage contact information with the Address Book framework.
- Don't call the window a "people picker" or "picker" in the interface; name it for its contents, such as
  "Addresses" or "Contacts".
- Customise the picker to show only data relevant to your application (Figure 6-1, Mail).

#### Animation

- Animation helps users track movement, understand the effects of their actions, and lends physicality (minimise to
  the Dock, sheets unfurling, drawers sliding, items springing from a stack, Figure 6-2).
- Animation is ideal for communicating progress, giving meaningful feedback, and clarifying a process or concept.
- Use it as a subtle enhancement, not the focus. Good cases:
  - navigating a collection, like flipping pages or DVDs on a shelf;
  - showing the consequences of an action before the user commits (Dock items move aside where a dragged item will
    land);
  - entering a different interaction mode, such as full screen;
  - an object changing its properties: show the transition, not only the end states;
  - an action too fast to follow: the window moves into the Dock so the user knows where it went.
- Gratuitous or illogical animation degrades the experience and performance.
- Don't use a Front Row or Time Machine style interface (full-screen, animated, large simplified controls) for
  applications with much input, especially text, or for content creation.
- Don't animate everything; most actions are best done quickly and with minimal fanfare.
- Don't animate routine actions of system controls: switching tabs, opening or closing views, clicking toolbar
  items.

#### Automator

- Offer actions for discrete tasks your application performs; ship a set of basic actions.
- Action interface: actions stack vertically, so minimise vertical space (a pop-up menu instead of radio buttons,
  even for two choices); no group boxes; no tab views (use hidden tab views); don't repeat the action's title or
  description in labels; a disclosure triangle for optional settings; small controls; 10-pixel margins; a progress
  indicator when an action needs time; show an example of the effect if possible.

#### Bonjour

- Don't save settings based on an IP address; use automatic discovery instead of asking the user for an IP address.

#### Colors

- Use the standard Colors window (five colour models, Figure 6-3) rather than a custom colour picker.

#### Dashboard

- Widgets are small, single-task and immediately clear in purpose.
- High-level: no functionality extraneous to the central task; define the audience; purpose immediately apparent;
  no aggressive advertising or branding; not a miniature application window; show only essential controls.
- Interface: colour for visual impact (bright, saturated for fun tasks, sombre, desaturated for utilitarian ones);
  no Aqua controls on the front; display information at once; small default size that can expand; minimal default
  information without scrolling, scroll bar optional; clearly readable fonts; options on the back via an Info
  button in the lower right; a subdued colour scheme on the back; a Done button to return to the front.

#### Fonts

- If the program lets users choose fonts, use the standard Fonts window (standard and minimal views, Figures 6-5,
  6-6; Typography inspector, Figure 6-7); no custom font menu or interface.

#### Preferences

- Preferences are user settings remembered between sessions.
- Be picky: don't implement every preference you can think of; focus on features users really want to modify.
- A preference is changed infrequently. If an attribute may change many times in a session, give modeless access
  (a menu item, or a control in a palette or window) instead.
- No preferences toolbar item. Application-level preferences go in the application menu; document-specific ones in
  the File menu.

#### Printing

- Use the standard print dialogs; print, fax or save as PDF come with them (Figure 6-8).

#### Security

- Isolate privileged code in a separate process; don't store passwords in plain-text files; don't invent
  authentication schemes; don't load plug-ins or call system or popen from privileged code; don't assume one user
  or file-based keychains; don't rely solely on passwords (smart cards, biometrics).
- Store passwords and sensitive data (credit card numbers) in the keychain: a consistent experience, group or
  per-keychain settings, and Keychain Access manages them.

#### Services

- The application menu has a Services submenu with services suited to the current selection.
- A service provides its data types, its menu command and an optional shortcut; the running application's own
  shortcut wins in a conflict.
- Give each service a short, focused title that says exactly what it does; make it unique (duplicates get the
  application name added).
- Title-style capitalisation; generally no articles ("Look Up in Dictionary", "Make New Sticky Note").
- No "Open in Application Name" service; that is the Finder's Open With.

#### Speech

- Speech recognition and synthesis help all users and are crucial for users with vision or attention disabilities
  (overview and API pointer).

#### Spotlight

- Spotlight searches files by metadata; users start it from the menu bar icon (Figure 6-9) or a contextual menu on
  selected text (Figure 6-10); results are grouped by category (Figure 6-11).
- Provide Quick Look generators for uncommon content types.
- An application may offer a button that searches for the selected text, or a search field for system-wide file
  search, so users don't have to remember where a file was saved or what it was named.
- Spotlight is for files, not fine-grained text search inside a document or database records (use Search Kit).
- A custom file format must ship a Spotlight importer.

#### User Assistance

- Use the system help (Apple Help and help tags) rather than application-specific help; frustrated users shouldn't
  have to learn a new help viewer.

#### Apple Help

- Users reach help three ways: the Help menu (far right of the application menus; first item the system search
  field, second "ApplicationName Help"); Help buttons where contextual help exists (not on every dialog; none if
  there is no relevant help); a Help item first in a contextual menu when help exists for the object.

#### Help Tags

- Help tags appear when the pointer hovers over an element for a few seconds and vanish when it leaves; if the
  pointer doesn't move, the tag hides after about 10 seconds (Figure 6-12).
- Briefly describe what the element does; if it takes more than a few words, reconsider the design.
- Use the fewest words: 60 to 75 characters at most. One concept, directly about the element. Localisation can add
  20 to 30 percent.
- Don't put the element's name in the tag unless it helps and isn't on screen; names in documentation and tags
  match.
- Describe only the element under the pointer.
- A sentence fragment beginning with a verb is fine ("Restores default settings"); articles can be dropped; a
  complete sentence ends with a period.
- Tag controls unique to your application; don't tag window controls, scroll bars and other standard parts.
- Context-sensitive tags are optional; the same text can serve selected and dimmed states.
- Three ways to write: what the user accomplishes ("Add or remove a language from your list", "Reduce red tint in
  the selected area"), the most common; extra information on the result, where the interface has instructional
  text; definitions of unknown terms, only where the interface has instructions.

### Software Installation and Software Updates

- Installation and updates create the first impression; let users get updates easily and when convenient.

#### Packaging

- Make packaging attractive and informative, boxed or online.

#### Identify System Requirements

- State the required OS version and any processor limits; test widely; state known non-working conditions.

#### Bundle Your Software

- Ship applications as bundles; they make it harder to delete critical resources.

#### Installation

- Installing is quick and painless. Never create application subfolders in the user's Downloads folder.

#### Use Internet-Enabled Disk Images

- Ship downloads as an Internet-enabled disk image that opens and mounts itself.

#### Drag-and-Drop Installation

- Preferred: easy to install and uninstall, only the copy time, no installer to build.
- On first run the application may copy support files (preferences, templates, regenerable resources), never extra
  executable code, into obvious places (Application Support, in a folder named for the application).

#### Installation Packages

- Use a package only when files must go in specific locations or need administrative access (frameworks, screen
  savers). PackageMaker detail.

#### General Installer Guidelines

- Check the destination for earlier components before installing.
- Always give a simple default ("Easy Install"); most products also give a custom install so one file can be
  restored.
- Offer choices and explain their impact in the user's terms (faster but larger, or smaller but slower).
- Always let users choose the installation folder.
- Install only in recommended locations; don't leave remnants; an installer includes an uninstall option.
- Warn about data that may be overwritten and offer a backup; never overwrite user preferences; handle format
  differences when the updated application first opens.
- Provide help: a More Info button explains why to install a component and what happens if not.
- Never uninstall Apple system software in /System.
- If installing shared software, install only a newer version; show the installed and needed versions; allow
  skipping.
- Show progress: current stage and time remaining.
- Provide a Cancel button; disable it only while cancelling would harm stability; on cancel, restore the disk to its
  prior state.
- Consider installing supporting files on first launch.
- Tailor instructions to the audience (children: no technical terms).

#### Setup Assistants

- A small application that guides users through setup; open it automatically when appropriate (new hardware, first
  launch); ideally used once.
- Icon: the setup assistant icon with the application icon as a badge in the lower right (Figure 7-1). Figure 7-1 shows three examples: the tuxedo setup assistant icon badged lower right with a disc drive, a Bluetooth symbol and a network globe. It prints no values, sizes or labels.
- Figure 7-2 (PDF 89, Migration Assistant) prints no sizes or spacing values. Its regions: the title bar with the window name; an illustration on the left; on the right the bold pane title ("Migration Method") above a bordered content box; inside the box a question ("How would you like to transfer your information?") then three radio buttons ("From another Mac", selected; "From another volume on this Mac"; "From a Time Machine backup"), each with a small-text description under its label; below the box, bottom right, "Go Back" then "Continue".
- Window (Figure 7-2): while active, show only the application menu (About, Quit) and the Edit menu; no Help menu or
  Help button, because the assistant is help.
- Go Back and Continue buttons for navigation.
- Title bar: dimmed close button, available minimise button, dimmed zoom button.
- First pane titled "Introduction", explaining the panes that follow. Last pane titled "Conclusion", saying what
  changed and how to modify it, with a default Done button and a dimmed Go Back button.
- Usually one question per pane.
- Use selection controls that don't allow an empty selection, to avoid asking twice.
- Don't mark each required field with an asterisk or icon up front; check for empty fields on Continue, then return
  to the pane and mark the empty ones.
- Use system services for intelligent defaults (an IP address from Bonjour).
- Keep questions to the minimum; refine settings later in the application.
- Feedback when needed: a progress bar next to Go Back, its left edge aligned with the pane's left edge.
- Don't fill the entire screen.

#### Updating Installed Applications

- An update installer modifies only the files needed. Files may be moved or renamed: identify them by dates,
  version, size, not filenames alone; if several versions exist, show location and date so the user chooses.
- Don't duplicate the system's Software Update experience.
- Do all update checking at launch only; never from a background process or faceless utility that runs on its own.
- During a first-run assistant, checking for updates is fine; offer the upgrade before the user starts work.
- Procedure: (1) on the first full launch after install, check for updates on a separate thread; (2) if newer,
  record it and don't notify now; (3) at the next launch, if the recorded state says newer, notify at once; if not,
  check again on a separate thread and record. Repeat step 3 each launch; after an upgrade, start at step 1.
- Benefits: launch isn't slowed; notification arrives consistently at launch, not at random during work; no extra
  dialogs about checking; no startling notifications outside the running application.
- Preferences let users allow automatic updates and check now (Figure 7-3).
- The update alert describes the type and availability of the update (Figure 7-4); every element is required:
  caution icon badged with the application icon (installing can destroy data); main message in emphasized (bold)
  system font; explanatory text in small system font; "newer version of" may become "minor update to".
- Three buttons: Change Preferences (default) opens update preferences, then the application resumes; Ask Again
  Later leaves the state set so the alert returns next launch; Upgrade Now resets the state, downloads, asks the user
  to save open documents and updates.
- For a paid upgrade (Figure 7-5): the message says it is for purchase and leads to Learn More; Learn More resets
  the state, removes the alert and opens the company's website; the download is separate from the running
  application, installed when convenient.

## What still holds

- Report storage in decimal units (1 GB = 1,000,000,000 bytes), matching the OS.
- Don't assume a screen size or aspect ratio; reflow on resize.
- Badges for quiet status; louder notices only for serious problems, cleared once handled.
- Keep long work off the interface thread so the interface stays responsive.
- Name windows by their contents, not by implementation terms ("Contacts", not "picker").
- Animation communicates progress, feedback and relationships; preview a result before commit; never animate
  routine tab switches, view open and close or toolbar clicks.
- Preferences only for rarely changed settings; frequently changed ones stay in the interface.
- Store secrets in the system keychain or credential store, never plain text.
- Help tags: about 60 to 75 characters, verb-first fragments, describe only the hovered control, not standard
  parts.
- Assistants: Introduction and Conclusion panes, Go Back and Continue, one question per pane, validate required
  fields on Continue.
- Install and update rules: default easy path, choice of location, Cancel restores state, update notices only at
  launch.
- Not taken: the Dock, Finder internals, Dashboard widgets, Automator, Bonjour, Spotlight importers, Address Book,
  disk images, installers and the system Colors and Fonts windows.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2009-macos-experience-01 | Don't rely on a restart to clear cached or temporary files; clean up yourself. | adopt | | app-shell |
| 2009-macos-experience-02 | Don't rely on startup or login items to start user processes. | leave | outside the desktop-only scope; OS startup. | app-shell |
| 2009-macos-experience-03 | Don't require a reboot for installation or update unless absolutely necessary. | adapt | Updates never force a reload that loses input; offer reload when convenient. | messages |
| 2009-macos-experience-04 | Report disk sizes in GB (1,000,000,000 bytes), not GiB (1,073,741,824), consistent with the system. | adopt | Decimal units with the unit named. | writing |
| 2009-macos-experience-05 | Don't assume display size; design for at least 800 x 600 and optimise for 1024 x 768. | adapt | Drawn at 1440 px; narrower windows show less; reference/apple-foundations/layout.md. | layout |
| 2009-macos-experience-06 | Don't assume aspect ratio; displays rotate. | adopt | | layout |
| 2009-macos-experience-07 | New windows don't overlap the Dock; windows can't be moved behind it. | leave | outside the desktop-only scope; the Dock. | app-shell |
| 2009-macos-experience-08 | Use a badge for unobtrusive status (unread count). | adopt | A count badge on the nav item, with the number as text. | nav-item |
| 2009-macos-experience-09 | Use a louder notification for serious information such as errors; stop it once the user has addressed the problem. | adopt | Banner for serious problems, removed once resolved. | messages |
| 2009-macos-experience-10 | Clicking the application's icon always makes a window active: a new untitled document, the main window, or the last minimised window. | leave | outside the desktop-only scope; Dock behaviour. | app-shell |
| 2009-macos-experience-11 | Dock press-and-hold and Control-click menus: Quit, Hide, Show in Finder, Keep in Dock, Open at Login, open windows. | leave | outside the desktop-only scope; Dock menus. | menu |
| 2009-macos-experience-12 | Bundle .app extension, CFM bundles, information property lists, file and creator types, Quick Look generators. | leave | outside the desktop-only scope; Finder internals. | principles |
| 2009-macos-experience-13 | Give saved documents an extension appropriate to their content. | adopt | Exported files carry the right extension. | data-table |
| 2009-macos-experience-14 | Don't change the ownership of other applications' documents without explicit consent. | adopt | | principles |
| 2009-macos-experience-15 | Support industry-standard file formats so data moves in and out easily. | adopt | | data-table |
| 2009-macos-experience-16 | Store user configuration in a plain-text file the user can modify. | adopt | | form |
| 2009-macos-experience-17 | Respect the user's filename-extension display preference when showing file names. | adopt | | writing |
| 2009-macos-experience-18 | Support Unicode; load user-visible strings from string files. | adopt | | writing |
| 2009-macos-experience-19 | Bundles and nib files for internationalisation. | leave | outside the desktop-only scope; Cocoa build detail. | writing |
| 2009-macos-experience-20 | Several users may run the application at once; label shared resources by session; assume no exclusive access. | leave | outside the desktop-only scope; OS accounts. | principles |
| 2009-macos-experience-21 | Users may lack privileges; don't assume they can do every system task. | adapt | Show actions a user lacks rights for as disabled with the reason. | interaction, writing |
| 2009-macos-experience-22 | All required resources inside the bundle; optional ones in Application Support; no resource fork. | leave | outside the desktop-only scope; file layout. | principles |
| 2009-macos-experience-23 | Move long calculations off the main thread to keep the interface responsive. | adopt | Work runs off the interface thread; the interface shows progress. | progress |
| 2009-macos-experience-24 | Use system technologies instead of custom solutions for generic tasks. | adopt | Native browser controls (date, file, colour) where they fit. | principles |
| 2009-macos-experience-25 | Manage contacts with the Address Book framework. | leave | outside the desktop-only scope; OS service. | form |
| 2009-macos-experience-26 | Don't use implementation terms ("people picker", "picker") in the interface; name a window by its contents ("Addresses", "Contacts"). | adopt | | writing |
| 2009-macos-experience-27 | Customise a picker to show only data relevant to the task. | adopt | | form |
| 2009-macos-experience-28 | Animation helps users track movement and understand the effects of their actions. | adopt | | motion |
| 2009-macos-experience-29 | Animation is for communicating progress, meaningful feedback and clarifying a process. | adopt | | motion |
| 2009-macos-experience-30 | Use animation as a subtle enhancement, not the focus. | adopt | | motion |
| 2009-macos-experience-31 | Animate navigation through a collection so its organisation and extent are clear. | adapt | Only a short slide or fade between pages of a collection, within the motion tokens. | motion |
| 2009-macos-experience-32 | Show the consequence of an action before commit (items move aside where a dragged item will land). | adopt | Drop position shown during drag. | motion, interaction |
| 2009-macos-experience-33 | Animate entry into a different interaction mode, such as full screen. | adopt | | motion |
| 2009-macos-experience-34 | Show an object's transition between states, not only the end states. | adopt | | motion |
| 2009-macos-experience-35 | Animate an action too fast to follow so users see where something went. | adopt | | motion |
| 2009-macos-experience-36 | Gratuitous or illogical animation degrades experience and performance. | adopt | | motion |
| 2009-macos-experience-37 | No full-screen, animated, large-control interface for input-heavy or content-creation applications. | adopt | | motion, tool-page |
| 2009-macos-experience-38 | Don't animate everything; most actions are best done quickly with minimal fanfare. | adopt | | motion |
| 2009-macos-experience-39 | Don't animate routine actions: switching tabs, opening or closing views, clicking toolbar items. | adopt | | motion, tabs |
| 2009-macos-experience-40 | Automator actions and their layout (pop-up instead of radio buttons, no group boxes, 10-pixel margins). | leave | outside the desktop-only scope; Automator. | form |
| 2009-macos-experience-41 | Don't repeat a title or description in labels; it takes space without value. | adopt | | writing, form |
| 2009-macos-experience-42 | Show an example of a setting's effect so users see the impact. | adopt | Live preview beside settings. | form |
| 2009-macos-experience-43 | Don't save settings based on an IP address; never ask the user to type one where discovery works. | leave | outside the desktop-only scope; Bonjour networking. | form |
| 2009-macos-experience-44 | Use the standard Colors window rather than a custom colour picker. | adapt | Use the browser's native colour input. | form |
| 2009-macos-experience-45 | Dashboard widgets: single task, small, no Aqua controls, Info button, back side, Done button. | leave | outside the desktop-only scope; Dashboard widgets. | dashboard |
| 2009-macos-experience-46 | No aggressive advertising or branding in a small tool view. | adopt | | images |
| 2009-macos-experience-47 | Use clearly readable fonts; never sacrifice readability for appearance. | adopt | | typography |
| 2009-macos-experience-48 | Saturated colours for fun tasks, desaturated for utilitarian ones. | leave | superseded by the current HIG: reference/apple-foundations/color.md; colour carries roles only. | colour |
| 2009-macos-experience-49 | Use the standard Fonts window for font choice; no custom font menu. | leave | outside the desktop-only scope; the OS Fonts window. | form |
| 2009-macos-experience-50 | Be picky about preferences; focus on settings users really want to change. | adopt | reference/apple-foundations/settings.md. | form |
| 2009-macos-experience-51 | A preference is changed infrequently; frequently changed attributes get modeless controls in the interface. | adopt | | form, panel |
| 2009-macos-experience-52 | No preferences toolbar item; application preferences in the application menu, document ones in the File menu. | adapt | Settings in the app or account menu, not a top bar button; reference/apple-foundations/settings.md. | menu, top-bar |
| 2009-macos-experience-53 | Use the standard print dialogs. | adapt | Use the browser print dialog with print styles. | reading-page |
| 2009-macos-experience-54 | Isolate privileged code; no invented authentication; no plug-ins or popen in privileged code. | leave | outside the desktop-only scope; implementation security. | principles |
| 2009-macos-experience-55 | Never store passwords in plain text; store secrets in the keychain. | adopt | Use the platform credential store. | form |
| 2009-macos-experience-56 | Don't rely solely on passwords for authentication. | adopt | | form |
| 2009-macos-experience-57 | Services in the application menu's Services submenu; shortcut conflicts resolve to the application. | leave | outside the desktop-only scope; OS Services. | menu |
| 2009-macos-experience-58 | Give each command a short, focused, unique title that says exactly what it does. | adopt | | writing, menu |
| 2009-macos-experience-59 | Menu item names in title-style capitalisation. | adapt | Sentence case for menu items and commands, as the writing page sets. | writing |
| 2009-macos-experience-60 | No articles in command names ("Look Up in Dictionary"). | adopt | | writing |
| 2009-macos-experience-61 | No "Open in Application Name" service. | leave | outside the desktop-only scope; Finder Open With. | menu |
| 2009-macos-experience-62 | Speech recognition and synthesis. | leave | outside the desktop-only scope; OS speech. | accessibility |
| 2009-macos-experience-63 | Spotlight importers and Quick Look generators for custom formats. | leave | outside the desktop-only scope; OS search. | principles |
| 2009-macos-experience-64 | Offer search by meaningful attributes so users needn't remember where a file was saved or its name. | adopt | | text-field, data-table |
| 2009-macos-experience-65 | Offer a command that searches for the selected text. | adopt | | menu |
| 2009-macos-experience-66 | Use file search for files, not for fine-grained search inside documents or database records. | adopt | | text-field |
| 2009-macos-experience-67 | Use one consistent help mechanism, not an application-specific viewer; frustrated users shouldn't learn a new one. | adopt | reference/apple-foundations/offering-help.md. | tooltip |
| 2009-macos-experience-68 | Help menu far right, first item a search field, second "ApplicationName Help". | adapt | Help sits at the end of the app's menu or top bar, with search first. | menu, top-bar |
| 2009-macos-experience-69 | A Help button only where relevant help exists, not on every dialog. | adopt | | button, popover-dialog |
| 2009-macos-experience-70 | A Help item first in a contextual menu when help exists for the object. | adapt | Help item last in a context menu, after the object's commands. | menu |
| 2009-macos-experience-71 | A help tag appears after the pointer hovers a few seconds and vanishes when it leaves. | adapt | Show after `--d-tooltip-delay` (400 ms); reference/components/tooltip.md. | tooltip, motion |
| 2009-macos-experience-72 | A help tag hides after about 10 seconds if the pointer doesn't move. | leave | superseded by the current HIG: reference/components/tooltip.md; the tooltip stays while the pointer rests. | tooltip |
| 2009-macos-experience-73 | Briefly describe what the element does; if it needs more than a few words, reconsider the design. | adopt | | tooltip |
| 2009-macos-experience-74 | At most 60 to 75 characters; one concept; localisation adds 20 to 30 percent. | adopt | | tooltip |
| 2009-macos-experience-75 | Don't put the element's name in the tag unless it helps and isn't on screen; names match the documentation. | adopt | | tooltip |
| 2009-macos-experience-76 | Describe only the element under the pointer. | adopt | | tooltip |
| 2009-macos-experience-77 | A verb-first fragment ("Restores default settings"); articles can be dropped. | adopt | | tooltip, writing |
| 2009-macos-experience-78 | A complete-sentence tag ends with a period. | leave | superseded by the current HIG: reference/apple-foundations/offering-help.md; omit the final period. | tooltip |
| 2009-macos-experience-79 | Tag only controls unique to the application; never window controls, scroll bars or standard parts. | adopt | | tooltip |
| 2009-macos-experience-80 | Context-sensitive tags are optional; the same text can serve all states. | adapt | Change the text where the state changes the action (Play, Pause; a disabled control says why). | tooltip |
| 2009-macos-experience-81 | Write tags as what the user accomplishes ("Add or remove a language from your list"); extra result information or term definitions only where instructions exist. | adopt | | tooltip, writing |
| 2009-macos-experience-82 | First impressions: make installation and updates easy and convenient. | adopt | | app-shell |
| 2009-macos-experience-83 | Packaging states the OS version and processor; disk images; bundles; installation packages. | leave | outside the desktop-only scope; distribution. | principles |
| 2009-macos-experience-84 | Never create application subfolders in the user's Downloads folder. | adopt | Downloads are single files with clear names. | data-table |
| 2009-macos-experience-85 | First-run support files only in obvious, application-named places; never extra executable code. | leave | outside the desktop-only scope; file system. | principles |
| 2009-macos-experience-86 | Give a simple default install and a custom option. | adapt | Any setup flow has one default path and an advanced option. | form |
| 2009-macos-experience-87 | Offer choices and explain their impact in the user's terms. | adopt | | form, writing |
| 2009-macos-experience-88 | Let users choose the installation folder; install only in recommended locations; include an uninstall. | leave | outside the desktop-only scope; installers. | principles |
| 2009-macos-experience-89 | Warn about data that may be overwritten and offer a backup; never overwrite user preferences. | adopt | | popover-dialog |
| 2009-macos-experience-90 | A More Info button explains why to choose an option and what happens if not. | adopt | | form, tooltip |
| 2009-macos-experience-91 | Never uninstall system software; install shared software only if newer. | leave | outside the desktop-only scope; installers. | principles |
| 2009-macos-experience-92 | Show progress during long tasks: current stage and time remaining. | adopt | | progress |
| 2009-macos-experience-93 | Provide Cancel; disable it only while cancelling would cause harm; on cancel, restore the prior state. | adopt | | button, progress |
| 2009-macos-experience-94 | Tailor instructions to the audience; no technical terms for children. | adopt | | writing |
| 2009-macos-experience-95 | Open a setup assistant automatically when appropriate (first launch, new hardware); ideally used once. | adapt | A first-run flow after launch, skippable; reference/apple-foundations/onboarding.md. | form |
| 2009-macos-experience-96 | Assistant icon: setup icon with the application icon badged lower right. | leave | outside the desktop-only scope; OS application icons. | icons |
| 2009-macos-experience-97 | While the assistant runs, only the application menu and Edit menu; no Help, because the assistant is help. | adapt | A setup flow hides the main navigation; no help link inside it. | form |
| 2009-macos-experience-98 | Go Back and Continue buttons for navigation. | adapt | "Back" and "Continue" with Continue as the primary, last. | form, button |
| 2009-macos-experience-99 | Assistant title bar: dimmed close, available minimise, dimmed zoom. | leave | outside the desktop-only scope; OS window controls. | app-shell |
| 2009-macos-experience-100 | First pane "Introduction" explains the panes that follow. | adopt | | form |
| 2009-macos-experience-101 | Last pane "Conclusion" says what changed and how to modify it; default Done button and dimmed Go Back. | adopt | | form |
| 2009-macos-experience-102 | Usually one question per pane. | adopt | | form |
| 2009-macos-experience-103 | Use selection controls that don't allow an empty selection, to avoid asking twice. | adopt | Radio groups and selects with a default. | form, checkbox-radio |
| 2009-macos-experience-104 | Don't mark required fields up front; check on Continue and mark only the empty ones. | adapt | Mark the field that is empty on Continue with an inline error (icon, word and colour); reference/patterns/form.md. | form, inline-message |
| 2009-macos-experience-105 | Use system services for intelligent defaults. | adopt | | form |
| 2009-macos-experience-106 | Keep questions to the minimum; refine settings later in the application. | adopt | | form |
| 2009-macos-experience-107 | Progress bar next to Go Back, its left edge aligned with the pane's left edge. | adopt | | progress, layout |
| 2009-macos-experience-108 | The assistant doesn't fill the whole screen. | adopt | | popover-dialog |
| 2009-macos-experience-109 | An updater changes only needed files and identifies them by version, date and size; with several versions, the user chooses. | leave | outside the desktop-only scope; installers. | principles |
| 2009-macos-experience-110 | Don't duplicate the system's Software Update experience. | leave | outside the desktop-only scope; OS update. | principles |
| 2009-macos-experience-111 | Check for updates only at launch, never from a separate background process. | adopt | | messages |
| 2009-macos-experience-112 | During a first-run flow, offer an available upgrade before work starts. | adopt | | messages |
| 2009-macos-experience-113 | Update procedure: check on a separate thread, record, notify at the next launch; never notify mid-work. | adopt | Update notices appear at start, never during work. | messages |
| 2009-macos-experience-114 | Let users allow automatic updates and check now in preferences. | adopt | | form |
| 2009-macos-experience-115 | Update alert: caution icon badged with the app icon, bold main message, small explanatory text; every element required. | adapt | An alert dialog with a title stating the update and body text; reference/patterns/popover-dialog.md. | popover-dialog |
| 2009-macos-experience-116 | Update alert buttons: Change Preferences (default), Ask Again Later, Upgrade Now; each with its stated effect. | adapt | Button labels name their action; the primary is last, per the button page. | popover-dialog, button |
| 2009-macos-experience-117 | Upgrade Now asks the user to save open documents before updating. | adopt | | popover-dialog |
| 2009-macos-experience-118 | A paid upgrade says so in the message and offers Learn More, which opens the company's website. | adopt | | popover-dialog, writing |
| 2009-macos-experience-119 | Assistant pane layout: bold pane title above a bordered content box; illustration on the left. | adapt | Step title as a section heading over a surface; no illustration unless it carries information. | form, text-styles, surface |
| 2009-macos-experience-120 | A pane opens with its question, then the choices; each radio choice has a short description under its label, and one choice is selected by default. | adopt | | form, checkbox-radio |
| 2009-macos-experience-121 | Go Back and Continue sit bottom right under the content, Go Back left of Continue. | adopt | Primary last, at the right. | form, button |
