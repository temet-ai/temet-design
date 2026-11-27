---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: File management
source: https://developer.apple.com/design/human-interface-guidelines/file-management
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/file-management.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [app-shell, tool-page, menu, popover-dialog, form, status-label, top-bar, button, images, surface, layout, motion]
---

# File management

> Some apps can support documents and files that people expect to manage throughout the system.

## Page structure

An intro on document-based apps and system file browsers, then Creating and opening files, Saving work, Quick Look previews and Platform considerations (iOS and iPadOS: document launcher and file provider extension; macOS: custom file management and Finder Sync extensions). Points are bold lead sentences with prose; one iPad screenshot of the document launcher, no do and don't pairs or tables.

## Rules and best practices

### Introduction

- Document-based apps (Pages, Keynote, Photos, Preview) help people create, edit and save documents, often with customized ways to browse for content to open.
- People also expect to browse documents without first opening a document-based app: on a Mac the Finder accesses the file system; on iPhone, iPad and Apple Vision Pro the Files app manages documents. watchOS and tvOS provide no document-browsing interface because people don't typically create, edit or manage documents there.

### Creating and opening files

- **Use app menus and keyboard shortcuts to give people convenient ways to create and open documents.** In iPadOS and macOS people expect New and Open menu commands; iPadOS presents them in the shortcuts interface shown when holding Command on a hardware keyboard, macOS in the menu bar File menu. Regardless of keyboard shortcuts, include an Add (+) button to help people create a new document. In a macOS app, put the add action in the File menu.
- **If your app requires a custom file browser, support people's understanding of the platform's file system.** People know the layout of the Finder and Files. You may show the most relevant part first (a Documents or iCloud folder, or the most recently selected location) but let people use your browser to view the rest of the file system.

### Saving work

- **Help people be confident that their work is always preserved unless they cancel or delete it.** Avoid making people take an explicit action to save. Perform periodic saves automatically while they edit and when they close a file or switch to another app.
- **Hide file extensions by default, but let people view them if they choose.** Reflect the current choice in all the save or open interfaces you display.

### Quick Look previews

- Quick Look creates previews of files your app handles so people can view and sometimes interact with them within your app: listen to an audio preview, add markup to a photo preview, rotate and scale a 3D file preview.
- **Use a Quick Look viewer to let people preview a file even when your app can't open it.** If people can attach or interact with files your app doesn't support, a Quick Look viewer lets them preview those files without leaving your app.
- **Consider implementing a Quick Look generator if your app produces custom file types.** It lets other apps, including the Finder, Files and Spotlight, display previews of your documents, making them easier to find.

## Platform considerations

*No additional considerations for tvOS, visionOS, or watchOS.*

### macOS

#### Custom file management

- People have strong associations with the familiar file browsing experience of the Finder and most document-based apps. Use the default file browser unless you have an important reason to create a custom one.
- **Make your custom file-opening interface convenient.** Offer an "open recent" action as well as "open"; let people choose criteria to filter the browsing; let them select multiple documents to open at once. In a macOS open panel you can customize the title of the Open button to reflect the task, for example Insert when the app inserts a file's contents into the current document.
- **Provide a save interface to let people change a file's name, format, or location.** A new document's title is "Untitled" until people choose a name. A save view can also provide a browsing experience that defaults to a logical location so people place the document where they want. If you support several formats, give people a way to choose a specific file format.
- **Consider extending the functionality of the Save dialog.** Add a custom accessory view with useful settings or options; the dialog for saving Mail messages as files contains an option to include attachments.

#### Finder Sync extensions

- If your app syncs local and remote files, a Finder Sync app extension expresses file synchronization status and control in the Finder. It can display badges indicating the sync status of items; provide custom contextual menu items for file and folder tasks like favoriting and adding password-protection; and provide custom toolbar buttons for global actions like initiating a sync.
- **Help people avoid losing work if they turn off autosaving.** People turn it off with the "Ask to keep changes when closing documents" toggle in Desktop & Dock settings. Then show that a document has unsaved changes and present a save dialog when people close the document, quit your app, log out or restart.
- **When autosaving is off, make sure people know when a document has unsaved changes.** Display a dot on the document window's close button and next to the document's name in your app's Window menu. When autosaving is on, a dot there is confusing because it implies people must act to avoid losing work. Regardless of autosave status, you can append "Edited" to the title in the title bar, but remove the suffix as soon as autosave occurs or people save explicitly.

### Other platforms

#### iOS and iPadOS

##### Document launcher

- Starting in iOS 18 and iPadOS 18, document-based apps can use the system's document launcher, a full-screen experience for browsing, opening and creating files that highlights the app's theme and makes it easy to create new documents (DocumentGroupLaunchScene).
- It has three parts: a *title card* showing the app title and two app-specific buttons; a background image behind the title card plus additional images called *accessories* that can appear around it; and a sheet containing a file browser and optional app-specific controls (for example Recents, Shared and Browse tabs).
- All three parts can be customized: the system shows the app name in the title card, while you specify the text and functions of the primary and secondary buttons, a custom background image, one or more accessory images, and custom controls in the file browser's toolbar.
- **Assign the title card's buttons to your app's most important functions.** The primary button typically creates a new document, and the secondary button can provide additional options. For example, the primary button in Numbers is Start Writing and the secondary button is Choose a Template.
- **Provide a background that's clearly distinct from the accessories and title card.** You can use a solid color, a gradient, or a pattern. Avoid including complex images or patterns that might distract from foreground elements.
- **Be mindful of accessory placement.** For example, you can place accessories both in front of and behind the title card to create the appearance of depth, but you need to make sure that your app name and both buttons remain clearly visible. Avoid cluttering the title card with too many accessories, and be sure to test its overall appearance across the range of screen sizes and device orientations that you support.
- **Use animation sparingly.** Too much motion on the display can confuse or disorient people. If you want to animate your accessories, consider creating gentle, repeating animations that subtly highlight and enhance your app's content. For example, you might create an animation that makes an accessory appear to breathe or sway softly. For guidance, see Motion.

##### File provider app extension

- If your app can share its files with other apps, a file provider app extension displays a custom interface for importing, exporting, opening and moving your app's documents (File Provider). An *app extension* is code people can install to extend a specific area of the system.
- **When someone uses your file provider extension to open or import documents, display only documents that are appropriate in the current context.** For example, if a PDF-editing app loads your extension, only list PDF files for opening or import. You might also want to display additional information, such as modification dates, sizes, and whether documents are local or remote.
- **Let people select a destination when exporting and moving documents.** Unless your app stores documents in a single directory, let people navigate to a specific destination in your directory hierarchy. You could also provide a way to add new subdirectories.
- **Avoid including a custom top toolbar.** Your extension loads within a modal view that already includes a toolbar. Providing a second toolbar is confusing and takes space away from your content.
- Your app can also let people browse and open files from other apps (Adding a document browser to your app).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| file-management-01 | Use menus and keyboard shortcuts for New and Open; always include an Add (+) button to create a document; the add action also sits in the File menu. | adapt | New and Open in the app's menu and as shortcuts, plus a visible New button in the top bar or empty state. | app-shell, top-bar, menu |
| file-management-02 | A custom file browser supports people's understanding of the platform's file system: show the most relevant place first, still allow browsing the rest. | adapt | Opens at the last used or default folder, with the full tree reachable. | tool-page, app-shell |
| file-management-03 | Preserve work automatically (periodic saves while editing, on close and on switching away); people never have to save by hand unless they cancel or delete. | adopt | Autosave with a visible saved state. | tool-page, status-label |
| file-management-04 | Hide file extensions by default, let people show them, and reflect the choice in every save and open interface. | adopt | One preference drives every file name display. | form |
| file-management-05 | Let people preview a file with a Quick Look viewer even when the app can't open it. | adapt | A preview panel (image, audio, PDF, 3D) for unsupported attachments. | popover-dialog, tool-page |
| file-management-06 | Consider a Quick Look generator so other apps and the system can preview your custom file types. | adapt | Provide thumbnails and previews for custom file types via the OS file-type handler. | - |
| file-management-07 | macOS: use the default file browser unless there is an important reason for a custom one. | adopt | Prefer the native file picker (`<input type="file">`, File System Access) over a custom one. | tool-page |
| file-management-08 | macOS: make a custom open interface convenient: "open recent", filter criteria, multi-select, and an Open button titled for the task (Insert). | adopt | Recent files list, filter, multi-select, task-named confirm button. | popover-dialog, menu |
| file-management-09 | macOS: a save interface lets people change name, format and location; the default title is "Untitled"; default to a logical location; offer a format choice when several are supported. | adopt | Save dialog form with name, format and location. | form, popover-dialog |
| file-management-10 | macOS: consider a Save dialog accessory view with useful options (Mail: include attachments). | adopt | Extra options row in the save dialog. | form |
| file-management-11 | macOS: a Finder Sync extension shows sync status badges, contextual menu items and toolbar buttons for synced files. | adapt | Sync status badge on files and rows, with a menu and a sync button; status shown by icon plus word. | status-label, menu |
| file-management-12 | macOS: when autosave is off, protect against loss: show unsaved changes and present a save dialog on close, quit, log out or restart. | adopt | Unsaved-changes dialog on close and navigation away. | popover-dialog |
| file-management-13 | macOS: when autosave is off, show unsaved changes with a dot on the window close button and by the document name in the Window menu; never show it when autosave is on; "Edited" may be appended to the title and removed the moment autosave or save happens. | adapt | Dot on the document tab or title; "Edited" suffix removed on save. The dot uses an icon plus word, not colour alone. | status-label, top-bar |
| file-management-14 | iOS and iPadOS: document launcher title card, background, accessories, sheet (primary button creates, background distinct, accessory placement, sparing animation). | leave | outside the desktop-only scope: iOS 18 document launcher scene | - |
| file-management-15 | iOS and iPadOS file provider extension: show only documents appropriate to the context. (also iOS and iPadOS file provider: When someone uses your file provider extension to open or import documents, display only documents that are appropriate in the current context) | adapt | A file picker lists only the types the field accepts, with dates, sizes and local or remote. | form |
| file-management-16 | iOS and iPadOS file provider extension: let people choose a destination when exporting and moving, with the option to add subfolders. (also iOS and iPadOS file provider: Let people select a destination when exporting and moving documents) | adapt | Folder picker with a "new folder" action. | popover-dialog |
| file-management-17 | iOS and iPadOS file provider extension: no custom top toolbar inside the system modal. (also iOS and iPadOS file provider: Avoid including a custom top toolbar) | adapt | Don't duplicate a toolbar inside a dialog that already has one. | popover-dialog |
| file-management-18 | iOS and iPadOS document launcher: Assign the title card's buttons to your app's most important functions (the primary button typically creates a new document, the secondary offers options; Numbers: Start Writing and Choose a Template). | adapt | A welcome or empty state for a document app puts the two most important actions (new document, then templates or options) as the primary and secondary buttons. | app-shell, button |
| file-management-19 | iOS and iPadOS document launcher: Provide a background that's clearly distinct from the accessories and title card (solid colour, gradient or pattern); avoid complex images or patterns that distract from foreground elements. | adapt | A welcome-screen backdrop is a flat grey or a simple gradient with enough contrast against the foreground card; no busy imagery behind controls. | images, surface |
| file-management-20 | iOS and iPadOS document launcher: Be mindful of accessory placement; the app name and both buttons stay clearly visible, no clutter, test across the supported screen sizes and orientations. | adapt | Decorative art around a welcome card never covers the title or the two buttons; check at the supported widths, not only 1440 px. | images, layout |
| file-management-21 | iOS and iPadOS document launcher: Use animation sparingly; too much motion confuses or disorients, so keep any accessory animation gentle and repeating (breathing, swaying). | adopt | Decorative motion on a welcome screen is gentle and slow, and stops under prefers-reduced-motion. | motion |
