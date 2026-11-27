---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Apple Human Interface Guidelines (2009): Panels and dialogs"
document: "Apple Human Interface Guidelines (2009)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/Apple%20Human%20Interface%20Guidelines%20%282009%29.pdf
pdf_pages: "227-254"
printed_pages: "227-254"
chapters: [Windows]
read: in full
guide_pages: [accessibility, app-shell, button, colour, data-table, elevation, form, icons, images, inline-message, interaction, layout, link, menu, motion, nav-item, page-header, popover-dialog, progress, reading-page, surface, tabs, text-field, tool-page, tooltip, top-bar, writing]
---

# Apple Human Interface Guidelines (2009): Panels and dialogs

## Chapter structure

The last two parts of chapter 14, "Windows", pages 227-254: Panels (standard panels, inspectors and Info windows,
transparent panels, the Fonts and Colors windows, About windows) and Dialogs (types of dialog, sheets, alerts, dialog
appearance and behaviour, accepting changes, dismissing dialogs and button order, Apply buttons, expanding dialogs, Find
windows, preferences windows, Open, Save, the close and quit alerts, Choose, Print and Page Setup). The chapter's first
part is in `2009-windows.md`; the alert and dialog layouts it refers to are in `2009-layout.md`.

Figures are screenshots of Apple dialogs (Save Changes sheet, Open and Save dialogs, Review Changes alert, Print sheet),
one annotated alert (message text, informative text, icon, buttons, "no title"), a button-position diagram with 12 px
and 24 px callouts, and a three-step bad, better, good series of alert messages. Rules are prose and "should" bullet
lists; element lists describe each standard dialog.

## Rules

### Windows

#### Panels

- A panel is an auxiliary window with controls and options that affect the active document or selection (Colors
  window, inspector). In end-user documentation describe panels as windows; refer to all windows by their title, not
  their type.
- Transparent panels suit highly visual, immersive applications; standard panels suit most.
- Panels are application-specific (disappear when the application deactivates) or systemwide (Colors, Fonts: float
  above all windows).
- A modeless panel (tools panel) keeps very important controls or information accessible in the context of a task.
  Panels take screen space: don't use one when a modeless dialog (change settings, close) or a few toolbar controls
  would do.
- Several panels can be open; they float above documents. When a document becomes active, all the application's panels
  come to the front. When the application is inactive its panels are hidden.
- Panels are not listed in the Window menu as documents; commands to show or hide all panels may be.
- A panel may have a title; an untitled panel has a title-bar region for dragging.
- A panel never needs minimising, so the minimise button is always unavailable. A panel has close and zoom, or only
  close.
- Layout of panels: see "Using Small and Mini Versions of Controls".

##### Inspector Windows

- An inspector is a panel that shows the attributes of a selection and can let users change them (Pages, Keynote,
  Finder, Numbers).
- Inspectors update dynamically with the current selection. An Info window instead keeps showing the item selected when
  it opened; it is not a panel, is listed in the Window menu, and doesn't hide when the application deactivates.
- Both may coexist: one window whose context follows selection (inspector), or several to compare items (Info windows).
  Several of each can be open.

##### Transparent Panels

- A transparent panel lets users make quick adjustments without being distracted; it behaves like a standard panel but
  looks suited to visual or immersive content (full-screen slide show; iChat).

###### When to Use Transparent Panels

- Not a replacement for all panels; in non-visual applications it distracts more than a standard panel.
- Use one only when at least one holds: the application is media-centric (movies, photos, slides); users work in a dark
  environment or immersion mode; a standard panel would distract from the main window; users make only quick
  adjustments and dismiss it quickly (Aperture adjustments: no keyboard input).
- An application visual only at times may mix standard and transparent panels, each suited to its task. A transparent
  panel never converts to a standard one when modes switch (Keynote: inspector and media browser standard; image
  adjustment transparent).

###### Designing a Transparent Panel

- Only simple adjustment controls needing little or no typing; sliders and steppers work well. Avoid controls that need
  typing or selecting, which pull attention from the content.
- Controls white with gray accents; white or gray text on the dark translucent background.
- Small amounts of colour can carry information (Aperture's colour morsels for white balance and exposure); use colour
  sparingly and in high contrast.
- Keep transparent panels small, with small text and controls; follow the standard layout guidelines (centre
  equalisation, alignment, spacing, balance).

##### Fonts Window and Colors Window

- Use the standard Fonts and Colors windows instead of creating your own, so users need not learn a new way.

##### About Windows

- Optional; holds version and copyright. Not listed in the Window menu (like a panel) but stays visible when the
  application is inactive (like a window). Modeless, so it can stay open.
- It should: have a title bar with no title; be movable; have the close button as its only active window control;
  show application branding such as a logo; include the full application name and version number (same as the Finder
  shows).
- Recommended: a brief description of what the application does, copyright, and technical support contact.
- To let users visit the website or contact the company, use buttons. Do not show a clickable URL or email address: it
  is not clear an action is attached. Put most contact information on the first page of the help.
- The About window is the place for branding; avoid logos or slogans in document windows and dialogs.

#### Dialogs

- A dialog elicits a response; some (Print) take many responses at once. An alert is a dialog that communicates
  information: error conditions, warnings of hazardous situations or actions.
- Keyboard use in dialogs: see "Keyboard Focus and Navigation". Layout: see "Layout Examples".

##### Types of Dialogs and When to Use Them

- Modeless: change settings while still working in documents (Find window). Most show only the close button; users
  don't need zoom or minimise.
- Document modal: blocks only that document; users can switch to other documents and applications. Should be sheets.
- Application modal: blocks the owner application; users can switch to other applications. Most have no close,
  minimise or zoom; dismissed by a push button such as OK or Cancel. One opened by a command shows a title that matches
  the command (Open).
- An alert about one document is document modal (a sheet: Save Changes). An alert about the application as a whole,
  or more than one document or window, is application modal (Review Changes; Save Changes in a non-document app).

##### Sheets (Document-Modal Dialogs)

- A sheet is a modal dialog attached to its document or window, so users never lose track of which window it applies
  to. It has no title of its own.
- Sheets work with window layering and let users do other tasks before dismissing, without the system feeling
  "hijacked".
- Lay out sheets like any other dialog.

###### Sheet Behavior

- A sheet animates out of the window's title bar. If the window is near the screen edge and the sheet is wider, the
  window moves away from the edge and returns on dismissal.
- Only one sheet per window at a time; it blocks all other operations on that window. If a response needs another
  sheet, the first closes before the second opens.
- A sheet on an active window covers active panels if necessary; if the user clicks another document, the inactive
  window and its sheet go behind open panels.
- Multiple windows onto the same document: no sheet; use an application-modal dialog so it is clear the change affects
  all windows.
- Several documents in one window at different times (tabbed browser): a sheet is right for the current document; the
  user dismisses it before viewing another document.

###### When to Use Sheets

- For document-specific dialogs the user deals with and dismisses before continuing: saving, printing; a modal dialog
  in a single-window non-document utility (licence acceptance); other window-specific dialogs usually dismissed before
  continuing, even ones you might make modeless.

###### When Not to Use Sheets

- Not for dialogs that apply to several windows.
- Not for modeless operations where the user watches the effect of changes (find and replace): use modeless dialogs,
  panels or drawers.
- Not on a window without a title bar: sheets emerge from a definite visual edge.
- Not when the user needs information in the window to fill in the dialog.

##### Alerts

- Alerts inform users of notable or dangerous situations. They are modal. For one document or a single-window
  application, show the alert as a sheet.

###### The Elements of an Alert

An alert contains only:

- Alert message text: emphasised (bold) system font; a short, simple summary of the error or condition; a complete
  sentence, often a question.
- Informative text: small system font; a fuller description of the situation, its consequences and ways out (for
  example, that an action cannot be undone). Do not leave out the informative text; use it to reword and expand on the
  message.
- Buttons: named for the action they perform (Erase, Save, Delete). The rightmost button, the action button, confirms
  the message text; it is usually, not always, the default button.
- The application icon: needed so users know which application shows the alert. Rarely, a caution icon badged with the
  application icon, only when a task (installing software) could have the side effect of destroying data. Don't use
  the caution icon for tasks whose only purpose is to overwrite or remove data (Save, Empty Trash); overuse dilutes it.
- A standard alert has no title.

###### Writing Good Alert Messages

- State clearly what caused the alert and what the user can do about it, in the user's vocabulary.
- Bad, better, good: a message giving little information; the problem in the user's vocabulary; plus a suggestion of
  what to do. Even for a pure notification, give as much information as needed to describe the situation.

##### Dialog Appearance and Behavior

- Show default values in controls and fields so users verify rather than generate information.
- Put a selection or insertion point in the first location that accepts input (text field or list).
- Make static text selectable when it clearly helps (copy an error message, serial number, IP address).
- In resizable dialogs with columns (Open), enlarging grows the columns and adds columns; all other elements stay the
  same size, anchored right, centre or left.

##### Accepting Changes

- Changes in a dialog should appear to take effect immediately. Three validation points: as the user types; on leaving
  a field (Tab); on clicking a button to apply. Make the three states clear; checkboxes and radio buttons update at
  once.
- Error checking approaches: on tabbing between fields (drawback: users don't feel an action completed); or queue the
  input and apply it on a button, closing or switching application (drawback: an alert sends users back). Checking on
  entry costs time up front but warns immediately.
- Validating after each keystroke is usually annoying and unnecessary; better to disallow invalid input (convert
  lowercase to uppercase where appropriate).
- Decide when input applies: at once (Finder View Options) or on an action such as Apply.
- In a multi-pane dialog (buttons, tabs, pop-up), avoid validating when the user switches panes.
- Perform an operation automatically only if it completes and returns control within a couple of seconds; for longer
  ones, warn of the estimated time and let the user start it.

##### Dismissing Dialogs

- The buttons at the bottom right all dismiss the dialog. The action button is furthest right and confirms the
  message. Cancel is to its left. A third dismissing button goes left of Cancel; if it could lose data (Don't Save),
  place it at least 24 px from the safe buttons (Cancel, Save).
- A button that affects the dialog's own contents (Reset) aligns its left edge with the main dialog text, or sits 12 px
  right of the Help button if there is one.
- Usually the rightmost button or Cancel is the default. The default is the most likely action if it isn't dangerous.
  It has colour and pulses. Return and Enter act as a click on it.
- No default button when the most likely action is dangerous (data loss); then Return and Enter do nothing and the user
  must click. A safe default such as Cancel is possible.
- No default button if Return is used in text entry boxes: two behaviours for one key confuse.
- Include a Cancel button: it returns to the state before the dialog ("forget I mentioned it"). Always map
  Command-period and Esc to Cancel.
- Return, Enter, Esc and Command-period are the accelerator keys. Generally don't assign other shortcuts to buttons;
  if you do for very frequent buttons, follow "Keyboard Shortcuts".
- With an Apply button (preview text attributes), Cancel undoes applied changes; Cancel never silently commits
  previewed changes.

| Key | Action in a dialog |
|---|---|
| Return, Enter | Default button (if there is one) |
| Esc, Command-period | Cancel |

##### Providing an Apply Button in a Dialog

- An Apply button previews the effect of settings that affect the user's view of data, without committing.
- Be cautious using it for operations slow to apply or undo; users may not see they can interrupt or reverse them.
- No Apply button in Save dialogs or dialogs whose changes can't be previewed easily.
- Apply doesn't dismiss the dialog; the user then accepts (OK) or rejects (Cancel). Not a second OK: dismissing without
  OK discards all previewed changes.

##### Expanding Dialogs

- To show extra information or function on demand, expand the dialog with a disclosure control.
- Disclosure triangle: reveals details elaborating on the primary information (also used in hierarchical lists).
- Disclosure button: reveals more choices directly related to a pop-up or command pop-down menu in the dialog (expanded
  Save dialog).

##### Find Windows

- A Find window is a modeless dialog opened by Find to specify what to search for; in a text application make it like
  the standard one for consistency.
- Useful in document applications: one Find window searches several documents. For non-document or single-window
  applications, offer find in a scope bar attached to the window instead.

##### Preferences Windows

- A modeless dialog with settings changed infrequently; users open it, change a default, close it and expect the
  change to have taken effect.
- Several unrelated categories: a toolbar with an item per category; clicking one shows its pane (Safari General).
- That toolbar is not customisable (it groups settings, it is not a command shortcut) and has no show/hide toolbar
  control (hiding it hides all but one pane; novices mistake it for the close button).
- No resize control and no active minimise or zoom buttons; preferences need not be resized or stay open long.
- With changeable panes, the window title is the selected pane's name ("General"); without panes, "Application Name
  Preferences". It remembers the last selected pane.
- The menu item is "Preferences" in the application menu, shortcut Command-comma.

##### The Open Dialog

- Appears on Open or Command-O; application modal. If you have Open, also have Open Recent.
- Elements: default title "Open", to which you add the application name ("TextEdit: Open"); back and forward buttons;
  a pop-up of common places plus Recent Places (the five most recent folders opened or saved to); a default location
  set by the application, typically a home-folder folder, with the user's last choice remembered; a source list
  mirroring the Finder sidebar; a column or list view; Cancel and Open (default) buttons; a resize control in the
  lower-right corner; Command-Shift-G for a typed pathname ("/" separator).
- May be extended, for example with a file-type filter pop-up: non-matching items appear dimmed; the system lists the
  native types, you may add custom ones and pick the default; include All Applicable Files (not necessarily default).
- Should support document preview; may support multiple selection if more than one document can be open.

##### Dialogs for Saving, Closing, and Quitting

###### Save Dialogs

- Applications that save individual windows use document-specific sheets for Save.
- Two states, minimal and expanded, toggled by the disclosure button; the next Save dialog opens in the last state.
- Pass a filename extension with every filename; users control visibility with Hide Extension. Existing documents
  don't gain or lose extensions unless the user uses Save As and changes the setting.
- Minimal Save dialog: Save As field (Command-Shift-G for paths). Unsaved document: default name ("untitled") in the
  field, selected; a visible extension is not selected. Save As on a saved document: its name highlighted, extension
  not selected. Where pop-up: mounted volumes, sidebar folders, Recent Places (five most recent); default location
  typically Documents; last choice remembered. Save button (default). Cancel button: dismisses and returns to the
  previous state. Disclosure button to expand.
- Custom elements go between the Where pop-up and the buttons.
- Expanded Save dialog adds: back and forward buttons; a source list mirroring the Finder sidebar; a column or list
  view; a File Format (Format) pop-up; a New Folder button (opens an application-modal dialog to name the folder, then
  creates it); a "Hide extension" checkbox, selected by default. A changed checkbox state carries to the next new
  document, even across quit and relaunch; the Save As name updates live as it toggles.
- In the expanded dialog, custom elements go between the file browser and the buttons, above Cancel and Save.
- Tab order in the expanded dialog: Save As field, source list, visible columns, back to the field.

###### Closing a Document With Unsaved Changes

- On closing a document with unsaved changes, show a Save Changes alert; as a sheet for window-based applications.
- With multiple views of one file, Close File (not Close Window) uses an application-modal dialog, says "file" instead
  of "document", and after Save or Don't Save closes all views.
- While a Save Changes sheet is open, the close button and File > Close are unavailable.

###### Attempting to Save a Locked or Read-Only Document

- Don't show the standard Save Changes alert. Show a sheet saying the document is read-only and cannot be saved,
  offering: save a copy, reject the changes, or keep viewing or editing.

###### Saving Documents During a Quit Operation

- Users can interrupt a quit with unsaved documents: while a save sheet is open they can work elsewhere.
- If all documents are saved, quitting closes them at once and quits.

###### Quitting an Application That Is Not Document-Based

- With many windows saved together, show an application-modal Save Changes alert.

###### Quitting an Application With Multiple Unsaved Documents Open

- Show an application-modal Review Changes alert with three buttons:
  - Discard Changes: closes all documents without saving and quits.
  - Cancel: cancels the quit.
  - Review Changes: all documents come forward (minimised ones too), unsaved on top; the active one shows a Save Before
    Quitting alert. Save (Save dialog if never saved) or Don't Save moves to the next unsaved document; after the last,
    all close and the application quits.
- During review: an activated unsaved document comes forward with its sheet; other sheets stay open; activating a
  saved document pauses until the next unsaved one is active.
- During a quit, Dock click or Bring All to Front orders: documents with sheets, then unsaved, then saved.
- Cancel stops the quit at any time; a new Quit restarts with the Review Changes alert.

###### Saving a Document With the Same Name as an Existing Document

- If the typed name exists in the same location and the user clicks Save, show an application-modal alert to confirm
  replacing the existing document.

##### The Choose Dialog

- Lets a user select an item as the target of a task (Fix Alias). Several Choose dialogs possible, one open at a time;
  sometimes a sheet.
- It can be opened by various commands, can support multiple selection, supports preview, can be resized from the
  lower-right corner, can include a Show filter pop-up (dimmed non-matching items, All Applicable Files).
- Not a sheet: default title "Choose", changed to name the task ("Choose Picture"); instructional text at the top
  ("Choose a picture to display in the background of 'Documents.'"); a more specific button name if helpful.
- Default location: home folder (user's directory for volume targets). Inappropriate items dimmed.
- Recent Places doesn't record folders chosen in Choose dialogs.

##### The Print Dialog

- Minimal Print dialog: choose printer and settings, save, mail or fax as PDF or PostScript, preview. Expanded adds
  copies, page range, paper, layout.
- Options come through the features pop-up menu, whose panes are printing dialog extensions (PDEs) from the OS,
  printer modules and applications (programming detail is there). PDF pop-down menu at lower left.
- Custom print panes: a menu item name that doesn't clash; a pane name that tells what it contains; only features
  appropriate to the application (reverse order belongs to the OS); make interdependencies clear (double-sided disables
  transparencies); separate advanced from frequent features under an "advanced options" title; give visual feedback
  (preview, thumbnail of a tone change); save printing preferences per document at least while open, and let users
  save custom settings.

##### Page Setup Dialog

- Sets scaling and orientation for the intended paper size and printer. Save these settings with the document.

## What still holds

- Nonmodal tool surfaces only when a dialog or a few toolbar controls won't do; they follow the current selection
  (inspector) and never minimise.
- Document-modal over app-modal: attach a modal to the thing it concerns so its target is never in doubt; one at a time.
- Alerts: a bold one-sentence message plus informative text that says consequences and the way out; buttons named by
  their action; no title.
- Button order: action last on the right, Cancel to its left, a destructive third button set apart by at least 24 px.
- Return triggers the default only when the default is safe; Escape always cancels; no default when Return is used in a
  field.
- Cancel restores the state before the dialog, including Apply previews.
- Validate on leaving a field or on submit, not on each keystroke; prevent invalid input where possible; don't validate
  on pane switch.
- Prefill defaults, focus the first input, make error text selectable.
- Settings: one pane per category, title follows the pane, remember the last pane, Command-comma.
- Unsaved-work flows: confirm before closing, offer save a copy for read-only, confirm replacing an existing name.
- Do not take: HUD transparent panels (dark), sheets sliding from a title bar, Fonts and Colors system windows, Open,
  Save, Choose and Print system dialogs, the Dock, quit orchestration, the pulsing default button.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2009-panels-and-dialogs-01 | A panel holds controls that affect the active document or selection. | adapt | The app-shell side pane holds controls for the current selection; no floating windows. | app-shell |
| 2009-panels-and-dialogs-02 | Refer to windows by their title in user-facing text, not their type. | adopt | Help text names a pane or dialog by its title. | writing |
| 2009-panels-and-dialogs-03 | Transparent panels only for highly visual, immersive applications; standard panels for most. | adapt | The side pane is always a standard surface; only media viewers may overlay controls on content. | app-shell, surface |
| 2009-panels-and-dialogs-04 | Application panels disappear when the app deactivates; systemwide panels float above all. | leave | outside the desktop-only scope; OS window layering. | app-shell |
| 2009-panels-and-dialogs-05 | Use a panel only when a modeless dialog or a few toolbar controls won't do; panels cost screen space. | adapt | Open the side pane only for repeated work beside the main area; a few controls go in the page header. | app-shell, page-header |
| 2009-panels-and-dialogs-06 | Panels come to the front with any active document; hidden when the app is inactive. | leave | outside the desktop-only scope; OS window layering. | elevation |
| 2009-panels-and-dialogs-07 | Panels aren't listed as documents in the Window menu; show or hide all panels commands may be. | adapt | A menu or shortcut toggles the side pane; it is not a page in navigation. | app-shell, menu |
| 2009-panels-and-dialogs-08 | An untitled panel still has a title region; a panel has close (and zoom), never minimise. | adapt | The side pane always has a header with its name and a close button. | app-shell |
| 2009-panels-and-dialogs-09 | An inspector shows and edits the attributes of the selection and updates dynamically. | adopt | The side pane follows the current selection. | app-shell, tool-page |
| 2009-panels-and-dialogs-10 | An Info window keeps showing the item selected when it opened, for comparing several items. | adapt | Pinning the side pane keeps it on one item; comparing items is a page of its own. | app-shell |
| 2009-panels-and-dialogs-11 | Use transparent panels only for media-centric, dark or immersive apps, or quick adjustments. | leave | dark theme only; translucent dark HUD. | surface |
| 2009-panels-and-dialogs-12 | A transparent panel never converts to a standard panel on a mode switch. | leave | dark theme only. | surface |
| 2009-panels-and-dialogs-13 | Transparent panels hold only simple adjustment controls (sliders, steppers), little typing. | adapt | Controls overlaid on media are limited to buttons and sliders. | images |
| 2009-panels-and-dialogs-14 | Transparent panels use white controls and white or gray text on dark translucency. | leave | dark theme only. | colour |
| 2009-panels-and-dialogs-15 | Use colour sparingly and in high contrast on overlay panels. | adopt | | colour |
| 2009-panels-and-dialogs-16 | Keep transparent panels small and follow the standard layout rules. | adopt | | layout |
| 2009-panels-and-dialogs-17 | Use the standard Fonts and Colors windows instead of your own. | adapt | Use the platform colour input and the system's select for fonts; no custom pickers unless needed. | form |
| 2009-panels-and-dialogs-18 | About window: not in the Window menu, stays visible when inactive, modeless. | leave | outside the desktop-only scope; OS window behaviour. | popover-dialog |
| 2009-panels-and-dialogs-19 | About window: no title, movable, close only, branding, full name and version (same as the Finder). | adapt | An About dialog or page shows the logo, full product name and version, with a close button. | popover-dialog, images |
| 2009-panels-and-dialogs-20 | About window: also a short description, copyright and support contact. | adopt | | popover-dialog |
| 2009-panels-and-dialogs-21 | Use buttons, not clickable URLs or email addresses, for "visit website" or "contact" in an About window. | adapt | Web links are normal links; their text names the destination ("Open the support site"). | link, writing |
| 2009-panels-and-dialogs-22 | Branding (logos, slogans) belongs in the About window, not document windows and dialogs. | adopt | The logo appears in the top bar and About; never in dialogs. | images, top-bar |
| 2009-panels-and-dialogs-23 | A dialog elicits a response; an alert reports errors or warns of hazards. | adopt | Dialog for a scoped task; alert dialog for a decision on a risk. | popover-dialog |
| 2009-panels-and-dialogs-24 | Modeless dialogs (Find) show only a close button. | adapt | Nonmodal work goes in the side pane, which has only a close button. | app-shell |
| 2009-panels-and-dialogs-25 | Document-modal dialogs are sheets: they block only their document. | adapt | A dialog blocks the app area it concerns; it names its object in the title. | popover-dialog |
| 2009-panels-and-dialogs-26 | Application-modal dialogs have no window buttons and close by a push button. | adapt | Alert dialogs close only by their buttons or Escape; dialogs also have a close button. | popover-dialog |
| 2009-panels-and-dialogs-27 | A dialog opened by a command has a title that matches the command. | adopt | "Rename fleet" opens a dialog titled "Rename fleet". | popover-dialog, writing |
| 2009-panels-and-dialogs-28 | An alert about one document is document modal; about the app or several documents, app modal. | adapt | The alert names its scope in the message ("Discard changes to 3 fleets?"). | popover-dialog, writing |
| 2009-panels-and-dialogs-29 | A sheet attaches to its window so users never lose track of what it applies to; it has no title. | adapt | A dialog sits centred over the app with a scrim; its title names the object, so a title is kept. | popover-dialog, elevation |
| 2009-panels-and-dialogs-30 | Sheets let users do other tasks before dismissing, without a feeling of being hijacked. | leave | superseded by the current HIG: reference/apple-foundations/modality.md; the web dialog is modal over the app. | popover-dialog |
| 2009-panels-and-dialogs-31 | A sheet animates out of the title bar and nudges the window off the screen edge. | leave | superseded by the current HIG: reference/apple-foundations/motion.md; dialogs use the system's enter motion. | motion |
| 2009-panels-and-dialogs-32 | Only one sheet per window; if a second is needed, the first closes first. | adopt | One dialog at a time; close before the next opens. | popover-dialog |
| 2009-panels-and-dialogs-33 | A sheet covers active panels; an inactive window's sheet goes behind panels. | adapt | The dialog and its scrim sit above the side pane. | elevation |
| 2009-panels-and-dialogs-34 | Several views of one document: use an app-modal dialog, not a sheet. | leave | outside the desktop-only scope; multiple native windows on one file. | popover-dialog |
| 2009-panels-and-dialogs-35 | In a tabbed single window, a sheet is right for the current document; dismiss it before switching. | adopt | A dialog must close before another tab or page is shown. | popover-dialog, tabs |
| 2009-panels-and-dialogs-36 | Use sheets for document-specific tasks dismissed before continuing (save, print, licence). | adapt | Use a dialog for a short task finished before going on. | popover-dialog |
| 2009-panels-and-dialogs-37 | Don't use a sheet for a dialog that applies to several windows. | adopt | | popover-dialog |
| 2009-panels-and-dialogs-38 | Don't use a sheet when users watch changes take effect (find and replace); use a modeless surface. | adopt | Use the side pane. | app-shell, popover-dialog |
| 2009-panels-and-dialogs-39 | Sheets emerge from a definite visual edge; none on a window without a title bar. | leave | outside the desktop-only scope; sheet attachment. | popover-dialog |
| 2009-panels-and-dialogs-40 | Don't use a sheet when users need the window's information to fill it in. | adopt | Use the side pane or the page itself when the user needs to see the content. | popover-dialog |
| 2009-panels-and-dialogs-41 | Alerts are modal; for one document show them as a sheet. | adapt | Alert dialog. | popover-dialog |
| 2009-panels-and-dialogs-42 | Alert contains only message text, informative text, buttons and the app icon; no title. | adapt | Alert dialog: message as its title, informative text, buttons; no app icon (the app is the context). | popover-dialog |
| 2009-panels-and-dialogs-43 | Message text in bold: a short, complete sentence, often a question. | adopt | The alert's title is one sentence, usually a question; page-title style. | popover-dialog, writing |
| 2009-panels-and-dialogs-44 | Informative text in small font explains the situation, consequences and ways out; never leave it out. | adopt | Body text under the title; required. | popover-dialog, writing |
| 2009-panels-and-dialogs-45 | Button names say the action (Erase, Save, Delete). | adopt | Verb and object. | button, writing |
| 2009-panels-and-dialogs-46 | The rightmost button is the action button and confirms the message; usually the default. | adopt | Primary last. | button, popover-dialog |
| 2009-panels-and-dialogs-47 | Show the app icon so users know which app is alerting. | leave | outside the desktop-only scope; OS-level alerts from many apps. | popover-dialog |
| 2009-panels-and-dialogs-48 | Caution icon only where a side effect could destroy data, not for tasks whose purpose is to remove data. | adapt | The warning icon appears in an alert only for unexpected data loss; ordinary deletes use the danger button alone. | popover-dialog, icons |
| 2009-panels-and-dialogs-49 | An alert message says what caused it and what the user can do, in the user's vocabulary. | adopt | | writing |
| 2009-panels-and-dialogs-50 | Even a notification gives as much information as needed to describe the situation. | adopt | | writing |
| 2009-panels-and-dialogs-51 | Show default values so users verify rather than create. | adopt | Prefill dialog fields. | form |
| 2009-panels-and-dialogs-52 | Put the insertion point or selection in the first input. | adopt | Focus the first field on open. | popover-dialog, accessibility |
| 2009-panels-and-dialogs-53 | Make static text selectable when it helps (error messages, serial numbers, IP addresses). | adopt | Error and ID text stays selectable; never `user-select: none` on it. | writing, inline-message |
| 2009-panels-and-dialogs-54 | In resizable dialogs, columns grow and multiply; other elements stay put and anchored. | adapt | Dialogs don't resize; in pages, tables take the extra width and controls keep their size. | layout, data-table |
| 2009-panels-and-dialogs-55 | Changes in a dialog appear to take effect immediately; checkboxes and radios update at once. | adopt | | form |
| 2009-panels-and-dialogs-56 | Three validation points: typing, leaving a field, clicking a button; make each state clear. | adopt | | form |
| 2009-panels-and-dialogs-57 | Check errors on leaving a field or on submit; checking at entry warns at once. | adopt | Validate on blur and on submit. | form |
| 2009-panels-and-dialogs-58 | Don't validate after each keystroke; prevent invalid input instead. | adopt | | form, text-field |
| 2009-panels-and-dialogs-59 | Decide whether input applies at once or on an action such as Apply. | adopt | | form |
| 2009-panels-and-dialogs-60 | Don't validate when the user switches panes in a multi-pane dialog. | adopt | Switching tabs never raises errors. | form, tabs |
| 2009-panels-and-dialogs-61 | Run an operation automatically only if it finishes within a couple of seconds; for longer ones warn of the time and let the user start it. | adopt | | progress, form |
| 2009-panels-and-dialogs-62 | Dismissing buttons at the bottom right: action furthest right, Cancel to its left, a third to the left of Cancel. | adopt | | button, popover-dialog |
| 2009-panels-and-dialogs-63 | A button that could lose data (Don't Save) sits at least 24 px from the safe buttons. | adapt | The destructive third button sits at the leading side of the footer, far from Cancel and the primary. | popover-dialog, button |
| 2009-panels-and-dialogs-64 | A button that affects the dialog itself (Reset) aligns with the main text, or 12 px right of Help. | adapt | Reset sits at the leading side of the footer, aligned with the dialog's body text. | popover-dialog |
| 2009-panels-and-dialogs-65 | The default button is the most likely action if not dangerous; Return and Enter press it. | adopt | Enter submits the dialog's primary button. | popover-dialog, accessibility |
| 2009-panels-and-dialogs-66 | The default button has colour and pulses. | adapt | The primary button is the accent fill; no pulsing. | button, motion |
| 2009-panels-and-dialogs-67 | No default button when the likely action is dangerous; Return then does nothing; a safe default (Cancel) is possible. | adopt | In a destructive alert, Enter does nothing or focuses Cancel. | popover-dialog |
| 2009-panels-and-dialogs-68 | No default button when Return is used in a text box. | adopt | In a multiline field Enter types a newline; the dialog submits only by its button or Command-Enter. | popover-dialog, text-field |
| 2009-panels-and-dialogs-69 | Include Cancel; it restores the state before the dialog. | adopt | | popover-dialog |
| 2009-panels-and-dialogs-70 | Always map Esc and Command-period to Cancel. | adapt | Escape closes and focus returns; Command-period is left out. | popover-dialog, accessibility |
| 2009-panels-and-dialogs-71 | Don't assign other keyboard shortcuts to dialog buttons. | adopt | | popover-dialog |
| 2009-panels-and-dialogs-72 | With Apply, Cancel undoes applied changes and never silently commits them. | adopt | | popover-dialog, form |
| 2009-panels-and-dialogs-73 | Apply previews settings without committing; not for slow or hard-to-undo operations, Save dialogs, or changes that can't be previewed. | adopt | | form |
| 2009-panels-and-dialogs-74 | Apply doesn't close the dialog and is not another OK; closing without OK discards previews. | adopt | | popover-dialog |
| 2009-panels-and-dialogs-75 | Expand a dialog with a disclosure control to show more detail or options. | adapt | A "Show details" button opens the section; no chevron or triangle. | popover-dialog |
| 2009-panels-and-dialogs-76 | Disclosure triangles for details; disclosure buttons for more choices. | leave | Dawid's rule: no chevrons for expand and collapse. | popover-dialog |
| 2009-panels-and-dialogs-77 | A Find window is modeless; in single-window apps offer find in a scope bar. | adapt | Find is the filter row or the command palette; never a find window. | data-table |
| 2009-panels-and-dialogs-78 | Preferences: a modeless window of rarely changed settings that apply when closed. | adapt | Settings is a page; each change applies at once. | form, tool-page |
| 2009-panels-and-dialogs-79 | Preferences with unrelated categories: one pane per category, switched from a toolbar. | adapt | Settings page has a pane switcher (tabs or nav items). | tabs, nav-item |
| 2009-panels-and-dialogs-80 | A preferences toolbar is not customisable and has no show/hide control. | adopt | | tabs |
| 2009-panels-and-dialogs-81 | Preferences window: no resize control, no active minimise or zoom. | leave | outside the desktop-only scope; OS window buttons. | app-shell |
| 2009-panels-and-dialogs-82 | Preferences title is the selected pane's name; without panes, "App Name Preferences". | adapt | The page title names the selected pane; the word is "Settings", per apple-foundations/settings.md. | page-header, writing |
| 2009-panels-and-dialogs-83 | Preferences remember the last selected pane. | adopt | The URL keeps the pane. | tabs |
| 2009-panels-and-dialogs-84 | Preferences in the app menu, shortcut Command-comma. | adapt | "Settings" in the account menu; Command- or Ctrl-comma opens it. | menu |
| 2009-panels-and-dialogs-85 | Open dialog: Command-O, app modal; add Open Recent with Open. | adapt | Where the app opens objects, offer a recent list beside Open. | menu |
| 2009-panels-and-dialogs-86 | Open dialog elements: title with app name, back and forward, places pop-up, Recent Places (five), sidebar, column view, Cancel and Open, resize, Command-Shift-G. | leave | outside the desktop-only scope; the OS file dialog. | popover-dialog |
| 2009-panels-and-dialogs-87 | A picker remembers the user's last location. | adopt | Pickers open where the user last chose. | form |
| 2009-panels-and-dialogs-88 | A type filter dims non-matching items and includes "All applicable files". | adapt | Non-matching items are hidden by the filter, with a count of hidden items. | data-table |
| 2009-panels-and-dialogs-89 | Open dialogs support preview and multiple selection where useful. | adopt | | data-table |
| 2009-panels-and-dialogs-90 | Save dialogs are sheets with minimal and expanded states remembered between uses. | leave | outside the desktop-only scope; the OS save dialog. | popover-dialog |
| 2009-panels-and-dialogs-91 | Filename extensions hidden by default; changed only by Save As. | leave | outside the desktop-only scope; file-system extensions. | writing |
| 2009-panels-and-dialogs-92 | New document's name field holds "untitled", selected; on Save As the existing name is selected, extension not. | adapt | A name field in a create dialog is prefilled and its text selected on open. | form, popover-dialog |
| 2009-panels-and-dialogs-93 | Custom elements go between the location choice and the buttons. | adopt | Extra fields sit above the footer buttons. | popover-dialog |
| 2009-panels-and-dialogs-94 | A New Folder button opens a dialog to name the folder, then creates it. | adapt | A dialog from a dialog is not allowed; create inline in the picker with a name field. | popover-dialog |
| 2009-panels-and-dialogs-95 | Tab order in the expanded Save dialog: name, sidebar, columns, back to name. | adapt | Dialog Tab order follows reading order and wraps inside the dialog. | accessibility, popover-dialog |
| 2009-panels-and-dialogs-96 | On closing with unsaved changes, show a Save Changes alert. | adopt | Leaving a page or closing a dialog with unsaved edits shows an alert dialog: Save, Don't save, Cancel. | popover-dialog, form |
| 2009-panels-and-dialogs-97 | Closing a file with several views: app-modal dialog saying "file"; close all views after. | leave | outside the desktop-only scope; multiple native windows on a file. | popover-dialog |
| 2009-panels-and-dialogs-98 | While a Save Changes sheet is open, close is unavailable. | adopt | While an alert is open, nothing behind it acts. | popover-dialog |
| 2009-panels-and-dialogs-99 | Editing a read-only document: explain it can't be saved; offer save a copy, discard, or keep viewing. | adopt | Read-only objects say so and offer "Save a copy". | inline-message, writing |
| 2009-panels-and-dialogs-100 | Users can interrupt a quit with unsaved documents; saved documents close at once. | leave | outside the desktop-only scope; application quit. | app-shell |
| 2009-panels-and-dialogs-101 | Quitting with several unsaved documents: Review Changes alert with Discard Changes, Cancel, Review Changes; review order rules. | leave | outside the desktop-only scope; application quit. | app-shell |
| 2009-panels-and-dialogs-102 | Saving with a name that exists: confirm replacing the existing item. | adopt | Alert dialog: "Replace 'x'?" with Replace and Cancel. | popover-dialog, writing |
| 2009-panels-and-dialogs-103 | A Choose dialog selects a target; one at a time; can be a sheet. | adapt | A picker dialog for choosing a target object. | popover-dialog |
| 2009-panels-and-dialogs-104 | Choose dialog title names the task ("Choose Picture"); instructional text at the top; a specific button name. | adopt | Picker title and primary button name the task ("Choose picture"). | popover-dialog, writing |
| 2009-panels-and-dialogs-105 | Inappropriate items in a chooser are dimmed. | adapt | Unavailable items show disabled with the reason in a tooltip. | interaction, tooltip |
| 2009-panels-and-dialogs-106 | Print dialog with features menu and PDEs; PDF pop-down. | leave | outside the desktop-only scope; printers' drivers and the OS print dialog. | popover-dialog |
| 2009-panels-and-dialogs-107 | Custom option panes: a clear unique name that tells what it contains. | adopt | Each settings pane name says what it holds. | tabs, writing |
| 2009-panels-and-dialogs-108 | Offer only features the app can provide properly (reverse order belongs to the OS). | adopt | | form |
| 2009-panels-and-dialogs-109 | Make interdependencies between options clear (disable an option another rules out). | adopt | A dependent control is disabled with its reason shown. | form, interaction |
| 2009-panels-and-dialogs-110 | Separate advanced from frequent options under an "Advanced options" title. | adopt | An "Advanced" section after the common ones. | form |
| 2009-panels-and-dialogs-111 | Give visual feedback (a preview) of settings when appropriate. | adopt | | form |
| 2009-panels-and-dialogs-112 | Save option choices per document while open, and let users save custom settings. | adopt | | form |
| 2009-panels-and-dialogs-113 | Page Setup sets scaling and orientation and saves them with the document. | leave | outside the desktop-only scope; printing. | reading-page |
