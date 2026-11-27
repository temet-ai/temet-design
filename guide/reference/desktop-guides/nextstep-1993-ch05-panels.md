---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: NeXTSTEP User Interface Guidelines: Chapter 5: Panels
document: nextstep-1993
chapters:
  - "Chapter 5: Panels"
source: https://aresluna.org/ui-style-guides/NeXT/NeXTSTEP%20User%20Interface%20Guidelines%20(1993).pdf
pages: PDF pages 89-112 (printed pages 75-98)
read: in full
---

# Chapter 5: Panels (NeXTSTEP 1993)

## What it covers
Panels are windows with special roles: small, supporting windows that belong to an application, and warning or question windows that block it. The chapter covers how panels work (ordinary and attention panels), how to implement ordinary panels (window conventions, key-window status, persisting and floating panels, multiform and inspector panels), how to implement attention panels (when to use them, naming, default button, dismissing, button names, Explain), and the standard panels (Close, Colors, Find, Font, Help, Info, Link Inspector, Open, Page Layout, Preferences, Print, Quit, Save, Spelling). 

## Principles
- Because an attention panel sets an exclusive mode that disables the rest of the application, it must be unmistakable and immediately apparent.
- Attention panels create a mode that severely limits the user's freedom, so their use should be restricted as much as possible.
- Ordinary panels are unobtrusive: lowest tier, gone when the application is deactivated.
- If a standard panel exists for the function, use it rather than designing your own.
- Do not bring up a Close or Quit panel unless work is about to be lost.
- Panels play supporting roles; none is a site for the user's main work, and the dialog in a panel is highly structured in form and content.

## Rules and values
### Panels (chapter opening)
- Panels support the work done in the principal windows. Like menus, most are vehicles for giving instructions to the application, but they are not limited to one column of commands: a panel can hold buttons, sliders, text fields and more, arranged to suit its purpose (Font, Find, Page Layout, Open). They can be viewed as generalised, more versatile menus.
- Some panels give information to the user instead: Help panels, the Info panel, and attention panels that show warnings.
- What unites all panels is that they play conventional, supporting roles; none is a site for the user's main work. The dialog between application and user in a panel is highly structured in form and content.
- The chapter covers ordinary panels, then how attention panels differ, then guidelines for creating panels and using the Application Kit's.

### How Panels Work
- Panels are a kind of window; only what is unique to panels is described here.
- Ordinary panels (not attention panels) look and act like standard windows and sit in the same tier, competing for screen space.
- Ordinary panels have title bars, but usually no miniaturize button.
- Ordinary panels can never be the main window.
- Ordinary panels should not become the key window unless they accept characters from the keyboard.
- Ordinary panels are generally not visible unless they belong to the active application; they rarely stay on screen after the application is deactivated.
- Some ordinary panels sit in a tier above standard windows (floating panels).
- Programming note: the Application Kit supplies ready-made ordinary and attention panels and functions to make basic attention panels. A custom attention panel must look like an attention panel; a custom ordinary panel must look like an ordinary panel, not like an attention panel.

### Attention Panels
- An attention panel denies the user the ability to work in any other window of the active application. Until dismissed, the user can only rearrange windows. Title bar buttons, text entry, miniwindows and controls in other panels do not work.
- Only menu commands that can affect the panel itself work, for example Cut, Copy and Paste if the panel has a text field.
- The user can activate another application while an attention panel is up; when they return, the mode is still in effect.
- An attention panel differs from ordinary panels:
  - It has an empty title bar.
  - It is closed by one or more buttons in its content area, not by a title bar button.
  - It stays on screen, even when the application is not active, until dismissed.
  - It is the key window whenever the application is active.
  - It is isolated in a tier above everything on screen except spring-loaded windows such as pop-up lists.
- Attention panels come up centred in the upper part of the screen so they cannot be overlooked. The user can move them.
- Distinguishing features: bold, larger-than-usual message type; empty title bar; application icon at the left; the panel name just to the right of the icon; a way to cancel; the default choice in the lower right corner.
- Figure 5.1 (page 77): a Close panel "Save changes to MyApp?" with the application icon, name "Close", buttons Cancel, Don't Save, Save; Save is the default in the lower right corner.
- An attention panel is dismissed as soon as the user takes the required action, which can be as simple as pressing Return. Dismissing ends the mode.

### Implementing Ordinary Panels
- Ordinary panels can be used in many ways; the conventions below differ from those for standard windows.

### Window Considerations
- Title bar button and key-window conventions differ slightly from standard windows (see Chapter 4).

### Using the Resize Bar
- If resizing might be useful, the panel should have a resize bar.
- Like a window, a panel should constrain its shape to prevent a size that is too large or too small.

### Using the Miniaturize Button
- A panel can have a miniaturize button but rarely needs one. Panels can be closed and returned by a menu command.
- A miniaturize button is redundant unless a miniwindow would be more convenient than the command, or unless the panel persists on screen when the application is inactive.

### Using the Close Button
- Every ordinary panel should have a close button so the user can dismiss it.
- The close button is never broken, because panels do not hold the application's main work.

### Becoming the Key Window
- An ordinary panel should become the key window only if it accepts keystrokes or is used independently of other windows.
- Examples: the Find panel becomes key so the user can type the search word. A tools palette in a graphics application should never become key, because it is operated only by the mouse and used with a document window. The standard Info panel should become key because its information is independent of other windows.
- A panel that accepts keystrokes can delay becoming key until the user shows readiness to type (clicking a text field), provided both: text entry is not essential to using the panel, and users typically do not enter text in it.
- This is likely when most controls are buttons and selection lists and the same choices can be made another way, such as the Font panel. Such a panel should show no selection until the user is ready to type.
- Programming note: use setBecomeKeyOnlyIfNeeded: of the Panel class to delay key status. A panel that must never become key (a tools palette) must remove key-down and key-up events from its event mask.

### Relinquishing Key-Window Status
- A panel should stay key only as long as necessary.
- If actions in the panel affect the main window, key status returns to the main window as soon as the actions finish. Example: clicking Set (or typing Return) in a Font panel changes the selection's font and the panel gives up key status, so the user can keep working in the main window without clicking it first.

### Exceptions to Ordinary Panel Behavior
- Ordinary panels are in the lowest tier and disappear when their application is deactivated. Sometimes a panel must be more prominent, as below.

### Persisting Panels
- By default an ordinary panel is removed when its application is deactivated, so the user sees only panels of the active application and does not confuse, for example, two Find panels from two applications.
- An application can let a panel stay after deactivation only if it holds information pertinent to the user's activities in another application. This should be rare.
- Example: the Workspace Manager Info panel shows system information such as memory size, which the user might copy into a mail message, so it persists.

### Floating Panels
- Ordinary panels are normally in the same tier as standard windows. Some float above all other standard windows and ordinary panels, for example a tool palette (Figure: a small "Tools" palette panel).
- A panel may float above standard windows only if it passes all four tests:
  - It is oriented to the mouse rather than the keyboard. A panel that can become key should not float unless it becomes key only when the user is ready to type.
  - It is important that it stays visible while the user works in standard windows: the user frequently moves the cursor between window and panel (tool palette), or the panel shows information relevant to the user's actions in the window (some inspectors).
  - It is small enough not to obscure much behind it.
  - It does not persist when the application is deactivated.
- Panels float for some of the same reasons menus do.

### Panels with Variable Contents
- Multiform panels and inspector panels show specialised information in limited space. Both can serve many purposes, even in one application.

### Multiform Panels
- A multiform panel has a pop-up list or a set of graphical radio buttons at the top to choose which form the panel takes.
- Figure 5.2: the Workspace Manager Preferences panel with a pop-up list offering seven forms (Dock, Shelf, Browser, Icon View, Finder, Disk Options, File Copy Options) and the Shelf form showing Title Width, a Resizable Shelf option and Use Default Setting; buttons Revert and Set.
- Multiform panels save screen space by combining related panels into one.
- Because not all their contents are visible at once, multiform panels should not be used for an application's most basic functionality.

### Inspector Panels
- An inspector panel displays information about the currently selected object and usually lets the user set its properties.
- The Font panel is an inspector. The Workspace Manager Inspector shows and sets information about the selected file or folder.
- Inspectors are often multiform, each form showing a different kind of information.
- Figure: an Image Inspector panel with a Contents form showing path, width 54, height 67, 100% scale, buttons Revert and Display.

### Implementing Attention Panels
- Attention panels suit only a limited number of situations. A panel can be an attention panel when it:
  - gives information about the current context: warns of an error, a dangerous or unexpected result, or a condition that makes a requested action impossible, or supplies information needed to proceed;
  - interrupts an action so the user can take corrective steps, such as the panel that interrupts Quit to save altered files;
  - clarifies or completes a user action, such as the panel that completes Save As and Save To. The menu command must then have three dots, for example "Save As...".
- Attention panels that interrupt or complete an action must have a Cancel button. Cancel must leave things as if the action had never been started.
- Panels that inform or warn should, if possible, let the user choose how to respond.

### Naming an Attention Panel
- A panel that comes from a command or commandlike action is named after the action that brings it up.
- Save, Save As, Save To and Save All all give a panel named Save.
- The panel for closing an edited, unsaved document is named Close, whether opened from the close button or from Close or Close Window.
- The name appears just to the right of the application icon.

### The Default Option in an Attention Panel
- With several choices, the default button is in the lower right corner and should let the user carry through easily with the action. It must not contradict what the user set out to do, and must not be Cancel.
- The default button must not perform any additional action not implied by the request that brought up the panel. It should generally be the safest alternative, for example Open Copy rather than Open Anyway when a document is already open elsewhere.
- The default button should normally be operable with Return when the panel is key, and then be marked with the Return symbol. If it has dangerous side effects, it is acceptable to require that the user press the button.

### Dismissing an Attention Panel
- Each action that can dismiss an attention panel is a separate button in its content area. An ordinary panel is closed only by its close button (or Close Window), never by a button in the content area.
- Dismissing buttons go along the right and lower edges, with the default in the lower right corner.
- No button except the default is operable by Return.

### Naming Buttons in an Attention Panel
- Label each button with a verb or verb phrase naming its action; the user should not have to read the message to pick the right button.
- Generic labels such as Yes and No are not appropriate, because they cause errors.
- Avoid OK unless it is the only button.
- Good names: Cancel, Close Anyway, Don't Close, Don't Save, Explain, Open, Open Copy, Open Anyway, Quit Anyway, Replace, Revert, Review Unsaved, Save, Save All, Set.

### Optional Explanations in an Attention Panel
- An Explain button offers more information before the panel is dismissed.
- Figure: an Error panel "You cannot delete all the cells in a table." with Explain and OK; after Explain, the panel grows to add "A table must contain at least one cell. If you want to delete the table itself, then select the table and press the Delete key."

### Standard Panels
- Every application must have an Info panel; text applications also have a Font panel.
- Some standard panels you build from the guidelines; others come from the Application Kit. Use a standard panel if one exists for the function.
- Kit panels can be customised by adding controls (an accessory view). Figure: the Open panel with an added "Use Simple Mode" check box beside the normal Open panel with Name field, Home and Cancel and OK buttons.
- Standard panels:

| Panel | Kind | Description |
|---|---|---|
| Close | Attention | Comes up when the user tries to close a document with unsaved changes |
| Colors | Ordinary (Kit) | Preview and specify colour in colour wheel, grayscale, RGB, CMYK, HSB, custom palette (loads an image to pick from), and custom colour lists; works with colour wells |
| Find | Ordinary | A string to search for |
| Font | Ordinary (Kit) | Preview fonts and change the font of the selected text |
| Help | Ordinary (Kit) | Shows on-line help: text, graphics, and link buttons to other information |
| Info | Ordinary | Information about the application |
| Link Inspector | Ordinary (Kit) | Get and set attributes of selected linked information; needed if documents can receive linked information |
| Open | Attention (Kit) | Name of a file to open; the Document menu's Open brings it up |
| Page Layout | Kit panel | Information needed to display the document on screen and print it; brought up from the Format menu; can be replaced by a more suitable panel |
| Preferences | Ordinary | How the application looks and works |
| Print | Attention (Kit) | Comes up on every print; send to a printer, save to a PostScript file, send to a fax modem, preview on screen, or cancel any of these even after they start |
| Quit | Attention | Comes up when quitting with unsaved or uncompleted work |
| Save | Attention (Kit) | Asks for the name of a file to save to |
| Spelling | Ordinary (Kit) | Checks spelling of text |

### Implementing the Close Panel
- When the user closes an edited, unsaved document, the application must bring up a Close panel to cancel, save, or confirm closing without saving.
- The panel must have at least three buttons, in this order: Cancel, Don't Save, Save.
- Save is the default, because many users think of closing as implying saving.
- If closing has consequences other than losing unsaved changes, the application must still bring up a Close panel. Example: closing a terminal emulation window ends a running command.
- If the panel cannot offer a way to avoid the side effects, its buttons are Cancel and Close Anyway.
- Do not bring up a Close panel unless work is about to be lost.

### Implementing the Find Panel
- An ordinary panel with at least a text field for the search string and a button to find the next instance. A button for the previous instance is good. Figure: "Find:" field, buttons Previous and Next.
- Buttons are titled Previous and Next, not Find Previous and Find Next: the second word is easy to miss, and Find already appears in the panel twice.
- Optional controls:
  - A check box for whether capitalisation matters (default: it does not).
  - A check box for whether partial words match (default: they do).
  - A Replace With text field and related buttons.
  - Radio buttons for the scope of global searches or replacements (default: global, not the selected region).
  - Options for finding objects other than strings, such as paragraph characteristics.
- The Find panel usually stays up until the user closes it; it is commonly dismissed early in one case (see Chapter 3).
- The Find Panel command brings it up; Find Next and Find Previous commands correspond to its two buttons.

### Using the Help Panel
- The Kit Help panel is part of the NeXTSTEP help system. Every application already has ready-made help on the NeXTSTEP interface (menus, scrollers) and skeletal help shown when the user Help-clicks Kit menus and panels.
- You add help about your application's objects and tasks, override the standard help for Kit panels and commands with files linking to task-oriented help, and update the provided index and table of contents.
- Programming note: help support includes a question mark cursor while the Help key is held (or Alternate and Control together on keyboards without a Help key); an easy way to link interface objects to help text so Help-clicking shows it; and built-in help for basic tasks. Add a help folder with Project Builder; edit help files with developer-mode Edit.
- An application using the Help panel should also support Help-clicking its objects, or the panel will show inappropriate help.
- Help-click shows the most specific help available: help for the button if it has any, otherwise help for its window, then the application.
- Writing note: reuse help from Edit, Mail and Workspace Manager and adapt it. Help is task-oriented; Help-clicking is a way to discover what an object is for. The end of every help file lists related tasks with links.
- Objects with help are generally menu commands, standard windows, panels and a few important buttons (such as those in Mail's Compose window). If that is impractical, at least make Help-clicking any object show help on a relevant subject, even if very general.

### Implementing the Info Panel
- Every application must have an Info panel, an ordinary panel with a small amount of basic information:
  - the application name;
  - the application icon;
  - copyright information;
  - the current version;
  - the authors' names (optional).
- Figure: Info panel for Edit, "NeXT Text Editor", authors, "Release 30 (v72)", "Copyright 1992 by NeXT Computer, Inc."
- It should not offer help or extensive information such as history or purpose.
- Interface Builder provides a sample Info panel. The Info menu's Info command brings it up.

### Using the Link Inspector Panel
- Provide an accelerator for the Open Source button: Control-double-clicking an item of linked information must do the same as selecting it and choosing Open Source.

### Using the Open Panel
- If the application opens only certain file types, the panel shows only those files.
- It comes up showing the folder of the most recent main window since startup; if there has been none, the user's home folder.

### Implementing the Preferences Panel
- An ordinary panel for details of how the application looks and works. The user uses it only a few times; normal use must not require it.
- Figure: Preferences panel with radio groups "Open faxes" (Normal size, Zoomed in), "Oversize pages" (Trimmed to fit paper, Broken into separate pages, Scaled to fit paper), "Default printer paper size" (Letter, A4, Legal), "Log font size" (12, 14).
- Typical preferences: default font size; format for displaying data; whether to make backup files; default window size; options that increase the application's power; the application's keyboard alternatives.
- Do not use it for anything the user might set from time to time during a session.
- Its contents must be valid applicationwide and not change with the selected window or data.
- All preferences carry over between sessions; most also affect the current session.
- Every option must be settable from within the application; options settable only with the dwrite command are not acceptable.
- Often implemented as a multiform panel. Brought up by the Preferences command in the Info menu.

### Implementing the Quit Panel
- When the user quits with unsaved or uncompleted work (edited unsaved document, or a command still running in a UNIX shell), bring up a Quit panel. One or more windows should then have a broken close button.
- It is an attention panel with: Cancel (only when brought up by the Quit command), Quit Anyway, and Review Unsaved (document applications only; cycles through unsaved documents so the user chooses which to save).
- Order: Cancel, Quit Anyway, Review Unsaved. An optional Save All button saves every unsaved document, like the Save All command.
- On logout or poweroff the application cannot cancel, so the panel has no Cancel: Quit Anyway, Review Unsaved.
- Review Unsaved is the default. It brings up a Review Unsaved panel for each unsaved document, which is the Close panel under a different name.
- Cancel in a Review Unsaved panel ends the review and returns to the Quit panel. When the user has cycled through all documents without Cancel, the application quits.
- Do not bring up a Quit panel unless work is about to be lost.

### Using the Save Panel
- It comes up showing the folder of the document being saved (the document in the main window). The folder appears in the window's title bar: with the title "UNTITLED-1 — /Net/machine/home" the panel shows /Net/machine/home.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| nx93-05-01 | An ordinary panel is a supporting window that cannot be the main window and takes keyboard focus only if it accepts typing | adopt | Tool and inspector panels do not steal focus unless they hold a text field | panel, app-shell |
| nx93-05-02 | Ordinary panels show only while their application is active and vanish on deactivation | leave | outside the desktop-only scope: operating-system plumbing; a web page is one app in one tab and has no application-activation event to hide panels on | - |
| nx93-05-03 | An attention panel blocks the rest of the application until dismissed, allowing only window rearranging | adapt | A modal dialog with a scrim; use only where a decision cannot wait. Apple modality: modal only for a clear benefit | popover-dialog, interaction |
| nx93-05-04 | Menu commands that affect only the panel still work during an attention panel (Cut, Copy, Paste in its text field) | adopt | Editing shortcuts keep working in a dialog's text fields | popover-dialog, text-field |
| nx93-05-05 | An attention panel keeps its mode if the user switches application and returns | leave | outside the desktop-only scope: operating-system plumbing; application switching is not a web-page event | - |
| nx93-05-06 | An attention panel has an empty title bar and is closed only by buttons in its content, never by a title-bar button | adapt | The dialog has no close icon in a title bar; the footer buttons dismiss it, and Escape maps to Cancel | popover-dialog, button |
| nx93-05-07 | An attention panel is the key window whenever the application is active and sits above everything else | adapt | The open dialog takes focus first and traps it until dismissed; it sits above the page at the top elevation token | popover-dialog, elevation, accessibility |
| nx93-05-08 | Attention panels appear centred in the upper part of the screen | adapt | The dialog is centred horizontally in the 1440 px viewport and sits in the upper third | popover-dialog, layout |
| nx93-05-09 | An attention panel is unmistakable: bold larger message text, application icon, panel name beside the icon, a way to cancel, default in the lower right | adapt | Dialog title in the heading text style, an icon plus word status where it warns, footer buttons right-aligned with the primary last | popover-dialog, text-styles, status-label |
| nx93-05-10 | An attention panel dismisses as soon as the required action is taken, which can be a single Return | adopt | Enter submits the default action and closes the dialog at once | popover-dialog, interaction |
| nx93-05-11 | A resizable panel has a resize bar and constrains its size to a minimum and a maximum | adapt | A panel with a resize handle and min and max width tokens | panel, layout |
| nx93-05-12 | A panel rarely needs a miniaturize button | leave | outside the desktop-only scope: window miniaturizing is an operating-system window function; panels in this system are page regions | - |
| nx93-05-13 | Every ordinary panel has a close button, and it is never broken | adapt | Every dismissible panel has a labelled Close button; there is no unsaved-work state on a panel | panel, button |
| nx93-05-14 | A panel becomes the key window only if it accepts keystrokes or works independently; tool palettes never do | adopt | Palettes are click-only and never take focus; a Find or Info panel takes focus on open | panel, interaction |
| nx93-05-15 | A panel with optional text entry waits for focus until the user clicks a text field and shows no selection until then | adopt | Font-style panels open without a focused field | panel, text-field |
| nx93-05-16 | A panel gives up key status once its action affects the main window, so work resumes without a click | adapt | After Apply or Set, move focus back to the item the user was working on | panel, interaction |
| nx93-05-17 | A panel persists after its application is deactivated only if it holds information relevant to other applications; this is rare | leave | outside the desktop-only scope: operating-system plumbing; one web page has no other application context | - |
| nx93-05-18 | A floating panel passes four tests: mouse-oriented, must stay visible, small, does not persist on deactivation | adapt | A pinned tool palette or inspector that sits above the work area only if mouse-driven, needed beside the work and small; the persistence test does not apply | panel, elevation |
| nx93-05-19 | A multiform panel switches forms with a pop-up list or graphical radio buttons at the top | adapt | A tab strip or select at the top of the panel; the tabs component | panel, tabs, select |
| nx93-05-20 | Multiform panels are not for an application's most basic functionality, since contents are hidden | adopt | Basic functions stay visible on the page | panel, principles |
| nx93-05-21 | An inspector panel shows the selected object's information and usually lets the user set its properties | adopt | A side inspector panel bound to the selection | panel, tool-page |
| nx93-05-22 | Use an attention panel only to inform of context, to interrupt an action for correction, or to clarify or complete an action | adopt | Dialogs only for these three jobs | popover-dialog, messages |
| nx93-05-23 | A command that completes in an attention panel is marked with three dots in the menu | adopt | The ellipsis suffix on menu items that open a dialog | menu, writing |
| nx93-05-24 | An attention panel that interrupts or completes an action has a Cancel button that restores the state before the action | adopt | Cancel is always present and restores the earlier state | popover-dialog, button |
| nx93-05-25 | A panel that informs or warns should let the user choose a response if possible | adopt | Offer a choice, not just a dismissal | popover-dialog, messages |
| nx93-05-26 | An attention panel is named after the action that opens it (Save, Close) | adopt | Dialog title is the action name | popover-dialog, writing |
| nx93-05-27 | The default button lets the user carry on with the action, is never Cancel, and is the safest alternative | adopt | Primary is the safe, expected action | popover-dialog, button |
| nx93-05-28 | The default button adds no action beyond the request; if it has dangerous side effects it need not answer Return | adopt | A destructive primary is not bound to Enter | popover-dialog, interaction |
| nx93-05-29 | The default button sits in the lower right corner and is marked with the Return symbol | adapt | Primary at the bottom right in the accent fill; no Return glyph, the fill marks it | button, popover-dialog |
| nx93-05-30 | Dismissing buttons run along the right and lower edges, and only the default answers Return | adopt | Footer actions right-aligned; Enter triggers only the primary | popover-dialog, button |
| nx93-05-31 | Attention-panel buttons are verbs or verb phrases; no Yes or No; avoid OK unless it is the only button | adopt | Apple 2014 agrees: name buttons for their action, never OK | button, writing, popover-dialog |
| nx93-05-32 | Good attention-panel button names: Cancel, Close Anyway, Don't Close, Don't Save, Explain, Open, Open Copy, Open Anyway, Quit Anyway, Replace, Revert, Review Unsaved, Save, Save All, Set | adopt | A starter list of label wording for dialog buttons | writing, button |
| nx93-05-33 | An Explain button reveals more information before the panel is dismissed | adapt | A "Details" button in the message that expands a longer explanation inside the dialog; no disclosure triangle | messages, popover-dialog |
| nx93-05-34 | Use the standard panel when one exists; customise it with added controls rather than building a new one | adopt | One shared dialog per function, extended by slots | popover-dialog, form |
| nx93-05-35 | Close panel has Cancel, Don't Save, Save in that order, with Save default | adapt | Apple 2014 puts the action rightmost, Cancel to its left, and a destructive third button further left with a gap: Don't Save, Cancel, Save | popover-dialog, button |
| nx93-05-36 | A Close panel also appears when closing has other consequences, with Cancel and Close Anyway when they cannot be avoided | adopt | Confirm closing a running process | popover-dialog, messages |
| nx93-05-37 | Do not bring up a Close or Quit panel unless work is about to be lost | adopt | No confirmation without a loss | messages, principles |
| nx93-05-38 | A Find panel has a text field and a next button, preferably a previous button, titled Previous and Next | adapt | A find bar with Previous and Next buttons that carry an icon and a word | text-field, button |
| nx93-05-39 | Find options: case-insensitive by default, partial words match by default, replace-with field, global scope by default | adopt | Defaults as stated | form, checkbox-radio |
| nx93-05-40 | The Find panel stays up until closed, except the early dismiss case | adopt | The find bar stays open until the user closes it | text-field |
| nx93-05-41 | The Help panel is task-oriented, linked, with related tasks listed at the end of each topic | adopt | Help topics are task-oriented with related-task links | writing, reading-page |
| nx93-05-42 | Help-click shows the most specific help available, falling back to window then application | adapt | A help link on a control opens the help for that control, falling back to the page | tooltip, reading-page |
| nx93-05-43 | A Help-click question-mark cursor and the Help key | leave | outside the desktop-only scope: operating-system plumbing; a hardware Help key and cursor mode belong to the operating system | - |
| nx93-05-44 | The Info panel is an ordinary panel with name, icon, copyright, version and optional authors, and no help or history | adopt | An About dialog with exactly these items | popover-dialog |
| nx93-05-45 | The Link Inspector Open Source button has a Control-double-click accelerator | leave | outside the desktop-only scope: linked-information (OLE-style link) programming interface | - |
| nx93-05-46 | The Open panel shows only openable file types and starts in the folder of the most recent main window, else home | adopt | The file picker filters to supported types and starts in the last-used folder | popover-dialog, form |
| nx93-05-47 | The Preferences panel is for rarely changed, applicationwide settings, not things set during a session | adopt | Settings page limited to rare, global options; apple-foundations/settings.md agrees | form, tool-page |
| nx93-05-48 | Preferences persist between sessions and every option is settable from inside the application | adopt | No setting is reachable only by command line | form |
| nx93-05-49 | The Preferences contents do not change with the selected window or data | adopt | Settings are global | form |
| nx93-05-50 | The Preferences panel is often multiform, in sections | adapt | Settings in tabs or sections, not a pop-up list | tabs, form |
| nx93-05-51 | The Quit panel offers Cancel, Quit Anyway, Review Unsaved (and optionally Save All), with Cancel only when it can cancel | adapt | A close-with-unsaved-work dialog whose buttons are named for the action; no Cancel where the action cannot be cancelled | popover-dialog, button |
| nx93-05-52 | Review Unsaved steps through unsaved documents one Close panel at a time, and Cancel returns to the Quit panel | adopt | A review loop, with Cancel to return | popover-dialog |
| nx93-05-53 | The Save panel opens in the folder of the document being saved | adopt | The save dialog starts in the document's folder | popover-dialog |
| nx93-05-54 | A Colors panel with wheel, gray, RGB, CMYK, HSB, palette image and colour lists modes | adapt | A colour picker with RGB and HSB and swatch lists; colour is never the only signal | form, colour |
| nx93-05-55 | A Print panel sends output to a printer, a PostScript file, fax, or an on-screen preview, and can be cancelled after starting | leave | outside the desktop-only scope: printing and fax are operating-system plumbing | - |
| nx93-05-56 | Panels are supporting surfaces for the principal window's work, never the site of the main work; most carry controls, some carry information | adopt | Panels hold tools and information beside the main content | panel, principles |
